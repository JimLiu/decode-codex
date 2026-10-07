import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c;
function l() {
  return (l = e(() => {
    ((t = { min: -2, max: 2, step: 1, defaultValue: 1 }),
      (n = (e, t, n) => Math.min(n, Math.max(t, e))),
      (r = (e) => {
        let r = Number(e.change_size);
        return {
          change_size: Number.isFinite(r)
            ? n(Math.round(r), t.min, t.max)
            : t.defaultValue,
        };
      }),
      (i = { from: { x: 2.2, y: 8.6 }, to: { x: 7, y: 2 } }),
      (a = 0.95),
      (o = 5.5),
      (s = (e) => {
        let t = (i.from.y - e) / (i.from.y - i.to.y);
        return i.from.x + t * (i.to.x - i.from.x);
      }),
      (c = (e) => {
        let t = r(e),
          n = t.change_size * a,
          c = n < 0 ? `left` : n > 0 ? `right` : `none`,
          l = s(o);
        return {
          ...t,
          shiftDirection: c,
          shiftUnits: n,
          originalCurve: i,
          shiftedCurve: {
            from: { x: i.from.x + n, y: i.from.y },
            to: { x: i.to.x + n, y: i.to.y },
          },
          arrow: { from: { x: l, y: o }, to: { x: l + n, y: o } },
        };
      }));
  }))();
}
export { r as i, c as n, l as r, t };
//# sourceMappingURL=model-c321168479ec.js.map
