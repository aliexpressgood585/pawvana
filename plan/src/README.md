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
- `reader.js`, `normal.js`, `recognise.js`, `pdfread.js`, `dxfread.js` drawing to plan. `plus.js` units, DWG.
- `scan.js` a photo or scan of a plan to vectors: evens out the light, straightens skew and perspective, finds walls that are filled or drawn as two lines, doors by their arc, windows by their panes. The older `traceScan` in `plus.js` is the fallback.
- `check.js` places the reader is not sure of (`plan.marks`): shown on the plan one by one, each with its repair. `guide.js` the short guide of the first visit.
- `floors.js` several floors in one project: `S.F` holds the plans from the lowest up, `S.plan` is the one on screen; saved as the lowest plan with `up: [...]`. `stairs.js` stairs: geometry, drawing, and finding them in a file. `scene.js` cuts the ceiling above a flight and the floor where one arrives.
- `gpu.js` the path tracer of `render/pt.c` as one WebGL2 shader, sample for sample the same. Used when a test tile gives the same light as the reference and is faster than the processor; any fault falls back to the workers. `localStorage['plan3d-gpu']='off'` turns it off, `window.__gpu='force'` forces it.
- `test/` made-up Israeli flats with known truth in 41 styles of DXF, PDF and scans: `make.py N`, `go.sh` builds the reader and scores it. Paths in it point to a sibling `app/` folder.
- `split.js` a CAD file with a whole project: finds the separate drawings, tells plans from sections and elevations, names them, reads the storey height from the level marks.
- `free.js` walls at any angle and on arcs, for files with named layers. Used when more than 5% of the wall lines are not square to the building (`slant` in `reader.js`); the grid engine in `reader.js` does the rest. Arcs become short straight walls.
- `lux.js` a room dressed for a photograph (`stage.lux`): clad wall, lowered ceiling edge with hidden light, sheers and drapes, rugs, lamp, plants. Only the render window turns it on; the plan is never changed and closing the window restores the tour. `stage.mood` sets the light (soft day, golden hour, evening), `stage.heroes()` finds camera positions. The `signature` style in `finishes.js` is used unless a style or finishes were chosen.
- Render realism: cloth is textured from three sides with creases and smaller copies for distance (`pt.c`: cloth, `trace.js`: material slots 25, 26 and texture chain); `rendui.js` `light()` places the sun so it enters the largest window of the room (soft day, golden hour only; not the real orientation); `develop()` has a film curve and vignette for the picture only.
- `ceil.js` ceiling heights: `plan.h` for all, `plan.tops` for single rooms, `plan.shafts` for domes and high halls (format at the top of the file). Gives the height of every cell to the scene and to the light.
- `dome.js` builds the high part of a hall: wall above the gallery, bands of windows, stepped soffits, dome, roof light, parapet. It sits in `stage.high` and is hidden in the view from above.
- `heights.js` reads heights from the sections of the same CAD file: storey height, window sill and head, rooms named in the section, and a round hall (gallery opening from the plan above, soffits and dome from the cut). Works only when the plan has a level mark and the section has at least five.
- `core.js` plan geometry and `sampleClean` (every stored or received plan passes through it).
- `scene.js` 3D engine, light, reflections, tour, film. `bake.js` light worker. `texgen.js`, `textures.js`, `finishes.js` materials.
- `pieces.js`, `furniture.js`, `shapes.js`, `deco.js`, `catalog.js` furniture library.
- `furn.js` furniture panel: catalogue, from a photo (`photo.js`), manufacturer GLB (`model.js`), moving and colouring.
- `studio.js` finishes panel, studio details, client link (`link.js`), PDF booklet. `media.js` video, zip, PDF writer.
- On a phone `trace.js` takes only what the camera can see (`inSight`), smaller pictures, no graphics card, workers one by one; a fault, a silent worker or a page closed in the middle leads to a second try in `lite` mode.
- `trace.js` full render: collects the scene as triangles, runs `rt.js` workers around `pt.wasm`, exposure, white balance, tone curve.
  `rendui.js` its window. The path tracer itself is `../render/pt.c`; `render/mk.sh` rebuilds `pt.wasm` (copy it to `app/`).
  Quality `high` takes light that is seen only indirectly from the baked light map; `max` does so only from the second bounce on.
- `joinery.js` how each cabinet, kitchen, bunk bed and door is built: boards, grooves, holes, fittings, checks, nesting. One model feeds
  everything below. Item settings live in `item.j`, door settings in `op.j`, project settings in `plan.jn` (all cleaned by `cleanJ`).
- `brep.js` exact solids and the STEP writer. `sheets.js` drawing sheets to PDF (vector), DXF, screen, and XLSX. `book.js` the carpenter's pages.
- `unit.js` a cabinet divided freely into columns and cells (item kind `unit`; format at the top of the file), its checks and its 3D piece. `divide.js` the window that divides it, on top of a straightened picture; `findgrid.js` guesses the division from the picture. The guess is a proposal: `j.img` marks the item, and every sheet then says the measures are preliminary.
- `board.js` the presentation board (one A3 page, PDF or PNG): front, measures, section, box by box, joints, fittings, materials. Also the two sheets "boxes" and "joints" that go to the booklet and the DXF.
- `shop.js` joinery window, `boom.js` exploded view, `doorfab.js` designed doors inside the walk.
- `lab.js` the window "checks and drawings". Every tool is one entry of `T`: `go()` fills the side panel and sets `ui.over`, `ui.heat`, `ui.tap`, `ui.grab` for the plan in the middle.
  Its numbers come from modules without any page code, which also run in node: `geo.js` (pieces, doors, free ways), `audit.js`, `carry.js` (box search in x, y, angle from the street to the room),
  `elec.js`, `sunny.js`, `noise.js`, `life.js`, `feast.js`, `planset.js` (sheets 1:50, `compare` of two states), `ifc.js` (IFC4). These are estimates and say so on screen. What they keep is `plan.lab`, cleaned by `labdata.js`.
- `ifcread.js` IFC2x3 and IFC4 to plans, one per storey: walls from the box of their solid, openings through `IFCRELVOIDSELEMENT`, curtain walls as one window, rooms by name; a house at an angle is turned square. Curved walls, stairs and furniture are not read.
- `passport.js` two A4 pages for the client from all the checks. `ral.js` nearest RAL shade (approximate screen values).
- `slant.js` walls at an angle in a scan: pairs of parallel edges leave the mask before the straight reader sees it, and enter the plan afterwards with their doors and windows. Test: `test/sl.py`.
- `trust.js` a level and reasons for each wall at the moment of reading, kept in `plan.lab.trust`.
- `ocr.js` the writing on a scan: finds groups of letters (also sideways), reads them with Tesseract from `../ocr` (Hebrew words, digits), matches known room names; `scaleOf` gets the scale from the sizes alone. Test: `test/ocr.py`.
- `ar.js` the house as USDZ, small or in full size.
- `units.js` centimetres: fields marked (מ׳) show centimetres and still answer in metres. `habits.js` what is usual in the saved projects.
- `reply.js` the client's notes, choices and signature. They return in a link (`#r.`), and the office opens it in the browser that holds the project. `finger` in `labdata.js` tells if the plan changed after the approval.
- `font400.ttf`, `font700.ttf` subset of IBM Plex Sans Hebrew (OFL), renamed as the licence asks.
- `vault.js` projects and model files in IndexedDB.

## Done so far

Automatic reading of PDF, DWG, DXF and scans; unit detection and size check; finishes per room; studio branding; client link;
booklet, short films, walk film, stills, GLB export; furniture from a photo, from the catalogue and from GLB;
eight chair shapes (`CHAIRS` in `pieces.js`, the fourth argument of `seat`) and five armchairs: recognised from the outline in a photo (`chairfind.js`, or after a touch on the chair in a busy photo) and switched from pictures in the panel. An unclear photo adds nothing until a shape is chosen. A new shape needs a picture in `chairs.jpg` and outlines in `chairviews.js`;
ceiling height per room, domes, and halls read from sections; full render up to 4K; joinery plan with PDF, DXF, STEP and XLSX; door designer.

Furniture shapes (`SHAPES` in `pieces.js`, item field `f`); filling empty rooms (`fill` in `furn.js`); quantities to XLSX (`quant.js`);
walls keep joined when dragged (`mover` in `editor.js`), undo and redo; automatic light in rooms without windows (`darkRooms` in `scene.js`);
what a client picks stays on the client's phone (`X.keep` in `app.js`). See `TASKS.md` and `BACKLOG.md`.

## Walking

`stride` in `scene.js` moves by free distance: walls push aside, a door frame leads into the opening. Holding forward against a wall (keys, pad, wheel) calls `goRound`, which walks through the door to the other side and faces the same way again.
`pace` lowers the resolution only while moving, by real frame time, and brings it back at rest. Room reflections (`envStep`) are made ahead, one cube side per frame; building them in one go used to freeze the picture in the doorway.
Test on the sample flat: 115 of 120 oblique entries through doors succeed (72 before), 13 of 13 walls are passed (4 before), the tour keeps 20 cm from walls (5 before). Measured on a machine without a graphics card, not on the customer's computer.

## Joinery booklet, opening pages

`folio.js` puts four pages in front of every piece: in the room, planning (closed, inside, from above, in centimetres), three enlarged details with a 3D view, materials. Drawings come from the joinery model; pictures from `st.still`, doors closed for the photo (`shut` in `shop.js`). The look is ours, with the office's own name and logo; do not copy another studio's sheets.
Arched fronts, niches and fluted (CNC) fronts are not a piece in the catalogue yet, so such a cabinet cannot be drawn.

## Known gaps

`findgrid.js` was tried on seven variants of one drawn picture (uneven light, grain, noise, blur, corners 8 px off): the lines were right in all, the kind of cell wrong only at low contrast. Not tried on a real render or photo.

STEP was checked with OpenCascade (valid solids, no collisions), not in SolidWorks itself. STEP carries solids, not an editable feature history.
Sofas, tables and beds from a photo still have one shape each. In 200 made-up views the chair shape was right in 180, left open in 14 and wrong in 6 (mostly sticks taken for a straight back); real photos tried: 2.
Pieces built from the lines of a drawing (`raw`), photo boxes and GLB models have no joinery plan.
A void over the floor below is shown with a floor. The direction of stairs is not read from the drawing. Video, booklet, quantities and automatic tour cover the floor on screen, not the whole house. Floor steps are not built.
`gpu.js` was compared with the reference on a software renderer only (same picture, mean difference 0.1 of 255). Its speed on a real graphics card was not measured. Beyond the round wall of a hall the gallery is closed by a wall.
Halls are read from sections only when they are round; anything else gets a height by hand.
Projects live only in the browser. GLB furniture does not travel in the client link.
Not tested on a real iPhone, nor with a real floor plan in DWG. LibreDWG (`../dwg`) is GPL-3.0: check before selling.

## More than one way to read a drawing
`reader.js` `read()` first reads the usual way and grades the result (`variants.js` `grade`): room names in rooms of their own, doors that found a wall, drawn wall lines explained, area closed, windows between two rooms (a bad sign). Under .93 other ways are tried and the best grade wins: `rooms` (outlines of rooms), `lines` (faces only, no hatches), `edge` (an outline layer as walls), `thick` (single-line walls made solid), `mixed` (double outside, single inside), `snap` (lines that lean a degree). `report.grade` under .8 shows a warning. Layer names are known in Hebrew, English, Spanish, Portuguese, French, German, Turkish and Russian.
Checked on about 100 real files from public GitHub repositories; they are not kept here, since most have no licence for it.

## Looks for a full render
`finishes.js` `LOOKS` and the hidden styles `look_*`: colours, textiles, painted joinery, wallpaper. `arch: 'classic'` gives `lux.js` `niches()` (an arched field, lit niches with shelves) and frames of moulding on the plain walls; `slats` keeps the wooden ribs. The plan itself is not changed. Bathrooms get stone, a lit mirror and a lit shelf. `trace.js` `develop()` has `deep` (local contrast) and `sat`; the air `studio` is the default.

## PDF files whose text is only lines
Many drawings are printed with their letters as strokes, so no size can be read. `reader.js` `paperScale()` then takes the standard sheet scale (1:50, 1:100...) nearest to the one the doors suggest, and calls it certain only when the openings come out round. Dashed door swings are joined (`dashArcs`), pattern dots are dropped (`undot`). Measured on 62 real drawings turned into such a PDF and compared with the same file read as DXF: 48 come out the same.

`even.js` is the last step of a full render: patches wider than the noise filter of a tile can see are smoothed in the light alone, with the colour of the surface divided out and both sides weighted the same, so textures and edges stay sharp. `window.__even = 0` turns it off for a test.

## A look from an inspiration photo
`insight.js` reads colours, materials and light from a photo (OKLab clusters, roles by place and shape: wall, joinery, cloths, accent, floor, rug, drape; wallpaper, ribs, brass). `inspire.js` turns that into a style for the full render, with a window where every colour can be corrected by a touch on the photo. `match()` sets brightness, warmth and contrast of the finished render towards the photo. Furniture and measures stay those of the plan. Saved on the device only (`plan3d-insp`). Weak point: a floor that is hardly seen in the photo.

## A piece taken out of a photograph
`capture.js` is the window: touch a piece, only it is cut out, it is built as a solid body. Everything runs on the device.
- `segment.js` (worker `segwork.js`): YOLOX-s finds furniture, MobileSAM cuts the outline; both Apache 2.0, weights as 8-bit whole numbers in `../seg` (21 MB, once, kept with the Cache API). ONNX Runtime Web (MIT) runs them on one thread.
- `made.js`: item kind `made`, families in `f` (sofa, arm, chair, bed, table, low, pouf, box, clad, turn, plate), sizes in `a`, details in `q`. Every part can change.
- `fit.js` (worker `fitwork.js`): finds camera, proportions and details together by drawing the piece many times and comparing outline and inner lines (CMA-ES). `STARTS` are the variants tried first.
- `skin.js`: the photograph, without its light and shade, laid over the body from the place it was taken; hidden faces are mirrored or plain. Whole faces only.
- `madewood.js`: boards, rails, cushions and fittings for the joinery window. Always marked as preliminary.
- A cabinet goes on to `divide.js` after its corners were checked by hand. Shower, toilet, tub, washbasin and plants come from the library.
Tried on 28 product photos and a few renders: outline covered 88 to 97% for sofas, 89 to 96% for beds, 55 to 85% for chairs and tables with thin legs. One picture never shows the back, so the piece is not a copy; for that a GLB from the maker is needed. The number of panels in `clad` is a guess.

## A cabinet from a photograph
`segment.js` `whole()` widens a touch to the whole piece of joinery. `front.js` reads its straightened front with the same segmenter: compartments, columns, shelves, arches, a bar between two doors, lit niches, a fireplace, fixed panels; missing compartments are looked for by rhythm and symmetry. `findgrid.js` stays as the fallback.
`unit.js` cells carry more now, as text in `ur`: height, kind (`n` niche, `f` fireplace, `p` fixed panel added), `A` arch, `m` middle bar, `i` frame l.r.b.t and `/` shelves, in thousandths of the cell. `j.sk` puts the straightened photograph on every surface that faces the front (`face` in `skin.js`), `j.fn` is the finish. Things on shelves (books, a menorah) are part of the picture on a plane inside the cell, not bodies.
`joinery.js` cuts the arched frame, glass, shelves, light profiles. A fireplace always carries a safety remark.
