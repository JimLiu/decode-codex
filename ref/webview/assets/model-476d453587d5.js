import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s;
function c() {
  return (c = e(() => {
    ((t = { defaultValue: 0, min: -2, max: 2, step: 0.1 }),
      (n = { xMin: 0, xMax: 10, yMin: 0, yMax: 10 }),
      (r = { demand_pressure: t.defaultValue }),
      (i = (e) => ({
        demand_pressure:
          typeof e.demand_pressure == `number` &&
          Number.isFinite(e.demand_pressure)
            ? Math.min(t.max, Math.max(t.min, e.demand_pressure))
            : t.defaultValue,
      })),
      (a = [
        { x: 1.8, y: 8.4 },
        { x: 2.4, y: 7.7 },
        { x: 3, y: 7 },
        { x: 4, y: 5.9 },
        { x: 5, y: 5 },
        { x: 6, y: 4.1 },
        { x: 7, y: 3 },
        { x: 7.6, y: 2.3 },
        { x: 8.2, y: 1.7 },
      ]),
      (o = (e) => {
        let t = a.findIndex((t) => t.x >= e),
          n = a[Math.max(1, t)],
          r = a[Math.max(0, t - 1)],
          i = (e - r.x) / Math.max(1e-4, n.x - r.x);
        return r.y + i * (n.y - r.y);
      }),
      (s = (e) => {
        let { demand_pressure: t } = i(e),
          n = 5 - t;
        return {
          condition: t > 0 ? `stronger` : t < 0 ? `weaker` : `balanced`,
          unemploymentRate: n,
          inflationRate: o(n),
        };
      }));
  }))();
}
export { s as a, a as i, t as n, c as o, n as r, i as s, r as t };
//# sourceMappingURL=model-476d453587d5.js.map
