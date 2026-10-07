import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `STOICHIOMETRIC_MOLE_RATIOS`),
      (n = `stoichiometric-mole-ratios-v1`),
      (r = `2\\mathrm{H_2} + \\mathrm{O_2} \\rightarrow 2\\mathrm{H_2O}`),
      (i = {
        reactionExtentMoles: {
          kind: `number`,
          defaultValue: 1,
          min: 0.5,
          max: 5,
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
var s, c, l, u, d, f, p, m, h, g, _, v;
function y() {
  return (y = e(() => {
    (o(),
      (s = [`h2`, `o2`, `h2o`]),
      (c = {
        h2: { coefficient: 2, formula: `H₂` },
        o2: { coefficient: 1, formula: `O₂` },
        h2o: { coefficient: 2, formula: `H₂O` },
      }),
      (l = a.parameters.reactionExtentMoles),
      (u = `h2`),
      (d = { min: l.min, max: l.max, step: 0.5 }),
      (f = (e, t, n) => Math.min(Math.max(e, t), n)),
      (p = (e) => typeof e == `string` && s.includes(e)),
      (m = (e) => {
        let t = Number(e.reactionExtentMoles);
        return {
          reactionExtentMoles: Number.isFinite(t)
            ? f(t, l.min, l.max)
            : l.defaultValue,
          selectedSpecies: p(e.selectedSpecies) ? e.selectedSpecies : u,
        };
      }),
      (h = (e, t) => c[e].coefficient * t),
      (g = (e) => Object.fromEntries(s.map((t) => [t, h(t, e)]))),
      (_ = (e) => {
        let t = c[e].coefficient;
        return { min: d.min * t, max: d.max * t, step: d.step * t };
      }),
      (v = (e, t) => t / c[e].coefficient));
  }))();
}
export {
  v as a,
  o as c,
  g as i,
  a as l,
  s as n,
  y as o,
  _ as r,
  m as s,
  c as t,
};
//# sourceMappingURL=model-4a23866f1ccf.js.map
