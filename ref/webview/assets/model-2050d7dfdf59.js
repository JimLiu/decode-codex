import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o;
function s() {
  return (s = e(() => {
    ((t = { min: 1, max: 12, step: 1, defaultValue: 8 }),
      (n = { min: 1, max: 12, step: 1, defaultValue: 7 }),
      (r = { min: 0, max: Math.min(t.max, n.max), step: 1, defaultValue: 3 }),
      (i = (e, t, n) => Math.min(Math.max(e, t), n)),
      (a = (e) => {
        let a =
            typeof e.setACount == `number` && Number.isFinite(e.setACount)
              ? Math.round(e.setACount)
              : t.defaultValue,
          o =
            typeof e.setBCount == `number` && Number.isFinite(e.setBCount)
              ? Math.round(e.setBCount)
              : n.defaultValue,
          s = i(a, t.min, t.max),
          c = i(o, n.min, n.max),
          l =
            typeof e.overlapCount == `number` && Number.isFinite(e.overlapCount)
              ? Math.round(e.overlapCount)
              : r.defaultValue;
        return {
          setACount: s,
          setBCount: c,
          overlapCount: i(l, r.min, Math.min(s, c)),
        };
      }),
      (o = (e) => {
        let t = a(e),
          { setACount: n, setBCount: r } = t,
          i = t.overlapCount;
        return {
          setACount: n,
          setBCount: r,
          overlapCount: i,
          onlyACount: n - i,
          onlyBCount: r - i,
          unionCount: n + r - i,
        };
      }));
  }))();
}
export { s as a, o as i, t as n, a as o, n as r, r as t };
//# sourceMappingURL=model-2050d7dfdf59.js.map
