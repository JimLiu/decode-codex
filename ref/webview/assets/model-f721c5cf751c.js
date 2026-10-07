import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ECOLOGICAL_SUCCESSION_STAGES`),
      (n = `ecological-succession-stages-v2`),
      (r = {
        successionType: {
          kind: `enum`,
          defaultValue: `primary`,
          allowedValues: [`primary`, `secondary`],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (a(),
      (o = i.parameters.successionType),
      (s = { min: 0, max: 4, defaultValue: 0 }),
      (c = s.max - s.min + 1),
      (l = { successionType: o.defaultValue, stageIndex: s.defaultValue }),
      (u = [
        { key: `start`, soil: 0, biomass: 0, structure: 0, soilDepth: 0 },
        { key: `pioneers`, soil: 1, biomass: 1, structure: 1, soilDepth: 10 },
        { key: `grasses`, soil: 2, biomass: 2, structure: 2, soilDepth: 20 },
        { key: `shrubs`, soil: 3, biomass: 3, structure: 3, soilDepth: 30 },
        { key: `trees`, soil: 4, biomass: 4, structure: 4, soilDepth: 40 },
      ]),
      (d = [
        { key: `start`, soil: 3, biomass: 1, structure: 1, soilDepth: 30 },
        { key: `pioneers`, soil: 3, biomass: 1, structure: 2, soilDepth: 30 },
        { key: `grasses`, soil: 3, biomass: 2, structure: 2, soilDepth: 30 },
        { key: `shrubs`, soil: 4, biomass: 3, structure: 3, soilDepth: 40 },
        { key: `trees`, soil: 4, biomass: 4, structure: 4, soilDepth: 40 },
      ]),
      (f = { primary: u, secondary: d }),
      (p = (e, t, n) => Math.min(Math.max(e, t), n)),
      (m = (e) =>
        typeof e == `string` && o.allowedValues.includes(e)
          ? e
          : l.successionType),
      (h = (e) => {
        let t = typeof e == `number` ? e : NaN;
        return p(
          Number.isFinite(t) ? Math.round(t) : l.stageIndex,
          s.min,
          s.max,
        );
      }),
      (g = (e) => ({
        successionType: m(e.successionType),
        stageIndex: h(e.stageIndex),
      })),
      (_ = (e) => {
        let t = g(e);
        return { values: t, stage: f[t.successionType][t.stageIndex - s.min] };
      }));
  }))();
}
export { v as a, i as c, _ as i, c as n, g as o, s as r, a as s, l as t };
//# sourceMappingURL=model-f721c5cf751c.js.map
