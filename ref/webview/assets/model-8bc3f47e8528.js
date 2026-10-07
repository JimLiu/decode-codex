import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `EMPIRICAL_RULE`),
      (n = `empirical-rule-v2`),
      (r = {
        mean: { kind: `number`, defaultValue: 100, min: -1e4, max: 1e4 },
        standard_deviation: {
          kind: `number`,
          defaultValue: 15,
          min: 0.1,
          max: 3e3,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.mean),
      (s = i.parameters.standard_deviation),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e, t) =>
        c(
          Number.isFinite(e) ? (e ?? t.defaultValue) : t.defaultValue,
          t.min,
          t.max,
        )),
      (u = (e) => ({
        mean: l(e.mean, o),
        standard_deviation: l(e.standard_deviation, s),
        interval: c(
          Number.isFinite(e.interval) ? Math.round(e.interval ?? 2) : 2,
          1,
          3,
        ),
      })),
      (d = [68, 95, 99.7]),
      (f = (e) => {
        let t = u(e),
          n = d[t.interval - 1] ?? 95,
          r = 100 - n,
          i = r / 2;
        return {
          ...t,
          central: n,
          outside: r,
          tail: i,
          lower: t.mean - t.interval * t.standard_deviation,
          upper: t.mean + t.interval * t.standard_deviation,
          boundaries: [-3, -2, -1, 0, 1, 2, 3].map((e) => ({
            distance: e,
            value: t.mean + e * t.standard_deviation,
          })),
        };
      }));
  }))();
}
export { u as a, p as i, s as n, a as o, f as r, i as s, o as t };
//# sourceMappingURL=model-8bc3f47e8528.js.map
