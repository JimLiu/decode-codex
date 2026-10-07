import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `COMMON_ION_EFFECT`),
      (n = `common-ion-effect-v1`),
      (r = {
        salt_example: {
          kind: `enum`,
          defaultValue: `AgCl with NaCl`,
          allowedValues: [
            `AgCl with NaCl`,
            `CaF2 with NaF`,
            `Mg(OH)2 with KOH`,
          ],
        },
      }),
      (i = { type: t, version: 5, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = { min: 0, max: 1, step: 0.01, defaultValue: 0.2 }),
      (s = {
        "AgCl with NaCl": {
          commonIon: `Cl⁻`,
          commonIonLatex: `\\mathrm{Cl^-}`,
          otherIon: `Ag⁺`,
          otherIonLatex: `\\mathrm{Ag^+}`,
          solid: `AgCl`,
          source: `NaCl`,
          equilibriumLatex: `\\mathrm{AgCl(s)}\\rightleftharpoons\\mathrm{Ag^+(aq)}+\\mathrm{Cl^-(aq)}`,
          kspLatex: `K_{sp}=[\\mathrm{Ag^+}][\\mathrm{Cl^-}]=1.8\\times10^{-10}`,
          ksp: 18e-11,
          commonStoichiometry: 1,
        },
        "CaF2 with NaF": {
          commonIon: `F⁻`,
          commonIonLatex: `\\mathrm{F^-}`,
          otherIon: `Ca²⁺`,
          otherIonLatex: `\\mathrm{Ca^{2+}}`,
          solid: `CaF₂`,
          source: `NaF`,
          equilibriumLatex: `\\mathrm{CaF_2(s)}\\rightleftharpoons\\mathrm{Ca^{2+}(aq)}+2\\mathrm{F^-(aq)}`,
          kspLatex: `K_{sp}=[\\mathrm{Ca^{2+}}][\\mathrm{F^-}]^2=3.9\\times10^{-11}`,
          ksp: 39e-12,
          commonStoichiometry: 2,
        },
        "Mg(OH)2 with KOH": {
          commonIon: `OH⁻`,
          commonIonLatex: `\\mathrm{OH^-}`,
          otherIon: `Mg²⁺`,
          otherIonLatex: `\\mathrm{Mg^{2+}}`,
          solid: `Mg(OH)₂`,
          source: `KOH`,
          equilibriumLatex: `\\mathrm{Mg(OH)_2(s)}\\rightleftharpoons\\mathrm{Mg^{2+}(aq)}+2\\mathrm{OH^-(aq)}`,
          kspLatex: `K_{sp}=[\\mathrm{Mg^{2+}}][\\mathrm{OH^-}]^2=5.6\\times10^{-12}`,
          ksp: 56e-13,
          commonStoichiometry: 2,
        },
      }),
      (c = (e) => s[e]),
      (l = (e) => {
        let t = i.parameters.salt_example.allowedValues.includes(e.salt_example)
            ? e.salt_example
            : i.parameters.salt_example.defaultValue,
          n = Number.isFinite(e.addedCommonIonMilliMolar)
            ? e.addedCommonIonMilliMolar
            : o.defaultValue;
        return {
          salt_example: t,
          addedCommonIonMilliMolar: Math.min(o.max, Math.max(o.min, n)),
        };
      }),
      (u = (e, t) => {
        let { commonStoichiometry: n, ksp: r } = c(e),
          i = n === 1 ? Math.sqrt(r) : Math.cbrt(r / n ** n);
        if (t === 0) return i;
        if (n === 1) return (Math.sqrt(t ** 2 + 4 * r) - t) / 2;
        let a = 0,
          o = i;
        for (let e = 0; e < 64; e += 1) {
          let e = (a + o) / 2;
          e * (t + n * e) ** 2 > r ? (o = e) : (a = e);
        }
        return (a + o) / 2;
      }),
      (d = (e) => {
        let t = l(e),
          n = c(t.salt_example),
          r = t.addedCommonIonMilliMolar / 1e3,
          i = u(t.salt_example, 0),
          a = u(t.salt_example, r);
        return {
          ...t,
          salt: n,
          pureWaterSolubility: i,
          molarSolubility: a,
          relativeSolubility: a / i,
          commonIonMolar: r + n.commonStoichiometry * a,
          otherIonMolar: a,
        };
      }));
  }))();
}
export { a, u as i, d as n, i as o, f as r, o as t };
//# sourceMappingURL=model-e104bfbc6342.js.map
