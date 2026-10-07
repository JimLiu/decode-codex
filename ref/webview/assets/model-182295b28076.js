import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `LRAS`),
      (n = `lras-v1`),
      (r = {
        capacity_change_percent: {
          kind: `number`,
          defaultValue: 15,
          min: -35,
          max: 35,
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = { ...i.parameters.capacity_change_percent, step: 1 }),
      (s = { capacity_change_percent: o.defaultValue }),
      (c = (e) => ({
        capacity_change_percent:
          typeof e.capacity_change_percent == `number` &&
          Number.isFinite(e.capacity_change_percent)
            ? Math.min(o.max, Math.max(o.min, e.capacity_change_percent))
            : s.capacity_change_percent,
      })),
      (l = (e) => {
        let t = c(e),
          n = t.capacity_change_percent > 0,
          r = t.capacity_change_percent < 0;
        return {
          safeValues: t,
          originalPotentialOutput: 5,
          shiftedPotentialOutput: 5 * (1 + t.capacity_change_percent / 100),
          direction: n ? `right` : r ? `left` : `unchanged`,
          outcome: n ? `higher` : r ? `lower` : `unchanged`,
        };
      }));
  }))();
}
export { a, u as i, s as n, i as o, l as r, o as t };
//# sourceMappingURL=model-182295b28076.js.map
