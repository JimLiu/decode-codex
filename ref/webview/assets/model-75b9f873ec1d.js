import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = { min: 1, max: 4, step: 1, defaultValue: 1 }),
      (n = [
        { value: -1, source: `denominator` },
        { value: 2, source: `numerator` },
        { value: 4, source: `denominator` },
      ]),
      (r = [
        { id: `left`, label: `(-∞, -1)`, testPoint: -2 },
        { id: `middle-left`, label: `(-1, 2)`, testPoint: 0 },
        { id: `middle-right`, label: `(2, 4)`, testPoint: 3 },
        { id: `right`, label: `(4, ∞)`, testPoint: 5 },
      ]),
      (i = (e) =>
        Number.isFinite(e)
          ? Math.min(t.max, Math.max(t.min, Math.round(e)))
          : t.defaultValue),
      (a = (e) => ({ step: i(e.step) })),
      (o = (e, t) => (e - t < 0 ? -1 : 1)),
      (s = () =>
        r.map(({ id: e, label: t, testPoint: n }) => {
          let r = o(n, 2),
            i = o(n, -1),
            a = o(n, 4);
          return {
            id: e,
            label: t,
            testPoint: n,
            numerator: r,
            denominatorLeft: i,
            denominatorRight: a,
            quotient: r * i * a,
          };
        })),
      (c = () => [
        {
          from: null,
          to: -1,
          includeFrom: !1,
          includeTo: !1,
          notation: `(-∞, -1)`,
        },
        { from: 2, to: 4, includeFrom: !0, includeTo: !1, notation: `[2, 4)` },
      ]));
  }))();
}
export { c as a, s as i, r as n, l as o, t as r, a as s, n as t };
//# sourceMappingURL=model-75b9f873ec1d.js.map
