import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `FIXED_PERIMETER_RECTANGLE_AREA`),
      (n = `fixed-perimeter-rectangle-area-v1`),
      (r = `A = w \\times h`),
      (i = { width: { kind: `number`, defaultValue: 4, min: 1, max: 11 } }),
      (a = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d;
function f() {
  return (f = e(() => {
    (o(),
      (s = a.parameters.width),
      (c = {
        label: `w`,
        min: s.min,
        max: s.max,
        step: 0.5,
        defaultValue: s.defaultValue,
        thumbnailDefaultValue: 6,
      }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e) => {
        let t = Number.isFinite(e) ? e : c.defaultValue;
        return l(t, c.min, c.max);
      }),
      (d = (e) => {
        let t = u(e),
          n = 12 - t;
        return { width: t, height: n, area: t * n, isMaximum: t === 6 };
      }));
  }))();
}
export { o as a, u as i, d as n, a as o, f as r, c as t };
//# sourceMappingURL=model-b128078a1c67.js.map
