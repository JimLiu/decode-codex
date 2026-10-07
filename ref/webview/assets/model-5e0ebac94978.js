import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MULTIPLICATION_AS_REPEATED_ADDITION`),
      (n = `multiplication-as-repeated-addition-v1`),
      (r = {
        groupCount: { kind: `integer`, defaultValue: 4, min: 1, max: 6 },
        itemsPerGroup: { kind: `integer`, defaultValue: 3, min: 1, max: 6 },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = {
        min: i.parameters.groupCount.min,
        max: i.parameters.groupCount.max,
        step: 1,
        defaultValue: i.parameters.groupCount.defaultValue,
      }),
      (s = {
        min: i.parameters.itemsPerGroup.min,
        max: i.parameters.itemsPerGroup.max,
        step: 1,
        defaultValue: i.parameters.itemsPerGroup.defaultValue,
      }),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e, t, n, r) =>
        Number.isFinite(e) ? c(Math.round(e ?? t), n, r) : t),
      (u = (e) => ({
        groupCount: l(e.groupCount, o.defaultValue, o.min, o.max),
        itemsPerGroup: l(e.itemsPerGroup, s.defaultValue, s.min, s.max),
      })),
      (d = (e) => {
        let t = u(e),
          { groupCount: n, itemsPerGroup: r } = t,
          i = Array.from({ length: n }, () => r),
          a = n * r;
        return {
          safeValues: t,
          total: a,
          relationshipLatex: `${i.join(` + `)} = ${n} \\times ${r} = ${a}`,
        };
      }));
  }))();
}
export { u as a, f as i, s as n, a as o, d as r, i as s, o as t };
//# sourceMappingURL=model-5e0ebac94978.js.map
