import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BINARY_SEARCH`),
      (n = `binary-search-v1`),
      (r = {
        target: { kind: `integer`, defaultValue: 55, min: 10, max: 100 },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f;
function p() {
  return (p = e(() => {
    (a(),
      (o = [17, 20, 26, 31, 44, 54, 55, 65, 77, 93]),
      ({ target: s } = i.parameters),
      (c = (e) => ({
        target: Number.isFinite(e.target)
          ? Math.min(Math.max(Math.round(e.target), s.min), s.max)
          : s.defaultValue,
        step: Number.isFinite(e.step) ? Math.max(0, Math.round(e.step)) : 0,
      })),
      (l = (e) => {
        let t = [],
          n = 0,
          r = o.length - 1;
        for (; n <= r; ) {
          let i = Math.floor((n + r) / 2),
            a = o[i],
            s = r - n + 1;
          if (e === a)
            return (
              t.push({
                low: n,
                high: r,
                mid: i,
                comparison: `equal`,
                candidateCount: s,
                discardedLow: null,
                discardedHigh: null,
              }),
              t
            );
          e < a
            ? (t.push({
                low: n,
                high: r,
                mid: i,
                comparison: `less`,
                candidateCount: s,
                discardedLow: i,
                discardedHigh: r,
              }),
              (r = i - 1))
            : (t.push({
                low: n,
                high: r,
                mid: i,
                comparison: `greater`,
                candidateCount: s,
                discardedLow: n,
                discardedHigh: i,
              }),
              (n = i + 1));
        }
        return (
          t.push({
            low: n,
            high: r,
            mid: null,
            comparison: `empty`,
            candidateCount: 0,
            discardedLow: null,
            discardedHigh: null,
          }),
          t
        );
      }),
      (u = (e) => {
        if (e.mid === null || e.comparison === `equal`) return null;
        let t = e.comparison === `greater` ? e.mid + 1 : e.low,
          n = e.comparison === `less` ? e.mid - 1 : e.high;
        return { low: t, high: n, candidateCount: Math.max(0, n - t + 1) };
      }),
      (d = (e) => {
        let t = c(e),
          n = l(t.target),
          r = Math.min(t.step, n.length - 1),
          i = n[r],
          a = u(i),
          o = n.slice(0, r + 1).map((e) => e.candidateCount);
        return (
          a && o.push(a.candidateCount),
          {
            values: { ...t, step: r },
            frames: n,
            frame: i,
            maxStep: n.length - 1,
            candidateHistory: o,
            nextInterval: a,
          }
        );
      }),
      (f = () => ({ target: s.defaultValue, step: 0 })));
  }))();
}
export { a, p as i, d as n, i as o, f as r, o as t };
//# sourceMappingURL=model-d9cf6b8411c6.js.map
