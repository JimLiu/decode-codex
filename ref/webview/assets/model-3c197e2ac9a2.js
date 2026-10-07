import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    ((t = (e, t, n) => Math.min(n, Math.max(t, e))),
      (n = (e) => ({
        co2Ppm: Number.isFinite(e.co2Ppm) ? t(e.co2Ppm ?? 420, 280, 840) : 420,
      })),
      (r = 0.0284),
      (i = 10 ** -5.85),
      (a = 10 ** -8.96),
      (o = 416e-6),
      (s = 10 ** -8.6),
      (c = 10 ** -13.22),
      (l = 0.0023),
      (u = (e) => {
        let t = r * e * 1e-6,
          n = 6,
          u = 9;
        for (let e = 0; e < 56; e += 1) {
          let e = (n + u) / 2,
            r = 10 ** -e,
            d = (i * t) / r,
            f = (a * d) / r,
            p = (o * s) / (s + r),
            m = c / r;
          d + 2 * f + p + m - r > l ? (u = e) : (n = e);
        }
        let d = (n + u) / 2,
          f = 10 ** -d,
          p = (i * t) / f;
        return {
          dissolved: t,
          ph: d,
          hydrogen: f,
          bicarbonate: p,
          carbonate: (a * p) / f,
        };
      }),
      (d = u(280)),
      (f = (e) => {
        let t = n(e),
          r = u(t.co2Ppm);
        return {
          ...t,
          fraction: (t.co2Ppm - 280) / 560,
          ph: r.ph,
          dissolvedFactor: r.dissolved / d.dissolved,
          hydrogenFactor: r.hydrogen / d.hydrogen,
          bicarbonateFactor: r.bicarbonate / d.bicarbonate,
          carbonateFactor: r.carbonate / d.carbonate,
        };
      }));
  }))();
}
export { p as n, f as t };
//# sourceMappingURL=model-3c197e2ac9a2.js.map
