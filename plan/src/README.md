# Source of /plan/ (מתוכנית לסיור)

`app/` holds the real modules. Edit these. The published `../app-*.js` and `../chunk-*.js` are build output, never edit them.
The earlier `app.src.js` (recovered from a minified bundle) and `plus.js` were merged into `app/` and removed.

More than one chat works on this folder. Before editing: `git pull`. Before pushing: `git fetch`, and merge anything new.

## Build

    cd plan/src && npm i && pip install cairosvg && python3 build.py

This writes a new `app-<hash>.js` next to `index.html`. Older `app-*.js` files stay for pages that are still open in a browser;
remove the oldest ones by hand now and then. `python3 build.py /some/folder` builds elsewhere for testing.
On `localhost` the page exposes `window.__t` for browser tests.

## Modules

- `app.js` page wiring, opening files, saving. `index.html` markup and styles.
- `reader.js`, `normal.js`, `recognise.js`, `pdfread.js`, `dxfread.js` drawing to plan. `plus.js` units, DWG, scan tracing.
- `split.js` a CAD file with a whole project: finds the separate drawings, tells plans from sections and elevations, names them, reads the storey height from the level marks.
- `free.js` walls at any angle and on arcs, for files with named layers. Used when more than 5% of the wall lines are not square to the building (`slant` in `reader.js`); the grid engine in `reader.js` does the rest. Arcs become short straight walls.
- `core.js` plan geometry and `sampleClean` (every stored or received plan passes through it).
- `scene.js` 3D engine, light, reflections, tour, film. `bake.js` light worker. `texgen.js`, `textures.js`, `finishes.js` materials.
- `pieces.js`, `furniture.js`, `shapes.js`, `deco.js`, `catalog.js` furniture library.
- `furn.js` furniture panel: catalogue, from a photo (`photo.js`), manufacturer GLB (`model.js`), moving and colouring.
- `studio.js` finishes panel, studio details, client link (`link.js`), PDF booklet. `media.js` video, zip, PDF writer.
- `trace.js` full render: collects the scene as triangles, runs `rt.js` workers around `pt.wasm`, exposure, white balance, tone curve.
  `rendui.js` its window. The path tracer itself is `../render/pt.c`; `render/mk.sh` rebuilds `pt.wasm` (copy it to `app/`).
  Quality `high` takes light that is seen only indirectly from the baked light map; `max` does so only from the second bounce on.
- `joinery.js` how each cabinet, kitchen, bunk bed and door is built: boards, grooves, holes, fittings, checks, nesting. One model feeds
  everything below. Item settings live in `item.j`, door settings in `op.j`, project settings in `plan.jn` (all cleaned by `cleanJ`).
- `brep.js` exact solids and the STEP writer. `sheets.js` drawing sheets to PDF (vector), DXF, screen, and XLSX. `book.js` the carpenter's pages.
- `shop.js` joinery window, `boom.js` exploded view, `doorfab.js` designed doors inside the walk.
- `font400.ttf`, `font700.ttf` subset of IBM Plex Sans Hebrew (OFL), renamed as the licence asks.
- `vault.js` projects and model files in IndexedDB.

## Done so far

Automatic reading of PDF, DWG, DXF and scans; unit detection and size check; finishes per room; studio branding; client link;
booklet, short films, walk film, stills, GLB export; furniture from a photo, from the catalogue and from GLB;
chair from a photo picks a rounded or a straight back by itself (`rounded` in `photo.js`), and can be switched in its panel;
full render up to 4K; joinery plan with PDF, DXF, STEP and XLSX; door designer.

## Known gaps

STEP was checked with OpenCascade (valid solids, no collisions), not in SolidWorks itself. STEP carries solids, not an editable feature history.
Pieces built from the lines of a drawing (`raw`), photo boxes and GLB models have no joinery plan.
One floor per file. Projects live only in the browser. GLB furniture does not travel in the client link.
Not tested on a real iPhone, nor with a real floor plan in DWG. LibreDWG (`../dwg`) is GPL-3.0: check before selling.
