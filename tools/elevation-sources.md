# Terrain and sky

## Elevation

The [USGS 3D Elevation Program](https://www.usgs.gov/3d-elevation-program)
provides the bare-earth elevations used for the distant landscape.
The [USGS National Map](https://www.usgs.gov/programs/national-geospatial-program/national-map)
also serves USDA National Agriculture Imagery Program aerial photography.
The game estimates tree cover from that imagery to shade the hills.

Run `python3 tools/elevation.py` from the project folder to fetch these
public layers and generate `data/relief.png`. It requires NumPy, Pillow,
and SciPy. The export spans 24.576 km square around 38.05° N, 85.545° W
with a 32 m output grid. Each pixel stores elevation in metres minus 60,
slope illumination, and estimated tree cover in its red, green, and blue
channels respectively.

The backdrop samples terrain from about 0.6 to 8.9 km away, relative to
the elevation at the camera's current position. A transition near the
draw limit blends it into the level gameplay surface. Streets, buildings,
and vehicle physics remain level. Vegetation height and colour are
approximate. This rendering is unsuitable for measuring grade or lines
of sight.

## Clouds

The sky uses [Kloofendal 48d Partly Cloudy (Pure Sky)](https://polyhaven.com/a/kloofendal_48d_partly_cloudy_puresky)
by Greg Zaal, sky edits by Jarod Guest. Poly Haven makes the asset
available under [CC0](https://polyhaven.com/license). Only clouds and
sky are used. The Kentucky landscape comes from the USGS layers above.
The shader matches the sun to the game's lighting and applies a colour
adjustment.

Rebuild the embedded upper hemisphere texture with ImageMagick and curl.

```sh
mkdir -p scratch/relief
curl -fsSL 'https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/kloofendal_48d_partly_cloudy_puresky_2k.hdr' -o scratch/relief/clouds.hdr
magick scratch/relief/clouds.hdr -crop 2048x512+0+0 +repage -colorspace sRGB -quality 94 data/clouds.jpg
```
