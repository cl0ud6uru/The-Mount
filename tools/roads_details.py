"""Place decorative street detail offline, after roads_features.py and city.py."""
from collections import defaultdict
from math import atan2, sin, cos, hypot, pi
from pathlib import Path
import json, random
from PIL import Image
import shapely as sh

BASE = Path(__file__).resolve().parents[1]
def load(name):
    return json.loads((BASE/f'data/{name}.json').read_text())

roads = load('roads')
town = load('town')
street = load('features')
cover = Image.open(BASE/'data/ground.png')
rng = random.Random(40047)
out = {k:[] for k in ('hydrants','boxes','bins','benches','fences')}

def offset(p, a, x, z):
    return round(p[0] + cos(a)*x + sin(a)*z, 2), round(p[1] - sin(a)*x + cos(a)*z, 2)

def paved(point):
    x,z=point
    u,v = int((x+3000)*cover.width/6000), int((z+3300)*cover.height/6300)
    return not (0 <= u < cover.width and 0 <= v < cover.height) or cover.getpixel((u,v))

def coord(pt):
    return pt.x,pt.y

def yaw(point, other):
    return round(atan2(other[0]-point[0], other[1]-point[1]),4)

def direction(line,d):
    return yaw(coord(line.interpolate(max(d-2,0))),coord(line.interpolate(d+2)))

def nearby(tree,shape,dist):
    return bool(tree.query(shape,predicate='dwithin',distance=dist).size)

# Protect landmarks and sports facilities modeled separately from the outlines.
protected = [sh.Point(p['x'],p['z']).buffer(45 if p['type']=='park' else 26)
    for p in load('places') if p['type'] in ('park','house') and 'Fountain' not in p['name']]
protected += [sh.Point(x,z).buffer(r) for x,z,r in [
    (118.84,97.5,10),(980,-650,95),(-1838,-1517,166),(-1705,1105,143),
    (2484,-2130,82),(550,-67,111),(-945,-1413,124)]]
fabric = list(protected)
fabric.extend(sh.LineString(r['p']).buffer(r['width']/2+.19,quad_segs=3) for r in roads+load('paths'))
fabric.extend(sh.Polygon(b['p']).buffer(.32,quad_segs=2) for b in town)
fabric.extend(sh.Polygon(r).buffer(.42,quad_segs=2) for r in load('water'))
fabric.extend(sh.Point(x,z).buffer(2.83,quad_segs=3) for x,z,*_ in load('parking'))
fabric.extend(sh.Point(x,z).buffer(.63,quad_segs=2) for x,z,*_ in load('trees'))
for key,entries in street.items():
    for item in entries:
        x,z=item[3:5] if key=='lights' else item[:2]
        fabric.append(sh.Point(x,z).buffer(1.38,quad_segs=2))
obstacles = sh.STRtree(fabric)
segments = [sh.LineString(r['p']) for r in roads if r['type']!='service']
right_of_way = sh.STRtree(segments)
car = [r for r in roads if r['type']!='service']

def clear(p,radius=.5):
    return not nearby(obstacles,sh.Point(p),radius)

# Alternate curb sides on the larger urban roads. Hydrants face the carriageway.
mains = defaultdict(list)
for r,line in zip(car,segments):
    if r['type'] in ('secondary','tertiary','unclassified') or r['name'] in (
        'West Street','East Street','Snapp Street','Armstrong Lane','Fisher Lane','Landis Lane',
        'East Lakeview Drive','Greenbriar Road','College Street','Evans Lane'):
        mains[r['name']].append(line)
for name, lines in mains.items():
    for line in sh.get_parts(sh.line_merge(sh.MultiLineString(lines))):
        if line.length<50:
            continue
        side=rng.choice((-1,1))
        for t in range(38,int(line.length)-8,119):
            side*=-1
            for shift in (0,-7,11,19,-16,24):
                d=t+shift
                if d<=0 or d>line.length:
                    continue
                center=coord(line.interpolate(d))
                a=direction(line,d)
                w=car[right_of_way.nearest(sh.Point(center))]['width']
                p=offset(center,a,side*(w*.5+(2.22 if hypot(*center)<525 else 1.14)),0)
                if clear(p) and not paved(p):
                    out['hydrants'].append([*p,yaw(p,center)])
                    break

# The N Bardstown commercial strip has curb parking and tight driveways.
# Match the bench footprints visible behind the sidewalk by the bank, on
# the Flatlick bend, and at the town square. The fountain has separate seats.
downtown=sh.LineString([(-150,-110),(-111,-19),(-79,20),(296,206)])
out['hydrants']=[p for p in out['hydrants'] if downtown.distance(sh.Point(p[:2]))>14]
for x,z,yaw0 in [(6.1,56.3,-.45),(235.85,169.43,-.46)]:
    if clear((x,z),.48):
        out['hydrants'].append([x,z,yaw0])
for x,z,phi in [(67.2,106.6,2.69),(-91.4,-1.97,-.81),(-127.5,-69.3,-1.14),
                (311.1,224.4,2.74),(318.5,203.8,-.4)]:
    if clear((x,z),1.07):
        out['benches'].append([x,z,phi])

mail = []
for b in town:
    x,z=b['x'],b['z']
    if b['type']=='house' and not b.get('name') and rng.random()<.35:
        home=sh.Point(x,z)
        idx=right_of_way.nearest(home)
        g,r=segments[idx],car[idx]
        if r['type'] not in ('residential','living_street','unclassified'):
            continue
        at=g.project(home)
        if not 4<at<g.length-4 or not 9<home.distance(g)<42:
            continue
        center=coord(g.interpolate(at))
        a=direction(g,at)
        sign=1 if (x-center[0])*cos(a)-(z-center[1])*sin(a)>0 else -1
        for shift in (4,-4,1,-1,7):
            p=offset(center,a,sign*(r['width']/2+(2.25 if hypot(*center)<525 else 1.18)),shift)
            if clear(p,.5) and not paved(p):
                mail.append([*p,round(a-sign*pi/2,4)])
                break
    elif b['type']=='shop' and b['w']>6 and (b.get('name') or rng.random()<.39):
        for edge in (.37,-.37,.27,-.27):
            a=b['angle']
            p=offset((x,z),a,b['w']*edge,b['d']*.5+1.49)
            if clear(p,.62):
                out['bins'].append([*p,round(a,4),1])
                break

# Cull duplicates at adjacent houses and leave clear sightlines to signs.
occupied=[sh.Point(p[:2]) for p in out['hydrants']+out['benches']+out['bins']]
settled=sh.STRtree(occupied)
mailpoints=sh.STRtree([sh.Point(p[:2]) for p in mail])
for i,item in enumerate(mail):
    pt=sh.Point(item[:2])
    if nearby(settled,pt,3) or any(k<i for k in mailpoints.query(pt,predicate='dwithin',distance=12)):
        continue
    out['boxes'].append(item)

# Rural rail runs follow curved shoulders and break before access points,
# parking surfaces, residences, waterways, or a hard change in direction.
houses=sh.STRtree([sh.Point(b['x'],b['z']) for b in town if b['type']=='house'])
other=sh.STRtree(occupied+[sh.Point(p[:2]) for p in out['boxes']])
for line,r in zip(segments,car):
    if line.length<265 or not r['name'].endswith(('Road','Lane','Trail')) or r['type']=='trunk':
        continue
    if r['name'] in ('North Bardstown Road','Bardstown Road','Wales Run Road','Landis Lane'):
        continue
    wood=rng.choice([0,0,1])
    side=rng.choice((-1,1))
    for t in range(30,int(line.length)-16,235):
        side*=-1
        pts=[]
        for d in range(t,min(int(line.length)-2,t+rng.randrange(47,109)),3):
            p=offset(coord(line.interpolate(d)),direction(line,d),side*(r['width']*.5+5.9),0)
            current=sh.Point(p)
            eligible=(hypot(*p)>1380 and not paved(p) and not nearby(houses,current,25)
                      and not nearby(other,current,2) and clear(p,.47))
            if eligible and pts:
                a,b=pts[-1],p
                mid=((a[0]+b[0])/2,(a[1]+b[1])/2)
                eligible=(1.1<hypot(a[0]-b[0],a[1]-b[1])<4.5 and not paved(mid)
                          and not nearby(obstacles,sh.LineString([a,b]),.25))
            if eligible:
                pts.append(p)
            else:
                if len(pts)>=7:
                    break
                pts=[]
        if len(pts)>=7:
            out['fences'].append([*pts[len(pts)//2],wood,pts])

print({k:len(v) for k,v in out.items()})
print('Fence sections',sum(len(f[3])-1 for f in out['fences']))
print('Downtown benches',out['benches'])
(BASE/'data/details.json').write_text(json.dumps(out,separators=(',',':')))
