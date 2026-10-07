import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = `LENS_EQUATION`),
      (n = `lens-equation-v1`),
      (r = `\\frac{1}{f} = \\frac{1}{d_o} + \\frac{1}{d_i}`),
      (i = [
        `\\frac{1}{f} = \\frac{1}{a} + \\frac{1}{b}`,
        `1/f=1/do+1/di`,
        `1/f=1/di+1/do`,
        `1/f=1/b+1/a`,
        `1/do+1/di=1/f`,
        `1/di+1/do=1/f`,
        `1/a+1/b=1/f`,
        `1/b+1/a=1/f`,
      ]),
      (a = {
        objectDistance: {
          kind: `number`,
          defaultValue: 32,
          min: 0.01,
          max: 1e4,
        },
        focalLength: { kind: `number`, defaultValue: 16, min: -1e4, max: 1e4 },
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
//# sourceMappingURL=type-2b5f6faeedd9.js.map
