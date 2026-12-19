"""Fetch source orthophotography for land-cover analysis, 1 m/px.

Run once without arguments for USDA / USGS NAIP via The National Map.
Run again with --ky for Kentucky's KyFromAbove three-inch Phase 3 imagery.
Add --north for just the northern extension of the map.
"""
from io import BytesIO
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import sys
from PIL import Image
state='--ky' in sys.argv
extend='--north' in sys.argv
site=('https://kyraster.ky.gov/arcgis/rest/services/ImageServices/Ky_KYAPED_Phase3_3IN/ImageServer' if state
      else 'https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer')
side=6000
tile=2000
tile_height=300 if extend else tile
top=-3300 if extend else -3000
assert side%tile==0
cache=Path('scratch/canopy')
cache.mkdir(exist_ok=True)
band_ids='0,1,2'
name='mw-ky' if state else 'mw'
if extend:
    name+='-north'
def tile_fetch(pos):
    x0,z0=pos
    path=cache/f'{name}-{x0}-{z0}-{tile}.jpg'
    if path.exists(): return path
    west=-85.545+x0/87770
    north=38.05-z0/111010
    east=west+tile/87770
    south=north-tile_height/111010
    bbox=f'{west:.8f},{south:.8f},{east:.8f},{north:.8f}'
    sr=3857 if state else 4326
    url=f'{site}/exportImage?bbox={bbox}&bboxSR=4326&imageSR={sr}&size={tile},{tile_height}&bandIds={band_ids}&format=jpg&compressionQuality=90&adjustAspectRatio=false&f=image'
    with urlopen(url,timeout=100) as r:
        raw=r.read()
    if raw[:2]!=b'\xff\xd8':
        raise ValueError(raw[:400])
    assert Image.open(BytesIO(raw)).size==(tile,tile_height)
    path.write_bytes(raw)
    print(path,len(raw),flush=True)
    return path
canvas=Image.new('RGB',(side,tile_height if extend else side))
axis=range(-side//2,side//2,tile)
jobs=[(x,z) for z in ([top] if extend else axis) for x in axis]
with ThreadPoolExecutor(max_workers=4) as executor:
    for (x,z),path in zip(jobs,executor.map(tile_fetch,jobs)):
        canvas.paste(Image.open(path),(x+side//2,z-top))
canvas.save('scratch/'+name+'.jpg',quality=94)
