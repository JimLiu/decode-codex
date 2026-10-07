import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = 1e6),
      (n = { defaultValue: 0, min: 0, max: t }),
      (r = n),
      (i = n),
      (a = { defaultValue: `none`, allowedValues: [`none`, `heads`, `tails`] }),
      (o = a.allowedValues),
      (s = {
        heads: r.defaultValue,
        tails: i.defaultValue,
        lastResult: a.defaultValue,
      }),
      (c = (e, t) =>
        typeof e != `number` || !Number.isFinite(e)
          ? t.defaultValue
          : Math.min(Math.max(Math.floor(e), t.min), t.max)),
      (l = (e) => {
        let t = c(e.heads, r),
          n = c(e.tails, i),
          a = o.includes(e.lastResult) ? e.lastResult : s.lastResult;
        return {
          heads: t,
          tails: n,
          lastResult:
            (a === `heads` && t > 0) || (a === `tails` && n > 0)
              ? a
              : s.lastResult,
        };
      }),
      (u = (e) => {
        let t = l(e),
          n = t.heads + t.tails,
          r = n === 0 ? 0 : (t.heads / n) * 100,
          i = n === 0 ? 0 : (t.tails / n) * 100,
          a = n === 0 ? 0 : Math.round(r);
        return {
          safeValues: t,
          total: n,
          headsPercent: r,
          tailsPercent: i,
          headsDisplayPercent: a,
          tailsDisplayPercent: n === 0 ? 0 : 100 - a,
        };
      }),
      (d = (e, n, r) => {
        let i = l(e),
          a = Math.max(0, Math.floor(n)),
          o = Math.max(0, t - i.heads - i.tails);
        if (a === 0 || a > o) return i;
        let s = 0,
          c = 0,
          u = i.lastResult;
        for (let e = 0; e < a; e += 1)
          ((u = r() < 0.5 ? `heads` : `tails`),
            u === `heads` ? (s += 1) : (c += 1));
        return l({ heads: i.heads + s, tails: i.tails + c, lastResult: u });
      }));
  }))();
}
export { f as a, u as i, t as n, d as r, s as t };
//# sourceMappingURL=model-a922e6cdd48b.js.map
