import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `RESISTORS_IN_SERIES_EQUIVALENT`),
      (n = `resistors-in-series-equivalent-v1`),
      (r = `R_{\\text{total}} = R_1 + R_2 + \\dots`),
      (i = [
        `R_{\\text{eq}} = R_1 + R_2 + R_3`,
        `R_T = R_1 + R_2 + R_3`,
        `R_{eq} = R_1 + R_2 + R_3`,
      ]),
      (a = {
        r1: { kind: `number`, defaultValue: 8, min: 0.1, max: 1e5 },
        r2: { kind: `number`, defaultValue: 8, min: 0.1, max: 1e5 },
        r3: { kind: `number`, defaultValue: 8, min: 0.1, max: 1e5 },
        voltage: { kind: `number`, defaultValue: 12, min: 0, max: 1e3 },
      }),
      (o = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-ff1e86d5dbe7.js.map
