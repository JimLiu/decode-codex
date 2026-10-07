import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = [
      [2, 4, 5, 7, 8, 10],
      [2, 2, 3, 4, 5, 10],
      [2, 3, 4, 7, 8, 9],
      [2, 3, 4, 4, 5, 12],
    ]),
      (n = 1e-7),
      (r = (e, t, n, r = t) =>
        Math.min(n, Math.max(t, Number.isFinite(e) ? e : r))),
      (i = (e) => Math.round(e * 10) / 10),
      (a = (e) => [e.value0, e.value1, e.value2, e.value3, e.value4, e.value5]),
      (o = (e) =>
        e.length === 0 ? 0 : e.reduce((e, t) => e + t, 0) / e.length),
      (s = (e) => {
        let n = r(Math.round(e), 0, t.length - 1, 0),
          i = t[n];
        return {
          example: n,
          candidate: o(i),
          value0: i[0],
          value1: i[1],
          value2: i[2],
          value3: i[3],
          value4: i[4],
          value5: i[5],
        };
      }),
      (c = (e) => {
        let n = r(Math.round(e.example), 0, t.length - 1, 0),
          i = t[n],
          s = a(e).map((e, t) => r(e, 1, 12, i[t]));
        return {
          example: n,
          candidate: r(e.candidate, 1, 12, o(s)),
          value0: s[0],
          value1: s[1],
          value2: s[2],
          value3: s[3],
          value4: s[4],
          value5: s[5],
        };
      }),
      (l = (e, t) => (e < t - n ? `left` : e > t + n ? `right` : `center`)),
      (u = (e, t) => ({
        left: e.reduce((e, n) => e + Math.max(0, t - n), 0),
        right: e.reduce((e, n) => e + Math.max(0, n - t), 0),
        leftCount: e.filter((e) => l(e, t) === `left`).length,
        rightCount: e.filter((e) => l(e, t) === `right`).length,
      })),
      (d = (e, t) => {
        let r = u(e, t);
        return Math.abs(r.left - r.right) < n;
      }),
      (f = (e, t, n) => {
        let s = a(e);
        return (
          (s[t] = r(i(n), 1, 12)),
          {
            ...e,
            candidate: o(s),
            value0: s[0],
            value1: s[1],
            value2: s[2],
            value3: s[3],
            value4: s[4],
            value5: s[5],
          }
        );
      }),
      (p = (e, t) => {
        let n = r(i(t), 1, 12, e.candidate),
          s = o(a(e));
        return {
          ...e,
          candidate: Math.abs(n - s) <= 0.050000100000000006 ? s : n,
        };
      }));
  }))();
}
export {
  a,
  s as c,
  f as d,
  u as i,
  c as l,
  o as n,
  m as o,
  l as r,
  d as s,
  t,
  p as u,
};
//# sourceMappingURL=model-761532c576d5.js.map
