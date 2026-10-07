import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `NORMAL_APPROXIMATION_TO_BINOMIAL`),
      (n = `normal-approximation-to-binomial-v1`),
      (r = {
        trials: { kind: `integer`, defaultValue: 40, min: 10, max: 80 },
        success_probability: {
          kind: `number`,
          defaultValue: 0.5,
          min: 0.02,
          max: 0.98,
        },
        success_count: { kind: `integer`, defaultValue: 20, min: 0, max: 80 },
        event: {
          kind: `enum`,
          defaultValue: `at_most`,
          allowedValues: [`at_most`, `at_least`, `exactly`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = i.parameters.trials),
      (s = i.parameters.success_probability),
      (c = i.parameters.success_count),
      (l = i.parameters.event),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = (e, t, n, r) => (Number.isFinite(e) ? u(e ?? t, n, r) : t)),
      (f = (e) =>
        e === `at_most` || e === `at_least` || e === `exactly` ? e : `at_most`),
      (p = (e) => ({
        trials: Math.round(d(e.trials, o.defaultValue, o.min, o.max)),
        success_probability: d(
          e.success_probability,
          s.defaultValue,
          s.min,
          s.max,
        ),
        success_count: Math.round(
          d(e.success_count, c.defaultValue, c.min, c.max),
        ),
        event: f(e.event ?? l.defaultValue),
      })),
      (m = (e) => {
        let t = e < 0 ? -1 : 1,
          n = Math.abs(e) / Math.SQRT2,
          r = 1 / (1 + 0.3275911 * n);
        return (
          0.5 *
          (1 +
            t *
              (1 -
                ((((1.061405429 * r - 1.453152027) * r + 1.421413741) * r -
                  0.284496736) *
                  r +
                  0.254829592) *
                  r *
                  Math.exp(-n * n)))
        );
      }),
      (h = (e, t, n) =>
        Math.exp(-0.5 * ((e - t) / n) ** 2) / (n * Math.sqrt(2 * Math.PI))),
      (g = (e) => {
        let t = p(e),
          { trials: n, success_probability: r, success_count: i, event: a } = t,
          o = 1 - r,
          s = n * r,
          c = n * o,
          l = Math.sqrt(n * r * o),
          d = [o ** n];
        for (let e = 0; e < n; e += 1) {
          let t = d[e] ?? 0;
          d.push(t * ((n - e) / (e + 1)) * (r / o));
        }
        let f = d.map((e, t) => ({
            count: t,
            probability: e,
            selected:
              a === `at_most` ? t <= i : a === `at_least` ? t >= i : t === i,
          })),
          h = f.reduce((e, t) => e + (t.selected ? t.probability : 0), 0),
          g = a === `at_least` || a === `exactly` ? i - 0.5 : void 0,
          _ = a === `at_most` || a === `exactly` ? i + 0.5 : void 0,
          v = g === void 0 ? -1 / 0 : (g - s) / l,
          y = _ === void 0 ? 1 / 0 : (_ - s) / l,
          b = (Number.isFinite(y) ? m(y) : 1) - (Number.isFinite(v) ? m(v) : 0);
        return {
          ...t,
          bars: f,
          expectedSuccesses: s,
          expectedFailures: c,
          standardDeviation: l,
          exactProbability: u(h, 0, 1),
          approximateProbability: u(b, 0, 1),
          lowerBoundary: g,
          upperBoundary: _,
          meetsRuleOfTen: s >= 10 && c >= 10,
          meetsRuleOfFive: s >= 5 && c >= 5,
        };
      }),
      (_ = (e, t, n, r) => [
        { x: e, y: 0 },
        ...Array.from({ length: 97 }, (i, a) => {
          let o = e + (a / 96) * (t - e);
          return { x: o, y: h(o, n, r) };
        }),
        { x: t, y: 0 },
      ]));
  }))();
}
export {
  g as a,
  h as c,
  i as d,
  o as i,
  p as l,
  c as n,
  _ as o,
  s as r,
  v as s,
  l as t,
  a as u,
};
//# sourceMappingURL=model-dff7e5b52187.js.map
