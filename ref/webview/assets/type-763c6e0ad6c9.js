import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `MIRROR_EQUATION`),
      (n = `mirror-equation-v1`),
      (r = `\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}`),
      (i = [
        `\\frac{1}{f} = \\frac{1}{a} + \\frac{1}{b}`,
        `1/f=1/v+1/u`,
        `1/f=1/b+1/a`,
        `1/u+1/v=1/f`,
        `1/v+1/u=1/f`,
        `1/a+1/b=1/f`,
        `1/b+1/a=1/f`,
      ]),
      (a = {
        objectDistance: {
          kind: `number`,
          defaultValue: 28,
          min: 0.01,
          max: 1e4,
        },
        focalLength: { kind: `number`, defaultValue: 14, min: -1e4, max: 1e4 },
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
//# sourceMappingURL=type-763c6e0ad6c9.js.map
