import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { UHn as t, sRn as n, zRn as r } from "./app-initial-69cd8dbddec5.js";
function i(e, t) {
  t instanceof r && c.set(e, t);
}
function a(e, t, n) {
  let r = s(e),
    i = r?.getLinePosition(t, n);
  if (r?.top != null && i != null)
    return { height: i.height, top: r.top + i.top };
}
function o(e, t) {
  s(e)?.setSelectedLines(t, { notify: !0 });
}
function s(e) {
  let n = e.querySelector(t);
  return n == null ? void 0 : c.get(n);
}
var c;
function l() {
  return (l = e(() => {
    (n(), (c = new WeakMap()));
  }))();
}
export { o as i, l as n, i as r, a as t };
//# sourceMappingURL=virtualized-file-diff-line-position-ea3c74ff65e3.js.map
