import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SIMPLE_DIVISION`),
      (n = `simple-division-v1`),
      (r = {
        dividend: { kind: `integer`, defaultValue: 14, min: 1, max: 30 },
        divisor: { kind: `integer`, defaultValue: 4, min: 1, max: 10 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = { ...i.parameters.dividend, step: 1 }),
      (s = { ...i.parameters.divisor, step: 1 }),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return c(Math.round(n), t.min, t.max);
      }),
      (u = (e) => ({ dividend: l(e.dividend, o), divisor: l(e.divisor, s) })),
      (d = (e) => {
        let { dividend: t, divisor: n } = u(e),
          r = Math.floor(t / n),
          i = t % n;
        return {
          dividend: t,
          divisor: n,
          fullGroups: r,
          groupedCount: r * n,
          remainder: i,
        };
      }));
  }))();
}
export { u as a, f as i, s as n, a as o, d as r, i as s, o as t };
//# sourceMappingURL=model-1b1a0d17905e.js.map
