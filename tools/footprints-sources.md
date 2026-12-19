# Mount Washington buildings and vegetation

The game projects longitude and latitude to approximate local meters with Mount Washington, Kentucky at (38.0500, −85.5450). Positive X points east and positive Z points south.

## Sources and limits

- [Overture Maps Foundation](https://overturemaps.org/attribution/) Buildings release 2026-12-16.0, including Microsoft ML Buildings and [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), licensed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/). The Overture data provides both building outlines and many estimated heights. OpenStreetMap building tags take precedence where available.
- [USA Structures](https://services2.arcgis.com/FiaPA4ga0iQKduv3/arcgis/rest/services/USA_Structures_View/FeatureServer/0), FEMA and Oak Ridge National Laboratory, contributes supplemental outlines and general occupancy categories. Some local imagery dates back to 2014 and 2019.
- [KyFromAbove](https://kyfromabove.ky.gov/) Phase 3 orthophotography, Commonwealth of Kentucky, and USDA NAIP via [USGS The National Map](https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer) inform estimated roof colors. Roof estimates use the center of each structure and filter shadows and green foliage.
- The tree layer samples likely vegetation in the NAIP imagery, prioritizing visible edges and roads. Individual tree positions, heights and species are approximations. The source imagery is excluded from the published data.

The derived geographic database is provided under ODbL 1.0. A structure may have changed since the survey or aerial capture. The building data is intended for a game and is unsuitable for surveying or navigation.

## Rebuilding the extracts

Run from the project root with Python 3, numpy, scipy, Pillow, shapely 2.x and pyarrow. The OpenStreetMap extraction also requires osmium and a Kentucky PBF as described in the map extraction scripts. Keep raw imagery and downloads in scratch.

1. Prepare scratch/ways.json, data/roads.json and data/paths.json using the local map scripts.
2. Run `python tools/footprints-overture.py` and `python tools/footprints-fema.py`. If Overture has retired the release, pass a current release identifier as an argument to the Overture script.
3. Run `python tools/footprints.py` to write data/buildings.json.
4. Run `python tools/footprints-imagery.py` and `python tools/footprints-imagery.py --ky`. Also run `python tools/footprints-imagery.py --north` for Waterford Road. Successful tiles are cached for retries.
5. Run `python tools/footprints-roofs.py` to add roof colors to data/buildings.json, then run `python tools/city.py` to regenerate the playable map and parking.
6. Run `python tools/footprints-trees.py` and then `python tools/footprints-trees.py --north` to write data/trees.json.

## Downtown refinements

For the central square kilometer run `python tools/footprints-downtown-fetch.py` and then `python tools/footprints-downtown.py` after the other steps. The second script requires opencv-python-headless. It aggregates KyFromAbove's three-inch imagery, records manually surveyed parking rows and street-tree locations, and produces an indexed surface mask. The 4096-square mask represents approximately 24 cm per texel. It contains material classes for grass, asphalt, concrete, and brick, plus a measure of distance to their edges. Asphalt grain, cracks, expansion joints, mortar, and grass details are synthesized in the ground shader. Individual species, tree heights, and lot occupancy are approximations.
