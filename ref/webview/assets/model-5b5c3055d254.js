import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ADDING_NEGATIVE_INTEGER`),
      (n = `adding-negative-integer-v1`),
      (r = {
        positiveInteger: { kind: `integer`, defaultValue: 7, min: 1, max: 12 },
        negativeInteger: {
          kind: `integer`,
          defaultValue: -4,
          min: -12,
          max: -1,
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = { ...i.parameters.positiveInteger, step: 1 }),
      (s = { ...i.parameters.negativeInteger, step: 1 }),
      (c = o.min + s.min - 1),
      (l = o.max + 1),
      (u = (e, t, n, r) =>
        Math.min(n, Math.max(t, Math.round(Number.isFinite(e) ? e : r)))),
      (d = (e) => ({
        positiveInteger: u(e.positiveInteger, o.min, o.max, o.defaultValue),
        negativeInteger: u(e.negativeInteger, s.min, s.max, s.defaultValue),
      })),
      (f = (e) => {
        let t = d(e),
          n = t.positiveInteger + t.negativeInteger,
          r = Math.abs(t.negativeInteger),
          i = Array.from({ length: r + 1 }, (e, n) => t.positiveInteger - n);
        return {
          ...t,
          result: n,
          stepCount: r,
          positions: i,
          domainMin: c,
          domainMax: l,
        };
      }));
  }))();
}
export { f as a, d as i, o as n, a as o, p as r, i as s, s as t };
//# sourceMappingURL=model-5b5c3055d254.js.map
