"""Estimate canopy from USDA NAIP, then sample plausible individual trees.

Requires scipy, numpy, Pillow, shapely. Run footprints-imagery.py first.
Run both scripts again with --north to append the Waterford Road extension.
Site, height and species are representative, not individual tree survey data.
"""
import json
import sys
from collections import Counter
from pathlib import Path
import numpy as np
from scipy.ndimage import uniform_filter, distance_transform_edt
from shapely import LineString, Polygon
from PIL import Image, ImageDraw

ground = Path('data')
extend='--north' in sys.argv
top=-3300 if extend else -3000
height_px=300 if extend else 6000
def load(name):
    return json.loads((ground/(name+'.json')).read_text())
def pixel(p):
    return [(int(round(x+3000)),int(round(z-top))) for x,z in p]
def block(points):
    draw.polygon(pixel(points),fill=1)
def pool(a):
    return a.reshape(height_px//3,3,2000,3).mean(axis=(1,3),dtype=np.float32)
def density(a,w):
    return uniform_filter(a,size=w)
rng=np.random.default_rng(402044)
roads = load('roads') + load('paths')
mask = Image.new('L',(6000,height_px))
draw = ImageDraw.Draw(mask)
for road in roads:
    shape = LineString(road['p']).buffer(road['width']/2 + (2 if road['lanes']==0 else 3.4),quad_segs=3)
    block(shape.exterior.coords)
road_distance = distance_transform_edt(pool(np.asarray(mask))==0)*3
for b in load('buildings'):
    p=Polygon(b['p']).minimum_rotated_rectangle.buffer(3.5,quad_segs=2)
    block(p.exterior.coords)
for way in json.loads(Path('scratch/ways.json').read_text()):
    t=way['tags']
    if len(way['p'])>=3 and (t.get('natural')=='water' or t.get('amenity')=='parking' or t.get('leisure') in ('pitch','swimming_pool','tennis_court','playground')):
        block(way['p'])
if (ground/'features.json').exists():
    for items in load('features').values():
        for x,z,*_ in items:
            draw.ellipse((x+2998,z-top-2,x+3002,z-top+2),fill=1)
if (ground/'parking.json').exists():
    slots=np.asarray(load('parking'))[:,:2]+[3000,-top]
    for x,z in slots:
        draw.ellipse((x-3.8,z-3.8,x+3.8,z+3.8),fill=1)
existing=[]
if extend:
    assert min(z for road in roads for _,z in road['p'])<-3290, 'Update northern road segments first'
    existing=[r for r in load('trees') if r[1]>=-3000]
    for x,z,*_ in existing:
        if z<-2992:
            draw.ellipse((x+2994,z-top-6,x+3006,z-top+6),fill=1)
allowed=pool(np.asarray(mask))==0

rgb = np.asarray(Image.open('scratch/mw-north.jpg' if extend else 'scratch/mw.jpg'))
r,g,b = [rgb[:,:,i].astype('int16') for i in range(3)]
# Woody canopy has alternating green and dark bands at the scale of a
# tree crown. A grass lawn has less variation and higher overall brightness.
foliage=pool((g-r>=7)&(g-b>=7)&(r<97)&(g<119)&(g>36))
shade=pool((r<60)&(g<76)&(b<73))
mean=pool(g)
variance=np.maximum(0,density(pool(g.astype(np.float32)**2),3)-density(mean,3)**2)
texture=np.clip((np.sqrt(variance)-9)/14,0,1)
green=density(foliage,3)
dark=density(shade,3)
canopy=(green>.18)&(dark>.105)&(mean<119)&(foliage>.14)&(texture>.12)
edge=density(canopy.astype(np.float32),7)
# Spend the most geometry on street trees, hedgerows and forest edges.
# Large woodland interiors remain recognizable from the map.
suitable=canopy & allowed
y,x=np.where(suitable)
print('Targetable cells',len(x),'area',round(len(x)*9/1e6,2),'km²',flush=True)
quality=(.5+texture[y,x])*(.48+green[y,x])*(.5+foliage[y,x])
weight=(1+9*np.exp(-road_distance[y,x]/45))*(1+2*(1-edge[y,x]))*quality
order=np.argsort(rng.exponential(size=len(x))/weight)
trees=[]
taken=np.zeros_like(allowed)
target=round(len(x)*26000/1216827) if extend else 26000
nearby=0
for k in order:
    i,j=y[k],x[k]
    if taken[i,j]:
        continue
    px,pz=3*j-2998.5,3*i+top+1.5
    patch=edge[i,j]
    if road_distance[i,j]<45:
        nearby+=1
    if rng.random()<(.07+.23*max(0,.55-patch)):
        kind=2
        height=rng.uniform(1.3,3.2)
    else:
        kind=int(rng.random()<(.11+.17*max(0,.5-patch)))
        height=np.clip(rng.normal(7.6+6.4*patch,2.65),3.4,17.8)
    trees.append([round(float(px+rng.uniform(-1,1)),1),round(float(pz+rng.uniform(-1,1)),1),round(float(height),1),kind])
    taken[max(0,i-1):i+2,max(0,j-1):j+2]=True
    if height>10:
        taken[max(0,i-2):i+3,j]=True
        taken[i,max(0,j-2):j+3]=True
    if len(trees)>=target:break
trees.sort(key=lambda r:(int(r[1]//100),int(r[0]//100)))
print('Trees',len(trees),'within 45 m',nearby,Counter(a[-1] for a in trees))
(ground/'trees.json').write_text(json.dumps(existing+trees,separators=(',',':')))
