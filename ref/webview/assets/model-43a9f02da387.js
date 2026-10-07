import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `DENSITY_DEPENDENCE`),
      (n = `density-dependence-v1`),
      (r = {
        carrying_capacity: {
          kind: `integer`,
          defaultValue: 100,
          min: 40,
          max: 200,
        },
        intrinsic_growth_rate: {
          kind: `number`,
          defaultValue: 0.4,
          min: 0.1,
          max: 0.8,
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
        defaultValue: i.parameters.carrying_capacity.defaultValue,
        min: i.parameters.carrying_capacity.min,
        max: i.parameters.carrying_capacity.max,
        step: 1,
      }),
      (s = {
        defaultValue: i.parameters.intrinsic_growth_rate.defaultValue,
        min: i.parameters.intrinsic_growth_rate.min,
        max: i.parameters.intrinsic_growth_rate.max,
        step: 0.01,
      }),
      (c = (e, t, n) => Math.min(n, Math.max(t, e))),
      (l = (e) => {
        let t = Number.isFinite(e.carrying_capacity)
          ? c(Math.round(e.carrying_capacity), o.min, o.max)
          : o.defaultValue;
        return {
          carrying_capacity: t,
          intrinsic_growth_rate: Number.isFinite(e.intrinsic_growth_rate)
            ? c(e.intrinsic_growth_rate, s.min, s.max)
            : s.defaultValue,
          current_density: Number.isFinite(e.current_density)
            ? c(e.current_density, 1, t * 2)
            : t * 0.6,
        };
      }),
      (u = (e) => {
        let t = l(e),
          n = t.carrying_capacity,
          r = t.intrinsic_growth_rate,
          i = t.current_density,
          a = r * (1 - i / n);
        return {
          carryingCapacity: n,
          intrinsicGrowthRate: r,
          currentDensity: i,
          densityDependentRate: a,
          densityIndependentRate: r * 0.65,
          state:
            Math.abs(a) < 1e-9 ? `stable` : a > 0 ? `growing` : `declining`,
        };
      }));
  }))();
}
export { l as a, d as i, s as n, a as o, u as r, i as s, o as t };
//# sourceMappingURL=model-43a9f02da387.js.map
