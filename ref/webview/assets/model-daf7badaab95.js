import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SUBTRACTING_INTEGERS`),
      (n = `subtracting-integers-v1`),
      (r = {
        minuend: { kind: `integer`, defaultValue: 7, min: 1, max: 12 },
        subtrahend: { kind: `integer`, defaultValue: 4, min: 1, max: 12 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = { ...i.parameters.minuend, step: 1 }),
      (s = { ...i.parameters.subtrahend, step: 1 }),
      (c = o.min - s.max - 1),
      (l = o.max + 1),
      (u = (e, t, n, r) =>
        Math.min(n, Math.max(t, Math.round(Number.isFinite(e) ? e : r)))),
      (d = (e) => ({
        minuend: u(e.minuend, o.min, o.max, o.defaultValue),
        subtrahend: u(e.subtrahend, s.min, s.max, s.defaultValue),
      })),
      (f = (e) => {
        let t = d(e),
          n = t.minuend - t.subtrahend,
          r = t.subtrahend,
          i = Array.from({ length: r + 1 }, (e, n) => t.minuend - n);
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
export { f as a, d as i, s as n, a as o, p as r, i as s, o as t };
//# sourceMappingURL=model-daf7badaab95.js.map
