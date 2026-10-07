import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { vYt as t, xXt as n } from "./app-shared-122c56612a72.js";
function r(e) {
  let t = i(e);
  return t == null ? null : (n[t.toLowerCase()] ?? null);
}
function i(e) {
  let t = e.trim();
  if (t.length === 0) return null;
  let n = t.match(/^(['"])(.*?)\1/),
    r = n?.[2];
  if (r) {
    if (n[0].length === t.length) t = r.trim();
    else return a(r);
  }
  let i = t.match(/^\S+/)?.[0];
  return i == null ? null : a(i);
}
function a(e) {
  return e.split(/[/\\]/).at(-1) ?? e;
}
function o() {
  return (o = e(() => {
    t();
  }))();
}
export { o as n, r as t };
//# sourceMappingURL=shell-label-2bae677fee96.js.map
