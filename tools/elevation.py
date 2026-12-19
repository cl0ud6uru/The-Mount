"""Bake USGS 3DEP elevation and NAIP land cover for the distant Kentucky hills.

Run at project root with Python 3, NumPy, SciPy and Pillow. The game uses
metres relative to 38.05° N, 85.545° W. The 24.576 km square covers any
playable location plus ~9 km in each direction. No network used in game.
"""
from pathlib import Path
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, zoom

RADIUS = 12288
SIZE = 1024
bbox = ','.join(f'{v:.9f}' for v in (
    -85.545 - RADIUS/87770, 38.05 - RADIUS/111010,
    -85.545 + RADIUS/87770, 38.05 + RADIUS/111010))
cache = Path('scratch/relief')
cache.mkdir(exist_ok=True,parents=True)
endpoints = dict(
    elevation='https://elevation.nationalmap.gov/arcgis/rest/services/3DEPElevation/ImageServer',
    imagery='https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer',
)

def extract(which):
    dem = which=='elevation'
    size = SIZE if dem else SIZE*2
    path = cache / ('3dep.tif' if dem else 'naip.jpg')
    params = 'format=tiff&pixelType=F32&interpolation=RSP_BilinearInterpolation' if dem else 'format=jpg&bandIds=0,1,2&compressionQuality=89'
    if not path.exists():
        url = f'{endpoints[which]}/exportImage?bbox={bbox}&bboxSR=4326&imageSR=4326&size={size},{size}&adjustAspectRatio=false&{params}&f=image'
        with urlopen(url,timeout=95) as r:
            raw = r.read()
        if not raw.startswith((b'II*',b'MM\x00',b'\xff\xd8')):
            raise ValueError(raw[:500])
        path.write_bytes(raw)
    source = Image.open(path)
    assert source.size == (size, size)
    pixels = np.asarray(source).astype('float32')
    print(path, source.mode, pixels.shape, pixels.min(), pixels.max(), pixels[size//2, size//2], flush=True)
    return pixels

with ThreadPoolExecutor(max_workers=2) as pool:
    elevation, photo = pool.map(extract,['elevation','imagery'])

# At 12 m per pixel dense tree cover is generally darker and more saturated
# than open fields. Use this only to suggest colour and canopy on distant hills.
r,g,b = photo.transpose(2,0,1)
green = np.clip((2*g-r-b-2)/24,0,1)
dark = np.clip((144-g)/68,0,1)
forest = np.clip(.8*dark+.4*green-.18,0,1)
forest = forest.reshape(SIZE,2,SIZE,2).mean(axis=(1,3))
forest = gaussian_filter(forest,.7)

# Slope illumination from the same west-southwesterly sun as the renderer.
# X increases east, Z south. Keep the three channels unpremultiplied.
# 32 m output grid. Bilinear resampling keeps each pixel at its geographic centre.
def resample(array):
    return zoom(array,.75,order=1,mode='nearest',grid_mode=True)
elevation = resample(elevation)
forest = resample(forest)
dz,dx = np.gradient(gaussian_filter(elevation,.8),32)
light = np.clip(.5 + 2.15*(.78*dx - .64*dz),0,1)
assert 60 < elevation.min() < elevation.max() < 315
terrain = np.stack([
    np.round(elevation-60),
    np.round(light*7)*36,
    np.round(forest*15)*17
],axis=-1)
out = Path('data/relief.png')
Image.fromarray(terrain.astype('uint8')).save(out,optimize=True)
print(out, out.stat().st_size, 'bytes')
