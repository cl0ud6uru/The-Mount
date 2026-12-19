"""Estimate each roof's color from inside the mapped footprint.

Use after footprints.py. Kentucky's high resolution orthophoto (leaf-off)
reduces tree obstruction. If a roof is obscured, try USDA NAIP instead.
The measured values approximate materials, not calibrated reflectance.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image
from shapely import Polygon, contains_xy

def sample(geom,primary,secondary):
    p=Polygon(geom).buffer(-1.6,join_style='mitre')
    if p.is_empty:
        return
    left,top,right,bottom=p.bounds
    if left<-3000 or top<-3300 or max(right,bottom)>=3000:
        return
    rows,cols=np.mgrid[int(top+3300):int(bottom+3301),int(left+3000):int(right+3001)]
    inside=contains_xy(p,cols-2999.5,rows-3299.5)
    rows,cols=rows[inside],cols[inside]
    if not rows.size:
        return
    for layer in (primary,secondary):
        pixels=layer[rows,cols].astype('int16')
        r,g,b=pixels.T
        # Green vegetation, deep shadow and clipped glare are unreliable.
        keep=(g>42)&~((g>r+6)&(g>b+8))&~((g>b+16)&(g>r-7))
        if np.sum(keep)<max(4,len(pixels)*.28):
            continue
        values=pixels[keep]
        # Center of the main brightness distribution avoids edge pixels,
        # chimneys and shadow patches when the two roof slopes differ.
        values=values[np.argsort(values.sum(axis=1))]
        rgb=np.median(values[int(len(values)*.29):int(len(values)*.79)],axis=0)
        if layer is primary:
            rgb += [1,-1,-4]
        else:
            rgb += [0,2,-6]
        rgb=np.clip((rgb-122)*1.05 + 115,32,222)
        red,green,blue=np.round(rgb).astype(int)
        return int((red<<16)+(green<<8)+blue)

north=np.asarray(Image.open('scratch/mw-north.jpg'))
state=np.concatenate([north,np.asarray(Image.open('scratch/mw-ky.jpg'))])
naip=np.concatenate([north,np.asarray(Image.open('scratch/mw.jpg'))])
target=Path('data/buildings.json')
buildings=json.loads(target.read_text())
for b in buildings:
    color=sample(b['p'],state,naip)
    if color is not None:
        b['roofColor']=color
print('Roof colors',sum('roofColor' in b for b in buildings))
print([(b['name'],hex(b.get('roofColor',0))) for b in buildings if 'name' in b])
target.write_text(json.dumps(buildings,separators=(',',':'),ensure_ascii=False))
