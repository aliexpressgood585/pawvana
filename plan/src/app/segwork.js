import * as ort from 'onnxruntime-web/wasm';
import { open } from './segment.js'; import { readFront } from './front.js';
let A = null; const want = {}; const get = n => new Promise(r => { want[n] = r; postMessage({ need: n }); });
let line = Promise.resolve(); // one request after the other
const run = async m => { try { if (m.do === 'open') { ort.env.wasm.numThreads = 1; ort.env.wasm.proxy = false; ort.env.wasm.wasmBinary = await get('run'); A = await open(ort, get); postMessage({ id: m.id, ok: true }); } else { const r = m.do === 'find' ? await A.find(m.D, m.w, m.h) : m.do === 'look' ? await A.look(m.D, m.w, m.h) : m.do === 'whole' ? await A.whole(m.m, v => postMessage({ on: v })) : m.do === 'front' ? (await A.look(m.D, m.w, m.h), postMessage({ on: .2 }), await readFront(A.ask, { D: m.D, w: m.w, h: m.h }, m.size, v => postMessage({ on: .2 + v * .8 }))) : await A.cut(m.ask); postMessage({ id: m.id, r }); } } catch (x) { postMessage({ id: m.id, err: String(x?.message || x) }); } };
onmessage = e => { const m = e.data; if (m.file) want[m.file]?.(m.data); else line = line.then(() => run(m)); };
