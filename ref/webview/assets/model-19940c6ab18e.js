import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = { defaultValue: 5, min: 1, max: 8, step: 1 }),
      (n = [
        { labor: 0, totalProduct: 0, marginalProduct: 0, averageProduct: 0 },
        { labor: 1, totalProduct: 10, marginalProduct: 10, averageProduct: 10 },
        { labor: 2, totalProduct: 26, marginalProduct: 16, averageProduct: 13 },
        { labor: 3, totalProduct: 48, marginalProduct: 22, averageProduct: 16 },
        { labor: 4, totalProduct: 72, marginalProduct: 24, averageProduct: 18 },
        { labor: 5, totalProduct: 90, marginalProduct: 18, averageProduct: 18 },
        {
          labor: 6,
          totalProduct: 105,
          marginalProduct: 15,
          averageProduct: 17.5,
        },
        {
          labor: 7,
          totalProduct: 114,
          marginalProduct: 9,
          averageProduct: 16.3,
        },
        { labor: 8, totalProduct: 120, marginalProduct: 6, averageProduct: 15 },
      ]),
      (r = (e) => Math.min(t.max, Math.max(t.min, Math.round(e)))),
      (i = (e) => ({
        labor: r(Number.isFinite(e.labor) ? e.labor : t.defaultValue),
      })),
      (a = (e) => {
        let t = r(e.labor),
          i = n[t],
          a = t < 4 ? `before` : t === 4 ? `at` : `after`,
          o = t < 5 ? `rising` : t === 5 ? `maximum` : `falling`;
        return {
          labor: t,
          marginalProduct: i.marginalProduct,
          averageProduct: i.averageProduct,
          phase: a,
          averageProductDirection: o,
        };
      }));
  }))();
}
export { i as a, o as i, n, a as r, t };
//# sourceMappingURL=model-19940c6ab18e.js.map
