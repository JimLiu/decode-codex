import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { relativeAge: 50, highlightedType: 2 }),
      (n = (e, t, n) => Math.max(t, Math.min(n, e))),
      (r = (e) => ({
        relativeAge: Number.isFinite(e.relativeAge)
          ? n(e.relativeAge, 0, 100)
          : t.relativeAge,
        highlightedType:
          e.highlightedType === 1 ||
          e.highlightedType === 2 ||
          e.highlightedType === 3
            ? e.highlightedType
            : t.highlightedType,
      })),
      (i = (e, t) => {
        let r = n(t, 0, 100) / 100;
        return e === 1
          ? 3 - 3 * r ** 4
          : e === 2
            ? 3 - 3 * r
            : 3 - 3 * r ** 0.25;
      }),
      (a = (e, t) => 10 ** i(e, t)),
      (o = (e) => {
        let t = r(e);
        return {
          ...t,
          typeI: a(1, t.relativeAge),
          typeII: a(2, t.relativeAge),
          typeIII: a(3, t.relativeAge),
        };
      }),
      (s = (e) =>
        Array.from({ length: 101 }, (t, n) => ({ x: n, y: i(e, n) }))));
  }))();
}
export { i as a, c as i, o as n, s as r, t };
//# sourceMappingURL=model-ec3f9e09db1f.js.map
