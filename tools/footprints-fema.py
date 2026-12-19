"""Retrieve public non-address building attributes for the Mount Washington area.

Source: FEMA / Oak Ridge National Laboratory, USA Structures, public domain.
"""
import json
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

source = 'https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0/query?'
params = dict(f='geojson', geometryType='esriGeometryEnvelope', geometry='-85.585,38.018,-85.505,38.082',
              spatialRel='esriSpatialRelIntersects', inSR='4326', outSR='4326',
              outFields='OBJECTID,OCC_CLS,PRIM_OCC,OUTBLDG,HEIGHT,SOURCE,IMAGE_DATE',
              orderByFields='OBJECTID', resultOffset=0, resultRecordCount=2000)
target = Path('scratch/fema.ndjson')
target.parent.mkdir(exist_ok=True)
with target.open('w') as dst:
    while True:
        with urlopen(source+urlencode(params),timeout=45) as result:
            obj = json.load(result)
        features = obj['features']
        for feature in features:
            print(json.dumps(feature,separators=(',',':')),file=dst)
        params['resultOffset']+=len(features)
        print('Received',params['resultOffset'],flush=True)
        if len(features)<params['resultRecordCount'] and not obj.get('properties',{}).get('exceededTransferLimit'):
            break
