import { fit } from './fit.js';
onmessage = async e => { const { id, o, opt } = e.data; try { const r = await fit(o, opt); delete r.W; delete r.mesh; postMessage({ id, r }); } catch (x) { postMessage({ id, err: String(x?.message || x) }); } };
