import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `BINARY_PLACE_VALUE`),
      (n = `binary-place-value-v1`),
      (r = {
        initial_value: { kind: `integer`, defaultValue: 45, min: 0, max: 255 },
      }),
      (i = { type: t, version: 3, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = i.parameters.initial_value),
      (s = [128, 64, 32, 16, 8, 4, 2, 1]),
      (c = (e) => {
        let t =
          typeof e == `number` && Number.isFinite(e)
            ? Math.round(e)
            : o.defaultValue;
        return Math.max(o.min, Math.min(o.max, t));
      }),
      (l = (e) => {
        let t = c(e),
          n = s.map((e) => +((t & e) === e));
        return {
          value: t,
          bits: n,
          binary: n.join(``),
          activePlaces: s.filter((e, t) => n[t] === 1),
        };
      }),
      (u = (e, t) => c(c(e) ^ t)),
      (d = (e, t = String) => {
        let n =
          e.activePlaces.length === 0
            ? t(0)
            : e.activePlaces.map(t).join(` + `);
        return `${e.binary}_{2} = ${n} = ${t(e.value)}_{10}`;
      }));
  }))();
}
export {
  f as a,
  a as c,
  d as i,
  i as l,
  s as n,
  c as o,
  l as r,
  u as s,
  o as t,
};
//# sourceMappingURL=model-e76cabbd5aab.js.map
