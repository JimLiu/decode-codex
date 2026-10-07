import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ADDING_INTEGERS`),
      (n = `adding-integers-v1`),
      (r = {
        firstAddend: { kind: `integer`, defaultValue: 3, min: 1, max: 12 },
        secondAddend: { kind: `integer`, defaultValue: 6, min: 1, max: 12 },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m;
function h() {
  return (h = e(() => {
    (a(),
      (o = i.parameters.firstAddend),
      (s = i.parameters.secondAddend),
      (c = { defaultValue: o.defaultValue, min: o.min, max: o.max, step: 1 }),
      (l = { defaultValue: s.defaultValue, min: s.min, max: s.max, step: 1 }),
      (u = c.max + l.max + 1),
      (d = (e, t, n) => Math.min(Math.max(e, t), n)),
      (f = (e, t, n, r) =>
        Number.isFinite(e) ? d(Math.round(e ?? t), n, r) : t),
      (p = (e) => ({
        firstAddend: f(e.firstAddend, c.defaultValue, c.min, c.max),
        secondAddend: f(e.secondAddend, l.defaultValue, l.min, l.max),
      })),
      (m = (e) => {
        let t = p(e),
          n = t.firstAddend + t.secondAddend,
          r = Array.from(
            { length: t.secondAddend + 1 },
            (e, n) => t.firstAddend + n,
          );
        return { ...t, sum: n, positions: r };
      }));
  }))();
}
export { h as a, i as c, m as i, u as n, p as o, l as r, a as s, c as t };
//# sourceMappingURL=model-1ff2e69cbdc9.js.map
