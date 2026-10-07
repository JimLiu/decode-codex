import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PROJECTILE_MOTION`),
      (n = `projectile-motion-v1`),
      (r = {
        initialSpeedMetersPerSecond: {
          kind: `number`,
          defaultValue: 18,
          min: 12,
          max: 25,
        },
        launchAngleDegrees: {
          kind: `number`,
          defaultValue: 45,
          min: 25,
          max: 65,
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _, v, y;
function b() {
  return (b = e(() => {
    (a(),
      (o = 9.8),
      (s = { ...i.parameters.initialSpeedMetersPerSecond, step: 1 }),
      (c = { ...i.parameters.launchAngleDegrees, step: 1 }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = {
        initialSpeedMetersPerSecond: s.defaultValue,
        launchAngleDegrees: c.defaultValue,
      }),
      (d = (l(45, c.min, c.max) * Math.PI) / 180),
      (f = (s.max ** 2 * Math.sin(2 * d)) / o),
      (p = (s.max * Math.sin((c.max * Math.PI) / 180)) ** 2 / (2 * o)),
      (m = { xMax: Math.ceil(f / 10) * 10, yMax: Math.ceil(p / 8) * 8 }),
      (h = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return l(n, t.min, t.max);
      }),
      (g = (e) => ({
        initialSpeedMetersPerSecond: h(e.initialSpeedMetersPerSecond, s),
        launchAngleDegrees: h(e.launchAngleDegrees, c),
      })),
      (_ = (e) => {
        let t = g(e),
          n = (t.launchAngleDegrees * Math.PI) / 180,
          r = t.initialSpeedMetersPerSecond * Math.cos(n),
          i = t.initialSpeedMetersPerSecond * Math.sin(n),
          a = (2 * i) / o;
        return {
          ...t,
          angleRadians: n,
          horizontalVelocity: r,
          initialVerticalVelocity: i,
          flightTime: a,
          maxHeight: i ** 2 / (2 * o),
          range: r * a,
        };
      }),
      (v = (e, t) => {
        let n = l(t, 0, e.flightTime);
        return {
          time: n,
          x: e.horizontalVelocity * n,
          y: Math.max(0, e.initialVerticalVelocity * n - 0.5 * o * n ** 2),
          verticalVelocity: e.initialVerticalVelocity - o * n,
        };
      }),
      (y = (e, t) => {
        let n = Math.max(2, Math.round(t));
        return Array.from({ length: n }, (t, r) =>
          v(e, (e.flightTime * r) / (n - 1)),
        );
      }));
  }))();
}
export {
  m as a,
  b as c,
  a as d,
  i as f,
  s as i,
  g as l,
  u as n,
  y as o,
  o as r,
  v as s,
  c as t,
  _ as u,
};
//# sourceMappingURL=model-7239f4550c95.js.map
