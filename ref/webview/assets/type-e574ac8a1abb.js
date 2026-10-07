import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t = { label: `n`, min: 3, max: 12, step: 1, defaultValue: 6 }),
      (n = { properties: { n: t } }));
  }))();
}
var i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((i = `POLYGON_INTERIOR_ANGLE_SUM`),
      (a = `polygon-interior-angle-sum-v1`),
      (o = `(n - 2)\\times 180^\\circ`),
      (s = [
        `(n - 2) \\times 180^\\circ`,
        `S_n = (n - 2) \\cdot 180^\\circ`,
        `S_n = (n - 2)(180^\\circ)`,
        `S_n=(n-2)\\cdot(180)`,
        `180^\\circ(n-2)`,
      ]),
      (c = { n: { kind: `number`, defaultValue: 6, min: 3, max: 50 } }),
      (l = {
        type: i,
        version: 2,
        thumbnailAssetKey: a,
        canonicalFormula: o,
        canonicalFormulaAliases: s,
        parameters: c,
      }));
  }))();
}
export { r as a, n as i, l as n, t as r, u as t };
//# sourceMappingURL=type-e574ac8a1abb.js.map
