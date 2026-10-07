import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    ((t = { min: 0, max: 100, step: 1 }),
      (n = { examinedTime: 34 }),
      (r = { firstTrough: 14, peak: 44, trough: 72 }),
      (i = [
        { time: t.min, activity: 48 },
        { time: r.firstTrough, activity: 40 },
        { time: r.peak, activity: 84 },
        { time: r.trough, activity: 42 },
        { time: t.max, activity: 78 },
      ]),
      (a = (e, t, n) => Math.min(n, Math.max(t, e))),
      (o = (e) => ({
        examinedTime: Number.isFinite(e.examinedTime)
          ? a(e.examinedTime, t.min, t.max)
          : n.examinedTime,
      })),
      (s = (e) => e * e * (3 - 2 * e)),
      (c = (e) => {
        let n = a(e, t.min, t.max),
          r = i.findIndex(
            (e, t) => t < i.length - 1 && n >= e.time && n <= i[t + 1].time,
          ),
          o = i[Math.max(0, r)],
          c = i[Math.max(1, r + 1)],
          l = (n - o.time) / (c.time - o.time);
        return o.activity + (c.activity - o.activity) * s(l);
      }),
      (l = (e) => {
        let n = a(e, t.min, t.max);
        return n === r.peak
          ? `peak`
          : n === r.firstTrough || n === r.trough
            ? `trough`
            : n < r.firstTrough || (n > r.peak && n < r.trough)
              ? `contraction`
              : `expansion`;
      }),
      (u = (e = t.min, n = t.max) => {
        let r = a(e, t.min, t.max),
          i = a(n, r, t.max),
          o = Math.max(2, Math.ceil((i - r) * 2) + 1);
        return Array.from({ length: o }, (e, t) => {
          let n = r + ((i - r) * t) / (o - 1);
          return { x: n, y: c(n) };
        });
      }),
      (d = u()));
  }))();
}
export { c as a, f as c, r as i, o as l, n, l as o, t as r, u as s, d as t };
//# sourceMappingURL=model-a216bd92b096.js.map
