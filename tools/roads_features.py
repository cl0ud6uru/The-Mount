"""Prepare street furniture from the game street graph. Requires Shapely >= 2.
Signal locations and street names © OpenStreetMap contributors (ODbL).
North Bardstown Road pole locations and cable-supported signals estimated from
KyFromAbove 3-inch Phase 3 orthophotography. Other street furniture inferred.
"""
from collections import defaultdict
from pathlib import Path
from math import atan2, sin, cos, hypot, pi
import json
import shapely as sh

BASE = Path(__file__).resolve().parents[1]
roads = json.loads((BASE/'data/roads.json').read_text())
buildings = json.loads((BASE/'data/buildings.json').read_text())
nodes = json.loads((BASE/'scratch/nodes.json').read_text())
signals = {(n['x'], n['z']): n['tags'] for n in nodes if n['tags'].get('highway') == 'traffic_signals'}

# All frames use +Z for the front of a sign and +X for the viewer's right.
def offset(p, a, x, z):
    return round(p[0] + cos(a)*x + sin(a)*z, 2), round(p[1] - sin(a)*x + cos(a)*z, 2)

def angle(a, b):
    return round(atan2(b[0] - a[0], b[1] - a[1]), 4)

def distance(a, b):
    return hypot(a[0]-b[0], a[1]-b[1])

geometry = [sh.LineString(r['p']) for r in roads]
bounds = sh.STRtree([g.buffer(r['width']/2 + .36, quad_segs=3) for g,r in zip(geometry, roads)]
                    + [sh.Polygon(b['p']).buffer(.85, quad_segs=2) for b in buildings if len(b['p']) >= 3])
occupied = defaultdict(list)

def reserve(p, min_spacing=1.8):
    i,j = int(p[0]//15), int(p[1]//15)
    if any(distance(p, q) < min_spacing for u in range(i-1,i+2)
           for v in range(j-1,j+2) for q in occupied[u,v]):
        return False
    if bounds.query(sh.Point(p), predicate='intersects').size:
        return False
    occupied[i,j].append(p)
    return True

graph = defaultdict(list)
for r in roads:
    for a,b in zip(r['p'], r['p'][1:]):
        graph[tuple(a)].append((r, angle(a,b), not r['oneway'], b))
        graph[tuple(b)].append((r, angle(b,a), True, a))
rank = {'service': 0, 'living_street':1, 'residential':2, 'unclassified':3,
        'tertiary':4, 'secondary':5, 'trunk_link':6, 'trunk':7}
out = {k:[] for k in ('lights','stops','poles','lamps','limits')}
# Approximate mast bases identified by crossarms, cable traces and shadows:
# KY 44 at North Bardstown, and the Meadowview Drive junction to the north.
# Winding order is important. Each approach uses its far-side cable span.
corners = {
    (293.85,205.48): [(291.9,190.1),(308.2,202.8),(293.3,218.4),(277.5,209.4)],
    (-248.74,-351.46): [(-261.1,-365.6),(-243.6,-366.1),(-237.7,-349.1),(-254.3,-340.8)]
}
for supports in corners.values():
    for p in supports:
        occupied[int(p[0]//15),int(p[1]//15)].append(p)
controls = set()
for loc, info in signals.items():
    approaches = graph[loc]
    for r, yaw, incoming, prev in approaches:
        if not incoming or tuple(prev) in signals:
            continue
        directional = 'traffic_signals:direction' in info
        if directional and r['p'].index(list(loc)) < r['p'].index(prev):
            continue
        cross = [s for s,b,_,_ in approaches if abs(cos(b-yaw)) < .68]
        cross_width = max([s['width'] for s in cross] or [7.9])
        cross_name = next((s['name'] for s in cross if s['name']), '')
        if directional:
            cross_name = 'North Bardstown Road' if r['type']=='trunk' else 'Mt Washington Bypass'
        on_bypass = (abs(loc[0]) > 300 and loc[1] < -1700) or 405 < loc[0]
        phase = int(r['type']!='trunk') if on_bypass else int(r['name'] not in ('Old Mill Road','North Bardstown Road'))
        if loc == (293.85,205.48):
            phase = int(r['name'] == 'Old Mill Road')
        lanes = min(3, r['lanes'] if r['oneway'] else max(1,r['lanes']//2))
        center = 0 if r['oneway'] else r['width']/4
        if loc in corners:
            supports=corners[loc]
            sides=list(zip(supports,supports[1:]+supports[:1]))
            p,q=min(sides,key=lambda side:sum(x*sin(yaw)+z*cos(yaw) for x,z in side))
            if (p[0]-q[0])*cos(yaw) - (p[1]-q[1])*sin(yaw)<0:
                p,q=q,p
            out['lights'].append([*loc,yaw,*p,0,lanes,phase,cross_name,*q])
            controls.add(loc)
            continue
        # Set mast arms beyond the crossing. Shift the mounting point if
        # the roads meet at an angle or a building is in the way.
        done = False
        for extra in (0,1.5,3,4.5,6,8,10,12,-1,-2):
            if done:
                break
            for margin in (1.45,2.5,4):
                side = r['width']/2 + margin
                depth = -(18 if directional else cross_width/2 + 1.7) - extra
                p = offset(loc,yaw,side,depth)
                if not reserve(p):
                    continue
                out['lights'].append([*loc,yaw,*p,round(side-center,2),lanes,phase,cross_name])
                done = True
                controls.add(loc)
                break

for loc, approaches in graph.items():
    if len(approaches) < 3 or any(distance(loc,s) < 34 for s in signals):
        continue
    branches = [s for s in approaches if s[0]['name'] and s[0]['type']!='service']
    if len(branches) < 3:
        continue
    # Paired opposite branches outrank a side street of the same class.
    def priority(v):
        r,a,_,_=v
        straight = any(w['name']==r['name'] and cos(a-b)<-.65 for w,b,_,_ in branches)
        return (rank[r['type']], straight)
    main = max(branches, key=priority)
    choices = [v for v in branches if v[2] and v[0]['name'] != main[0]['name']
               and abs(cos(v[1]-main[1])) < .82 and rank[v[0]['type']] < 5]
    named = False
    for r,yaw,_,_ in choices:
        for extra in (0,1,2,3.3,4.5,6.5):
            p = offset(loc,yaw,r['width']/2 + 1.22,main[0]['width']/2+2.1+extra)
            if reserve(p):
                out['stops'].append([*p,yaw,main[0]['name'] if not named else '',r['name'] if not named else ''])
                named = True
                break

# Merge split OSM stretches so pole spacing remains continuous through junctions.
town = defaultdict(list)
for r,g in zip(roads,geometry):
    if r['type'] not in ('trunk','secondary','tertiary','unclassified','residential') or not r['name']:
        continue
    town[r['name']].append(g)

def at(line,t):
    p = line.interpolate(t)
    return (p.x,p.y)
def nearby(line,t):
    return angle(at(line, max(0,t-3)),at(line,t+3))

for name, lines in town.items():
    for line in sh.get_parts(sh.line_merge(sh.MultiLineString(lines))):
        size = line.length
        arterial = name in ('North Bardstown Road','Old Mill Road','Mt Washington Bypass','Bardstown Road')
        urban = name in ('North Bardstown Road','Old Mill Road','Flatlick Road','Stringer Lane','Snapp Street',
            'East Street','West Street','West Avenue','College Street','Water Street','Evans Lane',
            'Meadowview Drive','Wales Run Road','Landis Lane','Greenbriar Road','Fisher Lane','Oakbrooke Drive')
        highway = name in ('Mt Washington Bypass','Bardstown Road')
        spacing = 42 if urban else 61
        # Wire runs follow urban roads. Highway medians are left clear.
        if urban or (not highway and size > 760):
            prev = -1
            for t in range(14,int(size)-5,spacing):
                for shift in (0,-6,7,-12,13):
                    d = min(size-1,max(1,t+shift))
                    yaw = nearby(line,d)
                    side = 7.45 if arterial else 6.28
                    p = offset(at(line,d),yaw,-side,0)
                    if reserve(p,4):
                        before = prev if prev>=0 and distance(p,out['poles'][prev]) < 85 else -1
                        out['poles'].append([*p,yaw,before])
                        prev = len(out['poles'])-1
                        break
        if size > 90:
            for t in range(36,int(size),49 if urban else 110):
                yaw = nearby(line,t)
                p = at(line,t)
                center = hypot(*p)<600 and not highway
                if highway and not any(distance(p,loc)<135 for loc in signals):
                    continue
                for side in ([6.65,7.55,8.5] if arterial else [5.6,6.65]):
                    spot = offset(p,yaw,side,0)
                    if reserve(spot,7):
                        out['lamps'].append([*spot,yaw,int(center)])
                        break
        if name == 'Old Mill Road' and size > 300:
            # Kentucky route shields beyond the main junctions.
            for intersection in ((293.85,205.48),(728.14,-235.67),(-2299.5,1439.6)):
                node = sh.Point(intersection)
                if line.distance(node) > 1:
                    continue
                for sign in (-1,1):
                    for gap in (52,67,81,103):
                        d = line.project(node)+sign*gap
                        if not 0 < d < size:
                            continue
                        yaw = round(nearby(line,d) + (pi if sign>0 else 0),4)
                        place = offset(at(line,d),yaw,5.25,0)
                        if reserve(place,5):
                            out['limits'].append([*place,yaw,'44'])
                            break
        if size > 295 and not highway:
            for t in range(87,int(size)-45,440 if arterial else 720):
                for s in (-1,1):
                    d = min(t+(106 if s>0 else 0),size-40)
                    yaw = round(nearby(line,d) + (pi if s>0 else 0),4)
                    p = at(line,d)
                    if any(distance(p,loc)<33 for loc in signals):
                        continue
                    place = offset(p,yaw,5.17 if urban else 4.6,0)
                    speed = 25 if not arterial else (35 if hypot(*p)<1450 else 45)
                    if reserve(place,3):
                        out['limits'].append([*place,yaw,speed])

for r,line in zip(roads,geometry):
    if r.get('ref') != 'US 31E;US 150' or line.length < 245:
        continue
    for t in range(95,int(line.length)-65,870):
        for side in ([1] if r['oneway'] else [1,-1]):
            for shift in (0,17,-14):
                d=t+shift+(50 if side<0 else 0)
                yaw = round(nearby(line,d) + (pi if side>0 else 0),4)
                place = offset(at(line,d),yaw,r['width']/2+1.92,0)
                if reserve(place,5):
                    out['limits'].append([*place,yaw,'31E'])
                    break

# Downtown is asymmetrical. The overhead circuit follows the northeast
# pavement edge past the library, market, and church, crossing over near
# Flatlick Road. A second, lower run begins near Snapp Street. All points
# below are locally projected ground locations estimated from KYAPED
# Phase 3 imagery. Lamp design is informed by the public fbcmw.org photos.
# Flags select the visible accessories at each wood support.
PLAIN, ARM, TRANSFORMER, PHONE, REVERSE = 1, 2, 4, 8, 16
manual = [
    # North Bardstown from the Lloyd House toward Meadowview Drive.
    [(469.4,281.0,PLAIN),(438.6,266.2,ARM),(408.3,251.9,PLAIN),
     (374.1,235.6,ARM),(338.1,218.1,PLAIN),(308.2,202.8,PLAIN),
     (267.4,182.6,ARM),(225.8,162.9,ARM),(189.4,144.6,ARM),
     (156.5,128.2,ARM|TRANSFORMER),(117.7,109.4,ARM),(74.1,88.9,ARM),
     (46.5,75.3,ARM),(26.9,65.8,ARM),(-3.9,51.0,ARM),
     (-34.7,35.6,ARM),(-73.6,17.2,ARM|TRANSFORMER),
     (-121.6,-17.6,REVERSE|ARM|TRANSFORMER),(-135.5,-52.1,REVERSE|ARM),
     (-159.1,-107.6,REVERSE|ARM),(-172.3,-141.4,REVERSE|ARM),
     (-180.3,-155.7,REVERSE|ARM|TRANSFORMER),(-199.7,-205.8,REVERSE|ARM),
     (-221.5,-260.6,REVERSE|ARM),(-229.2,-279.9,PLAIN),
     (-241.8,-310.3,REVERSE|ARM|TRANSFORMER),(-246.9,-326.7,PLAIN),
     (-254.3,-340.8,PLAIN),(-261.1,-365.6,PLAIN),
     (-273.5,-400.5,REVERSE|ARM),(-285.2,-435.1,PLAIN),
     (-293.4,-459.3,REVERSE|ARM),(-310.7,-508.8,REVERSE|ARM)],
    # Opposite side and the Snapp Street branch.
    [(-293.1,-502.2,PHONE),(-282.1,-470.3,PHONE),(-274.2,-449.0,PHONE),
     (-243.6,-366.1,PHONE),(-237.7,-349.1,PHONE),(-233.1,-332.7,PHONE),
     (-215.7,-287,PHONE),(-204.7,-266.8,PHONE),(-195,-232.4,PHONE),
     (-187.6,-216.8,PHONE),(-178.3,-192.7,PHONE),(-161.4,-152.5,PHONE),
     (-146.3,-114.3,PHONE),(-133.7,-97.5,PHONE),(-100.0,-80.7,PHONE),
     (-74.6,-68.9,PHONE),(-51.3,-56.7,PHONE),(-32.6,-49.6,PHONE)],
    # The Flatlick shoulder, Evans Lane, West Street and Old Mill.
    [(-169.1,-16.8,PLAIN),(-138.9,-3.5,TRANSFORMER),(-121.6,-17.6,PLAIN)],
    [(26.9,65.8,ARM),(3.1,100.1,PLAIN),(-21.8,135.4,ARM)],
    [(209.7,102.6,PHONE),(200.5,134.0,PHONE),(186.6,162.5,PHONE),
     (171.5,186.1,PHONE),(157.7,209.5,PHONE)],
    [(359.4,119.6,PLAIN),(346.3,139.9,ARM),(323.8,172.6,TRANSFORMER),
     (308.2,202.8,PLAIN),(293.3,218.4,PLAIN),(288.3,228.2,PLAIN),
     (269.7,254.9,REVERSE|ARM),(250,285.6,PLAIN)]
]
# Remove procedural poles and lights within the photographed corridors.
corridor=sh.MultiLineString([[(x,z) for x,z,_ in run] for run in manual])
def surveyed(p):
    return corridor.distance(sh.Point(*p[:2])) < 23
for key in ('limits','lamps'):
    out[key]=[p for p in out[key] if not surveyed(p)]
old=out['poles']
out['poles']=[]
ids={}
for index,(x,z,a,prev) in enumerate(old):
    if surveyed((x,z)):
        continue
    ids[index]=len(out['poles'])
    out['poles'].append([x,z,a,ids.get(prev,-1)])
known={}
def align_post(p):
    # Preserve the closest feasible location when OSM roadway widths or
    # centerlines differ slightly from the visible shoulder in the imagery.
    for radius in (0,.35,.7,1.05,1.4,1.9,2.4,2.9,3.5,4,4.5):
        for k in range(24 if radius else 1):
            near=offset(p,k*pi/12,radius,0)
            if not bounds.query(sh.Point(near), predicate='dwithin',distance=.29).size:
                return near
    return p

for run in manual:
    previous=-1
    for i,(x,z,flags) in enumerate(run):
        a=angle(run[max(i-1,0)],run[min(i+1,len(run)-1)])
        if (x,z) in known and previous<0:
            previous=known[x,z]
            continue
        # A branch ending at an existing support still needs its final span.
        if (x,z) in known:
            flags|=32
        anchor=(x,z) in [p for ring in corners.values() for p in ring]
        known[x,z]=len(out['poles'])
        out['poles'].append([*((x,z) if anchor else align_post((x,z))),a,previous,flags])
        previous=known[x,z]

# Two opposing pedestrian-crossing panels on either side of the marked
# crossing at Evans Lane. Their graphics are generated in features.js.
out['limits'].extend([[26.2,68.3,1.115,'ped'],[19.0,78.9,-2.026,'ped']])
print('Signals covered:', len(controls), 'missing:', set(signals)-controls)
for item in out['lights']:
    print(item)
print({k:len(v) for k,v in out.items()})
(BASE/'data/features.json').write_text(json.dumps(out,separators=(',',':')))
