import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `NEWTON_SECOND_LAW`),
      (n = `newton-second-law-v1`),
      (r = `F_{\\mathrm{net}} = ma`),
      (i = [`F=ma`, `a=F/m`, `m=F/a`]),
      (a = {
        netForceNewtons: { kind: `number`, defaultValue: 8, min: 2, max: 12 },
        massKilograms: { kind: `number`, defaultValue: 2, min: 1, max: 4 },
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
//# sourceMappingURL=type-5028a1c12442.js.map
