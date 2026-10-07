import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `COMMON_NORMAL_INTERVALS`),
      (n = `common-normal-intervals-v1`),
      (r = { z: { kind: `number`, defaultValue: 1, min: 0, max: 4 } }),
      (i = { type: t, version: 5, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.z),
      (s = { baseMin: o.min, baseMax: o.max, step: 0.1 }),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e) =>
        c(
          Number.isFinite(e) ? (e ?? o.defaultValue) : o.defaultValue,
          o.min,
          o.max,
        )),
      (u = (e) => {
        if (e === 0) return 0;
        let t = e < 0 ? -1 : 1,
          n = Math.abs(e),
          r = 1 / (1 + 0.3275911 * n);
        return (
          t *
          (1 -
            ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r -
              0.284496736) *
              r +
              0.254829592) *
              r *
              Math.exp(-n * n))
        );
      }),
      (d = (e) => 0.5 * (1 + u(e / Math.sqrt(2)))),
      (f = (e) => {
        let t = l(e);
        return c(2 * d(t) - 1, 0, 1);
      }),
      (p = (e) => {
        let t = c(e, 0, 1) * 100;
        return t === 0 ? 0 : t >= 99.95 && t < 100 ? 2 : 1;
      }));
  }))();
}
export { m as a, p as i, s as n, a as o, f as r, i as s, o as t };
//# sourceMappingURL=model-69143636c0d5.js.map
