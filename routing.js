// Build a directed street graph once. Shared source vertices are the only
// junctions, so two roads crossing at an overpass do not imply a turn.
export function createRouter(roads) {
  const nodes = [], segments = [], ids = new Map();
  function nodeAt(p) {
    const key = p[0] + ',' + p[1];
    if (!ids.has(key)) {
      ids.set(key, nodes.length);
      nodes.push({p, edges: [], neighbors: []});
    }
    return ids.get(key);
  }
  for (const {p, oneway} of roads) {
    for (let i = 1; i < p.length; i++) {
      const a = nodeAt(p[i - 1]), b = nodeAt(p[i]);
      if (a === b) continue;
      const [x, z] = p[i - 1], dx = p[i][0] - x, dz = p[i][1] - z;
      const length = Math.hypot(dx, dz);
      nodes[a].edges.push({id: b, length});
      if (!oneway) nodes[b].edges.push({id: a, length});
      nodes[a].neighbors.push(b);
      nodes[b].neighbors.push(a);
      segments.push({a, b, x, z, dx, dz, length, oneway});
    }
  }

  // Clipping the map can strand cul-de-sacs beyond the last junction.
  // Project waypoints onto the main street network, not those fragments.
  let largest = 0, main = 0;
  for (let i = 0; i < nodes.length; i++) {
    if (nodes[i].component !== undefined) continue;
    const queue = [i];
    nodes[i].component = i;
    for (const id of queue) {
      for (const neighbor of nodes[id].neighbors) {
        if (nodes[neighbor].component !== undefined) continue;
        nodes[neighbor].component = i;
        queue.push(neighbor);
      }
    }
    if (queue.length > largest) {
      largest = queue.length;
      main = i;
    }
  }
  const streets = segments.filter(s => nodes[s.a].component === main);
  const local = segments.filter(s => nodes[s.a].component !== main);
  function snap(x, z, candidates = streets, hit = null) {
    let best = hit ? hit.d2 : Infinity;
    for (const s of candidates) {
      const u = x - s.x, v = z - s.z;
      const t = Math.max(0, Math.min(1, (u*s.dx + v*s.dz) / (s.dx*s.dx + s.dz*s.dz)));
      const d2 = (u - t*s.dx)**2 + (v - t*s.dz)**2;
      if (d2 < best) {
        best = d2;
        hit = {s, t, d2, p: [s.x + t*s.dx, s.z + t*s.dz]};
      }
    }
    return hit;
  }
  const cost = new Float64Array(nodes.length), prev = new Int32Array(nodes.length);
  const closed = new Uint8Array(nodes.length);
  return function route(x, z, destX, destZ) {
    if (!streets.length) return [];
    let from = snap(x, z), to = snap(destX, destZ);
    // Driving entirely within one outlying neighborhood is still possible.
    if (local.length) {
      const first = snap(x,z,local,from), last = snap(destX,destZ,local,to);
      if (nodes[first.s.a].component === nodes[last.s.a].component) {
        from = first;
        to = last;
      }
    }
    if (from.s === to.s && (!from.s.oneway || from.t <= to.t)) {
      return [from.p, to.p];
    }
    // A* with straight-line lower bounds. Start and end can each be
    // partway along a one-way segment, so only legal exits/entries apply.
    cost.fill(Infinity);
    closed.fill(0);
    const heap = [];
    function offer(id, distance, parent) {
      if (distance >= cost[id]) return;
      cost[id] = distance;
      prev[id] = parent;
      const [px, pz] = nodes[id].p;
      const score = distance + Math.hypot(px - to.p[0], pz - to.p[1]);
      let at = heap.length;
      while (at > 0) {
        const up = (at - 1) >> 1;
        if (heap[up].score <= score) break;
        heap[at] = heap[up];
        at = up;
      }
      heap[at] = {id, score};
    }
    if (!from.s.oneway || from.t === 0) offer(from.s.a, from.s.length*from.t, -1);
    offer(from.s.b, from.s.length*(1-from.t), -1);
    let last = -1, nearest = Infinity, reached = false;
    while (heap.length) {
      const {id} = heap[0], tail = heap.pop();
      if (heap.length) {
        let at = 0;
        for (;;) {
          let child = 2*at + 1;
          if (child >= heap.length) break;
          if (child + 1 < heap.length && heap[child+1].score < heap[child].score) child++;
          if (tail.score <= heap[child].score) break;
          heap[at] = heap[child];
          at = child;
        }
        heap[at] = tail;
      }
      if (closed[id]) continue;
      closed[id] = 1;
      if (id === to.s.a || (id === to.s.b && (!to.s.oneway || to.t === 1))) {
        last = id;
        reached = true;
        break;
      }
      // A clipped one-way road may be unreachable in this direction.
      const [px, pz] = nodes[id].p;
      const d2 = (px - destX)**2 + (pz - destZ)**2;
      if (d2 < nearest) { nearest = d2; last = id; }
      for (const edge of nodes[id].edges) offer(edge.id, cost[id] + edge.length, id);
    }
    const route = [];
    if (reached) route.push(to.p);
    for (let id = last; id !== -1; id = prev[id]) route.push(nodes[id].p);
    route.push(from.p);
    route.reverse();
    return route.filter(([px, pz], i) => !i ||
      Math.abs(px - route[i-1][0]) + Math.abs(pz - route[i-1][1]) > 0.0001);
  };
}
