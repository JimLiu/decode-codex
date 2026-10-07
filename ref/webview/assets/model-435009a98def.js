import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `GEOMETRIC_DISTRIBUTION`),
      (n = `geometric-distribution-v1`),
      (r = `P(X=k)=p(1-p)^{k-1}`),
      (i = {
        success_probability: {
          kind: `number`,
          defaultValue: 0.25,
          min: 0.05,
          max: 0.8,
        },
        selected_trial: { kind: `integer`, defaultValue: 4, min: 1, max: 16 },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (o(),
      (s = a.parameters.success_probability),
      (c = a.parameters.selected_trial),
      (l = {
        defaultValue: s.defaultValue,
        min: s.min,
        max: s.max,
        step: 0.01,
      }),
      (u = { defaultValue: c.defaultValue, min: c.min, max: c.max, step: 1 }),
      (d = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(Math.max(e ?? t, n), r) : t),
      (f = (e) => ({
        success_probability: d(
          e.success_probability,
          l.defaultValue,
          l.min,
          l.max,
        ),
        selected_trial: Math.round(
          d(e.selected_trial, u.defaultValue, u.min, u.max),
        ),
      })),
      (p = (e) => {
        let t = f(e),
          n = t.success_probability,
          r = 1 - n,
          i = Array.from({ length: u.max }, (e, t) => {
            let i = t + 1;
            return { trial: i, probability: n * r ** (i - 1) };
          });
        return {
          successProbability: n,
          failureProbability: r,
          selectedTrial: t.selected_trial,
          selectedProbability: n * r ** (t.selected_trial - 1),
          expectedTrials: 1 / n,
          outcomes: i,
        };
      }),
      (m = (e, t = 3) =>
        e
          .toFixed(t)
          .replace(/\.0+$/, ``)
          .replace(/(\.\d*?)0+$/, `$1`)),
      (h = (e) => {
        let t = e * 100;
        return t > 0 && t < 0.001
          ? `<0.001%`
          : `${m(t, t >= 1 ? 1 : t >= 0.1 ? 2 : 3)}%`;
      }),
      (g = (e) => (e > 0 && e < 1e-5 ? `\\lt 0.00001` : `=${m(e, 5)}`)));
  }))();
}
export {
  h as a,
  f as c,
  m as i,
  o as l,
  l as n,
  g as o,
  p as r,
  _ as s,
  u as t,
  a as u,
};
//# sourceMappingURL=model-435009a98def.js.map
