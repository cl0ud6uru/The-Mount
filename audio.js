// All sound is synthesized locally. The audio context is created by the
// player's first gameplay interaction, so Safari can unlock playback.
export function createAudio(Context = globalThis.AudioContext || globalThis.webkitAudioContext) {
  let ctx, master, noise, exhaust, induction, tires, wind, rubber, squeal, brake;
  let enabled = true, paused = false, suspendTimer;
  let rpm = 830, gear = 0, shift = 0, previous = 0, wasWalking = false;
  let stride = 0, stepSide = 0, birdTimer = 1.8, hornTime = -1, bumpTime = -1;
  const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
  const drive = [433, 267, 183, 136, 103];
  const shiftSpeeds = [12.7, 20.7, 30.5, 40.4];
  const wantsSound = () => enabled && !paused;
  const active = () => wantsSound() && ctx?.state === 'running';

  function buffer(duration, sample) {
    const buf = ctx.createBuffer(1, Math.round(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < data.length; ++i) data[i] = sample(i / data.length);
    return buf;
  }

  function filter(type, frequency, q) {
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.value = frequency;
    f.Q.value = q;
    return f;
  }

  function loop(buf, type, frequency, q) {
    const source = ctx.createBufferSource();
    source.buffer = buf;
    source.loop = true;
    const f = filter(type, frequency, q);
    const level = ctx.createGain();
    level.gain.value = 0;
    source.connect(f).connect(level).connect(master);
    source.start(0, Math.random() * buf.duration);
    return {level:level.gain, rate:source.playbackRate, frequency:f.frequency};
  }

  function init() {
    ctx = new Context();
    master = ctx.createGain();
    master.gain.value = 0;
    const dynamics = ctx.createDynamicsCompressor();
    dynamics.threshold.value = -13;
    dynamics.knee.value = 12;
    dynamics.ratio.value = 5;
    dynamics.attack.value = .004;
    dynamics.release.value = .19;
    master.connect(filter('highpass', 34, .63)).connect(dynamics).connect(ctx.destination);
    noise = buffer(3.6, () => Math.random()*2-1);

    // Sixteen full engine cycles at 1200 rpm. Firing impulses of different
    // strengths excite the exhaust's main resonance and higher harmonics.
    const bank = [1,.55,.92,.62,.73,.98,.56,.83];
    const force = Array.from({length:128}, (_,i) => bank[i%8]*(.83+Math.random()*.34));
    const engine = buffer(1.6, p => {
      const t = p*128, n = Math.floor(t), phase = t-n;
      const a = 2*Math.PI;
      return force[n] * (
        .57*Math.sin(a*phase) + .36*Math.sin(2*a*phase) +
        .4*Math.sin(4*a*phase)*Math.exp(-5*phase) +
        .21*Math.sin(6*a*phase)*Math.exp(-7*phase)
      ) + .17*Math.sin(a*t/2) + .11*Math.sin(a*t/4);
    });
    exhaust = loop(engine,'lowpass',530,.7);
    induction = loop(noise,'bandpass',415,1.8);
    tires = loop(noise,'bandpass',480,.75);
    wind = loop(noise,'lowpass',600,.68);
    rubber = loop(noise,'bandpass',1350,1.5);
    squeal = loop(noise,'bandpass',1020,30);
    brake = loop(noise,'bandpass',2530,47);
  }

  function smooth(param, value, time=.055) {
    param.setTargetAtTime(value,ctx.currentTime,time);
  }

  function sync() {
    if (!ctx) return;
    clearTimeout(suspendTimer);
    if (wantsSound()) {
      if (ctx.state !== 'running') ctx.resume().catch(()=>{});
      smooth(master.gain,.79,.04);
    } else {
      smooth(master.gain,0,.012);
      suspendTimer = setTimeout(() => {
        if (!wantsSound() && ctx.state === 'running') ctx.suspend().catch(()=>{});
      },1200);
    }
  }

  function unlock() {
    if (!enabled || !Context) return;
    if (!ctx) {
      try { init(); }
      catch { ctx = null; return; }
    }
    if (ctx.state !== 'running') sync();
  }

  function toggle() {
    enabled = !enabled;
    if (enabled) unlock();
    sync();
    return enabled;
  }

  function pause(value) {
    if (paused === value) return;
    paused = value;
    sync();
  }

  // Envelopes stop their own voices, so no per-frame cleanup is needed.
  function play(source, output, at, gain, duration, attack, hold=0, pan=0) {
    const env = ctx.createGain();
    env.gain.setValueAtTime(0,at);
    env.gain.linearRampToValueAtTime(gain,at+attack);
    env.gain.setValueAtTime(gain,at+attack+hold);
    env.gain.exponentialRampToValueAtTime(.00001,at+duration);
    output.connect(env);
    if (pan && ctx.createStereoPanner) {
      const stereo = ctx.createStereoPanner();
      stereo.pan.value = pan;
      env.connect(stereo).connect(master);
    } else env.connect(master);
    if (source.buffer) source.start(at,Math.random());
    else source.start(at);
    source.stop(at+duration+.02);
  }

  function note(at, from, to, gain, duration, type='sine', attack=.009, hold=0, pan=0) {
    const osc = ctx.createOscillator();
    osc.type = type;
    osc.frequency.setValueAtTime(from,at);
    osc.frequency.exponentialRampToValueAtTime(to,at+duration);
    play(osc,osc,at,gain,duration,attack,hold,pan);
  }

  function burst(at, hz, gain, duration, pan=0) {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    const band = filter('bandpass',hz,.73);
    source.connect(band);
    play(source,band,at,gain,duration,.004,0,pan);
  }

  function horn() {
    if (!active() || ctx.currentTime - hornTime < .29) return;
    const t = hornTime = ctx.currentTime;
    for (const hz of [405,501]) {
      note(t,hz,hz*.985,.102,.39,'triangle',.02,.215);
      note(t+.01,hz*2,hz*1.98,.029,.355,'sine',.013,.205);
      note(t+.013,hz*3,hz*2.94,.013,.32,'sine',.011,.2);
    }
  }

  function chime() {
    if (!active()) return;
    [659.25,830.61,987.77].forEach((f,i) => {
      const t = ctx.currentTime+i*.088;
      note(t,f,f,.086,1.03);
      note(t,f*2.002,f*2,.017,.47);
      note(t+.14,f,f,.018,.85,'sine',.015,0,i*.4-.4);
    });
  }

  function bump() {
    if (!active() || ctx.currentTime - bumpTime < .28) return;
    const t = bumpTime = ctx.currentTime;
    note(t,126,36,.47,.37,'triangle',.004);
    burst(t,196,.88,.38);
    burst(t+.026,1910,.21,.145);
    burst(t+.081,623,.18,.21);
  }

  function birds() {
    const f = 1750 + Math.random()*780;
    const pan = (Math.random()-.5)*1.6;
    const loudness = .006 + Math.random()*.006;
    for (let i=0; i<3; ++i) {
      const t = ctx.currentTime + .17*i;
      const start = f*(.91+Math.random()*.13);
      note(t,start,start*1.31,loudness,.102,'sine',.03,.023,pan);
      note(t+.063,start*1.26,start*.82,loudness*.64,.086,'sine',.008,.016,pan);
    }
  }

  function update(dt,speed,throttle,sliding,onFoot) {
    const v = Math.abs(speed);
    dt = clamp(dt, .001, .16);
    const acceleration = (onFoot === wasWalking) ? (v-previous)/dt : 0;
    previous = v;
    wasWalking = onFoot;
    if (!active()) return;

    const t = ctx.currentTime;
    shift = Math.max(0,shift-dt);
    if (speed <= 0 || onFoot) gear = 0;
    else if (!shift) {
      const last = gear;
      while (gear < 4 && v > shiftSpeeds[gear]) ++gear;
      while (gear > 0 && v < shiftSpeeds[gear-1]*.73) --gear;
      if (gear !== last) shift = .165;
    }
    const load = throttle && !shift && !onFoot ? 1 : 0;
    const idle = 820 + Math.sin(t*7.2)*22 + Math.sin(t*9.8)*15;
    const target = clamp(455 + v*(speed<0 ? 460 : drive[gear]) + 530*load, idle, 6520);
    rpm += (target-rpm)*(1-Math.exp(-dt*(shift ? 18 : 9)));
    const rev = rpm/6500;
    smooth(exhaust.rate,rpm/1200,.024);
    smooth(exhaust.frequency,410+rev*1110+load*1040);
    smooth(exhaust.level,onFoot ? 0 : (.138+rev*.117+load*.168)*(shift ? .57 : 1));
    smooth(induction.frequency,222+rev*820);
    smooth(induction.level,onFoot ? 0 : .046+rev*.17+load*.14);
    smooth(tires.level,onFoot ? 0 : Math.min(.31,v*.009));
    smooth(tires.frequency,340+v*9);
    smooth(wind.frequency,535+v*33,.28);
    smooth(wind.level,(onFoot ? .054 : .026)+v*.0048+.008*Math.sin(t*1.52),.17);

    const stopping = !onFoot && acceleration < -4.5 ? clamp(v/6,0,1) : 0;
    const skid = sliding && !onFoot ? clamp(v/7,0,1) : 0;
    smooth(rubber.level,.40*skid+.11*stopping);
    smooth(squeal.frequency,795+v*8+86*Math.sin(26*t)+38*Math.sin(57*t),.016);
    smooth(squeal.level,1.35*skid);
    smooth(brake.frequency,2010+v*13+58*Math.sin(t*33));
    smooth(brake.level,stopping*.30);

    if (onFoot && v>.18) {
      stride -= dt*clamp(.87+v*.43,1.2,3.6);
      if (stride<=0) {
        stride += 1;
        const pan = (stepSide++%2 ? .21 : -.21);
        burst(t,220+Math.random()*75,.40,.185,pan);
        burst(t+.029,1180+Math.random()*340,.107,.163,pan);
        note(t,123,65,.066,.13,'sine',.009,0,pan);
      }
    } else stride = 0;
    birdTimer -= dt;
    if (birdTimer < 0 && (onFoot || v<3)) {
      birds();
      birdTimer = 4.7+Math.random()*9;
    }
  }

  return {unlock,toggle,pause,update,horn,chime,bump};
}
