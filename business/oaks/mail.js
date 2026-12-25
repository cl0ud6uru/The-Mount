// Individual finial posts facing the curb. Each row gives the map position,
// angle in radians, finish and number of boxes supported by this post.
export const oaksMail=[
  // Springview, Woodside and Twelve Oaks
  [1009.13,126.16,0.9232,'green',1],
  [1013.49,122.55,0.4589,'green',1],
  [1080.5,363.99,0.3814,'green',1],
  [1095.96,381.14,-2.0555,'green',1],
  [1147.81,327.13,1.6294,'green',1],
  [1279.08,630.8,-0.7507,'green',1],

  // Oakwood Point, Shady Oaks and White Oak
  [1101.92,493.2,0.1288,'green',1],
  [1108.65,516.57,-2.7096,'green',1],
  [1097.56,516.17,2.6376,'green',1],
  [1153.82,649.7,1.9314,'green',1],
  [1602.8,728.9,2.583,'green',1],
  [1617.09,727.99,-2.4543,'green',1],

  // Cedar Point and Ashford. Three separate posts line the first Ashford apron.
  [1463,326.82,-2.1984,'green',1],
  [1424.28,90.13,-0.9122,'green',1],
  [1424.65,90.6,-0.9122,'green',1],
  [1424.96,91,-0.9122,'green',1],
  [1504.47,235.59,-0.6484,'green',1],
  [1588.24,302.94,-0.8922,'green',1],

  // Oak Creek Circle, Oakview Way and Willow Wood
  [1719.88,516.96,-3.0406,'green',1],
  [1681.36,-30.06,1.9484,'green',1],
  [1677.5,3.42,-1.8939,'black',1],
  [1635.72,-247.41,0.7894,'green',1],

  // Oak Creek Drive
  [1545.49,-23.65,-1.7627,'green',1],
  [1572.9,75.24,2.2132,'green',1],
  [1737.18,232.72,-0.6925,'green',1],
  [1779.29,282.73,2.2869,'green',1],
  [1929.07,380.45,3.1416,'green',1],
  [2025.21,369.18,-2.8144,'green',1],
  [2055.03,345.67,-2.2122,'green',1],
  [2053.79,53.24,-1.4368,'green',1],

  // Oak Valley, Oak Hill and Oak Park courts
  [1799.73,-190.28,1.9013,'green',1],
  [1800.85,-200.67,1.0238,'green',1],
  [1807.92,-206.08,0.2834,'green',1],
  [1823.61,-195.34,-1.4837,'green',1],
  [1822.48,-189,-2.0134,'green',1],
  [2012.91,-153.44,-0.866,'green',1],
  [1987.38,-123.56,1.4878,'green',1],
  [1939.99,180.61,-1.4074,'green',1],
  [1931.15,181.67,1.7341,'green',1],
  [1911.75,255.94,3.0431,'green',1]
]

// Replace the Ashford group and White Oak loop. Omit procedural posts
// where the street views show open grass between the curb and sidewalk.
export const oldOaksMail=new Set(['1420.93,86.18','1602.15,726.78',
  '1993.94,374.79','2036.58,-51.09','1692.44,51.02','1407.59,-45.91',
  '958.1,-58.43','1416.11,447.15','1334.59,230.71','1417.3,417.17',
  '1376.54,306.67','1488.3,234.54','1545.87,278.32','1539.56,518.83',
  '1755.22,259.73','1583.41,383.16','1972.95,-61.63','1848.91,40.22'])
