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
import { n as s, t as c } from "./type-f8aac9842be6.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `genomic-imprinting-parent-of-origin-v1-934e82184d60.json`,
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
        mother: {
          id: `learningBlock.genomicImprintingParentOfOrigin.mother`,
          defaultMessage: `Mother`,
        },
        father: {
          id: `learningBlock.genomicImprintingParentOfOrigin.father`,
          defaultMessage: `Father`,
        },
        outcome: {
          id: `learningBlock.genomicImprintingParentOfOrigin.outcome`,
          defaultMessage: `Outcome`,
        },
        unaffected: {
          id: `learningBlock.genomicImprintingParentOfOrigin.unaffected`,
          defaultMessage: `Unaffected`,
        },
        affected: {
          id: `learningBlock.genomicImprintingParentOfOrigin.affected`,
          defaultMessage: `Affected`,
        },
        sameGenotype: {
          id: `learningBlock.genomicImprintingParentOfOrigin.sameGenotype`,
          defaultMessage: `Same genotype`,
        },
        aria: {
          id: `learningBlock.genomicImprintingParentOfOrigin.aria`,
          defaultMessage: `Two children carry the same paired nuclear alleles, one inherited from each parent. The maternal allele is imprinted and silenced in both: a variant inherited from the mother is unexpressed, while the same variant inherited from the father is expressed and changes the phenotype.`,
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
            mother: t.formatMessage(f.mother),
            father: t.formatMessage(f.father),
            outcome: t.formatMessage(f.outcome),
            maternalAllele0: `m`,
            paternalAllele0: `M`,
            unaffected: t.formatMessage(f.unaffected),
            maternalAllele1: `M`,
            paternalAllele1: `m`,
            affected: t.formatMessage(f.affected),
            sameGenotype: t.formatMessage(f.sameGenotype),
          },
        });
      }));
  }))();
}
m();
export { p as GenomicImprintingParentOfOriginVisualization };
//# sourceMappingURL=visualization-aae932340e15.js.map
