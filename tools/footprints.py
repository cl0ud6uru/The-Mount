"""Prepare Mount Washington footprints from Overture, OSM and FEMA/ORNL.

Requires shapely 2.x. First run footprints-overture.py, footprints-fema.py and
extract.py. All layers use the same local projection as the game. Coordinates
and estimated heights in the output are meters. Roof heights, siding, colors,
and precise retail uses are not known from these sources.
"""
import json
from collections import Counter
from pathlib import Path
from shapely import Polygon, STRtree, LineString, box, Point

BOUNDS = box(-3500,-3500,3500,3500)
def ndjson(name):
    with open('scratch/'+name+'.ndjson') as f:
        for line in f:
            yield json.loads(line)

def project(ring):
    return Polygon([((x + 85.545)*87770,(38.05 - lat)*111010) for x,lat in ring])

def valid(poly):
    return poly.area >= 10 and poly.is_valid and BOUNDS.contains(poly.centroid)

def fema_use(tags):
    use = tags.get('OCC_CLS')
    if tags.get('PRIM_OCC')=='Pre-K - 12 Schools':
        return 'school'
    return {'Commercial':'shop','Industrial':'industrial','Government':'civic'}.get(use)

def osm_use(t):
    kind,amenity = t.get('building'),t.get('amenity')
    if kind=='roof':
        return 'roof'
    if t.get('shop') or t.get('office') or amenity in ('pharmacy','bank','restaurant','cafe','fuel','fast_food') or t.get('leisure')=='fitness_centre':
        return 'shop'
    if amenity=='place_of_worship':
        return 'church'
    if amenity in ('police','post_office','library','fire_station'):
        return 'civic'
    return {'house':'house','residential':'house','church':'church','retail':'shop','commercial':'shop','industrial':'industrial','school':'school','public':'civic','barn':'shed','garage':'shed'}.get(kind)

# Reference uses come from the best overlapping parcel-scale building record.
# OSM annotations take precedence over broad FEMA occupancy classes.
fema = []
for feature in ndjson('fema'):
    geom = feature['geometry']
    polygons = [geom['coordinates']] if geom['type']=='Polygon' else geom['coordinates']
    for rings in polygons:
        p = project(rings[0])
        if valid(p):
            fema.append((p,fema_use(feature['properties'])))
ftree = STRtree([p for p,_ in fema])
ways = json.loads(Path('scratch/ways.json').read_text())
osm = {w['id']:w for w in ways if w['tags'].get('building') and len(w['p'])>=4}
roads = STRtree([LineString(w['p']) for w in ways if w['tags'].get('highway') in ('trunk','primary','secondary','tertiary','residential','service','unclassified') and len(w['p'])>1])

records=[]
def add(p,source,kind=None,name=None,height=None):
    if not valid(p):
        return
    if source!='osm' and roads.query(p,predicate='intersects').size:
        return
    if not kind and source!='fema':
        candidates = ftree.query(p,predicate='intersects')
        if candidates.size:
            overlap,best = max((fema[i][0].intersection(p).area,i) for i in candidates)
            if overlap>0.33*p.area:
                kind=fema[best][1]
    coords = [[round(x,2), round(z,2)] for x,z in p.exterior.coords[:-1]]
    if not Polygon(coords).is_valid:
        return
    row = dict(p=coords,source=source)
    if kind:
        row['type']=kind
    if name:
        row['name']=name
    if height and 0.5 < height < 100:
        row['height']=round(height,2)
    records.append((p,row))

seen = set()
for obj in ndjson('overture'):
    src = obj['sources'][0]
    p = project(obj['geometry']['coordinates'][0])
    kind = None
    name = (obj.get('names') or {}).get('primary')
    if src['provider']=='osm':
        id = int(src['record_id'].split('@')[0][1:])
        seen.add(id)
        if id in osm:
            way = osm[id]
            p = Polygon(way['p'])
            kind = osm_use(way['tags'])
            name = way['tags'].get('name') or name
    add(p,src['provider'],kind,name,obj.get('height'))
for id,way in osm.items():
    if id not in seen:
        add(Polygon(way['p']),'osm',osm_use(way['tags']),way['tags'].get('name'))

# Fill omissions with separate mapped footprints only. Never stack the
# FEMA geometry on an existing OSM or Microsoft footprint.
reference = STRtree([p for p,_ in records])
for p,kind in fema:
    if reference.query(p,predicate='intersects').size==0:
        add(p,'fema',kind)

# A store unit mapped inside a larger building should not be a second volume.
# Retain its label on the containing retail building instead.
out=[]
tree=STRtree([p for p,_ in records])
for i,(p,row) in enumerate(records):
    if p.contains(Point(244,154)) and p.area<260:
        continue  # Former Barnes House, demolished since source imagery
    containers=[j for j in tree.query(p,predicate='within') if j!=i and records[j][0].area>p.area]
    if containers:
        larger=records[containers[0]][1]
        if row.get('name'):
            larger.setdefault('name',row['name'])
        continue
    out.append(row)
print(len(out), Counter(r['source'] for r in out), Counter(r.get('type') for r in out), sum(bool(r.get('height')) for r in out),'heights')
Path('data').mkdir(exist_ok=True)
Path('data/buildings.json').write_text(json.dumps(out,separators=(',',':'),ensure_ascii=False))
