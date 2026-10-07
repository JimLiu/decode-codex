import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CONFIDENCE_VS_PREDICTION_BANDS`),
      (n = `confidence-vs-prediction-bands-v1`),
      (r = {
        confidence_level: {
          kind: `enum`,
          defaultValue: `95%`,
          allowedValues: [`90%`, `95%`, `99%`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = [12, 30, 100]),
      (s = i.parameters.confidence_level),
      (c = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 }),
      (l = (e) => typeof e == `string` && s.allowedValues.some((t) => t === e)),
      (u = l(s.defaultValue) ? s.defaultValue : `95%`),
      (d = {
        12: { "90%": 1.812, "95%": 2.228, "99%": 3.169 },
        30: { "90%": 1.701, "95%": 2.048, "99%": 2.763 },
        100: { "90%": 1.66, "95%": 1.984, "99%": 2.626 },
      }),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e) => ({
        confidence_level: l(e.confidence_level) ? e.confidence_level : u,
        selectedX: Number.isFinite(e.selectedX) ? f(e.selectedX, 0, 10) : 5,
        sampleSize: o.includes(e.sampleSize) ? e.sampleSize : 30,
      })),
      (m = (e) => {
        let { confidence_level: t, sampleSize: n, selectedX: r } = p(e),
          i = Array.from({ length: n }, (e, t) => (10 * t) / (n - 1)),
          a = i.reduce((e, t) => e + (t - 5) ** 2, 0),
          o = i.map(
            (e, t) =>
              Math.sin((t + 1) * 2.3999632297) +
              0.42 * Math.cos((t + 1) * 1.713),
          ),
          s = o.reduce((e, t) => e + t, 0) / n,
          c = o.reduce((e, t, n) => e + (i[n] - 5) * (t - s), 0) / a,
          l = o.map((e, t) => e - s - c * (i[t] - 5)),
          u = Math.sqrt(l.reduce((e, t) => e + t ** 2, 0) / (n - 2)),
          f = 0.78,
          m = f / u,
          h = (e) => 3 + 0.4 * e,
          g = i.map((e, t) => ({ x: e, y: h(e) + l[t] * m })),
          _ = d[n][t],
          v = (e) => {
            let t = 1 / n + (e - 5) ** 2 / a;
            return {
              confidence: _ * f * Math.sqrt(t),
              prediction: _ * f * Math.sqrt(1 + t),
            };
          },
          y = Array.from({ length: 81 }, (e, t) => t / 8),
          b = y.map((e) => ({ x: e, y: h(e) + v(e).confidence })),
          x = y.map((e) => ({ x: e, y: h(e) - v(e).confidence })),
          S = y.map((e) => ({ x: e, y: h(e) + v(e).prediction })),
          C = y.map((e) => ({ x: e, y: h(e) - v(e).prediction })),
          w = v(r),
          T = h(r);
        return {
          confidenceLevel: t,
          sampleSize: n,
          selectedX: r,
          observed: g,
          fitted: [
            { x: 0, y: h(0) },
            { x: 10, y: h(10) },
          ],
          confidenceUpper: b,
          confidenceLower: x,
          predictionUpper: S,
          predictionLower: C,
          fittedAtX: T,
          confidenceHalfWidth: w.confidence,
          predictionHalfWidth: w.prediction,
          newResponse: { x: r, y: T + 0.72 * f },
          residualScale: f,
        };
      }));
  }))();
}
export { p as a, h as i, c as n, a as o, m as r, i as s, u as t };
//# sourceMappingURL=model-ceec6b52318c.js.map
