import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `TWO_DIGIT_MULTIPLY`),
      (n = `two-digit-multiply-v2`),
      (r = {
        factor1: { kind: `integer`, defaultValue: 24, min: 10, max: 99 },
        factor2: { kind: `integer`, defaultValue: 87, min: 10, max: 99 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = { ...i.parameters.factor1, step: 1 }),
      (s = { ...i.parameters.factor2, step: 1 }),
      (c = { min: 1, max: 7, step: 1, defaultValue: 1 }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e, t) =>
        Number.isFinite(e)
          ? l(Math.round(e ?? t.defaultValue), t.min, t.max)
          : t.defaultValue),
      (d = (e) => ({
        factor1: u(e.factor1, o),
        factor2: u(e.factor2, s),
        lessonStep: u(e.lessonStep, c),
      })),
      (f = (e) => {
        let { factor1: t, factor2: n, lessonStep: r } = d(e),
          i = Math.floor(t / 10),
          a = i * 10,
          o = t % 10,
          s = Math.floor(n / 10),
          c = s * 10,
          l = n % 10,
          u = [
            { id: `ones-ones`, left: o, right: l, product: o * l, stage: 1 },
            { id: `tens-ones`, left: a, right: l, product: a * l, stage: 2 },
            { id: `ones-tens`, left: o, right: c, product: o * c, stage: 3 },
            { id: `tens-tens`, left: a, right: c, product: a * c, stage: 4 },
          ],
          f = t * l,
          p = t * c,
          m = t * n;
        if (u.reduce((e, t) => e + t.product, 0) !== m || f + p !== m)
          throw Error(`Two-digit multiplication analysis is inconsistent.`);
        return {
          factor1: t,
          factor2: n,
          lessonStep: r,
          factor1TensDigit: i,
          factor1TensValue: a,
          factor1Ones: o,
          factor2TensDigit: s,
          factor2TensValue: c,
          factor2Ones: l,
          onesPartial: f,
          tensPartial: p,
          product: m,
          terms: u,
        };
      }));
  }))();
}
export { p as a, i as c, f as i, s as n, d as o, c as r, a as s, o as t };
//# sourceMappingURL=model-848a1637af6a.js.map
