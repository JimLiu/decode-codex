import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MIXED_NUMBERS`),
      (n = `mixed-numbers-v1`),
      (r = {
        numerator: { kind: `integer`, defaultValue: 23, min: 7, max: 35 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = i.parameters.numerator),
      (s = {
        baseMin: i.parameters.numerator.min,
        baseMax: i.parameters.numerator.max,
        step: 1,
      }),
      (c = (e) => {
        let { defaultValue: t, min: n, max: r } = o;
        return Math.min(
          r,
          Math.max(n, Math.round(Number.isFinite(e) ? (e ?? t) : t)),
        );
      }),
      (l = (e) => {
        let t = c(e.numerator),
          n = Math.floor(t / 6);
        return { denominator: 6, numerator: t, remainder: t % 6, whole: n };
      }));
  }))();
}
export { a, l as i, s as n, i as o, u as r, o as t };
//# sourceMappingURL=model-6ab8da229be6.js.map
