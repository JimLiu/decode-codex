import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { fXt as t, vYt as n } from "./app-shared-122c56612a72.js";
function r(e) {
  return e.size > 0 && i(e);
}
function i(e) {
  return t(e) || a(e);
}
function a(e) {
  let t = e.type.toLowerCase();
  return (
    t === `image/avif` ||
    (!t.startsWith(`image/`) && e.name.toLowerCase().endsWith(`.avif`))
  );
}
function o() {
  return (o = e(() => {
    n();
  }))();
}
export { r as i, a as n, i as r, o as t };
//# sourceMappingURL=file-cbcfb28a111d.js.map
