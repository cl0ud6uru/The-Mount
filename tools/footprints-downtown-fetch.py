"""Read public KyFromAbove Phase 3, about 3 inches/pixel. Use exact ground bounds."""
from pathlib import Path
from urllib.request import urlopen
from concurrent.futures import ThreadPoolExecutor
from io import BytesIO
from PIL import Image

root=Path('scratch/cover')
root.mkdir(exist_ok=True)
def fetch(job):
    x0,z0=job
    path=root/f'ky{x0}_{z0}.jpg'
    if path.exists():
        return path
    w,px=250,3276
    bbox=','.join(map(str,(-85.545+x0/87770,38.05-(z0+w)/111010,-85.545+(x0+w)/87770,38.05-z0/111010)))
    url=f'https://kyraster.ky.gov/arcgis/rest/services/ImageServices/Ky_KYAPED_Phase3_3IN/ImageServer/exportImage?bbox={bbox}&bboxSR=4326&imageSR=3857&size={px},{px}&format=jpg&compressionQuality=94&adjustAspectRatio=false&f=image'
    with urlopen(url,timeout=75) as r:
        data=r.read()
    assert Image.open(BytesIO(data)).size==(px,px)
    path.write_bytes(data)
    print(path,len(data),flush=True)
    return path
jobs=[(x,z) for z in [0,-250,250,-500] for x in [0,250,-250,-500]]
with ThreadPoolExecutor(max_workers=4) as e:
    list(e.map(fetch,jobs))
