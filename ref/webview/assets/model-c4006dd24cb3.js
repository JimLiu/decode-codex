import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a, o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    ((t = { demand_shift: 12 }),
      (n = { defaultValue: 12, min: -35, max: 35, step: 0.5 }),
      (r = 81),
      (i = -0.72),
      (a = 20),
      (o = 0.5),
      (s = (e) => ({
        demand_shift:
          typeof e.demand_shift == `number` && Number.isFinite(e.demand_shift)
            ? Math.min(n.max, Math.max(n.min, e.demand_shift))
            : n.defaultValue,
      })),
      (c = (e) => (e > 0 ? `positive` : e < 0 ? `negative` : `none`)),
      (l = (e) => {
        let t = (r + e - a) / 1.22;
        return { x: t, y: a + o * t };
      }),
      (u = (e) => {
        let { demand_shift: t } = s(e),
          n = c(t),
          r = l(0),
          i = l(t),
          a = p.lrasX,
          o = i.x - a;
        return {
          direction: n,
          demandShift: t,
          initialEquilibrium: r,
          newEquilibrium: i,
          potentialOutput: a,
          outputGap: o,
          gapType:
            Math.abs(o) < 0.001
              ? `none`
              : o > 0
                ? `inflationary`
                : `recessionary`,
        };
      }),
      (d = (e, t = 0) => r + t + i * e),
      (f = (e) => a + o * e),
      (p = {
        xMin: 0,
        xMax: 100,
        yMin: 0,
        yMax: 100,
        curveXMin: 12,
        curveXMax: 88,
        lrasX: 50,
      }),
      (m = (e = 0) => {
        let t = r + e,
          n = Math.max(p.curveXMin, (t - p.yMax) / 0.72),
          i = Math.min(p.curveXMax, (t - p.yMin) / 0.72);
        return { from: { x: n, y: d(n, e) }, to: { x: i, y: d(i, e) } };
      }));
  }))();
}
export { f as a, s as c, m as i, n, h as o, p as r, u as s, t };
//# sourceMappingURL=model-c4006dd24cb3.js.map
