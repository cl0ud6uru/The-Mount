from pathlib import Path
import numpy as np, math, json, random
from PIL import Image,ImageDraw
from shapely import Polygon,Point,LineString,STRtree
from scipy import ndimage
random.seed(51)
def load(name):
 return json.load(open('data/'+name+'.json'))
def save(name,arr):
 print(name,len(arr))
 Path('data/'+name+'.json').write_text(json.dumps(arr,separators=(',',':'),ensure_ascii=False))
roads=load('roads')
ways=json.load(open('scratch/ways.json'))
raw=load('buildings')
places=load('places') if Path('data/places.json').exists() else []
print('Preparing geographic features...')
bpolys=[Polygon(b['p']).buffer(0) for b in raw]
bt=STRtree(bpolys)
rpolys=[LineString(r['p']) for r in roads if r['type']!='service']
rt=STRtree(rpolys)
for a in places:
 # Tenant pins share the surveyed building and must not relabel its footprint.
 if a.get("unit"):continue
 if a['type']=='park' or 'tower' in a['name'].lower() or 'fountain' in a['name'].lower():continue
 pt=Point(a['x'],a['z'])
 idx=bt.nearest(pt)
 building=raw[idx]
 if bpolys[idx].distance(pt)<27:
  print(a['name'],building.get('name',''),int(round(bpolys[idx].distance(pt))),int(bpolys[idx].area))
  if building.get('type')!='roof':building['type']=a['type']
  building['name']=a['name']
buildings=[]
for b,p in zip(raw,bpolys):
 if p.area<7:continue
 q=p.minimum_rotated_rectangle
 c=q.centroid
 x,z=c.x,c.y
 if abs(x)>3040 or not -3340<z<3040:continue
 if any(math.hypot(x-a,z-d)<r for a,d,r in [(118.84,97.5,4),(153.29,48.54,2),(2589.62,-513.8,21),(-2243.05,1760.75,17)]):continue
 road=rpolys[rt.nearest(c)]
 goal=road.interpolate(road.project(c))
 vx,vz=goal.x-x,goal.y-z
 name=b.get('name','').lower()
 if any(t in name for t in ('library','city hall','kroger','farmers market','first baptist')):vx,vz=-.5,1
 if 'valumarket' in name:vx,vz=.5,-1
 if 'chargers' in name:continue
 typ=b.get('type') or ('shed' if p.area<45 else 'industrial' if p.area>900 else 'house')
 options=[]
 for (a,f),(u,v) in zip(list(q.exterior.coords),list(q.exterior.coords)[1:]):
  ox,oz=(a+u)/2-x,(f+v)/2-z
  w,d=math.hypot(u-a,v-f),2*math.hypot(ox,oz)
  angle=math.atan2(ox,oz)
  score=(ox*vx+oz*vz)/d/max(.001,math.hypot(vx,vz))+.13*min(1,w/d)
  options.append((score,w,d,angle))
 _,w,d,angle=max(options)
 if min(w,d)<1:continue
 b.update(x=round(x,2),z=round(z,2),w=round(w,2),d=round(d,2),angle=round(angle,5),type=typ)
 if any(math.hypot(x-a,z-d)<2 for a,d in [(-1757,1032),(-1879,-1487),(996.58,-679.45),(1003.69,-691.06)]):continue
 if 'farmers market' in name:
  # KyFromAbove Phase 3. Use the pavilion roof instead of the entire parcel.
  b.update(x=124,z=64,w=13.5,d=46,angle=-.574,source='KyFromAbove')
  c,s=math.cos(b['angle']),math.sin(b['angle'])
  b['p']=[[round(124+c*u+s*v,2),round(64-s*u+c*v,2)] for u,v in
          [(6.75,-23),(-3.5,-23),(-3.5,-10),(-6.75,-10),(-6.75,23),(6.75,23)]]
 buildings.append(b)
save('town',buildings)
water=[]
for w in ways:
 t=w['tags']
 if t.get('natural')=='water' or t.get('leisure')=='swimming_pool':
  if max(abs(i) for i in w['p'][0])<3000:water.append(w['p'])
save('water',water)
# Coarse land cover inferred from color and texture of Kentucky's orthoimagery.
im=Image.new('RGB',(6000,6300))
im.paste(Image.open('scratch/mw-north.jpg'),(0,0))
im.paste(Image.open('scratch/mw-ky.jpg'),(0,300))
r,g,b=[np.asarray(ch,dtype=np.int16) for ch in im.split()]
mask=((g-b<9)&(r-b<19)&(r-g<11)&(g>58))|((g-b<15)&(g>165))
cover=ndimage.uniform_filter(mask.astype('float32'),4)
asphalt=ndimage.binary_closing(cover>.48,iterations=2)
lot=Image.fromarray(asphalt.astype('uint8')*255)
pave=ImageDraw.Draw(lot)
busy=Image.new('L',im.size,0)
draw=ImageDraw.Draw(busy)
def px(p):return [(round(x+3000),round(z+3300)) for x,z in p]
for w in ways:
 if w['tags'].get('amenity')=='parking':pave.polygon(px(w['p']),fill=255)
for b in buildings:
 draw.polygon(px(b['p']),fill=255)
for r in roads:
 draw.line(px(r['p']),fill=255,width=round(r['width']+2))
for a in water: draw.polygon(px(a),fill=255)
lot.resize((4096,4096),Image.Resampling.BILINEAR).point(lambda v: 255 if v>124 else 0,mode='1').save('data/ground.png')
ok=ndimage.minimum_filter((np.asarray(lot)>128)&(np.asarray(busy)==0),size=4)
parking=[]
done=set()
for b in buildings:
 if b['type'] not in ('shop','church','school','industrial','civic'):continue
 x,z,ang=b['x'],b['z'],b['angle']
 sn,cs=math.sin(ang),math.cos(ang)
 for j in range(3):
  t=b['d']/2+6+j*13
  for k in range(-min(15,int(b['w']/6)+1),min(15,int(b['w']/6)+2)):
   xx=x+t*sn+cs*2.95*k
   zz=z+t*cs-sn*2.95*k
   if abs(xx)>=2995 or zz<=-3295 or zz>=2995:continue
   if not all(ok[round(zz+3300+cs*m),round(xx+3000+sn*m)] for m in [-1.6,0,1.6]):continue
   if (round(xx/2.8),round(zz/2.8)) in done:continue
   done.add((round(xx/2.8),round(zz/2.8)))
   parking.append([round(xx,1),round(zz,1),round(ang,4)])
save('parking',parking)
