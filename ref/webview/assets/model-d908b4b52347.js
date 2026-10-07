import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `MHC_I_VS_MHC_II_PRESENTATION`),
      (n = `mhc-i-vs-mhc-ii-presentation-v2`),
      (r = {
        initial_pathway: {
          kind: `enum`,
          defaultValue: `MHC I (endogenous)`,
          allowedValues: [`MHC I (endogenous)`, `MHC II (exogenous)`],
        },
      }),
      (i = { type: t, version: 1, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l, u, d;
function f() {
  return (f = e(() => {
    (a(),
      (o = i.parameters.initial_pathway.allowedValues),
      (s = {
        min: 0,
        max: o.length - 1,
        step: 1,
        defaultValue: i.parameters.initial_pathway.defaultValue,
      }),
      (c = { min: 0, max: 3, step: 1, defaultValue: 0 }),
      (l = (e) => Math.max(0, o.indexOf(e))),
      (u = (e) =>
        o[Math.min(Math.max(Math.round(e), s.min), s.max)] ?? s.defaultValue),
      (d = (e) => {
        let t = Number.isFinite(e.stage)
          ? Math.round(e.stage ?? c.defaultValue)
          : c.defaultValue;
        return {
          initial_pathway: o.includes(e.initial_pathway ?? ``)
            ? e.initial_pathway
            : s.defaultValue,
          stage: Math.min(Math.max(t, c.min), c.max),
        };
      }));
  }))();
}
export { f as a, i as c, l as i, c as n, d as o, u as r, a as s, s as t };
//# sourceMappingURL=model-d908b4b52347.js.map
