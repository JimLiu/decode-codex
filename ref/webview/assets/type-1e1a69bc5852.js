import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `CONFIDENCE_INTERVAL_PROPORTION`),
      (n = `confidence-interval-proportion-v1`),
      (r = `\\hat p \\pm z^*\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}`),
      (i = {
        sample_proportion: {
          kind: `number`,
          defaultValue: 0.4,
          min: 0.02,
          max: 0.98,
        },
        sample_size: { kind: `integer`, defaultValue: 100, min: 100, max: 400 },
        confidence_level: {
          kind: `number`,
          defaultValue: 0.95,
          min: 0.9,
          max: 0.99,
        },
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
//# sourceMappingURL=type-1e1a69bc5852.js.map
