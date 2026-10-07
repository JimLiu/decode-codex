import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { i as t, n, r, t as i } from "./adaptive-slider-field-38d0711e14bf.js";
var a, o, s, c, l, u;
function d() {
  return (d = e(() => {
    ((a = `VOLUME_CUBE`),
      (o = `volume-cube-v2`),
      (s = `V = s^3`),
      (c = [`V = a^3`, `s^3`]),
      (l = {
        sideLength: { kind: `number`, defaultValue: 3, min: 0.01, max: 1e4 },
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
var f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      d(),
      (f = {
        label: `s`,
        min: 1,
        max: 10,
        step: 1,
        defaultValue: 3,
        thumbnailDefaultValue: 3,
      }),
      (p = u.parameters.sideLength),
      (m = { baseMin: f.min, baseMax: f.max, step: f.step }),
      (h = (e) => i(e, m, p)),
      (g = (e) => {
        let n = t(e.sideLength, p);
        return {
          sideLength: n,
          sideLengthBounds: r({
            allowed: p,
            bounds: e.sideLengthBounds,
            control: m,
            value: n,
          }),
        };
      }),
      (_ = {
        properties: {
          sideLength: f,
          sideLengthBounds: {
            defaultValue: h(f.defaultValue),
            thumbnailDefaultValue: h(f.thumbnailDefaultValue),
          },
        },
      }));
  }))();
}
export { v as a, u as c, _ as i, f as n, g as o, m as r, d as s, p as t };
//# sourceMappingURL=template-3accb3ed8f85.js.map
