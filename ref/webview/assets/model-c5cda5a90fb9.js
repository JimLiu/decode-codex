import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i, a;
function o() {
  return (o = e(() => {
    ((t = `ENTHALPY`),
      (n = `enthalpy-v1`),
      (r = `\\Delta H = H_{\\mathrm{products}} - H_{\\mathrm{reactants}}`),
      (i = {
        enthalpyChangeKilojoules: {
          kind: `number`,
          defaultValue: -50,
          min: -100,
          max: 100,
        },
      }),
      (a = {
        type: t,
        version: 4,
        thumbnailAssetKey: n,
        canonicalFormula: r,
        parameters: i,
      }));
  }))();
}
var s, c, l, u;
function d() {
  return (d = e(() => {
    (o(),
      (s = { ...a.parameters.enthalpyChangeKilojoules, step: 5 }),
      (c = (e, t, n) => Math.min(Math.max(e, t), n)),
      (l = (e) => {
        let t = e.enthalpyChangeKilojoules;
        return {
          enthalpyChangeKilojoules:
            typeof t == `number` && Number.isFinite(t)
              ? c(t, s.min, s.max)
              : s.defaultValue,
        };
      }),
      (u = (e) => {
        let { enthalpyChangeKilojoules: t } = l(e);
        return {
          classification:
            t < 0 ? `exothermic` : t > 0 ? `endothermic` : `thermoneutral`,
          enthalpyChangeKilojoules: t,
          heatFlowDirection:
            t < 0
              ? `to-surroundings`
              : t > 0
                ? `into-reaction-system`
                : `no-net-heat-flow`,
          heatMagnitudeKilojoules: Math.abs(t),
          productRelativeEnergyKilojoules: 120 + t,
          reactantRelativeEnergyKilojoules: 120,
          transitionStateRelativeEnergyKilojoules: Math.max(120, 120 + t) + 65,
        };
      }));
  }))();
}
export { o as a, l as i, u as n, a as o, d as r, s as t };
//# sourceMappingURL=model-c5cda5a90fb9.js.map
