import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `BOND_POLARITY`),
      (n = `bond-polarity-v2`),
      (r = `\\Delta \\chi = |\\chi_2 - \\chi_1|`),
      (i = {
        atom1: {
          kind: `enum`,
          defaultValue: `H`,
          allowedValues: [`H`, `C`, `O`, `F`, `Cl`],
        },
        atom2: {
          kind: `enum`,
          defaultValue: `Cl`,
          allowedValues: [`H`, `C`, `O`, `F`, `Cl`],
        },
      }),
      (a = {
        type: t,
        version: 2,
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
      (s = {
        H: { electronegativity: 2.2 },
        C: { electronegativity: 2.55 },
        O: { electronegativity: 3.44 },
        F: { electronegativity: 3.98 },
        Cl: { electronegativity: 3.16 },
      }),
      (c = {
        atom1: new Set(a.parameters.atom1.allowedValues),
        atom2: new Set(a.parameters.atom2.allowedValues),
      }),
      (l = (e, t) =>
        typeof t == `string` &&
        c[e].has(t) &&
        Object.prototype.hasOwnProperty.call(s, t)),
      (u = a.parameters.atom1.allowedValues),
      (d = {
        atom1: a.parameters.atom1.defaultValue,
        atom2: a.parameters.atom2.defaultValue,
      }),
      (f = u.map((e) => s[e].electronegativity)),
      (p = Math.max(...f) - Math.min(...f)),
      (m = (e) => ({
        atom1: l(`atom1`, e.atom1) ? e.atom1 : d.atom1,
        atom2: l(`atom2`, e.atom2) ? e.atom2 : d.atom2,
      })),
      (h = (e) => {
        let t = m(e),
          n = s[t.atom1],
          r = s[t.atom2],
          i = r.electronegativity - n.electronegativity,
          a = Math.abs(i),
          o = Math.abs(i) < 0.001 ? `equal` : i > 0 ? `right` : `left`;
        return {
          values: t,
          left: { symbol: t.atom1, ...n },
          right: { symbol: t.atom2, ...r },
          difference: a,
          direction: o,
          strength: Math.min(Number((a / p).toFixed(6)), 1),
        };
      }));
  }))();
}
export { g as a, a as c, h as i, u as n, m as o, d as r, o as s, s as t };
//# sourceMappingURL=model-940064895671.js.map
