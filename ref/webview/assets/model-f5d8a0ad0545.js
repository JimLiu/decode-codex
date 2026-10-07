import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ENZYME_AND_TEMPERATURE`),
      (n = `enzyme-and-temperature-v1`),
      (r = {
        temperatureCelsius: {
          kind: `number`,
          defaultValue: 25,
          min: 0,
          max: 70,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = i.parameters.temperatureCelsius),
      (s = {
        min: o.min,
        max: o.max,
        step: 1,
        defaultValue: o.defaultValue,
        optimum: 40,
      }),
      (c = 0.045),
      (l = 0.45),
      (u = 1.25),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e) => {
        let t = Number.isFinite(e) ? (e ?? s.defaultValue) : s.defaultValue;
        return d(t, s.min, s.max);
      }),
      (p = (e) => Math.exp(c * (e - s.optimum))),
      (m = (e) =>
        e <= s.optimum ? 1 : Math.exp(-0.018 * (e - s.optimum) ** 2)),
      (h = (e) => d(e <= s.optimum ? p(e) : m(e), 0, 1)),
      (g = (e) => {
        let t = (f(e) - s.min) / (s.max - s.min);
        return l + 1.7500000000000002 * t ** u;
      }),
      (_ = (e, t) =>
        e < 18
          ? `cold`
          : e < 37
            ? `warming`
            : e <= 43
              ? `optimal`
              : t < 0.8
                ? `denaturing`
                : `denatured`),
      (v = (e) => {
        let t = f(e.temperatureCelsius),
          n = p(t),
          r = m(t),
          i = 1 - r,
          a = h(t);
        return {
          temperatureCelsius: t,
          relativeActivity: a,
          activityPercent: Math.round(a * 100),
          collisionFactor: n,
          molecularSpeed: g(t),
          activeFraction: r,
          denaturedFraction: i,
          state: _(t, i),
        };
      }));
  }))();
}
export { a, y as i, v as n, i as o, h as r, s as t };
//# sourceMappingURL=model-f5d8a0ad0545.js.map
