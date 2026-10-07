import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ENTROPY_OF_PHASE_CHANGES`),
      (n = `entropy-of-phase-changes-v1`),
      (r = `\\Delta S_{\\mathrm{phase}}=\\frac{\\Delta H_{\\mathrm{phase}}}{T_{\\mathrm{phase}}}`),
      (i = {
        melting_temperature_k: {
          kind: `number`,
          defaultValue: 273.15,
          min: 200,
          max: 350,
        },
        boiling_temperature_k: {
          kind: `number`,
          defaultValue: 373.15,
          min: 360,
          max: 650,
        },
        molar_enthalpy_of_fusion_kj_per_mol: {
          kind: `number`,
          defaultValue: 6.01,
          min: 2,
          max: 20,
        },
        molar_enthalpy_of_vaporization_kj_per_mol: {
          kind: `number`,
          defaultValue: 40.65,
          min: 20,
          max: 100,
        },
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
export { a as n, o as t };
//# sourceMappingURL=type-6211dfc72928.js.map
