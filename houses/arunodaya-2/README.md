# Arunodaya Residence 2.0

The second design of the Arunodaya house. The plot and the ground floor stay the same; the 1st to 4th floors follow new plans, with a home theatre, open kitchen, gym and stairs that climb around the pooja room.

**[Walk through it live](https://nithinkumaru777.github.io/PORTFOLIO/house-2/)** · [Case study](https://nithinkumaru777.github.io/PORTFOLIO/work/arunodaya-2/) · [Code of the first design](../arunodaya/)

![Arunodaya Residence 2.0](../../public/video/arunodaya-2.jpg)

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer and the whole repository, because the 3D data is in `public/house-2/`.

```bash
git clone --depth 1 -b portfolio-rebuild https://github.com/Nithinkumaru777/PORTFOLIO.git
cd PORTFOLIO/houses/arunodaya-2
npm install
npm start        # http://localhost:5173
npm test         # checks that every room can be reached on foot
```

## What is where

| Folder | What it does |
|---|---|
| `scene/` | The house itself: walls, stairs, lift, furniture and materials. `house.js` holds every room. |
| `run/` | What runs in the browser: walking, doors, lift, light, sound and the whole-house view. |
| `bake/` | Calculates the light for day, evening and night (C++ with Embree, then a denoiser in Python). |
| `assets.mjs`, `tools/` | The list of real-world objects and the script that simplifies them. |
| `pack.mjs` | Packs geometry, light and textures into the files the page loads. |

A change in `run/` shows after a refresh. A change in `scene/` needs a full rebuild: the original models and textures (not in this repository, see the credits), Embree 4 and Python with NumPy, then `bake/cells.mjs`, `bake/export.mjs`, `bake.cpp`, `denoise.py`, `pvs.cpp`, `quick.mjs`, `spots.mjs` and `pack.mjs` in that order.

## Credits

- CC0: objects, textures and skies from [Poly Haven](https://polyhaven.com) and [ambientCG](https://ambientcg.com); bedroom by SlykDrako; Sheen Chair and Glass Vase Flowers from the Khronos glTF samples.
- MIT: PolyInterior by henry-luo; three.js.
- [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), simplified and in part recoloured: Google Scanned Objects by Google Research; Glam Velvet Sofa by Eric Chadwick, © Wayfair; Car Concept, Sheen Wood Leather Sofa and Diffuse Transmission Plant by Eric Chadwick, © Darmstadt Graphics Group; Vino scooter by minghauLoh.
- [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/), adapted: Country Kitchen by Jay-Artist, Salle de bain by nacimus, Grey and White Room by Wig42.

House design by Nithin Kumar U. A concept, not a construction drawing.
