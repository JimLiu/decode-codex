import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `SPECIFIC_HEAT`),
      (n = `specific-heat-v2`),
      (r = `\\Delta T = \\frac{q}{mc}`),
      (i = {
        material: {
          kind: `enum`,
          defaultValue: `water`,
          allowedValues: [`copper`, `sand`, `water`],
        },
        heatKj: { kind: `number`, defaultValue: 40, min: 0, max: 60 },
      }),
      (a = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
export { a as n, o as t };
//# sourceMappingURL=type-34ba530d4dd9.js.map
