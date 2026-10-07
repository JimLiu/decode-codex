import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-86cd0157a229.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `polygenic-inheritance-continuous-variation-v1-a58a7ed428ca.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        additiveGenes: {
          id: `learningBlock.polygenicInheritanceContinuousVariation.additiveGenes`,
          defaultMessage: `Additive genes`,
        },
        aria: {
          id: `learningBlock.polygenicInheritanceContinuousVariation.aria`,
          defaultMessage: `Three independently inherited additive allele pairs Aa, Bb, and Cc produce seven phenotype dosage classes from zero through six contributing alleles, with expected offspring frequencies of one, six, fifteen, twenty, fifteen, six, and one; intermediate phenotypes are more common than the extremes.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            additiveGenes: t.formatMessage(f.additiveGenes),
            firstGene: `Aa`,
            secondGene: `Bb`,
            thirdGene: `Cc`,
            frequency0: `1`,
            frequency1: `6`,
            frequency2: `15`,
            frequency3: `20`,
            frequency4: `15`,
            frequency5: `6`,
            frequency6: `1`,
            dosage0: `0`,
            dosage1: `1`,
            dosage2: `2`,
            dosage3: `3`,
            dosage4: `4`,
            dosage5: `5`,
            dosage6: `6`,
          },
        });
      }));
  }))();
}
m();
export { p as PolygenicInheritanceContinuousVariationVisualization };
//# sourceMappingURL=visualization-c33b7eaadd2b.js.map
