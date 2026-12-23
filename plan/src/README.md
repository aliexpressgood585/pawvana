# Source of /plan/

- `app.src.js`: the app, formatted. It was recovered from the minified bundle, so short names remain.
- `plus.js`: units, DWG import, client links, scan tracing.

Build: serve `plus.js` as `plus-<hash>.js`, point the import in `app.src.js` at it, then
`esbuild app.src.js --minify --format=esm --charset=utf8 --target=es2022 --outfile=app-<hash>.js`
and update the script name in `index.html`.
