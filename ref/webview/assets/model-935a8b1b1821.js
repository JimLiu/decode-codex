import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = [`generic-ha-b`, `hcl-water`, `water-ammonia`, `acetic-acid-water`]),
      (n = (e) => t.some((t) => t === e)),
      (r = {
        "generic-ha-b": {
          acid: `\\mathrm{A{-}H}`,
          base: `{:}\\mathrm{B}`,
          conjugateBase: `\\mathrm{A^-}`,
          conjugateAcid: `\\mathrm{H{-}B^+}`,
        },
        "hcl-water": {
          acid: `\\mathrm{Cl{-}H}`,
          base: `{:}\\mathrm{OH_2}`,
          conjugateBase: `\\mathrm{Cl^-}`,
          conjugateAcid: `\\mathrm{H_3O^+}`,
        },
        "water-ammonia": {
          acid: `\\mathrm{HO{-}H}`,
          base: `{:}\\mathrm{NH_3}`,
          conjugateBase: `\\mathrm{HO^-}`,
          conjugateAcid: `\\mathrm{NH_4^+}`,
        },
        "acetic-acid-water": {
          acid: `\\mathrm{CH_3COO{-}H}`,
          base: `{:}\\mathrm{OH_2}`,
          conjugateBase: `\\mathrm{CH_3COO^-}`,
          conjugateAcid: `\\mathrm{H_3O^+}`,
        },
      }),
      (i = (e) => {
        let n = t.includes(e.example) ? e.example : `generic-ha-b`;
        return {
          example: n,
          stage: Number.isFinite(e.stage)
            ? Math.max(0, Math.min(2, Math.round(e.stage)))
            : 0,
          reaction: r[n],
        };
      }));
  }))();
}
export { i, a as n, n as r, t };
//# sourceMappingURL=model-935a8b1b1821.js.map
