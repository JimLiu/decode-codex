import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ANOVA_INTERACTION_PLOT`),
      (n = `anova-interaction-plot-v1`),
      (r = {
        initial_pattern: {
          kind: `enum`,
          defaultValue: `no-interaction`,
          allowedValues: [
            `no-interaction`,
            `non-crossover-interaction`,
            `crossover-interaction`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = i.parameters.initial_pattern),
      (s = {
        "no-interaction": { b1: [28, 52], b2: [52, 76] },
        "non-crossover-interaction": { b1: [28, 42], b2: [52, 82] },
        "crossover-interaction": { b1: [28, 76], b2: [72, 36] },
      }),
      (c = (e) => typeof e == `string` && e in s),
      (l = c(o.defaultValue) ? o.defaultValue : `no-interaction`),
      (u = o.allowedValues.filter(c)),
      (d = (e) => ({
        initial_pattern: c(e.initial_pattern) ? e.initial_pattern : l,
      })),
      (f = (e) => {
        let { initial_pattern: t } = d(e),
          { b1: n, b2: r } = s[t];
        return {
          pattern: t,
          b1: n,
          b2: r,
          simpleEffectB1: n[1] - n[0],
          simpleEffectB2: r[1] - r[0],
        };
      }));
  }))();
}
export { a, p as i, u as n, i as o, f as r, l as t };
//# sourceMappingURL=model-485af57b772f.js.map
