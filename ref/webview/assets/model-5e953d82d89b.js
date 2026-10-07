import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = Math.log10(50)),
      (n = Math.log10(8e3)),
      (r = (n - t) / 220),
      (i = 0.5),
      (a = (e, t, n, r) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, e)) : r),
      (o = (e) => ({
        frequencyLog: a(e.frequencyLog, t, n, 3),
        gainDb: a(e.gainDb, -12, 12, 6),
        q: a(e.q, i, 8, 1),
      })),
      (s = (e, t) => {
        let n = 1 / t,
          r = (n + Math.sqrt(n ** 2 + 4)) / 2;
        return { lowerFrequency: e / r, upperFrequency: e * r };
      }),
      (c = (e, t, n, r) => {
        if (n === 0) return 0;
        let { upperFrequency: i } = s(t, r);
        return n / (1 + (Math.log(e / t) / Math.log(i / t)) ** 2);
      }),
      (l = (e, t = 361) => {
        let { frequencyLog: n, gainDb: r, q: i } = o(e),
          a = 10 ** n,
          { lowerFrequency: l, upperFrequency: u } = s(a, i),
          d = Math.log10(20),
          f = Math.log10(2e4),
          p = Math.max(2, Math.round(t));
        return [
          ...new Set([
            ...Array.from({ length: p }, (e, t) => d + (t / (p - 1)) * (f - d)),
            n,
            Math.log10(l),
            Math.log10(u),
          ]),
        ]
          .filter((e) => e >= d && e <= f)
          .sort((e, t) => e - t)
          .map((e) => ({ x: e, y: c(10 ** e, a, r, i) }));
      }));
  }))();
}
export { l as a, o as c, i, t as n, s as o, r, u as s, n as t };
//# sourceMappingURL=model-5e953d82d89b.js.map
