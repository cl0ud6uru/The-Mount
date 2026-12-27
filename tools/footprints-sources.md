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

## North Bardstown from the bypass to KY 44

The [Kentucky Division of Geographic Information](https://kyfromabove.ky.gov/) provides the [KyFromAbove open data](https://registry.opendata.aws/kyfromabove/). The local review combined Phase 3 Season 1 three-inch orthophotos, oblique frames flown March 16, 2024, and available Phase 2 lidar and ground elevations. The roof views establish setbacks, ridges and building groups. Elevation samples relative to nearby ground help distinguish a low porch, an upper story and the main roof. Dates differ between layers. The game has flat driving surfaces, so a hillside can change the apparent height of a facade.

`business/bardstown/survey.js` associates the photo references with both coordinates of each building. Numbered records revise 158 inventory sites, including five obsolete outlines removed from the playable map. Twelve additions include the storage office, fire station wings, a shed behind the Youngstown frontage, the separate parts store and a second BP canopy. The two garden buildings near Landis Lane and the two sheds behind the Clarks Drive house use separate map rings and collision boxes on their original parcels. Previously modeled downtown buildings retain their own survey keys. A reference can include several connected wings, rows of movable stock or an open lot.

The `p` field retains the primary polygon. Where present, `outlines` gives the component footprints used to draw the map. Individual parking bays, porch columns, fuel islands, fences and wash lanes have separate collision geometry. See the [street references](downtown-sources.md#bypass-to-ky-44) for how the views were interpreted.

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

## Evans Lane, Old Mill and nearby courts

These 13 groups cover 35 buildings and one open patio. The town survey records 32 Microsoft building outlines, three OpenStreetMap outlines and one FEMA outline. All five Commonwealth of Kentucky KyFromAbove Phase 3 tiles described above informed the work. The models use original geometry. The survey images remain outside the build.

- On Evans Lane, the long brick front has a lower roof at one end. A second footprint follows the stepped eaves in the newer survey. A pair of smaller roofs face the shared drive.
- Along Old Mill Road and opposite Justin Trace, the drive between the roofs, covered side entry, recessed front wing, decks and separate garages break up the three groups of buildings.
- On Branham Way, the roof over the two wings encloses an open court. Farther west, the FEMA outline at (118.62, 527.31) coincides with a paved yard beside the house. The model keeps the gate open and removes the old collision block. Two trees stand along the southern lot.
- At the west end of Sunnyside Drive, three houses have different setbacks and aprons. The center house has a recessed wing, a pair of gables and a tree beside the approach.
- Farther along Sunnyside Drive, a concrete drive wraps around the L-shaped house to an outbuilding with a pale roof. The approach across the front lawn remains unpaved. The narrow house on the bend leaves the neighboring garage drive open.
- On West Street a walk crosses the lawn to a covered entrance. The two parking areas leave a verge around the utility pole. On the Old Mill spur, a gravel bend connects the long building to the existing drive. Its walls sit 0.83 m off the footprint center to follow the eaves.
- In the court east of Hilltop Drive, a lower roof section extends over the rear corner. Behind the Evans Lane houses, the folded roof faces the shared gravel drive. Its 4.27 m ridge height is an estimate. The adjoining survey below covers the brown roof at (115.38, −118.30).
- The pale roof ridge runs nearly perpendicular to Porter Street. The adjoining court stays open to both Porter Street and North Bardstown Road. The model interprets a white object along the west wall as a parked trailer.

Roof outlines, colors and paving follow the available overhead evidence. Roof pitches, wall heights, windows, doors, building uses, parking markings, porch and fence details, landscaping and the round feature in the yard are estimates. The approach tests add 56 driving paths and 67 walks.

## Evans Lane, Lloyd Court and the West Street bend

The additional nine groups use 25 Microsoft, two OpenStreetMap and one FEMA outline. Twenty-five sites have custom exterior models. The remaining three represent open ground. The geographic source records keep their original identifiers.

The [Commonwealth of Kentucky, KyFromAbove](https://kyfromabove.ky.gov/) supplied Phase 3 three-inch orthophotography and [March 2024 oblique views](https://kygeonet.ky.gov/catalogexplorer/?lat=38.051171&lon=-85.542607) from four directions. The frames are Bwd_7044_41574, Fwd_7044_41561, Left_7042_42055 and Left_7045_41194. The estimates of roof height above local ground use 2023 Phase 2 lidar returns and the bare-earth elevation model for tile N091E241. The [public data registry](https://registry.opendata.aws/kyfromabove/) lists the attribution terms. Only the original game geometry and existing materials go into the game.

- On Evans Lane, three small houses share approaches with the garages behind them. The red carport is open between its supports. The next houses have a wide veranda, a cross gable and a common drive. North of Lloyd Court, the two brick houses have side-facing garage doors. The longer concrete drive serves a detached garage as well.
- At the service yard, the low west end steps up to the long metal roof. The older outline at (136.92, −214.83) falls on open paving. The map and collision model leave this part of the court open.
- On Lloyd Court, the road bends past a light metal roof and a detached garage to a small hipped house and a red-roofed workshop. Across the street a deck and a covered pool sit behind a dormered house. The stop sign at Evans Lane stands clear of both walks.
- On West Street, the two bright roofs face a shared gravel apron. The older outlines at (300.94, −140.46) and (326.04, −130.58) fall on grass. Both areas remain passable.

The game uses level ground. Heights, wall and trim colors, entrances, window patterns, rear wings, fences, planting, pool details and building uses are interpretations, especially beneath tree cover. The approach tests for these groups cover 36 driving paths and 59 walks.

## North Evans Lane and Meadowview Drive

Eight additional groups cover 27 modeled sites and a cleared lot. They use 23 Microsoft outlines, one OpenStreetMap outline and one FEMA outline. Three more roofs are visible in the state survey. The workshop, the small red roof nearby and the gambrel shed behind Evans Lane have their own game footprints. The obsolete outline at (246.49, −329.17) is open ground.

The sources are the same four March 2024 obliques listed above, 2024 Phase 3 three-inch orthophotography and the 2023 Phase 2 lidar and ground model for N091E241 from the [Commonwealth of Kentucky, KyFromAbove](https://kyfromabove.ky.gov/). The [data registry](https://registry.opendata.aws/kyfromabove/) describes the source and attribution. The game contains original geometry and uses its existing textures.

- On Evans Lane, follow the carport on white posts and the glazed rear room to the loop drive. Three dormers face the loop. The much shallower roof behind them slopes down to a two-story rear wall. The detached garage faces the drive.
- Opposite, a short covered passage connects the gray roofs near Meadowview. A curved walk reaches the white rails at the side entrance. The longer driveway up Evans leads into a single open garage bay with a separate side entrance.
- On Meadowview, the garage court leads to a blue metal roof. Farther along the street a low brick wall separates the terrace from a double garage. Across the street a drive runs between the porch and the outer row of carport posts. The service shed behind First Christian faces the parking lot.

The lidar estimates describe roof height above local ground. Glazing, siding, shutters, doors, planting, garden structures, exact pavement edges and details screened by foliage are estimates. The new tests include 31 driving paths and 54 walks. The pavement check verifies each group of four corners and its heights before rendering.
