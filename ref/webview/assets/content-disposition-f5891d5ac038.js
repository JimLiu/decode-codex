import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  if (!e) return null;
  let t = new Map();
  for (let n of e.matchAll(
    /(?:^|;)\s*([^=\s;]+)\s*=\s*(?:"((?:\\.|[^"\\])*)"|([^;]*))/g,
  )) {
    let e = n[1]?.toLowerCase();
    if (e !== `filename` && e !== `filename*`) continue;
    let r = n[2],
      i = r === void 0 ? (n[3]?.trim() ?? ``) : r.replace(/\\"/g, `"`);
    t.has(e) || t.set(e, i);
  }
  let r = t.get(`filename*`)?.match(/^utf-8'[^']*'(.*)$/i)?.[1];
  if (r)
    try {
      let e = decodeURIComponent(r);
      if (n(e)) return e;
    } catch {}
  let i = t.get(`filename`);
  return i && n(i) ? i : null;
}
function n(e) {
  if (
    e.trim().length === 0 ||
    e === `.` ||
    e === `..` ||
    e.includes(`/`) ||
    e.includes(`\\`)
  )
    return !1;
  for (let t of e) {
    let e = t.charCodeAt(0);
    if (e <= 31 || e === 127) return !1;
  }
  return !0;
}
function r() {
  return (r = e(() => {}))();
}
export { r as n, t };
//# sourceMappingURL=content-disposition-f5891d5ac038.js.map
