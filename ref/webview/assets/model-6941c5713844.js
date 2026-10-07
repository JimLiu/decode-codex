import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((t = {
      subdivision: 16,
      hiHat: [0, 2, 4, 6, 8, 10, 12, 14],
      snare: [4, 12],
      kick: [0, 8, 11],
    }),
      (n = (e) =>
        [
          ...new Set(e.filter((e) => Number.isInteger(e) && e >= 0 && e < 16)),
        ].sort((e, t) => e - t)),
      (r = (e) => ({
        subdivision: e.subdivision === 8 ? 8 : 16,
        hiHat: n(e.hiHat),
        snare: n(e.snare),
        kick: n(e.kick),
      })),
      (i = (e, t) => t === 16 || e % 2 == 0),
      (a = (e, t) => {
        let n = Math.max(0, Math.min(15, Math.floor(e * 16)));
        return t === 8 ? Math.min(14, Math.round(n / 2) * 2) : n;
      }),
      (o = (e, t, n) =>
        e
          .filter((e) => i(e, n))
          .reduce(
            (e, n) => (e == null || Math.abs(n - t) < Math.abs(e - t) ? n : e),
            void 0,
          )),
      (s = (e, t, n, a) => {
        let o = r(e),
          s = o[t];
        return n === a ||
          !s.includes(n) ||
          !i(n, o.subdivision) ||
          !i(a, o.subdivision) ||
          a < 0 ||
          a >= 16 ||
          s.includes(a)
          ? o
          : {
              ...o,
              [t]: [...s.filter((e) => e !== n), a].sort((e, t) => e - t),
            };
      }),
      (c = [``, ` e`, ` &`, ` a`]),
      (l = (e) => `${Math.floor(e / 4) + 1}${c[e % 4]}`),
      (u = (e) => {
        let t = r(e);
        return t.subdivision === 16
          ? []
          : [`hiHat`, `snare`, `kick`].flatMap((e) =>
              t[e]
                .filter((e) => !i(e, t.subdivision))
                .map((t) => ({ voice: e, step: t })),
            );
      }));
  }))();
}
export { u as a, s as c, a as i, r as l, l as n, d as o, o as r, i as s, t };
//# sourceMappingURL=model-6941c5713844.js.map
