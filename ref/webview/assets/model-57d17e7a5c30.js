import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `SOLUBILITY_EQUILIBRIUM`),
      (n = `solubility-equilibrium-v1`),
      (r = {
        dissolution_stoichiometry: {
          kind: `enum`,
          defaultValue: `MX`,
          allowedValues: [`MX`, `MX2`, `M2X3`],
        },
        ksp: { kind: `number`, defaultValue: 85e-18, min: 1e-18, max: 1e-16 },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = { min: 0, max: 2.2, step: 0.05, defaultValue: 0.35 }),
      (s = i.parameters.ksp),
      (c = i.parameters.dissolution_stoichiometry),
      (l = (e, t, n) => Math.min(n, Math.max(t, e))),
      (u = (e, t, n, r) => (Number.isFinite(e) ? l(e ?? t, n, r) : t)),
      (d = (e) => c.allowedValues.some((t) => t === e)),
      (f = (e) => ({
        dissolution_stoichiometry: d(e.dissolution_stoichiometry)
          ? e.dissolution_stoichiometry
          : c.defaultValue,
        ksp: u(e.ksp, s.defaultValue, s.min, s.max),
        initialIonProductRatio: u(
          e.initialIonProductRatio,
          o.defaultValue,
          o.min,
          o.max,
        ),
      })),
      (p = {
        MX: {
          equationLatex: `MX(s)\\rightleftharpoons M^{+}(aq)+X^{-}(aq)`,
          ionProductLatex: `[M^+][X^-]`,
        },
        MX2: {
          equationLatex: `MX_2(s)\\rightleftharpoons M^{2+}(aq)+2X^{-}(aq)`,
          ionProductLatex: `[M^{2+}][X^-]^2`,
        },
        M2X3: {
          equationLatex: `M_2X_3(s)\\rightleftharpoons2M^{3+}(aq)+3X^{2-}(aq)`,
          ionProductLatex: `[M^{3+}]^2[X^{2-}]^3`,
        },
      }),
      (m = (e) => {
        let t = f(e),
          n =
            t.initialIonProductRatio < 1
              ? `unsaturated`
              : t.initialIonProductRatio > 1
                ? `supersaturated`
                : `saturated`;
        return {
          ...t,
          state: n,
          ...p[t.dissolution_stoichiometry],
          initialQsp: t.initialIonProductRatio * t.ksp,
        };
      }),
      (h = (e, t) => 1 + (e - 1) * Math.exp(-0.8 * t)),
      (g = (e) =>
        Array.from({ length: 65 }, (t, n) => {
          let r = n / 8;
          return { x: r, y: h(e, r) };
        })),
      (_ = (e, t = (e) => e.toPrecision(3).replace(/\.?0+$/, ``)) => {
        if (e === 0) return `0`;
        let n = Math.floor(Math.log10(Math.abs(e)));
        return `${t(e / 10 ** n)}\\times10^{${n}}`;
      }));
  }))();
}
export {
  v as a,
  a as c,
  _ as i,
  i as l,
  m as n,
  f as o,
  g as r,
  h as s,
  o as t,
};
//# sourceMappingURL=model-57d17e7a5c30.js.map
