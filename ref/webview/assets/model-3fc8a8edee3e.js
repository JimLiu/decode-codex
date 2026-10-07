import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DISTANCE_TRAVELED_VS_DISPLACEMENT`),
      (n = `distance-traveled-vs-displacement-v1`),
      (r = {
        route: {
          kind: `enum`,
          defaultValue: `detour`,
          allowedValues: [`direct`, `detour`, `round_trip`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (a(),
      (o = { defaultValue: 100, min: 0, max: 100, step: 1 }),
      (s = { x: 70, y: 55 }),
      (c = { x: 210, y: 225 }),
      (l = 0.05),
      (u = 0.05),
      (d = i.parameters.route),
      (f = {
        direct: { points: [s, c] },
        detour: {
          points: [
            s,
            { x: 120, y: 55 },
            { x: 120, y: 120 },
            { x: 175, y: 120 },
            { x: 175, y: 170 },
            c,
          ],
        },
        round_trip: {
          points: [
            s,
            { x: 70, y: 220 },
            { x: 210, y: 220 },
            { x: 210, y: 55 },
            s,
          ],
        },
      }),
      (p = (e) => e === `direct` || e === `detour` || e === `round_trip`),
      (m = d.allowedValues.filter(p)),
      (h = p(d.defaultValue) ? d.defaultValue : (m[0] ?? `detour`)),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e) => {
        let t =
          typeof e.progressPercent == `number` &&
          Number.isFinite(e.progressPercent)
            ? e.progressPercent
            : o.defaultValue;
        return {
          route: e.route && m.includes(e.route) ? e.route : h,
          progressPercent: Math.round(g(t, o.min, o.max)),
        };
      }),
      (v = (e, t) => Math.hypot(t.x - e.x, t.y - e.y)),
      (y = (e) =>
        e.points.slice(0, -1).map((t, n) => {
          let r = e.points[n + 1];
          return { from: t, to: r, length: v(t, r) };
        })),
      (b = (e, t) => {
        let n = y(e),
          r = n.reduce((e, t) => e + t.length, 0);
        if (t <= o.min)
          return {
            completedPoints: [e.points[0]],
            currentPoint: e.points[0],
            displacementMagnitude: 0,
            remainingPoints: [...e.points],
            traveledLength: 0,
          };
        if (t >= o.max) {
          let t = e.points[e.points.length - 1];
          return {
            completedPoints: [...e.points],
            currentPoint: t,
            displacementMagnitude: v(e.points[0], t),
            remainingPoints: [],
            traveledLength: r,
          };
        }
        let i = (t / 100) * r,
          a = i,
          s = [e.points[0]],
          c = [],
          l = e.points[0];
        for (let [e, t] of n.entries()) {
          if (a >= t.length) {
            (s.push(t.to), (l = t.to), (a -= t.length));
            continue;
          }
          let r = t.length === 0 ? 0 : a / t.length;
          ((l = {
            x: t.from.x + (t.to.x - t.from.x) * r,
            y: t.from.y + (t.to.y - t.from.y) * r,
          }),
            r > 0 && s.push(l),
            (c = [l, ...n.slice(e).map((e) => e.to)]));
          break;
        }
        return {
          completedPoints: s,
          currentPoint: l,
          displacementMagnitude: v(e.points[0], l),
          remainingPoints: c,
          traveledLength: i,
        };
      }),
      (x = ({
        distanceMeters: e,
        displacementMeters: t,
        progressPercent: n,
      }) =>
        n === o.min
          ? `bothZero`
          : t < u && e > u
            ? `returned`
            : Math.abs(e - t) < u
              ? `equal`
              : `greater`),
      (S = (e) => {
        let t = _(e),
          n = f[t.route],
          r = b(n, t.progressPercent),
          i = r.traveledLength * l,
          a = r.displacementMagnitude * l;
        return {
          distanceMeters: i,
          displacementMeters: a,
          geometry: r,
          relationship: x({
            distanceMeters: i,
            displacementMeters: a,
            progressPercent: t.progressPercent,
          }),
          values: t,
        };
      }));
  }))();
}
export {
  s as a,
  _ as c,
  m as i,
  a as l,
  c as n,
  S as o,
  o as r,
  C as s,
  h as t,
  i as u,
};
//# sourceMappingURL=model-3fc8a8edee3e.js.map
