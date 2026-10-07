import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `LATITUDE_LONGITUDE`),
      (n = `latitude-longitude-v2`),
      (r = {
        latitude: { kind: `integer`, defaultValue: 30, min: -90, max: 90 },
        longitude: { kind: `integer`, defaultValue: 45, min: -180, max: 180 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = { ...i.parameters.latitude, step: 1 }),
      (s = { ...i.parameters.longitude, step: 1 }),
      (c = { centerX: 180, centerY: 130, radius: 96 }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e, t) => {
        let n = Number.isFinite(e) ? e : t.defaultValue;
        return l(Math.round(n), t.min, t.max);
      }),
      (d = (e) => ({
        latitude: u(e.latitude, o),
        longitude: u(e.longitude, s),
      })),
      (f = (e) => (e * Math.PI) / 180),
      (p = (e) => e / 2),
      (m = ({ latitude: e, longitude: t, viewCenterLongitude: n }) => {
        let r = f(e),
          i = f(t - n),
          a = c.radius * Math.cos(r);
        return {
          x: c.centerX + a * Math.sin(i),
          y: c.centerY - c.radius * Math.sin(r),
        };
      }),
      (h = (e, t) =>
        Array.from({ length: 61 }, (n, r) =>
          m({ latitude: -90 + r * 3, longitude: e, viewCenterLongitude: t }),
        )),
      (g = (e) => {
        let t = f(e),
          n = c.radius * Math.cos(t),
          r = c.centerY - c.radius * Math.sin(t);
        return [
          { x: c.centerX - n, y: r },
          { x: c.centerX + n, y: r },
        ];
      }),
      (_ = (e) => Math.abs(e) === 90));
  }))();
}
export {
  g as a,
  _ as c,
  a as d,
  i as f,
  h as i,
  m as l,
  o as n,
  p as o,
  s as r,
  v as s,
  c as t,
  d as u,
};
//# sourceMappingURL=model-fe09a72207e2.js.map
