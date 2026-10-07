import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t() {
  return null;
}
function n(e) {
  let n = t();
  if (n == null) return e;
  let r = new URL(e, window.location.href);
  return (r.origin !== window.location.origin &&
    r.origin !== `https://chatgpt-staging.com`) ||
    !/^\/backend-api\/(wham|codex)(\/|$)/.test(r.pathname)
    ? e
    : `${n}${r.pathname.replace(/^\/backend-api\/(wham|codex)/, ``)}${r.search}${r.hash}`;
}
function r() {
  return (r = e(() => {}))();
}
function i(e) {
  return `${s}${e}`;
}
function a(e) {
  if (!e.startsWith(s)) return null;
  let t = e.slice(19);
  return c.test(t) ? t : null;
}
function o({ assetId: e, shareId: t }) {
  return n(
    `/backend-api/wham/shared_threads/${encodeURIComponent(t)}/assets/${encodeURIComponent(e)}`,
  );
}
var s, c;
function l() {
  return (l = e(() => {
    ((s = `codex:shared-asset/`), (c = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,127}$/));
  }))();
}
export { t as a, l as i, i as n, n as o, o as r, r as s, a as t };
//# sourceMappingURL=shared-snapshot-asset-reference-33214426cc96.js.map
