import {clinicMain,clinicWing} from './oldMillCornerClinic.js'
import {clinicGrounds} from './oldMillCornerGrounds.js'
import {millOffice} from './oldMillCornerOffice.js'
import {millAnnex} from './oldMillCornerAnnex.js'
import {millTan} from './oldMillCornerTan.js'

// The entrance faces Old Mill Road. A second walk from the Snapp Street
// parking area joins the stairs beside the accessible ramp.
const clinic={
  x:340.55,z:90.06,angle:1.13422,open:true,
  draw(m,b,near){
    clinicMain.draw(m,b,near)
    clinicGrounds.draw(m,b,near)
  },
  collide(solid,post){
    clinicMain.collide(solid,post)
    clinicGrounds.collide(solid,post)
  },
  plan:clinicGrounds.plan
}

export const oldMillCorner=[clinic,clinicWing,millOffice,millTan,millAnnex]
