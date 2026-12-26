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

## Downtown approaches and the Old Mill bend

The Commonwealth of Kentucky’s [KyFromAbove](https://kyfromabove.ky.gov/) Phase 3 three-inch orthophotography informed the 28 exterior models and one cleared lot in this pass. The [open data registry](https://registry.opendata.aws/kyfromabove/) lists the data as public domain with attribution. The project used the Kentucky Raster Image Server on December 25, 2026. The five north-up 275 m squares start at local coordinates (0, −125), (0, 150), (0, 425), (275, 0) and (275, 275). The geographic database and its Overture, Microsoft and OpenStreetMap attribution are described above. The game contains original geometry and materials. The aerials remain outside the game.

- On Evans Lane the newer aerial shows open ground and a concrete strip in place of an older FEMA outline. A stepped roof and its apron northeast of the green gable are missing from the footprint records. The new model leaves room for the neighboring drive and shortens a fence that would cross the roof.
- At Community Ministries the L-shaped footprint includes a covered side bay. The model keeps a passage under it with a walk to both doors. The stencil, stripes and side approach are gameplay estimates. The neighboring parking rows retain their existing markings and parked cars.
- On Water Street and West Street the roof axes, gravel margins, drive entrances and separate pads follow the state survey. The dead end behind the bank now passes between the parking rows. Two more Jasper Court lots have individual roof and entry layouts.
- Along Old Mill Road, Branham Way, South Bardstown, Dooley and Porter, roof planes, setbacks and paved connections distinguish the homes, sheds and service entrances. At the yard near College Street, the three footprints follow the survey around the service loop.

An overhead view can establish roof edges and many surface transitions. The exterior elevations, window and doorway layout, trim, signs, loading bays, landscaping, screened areas and uses of unnamed structures are estimates for the game.

## Homes, drives and outbuildings

The next 23 models use the same five Commonwealth of Kentucky KyFromAbove Phase 3 survey areas and the project's Overture, Microsoft and OpenStreetMap footprints. Roof outlines, changes in paving and the open spaces between buildings guided the layouts. Elevations, roof pitches, siding, doors, windows and the uses of unnamed structures are estimates.

- At Snapp Street and Evans Lane the two main ridges run parallel. Farther along Snapp near Dooley Drive, a narrow building and a longer one with a return have separate entrances and parking approaches. North of Porter, four roof plans share the block. A fifth outline falls over a vehicle on pavement in the aerial, so that part of the apron stays open.
- On West Street a common gravel approach leads to the metal roof and the house with three dormers. The corner building has a hipped roof. The shop on North Bardstown Road has a rear gravel court and a small shed with a crosswise ridge.
- The west side of Old Mill Road has three revised outlines. The pale roof sits about 1.6 m southeast of the old footprint center. The southern house has a 4.51 m ridge in place of the 3.26 m estimate to accommodate one storey and the intersecting roofs. Across the bend on Branham Way, the two garage bays are an interpretation of the paved approach.
- Near College Street, three loading pads face the gravel yard and a fourth meets the end wall. A side drive branches around the house on the spur. The small detached building faces the lawn.
