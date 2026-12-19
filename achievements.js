// Keep encounters separate from the original landmark discoveries.
export const encounters=[
  {id:'mr-whiskers',name:'Mr. Whiskers',radius:4},
  {id:'nice-old-dudes-bp',name:'The Nice Old Dudes at BP',radius:5},
  {id:'biscuit-shift',name:'The Biscuit Shift',radius:5,detail:'Before the first Blizzard, the bench is already full.'},
  {id:'donut-duty',name:'Donut Duty',radius:6,detail:'No time for red-light runners. It’s donut time.'},
]
const key='ky.drive.achievements'

export function createEncounterAchievements(locations={},getStorage=()=>globalThis.localStorage){
  const unlocked=new Set()
  try{
    const saved=JSON.parse(getStorage().getItem(key)||'[]')
    if(Array.isArray(saved))for(const {id} of encounters)if(saved.includes(id))unlocked.add(id)
  }catch{}
  return {
    check(player,canApproach=()=>true){
      if(!player.onFoot)return
      for(const entry of encounters){
        if(unlocked.has(entry.id))continue
        const p=locations[entry.id]?.()
        if(!p||Math.hypot(p.x-player.x,p.z-player.z)>=entry.radius||!canApproach(player,p))continue
        unlocked.add(entry.id)
        try{getStorage().setItem(key,JSON.stringify([...unlocked]))}catch{}
        return entry
      }
    },
    list:()=>encounters.map(entry=>({name:entry.name,unlocked:unlocked.has(entry.id)})),
  }
}
