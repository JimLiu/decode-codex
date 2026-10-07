import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `NERNST_EQUATION`),
      (n = `nernst-equation-v1`),
      (r = `E_{\\mathrm{cell}}=E^\\circ_{\\mathrm{cell}}-\\frac{0.0592\\,\\mathrm{V}}{n}\\log_{10}Q`),
      (i = {
        standard_cell_potential_v: {
          kind: `number`,
          defaultValue: 1.1,
          min: 0.1,
          max: 1.3,
        },
        transferred_electrons: {
          kind: `integer`,
          defaultValue: 2,
          min: 1,
          max: 4,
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
      (s = { ...a.parameters.standard_cell_potential_v, step: 0.01 }),
      (c = { ...a.parameters.transferred_electrons, step: 1 }),
      (l = { defaultValue: 0, min: -6, max: 88, step: 0.1 }),
      (u = 0.0592),
      (d = { xMin: l.min, xMax: l.max, yMin: -5.3, yMax: 1.8 }),
      (f = (e, t, n) => Math.min(n, Math.max(t, e))),
      (p = (e, t) => (Number.isFinite(e) ? e : t)),
      (m = (e) => ({
        standard_cell_potential_v: f(
          p(e.standard_cell_potential_v, s.defaultValue),
          s.min,
          s.max,
        ),
        transferred_electrons: f(
          Math.round(p(e.transferred_electrons, c.defaultValue)),
          c.min,
          c.max,
        ),
        log10_q: f(p(e.log10_q, l.defaultValue), l.min, l.max),
      })),
      (h = (e) => {
        let t = m(e),
          n = u / t.transferred_electrons,
          r = t.standard_cell_potential_v - n * t.log10_q,
          i = t.standard_cell_potential_v / n,
          a =
            t.log10_q < 0
              ? `reactant-rich`
              : t.log10_q > 0
                ? `product-rich`
                : `standard`,
          o = Math.abs(t.log10_q - i) <= 0.051,
          s = !o && r < 0;
        return {
          ...t,
          voltsPerDecade: n,
          cellPotentialV: o ? 0 : r,
          log10K: i,
          region: a,
          atEquilibrium: o,
          beyondEquilibrium: s,
        };
      }));
  }))();
}
export { h as a, a as c, c as i, d as n, g as o, s as r, o as s, l as t };
//# sourceMappingURL=model-37f1f0ea4383.js.map
