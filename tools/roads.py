"""Extract Mount Washington road and path centerlines from scratch/ways.json.

Data © OpenStreetMap contributors, licensed under ODbL 1.0.
https://www.openstreetmap.org/copyright
Widths are estimates when not explicitly surveyed. Coordinates in metres, +Z south.
"""

from collections import Counter
from pathlib import Path
import json
import re
import sys

ROOT = Path(__file__).resolve().parent.parent
EXTENT = 3000
ROADS = set("motorway trunk primary secondary tertiary unclassified residential living_street road service".split())
PATHS = set("footway path pedestrian cycleway steps bridleway track".split())
ONEWAY = {"1", "yes", "true", "-1", "reverse"}


def inside(point):
    return abs(point[0]) <= EXTENT and -3300 <= point[1] <= EXTENT


def clipped(a, b):
    """Return portion of a single straight segment inside the rectangle."""
    if inside(a) and inside(b):
        return a, b
    lo, hi = 0, 1
    for start, end, lower in zip(a, b, [-EXTENT, -3300]):
        step = end - start
        if step == 0:
            if start < lower or start > EXTENT:
                return None
            continue
        t1, t2 = sorted(((lower - start) / step, (EXTENT - start) / step))
        lo, hi = max(lo, t1), min(hi, t2)
        if lo >= hi:
            return None
    def point(t):
        if t == 0:
            return a
        if t == 1:
            return b
        return [round(start + t * (end - start), 2) for start, end in zip(a, b)]
    return point(lo), point(hi)


def lines(points):
    """Preserve shared OSM vertices for routing, even on straight stretches."""
    line = []
    for a, b in zip(points, points[1:]):
        pair = clipped(a, b)
        if not pair or pair[0] == pair[1]:
            continue
        start, end = pair
        if line and line[-1] != start:
            yield line
            line = []
        if not line:
            line.append(start)
        line.append(end)
    if line:
        yield line


def width_in_meters(value):
    if not value:
        return None
    match = re.fullmatch(r"(\d+\.?\d*)\s*(m|ft|')?", value.strip())
    if not match:
        return None
    width = float(match[1]) * (.3048 if match[2] in ("ft", "'") else 1)
    return round(width, 2) if 1 <= width <= 30 else None


def extract(ways):
    roads, paths = [], []
    for way in ways:
        tags = way['tags']
        kind = tags.get('highway', '')
        base = kind.removesuffix('_link')
        path = kind in PATHS
        if tags.get('area') == 'yes' or not (path or base in ROADS):
            continue
        direction = tags.get('oneway', '')
        oneway = (direction in ONEWAY or (not direction and
                  (kind == 'motorway' or tags.get('junction') == 'roundabout')))
        points = way['p']
        if direction in ('-1', 'reverse'):
            points = points[::-1]
        lanes = int(tags['lanes']) if tags.get('lanes', '').isdigit() else 1 if oneway else 2
        lanes = max(1, min(8, lanes))
        if path:
            lanes = 0
            width = 1.9 if kind != 'track' else 3.5
        elif kind in ('residential', 'living_street') and lanes == 2:
            width = 6.6
        elif kind == 'service':
            width = 3.2 if tags.get('service') == 'driveway' else 5
        else:
            width = round(3.45 * lanes + 1, 2)
        width = width_in_meters(tags.get('width')) or width
        name = tags.get('name', '')
        # The TIGER import joined names from Bullitt and Spencer counties.
        # Our section is entirely within the Bullitt County portion.
        if name == 'Bardstown Rd;Louisville Road':
            name = 'Bardstown Road'
        for p in lines(points):
            road = dict(p=p, type=kind, name=name, lanes=lanes,
                        oneway=oneway, width=width)
            for key in ('ref', 'service', 'bridge', 'surface', 'maxspeed'):
                if key in tags:
                    road[key] = tags[key]
            (paths if path else roads).append(road)
    return roads, paths


def report(label, network):
    from math import dist
    km = sum(dist(a, b) for road in network for a, b in zip(road['p'], road['p'][1:])) / 1000
    print(f"{label}: {len(network)} ways, {km:.1f} km, {sum(len(r['p']) for r in network)} points")
    print(Counter(r['type'] for r in network))


if __name__ == '__main__':
    source = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'scratch/ways.json'
    roads, paths = extract(json.loads(source.read_text()))
    for label, network in [('roads', roads), ('paths', paths)]:
        report(label, network)
        output = ROOT / f'data/{label}.json'
        output.parent.mkdir(exist_ok=True)
        output.write_text(json.dumps(network, separators=(',', ':'), ensure_ascii=False))
