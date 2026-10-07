import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `DC_CIRCUIT_POWER`),
      (n = `dc-circuit-power-v1`),
      (r = `P = VI`),
      (i = {
        voltageVolts: { kind: `number`, defaultValue: 12, min: 1, max: 24 },
        resistanceOhms: { kind: `number`, defaultValue: 6, min: 1, max: 24 },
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
//# sourceMappingURL=type-81adbb1f028d.js.map
