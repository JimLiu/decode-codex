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
import { n as s, t as c } from "./type-a914b2788b8b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-substitution-outcomes-v1-bf42b2643cfc.json`,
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
        aria: {
          id: `learningBlock.mutationSubstitutionOutcomes.aria`,
          defaultMessage: `A reference RNA codon GAA encodes glutamate; the silent codon GAG still encodes glutamate, the missense codon GUA encodes valine, and the nonsense codon UAA creates a premature stop.`,
        },
        original: {
          id: `learningBlock.mutationSubstitutionOutcomes.original`,
          defaultMessage: `Original`,
        },
        silent: {
          id: `learningBlock.mutationSubstitutionOutcomes.silent`,
          defaultMessage: `Silent`,
        },
        missense: {
          id: `learningBlock.mutationSubstitutionOutcomes.missense`,
          defaultMessage: `Missense`,
        },
        nonsense: {
          id: `learningBlock.mutationSubstitutionOutcomes.nonsense`,
          defaultMessage: `Nonsense`,
        },
        rna: {
          id: `learningBlock.mutationSubstitutionOutcomes.rna`,
          defaultMessage: `RNA`,
        },
        protein: {
          id: `learningBlock.mutationSubstitutionOutcomes.protein`,
          defaultMessage: `Protein`,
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
            original: t.formatMessage(f.original),
            silent: t.formatMessage(f.silent),
            missense: t.formatMessage(f.missense),
            nonsense: t.formatMessage(f.nonsense),
            rna: t.formatMessage(f.rna),
            protein: t.formatMessage(f.protein),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-a885f7d67eca.js.map
