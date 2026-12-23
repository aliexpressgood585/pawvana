// Converts DWG to DXF with GNU LibreDWG (GPL-3.0-or-later). See README.md in this folder.
import * as M from "./libredwg-web.js";
onmessage = async (e) => {
  try {
    const m = await (M.createModule || M.default)({ locateFile: (f) => new URL("./" + f, import.meta.url).href });
    m.FS.writeFile("in.dwg", new Uint8Array(e.data));
    const err = m.dwg_write_dxf("in.dwg", "out.dxf");
    if (!m.FS.analyzePath("out.dxf", false).exists) throw new Error("dwg " + err);
    const u = m.FS.readFile("out.dxf");
    postMessage({ dxf: u.buffer, err }, [u.buffer]);
  } catch (x) { postMessage({ error: String(x && x.message || x) }); }
};
