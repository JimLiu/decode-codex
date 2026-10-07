import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FATTY_ACID_SATURATION`),
      (n = `fatty-acid-saturation-v1`),
      (r = {
        doubleBonds: { kind: `integer`, defaultValue: 1, min: 0, max: 3 },
        temperatureCelsius: {
          kind: `number`,
          defaultValue: 20,
          min: 0,
          max: 50,
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    (a(),
      (o = { ...i.parameters.doubleBonds, step: 1 }),
      (s = { ...i.parameters.temperatureCelsius, step: 1 }),
      (c = { doubleBonds: o.defaultValue, temperatureCelsius: s.defaultValue }),
      (l = (e, t, n) => Math.min(Math.max(e, t), n)),
      (u = (e, t) => (Number.isFinite(e) ? e : t)),
      (d = (e) => ({
        doubleBonds: l(
          Math.round(u(e.doubleBonds, o.defaultValue)),
          o.min,
          o.max,
        ),
        temperatureCelsius: l(
          u(e.temperatureCelsius, s.defaultValue),
          s.min,
          s.max,
        ),
      })),
      (f = (e) =>
        e <= 0 ? `saturated` : e === 1 ? `monounsaturated` : `polyunsaturated`),
      (p = (e) => 36 - l(Math.round(e), 0, 3) * 12),
      (m = (e, t) => {
        let n = e - t;
        return n < -4 ? `solidLike` : n > 4 ? `liquidLike` : `softening`;
      }),
      (h = (e) => {
        let t = d(e),
          n = p(t.doubleBonds),
          r = m(t.temperatureCelsius, n),
          i = l(
            0.92 -
              t.doubleBonds * 0.23 -
              Math.max(t.temperatureCelsius - 10, 0) * 0.008,
            0.08,
            0.92,
          );
        return {
          safeValues: t,
          saturationClass: f(t.doubleBonds),
          transitionTemperature: n,
          materialState: r,
          packingScore: i,
          packingState: i >= 0.68 ? `tight` : `loose`,
        };
      }),
      (g = (e) => h({ doubleBonds: 0, temperatureCelsius: e })));
  }))();
}
export {
  g as a,
  a as c,
  h as i,
  i as l,
  o as n,
  _ as o,
  s as r,
  d as s,
  c as t,
};
//# sourceMappingURL=model-a41a580621d5.js.map
