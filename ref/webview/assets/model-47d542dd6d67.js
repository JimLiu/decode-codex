import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = {
      clustered: [6, 5, 7, 6, 5, 6, 8, 4, 7, 6, 5, 7, 6, 5, 7, 6],
      "spread-out": [6, 2, 10, 4, 8, 0, 12, 5, 7, 3, 9, 1, 11, 4, 8, 6],
      "gap-and-unusual-value": [
        5, 6, 4, 7, 5, 6, 4, 7, 5, 6, 12, 4, 5, 6, 7, 5,
      ],
    }),
      (n = (e) =>
        e === `clustered` ||
        e === `spread-out` ||
        e === `gap-and-unusual-value`),
      (r = (e) => {
        let r = n(e.example) ? e.example : `clustered`,
          i = t[r],
          a = Number.isFinite(e.revealed)
            ? Math.max(1, Math.min(i.length, Math.round(e.revealed)))
            : 10,
          o = i.slice(0, a),
          s = Array.from({ length: 13 }, () => 0),
          c = o.map((e, t) => {
            let n = s[e - 0];
            return ((s[e - 0] += 1), { observation: t, value: e, lane: n });
          }),
          l = o[o.length - 1];
        return {
          example: r,
          revealed: a,
          total: i.length,
          points: c,
          frequencies: s,
          latestValue: l,
          latestFrequency: s[l - 0],
          intervalCount: o.filter((e) => e >= 4 && e <= 8).length,
          minimum: Math.min(...o),
          maximum: Math.max(...o),
        };
      }));
  }))();
}
export { i as n, r as t };
//# sourceMappingURL=model-47d542dd6d67.js.map
