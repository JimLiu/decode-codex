import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `CROSS_PRODUCT_GEOMETRY`),
      (n = `cross-product-geometry-v1`),
      (r = `|a\\times b|=|a||b|\\sin(\\theta)`),
      (i = [
        `\\|\\vec a\\times\\vec b\\|=\\|\\vec a\\|\\|\\vec b\\|\\sin(\\theta)`,
        `\\vec a\\times\\vec b`,
        `\\vec b\\times\\vec a=-(\\vec a\\times\\vec b)`,
        `\\|\\vec a\\times\\vec b\\|=\\text{parallelogram area}`,
      ]),
      (a = {
        magnitudeA: { kind: `number`, defaultValue: 3, min: 0.5, max: 6 },
        magnitudeB: { kind: `number`, defaultValue: 2.5, min: 0.5, max: 6 },
        angleDeg: { kind: `number`, defaultValue: 60, min: 5, max: 175 },
        order: {
          kind: `enum`,
          defaultValue: `axb`,
          allowedValues: [`axb`, `bxa`],
        },
      }),
      (o = {
        type: t,
        version: 1,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        canonicalFormulaAliases: i,
        parameters: a,
      }));
  }))();
}
export { o as n, s as t };
//# sourceMappingURL=type-25a004ce6551.js.map
