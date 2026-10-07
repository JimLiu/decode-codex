import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { a as t, i as n, t as r } from "./font-face-utils-fe93ca9bfec0.js";
function i() {
  return (i = e(() => {}))();
}
function a() {
  return (a = e(() => {}))();
}
function o() {
  return (
    l ||
    ((l = Promise.resolve()
      .then(async () => {
        typeof document > `u` ||
          !document.fonts?.load ||
          (await Promise.all(
            c.map((e) => document.fonts.load(`${e} 16px Carlito`)),
          ),
          await t(r()));
      })
      .catch(() => {})
      .then(() => {
        u = !0;
      })),
    l)
  );
}
function s() {
  return u;
}
var c, l, u;
function d() {
  return (d = e(() => {
    (n(), (c = [`400`, `700`]), (l = null), (u = !1));
  }))();
}
export { i as a, a as i, o as n, d as r, s as t };
//# sourceMappingURL=ensure-fonts-loaded-7e4460e9b2ad.js.map
