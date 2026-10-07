import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BINOMIAL_DISTRIBUTION`),
      (n = `binomial-distribution-v1`),
      (r = {
        trials: { kind: `integer`, defaultValue: 6, min: 1, max: 10 },
        successPercent: { kind: `number`, defaultValue: 50, min: 0, max: 100 },
      }),
      (i = { type: t, version: 6, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.trials),
      (s = i.parameters.successPercent),
      (c = { min: o.min, max: o.max, step: 1, defaultValue: o.defaultValue }),
      (l = { min: s.min, max: s.max, step: 5, defaultValue: s.defaultValue }),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = 1e-12),
      (f = (e, t, n, r) => (Number.isFinite(e) ? u(e ?? t, n, r) : t)),
      (p = (e) => ({
        trials: Math.round(f(e.trials, c.defaultValue, c.min, c.max)),
        successPercent: f(e.successPercent, l.defaultValue, l.min, l.max),
      })),
      (m = (e, t) => {
        let n = Math.min(t, e - t),
          r = 1;
        for (let t = 1; t <= n; t += 1) r = (r * (e - n + t)) / t;
        return r;
      }),
      (h = (e) => {
        let t = p(e),
          n = t.successPercent / 100,
          r = 1 - n,
          i = Array.from({ length: t.trials + 1 }, (e, i) => {
            let a = m(t.trials, i) * n ** i * r ** (t.trials - i);
            return {
              successes: i,
              probability: a,
              probabilityPercent: a * 100,
            };
          }),
          a = i[0];
        if (!a)
          throw Error(
            `Binomial distribution must contain at least one outcome.`,
          );
        let o = i.reduce((e, t) => Math.max(e, t.probability), a.probability),
          [s, ...c] = i.filter((e) => Math.abs(e.probability - o) <= d);
        if (!s)
          throw Error(`Binomial distribution must contain at least one mode.`);
        return {
          ...t,
          successProbability: n,
          outcomes: i,
          mostLikelyOutcomes: [s, ...c],
        };
      }));
  }))();
}
export { p as a, g as i, c as n, a as o, h as r, i as s, l as t };
//# sourceMappingURL=model-4378a4161730.js.map
