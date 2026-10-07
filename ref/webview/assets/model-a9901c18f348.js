import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `Z_SCORE_P_VALUE`),
      (n = `z-score-p-value-v1`),
      (r = {
        zScore: { kind: `number`, defaultValue: 1.96, min: -3.5, max: 3.5 },
        testType: {
          kind: `enum`,
          defaultValue: `two-sided`,
          allowedValues: [`one-sided`, `two-sided`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = `one-sided`),
      (s = `two-sided`),
      (c = i.parameters.zScore),
      (l = i.parameters.testType),
      (u = 0.01),
      (d = l.defaultValue),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e) => ({
        zScore: Number.isFinite(e.zScore)
          ? f(e.zScore ?? c.defaultValue, c.min, c.max)
          : c.defaultValue,
        testType:
          e.testType === `one-sided` || e.testType === `two-sided`
            ? e.testType
            : d,
      })),
      (m = (e) => {
        let t = Math.abs(e),
          n = 1 / (1 + 0.5 * t),
          r = 0.17087277;
        ((r = -0.82215223 + n * r),
          (r = 1.48851587 + n * r),
          (r = -1.13520398 + n * r),
          (r = 0.27886807 + n * r),
          (r = -0.18628806 + n * r),
          (r = 0.09678418 + n * r),
          (r = 0.37409196 + n * r),
          (r = 1.00002368 + n * r));
        let i = n * Math.exp(-t * t - 1.26551223 + n * r);
        return e >= 0 ? i : 2 - i;
      }),
      (h = (e) => {
        let t = Math.max(0, Math.abs(e));
        return t === 0 ? 0.5 : 0.5 * m(t / Math.SQRT2);
      }),
      (g = (e) => {
        let t = p(e),
          n = Math.abs(t.zScore),
          r = h(n),
          i = t.testType === `two-sided` ? 2 * r : r;
        return { ...t, magnitude: n, pValue: f(i, 0, 1) };
      }),
      (_ = (e) => Math.exp(-0.5 * e * e) / Math.sqrt(2 * Math.PI)),
      (v = (e, t) => [
        { x: e, y: 0 },
        ...Array.from({ length: 49 }, (n, r) => {
          let i = e + (r / 48) * (t - e);
          return { x: i, y: _(i) };
        }),
        { x: t, y: 0 },
      ]));
  }))();
}
export {
  u as a,
  _ as c,
  a as d,
  i as f,
  c as i,
  y as l,
  o as n,
  g as o,
  s as r,
  v as s,
  d as t,
  p as u,
};
//# sourceMappingURL=model-a9901c18f348.js.map
