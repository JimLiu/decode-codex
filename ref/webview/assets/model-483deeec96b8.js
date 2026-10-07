import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `IONIC_BOND_FORMATION`),
      (n = `ionic-bond-formation-v2`),
      (r = {
        compound: {
          kind: `enum`,
          defaultValue: `sodium chloride`,
          allowedValues: [
            `sodium chloride`,
            `magnesium oxide`,
            `magnesium chloride`,
            `sodium oxide`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u;
function d() {
  return (d = e(() => {
    (a(),
      (o = {
        "sodium chloride": {
          anionCharge: -1,
          anionCount: 1,
          cationCharge: 1,
          cationCount: 1,
          formula: `NaCl`,
          metal: `Na`,
          metalValence: 1,
          nonmetal: `Cl`,
          nonmetalValence: 7,
          transferred: 1,
        },
        "magnesium oxide": {
          anionCharge: -2,
          anionCount: 1,
          cationCharge: 2,
          cationCount: 1,
          formula: `MgO`,
          metal: `Mg`,
          metalValence: 2,
          nonmetal: `O`,
          nonmetalValence: 6,
          transferred: 2,
        },
        "magnesium chloride": {
          anionCharge: -1,
          anionCount: 2,
          cationCharge: 2,
          cationCount: 1,
          formula: `MgCl₂`,
          metal: `Mg`,
          metalValence: 2,
          nonmetal: `Cl`,
          nonmetalValence: 7,
          transferred: 2,
        },
        "sodium oxide": {
          anionCharge: -2,
          anionCount: 1,
          cationCharge: 1,
          cationCount: 2,
          formula: `Na₂O`,
          metal: `Na`,
          metalValence: 1,
          nonmetal: `O`,
          nonmetalValence: 6,
          transferred: 2,
        },
      }),
      (s = i.parameters.compound.allowedValues),
      (c = i.parameters.compound.defaultValue),
      (l = () => ({ compound: c, stage: 1 })),
      (u = (e) => {
        let t = s.includes(e.compound ?? ``) ? e.compound : c,
          n = Math.min(
            2,
            Math.max(0, Math.round(Number.isFinite(e.stage) ? e.stage : 1)),
          );
        return { ...o[t], compound: t, stage: n };
      }));
  }))();
}
export { i as a, a as i, l as n, d as r, u as t };
//# sourceMappingURL=model-483deeec96b8.js.map
