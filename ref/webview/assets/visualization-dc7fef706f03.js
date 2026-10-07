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
import { n as s, t as c } from "./type-21952aa7c1c4.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-silent-substitution-v1-9ec1724d5487.json`,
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
          id: `learningBlock.mutationSilentSubstitution.aria`,
          defaultMessage: `A silent substitution changes coding DNA GAA to GAG and messenger RNA GAA to GAG, but both codons specify glutamate, so the encoded amino acid remains unchanged even though the nucleotide changed.`,
        },
        original: {
          id: `learningBlock.mutationSilentSubstitution.original`,
          defaultMessage: `Original`,
        },
        changed: {
          id: `learningBlock.mutationSilentSubstitution.changed`,
          defaultMessage: `Changed`,
        },
        dna: {
          id: `learningBlock.mutationSilentSubstitution.dna`,
          defaultMessage: `DNA`,
        },
        rna: {
          id: `learningBlock.mutationSilentSubstitution.rna`,
          defaultMessage: `RNA`,
        },
        protein: {
          id: `learningBlock.mutationSilentSubstitution.protein`,
          defaultMessage: `Protein`,
        },
        same: {
          id: `learningBlock.mutationSilentSubstitution.same`,
          defaultMessage: `Same amino acid`,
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
            changed: t.formatMessage(f.changed),
            dna: t.formatMessage(f.dna),
            rna: t.formatMessage(f.rna),
            protein: t.formatMessage(f.protein),
            same: t.formatMessage(f.same),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-dc7fef706f03.js.map
