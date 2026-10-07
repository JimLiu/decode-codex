import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `HALOGEN_REACTIVITY_TREND`),
      (n = `halogen-reactivity-trend-v1`),
      (r = {
        initial_halogen: {
          kind: `enum`,
          defaultValue: `chlorine`,
          allowedValues: [`chlorine`, `bromine`, `iodine`],
        },
        initial_halide: {
          kind: `enum`,
          defaultValue: `bromide`,
          allowedValues: [`chloride`, `bromide`, `iodide`],
        },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    if (
      (a(),
      (o = [`chlorine`, `bromine`, `iodine`]),
      (s = [`chloride`, `bromide`, `iodide`]),
      (c = (e) => typeof e == `string` && o.some((t) => t === e)),
      (l = (e) => typeof e == `string` && s.some((t) => t === e)),
      (u = i.parameters.initial_halogen.defaultValue),
      (d = i.parameters.initial_halide.defaultValue),
      !c(u) || !l(d))
    )
      throw Error(`Invalid default in halogen reactivity trend manifest`);
    ((f = { initial_halogen: u, initial_halide: d }),
      (p = { chlorine: `Cl`, bromine: `Br`, iodine: `I` }),
      (m = { chloride: `Cl`, bromide: `Br`, iodide: `I` }),
      (h = (e, t) => {
        let n = o.indexOf(e) < s.indexOf(t),
          r = n ? (t === `bromide` ? `bromine` : `iodine`) : null,
          i = p[e],
          a = m[t];
        return {
          halogen: e,
          halide: t,
          reacts: n,
          liberated: r,
          equation: n
            ? `\\mathrm{${i}}_2 + 2\\mathrm{${a}}^- \\rightarrow 2\\mathrm{${i}}^- + \\mathrm{${a}}_2`
            : null,
        };
      }),
      (g = (e) => {
        let t = c(e.initial_halogen) ? e.initial_halogen : f.initial_halogen,
          n = l(e.initial_halide) ? e.initial_halide : f.initial_halide,
          r = o.indexOf(t),
          i = s.indexOf(n),
          a = o.flatMap((e) => s.map((t) => h(e, t)));
        return {
          initial_halogen: t,
          initial_halide: n,
          halogenIndex: r,
          halideIndex: i,
          selected: a[r * s.length + i],
          cells: a,
        };
      }));
  }))();
}
export { g as a, _ as i, o as n, a as o, f as r, i as s, s as t };
//# sourceMappingURL=model-9811711de13c.js.map
