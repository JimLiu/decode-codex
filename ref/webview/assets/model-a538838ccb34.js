import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `CATHODIC_PROTECTION`),
      (n = `cathodic-protection-v1`),
      (r = {
        anode_material: {
          kind: `enum`,
          defaultValue: `magnesium`,
          allowedValues: [`magnesium`, `zinc`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = (e) => e === `magnesium` || e === `zinc`),
      (s = o(i.parameters.anode_material.defaultValue)
        ? i.parameters.anode_material.defaultValue
        : `magnesium`),
      (c = { min: 0, max: 2, step: 1 }),
      (l = (e) => ({
        anode_material: o(e.anode_material) ? e.anode_material : s,
        stage: Number.isFinite(e.stage)
          ? Math.min(c.max, Math.max(c.min, Math.round(e.stage ?? 1)))
          : 1,
      })),
      (u = (e) => {
        let t = l(e),
          n = t.anode_material === `magnesium` ? `Mg` : `Zn`,
          r = t.stage > 0,
          i = t.stage === 2;
        return {
          ...t,
          symbol: n,
          connected: r,
          afterUse: i,
          anodeHeight: i ? 72 : 124,
          ionCount: r ? (i ? 6 : 3) : 0,
          oxidation: `\\mathrm{${n}(s)\\rightarrow ${n}^{2+}(aq)+2e^-}`,
          reduction: `\\mathrm{O_2+2H_2O+4e^-\\rightarrow4OH^-}`,
        };
      }));
  }))();
}
export { a, o as i, u as n, i as o, d as r, c as t };
//# sourceMappingURL=model-a538838ccb34.js.map
