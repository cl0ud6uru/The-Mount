# Editing The Village

`lane.json` contains the three approach houses and five corner houses at the junctions. Three of those corners belong to Shawnee and two to Cherokee. The two loop files add 19 and 29 homes respectively. `neighbors.json` contains the eight other buildings, including the three wings of the entrance court. The gateway and the court use their own plans in the local frames of the west wing and the central office.

Work in meters. The survey position `x,z` matches the building in the town index. For each lot, `angle` in radians turns local +Z toward the front yard. Where the survey has a different orientation, `surveyAngle` preserves it. A face number is a further rotation in quarter turns. Use 0 for the front, 1 for +X, −1 for −X or 2 for the rear. The ranch marked `new` supplies its own centered map rectangle.

| Field | Values in each row |
| --- | --- |
| `blocks` | Center X and Z, width, depth, eave height, rise, shape, optional material and color, optional gable material and color |
| `gables` | Front center X and Z, width, depth, eave height, rise, material, color, optional face |
| `dormers` | Front center X and Z, width, depth, base height, wall height, rise |
| `chimneys` | Center X and Z, width, depth, top height, optional material |
| `windows` | Wall X and Z, width, height, sill height, number of sashes, style, optional face |
| `doors` | Wall X and Z, width, height, style, step height, optional face |
| `garages` | Wall X and Z, width, height, style, optional face |
| `porches` | Wall X and Z, width, projection, platform height, eave height, rise, roof shape, post count, style, optional face |
| `vents` | Wall X and Z, center height, width, style, optional height and face |
| `downspouts` | Wall X and Z, eave height, optional face |
| `shrubs` | X and Z, radius, height |
| `trees` | X and Z, height, tree kind, optional crown width multiplier |

For a `side` roof the ridge runs along X. For a `gable` roof it runs along Z. The other block shapes are `hip` and `flat`. Set `infill` to false to leave unlisted walls blank. The shell handles massing at a distance. The detail layer adds openings, planting, fences and trim as the player approaches.

Trace `drive` from the garage to the street with rows of X, Z and width. Its last cross section must reach the road on both edges. Use `drive2` for a branch. A `walk` traces the link between driveway and porch with X and Z. Run `npm test` to check the house and garage locations, vehicle clearance, walkway clearance and the entrances at the curb.
