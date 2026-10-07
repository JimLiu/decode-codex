import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `PLANT_LIFE_CYCLE`),
      (n = `plant-life-cycle-v2`),
      (r = {
        initial_stage: {
          kind: `enum`,
          defaultValue: `germination`,
          allowedValues: [
            `germination`,
            `seedling`,
            `mature flowering plant`,
            `pollination`,
            `seed formation`,
            `seed dispersal`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = (e) =>
        e === `germination` ||
        e === `seedling` ||
        e === `mature flowering plant` ||
        e === `pollination` ||
        e === `seed formation` ||
        e === `seed dispersal`),
      (s = i.parameters.initial_stage.allowedValues.filter(o)),
      (c = o(i.parameters.initial_stage.defaultValue)
        ? i.parameters.initial_stage.defaultValue
        : `germination`),
      (l = (e) => ({
        initial_stage: s.includes(e.initial_stage) ? e.initial_stage : c,
      })),
      (u = (e) => s.indexOf(e)),
      (d = (e) =>
        s[Math.max(0, Math.min(s.length - 1, Math.round(e) - 1))] ?? c));
  }))();
}
export { f as a, i as c, u as i, s as n, l as o, d as r, a as s, c as t };
//# sourceMappingURL=model-9badbb3726c5.js.map
