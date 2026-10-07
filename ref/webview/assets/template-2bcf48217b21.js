import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, n, r, t as i } from "./adaptive-slider-field-38d0711e14bf.js";
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = `RECTANGULAR_PRISM_VOLUME`),
      (o = `rectangular-prism-volume-v1`),
      (s = `V = lwh`),
      (c = [`V = l \\times w \\times h`, `V = \\ell wh`]),
      (l = {
        length: { kind: `number`, defaultValue: 4, min: 1, max: 10 },
        width: { kind: `number`, defaultValue: 3, min: 1, max: 10 },
        height: { kind: `number`, defaultValue: 2, min: 1, max: 10 },
      }),
      (u = {
        type: a,
        version: 2,
        thumbnailAssetKey: o,
        canonicalFormula: s,
        canonicalFormulaAliases: c,
        parameters: l,
      }));
  }))();
}
var f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (n(),
      d(),
      (f = {
        label: `l`,
        min: 1,
        max: 10,
        step: 1,
        defaultValue: u.parameters.length.defaultValue,
        thumbnailDefaultValue: 6,
      }),
      (p = {
        label: `w`,
        min: 1,
        max: 10,
        step: 1,
        defaultValue: u.parameters.width.defaultValue,
        thumbnailDefaultValue: 4,
      }),
      (m = {
        label: `h`,
        min: 1,
        max: 10,
        step: 1,
        defaultValue: u.parameters.height.defaultValue,
        thumbnailDefaultValue: 3,
      }),
      (h = u.parameters.length),
      (g = u.parameters.width),
      (_ = u.parameters.height),
      (v = { baseMin: f.min, baseMax: f.max, step: f.step }),
      (y = { baseMin: p.min, baseMax: p.max, step: p.step }),
      (b = { baseMin: m.min, baseMax: m.max, step: m.step }),
      (x = (e, t, n) => i(e, t, n)),
      (S = (e) => {
        let n = t(e.length, h),
          i = t(e.width, g),
          a = t(e.height, _);
        return {
          length: n,
          lengthBounds: r({
            allowed: h,
            bounds: e.lengthBounds,
            control: v,
            value: n,
          }),
          width: i,
          widthBounds: r({
            allowed: g,
            bounds: e.widthBounds,
            control: y,
            value: i,
          }),
          height: a,
          heightBounds: r({
            allowed: _,
            bounds: e.heightBounds,
            control: b,
            value: a,
          }),
        };
      }),
      (C = {
        properties: {
          length: f,
          lengthBounds: {
            defaultValue: x(f.defaultValue, v, h),
            thumbnailDefaultValue: x(f.thumbnailDefaultValue, v, h),
          },
          width: p,
          widthBounds: {
            defaultValue: x(p.defaultValue, y, g),
            thumbnailDefaultValue: x(p.thumbnailDefaultValue, y, g),
          },
          height: m,
          heightBounds: {
            defaultValue: x(m.defaultValue, b, _),
            thumbnailDefaultValue: x(m.thumbnailDefaultValue, b, _),
          },
        },
      }));
  }))();
}
export {
  v as a,
  g as c,
  w as d,
  S as f,
  h as i,
  y as l,
  u as m,
  b as n,
  f as o,
  d as p,
  m as r,
  C as s,
  _ as t,
  p as u,
};
//# sourceMappingURL=template-2bcf48217b21.js.map
