# Mount Washington streets and navigation

Street centerlines, street names, highway designations, one-way restrictions, path geometry and signal locations come from [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), via the [Geofabrik Kentucky extract](https://download.geofabrik.de/north-america/us/kentucky.html) dated December 18, 2026. The derived geographic datasets are distributed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). Road aliases were checked against the [2025 Census TIGER/Line Bullitt County roads file](https://www2.census.gov/geo/tiger/TIGER2025/ROADS/tl_2025_21029_roads.zip).

The game covers 6.0 by 6.3 kilometers around 38.0500° N, 85.5450° W. The northern boundary extends an extra 300 meters to include the Waterford Road junction. The map has 1,483 motor vehicle polylines totaling 268.4 km, including 97.8 km of driveways, parking lanes and other service roads. Another 71 paths total 5.3 km. Both directions of a divided highway count separately when mapped as separate carriageways.

The raw survey remains unchanged. `town.js` routes the Valvoline return lane around the office and joins both Eastbrooke Station driveway cuts to the parking aisle. These local estimates follow the [site references](downtown-sources.md). The map, route planner, vehicle physics and exported game data use the same centerlines.

The bend on West Street follows the edge of the coffee patio. Three houses have small estimated setbacks to keep the walls and collision boundaries out of the travel lanes. Two High Point aisles run between the parking rows at 209 and 211. The paths through ValuMarket, Crossroads Station, KFC, Park Community Credit Union and First Harrison Bank follow the shops, teller islands and marked spaces. These adjustments keep the road connections in place. The driving checks follow the car’s body along the public lanes and between parked vehicles on the adjusted service roads.

The service lanes behind the Farmers Market and library pass between the painted rows. The six bays beside the plaza follow its island edge. The two-way approach by Community Ministries turns into the existing one-way exit to Snapp Street. Shorter parked cars leave room to steer past City Hall. The drive behind the middle school rounds the corner of the parking row, with a tree set back from the Water Street entrance.

Additional adjustments follow the market aisle from Flatlick, the north loop and residential drive on Snapp, the forecourt at Stout’s and the rear lane at Wendy’s. These use the original road connections, the game’s surface classifications and clearance around buildings and parked vehicles. Sidewalk routes for pedestrians check the gaps between samples, including the angled spaces on Old Mill.

The placement script groups the signal heads by junction and direction of travel. It estimates missing lane counts, widths, traffic light timing, stop controls, visual speed limits, street lighting, utility lines and pole placement. Benches, mailboxes, bins, hydrants and rail fences are decorative. The game does not model turn restrictions or legal public access. Streets that join one another outside the playable map can appear disconnected. The route planner projects distant destinations onto the closest reachable section of the main street network. This game map is unsuitable for real navigation.

## Regenerating the datasets

Run from the project root with Python 3, osmium and Shapely 2.x. The current map download can differ from the bundled version.

1. Download the [Kentucky PBF](https://download.geofabrik.de/north-america/us/kentucky-latest.osm.pbf) to `scratch/kentucky.osm.pbf`.
2. Run `python3 tools/extract.py` to project ways and nodes into local meters.
3. Run `python3 tools/roads.py` to clip the centerlines into `data/roads.json` and `data/paths.json`, preserving shared junction vertices.
4. Follow [the building extraction steps](footprints-sources.md) to prepare `data/buildings.json`.
5. Run `python3 tools/roads_features.py` to generate `data/features.json` with roadside objects clear of building footprints and mapped streets.
6. After generating the playable town, parking and trees, run `python3 tools/roads_details.py` to place decorative roadside objects in `data/details.json`. This step also requires Pillow.

## North Bardstown Road

From the northern bypass junction to KY 44, the 14 connected centerline records cover about 3.125 km. The three-lane bypass approach uses the outside lanes for arrival and recovery. The turn lane stays clear. Between the storage yard and downtown, `business/accessRoads.js` follows the [surveyed buildings and parking aisles](footprints-sources.md#north-bardstown-from-the-bypass-to-ky-44) at service entrances. It preserves shared intersections while moving individual bends away from walls, pumps, parked cars and fences. The original survey remains in `data/roads.json`.

The game uses [Kentucky's Phase 3 three-inch aerial survey](https://kyraster.ky.gov/arcgis/rest/services/ImageServices/Ky_KYAPED_Phase3_3IN/ImageServer) to estimate the locations of the Evans Lane crossing, landscaped curb extensions, parallel parking spaces, driveway cuts, sidewalks, power lines, light poles and turn bays. The new road profile spans the straight part of North Bardstown and the approaches to the KY 44 intersection. The street and utility models are original geometry. Photographs from [First Baptist](https://www.fbcmw.org/) also show the nearby streets. Wire heights, small surface marks, lamps, sign details, traffic and exact lane widths remain estimates.

Each optional `front` entry in `data/places.json` holds a suggested roadside viewpoint followed by the point to look toward, both in local X and Z coordinates. It helps the fast travel camera face a doorway or landmark instead of pointing at a rear wall. The pause menu constructs a [Google Maps panorama URL](https://developers.google.com/maps/documentation/urls/get-started#street-view-action) from the in-game camera position and compass bearing. No Google image content is included or fetched during play.

## KY 44 by Oakbrooke Drive

The game models the west approach to US 31E separately from generic lane striping. The [Kentucky KYAPED Phase 3 aerial](https://kyraster.ky.gov/arcgis/rest/services/ImageServices/Ky_KYAPED_Phase3_3IN/ImageServer) shows the displaced yellow divider, a single westbound lane and eastbound approach pockets by the McDonald's/PNC frontage. The game keeps one through path each way. This is a local visual profile, not a change to the raw OSM survey or the rest of KY 44.
