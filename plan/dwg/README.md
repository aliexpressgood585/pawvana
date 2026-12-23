# DWG reader

`libredwg-web.js` and `libredwg-web.wasm` are unmodified builds of GNU LibreDWG from the npm package
`@mlightcad/libredwg-web` 0.10.0, licensed GPL-3.0. Source: https://github.com/mlightcad/libredwg-web and
https://github.com/LibreDWG/libredwg. License text: https://www.gnu.org/licenses/gpl-3.0.html

They run in their own worker (`worker.js`), which takes a DWG file and returns DXF text.
