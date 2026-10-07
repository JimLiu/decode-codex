import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ABO_RH_BLOOD_TYPING`),
      (n = `abo-rh-blood-typing-v2`),
      (r = {
        initial_blood_type: {
          kind: `enum`,
          defaultValue: `A+`,
          allowedValues: [`O-`, `O+`, `A-`, `A+`, `B-`, `B+`, `AB-`, `AB+`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h;
function g() {
  return (g = e(() => {
    if (
      (a(),
      (o = (e) =>
        typeof e == `string` &&
        i.parameters.initial_blood_type.allowedValues.some((t) => t === e)),
      (s = i.parameters.initial_blood_type.defaultValue),
      !o(s))
    )
      throw Error(`Invalid default blood type in ABO/Rh blood typing manifest`);
    ((c = { initial_blood_type: s }),
      (l = i.parameters.initial_blood_type.allowedValues.filter(o)),
      (u = [`O`, `A`, `B`, `AB`]),
      (d = [`-`, `+`]),
      (f = (e) => {
        let t = e.endsWith(`+`),
          n = e.startsWith(`AB`)
            ? `AB`
            : e.startsWith(`A`)
              ? `A`
              : e.startsWith(`B`)
                ? `B`
                : `O`;
        return {
          bloodType: e,
          antiA: n === `A` || n === `AB`,
          antiB: n === `B` || n === `AB`,
          antiD: t,
        };
      }),
      (p = l.map(f)),
      (m = (e) => {
        let t = o(e.initial_blood_type)
            ? e.initial_blood_type
            : c.initial_blood_type,
          n = f(t);
        return {
          initial_blood_type: t,
          abo: t.startsWith(`AB`)
            ? `AB`
            : t.startsWith(`A`)
              ? `A`
              : t.startsWith(`B`)
                ? `B`
                : `O`,
          rh: t.endsWith(`+`) ? `+` : `-`,
          ...n,
          rows: p,
          activeRowIndex: l.indexOf(t),
        };
      }),
      (h = (e, t) => `${e}${t}`));
  }))();
}
export { g as a, i as c, h as i, u as n, m as o, d as r, a as s, c as t };
//# sourceMappingURL=model-20fa5aabbc94.js.map
