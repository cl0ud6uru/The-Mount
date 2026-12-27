import {sunnysideRanch} from './sunnysideRanch.js'
import {woodpointeRow} from './woodpointeRow.js'
import {liveOaksEntry} from './liveOaksEntry.js'
import {liveOaks} from './liveOaks.js'
import {policeStation} from './policeStation.js'
import {eastStreet} from './eastStreet.js'
import {oldMillSouth} from './oldMillSouth.js'
import {oldMillCorner} from './oldMillCorner.js'
import {dooley} from './dooley.js'
import {eastBend} from './eastBend.js'
import {jasper} from './jasper.js'
import {lloydHouse} from './lloydHouse.js'
import {wesbanco} from './wesbanco.js'
import {winningColors} from './winningColors.js'
import {snappCorner} from './snappCorner.js'
import {justinTrace} from './justinTrace.js'
import {westServices} from './westServices.js'
import {pearls} from './pearls.js'
import {stouts} from './stouts.js'
import {healthcare} from './healthcare.js'
import {insurance} from './insurance.js'
import {crossroadsChurch} from './crossroadsChurch.js'
import {jasperHomes} from './jasperHomes.js'
import {westDormer} from './westDormer.js'
import {westSouth} from './westSouth.js'
import {millWest} from './millWest.js'
import {millEast} from './millEast.js'
import {southLots} from './southLots.js'
import {evansClearing} from './evansClearing.js'
import {evansStore} from './evansStore.js'
import {evansGreen} from './evansGreen.js'
import {snappMinistries} from './snappMinistries.js'
import {collegeYard} from './collegeYard.js'
import {millBend} from './millBend.js'
import {dooleyBend} from './dooleyBend.js'
import {evansHomes} from './evansHomes.js'
import {porterNorth} from './porterNorth.js'
import {westBank} from './westBank.js'
import {branhamEast} from './branhamEast.js'
import {snappEast} from './snappEast.js'
import {bardstownCourt} from './bardstownCourt.js'
import {oldMillLane} from './oldMillLane.js'
import {collegeNorth} from './collegeNorth.js'
import {evansNorth} from './evansNorth.js'
import {evansLoop} from './evansLoop.js'
import {branhamBend} from './branhamBend.js'
import {millRise} from './millRise.js'
import {oldMillGreen} from './oldMillGreen.js'
import {sunnysideWest} from './sunnysideWest.js'
import {millTerrace} from './millTerrace.js'
import {branhamWest} from './branhamWest.js'
import {sunnysideCourt} from './sunnysideCourt.js'
import {westLane} from './westLane.js'
import {millSpur} from './millSpur.js'
import {hilltopSide} from './hilltopSide.js'
import {porterCourt} from './porterCourt.js'
import {waterStreet} from './waterStreet.js'
import {evansFront} from './evansFront.js'
import {evansRear} from './evansRear.js'
import {evansRow} from './evansRow.js'
import {lloydCourt} from './lloydCourt.js'
import {lloydSouth} from './lloydSouth.js'
import {lloydBend} from './lloydBend.js'
import {millYard} from './millYard.js'
import {westLot} from './westLot.js'
import {evansUpper} from './evansUpper.js'
import {evansGables} from './evansGables.js'
import {evansDrive} from './evansDrive.js'
import {evansArc} from './evansArc.js'
import {meadowEntry} from './meadowEntry.js'
import {meadowTerrace} from './meadowTerrace.js'
import {meadowWest} from './meadowWest.js'
import {meadowGarage} from './meadowGarage.js'
import {evansShed} from './evansShed.js'
import {flatlick} from './flatlick.js'
import {eastbrookeStation} from './eastbrookeStation.js'
import {tractorSupply} from './tractorSupply.js'
import {westMill} from './westMill.js'
import {highPoint} from './highPoint.js'
import {eastwood} from './eastwood.js'
import {wawa} from './wawa.js'
import {jimmyJohns} from './jimmyJohns.js'
import {villageLane} from './villageLane.js'
import {village} from './village/index.js'
import {twelveOaks} from './oaks/index.js'
import {eastMill} from './eastMill.js'
import {northCivic} from './northCivic.js'
import {lakeview} from './lakeview.js'
import {oakbrookeRetail} from './oakbrookeRetail.js'
import {southBardstown} from './southBardstown.js'
import {northDining} from './northDining.js'
import {outlyingChurches} from './outlyingChurches.js'
import {springPlace} from './springPlace.js'
import {tireDiscounters} from './tireDiscounters.js'
import {bypassRestaurants} from './bypassRestaurants.js'
import {oldMillShops} from './oldMillShops.js'
import {commons} from './commons.js'
import {kroger} from './kroger.js'
import {campusChurches} from './campusChurches.js'
import {oldMillChurches} from './oldMillChurches.js'
import {financial} from './financial.js'
import {eastbrookePointe} from './eastbrookePointe.js'
import {churches} from './churches.js'
import {washingtonCenter} from './washingtonCenter.js'
import {banks} from './banking.js'
import {generalStores} from './generalStores.js'
import {oakbrooke} from './oakbrooke.js'
import {pncBank,kfc} from './bypass.js'
import {mcdonalds} from './mcdonalds.js'
import {tacoBell} from './tacoBell.js'
import {plaza} from './plaza.js'
import {mainStreet} from './mainStreet.js'
import {northBardstown} from './bardstown/index.js'
import {rectangle,shift} from './kit.js'

// Entries refer to the centers of the surveyed footprints. Sites that share
// an address or brand can have completely different geometry and approaches.
export const sites=[...mainStreet,...plaza,tacoBell,mcdonalds,pncBank,kfc,...oakbrooke,...generalStores,...banks,washingtonCenter,
  ...churches,
  ...eastbrookePointe,
  ...financial,
  ...oldMillChurches,
  ...campusChurches,tireDiscounters,
  ...kroger,
  ...commons,
  ...oldMillShops,
  ...bypassRestaurants,
  ...springPlace,
  ...outlyingChurches,
  ...northDining,
  ...southBardstown,
  ...oakbrookeRetail,
  ...lakeview,
  ...northCivic,
  ...eastMill,
  ...villageLane,
  ...village,
  ...jimmyJohns,
  ...wawa,
  ...eastwood,
  ...highPoint,
  ...westMill,
  ...tractorSupply,
  ...eastbrookeStation,
  ...flatlick,
  ...jasperHomes,
  ...westDormer,
  ...westSouth,
  ...millWest,
  ...millEast,
  ...southLots,
  ...evansClearing,
  ...evansStore,
  ...evansGreen,
  ...snappMinistries,
  ...collegeYard,
  ...millBend,
  ...dooleyBend,
  ...evansHomes,
  ...porterNorth,
  ...westBank,
  ...branhamEast,
  ...snappEast,
  ...bardstownCourt,
  ...oldMillLane,
  ...collegeNorth,
  ...evansNorth,
  ...evansLoop,
  ...branhamBend,
  ...millRise,
  ...oldMillGreen,
  ...sunnysideWest,
  ...millTerrace,
  ...branhamWest,
  ...sunnysideCourt,
  ...westLane,
  ...millSpur,
  ...hilltopSide,
  ...porterCourt,
  ...waterStreet,
  ...evansFront,
  ...evansRear,
  ...evansRow,
  ...lloydCourt,
  ...lloydSouth,
  ...lloydBend,
  ...millYard,
  ...westLot,
  ...evansUpper,
  ...evansGables,
  ...evansDrive,
  ...evansArc,
  ...meadowEntry,
  ...meadowTerrace,
  ...meadowWest,
  ...meadowGarage,
  ...evansShed,
  ...crossroadsChurch,
  ...insurance,
  ...healthcare,
  ...stouts,
  ...pearls,
  ...westServices,
  ...justinTrace,
  ...snappCorner,
  ...winningColors,
  ...wesbanco,
  ...lloydHouse,
  ...eastStreet,
  ...oldMillSouth,
  ...oldMillCorner,
  ...dooley,
  ...eastBend,
  ...jasper,
  ...policeStation,
  ...liveOaks,
  ...liveOaksEntry,
  sunnysideRanch,woodpointeRow,...twelveOaks,...northBardstown]
const lookup=new Map(sites.map(s=>[s.x+','+s.z,s]))
export const siteFor=b=>lookup.get(b.x+','+b.z)

// Survey rectangles sometimes face a side street or the service alley.
// Rotate the architecture, parking plan and obstacles together.
export const siteFrame=(site,b=site)=>site.rotation?shift(b,0,0,site.rotation):b

export function siteColliders(b,circle,polygon){
  const site=siteFor(b)
  if(!site)return false
  b=siteFrame(site,b)
  const solid=(x,z,w,d,a=0)=>polygon(rectangle(b,x,z,w,d,a))
  const post=(x,z,r)=>{
    const p=shift(b,x,z)
    circle(p.x,p.z,r)
  }
  if(site.collide)site.collide(solid,post,b)
  return site.open
}
