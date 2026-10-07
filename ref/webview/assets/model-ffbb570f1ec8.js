import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ELECTROLYTIC_CELL`),
      (n = `electrolytic-cell-v2`),
      (r = {
        electrolyte: {
          kind: `enum`,
          defaultValue: `molten sodium chloride`,
          allowedValues: [`molten sodium chloride`, `molten lead(II) bromide`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    (a(),
      (o = i.parameters.electrolyte),
      (s = o.allowedValues),
      (c = [
        `power off`,
        `ion migration`,
        `electrode reactions`,
        `products formed`,
      ]),
      (l = { electrolyte: o.defaultValue, stage: 1 }),
      (u = (e) => Math.max(0, s.indexOf(e))),
      (d = (e) =>
        s[Math.min(Math.max(Math.round(e), 0), s.length - 1)] ??
        o.defaultValue),
      (f = (e) => ({
        electrolyte: s.includes(e.electrolyte ?? ``)
          ? e.electrolyte
          : o.defaultValue,
        stage: Number.isFinite(e.stage)
          ? Math.min(Math.max(Math.round(e.stage ?? 1), 0), c.length - 1)
          : l.stage,
      })),
      (p = (e) =>
        e === `molten sodium chloride`
          ? {
              cation: `Na⁺`,
              anion: `Cl⁻`,
              cationLatex: `\\mathrm{Na^+}`,
              anionLatex: `\\mathrm{Cl^-}`,
              cationCharge: 1,
              anionCharge: -1,
              cationCount: 2,
              anionCount: 2,
              anodeHalfEquation: `2Cl⁻ → Cl₂ + 2e⁻`,
              cathodeHalfEquation: `2Na⁺ + 2e⁻ → 2Na`,
              anodeHalfEquationLatex: `\\mathrm{2Cl^- \\rightarrow Cl_2 + 2e^-}`,
              cathodeHalfEquationLatex: `\\mathrm{2Na^+ + 2e^- \\rightarrow 2Na}`,
              overallEquation: `2NaCl → 2Na + Cl₂`,
              overallEquationLatex: `\\mathrm{2NaCl \\rightarrow 2Na + Cl_2}`,
              anodeProductSymbol: `Cl₂`,
              cathodeProductSymbol: `Na`,
            }
          : {
              cation: `Pb²⁺`,
              anion: `Br⁻`,
              cationLatex: `\\mathrm{Pb^{2+}}`,
              anionLatex: `\\mathrm{Br^-}`,
              cationCharge: 2,
              anionCharge: -1,
              cationCount: 2,
              anionCount: 4,
              anodeHalfEquation: `2Br⁻ → Br₂ + 2e⁻`,
              cathodeHalfEquation: `Pb²⁺ + 2e⁻ → Pb`,
              anodeHalfEquationLatex: `\\mathrm{2Br^- \\rightarrow Br_2 + 2e^-}`,
              cathodeHalfEquationLatex: `\\mathrm{Pb^{2+} + 2e^- \\rightarrow Pb}`,
              overallEquation: `PbBr₂ → Pb + Br₂`,
              overallEquationLatex: `\\mathrm{PbBr_2 \\rightarrow Pb + Br_2}`,
              anodeProductSymbol: `Br₂`,
              cathodeProductSymbol: `Pb`,
            }));
  }))();
}
export {
  p as a,
  a as c,
  u as i,
  i as l,
  c as n,
  m as o,
  d as r,
  f as s,
  l as t,
};
//# sourceMappingURL=model-ffbb570f1ec8.js.map
