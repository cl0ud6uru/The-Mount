"""Retrieve only local building rows from Overture's public, spatially sorted GeoParquet.

Run from project root with Python 3, pyarrow and shapely. The release can be
overridden when Overture retires an old monthly release.
"""
import concurrent.futures as cf
import json
from pathlib import Path
import sys
import urllib.request
import pyarrow as pa
import pyarrow.parquet as pq
from shapely import from_wkb, to_geojson

cache = Path("scratch")
cache.mkdir(exist_ok=True)
version = sys.argv[1] if len(sys.argv)>1 else "2026-12-16.0"
catalog = f"https://stac.overturemaps.org/{version}/buildings/building"
west, south, east, north = -85.59, 38.01, -85.5, 38.09

def overlaps(bounds):
    a, b, c, d = bounds
    return a <= east and b <= north and c >= west and d >= south

def get_json(url):
    with urllib.request.urlopen(url, timeout=45) as response:
        return json.load(response)

def download(links):
    asset = get_json(links)["assets"]["aws"]
    size = asset["file:size"]
    def fetch(start, end):
        req = urllib.request.Request(asset["href"],headers={"Range":f"bytes={start}-{end-1}"})
        with urllib.request.urlopen(req, timeout=60) as response:
            if response.status!=206:
                raise RuntimeError(f"Expected HTTP byte range, received {response.status}")
            return start, response.read()
    # Sparse file allows PyArrow to inspect the footer and read just selected row groups.
    path = cache / "building.part.parquet"
    with path.open("wb") as dst:
        dst.write(b'PAR1')
        offset, tail = fetch(size-1048576,size)
        if int.from_bytes(tail[-8:-4],"little")+8 > len(tail):
            offset,tail = fetch(size-int.from_bytes(tail[-8:-4],"little")-8,size)
        dst.seek(offset)
        dst.write(tail)
    parquet = pq.ParquetFile(path)
    names = parquet.schema.names
    groups = []
    for i in range(parquet.num_row_groups):
        group = parquet.metadata.row_group(i)
        def bounds(key, kind):
            return getattr(group.column(names.index(key)).statistics, kind)
        if overlaps((bounds('xmin','min'),bounds('ymin','min'),bounds('xmax','max'),bounds('ymax','max'))):
            start = min(c.dictionary_page_offset or c.data_page_offset for c in [group.column(j) for j in range(group.num_columns)])
            end = max((c.dictionary_page_offset or c.data_page_offset)+c.total_compressed_size for c in [group.column(j) for j in range(group.num_columns)])
            groups.append((i,start,end))
    print('Downloading',len(groups),'row groups,',sum(end-start for _,start,end in groups),'bytes',flush=True)
    with path.open('r+b') as dst, cf.ThreadPoolExecutor(max_workers=4) as executor:
        for start, data in executor.map(lambda item:fetch(*item[1:]),groups):
            dst.seek(start)
            dst.write(data)
    for i,_,_ in groups:
        table = parquet.read_row_group(i)
        for index, bbox in enumerate(table.column('bbox').to_pylist()):
            if not overlaps([bbox[key] for key in ('xmin','ymin','xmax','ymax')]):
                continue
            obj = {key:table.column(key)[index].as_py() for key in table.column_names if key!='bbox'}
            obj['geometry'] = json.loads(to_geojson(from_wkb(obj['geometry'])))
            yield obj
    path.unlink()

collection = get_json(catalog+"/collection.json")
items = [item['href'] for item in collection["links"] if item['rel']=='item']
with (cache/'overture.ndjson').open('w') as output:
    for link, bbox in zip(items,collection['extent']['spatial']['bbox'][1:],strict=True):
        if overlaps(bbox):
            print('Matched',link,flush=True)
            for obj in download(link):
                print(json.dumps(obj,separators=(',',':'),default=str),file=output)
