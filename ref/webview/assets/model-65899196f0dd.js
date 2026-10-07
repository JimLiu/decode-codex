import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BAYESIAN_BETA_BINOMIAL_UPDATING`),
      (n = `bayesian-beta-binomial-updating-v1`),
      (r = {
        prior_alpha: { kind: `number`, defaultValue: 5, min: 1.5, max: 6 },
        prior_beta: { kind: `number`, defaultValue: 5, min: 1.5, max: 6 },
        observed_successes: {
          kind: `integer`,
          defaultValue: 6,
          min: 0,
          max: 12,
        },
        observed_failures: {
          kind: `integer`,
          defaultValue: 2,
          min: 0,
          max: 12,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (a(),
      (o = i.parameters),
      (s = { ...o.prior_alpha, step: 0.1 }),
      (c = { ...o.prior_beta, step: 0.1 }),
      (l = { ...o.observed_successes, step: 1 }),
      (u = { ...o.observed_failures, step: 1 }),
      (d = (e, t, n) => Math.min(n, Math.max(t, e))),
      (f = (e, t, n = !1) => {
        let r = Number.isFinite(e) ? (e ?? t.defaultValue) : t.defaultValue;
        return d(n ? Math.round(r) : r, t.min, t.max);
      }),
      (p = (e) => ({
        prior_alpha: f(e.prior_alpha, s),
        prior_beta: f(e.prior_beta, c),
        observed_successes: f(e.observed_successes, l, !0),
        observed_failures: f(e.observed_failures, u, !0),
      })),
      (m = [
        0.9999999999998099, 676.5203681218851, -1259.1392167224028,
        771.3234287776531, -176.6150291621406, 12.507343278686905,
        -0.13857109526572012, 9984369578019572e-21, 1.5056327351493116e-7,
      ]),
      (h = (e) => {
        let t = m[0],
          n = e - 1;
        for (let e = 1; e < m.length; e += 1) t += m[e] / (n + e);
        let r = n + 7.5;
        return (
          0.5 * Math.log(2 * Math.PI) +
          (n + 0.5) * Math.log(r) -
          r +
          Math.log(t)
        );
      }),
      (g = (e) => {
        let t = p(e),
          n = t.prior_alpha + t.observed_successes,
          r = t.prior_beta + t.observed_failures,
          i = t.observed_successes + t.observed_failures;
        return {
          ...t,
          posteriorAlpha: n,
          posteriorBeta: r,
          priorMean: t.prior_alpha / (t.prior_alpha + t.prior_beta),
          posteriorMean: n / (n + r),
          observedRate: i === 0 ? null : t.observed_successes / i,
          trials: i,
        };
      }),
      (_ = (e, t, n = 240) => {
        let r = h(e) + h(t) - h(e + t);
        return Array.from({ length: n + 1 }, (i, a) => {
          let o = a / n;
          return o === 0 || o === 1
            ? { x: o, y: 0 }
            : {
                x: o,
                y: Math.exp(
                  (e - 1) * Math.log(o) + (t - 1) * Math.log1p(-o) - r,
                ),
              };
        });
      }),
      (v = (e) => e.toFixed(2).replace(/\.?0+$/, ``)));
  }))();
}
export {
  g as a,
  _ as c,
  i as d,
  c as i,
  p as l,
  l as n,
  v as o,
  s as r,
  y as s,
  u as t,
  a as u,
};
//# sourceMappingURL=model-65899196f0dd.js.map
