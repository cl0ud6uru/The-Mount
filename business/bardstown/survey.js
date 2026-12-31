import {turn,shift,rectangle} from '../kit.js'

// Numbers follow the field book from the bypass toward KY 44. Keep each
// survey key intact even when a building faces a side road. The five values
// are east, south, surveyed angle in radians, width and depth in metres.
// Lettered additions are separate roofs missing in the building inventory.
const frames={
  1:[-439.59,-2516.6,1.35563,12.38,22.29], // Gypsy Ridge Barns display yard
  2:[-516.61,-2554.25,1.44511,9.77,15.88], // Gabled outbuilding beyond the display yard
  3:[-479.42,-2450.34,0.3473,9.31,6.18], // Display office and shed row
  4:[-522.56,-2501.73,1.35589,24.76,11.26], // Metal shop beside the sales drive
  5:[-551.98,-2479.12,1.45426,28.74,13.23], // Allen’s Body & Paint
  6:[-562.96,-2407.16,1.38432,22.59,15.18], // Upper bungalow by the shared drive
  7:[-552.48,-2375.12,1.42087,19.02,10.01], // Two-story building behind the brick shop
  '007a':[-542.33,-2370.68,1.43117,10.4,4.7], // Small brick shop on the lower drive
  8:[-675.57,-2372.92,-1.58426,8.91,11.53], // Weathered shed at the tree line
  9:[-667.55,-2314.9,1.59662,9.94,12.01], // Gambrel house on the hillside
  10:[-385.45,-2179.94,-1.46278,25.51,56.4], // Ranch Road workshop yard
  11:[-428.62,-2167.08,-1.59253,5.31,13.8], // Low utility wing on Ranch Road
  12:[-407,-2092.21,-2.03681,6.7,15.13], // Ranch Road tank yard
  13:[-475.6,-2035.43,-2.08227,53.41,25.67], // Ranch Road service garages
  14:[-663.46,-2026.94,1.545,30.24,15.77], // Barn on the gravel loop
  15:[-762.93,-1852.05,-1.93587,16.2,27.72], // West barn beyond Ranch Road
  16:[-731.43,-1843.44,1.1934,18.58,16.19], // Near barn opposite Ranch Road
  17:[-602.74,-1806.76,-1.89029,61.21,11.62], // Back row at the storage yard
  '017a':[-612.67,-1822.12,-1.902409,12.4,10.1], // Ranch Road storage office
  18:[-626.3,-1790.93,-1.88282,54.95,8.97], // Long middle storage row
  19:[-646.43,-1772.25,-1.85144,35.17,4.67], // Storage wall beside North Bardstown
  20:[-730.47,-1752.1,1.67498,12.12,7.26], // Container and side bay by the green roof
  21:[-648.23,-1732.26,-2.08659,29.26,4.5], // South row of storage units
  22:[-743.3,-1748.83,-1.50038,29.7,17.61], // Green-roofed garage and sheds
  23:[-743.22,-1719.11,-1.77192,8.42,4.15], // Carport beside the green house
  24:[-731.94,-1708.36,1.34128,8.44,20.41], // Green roof and twin dormers
  25:[-642.38,-1671.25,-1.17299,8,9.48], // Small roof in the trees near Clarks
  26:[-743.17,-1654.92,-1.16899,14.5,9.98], // Tiffany Court brick ranch
  27:[-613.91,-1654.59,0.58527,11.19,9.85], // Green metal roof off Clarks
  28:[-631.3,-1649.03,0.31637,9.49,12.93], // Pale-roofed house behind Clarks
  29:[-750.09,-1627.08,-0.66776,9.73,14.79], // Brick ranch at the bend
  30:[-730.31,-1616.14,-0.75678,14.12,8.88], // Rear deck on the court
  31:[-716.94,-1601.58,-0.75202,12.96,10.46], // Fenced brick ranch
  32:[-700.66,-1576.54,1.46752,12.5,14.06], // Covered porch opposite Clarks Drive
  33:[-702.35,-1565.52,-1.62751,5.95,7.76], // Red carport and corner shed
  34:[-789.89,-1538.57,2.49596,37.67,16.21], // Landis Lane apartments, north row
  35:[-738.25,-1551.48,-0.24757,12.88,13.13], // Brick house behind the board fence
  36:[-716.3,-1554.3,-2.70117,12.92,11.15], // Court house with a timber deck
  '036a':[-687.91,-1548.32,0.698132,3.25,5.2], // Red gambrel shed on the verge
  37:[-713.87,-1533,-1.08396,7.79,8.12], // Backyard shed near the station
  38:[-758.63,-1513.14,2.45351,37.4,16.21], // Landis Lane apartments, south row
  40:[-764.85,-1429.36,1.75591,10.38,7.41], // Square mausoleum along Landis
  41:[-754.11,-1405.67,2.5215,7.29,4.65], // Detached memorial vault
  42:[-738.44,-1393.22,2.56156,27.53,8.15], // Long bank of memorial vaults
  43:[-677.74,-1314.26,1.65962,5.7,7.91], // Memorial circle
  44:[-477.81,-1336.8,-0.82113,52.94,20.35], // Long rear building beside the field
  45:[-538.41,-1280.47,-1.27197,56.32,15.41], // Eastland Professional Building
  48:[-608.38,-1206.44,0.68307,18.79,10.56], // East Lakeview brick ranch
  49:[-517.7,-1228.06,-0.96514,5.98,16.52], // Auto lot office beside the playground
  50:[-504.03,-1202.69,0.57765,31.96,21.64], // Bright Beginners Montessori
  51:[-405.22,-1207.42,-2.47451,12.68,11.42], // Yellow cottage on Owen Road
  52:[-597.98,-1135.9,-2.52672,23.43,15.53], // Lakeview ranch and double garage
  53:[-408.14,-1188.29,0.68118,14.08,25.28], // Green-roofed garage on Owen Road
  54:[-494.23,-1151.73,-2.78636,12.55,12.59], // Bullitt Barber Co.
  56:[-430.54,-1165.67,0.65775,42.38,33.32], // Watch Me Grow Childcare
  57:[-468.85,-1123.42,0.49716,42.95,21.47], // Goins Automotive
  58:[-474.11,-1090.25,0.23434,10.07,13.93], // Screened brick ranch behind the auto lot
  59:[-447.3,-1064.72,-2.70031,6.81,7.02], // Open ground behind the cottage
  60:[-459.4,-1056.78,-2.82222,16.32,14.63], // White cottage at the gravel drive
  61:[-528.67,-1024.68,-2.81599,12.59,18.92], // Former shop pad at 1057
  62:[-438.51,-1049.57,-2.86831,8.49,3.99], // Red metal shed beside the drive
  63:[-453.16,-1035.66,-1.22706,9.51,8.43], // Steep gable with a front chimney
  64:[-537.67,-985.79,0.57911,18.12,7.74], // Youngstown metal workshop
  65:[-444.76,-1011.8,-1.0782,13.89,9.75], // Striped-awning cottage
  66:[-426.54,-1008.98,-1.07432,5.98,6.43], // Rust-red roof behind the cottage
  67:[-508.85,-977,-2.77142,16.89,12.32], // White two-story farmhouse
  '067a':[-509.68,-949.17,1.928,3.42,6.32], // White gambrel shed at the end of the gravel spur
  70:[-484.2,-922.7,1.87831,32.91,14.46], // Multi-unit residence by the office
  72:[-463.3,-905.87,1.77032,11.97,7.62], // Small office by Dollar General
  73:[-408.51,-912.78,-1.35738,12.62,12.43], // Tree-lined bungalow south of Village Lane
  74:[-391.24,-903.8,-1.18939,8.3,6.55], // Small garage behind the bungalows
  75:[-403.35,-893.58,-1.19311,14.5,8.84], // House on the shared drive
  76:[-369.4,-901.54,1.84505,5.78,13.6], // Metal workshop at the back of the lot
  78:[-395.09,-871.07,-1.16444,17.92,9.83], // White house with a dark cross gable
  '078a':[-387.49,-871.65,-1.204277,7.3,4.2], // Rear extensions by the concrete drive
  79:[-373.63,-865.96,-0.87445,6.37,12.74], // Shed behind the driveway
  80:[-389.2,-849.95,-1.16287,9.69,12.54], // Tan house with a small front gable
  81:[-366.61,-842.81,-1.30133,7.68,13.4], // Brown outbuilding on the shared drive
  82:[-389.83,-833.67,-1.22209,9.27,13.5], // Dawson ITP
  83:[-468.95,-798.01,-2.91945,8.73,15.95], // Tan building on Appollo Drive
  84:[-437.78,-803.55,2.94241,13.15,9.29], // Small shop on the Appollo corner
  85:[-484.9,-783.72,-2.88631,13.44,25.21], // Brick building behind the Appollo court
  86:[-376.75,-810.92,-1.26196,8.8,26.47], // Gray block building with blue awnings
  87:[-427.52,-785.61,2.05398,18.29,17.93], // Mt. Washington Body Shop
  88:[-373.67,-790.45,-1.16235,9.68,13.32], // White house with the red door
  89:[-416.04,-774.17,2.179,6.36,7.16], // Detached twin-bay garage
  90:[-369.34,-780.22,-1.17098,7.22,16.57], // Porch house with a wide dormer
  91:[-342.55,-786.02,-1.19187,8.72,12.91], // Garage behind the dormer houses
  92:[-421.23,-756.59,2.13341,8.61,15.33], // Two-story house behind the trees
  93:[-323.09,-781.9,1.86658,14.39,9.47], // Two-story rear building on the gravel court
  94:[-363.66,-762.5,-1.20048,8.17,14.42], // Cottage with a single gabled dormer
  95:[-444.71,-729.29,2.02342,15.46,10.09], // Green-roofed row at the end of the drive
  96:[-413.05,-737.83,2.07577,10.47,18.33], // Two-story building with dark shutters
  97:[-358.94,-751.1,-1.31418,9.07,15.03], // Low bungalow under a full porch
  98:[-438.73,-717.31,1.97895,4.31,6.06], // Small green shed behind the row
  99:[-409.84,-718.93,1.84423,13.1,17.24], // Lawn between the gravel drives
  100:[-352.03,-735.83,-1.29843,9.94,11.35], // White gable beside the consignment store
  101:[-443.73,-703.43,2.05156,14.77,18.6], // Rust-roofed garage at the back of the lawn
  102:[-337.25,-735.42,-1.21621,4.27,5.88], // Gap along the consignment store
  103:[-327.59,-723.45,-1.22267,24.78,62.39], // Cindy’s Consignments
  '103a':[-420.51,-695.28,0.279253,13.6,7.2], // Detached garage by the stone ranch
  104:[-396.58,-680.1,2.02236,23.05,12.51], // Stone ranch by the guardrail
  105:[-334.6,-681.44,-0.99799,32.35,10.42], // Mount Washington Lions Club
  106:[-415.97,-634.96,0.59698,6.81,5.9], // Todd Drive detached garage
  107:[-383.45,-645.87,0.52142,18.3,23.61], // Todd Drive split-level house
  108:[-399.48,-630.8,0.52901,17.68,18.46], // Todd Drive brick ranch
  109:[-373.96,-591.52,-2.82497,14.01,25.31], // Two-story center with one-story wings
  110:[-399.11,-574.11,-2.6077,21.06,10.09], // Brick ranch behind the parking lot
  '111a':[-246.47,-605.79,0.314159,15.63,27.2], // Rear hipped wing behind the fire station
  '111a-west':[-261.95,-592.02,0.314159,22.36,10.47], // West return of the same wing
  '111b':[-272.08,-641.4,-1.05674,26.6,11.3], // Open timber frame, September 2024
  112:[-368.57,-569.23,-2.79434,11.3,7.63], // White workshop at the gravel lot
  113:[-380.84,-540.83,-2.82137,8.29,8.24], // Rear garage beside the brick ranch
  '113a':[-379.74,-523.37,0.279253,6.1,6.2], // Small white shed beyond the rear garage
  114:[-358.54,-542.5,1.87488,18.81,17.97], // Brick ranch north of the clinic drive
  116:[-400.84,-499.35,-1.25406,16.49,17.56], // Mt. Washington Animal Clinic
  117:[-200.84,-566.62,-1.22977,15.63,20.88], // Blue-roofed building behind AutoZone
  121:[-216.62,-494.25,-1.20001,9.77,8.96], // Small building behind China Cafe
  126:[-186.39,-359.83,-2.62608,9.84,11.86], // Tan cottage on Meadowview
  133:[-156.42,-295.29,0.27245,16,11.97], // Paired entrances on Fairlane
  135:[-233.59,-238.2,2.40176,9.3,16.03], // Yellow porch house by the pumps
  136:[-244.18,-217.43,2.47833,12.06,17.46], // Garage cluster beside Sunoco
  137:[-221.45,-213.89,1.93839,7.21,17.13], // Sunoco pump island
  '138a':[-160.02,-224.02,-1.5024,16.01,31.08], // Bumper to Bumper Auto Parts
  139:[-232.36,-201.23,1.9397,8.35,6.81], // Sunoco shop
  140:[-205.67,-185.91,1.97362,8.95,15.92], // Light gray porch cottage
  141:[-110.5,-218.27,-3.10865,9.89,18.52], // Rear service garage behind the parts store
  142:[-201.19,-170.35,2.1101,8.46,12.34], // Charcoal porch cottage
  144:[-252.71,-138.95,-0.10582,25.09,11.43], // Apartments beyond the lot
  145:[-196.77,-154.94,2.10894,9.26,11.32], // Brick house with a white dormer
  148:[-198.66,-137.96,2.09894,12.25,30.08], // Tan metal-front building
  149:[-218.76,-115.99,2.25147,12.38,9.9], // Open edge of the plaza lot
  '151a':[-130.46,-129.05,.384,7.32,7.37], // Snapp Street pump roof
  154:[-81.68,-126.2,-0.44096,12.57,13.84], // White garage behind the Snapp storefront
  155:[-87.17,-104.36,-0.32157,9.6,17.4], // Brick bungalow with a red roof
  156:[-66.76,-94.14,-0.41965,15.49,15.7], // Blue bungalow on Snapp
  157:[-99.17,-63.67,2.51812,12.88,21.7], // Cox’s Smokers Outlet at the fork
  158:[-154.96,-36.46,-1.13768,16.3,17.9], // Dairy Queen at Flatlick Road
  159:[-165.73,6.01,2.72209,13.33,25.01], // Tall white house at Flatlick
  162:[-22.08,-29.35,2.71618,25.3,10.57], // Two-story building beside the church
  169:[171.92,72.25,-.36021,42.52,33.93], // Mt. Washington Branch Library
  171:[184.37,123.72,1.12956,16.81,11.5], // Blue two-story house at West Avenue
  // Side streets visible from North Bardstown. Numeric keys keep the original anchors.
  201:[-533.98,-943.23,-2.82653,11.73,16.1], // Youngstown court, northern brick block
  202:[-527.08,-923.44,-2.83095,11.88,16.25], // Youngstown court, southern brick block
  203:[-582.11,-1062.11,.54993,21.67,10.87], // 1st Street ranch with white metal carport
  204:[-762.38,-1679.22,-.11041,13.25,10.15], // Green metal roof on Tiffany Court
  205:[-754.89,-1565.19,-.67332,13.25,9.9], // Brick ranch and carport on Federick Court
  206:[-466.57,-1229.08,.44502,15.09,16.77], // Buff brick gables on Owen Road
  207:[-317.75,-806.58,1.76084,7.47,7.32], // Stout Street metal garage and lean-to
  208:[-347.49,-893.55,1.89583,8.68,7.14], // Stout Street shingled garage
  209:[-502.69,-830.3,.09841,13.45,8.79], // Appollo Drive brick house with rear deck
  210:[-423.14,-612.41,.54939,15.34,10.27], // Todd Drive, two levels over brick and lower garage
  211:[-168,-369.51,-2.65556,9.58,13.21], // Meadowview Drive, paved side drive and covered porch
  212:[-310.66,-820.62,1.90488,16.43,11.35], // Stout Street hip-roof house
  213:[-340.98,-906.09,1.85595,18.26,9.18], // Stout Street brick house with gabled entry
  214:[-161.79,-346.74,-2.73769,9.1,9.32], // Meadowview two-level garage behind 211
  215:[-126.51,-265.32,-2.85518,14.59,11.8], // Fairlane brick house with hipped roof
  216:[-172.39,-415.07,.4778,9.83,12.03], // Meadowview house with burgundy steel roof
  217:[-632.61,-1188.08,.54714,22.51,9.22], // East Lakeview ranch and white carport
  218:[-567.85,-998.01,-2.61961,23.67,14.51], // 1st Street ranch with a ramp and covered deck
  219:[-752.99,-1820.88,-.62944,12.54,4.54], // Green machine shed by the two barns
  220:[-336.24,-865.08,1.84744,8.12,9.98], // Stout Street green-roof garage
  221:[-312.97,-797.8,1.787,6.87,10.12], // Stout Street white garage
  222:[-321,-848.73,1.91687,21.22,11.3], // Long hip-roof brick house
  223:[-594.64,-1675.76,.82587,15.94,9], // Low hip roof off Clarks Drive
  224:[-767.57,-1579.03,2.52215,14,13.11], // Cross-gabled ranch on Federick Court
  225:[-330.46,-878.88,1.91056,15.29,9.63], // Four-post entry and patio
  226:[-297.13,-791.36,1.89979,13.12,9.81], // Red brick house by the bend
  227:[-174.02,-431.19,.40763,11.03,9.15], // Meadowview garage and open side bay
  228:[-114.85,-251.95,-2.93631,4.38,7.46], // Light outbuilding at end of Fairlane drive
  229:[-420.95,-559.87,-2.64496,17.38,9.28], // Raised porch and brick wings on Todd Drive
  230:[-423.19,-542.71,-2.37226,8.02,11.48], // Gable garage on the same drive
  231:[-613.99,-1042.21,.54246,17.65,12.16], // 1st Street ranch with a projecting gable and recessed front step
  232:[-793.46,-1663.5,-.69112,9.86,14.54], // Pale brick hip roof at Federick and Tiffany courts
  233:[-259.05,-728.03,2.07799,20.89,15.84], // Hip roof at Stout and Gene
  234:[-231.38,-680.92,-2.69769,15.32,14], // Brick house with rear solar array on Gene
  235:[-499.28,-1807.06,.88969,27.75,12.73], // Three dormers and a long porch on Clarks Drive
  236:[-124.5,-384.25,-2.68513,7.39,7.5], // Meadowview yard building with three open side bays
  237:[-140.57,-395.35,-2.65603,10,11.67], // White Meadowview house with the stepped rear roof
  238:[-827.84,-1804.85,-.62378,36.26,21.7], // Meadows Drive, linked brick wings and recessed court
  239:[-799.71,-1940.3,-1.47226,16.34,15.23], // Benjamin Place, brown roof and recessed porch
  240:[-801.64,-1917.59,-1.77624,15.63,14.99], // Benjamin Place, dark cross-gable and wide apron
  241:[-812.75,-1894.66,-2.23812,15.84,14.72], // Benjamin Place, light gables and rear steps
  242:[-805.65,-1962.28,-1.33228,12.66,13.51], // Benjamin Place, layered front gables and side drive
  243:[-376.39,-2239.11,1.80488,12.45,16.27], // Three covered material bays beside the bypass
  244:[-283.52,-149.89,-.47468,24.35,11.57], // East apartment block off Flatlick Road
  245:[-412.75,-1113.91,-2.81213,12.04,10.2], // Gabled yard building facing the deck beside B Clark Lane
  246:[-515.11,-787.92,-2.83016,14.13,9.15], // Brick ranch with front porch and two approaches on Appollo Drive
  247:[-557.47,-892.49,-2.83028,12.1,16.1], // Youngstown west pair, south entrance and court return
  248:[-564.35,-912.41,-2.82953,11.97,16.03], // Youngstown west pair, diagonal path to the rear lawn
  249:[-652.37,-1016.43,.56494,19.76,11.77], // Brown roof and front chimney near the 1st Street bend
  250:[-633.64,-1031.06,.38092,13.57,12.19], // Offset gables and curved entry walk on 1st Street
  251:[-594.14,-976.63,-2.61239,27.41,20.45], // Green hip roofs and metal patio cover across 1st Street
  252:[-402.18,-363.94,-1.59449,14.3,13.31], // Georgia Avenue bend, rear white canopy
  253:[-413.68,-341.37,-1.9781,14.16,8.87], // Gray cross gable on the southern tangent
  254:[-411.41,-387.87,-1.18753,14.17,9.17], // Brick ranch with a short front awning
  255:[-850.36,-1721.39,.90545,19.56,15.68], // Gabled brick apartments and paired balconies beside Meadows Drive
  256:[-797.93,-1685.32,-2.25346,9.88,6.4], // Hipped garage and pale carport behind the Federick corner
  257:[-471.49,-1887.69,1.61675,8.49,8.5], // Weathered twin-height equipment shelter off Clarks Drive
  258:[-310.54,-163.98,-.48444,24.77,11.72], // West apartment block on the same drive
  259:[-813.97,-1676.9,-2.23779,9.77,13.14], // Pale hipped house facing Federick Court off Meadows Drive
  260:[-628.32,-1110.5,-2.52591,22.18,13.89], // East Lakeview Drive, chimney and rear deck with two skylights
  261:[-662.72,-1085.91,-2.49138,22.08,11.13], // East Lakeview Drive, projecting porch and lower garage ridge
  262:[-443.13,-459.91,-1.27344,14.15,9.35], // Georgia Avenue hip and broad gravel apron
  263:[-435.75,-441.87,-1.14206,14.13,8.9], // Brown cross gable with landscaped frontage
  264:[-427.04,-424.39,-1.18093,13.92,9.27], // Georgia Avenue hip with a side entry and white canopy
  265:[-445.22,-598.71,.47733,20.3,11.25], // Todd Drive, white garage gable and raised rear deck
  266:[-465.59,-582.41,.53629,14.58,12.36], // Todd Drive, long ramp and covered rear terrace
  267:[-445.58,-542.96,-2.65938,15.43,9.48], // Todd Drive, steep brick gables and rear dormer
  268:[-457.1,-1873.04,.86035,13.15,7.67], // Shaded side-gable at the Clarks Drive shelter fork
  269:[-835.27,-1870.1,-2.11938,13.26,10.65], // Benjamin Place cross gable and partly covered rear deck
  270:[-348.56,-181.96,-.43333,33.23,11.54], // Long apartment court on the shared Flatlick lane
  271:[-489.56,-572.18,.82352,10.33,16.74], // Todd Drive, red garage with open side bays
  272:[-436.63,-526.19,-2.67534,10.32,8.17], // Todd Drive, steep garage behind the dormer house
  273:[-384.76,-198.79,-.44897,33.85,11.9], // West apartment court at the end of the row
  274:[-34.08,-154.62,1.14734,16.73,14.17], // Hilltop, paired drives and two car shelters
  275:[-74.81,-139.05,1.32559,7.72,10.85], // Behind the metal garage at Snapp
  276:[-17.14,-181.38,1.086,17.6,11.87], // Hilltop, gray hip roof and chimney
  277:[-72.93,-183.34,1.16171,13.81,13.18], // Gabled cottage and curved drive behind the apartments
  278:[-2.24,-223.78,1.18201,14.32,14.4], // Dark roof with a lower return and offset drive
  279:[-49.37,-207.74,0.74458,7.5,6.75], // Small storage sheds under separate roofs
  280:[-55.8,-216.07,1.17601,7.83,7.61], // Small house and short projection behind the gable
  281:[-265.11,-88.31,-0.43273,8.12,12.89], // Flatlick, high front gable with open porch and deck
  282:[-291.37,-103.93,-0.54607,7.45,12.46], // Flatlick, chimney and enclosed porch
  283:[-343.49,-87.61,2.73131,13.38,9.99], // Flatlick, pale L-shaped house and short gravel drive
  284:[-327.19,-122.07,-0.40555,13.51,12.76], // Flatlick, brown garage door with a low metal return
  285:[-317.64,-139.99,-0.48392,5.63,12.59], // Flatlick, long red shed
  286:[-342.72,-133.86,-0.48364,7.72,16.79], // Flatlick, steep cottage and white canopy
  287:[-361.3,-139.99,-0.44782,12.43,10.57], // Flatlick, low hip across the shared entrance
  288:[-78.65,-233.34,-3.11925,8.96,6.57], // Garage facing the apartment lane and narrow rust-colored canopy
  289:[-82.98,-247.41,-3.12564,10.12,16.3], // Tall metal workshop on the gravel drive and small garden shed
  290:[-48.49,-263.67,-2.87211,7.03,9.51], // Tan garage with a rear shelter
  291:[-34.39,-284.03,-2.92312,16.67,9.15], // Fairlane, brick ranch and white screened porch
  292:[-64.18,-273.36,-2.95025,16.66,13.82], // Fairlane, tan roof with a wide return to the rear
  293:[-98.53,-273.28,-2.89394,19.07,9.09], // Fairlane, open end bay on the drive through to the workshop
  294:[-85.59,-318.81,0.25992,16.95,9.51], // Fairlane, gray hip, entry roof and right-hand asphalt drive
  295:[-62.26,-329.13,0.20107,18.69,12.31], // Fairlane, stepped front with garage and a second bay behind it
  296:[-107.28,-312.92,0.26223,16.61,8.26], // Fairlane, brick house beneath two trees and a white rear canopy
  297:[-132.75,-304.81,0.2268,11.82,12.83], // Fairlane at Bardstown, silver roof and dark rear slope
  298:[-82.24,-338.53,0.24287,7.54,8.08], // Fairlane, gray hip over a two-car garage
  299:[-60.58,-347.56,0.27116,7.16,7.71], // Fairlane, sand-colored detached garage
  300:[-104.47,-330.45,0.28099,7.69,10.72], // Fairlane, long garage beside a white open metal shelter
  301:[-80.97,-367.59,0.38552,5.99,6.32], // Gabled storage building at the fence
  302:[-105.95,-385.41,-2.76929,10.65,9.52], // Meadowview, detached hip roof and gambrel shed
  303:[-95.54,-412.88,-2.63436,5.55,7.19], // Meadowview, narrow two-bay garage
  304:[-112.28,-408.69,-2.69555,18.05,8.68], // Meadowview, long brick ranch on the gravel court
  305:[-92.06,-428.46,-2.66979,8.81,8.14], // Meadowview, small pale cottage and a round pool
  306:[-150.64,-428.42,0.47369,12.98,10.04], // Meadowview, brick gable ends and two gravel tracks
  307:[-126.69,-444.97,0.56615,15.89,8.91], // Meadowview, broad low hip and separate workshop
  308:[-103.76,-465.12,0.53647,14.78,9.48], // Meadowview, red metal roof and curved front walk
  309:[-408.41,-319.5,-2.1588,7.94,9.4], // Georgia Avenue, tan garage with a short rear slope
  310:[-424.65,-324.07,-2.08959,14.31,9.51], // Georgia Avenue, brown roof and gabled entry on the bend
  311:[-387.67,-356.37,-1.74182,4.76,6.5], // Georgia Avenue, dark workshop and smaller shed among trees
  312:[-449.25,-358.24,1.0856,14.36,9.37], // Georgia Avenue, burgundy metal roof and raised porch
  313:[-451.17,-380.35,1.98255,14.95,8.97], // Georgia Avenue, bright metal roof and narrow side fence
  314:[-419.78,-405.77,-1.18326,14.02,9.6], // Georgia Avenue, brick gable with an end chimney and two sheds
  315:[-459.5,-398.6,1.96987,14.23,8.67], // Georgia Avenue, charcoal roof and narrow drive
  316:[-435.8,-480.39,-1.16327,8.76,9.51], // Georgia Avenue, red metal garage with a light front gable
  317:[-453.42,-478.56,-1.16193,14.25,8.77], // Georgia Avenue, red metal roof and round pool
  318:[-449.5,-500.16,-0.82434,7.1,7.01], // Georgia Avenue, gray garage below the trees
  319:[-466.89,-494.98,-0.75402,14.23,9.29], // Georgia Avenue, wide front window and angled asphalt drive
  320:[-468.53,-514.86,-0.7004,7.02,7.93], // Georgia Avenue, pale garage with steep rake boards
  321:[-484.36,-511.13,-0.63925,14.17,9.42], // Georgia Avenue, light masonry and a raised rear deck
  322:[-182.45,-699.45,-2.63616,5.97,15.23], // Gene Street, single garage with a long hip roof
  323:[-175.14,-704.62,-2.56951,8.12,8.91], // Gene Street, double garage behind the open bay
  324:[-197.77,-706.41,-2.61927,13.67,8.55], // Gene Street, hipped brick house in the trees
  325:[-176.73,-720.15,-2.58331,23.28,9.86], // Gene Street, a continuous hip roof over the open end bay
  326:[-209.91,-763.67,0.51596,27.02,28.46], // Gene Street, white canopy linking two brick buildings
  327:[-228.13,-747.52,-1.02397,19.33,17.37], // Stout Street at Gene, crossing gables with two garage drives
  328:[-285.42,-762.7,1.97009,13.87,8.03], // Stout Street, straight walk to the gray hip and low side wing
  329:[-253.55,-789.79,-1.23119,21.91,15.41], // Stout Street, charcoal hip with a recessed porch and garden deck
  330:[-312.37,-786.57,1.80743,7.85,5.94], // Stout Street, two low sheds inside a pale fence
  331:[-249.51,-821.13,-1.18822,11.69,9.17], // Stout Street, white workshop with a lower side roof
  332:[-268.8,-830.13,-1.20181,21.79,15.16], // Stout Street, wide gabled porch and side garage
  333:[-285.66,-867.45,-1.23417,21.37,15.78], // Stout Street, twin front bays and a red deck by the sunroom
  334:[-280.57,-884.33,-1.16825,5.91,9.54], // Stout Street, detached garage and short white rear addition
  335:[-297.25,-895.48,-1.29351,14.45,14.95], // Stout Street, gray roof and four white posts between shade trees
  336:[-308.39,-928.12,-1.15547,16.14,10.13], // Stout Street, steep brick house at the concrete turn
  337:[-554.35,-726.78,-2.78569,13.92,9.45], // Capella Court, gray hip facing the turning circle
  338:[-539.2,-748.1,-1.62584,12.18,8.93], // Capella Court, short brick gable on the angled gravel drive
  339:[-554.72,-765.62,-1.27763,7.87,7.43], // Capella Court, low open bay next to the garage and pool
  340:[-502.17,-757.89,-2.89298,9.13,14.04], // Appollo Drive, brick house on the rear lane with stepping stones
  341:[-505.77,-773.64,-2.89196,6.25,7.83], // Appollo Drive, white garage on the gravel lane
  342:[-536.05,-784.23,-3.04555,13.45,9.19], // Appollo Drive, small hipped porch by the narrow asphalt drive
  343:[-556.02,-777.95,-2.88296,12.45,8.39], // Appollo Drive, stone corner house with an entrance on each street
  344:[-524.89,-825.03,0.24797,14.15,10.01], // Appollo Drive, brown hip and red shed roof at the end of the drive
  345:[-547.23,-820.38,0.20827,13.6,9.85], // Appollo Drive, charcoal side gable and pale rear deck
  346:[-591.6,-807.69,0.35564,13.84,9.24], // Appollo Drive, shutters on the bend and a fenced wooden deck
  347:[-569.55,-815.6,0.15111,13.36,9.51], // Appollo Drive, light gray house roof below the green workshop
  348:[-566.41,-829.1,0.23416,4.96,7.84], // Appollo Drive, green gambrel with the doors set back under the loft
  349:[-581.29,-935.28,2.24554,4.39,8.09], // Youngstown Park Drive, white gambrel and weathered open lean-to
  350:[-359.58,-1018.61,2.278,4.44,5.37], // Shawnee Circle, raised timber pavilion and separate yard shed
  351:[-632.36,-959.95,-2.68047,16.66,13.02], // 1st Street, silver hip, covered terrace and curving apron
  352:[-620.07,-966.69,-2.63793,7.84,9.07], // 1st Street, pale garage and small side door
  353:[-653.62,-1031.67,0.43834,7.45,8.86], // 1st Street, paired doors and green metal roof behind the chimney house
  354:[-616.51,-1063.88,0.44314,8.1,6.57], // 1st Street, white canopy at the end of a long back walk
  355:[-598.52,-1113.2,-2.48631,11.75,8.85], // East Lakeview, garage and open side bay behind 052
  356:[-688.6,-1142.94,0.67745,16.79,12.6], // East Lakeview, rear lower garages, raised deck and detached brick workshop
  357:[-655.4,-1169.26,0.61652,18.12,9.18], // East Lakeview, broad brown hip, two rear decks under mature trees
  358:[-446.05,-1250.91,0.50826,6.58,7.54], // Owen Road, white workshop and stacks beside the service lane
  359:[-781.72,-1592.27,2.47509,13.69,9.22], // Federick Court, silver hip behind the flowering tree, deck and two utility sheds
  360:[-796.53,-1604.4,2.58799,13.81,9.78], // Federick Court, red brick under a slate gray gable with a short hip
  361:[-811.98,-1617.15,2.53055,12.93,10.27], // Federick Court, pale hip with an enclosed pool and painted deck
  362:[-830.22,-1630.32,2.52117,14.19,12.98], // Federick Court, raised center porch, red deck and driveway serving 364
  363:[-856.37,-1591.77,2.53726,54.64,19.36], // CS-3126, two-story apartments with paired balcony gables and end garage
  364:[-853.94,-1630.92,-0.71193,7.25,7.01], // Side garage off Federick behind the CS-3126 apartment drive with a red shed and camper
  365:[-863.11,-1760.12,-2.22954,15.66,19.17], // Meadows Drive apartments, brick gables, four balconies and a path to 255
  366:[-813.88,-1985.45,-1.31679,14.4,16.43], // Benjamin Place, brick front and wide covered terrace overlooking a round pool
  367:[-64.72,-116.5,1.17008,8,9.75], // Hilltop, white metal roof and long open-ended shelter
  368:[-43.23,-120.97,1.16961,9.07,14.22], // Hilltop, silver roof and small gabled porch
  369:[-28.8,-75.97,-2.00048,15.18,9], // Red gable, full-length porches and garage at the corner of Snapp and Hilltop
  370:[-2.17,-128.86,-1.93029,14.53,8.15], // Hilltop, stepped gables flanked by a pair of drives
  371:[14.08,-129.75,-2.0087,6.17,7.14], // White metal bay and two weathered sheds behind the Hilltop drive
  372:[-225.69,52.79,2.55611,16.56,9.49], // Flatlick, tan workshop on the gravel track behind the church
  373:[-108.67,145.08,0.97148,18.94,15.45], // Water Street supply yard, weathered metal roof and bulk material bins
  374:[-82.48,179.42,2.56631,17.7,9.59], // Pool building off Water Street, three silver vents and fabric shade
  375:[-2.96,244.66,2.89397,109.45,85.6], // Mt. Washington Middle School on Water Street, blue hip and three-story west wing
}

export function size(id,turns=0){
  const [,,,w,d]=frames[id]
  return turns%2?[d,w]:[w,d]
}

export function parcel(id,{turns=0,type,name,height,roofColor,footprints,...model}){
  const [x,z,angle,w,d]=frames[id]
  const site={x,z,angle,rotation:turns*turn,ref:String(id).padStart(3,'0'),...model}
  const revision={type,name,height,roofColor}
  // Preserve the site anchor for routing. Draw separate roof sections on
  // the map where a single survey polygon spans a driveway or a courtyard.
  if(footprints){
    const frame=shift(site,0,0,site.rotation)
    revision.outlines=footprints.map(part=>rectangle(frame,...part))
  }
  for(const k in revision)if(revision[k]===undefined)delete revision[k]
  if(typeof id==='string')site.newFootprint={w,d,source:model.source??'KyFromAbove',...revision}
  else site.revision=revision
  return site
}

export function vacant(id,plan){
  return parcel(id,{cleared:true,open:true,draw(){},plan})
}
