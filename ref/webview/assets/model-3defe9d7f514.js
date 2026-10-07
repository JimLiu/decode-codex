import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r;
function i() {
  return (i = e(() => {
    ((t = [`generic R1 and R2`, `glycine and alanine`, `serine and valine`]),
      (n = (e) => t.some((t) => t === e)),
      (r = (e) => {
        let t = n(e.aminoAcidExample)
            ? e.aminoAcidExample
            : `generic R1 and R2`,
          r = Number.isFinite(e.linkageStage)
            ? Math.min(2, Math.max(0, Math.round(e.linkageStage)))
            : 0,
          i = r === 2 ? 3 : 2,
          a = r;
        return {
          aminoAcidExample: t,
          linkageStage: r,
          residueCount: i,
          peptideBonds: a,
          waterMolecules: a,
          sideChains: {
            "generic R1 and R2": [`R₁`, `R₂`, `R₁`],
            "glycine and alanine": [`H`, `CH₃`, `H`],
            "serine and valine": [`CH₂OH`, `CH(CH₃)₂`, `CH₂OH`],
          }[t],
        };
      }));
  }))();
}
export { r as n, i as r, t };
//# sourceMappingURL=model-3defe9d7f514.js.map
