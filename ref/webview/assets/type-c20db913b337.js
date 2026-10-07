import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ENERGY_EFFICIENCY_SANKEY_DIAGRAM`),
      (n = `energy-efficiency-sankey-diagram-v1`),
      (r = `\\text{Efficiency}=\\frac{\\text{useful output}}{\\text{total input}}`),
      (i = {
        energy_system: {
          kind: `enum`,
          defaultValue: `light bulb`,
          allowedValues: [`light bulb`, `electric motor`, `car engine`],
        },
        input_energy_joules: {
          kind: `number`,
          defaultValue: 100,
          min: 1,
          max: 1e4,
        },
        initial_efficiency_percent: {
          kind: `number`,
          defaultValue: 40,
          min: 0,
          max: 100,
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
export { a as n, o as t };
//# sourceMappingURL=type-c20db913b337.js.map
