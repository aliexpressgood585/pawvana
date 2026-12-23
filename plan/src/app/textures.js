// Loads computed surfaces. A texture starts as one flat colour and is filled when the worker is done.
import * as THREE from 'three';
const mobile = matchMedia('(pointer:coarse)').matches; let pool = null, seq = 0, src = null; const wait = new Map(), cache = new Map(), queue = [];
async function start() { src ||= (async () => URL.createObjectURL(new Blob([await (await fetch(new URL('./texgen.js', import.meta.url))).text()], { type: 'text/javascript' })))(); const u = await src; if (pool) return; pool = Array.from({ length: Math.max(1, Math.min(mobile ? 2 : 4, (navigator.hardwareConcurrency || 2) - 1)) }, () => { const w = new Worker(u); w.busy = 0; w.onmessage = e => { w.busy = 0; const f = wait.get(e.data.id); wait.delete(e.data.id); f?.(e.data); next(); }; return w; }); }
function next() { for (const w of pool || []) { if (w.busy || !queue.length) continue; w.busy = 1; w.postMessage(queue.shift()); } }
export async function compute(spec, size) { await start(); const id = ++seq; return new Promise(r => { wait.set(id, r); queue.push({ id, spec, big: mobile ? 768 : 1024, size }); next(); }); }
const flat = (c, srgb) => { const t = new THREE.DataTexture(new Uint8Array(c), 1, 1); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.needsUpdate = true; return t; };
const fill = (t, d, o) => { t.dispose(); t.image = { data: d, width: o.N, height: o.N }; t.repeat.set(1 / o.mx, 1 / o.my); t.rotation = o.rot; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 8; t.needsUpdate = true; };
export let onload = { f: () => { } }; let left = 0;
export function surface(spec, hex = '#bbbbbb') { const k = JSON.stringify(spec); if (cache.has(k)) return cache.get(k); const c = new THREE.Color(hex), q = c.getHex(); const s = { map: flat([q >> 16, q >> 8 & 255, q & 255, 255], true), bump: flat([128, 128, 0, 255]), ready: false }; cache.set(k, s); left++; s.done = compute(spec).then(o => { fill(s.map, o.a, o); fill(s.bump, o.b, o); s.ready = true; left--; onload.f(left); }); return s; }
export const pending = () => left;
export function photo(img, mx, my) { const t = new THREE.CanvasTexture(img); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / mx, 1 / my); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; return { map: t, bump: null }; }
