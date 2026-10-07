import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `FREEZING_POINT_DEPRESSION`),
      (n = `freezing-point-depression-v1`),
      (r = `\\Delta T_f = iK_fm`),
      (i = {
        solvent: {
          kind: `enum`,
          defaultValue: `water`,
          allowedValues: [`water`, `benzene`, `cyclohexane`],
        },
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
var s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (o(),
      (s = { min: 0, max: 0.5, step: 0.05, defaultValue: 0.25 }),
      (c = { min: 1, max: 3, step: 1, defaultValue: 2 }),
      (l = {
        water: { pureFreezingC: 0, cryoscopicConstant: 1.86 },
        benzene: { pureFreezingC: 5.5, cryoscopicConstant: 5.12 },
        cyclohexane: { pureFreezingC: 6.5, cryoscopicConstant: 20.1 },
      }),
      (u = (e, t, n) => Math.min(n, Math.max(t, e))),
      (d = (e) => e === `water` || e === `benzene` || e === `cyclohexane`),
      (f = (e, t, n) =>
        Array.from({ length: n }, (r, i) => e + ((t - e) * i) / (n - 1))),
      (p = (e) => ({
        solvent: d(e.solvent) ? e.solvent : a.parameters.solvent.defaultValue,
        molality: Number.isFinite(e.molality)
          ? u(e.molality ?? s.defaultValue, s.min, s.max)
          : s.defaultValue,
        particles: Number.isFinite(e.particles)
          ? u(Math.round(e.particles ?? c.defaultValue), c.min, c.max)
          : c.defaultValue,
      })),
      (m = (e) => {
        let t = p(e),
          { pureFreezingC: n, cryoscopicConstant: r } = l[t.solvent],
          i = t.particles * t.molality,
          a = r * i;
        return {
          ...t,
          pureFreezingC: n,
          cryoscopicConstant: r,
          particleMolality: i,
          depressionC: a,
          solutionFreezingC: n - a,
          maxDepressionC: r * c.max * s.max,
        };
      }),
      (h = (e) => {
        let t = 0.05,
          n = 0.19,
          r = e.pureFreezingC - e.maxDepressionC - 3,
          i = e.pureFreezingC + Math.max(5, e.maxDepressionC * 0.7),
          a = Math.max(0.72, e.maxDepressionC * 0.055),
          o = e.solvent === `water` ? -1 : 1,
          s = e.pureFreezingC + o * -0.81 * a,
          c = Math.max(2.6, e.maxDepressionC * 0.36),
          l = (e) => t + 0.14 * Math.exp((e - s) / c),
          u = e.solutionFreezingC + o * -0.81 * a;
        for (let t = 0; t < 8; t += 1)
          u = e.solutionFreezingC + o * (l(u) - 1) * a;
        let d = l(u),
          p = e.depressionC / e.maxDepressionC,
          m = e.pureFreezingC + o * 0.16999999999999993 * a,
          h = e.solutionFreezingC + o * 0.16999999999999993 * a,
          g = f(r, s, 42).map((e) => ({ x: e, y: l(e) })),
          _ = [...g.filter((e) => e.x < u), { x: u, y: d }],
          v = f(s, i, 42).map((e) => {
            let t = (e - s) / (i - s);
            return { x: e, y: n + 0.33 * t + 0.11 * t ** 2 };
          }),
          y = f(u, i, 42).map((e) => {
            let t = (e - u) / (i - u);
            return {
              x: e,
              y: d + (0.31 - 0.09 * p) * t + (0.09 - 0.04 * p) * t ** 2,
            };
          });
        return {
          xMin: r,
          xMax: i,
          pressureMin: t,
          pressureMax: 1.17,
          fixedPressure: 1,
          pureTriple: { x: s, y: n },
          solutionTriple: { x: u, y: d },
          pureTopX: m,
          solutionTopX: h,
          sublimation: g,
          solidBoundary: _,
          pureVapor: v,
          solutionVapor: y,
        };
      }));
  }))();
}
export { g as a, a as c, h as i, c as n, p as o, m as r, o as s, s as t };
//# sourceMappingURL=model-ebe02413f5a3.js.map
