import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `LINEAR_INDEPENDENCE_DISCRIMINANT`),
      (n = `linear-independence-discriminant-v1`),
      (r = `A=\\left|\\det(\\mathbf{u},\\mathbf{v})\\right|`),
      (i = [
        `\\det(\\mathbf{u},\\mathbf{v})=u_xv_y-u_yv_x`,
        `\\det(\\mathbf{u},\\mathbf{v})\\ne 0`,
      ]),
      (a = {
        uX: { kind: `number`, defaultValue: 4, min: -20, max: 20 },
        uY: { kind: `number`, defaultValue: 1, min: -20, max: 20 },
        vX: { kind: `number`, defaultValue: 1, min: -20, max: 20 },
        vY: { kind: `number`, defaultValue: 3, min: -20, max: 20 },
      }),
      (o = {
        type: t,
        version: 2,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-630959edaee6.js.map
