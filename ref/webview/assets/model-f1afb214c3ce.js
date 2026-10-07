import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    ((t = { min: 1993, max: 2024, step: 1, defaultValue: 2024 }),
      (n = { interval: `later`, selectedYear: t.defaultValue }),
      (r = [
        0, 2, 5, 7, 10, 11, 14, 17, 20, 19, 24, 28, 31, 35, 39, 38, 43, 48, 46,
        52, 56, 59, 65, 68, 72, 75, 79, 84, 90, 95, 101, 107,
      ]),
      (i = r.map((e, n) => ({ x: t.min + n, y: e }))),
      (a = {
        earlier: { start: 1993, end: 2002, rate: 2.1 },
        later: { start: 2015, end: 2024, rate: 4.7 },
      }),
      (o = (e) => e === `earlier` || e === `later`),
      (s = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (c = (e) => {
        let n = Math.min(t.max, Math.max(t.min, e)),
          i = Math.floor(n) - t.min,
          a = Math.min(r.length - 1, i + 1),
          o = n - Math.floor(n);
        return r[i] * (1 - o) + r[a] * o;
      }),
      (l = (e) => {
        let r = Math.round(
            Math.min(t.max, Math.max(t.min, s(e.selectedYear, t.defaultValue))),
          ),
          i = o(e.interval) ? e.interval : n.interval,
          l = a[i],
          u = l.end - l.start,
          d = c(l.start),
          f = d + l.rate * u;
        return {
          values: { interval: i, selectedYear: r },
          selectedChange: c(r),
          elapsedYears: r - t.min,
          interval: l,
          intervalYears: u,
          intervalChange: f - d,
          intervalStart: { x: l.start, y: d },
          intervalEnd: { x: l.end, y: f },
          earlyGuide: {
            from: { x: a.earlier.start, y: c(a.earlier.start) },
            to: {
              x: a.earlier.end,
              y:
                c(a.earlier.start) +
                a.earlier.rate * (a.earlier.end - a.earlier.start),
            },
          },
          lateGuide: {
            from: { x: a.later.start, y: c(a.later.start) },
            to: {
              x: a.later.end,
              y:
                c(a.later.start) + a.later.rate * (a.later.end - a.later.start),
            },
          },
        };
      }));
  }))();
}
export { u as a, l as i, i as n, t as r, n as t };
//# sourceMappingURL=model-f1afb214c3ce.js.map
