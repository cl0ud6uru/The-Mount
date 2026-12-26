"""Derive downtown surface classes and record surveyed lot and tree positions.

Source: Commonwealth of Kentucky, KyFromAbove Phase 3 three-inch orthophotos.
Run footprints-downtown-fetch.py first. Requires opencv-python-headless, numpy,
Pillow, scipy, shapely. The generated palette stores material IDs only.
"""
import json, math
from collections import Counter
from pathlib import Path
import cv2 as cv
import numpy as np
from PIL import Image
from shapely import Polygon, LineString, Point, STRtree
from scipy.spatial import cKDTree

data=Path('data')
cache=Path('scratch/cover')
def read(name):
    return json.loads((data/f'{name}.json').read_text())
def save(name,items):
    (data/f'{name}.json').write_text(json.dumps(items,separators=(',',':')))
def core(x,z):
    return x/8-25,z/8-25
def nw(x,z):
    return x/4-425,z/4-475
def sw(x,z):
    return x/4-325,z/4+25
def se(x,z):
    return x/4+125,z/4+125
def visible(p):
    return max(abs(p[0]),abs(p[1]))<500
def near(p):
    return max(abs(p[0]),abs(p[1]))<570

buildings=[Polygon(b['p']) for b in read('town') if near([b['x'],b['z']]) and b['type']!='roof']
roads=[r for r in read('roads') if any(near(p) for p in r['p'])]
paved=[LineString(r['p']).buffer(r['width']/2,quad_segs=3) for r in roads if r['type']!='service']
protected=STRtree(buildings+paved)
safety=STRtree([b.buffer(.36) for b in buildings]+[r.buffer(.5) for r in paved])
parking=[]
stall_shapes=[]
# Each measured segment is a line from the first to last parking stripe at
# mid-stall depth. A shared centerline indicates paired rows of parking.
def row(site,x1,z1,x2,z2,n,double=False,gold=False):
    a,b=site(x1,z1)
    c,d=site(x2,z2)
    dx,dz=(c-a)/n,(d-b)/n
    w=math.hypot(dx,dz)
    if w<2.3 or w>3.5:
        print('Check stall width',site.__name__,x1,z1,w)
    angle=math.atan2(-dz,dx)
    ux,uz=dx/w,dz/w
    for depth in ([-2.65,2.65] if double else [0]):
        for j in range(n):
            x,z=a+dx*(j+.5)-depth*uz,b+dz*(j+.5)+depth*ux
            area=Polygon([(x+u*ux-v*uz,z+u*uz+v*ux) for u,v in [(-1,-2.36),(1,-2.36),(1,2.36),(-1,2.36)]])
            if safety.query(area,predicate='intersects').size:
                continue
            if any(math.hypot(x-X,z-Z)<2.28 for X,Z,*_ in parking):
                continue
            stall_shapes.append(Polygon([(x+u*ux-v*uz,z+u*uz+v*ux) for u,v in [(-w/2,-2.53),(w/2,-2.53),(w/2,2.53),(-w/2,2.53)]]))
            parking.append([round(x,2),round(z,2),round(angle,5),round(w,2),int(gold)])
# First Baptist lot and east annex
for a in [
    (944,417,1180,527,12,True,True),(874,556,1090,658,11,True,True),(803,696,1001,791,10,True,True),
    (877,291,801,452,8,False,True),(748,530,681,673,7,False,True),
    (460,713,581,772,6,False,True),(503,628,664,702,7,False,True),
    (759,819,1042,954,14,False,True),
    # Civic center, library and plaza
    (1478,388,1580,187,10),(1540,391,1651,184,10),
    (1330,24,1548,56,10),(1263,68,1372,138,6),
    # Follow the plaza island edge so the drive clears the opposite row.
    (1358.19049,969.58335,1293.83578,1099.47512,6),(1441,965,1397,1057,4),
    (1559,1015,1514,1111,5),(1602,951,1645,965,2),
    (1846,873,1821,943,3),(1843,830,1961,882,6),
    (1758,1029,1865,1076,5),(1880,231,1994,271,5),
    # WesBanco parking
    (245,1152,285,1176,2),(331,1196,371,1221,2),
    (148,1200,72,1333,7),(235,1271,195,1348,4),(273,1293,228,1371,4),
    (410,1326,343,1443,6),
    # Peoples Bank west, south and east rows
    (992,1204,1077,1240,4),(911,1335,895,1375,2),
    (915,1396,1004,1437,4),(1057,1638,987,1786,8),
    (1158,1658,1083,1801,8),(1444,1450,1394,1553,5),
    (1596,1466,1544,1570,5),(1414,1646,1478,1676,3),
]: row(core,*a)
# North Bardstown retail, apartment lots and United Methodist Church.
for a in [
    (663,167,741,381,21,False,True),(718,151,767,282,13,False,True),
    (806,302,887,274,8,False,True),(823,352,921,319,9,False,True),
    (416,524,515,881,33,True),(486,519,526,680,15,True),
    (650,610,561,757,15),(816,571,836,635,6),(843,729,956,693,10),
    (152,981,459,1129,31),(111,1019,381,1147,27),(460,1193,657,1280,19),
    (969,1001,978,1043,4),(893,1397,999,1336,11),
    (839,1522,1024,1419,19),(821,1566,847,1649,8),(776,1654,849,1690,7),
    (885,1681,1081,1606,19),(946,1717,1115,1648,16),
    (504,1665,750,1783,23),(416,1685,725,1833,29),
    (351,1654,264,1836,18),(396,1693,337,1818,12)
]: row(nw,*a)
# Middle and elementary schools, pool, nearby shops.
for a in [
    (306,813,192,1138,30),(367,837,242,1181,32,True),(431,861,307,1202,32),
    (1077,934,971,1089,17),(1096,1024,1007,1149,14,True),
    (1161,1065,1070,1204,15,True),(1210,1104,1121,1240,15),
    (1369,652,1418,674,5),(1438,682,1557,735,12),(1354,697,1405,720,5),
    (884,5,849,117,10),(930,18,895,129,10),(999,104,1176,166,16)
]: row(sw,*a)
for a in [
    (159,310,122,390,8),(207,330,177,388,6),(263,348,224,418,7),
    (456,413,404,500,9,True),(518,440,447,554,12),
    (848,171,865,240,6),(876,279,896,354,7),(908,169,922,224,5),
    (939,266,952,339,7),(969,354,1040,390,7),(1109,351,1065,449,10),
    (435,730,496,667,8),(379,795,417,754,5),(434,802,527,872,11),
    (528,753,593,812,8,True),(602,759,660,808,7)
]: row(se,*a)
print('Downtown stalls',len(parking))
# Mature trees and planting beds hand located from the spring ortho. The
# trees on both sides of the fountain are flowering street trees.
trees=[]
for x,z,h in [
    (176,528,16),(82,662,9),(257,426,5.4),(227,435,6.8),
    (390,892,7.1),(429,912,6.9),(468,933,6.3),(561,973,6.9),
    (600,994,6.4),(665,1021,7.1),(703,1042,7.5),(805,1026,12.6),
    (743,857,8.6),(834,903,8.2),(878,923,7.7),(920,941,8.3),
    (965,964,7.2),(1006,984,7.6),(1049,1006,7.9),
    (991,1112,7.3),(1490,1359,11.5),(1611,1306,10.8),
    (893,1365,6.6),(1064,1468,5.6),(1671,1045,6.9),
    (1613,450,8.5),(1255,865,7.7),(1248,765,5.4),(1344,780,6.2),
    (1452,683,5.1),(1490,591,6.8),(1272,304,11.6),(1045,180,14.6),
    (900,88,10.9),(1889,352,13.2),(1801,556,6.2),(1802,82,8.3),
    (396,1457,5.5),(295,1189,4.8),(440,1261,5.7),
    (415,1494,4.4),(1119,1980,9.8)
]:
    X,Z=core(x,z)
    if x==176:
        X,Z=-3,41
    trees.append([round(X,2),round(Z,2),h,0])
for x,z in [(432,1519),(456,1531),(479,1541)]:
    X,Z=core(x,z)
    trees.append([round(X,2),round(Z,2),4.7,1])
def hedge(site,x,y,a,b,count,h):
    for i in range(count):
        t=i/max(count-1,1)
        X,Z=site(x+t*(a-x),y+t*(b-y))
        trees.append([round(X,2),round(Z,2),round(h*(1+.11*math.sin(2*i)),2),2])
def bardstown(u,v):
    c,s=math.cos(.452),math.sin(.452)
    return [round(c*u-s*v,2),round(62.2+s*u+c*v,2)]
# Refine tree centers from a second view rectified along North Bardstown.
trees=[a for a in trees if a[0] not in [-14.75,75.62,98.88,161.25,67.88,79.25,84.75,90,95.62,100.75,106.12]]
for u,v,h in [
    (70,-12.3,8.5),(81.4,-12.1,8.2),(87.4,-12.4,7.6),
    (93.3,-12.35,7.9),(99.5,-12.55,8.1),(105.6,-12.6,7.8),
    (111.5,-12.3,8.1),(-15.2,6.35,10.5),(85,6.15,12.6),
    (112,6.7,8.3),(183.5,6.35,12.1),(192.5,-10.7,9.9)
]:
    trees.append([*bardstown(u,v),h,0])
for q in [
    (1157,234,1208,264,6,1.1),
    (1249,1093,1373,1144,12,1.04),(1400,1163,1496,1207,10,1.05),
    (1376,1144,1392,1117,4,.97),(1396,1156,1410,1120,4,1.07),
    (1480,1197,1488,1174,3,1.05),(1736,1401,1756,1373,4,.92),
    (1085,1281,1127,1297,5,.82),(1128,1655,1171,1681,5,.81),
    (1378,1550,1415,1470,8,.78),(401,1365,359,1430,7,.8),
    (224,1251,306,1293,9,.76),(167,1356,246,1399,9,.73),
    (152,1188,118,1170,4,.84),(264,1148,308,1172,5,.92),
    (146,697,165,706,3,1.1),(424,855,482,878,6,1.3),
    (328,686,337,671,2,1.08),(613,802,628,796,3,1.13)
]: hedge(core,*q)
# Other large trees along Bardstown Road and school grounds.
for site,points in [
    (nw,[(497,194,14),(528,228,9),(442,432,9),(413,436,8),(825,396,8),
         (736,466,9),(839,441,12),(978,660,11),(1100,827,12),(1073,854,9),
         (808,1170,13),(924,1235,12),(1193,1260,9),(1095,1353,7),
         (902,1437,8),(1195,1557,10),(988,1781,13),(959,1796,12),
         (816,1920,13),(748,1938,11),(397,1169,9),(447,1190,8),(564,1224,11),
         (532,1217,8),(231,1082,10),(649,1276,12)]),
    (sw,[(1001,883,8),(990,1159,10),(1112,1018,7),(1162,1058,7),(1180,626,15),
         (1778,772,9),(478,722,16),(374,746,9),(439,828,9),(372,819,6),(320,819,6),
         (225,1180,8),(195,1141,7),(325,1167,7),(699,1510,8),(542,1453,8)]),
    (se,[(524,32,14),(915,353,11),(1162,424,12),(1192,583,14),(105,447,15),
         (82,19,10),(546,753,8),(795,1017,12),(703,715,9),(865,1105,14)])
]:
    for x,z,h in points:
        X,Z=site(x,z)
        trees.append([round(X,2),round(Z,2),h,0])
# Remove inaccurate old commercial lot estimates within the survey bounds.
oldparking=[r for r in read('parking') if not visible(r)]
previous=[r for r in read('trees') if not visible(r)]
cv.setNumThreads(3)
n=4096
scale=n/1000
def togrid(x,z):
    return (round((x+500)*scale),round((z+500)*scale))
def points(poly):
    return np.array([togrid(x,z) for x,z in poly],np.int32)
def shape(layer,poly,color):
    cv.fillPoly(layer,[points(poly)],color)
def roadbuffer(layer,extra,val):
    for r in roads:
        if r['type']=='service':continue
        for p in [LineString(r['p']).buffer(r['width']/2+extra,quad_segs=3)]:
            shape(layer,p.exterior.coords,val)
# Use all native source pixels when aggregating each square meter into
# terrain classes. Do not expose any raw source imagery in the game.
rgb=np.zeros((n,n,3),np.uint8)
variation=np.zeros((n,n),np.float32)
for i,x in enumerate(range(-500,500,250)):
    for j,z in enumerate(range(-500,500,250)):
        tile=cv.imread(str(cache/f'ky{x}_{z}.jpg'))
        tile=cv.cvtColor(tile,cv.COLOR_BGR2RGB)
        square=tile[:,:,1].astype(np.float32)**2
        region=np.s_[j*1024:(j+1)*1024,i*1024:(i+1)*1024]
        rgb[region]=cv.resize(tile,(1024,1024),interpolation=cv.INTER_AREA)
        variation[region]=cv.resize(square,(1024,1024),interpolation=cv.INTER_AREA)
r,g,b=cv.split(rgb.astype(np.int16))
def blur(a,m):
    return cv.boxFilter(a.astype(np.float32),-1,(m,m))
def std(m):
    return np.maximum(0,blur(variation,m)-blur(g,m)**2)**.5
# Visible vegetation in the leaf-off spring flight includes evergreens and
# tree shadows. Check summer foliage on the coarser NAIP layer to reject
# buildings and empty asphalt without losing bare-branched street trees.
summer=np.asarray(Image.open('scratch/mw.jpg').crop((2500,2500,3500,3500)))
sr,sg,sb=cv.split(summer.astype(np.int16))
deciduous=blur((sg-sr>=8)&(sg-sb>6)&(sg<118),5)
shadows=blur((sr<61)&(sg<70),5)
summer_mask=cv.resize((deciduous*shadows)**.5,(n,n))
winter=blur(((g-r>6)&(g-b>4)&(g<94))|((g-r>0)&(g-b>-3)&(g<55)),9)
texture=std(9)
score=summer_mask*1.85+blur(winter,15)*.68+np.clip(texture*.006,0,.21)
score=cv.GaussianBlur(score,(21,21),4)
blocked=np.zeros((n,n),np.uint8)
for p in buildings: shape(blocked,p.buffer(2.6).exterior.coords,1)
roadbuffer(blocked,2.4,1)
for x,z,*_ in parking: cv.circle(blocked,togrid(x,z),round(3.8*scale),1,-1)
for x,z,h,_ in trees: cv.circle(blocked,togrid(x,z),round(max(3,h*.46)*scale),1,-1)
cv.rectangle(blocked,togrid(-25,-25),togrid(225,225),1,-1)
score[blocked>0]=0
ys,xs=np.where((score>=.61)&(score==cv.dilate(score,np.ones((19,19),np.uint8))))
random=np.random.default_rng(8407)
for k in np.argsort(-score[ys,xs]):
    y,x=ys[k],xs[k]
    if blocked[y,x] or max(x,y)>=n-2 or min(x,y)<=2:continue
    kind=1 if winter[y,x]>.58 else 0
    h=np.clip(score[y,x]*6.3+random.uniform(1.3,5.4),5.1,16.3)
    X,Z=round(x/scale-500,2),round(y/scale-500,2)
    trees.append([X,Z,round(float(h),1),kind])
    cv.circle(blocked,(x,y),round(max(4.5,h*.68)*scale),1,-1)
# Keep trunks clear of primary drivable routes and measured parking aisles.
verified=[]
nearpark=STRtree(stall_shapes)
utility=cKDTree(np.array([p[:2] for p in read('features')['poles']]))
for x,z,h,kind in trees:
    point=Point(x,z)
    found=protected.query(point.buffer(.45),predicate='intersects')
    if found.size:
        continue
    if nearpark.query(point.buffer(.21),predicate='intersects').size:
        continue
    if utility.query([x,z])[0]<.48:
        continue
    if not visible((x,z)):continue
    verified.append([x,z,h,kind])
print('Trees',len(verified),'full town',len(previous)+len(verified),Counter(t[3] for t in verified))
print('Parking count',len(parking)+len(oldparking))
save('parking',oldparking+parking)
save('trees',previous+verified)

# Infer surface boundaries, rejecting shadows, roof pixels, and detail
# smaller than a planting bed. Only quantized materials are exported.
def morph(a,operation,size):
    return cv.morphologyEx(a.astype(np.uint8),operation,cv.getStructuringElement(cv.MORPH_ELLIPSE,(size,size)))
def clean(a,minimum,bridge):
    return morph(morph(a,cv.MORPH_CLOSE,bridge),cv.MORPH_OPEN,minimum)
LAWN,ASPHALT,CONCRETE,BRICK=0,1,2,3
neutral=(g-b<10)&(r-b<17)&(r-g<14)
bright=(g>150)&(g-b<16)&(r-b<23)
surface=(neutral&(g>55))|bright
# The spring flight's wet pavement has little chroma. Leafless winter
# trees may be similarly grey, so use the summer crowns to gate shadows.
ground=clean((blur(surface,5)>.58)&~((summer_mask>.42)&(texture>20)),5,11)
ground=cv.medianBlur(ground,9)
cement=clean(blur(bright,5)>.65,6,12)
cement=cv.medianBlur(cement,9)
ground[(cement==1)&(ground==1)]=CONCRETE
# Car-sized disconnected fragments are not independent landcover classes.
for category in [CONCRETE,LAWN,ASPHALT]:
    count,index,stats,_=cv.connectedComponentsWithStats((ground==category).astype(np.uint8))
    small=stats[:,4]<220
    small[0]=False
    fill=blur((ground==ASPHALT),31)>.18
    selected=small[index]
    ground[selected]=np.where(fill[selected],ASPHALT,LAWN)
roadbuffer(ground,-.2,ASPHALT)
for bld in read('town'):
    if not near([bld['x'],bld['z']]):continue
    lot=bld['type'] not in ('house','shed','church')
    shape(ground,bld['p'],ASPHALT if lot else LAWN)
for x,z,angle,wid,_ in parking:
    c,s=math.cos(angle),math.sin(angle)
    i,j=togrid(x,z)
    mat=CONCRETE if np.mean(ground[j-13:j+14,i-13:i+14]==CONCRETE)>.45 else ASPHALT
    shape(ground,[(x+c*u+s*v,z-s*u+c*v) for u,v in [(-wid*.52,-2.73),(wid*.52,-2.73),(wid*.52,2.73),(-wid*.52,2.73)]],mat)

# Correct permanent features that disappear under leaf or building cover,
# preserve hand-surveyed driveways, islands, sidewalks and brick paving.
def poly(kind,*vertices):
    shape(ground,[core(x,z) for x,z in zip(vertices[::2],vertices[1::2])],kind)
def trace(kind,width,*vertices):
    p=points([core(x,z) for x,z in zip(vertices[::2],vertices[1::2])])
    cv.polylines(ground,[p],False,kind,max(1,round(width*scale)))
def disc(kind,x,z,rad):
    cv.circle(ground,togrid(*core(x,z)),round(rad*scale/8),kind,-1)
# First Baptist and farmers market
poly(ASPHALT,851,270,1307,480,1328,549,1105,969,1053,995,721,835,676,849,625,833,421,729,383,696,346,679,393,577,458,576,651,639)
trace(CONCRETE,1.8,862,258,1318,475)
trace(BRICK,1.5,1014,329,1195,408)
poly(LAWN,776,913,685,863,689,826,708,793,731,792,762,815,741,851,779,878)
poly(LAWN,750,873,757,841,1082,994,1071,1031)
trace(BRICK,2,687,855,1072,1039)
poly(LAWN,402,724,425,745,449,751,433,683,447,676,455,688,442,721)
disc(LAWN,441,689,13)
disc(LAWN,624,794,16)
poly(BRICK,1104,1023,1191,819,1279,751,1314,655,1304,537,1374,514,1497,562,1463,647,1381,806,1294,963,1227,1084)
poly(LAWN,1316,676,1358,662,1361,691,1344,741,1285,763,1280,722)
disc(BRICK,1274,853,88)
disc(LAWN,1274,853,68)
trace(BRICK,1.6,1389,536,1426,590,1382,680,1347,775,1284,792)
poly(CONCRETE,1425,821,1642,524,1788,696,1999,790,1936,1038,1866,1106,1726,1044,1686,1058,1563,1261,1241,1109,1290,990,1357,819)
# Library lawn islands and the entrance at West Street.
trace(LAWN,2.2,1510,890,1495,921)
trace(LAWN,2.6,1557,1045,1538,1106)
trace(LAWN,2.2,1478,1006,1453,1069)
trace(LAWN,2.2,1440,996,1417,1045)
trace(LAWN,2.4,1826,862,1791,927)
trace(LAWN,1.9,1604,1228,1492,1182)
trace(LAWN,1.9,1376,1140,1250,1090)
trace(LAWN,1.9,1494,1183,1397,1148)
trace(BRICK,2.8,1410,1160,1481,977,1511,898)
trace(BRICK,2.2,1289,1115,1478,1202,1571,1244)
poly(LAWN,1392,800,1473,598,1553,573,1784,694,1741,927,1651,969,1474,873)
# Oriented building footprints sit on a stone apron.
for p in buildings:
    if 120<p.centroid.x<199 and 53<p.centroid.y<88:
        shape(ground,p.buffer(.84,join_style='mitre').exterior.coords,CONCRETE)
poly(LAWN,384,804,580,895,546,1023,376,985,356,897)
poly(LAWN,600,903,877,1045,839,1128,664,1065,643,1098,603,1066)
poly(ASPHALT,581,909,653,944,636,990,675,1088,608,1107,563,1033,469,1145,459,1067,542,1000)
trace(BRICK,1.6,401,837,829,1043)
trace(CONCRETE,1.4,533,889,493,971)
trace(CONCRETE,1.3,537,935,576,951)
# Peoples Bank drive-through, brick margins and slanted parking.
poly(ASPHALT,941,1149,1615,1440,1476,1707,1153,1649,1070,1864,936,1806,1057,1595,782,1486)
poly(LAWN,674,1701,792,1506,1011,1594,939,1788,858,1748)
trace(BRICK,2.9,954,1154,1103,1225,1157,1301)
trace(BRICK,2.8,910,1287,863,1386,1032,1469)
trace(BRICK,2.4,903,1288,932,1293)
trace(CONCRETE,1.45,1177,1669,1202,1591,1380,1647)
# Correct lawns and streets along the residential edge north of the plaza.
poly(LAWN,873,0,1228,0,1188,153,1184,283,813,118)
poly(ASPHALT,1259,0,1707,118,1634,292,1535,418,1370,412,1393,239,1249,150)
trace(CONCRETE,2.1,1341,392,1528,474)
# Pavement shading is procedural. Use only neighborhood statistics and
# distance to material boundaries for subtle wear, never the pixels.
dist=cv.distanceTransform((ground!=0).astype(np.uint8),cv.DIST_L2,3)
wear=np.clip(1.3-dist/3,0,1)
yard=cv.distanceTransform((ground==0).astype(np.uint8),cv.DIST_L2,3)
wear[ground==0]=np.clip(1.1-yard[ground==0]/5,0,1)
code=ground*4+np.rint(wear*3).astype('uint8')
palette=[]
for category in range(4):
    for tone in range(4):
        palette.extend([255*(category%2),255*(category//2),128+tone*38])
out=Image.fromarray(code,mode='P')
out.putpalette(palette)
out.save(data/'downtown.png',bits=4,optimize=True)
# Regenerate the corresponding coarse cells to avoid a boundary seam.
fallback=Image.open(data/'ground.png').convert('L')
bbox=tuple(round((v+offset)*4096/w) for v,offset,w in [(-500,3000,6000),(-500,3300,6300),(500,3000,6000),(500,3300,6300)])
coarse=cv.resize((ground>0).astype('uint8')*255,(bbox[2]-bbox[0],bbox[3]-bbox[1]),interpolation=cv.INTER_AREA)
fallback.paste(Image.fromarray(coarse),bbox)
fallback.point(lambda n: 255 if n>127 else 0,mode='1').save(data/'ground.png')
print('Materials',Counter(ground.ravel().tolist()))
