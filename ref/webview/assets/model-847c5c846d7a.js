import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BACTERIAL_GROWTH_CURVE`),
      (n = `bacterial-growth-curve-v2`),
      (r = {
        generation_time_minutes: {
          kind: `number`,
          defaultValue: 30,
          min: 15,
          max: 90,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (a(),
      (o = i.parameters.generation_time_minutes),
      (s = 4),
      (c = 9),
      (l = 3),
      (u = 6),
      (d = 8),
      (f = 3),
      (p = Math.log10(2)),
      (m = 0.25),
      (h = (e, t) => (typeof e == `number` && Number.isFinite(e) ? e : t)),
      (g = (e) => {
        let t = (5 / p) * (e / 60),
          n = l + t,
          r = n + u,
          i = r + d;
        return { lagEnd: l, logEnd: n, stationaryEnd: r, end: i };
      }),
      (_ = { generation_time_minutes: o.defaultValue, selectedTimeHours: 7 }),
      (v = (e) => {
        let t = Math.min(
            o.max,
            Math.max(
              o.min,
              h(e.generation_time_minutes, _.generation_time_minutes),
            ),
          ),
          { end: n } = g(t);
        return {
          generation_time_minutes: t,
          selectedTimeHours: Math.min(
            n,
            Math.max(0, h(e.selectedTimeHours, _.selectedTimeHours)),
          ),
        };
      }),
      (y = (e, t, n = g(t)) =>
        e <= n.lagEnd
          ? s
          : e <= n.logEnd
            ? s + ((e - n.lagEnd) * 60 * p) / t
            : e <= n.stationaryEnd
              ? c
              : c - ((e - n.stationaryEnd) * f) / d),
      (b = (e) => {
        let t = v(e),
          n = g(t.generation_time_minutes),
          r = t.selectedTimeHours,
          i =
            r < n.lagEnd
              ? `lag`
              : r < n.logEnd
                ? `log`
                : r < n.stationaryEnd
                  ? `stationary`
                  : `death`,
          a =
            i === `log`
              ? (60 * p) / t.generation_time_minutes
              : i === `death`
                ? -3 / d
                : 0,
          o = Math.min(2.2, n.end / 7),
          s =
            i === `lag`
              ? 0
              : i === `log`
                ? n.lagEnd
                : i === `stationary`
                  ? n.logEnd
                  : n.stationaryEnd,
          c =
            i === `lag`
              ? n.lagEnd
              : i === `log`
                ? n.logEnd
                : i === `stationary`
                  ? n.stationaryEnd
                  : n.end,
          l = Math.max(s, Math.min(r - o / 2, c - o)),
          u = Math.min(c, l + o),
          f = y(r, t.generation_time_minutes, n);
        return {
          values: t,
          boundaries: n,
          phase: i,
          slope: a,
          logViableCount: f,
          tangentStart: { x: l, y: f + a * (l - r) },
          tangentEnd: { x: u, y: f + a * (u - r) },
        };
      }),
      (x = (e) => {
        let t = g(e);
        return [
          { x: 0, y: s },
          { x: t.lagEnd, y: s },
          { x: t.logEnd, y: c },
          { x: t.stationaryEnd, y: c },
          { x: t.end, y: 6 },
        ];
      }),
      (S = { min: 3.55, max: 11.05 }));
  }))();
}
export { x as a, i as c, b as i, S as n, C as o, m as r, a as s, _ as t };
//# sourceMappingURL=model-847c5c846d7a.js.map
