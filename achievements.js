import {christmasEndsAt} from './christmas.js'

// Keep encounters separate from the original landmark discoveries.
export const encounters=[
  {id:'mr-whiskers',name:'Mr. Whiskers',radius:4},
  {id:'nice-old-dudes-bp',name:'The Nice Old Dudes at BP',radius:5},
  {id:'biscuit-shift',name:'The Biscuit Shift',radius:5,detail:'Before the first Blizzard, the bench is already full.'},
  {id:'donut-duty',name:'Donut Duty',radius:6,detail:'No time for red-light runners. It’s donut time.'},
  {id:'tirelessly-waiting',name:'Tirelessly Waiting',radius:6,drive:true,detail:'Are you here for tires? Sorry, we forgot to order them.'},
  {id:'best-pizza-in-town',name:'Best Pizza in Town',radius:5,detail:'Ask three locals where to get pizza. Get one answer.'},
  {id:'tires-tomorrow',name:'Tires Should Be Here Tomorrow',radius:4.5,drive:true,minCarSpeed:2,detail:'Tomorrow is a state of mind, not a delivery date.'},
  {disabled:true,id:'back-room-special',name:'Back Room Special',radius:5,detail:'The manager wants to see you in the back room.'},
  {id:'ice-cream-machine-down',name:'Out of Soft Serve',radius:5,detail:'Sorry, the ice cream machine is down.'},
  {id:'santa-spotter',name:'Santa Spotter',radius:12,drive:true,expires:christmasEndsAt,detail:'Special delivery for Mount Washington. Merry Christmas!'},
]
const key='ky.drive.achievements'

export function createEncounterAchievements(locations={},getStorage=()=>globalThis.localStorage,now=Date.now){
  const unlocked=new Set()
  const expired=entry=>entry.expires && now()>=entry.expires
  try{
    const saved=JSON.parse(getStorage().getItem(key)||'[]')
    if(Array.isArray(saved))for(const {id} of encounters)if(saved.includes(id))unlocked.add(id)
  }catch{}
  return {
    check(player,canApproach=()=>true){
      for(const entry of encounters){
        if(entry.disabled||unlocked.has(entry.id)||(!player.onFoot&&!entry.drive)||expired(entry))continue
        if(entry.minCarSpeed&&(player.onFoot||Math.abs(player.speed||0)<entry.minCarSpeed))continue
        const p=locations[entry.id]?.()
        if(!p||Math.hypot(p.x-player.x,p.z-player.z)>=entry.radius||!canApproach(player,p))continue
        unlocked.add(entry.id)
        try{getStorage().setItem(key,JSON.stringify([...unlocked]))}catch{}
        return entry
      }
    },
    list:()=>encounters.filter(entry=>!entry.disabled&&(!expired(entry)||unlocked.has(entry.id)))
      .map(entry=>({name:entry.name,unlocked:unlocked.has(entry.id)})),
  }
}
