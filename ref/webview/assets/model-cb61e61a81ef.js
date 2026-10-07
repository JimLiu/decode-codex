import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PRESBYOPIA`),
      (n = `presbyopia-v3`),
      (r = {
        condition: {
          kind: `enum`,
          defaultValue: `presbyopia`,
          allowedValues: [`typical`, `presbyopia`],
        },
        objectDistanceCentimeters: {
          kind: `number`,
          defaultValue: 35,
          min: 25,
          max: 200,
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    (a(),
      (o = i.parameters.condition.allowedValues),
      (s = { min: 0, max: o.length - 1, step: 1 }),
      (c = {
        min: i.parameters.objectDistanceCentimeters.min,
        max: i.parameters.objectDistanceCentimeters.max,
        step: 5,
      }),
      (l = {
        condition: i.parameters.condition.defaultValue,
        objectDistanceCentimeters:
          i.parameters.objectDistanceCentimeters.defaultValue,
      }),
      (u = (e, t, n) => Math.min(Math.max(e, t), n)),
      (d = 1.25),
      (f = 12),
      (p = (e) => ({
        condition: o.includes(e.condition) ? e.condition : l.condition,
        objectDistanceCentimeters: Number.isFinite(e.objectDistanceCentimeters)
          ? u(e.objectDistanceCentimeters, c.min, c.max)
          : l.objectDistanceCentimeters,
      })),
      (m = (e) => (e <= 55 ? `near` : e >= 135 ? `far` : `middle`)),
      (h = (e) => {
        let t = p(e),
          n = t.condition,
          r = 100 / t.objectDistanceCentimeters,
          i = 100 / c.max,
          a = 100 / c.min,
          o = n === `typical` ? r : Math.min(r, d),
          s = u((o - i) / (a - i), 0, 1),
          l = (r - o) * f,
          h = l < 2.5;
        return {
          safeValues: t,
          condition: n,
          accommodationDemandDiopters: r,
          availableAccommodationDiopters: o,
          lensBulge: 7 + s * 15,
          focusOffset: l,
          retinalSpread: 1.5 + l * 0.16,
          blurAmount: u(l / 8, 0, 2.4),
          isClear: h,
          distanceCategory: m(t.objectDistanceCentimeters),
        };
      }));
  }))();
}
export {
  h as a,
  a as c,
  o as i,
  i as l,
  l as n,
  g as o,
  c as r,
  p as s,
  s as t,
};
//# sourceMappingURL=model-cb61e61a81ef.js.map
