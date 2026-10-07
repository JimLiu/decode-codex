import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CHI_SQUARE_DISTRIBUTION`),
      (n = `chi-square-distribution-v1`),
      (r = {
        degrees_of_freedom: {
          kind: `integer`,
          defaultValue: 5,
          min: 1,
          max: 20,
        },
        observed_value: { kind: `number`, defaultValue: 11.1, min: 0, max: 30 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b;
function x() {
  return (x = e(() => {
    (a(),
      (o = [1, 2, 3, 5, 10, 20]),
      (s = i.parameters.degrees_of_freedom),
      (c = i.parameters.observed_value),
      (l = 0.1),
      (u = 0.55),
      (d = 0.01),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e) => ({
        degrees_of_freedom: Number.isFinite(e.degrees_of_freedom)
          ? Math.round(f(e.degrees_of_freedom ?? s.defaultValue, s.min, s.max))
          : s.defaultValue,
        observed_value: Number.isFinite(e.observed_value)
          ? f(e.observed_value ?? c.defaultValue, c.min, c.max)
          : c.defaultValue,
      })),
      (m = (e) => {
        let t = e % 2 == 0 ? 1 : Math.sqrt(Math.PI),
          n = e % 2 == 0 ? 1 : 0.5,
          r = e / 2;
        for (let e = n; e < r; e += 1) t *= e;
        return t;
      }),
      (h = (e, t) => {
        if (e < 0) return 0;
        if (e === 0) return t === 1 ? 1 / 0 : t === 2 ? 0.5 : 0;
        let n = t / 2;
        return (e ** (n - 1) * Math.exp(-e / 2)) / (2 ** n * m(t));
      }),
      (g = (e) => {
        let t = Math.abs(e),
          n = 1 / (1 + 0.5 * t),
          r = 0.17087277;
        return (
          (r = -0.82215223 + n * r),
          (r = 1.48851587 + n * r),
          (r = -1.13520398 + n * r),
          (r = 0.27886807 + n * r),
          (r = -0.18628806 + n * r),
          (r = 0.09678418 + n * r),
          (r = 0.37409196 + n * r),
          (r = 1.00002368 + n * r),
          n * Math.exp(-t * t - 1.26551223 + n * r)
        );
      }),
      (_ = (e, t) => {
        if (e <= 0) return 1;
        let n = e / 2,
          r = t % 2 == 0 ? 1 : 0.5,
          i = t % 2 == 0 ? Math.exp(-n) : g(Math.sqrt(n));
        for (; r < t / 2; )
          ((i += (Math.exp(-n) * n ** +r) / m(2 * (r + 1))), (r += 1));
        return f(i, 0, 1);
      }),
      (v = (e) =>
        Array.from({ length: 241 }, (t, n) => {
          let r = (n / 240) * 40,
            i = h(r, e);
          return { x: r, y: Math.min(i, u) };
        })),
      (y = (e, t) => [
        { x: e, y: 0 },
        ...Array.from({ length: 121 }, (n, r) => {
          let i = e + (r / 120) * (40 - e);
          return { x: i, y: Math.min(h(i, t), u) };
        }),
        { x: 40, y: 0 },
      ]),
      (b = (e) => {
        let t = p(e),
          n = _(t.observed_value, t.degrees_of_freedom),
          r = h(t.observed_value, t.degrees_of_freedom),
          i = _(40, t.degrees_of_freedom);
        return {
          ...t,
          upperTailProbability: n,
          densityAtObserved: r,
          plotContinuation:
            r > 0.55
              ? `above-density-scale`
              : i > n * d
                ? `beyond-horizontal-axis`
                : null,
        };
      }));
  }))();
}
export {
  u as a,
  y as c,
  a as d,
  i as f,
  l as i,
  x as l,
  o as n,
  b as o,
  c as r,
  v as s,
  s as t,
  p as u,
};
//# sourceMappingURL=model-a66b5ddc2f62.js.map
