import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ISLAND_BIOGEOGRAPHY`),
      (n = `island-biogeography-v1`),
      (r = {
        island_area: {
          kind: `enum`,
          defaultValue: `large`,
          allowedValues: [`small`, `large`],
        },
        isolation: {
          kind: `enum`,
          defaultValue: `near`,
          allowedValues: [`near`, `far`],
        },
      }),
      (i = { type: t, version: 4, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = { near: 90, far: 50 }),
      (s = { small: 90, large: 40 }),
      (c = {
        island_area: i.parameters.island_area.defaultValue,
        isolation: i.parameters.isolation.defaultValue,
      }),
      (l = (e) => ({
        island_area:
          e.island_area === `small` || e.island_area === `large`
            ? e.island_area
            : c.island_area,
        isolation:
          e.isolation === `near` || e.isolation === `far`
            ? e.isolation
            : c.isolation,
      })),
      (u = (e) => {
        let t = l(e),
          n = o[t.isolation],
          r = s[t.island_area],
          i = (100 * n) / (n + r),
          a = (n * r) / (n + r);
        return {
          ...t,
          immigrationMax: n,
          extinctionMax: r,
          richness: i,
          turnover: a,
        };
      }),
      (d = (e, t) => u({ island_area: e, isolation: t })));
  }))();
}
export { d as a, i as c, u as i, s as n, f as o, o as r, a as s, c as t };
//# sourceMappingURL=model-a8957b9529f0.js.map
