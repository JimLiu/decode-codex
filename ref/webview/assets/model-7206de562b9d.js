import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n, r, i;
function a() {
  return (a = e(() => {
    ((t = `ACID_STRENGTH_AND_CONJUGATE_BASE_STABILITY`),
      (n = `acid-strength-and-conjugate-base-stability-v1`),
      (r = {
        comparison: {
          kind: `enum`,
          defaultValue: `resonance`,
          allowedValues: [
            `resonance`,
            `inductive`,
            `atom-trend`,
            `hybridization`,
          ],
        },
      }),
      (i = { type: t, version: 2, thumbnailAssetKey: n, parameters: r }));
  }))();
}
var o, s, c, l;
function u() {
  return (u = e(() => {
    (a(),
      (o = [`resonance`, `inductive`, `atom-trend`, `hybridization`]),
      (s = {
        resonance: {
          key: `resonance`,
          stronger: {
            acidPrefix: `\\mathrm{CH_3{-}C(=O){-}O{-}}`,
            baseContributors: [
              `\\mathrm{CH_3{-}C(=O){-}O^-}`,
              `\\mathrm{CH_3{-}C(-O^-){=}O}`,
            ],
            pKa: 4.8,
          },
          weaker: {
            acidPrefix: `\\mathrm{CH_3CH_2{-}O{-}}`,
            baseContributors: [`\\mathrm{CH_3CH_2{-}O^-}`],
            pKa: 16,
          },
        },
        inductive: {
          key: `inductive`,
          stronger: {
            acidPrefix: `\\mathrm{ClCH_2{-}C(=O){-}O{-}}`,
            baseContributors: [`\\mathrm{ClCH_2{-}C(=O){-}O^-}`],
            pKa: 2.9,
          },
          weaker: {
            acidPrefix: `\\mathrm{CH_3{-}C(=O){-}O{-}}`,
            baseContributors: [`\\mathrm{CH_3{-}C(=O){-}O^-}`],
            pKa: 4.8,
          },
        },
        "atom-trend": {
          key: `atom-trend`,
          stronger: {
            acidPrefix: `\\mathrm{CH_3CH_2{-}O{-}}`,
            baseContributors: [`\\mathrm{CH_3CH_2{-}O^-}`],
            pKa: 16,
          },
          weaker: {
            acidPrefix: `\\mathrm{CH_3CH_2{-}NH{-}}`,
            baseContributors: [`\\mathrm{CH_3CH_2{-}NH^-}`],
            pKa: 38,
          },
        },
        hybridization: {
          key: `hybridization`,
          stronger: {
            acidPrefix: `\\mathrm{HC{\\equiv}C{-}}`,
            baseContributors: [`\\mathrm{HC{\\equiv}C^-}`],
            pKa: 25,
          },
          weaker: {
            acidPrefix: `\\mathrm{CH_3CH_2{-}}`,
            baseContributors: [`\\mathrm{CH_3CH_2^-}`],
            pKa: 50,
          },
        },
      }),
      (c = i.parameters.comparison.defaultValue),
      (l = (e) => {
        let t =
          typeof e.comparison == `string` && o.includes(e.comparison)
            ? e.comparison
            : c;
        return s[t];
      }));
  }))();
}
export { i as a, a as i, l as n, u as r, o as t };
//# sourceMappingURL=model-7206de562b9d.js.map
