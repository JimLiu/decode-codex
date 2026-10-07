import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p;
function m() {
  return (m = e(() => {
    ((t = { min: 4, max: 5.6, step: 0.1, defaultValue: 4.8 }),
      (n = 3),
      (r = 2.5),
      (i = 0.1),
      (a = 11),
      (o = (e, t, n) => Math.min(n, Math.max(t, e))),
      (s = (e) => ({
        marketPrice: Number.isFinite(e.marketPrice)
          ? o(e.marketPrice ?? t.defaultValue, t.min, t.max)
          : t.defaultValue,
      })),
      (c = (e) => n + i * (e - r) ** 2),
      (l = (e) => c(e) + a / Math.max(e, 0.5)),
      (u = (e) => c(e) + 2 * i * e * (e - r)),
      (d = () => {
        let e = r,
          t = 8;
        for (let n = 0; n < 40; n += 1) {
          let n = (e + t) / 2;
          u(n) < l(n) ? (e = n) : (t = n);
        }
        return (e + t) / 2;
      }),
      (f = d()),
      (p = (e) => {
        let { marketPrice: t } = s(e),
          a = (2 * r + Math.sqrt(r ** 2 + (3 * (t - n)) / i)) / 3,
          o = l(a),
          u = c(a),
          d = o - t;
        return {
          marketPrice: t,
          output: a,
          atc: o,
          avc: u,
          lossPerUnit: d,
          totalLoss: d * a,
        };
      }));
  }))();
}
export { l as a, u as c, p as i, s as l, f as n, c as o, r, m as s, t };
//# sourceMappingURL=model-9aa3d5862615.js.map
