import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `FERMENTATION`),
      (n = `fermentation-v1`),
      (r = {
        fermentation_type: {
          kind: `enum`,
          defaultValue: `lactic acid`,
          allowedValues: [`lactic acid`, `alcohol`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = i.parameters.fermentation_type),
      (s = {
        min: 0,
        max: o.allowedValues.length - 1,
        step: 1,
        defaultValue: o.defaultValue === `alcohol` ? `alcohol` : `lactic acid`,
      }),
      (c = (e) => ({
        fermentation_type:
          e.fermentation_type === `alcohol` ||
          e.fermentation_type === `lactic acid`
            ? e.fermentation_type
            : s.defaultValue,
      })),
      (l = (e) => +(e === `alcohol`)),
      (u = (e) => (e >= 0.5 ? `alcohol` : `lactic acid`)));
  }))();
}
export { c as a, d as i, u as n, a as o, l as r, i as s, s as t };
//# sourceMappingURL=model-e9d1e1169b7a.js.map
