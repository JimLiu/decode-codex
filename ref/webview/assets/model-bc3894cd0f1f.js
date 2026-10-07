import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = {
      label: `First exponent`,
      min: 1,
      max: 5,
      step: 1,
      defaultValue: 2,
    }),
      (n = {
        label: `Second exponent`,
        min: 1,
        max: 5,
        step: 1,
        defaultValue: 3,
      }),
      (r = (e, t, n) => Math.min(Math.max(e, t), n)),
      (i = (e, t, n, i) =>
        Number.isFinite(e) ? r(Math.round(e ?? t), n, i) : t),
      (a = (e) => Array.from({ length: e }, () => `x`)),
      (o = (e) => ({
        leftExponent: i(e.leftExponent, t.defaultValue, t.min, t.max),
        rightExponent: i(e.rightExponent, n.defaultValue, n.min, n.max),
      })),
      (s = (e) => {
        let t = o(e),
          n = a(t.leftExponent),
          r = a(t.rightExponent);
        return {
          safeValues: t,
          totalExponent: t.leftExponent + t.rightExponent,
          leftFactors: n,
          rightFactors: r,
          mergedFactors: [
            ...n.map((e, t) => ({ source: `left`, key: `left-${t}` })),
            ...r.map((e, t) => ({ source: `right`, key: `right-${t}` })),
          ],
        };
      }),
      (c = (e) => {
        let t = s(e),
          { leftExponent: n, rightExponent: r } = t.safeValues;
        return `x^{${n}} \\cdot x^{${r}} = x^{${n}+${r}} = x^{${t.totalExponent}}`;
      }));
  }))();
}
export { l as a, s as i, n, o, c as r, t };
//# sourceMappingURL=model-bc3894cd0f1f.js.map
