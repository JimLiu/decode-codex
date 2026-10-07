import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ARITHMETIC_VS_GEOMETRIC`),
      (n = `arithmetic-vs-geometric-v1`),
      (r = `\\begin{aligned} a_n &= a_1 + (n - 1)d \\\\ g_n &= a_1 r^{n - 1} \\end{aligned}`),
      (i = {
        commonDifference: {
          kind: `number`,
          defaultValue: 2,
          min: -20,
          max: 20,
        },
        commonRatio: { kind: `number`, defaultValue: 2, min: -3, max: 3 },
      }),
      (a = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (o(),
      (s = { defaultValue: 2, min: -20, max: 20 }),
      (c = { baseMin: -10, baseMax: 10, step: 0.5 }),
      (l = { baseMin: -5, baseMax: 8, step: 0.5 }),
      (u = { baseMin: -2, baseMax: 3, step: 0.25 }),
      (d = (e, t, n) => Math.min(n, Math.max(t, e))),
      (f = (e) => Number(e.toFixed(Math.abs(e) >= 1e6 ? 0 : 6))),
      (p = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return d(n, t.min, t.max);
      }),
      (m = (e) => ({
        initialTerm: p(e.initialTerm, s),
        commonDifference: p(e.commonDifference, a.parameters.commonDifference),
        commonRatio: p(e.commonRatio, a.parameters.commonRatio),
      })),
      (h = (e) => {
        let t = e.filter(Number.isFinite),
          n = Math.min(0, ...t),
          r = Math.max(0, ...t);
        if (n === r) return { yMin: -1, yMax: 1 };
        let i = r - n,
          a = Math.max(i * 0.12, 2 ** -52),
          o = n < 0 ? n - a : 0,
          s = r > 0 ? r + a : 0,
          c = (s - o) / 4,
          l = 10 ** Math.floor(Math.log10(Math.max(c, 1e-9))),
          u = c / l,
          d = (u <= 1.5 ? 1 : u <= 3 ? 2 : u <= 7 ? 5 : 10) * l;
        return { yMin: Math.floor(o / d) * d, yMax: Math.ceil(s / d) * d };
      }),
      (g = (e) => {
        let t = m(e),
          n = Array.from({ length: 8 }, (e, n) => ({
            termNumber: n + 1,
            value: f(t.initialTerm + n * t.commonDifference),
          })),
          r = Array.from({ length: 8 }, (e, n) => ({
            termNumber: n + 1,
            value: f(t.initialTerm * t.commonRatio ** n),
          })),
          { yMin: i, yMax: a } = h([
            ...n.map((e) => e.value),
            ...r.map((e) => e.value),
          ]);
        return {
          ...t,
          arithmeticTerms: n,
          geometricTerms: r,
          arithmeticFinal: n[7]?.value ?? 0,
          geometricFinal: r[7]?.value ?? 0,
          yMin: i,
          yMax: a,
        };
      }),
      (_ = (e) => {
        let t = Math.abs(e);
        return t >= 1e5 || (t > 0 && t < 0.01)
          ? e
              .toExponential(2)
              .replace(/\.?0+e/, `e`)
              .replace(`e+`, `e`)
          : e.toFixed(2).replace(/\.?0+$/, ``);
      }));
  }))();
}
export {
  g as a,
  o as c,
  c as i,
  a as l,
  u as n,
  _ as o,
  s as r,
  v as s,
  l as t,
};
//# sourceMappingURL=model-5dd2c88fcae7.js.map
