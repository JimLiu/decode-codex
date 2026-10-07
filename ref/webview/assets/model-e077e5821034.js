import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `HYPERGEOMETRIC_DISTRIBUTION`),
      (n = `hypergeometric-distribution-v1`),
      (r = `P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}`),
      (i = {
        population_size: {
          kind: `integer`,
          defaultValue: 12,
          min: 12,
          max: 24,
        },
        population_successes: {
          kind: `integer`,
          defaultValue: 5,
          min: 0,
          max: 12,
        },
        sample_size: { kind: `integer`, defaultValue: 7, min: 1, max: 12 },
      }),
      (a = {
        type: t,
        version: 5,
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
      (s = a.parameters),
      (c = { ...s.population_size, step: 1 }),
      (l = { ...s.population_successes, step: 1 }),
      (u = { ...s.sample_size, step: 1 }),
      (d = { defaultValue: 3, min: 0, max: c.max, step: 1 }),
      (f = 1e-12),
      (p = (e, t) =>
        Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, Math.round(e ?? t.defaultValue)))
          : t.defaultValue),
      (m = (e) => {
        let t = p(e.population_size, c);
        return {
          population_size: t,
          population_successes: p(e.population_successes, { ...l, max: t }),
          sample_size: p(e.sample_size, { ...u, max: t }),
          selected_successes: p(e.selected_successes, d),
        };
      }),
      (h = (e, t) => {
        if (t < 0 || t > e) return 0;
        let n = Math.min(t, e - t),
          r = 1;
        for (let t = 1; t <= n; t += 1) r = (r * (e - n + t)) / t;
        return r;
      }),
      (g = (e) => {
        let t = m(e),
          n = t.population_size - t.population_successes,
          r = Math.max(0, t.sample_size - n),
          i = Math.min(t.sample_size, t.population_successes),
          a = h(t.population_size, t.sample_size),
          o = Array.from({ length: i - r + 1 }, (e, i) => {
            let o = r + i,
              s = (h(t.population_successes, o) * h(n, t.sample_size - o)) / a;
            return {
              successes: o,
              probability: s,
              probabilityPercent: s * 100,
            };
          }),
          s = o[0];
        if (!s)
          throw Error(
            `Hypergeometric distribution must have a feasible outcome.`,
          );
        let c = o.reduce((e, t) => Math.max(e, t.probability), s.probability),
          l = o.filter((e) => Math.abs(e.probability - c) <= f),
          u = Math.min(i, Math.max(r, t.selected_successes)),
          d = o[u - r];
        if (!d)
          throw Error(`Selected hypergeometric outcome must be feasible.`);
        return {
          ...t,
          selected_successes: u,
          populationFailures: n,
          minimumSuccesses: r,
          maximumSuccesses: i,
          totalSamples: a,
          expectedSuccesses:
            (t.sample_size * t.population_successes) / t.population_size,
          outcomes: o,
          modes: l,
          selectedOutcome: d,
        };
      }));
  }))();
}
export { g as a, a as c, d as i, l as n, _ as o, u as r, o as s, c as t };
//# sourceMappingURL=model-e077e5821034.js.map
