import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CONCENTRATION_CELL`),
      (n = `concentration-cell-v1`),
      (r = `E_{\\mathrm{cell}}=\\frac{0.0592\\,\\mathrm{V}}{z}\\log_{10}\\!\\left(\\frac{c_{\\mathrm{high}}}{c_{\\mathrm{low}}}\\right)`),
      (i = {
        initial_dilute_concentration_molar: {
          kind: `number`,
          defaultValue: 0.001,
          min: 1e-4,
          max: 0.001,
        },
        initial_concentrated_concentration_molar: {
          kind: `number`,
          defaultValue: 0.1,
          min: 0.001,
          max: 0.1,
        },
        ion_charge: { kind: `integer`, defaultValue: 2, min: 1, max: 3 },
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
export { a as n, o as t };
//# sourceMappingURL=type-facf186bb1fa.js.map
