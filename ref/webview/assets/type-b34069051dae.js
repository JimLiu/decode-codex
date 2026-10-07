import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `BEER_LAMBERT_LAW`),
      (n = `beer-lambert-law-v2`),
      (r = `A = \\varepsilon c l`),
      (i = [
        `A=\\varepsilon l c`,
        `A = \\epsilon c l`,
        `c = \\frac{A}{\\varepsilon l}`,
        `l = \\frac{A}{\\varepsilon c}`,
        `\\varepsilon = \\frac{A}{c l}`,
      ]),
      (a = {
        molarAbsorptivity: {
          kind: `number`,
          defaultValue: 1.2,
          min: 0.01,
          max: 1e5,
        },
        concentration: {
          kind: `number`,
          defaultValue: 0.8,
          min: 0.01,
          max: 10,
        },
        pathLength: { kind: `number`, defaultValue: 1, min: 0.01, max: 100 },
      }),
      (o = {
        type: t,
        version: 3,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-b34069051dae.js.map
