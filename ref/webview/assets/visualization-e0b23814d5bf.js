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
import { n as s, t as c } from "./type-b3afddd2f55b.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-missense-substitution-v1-e81053d1c40c.json`,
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
          id: `learningBlock.mutationMissenseSubstitution.aria`,
          defaultMessage: `A missense HBB substitution changes coding DNA GAG to GTG, messenger RNA GAG to GUG, and one encoded amino acid from glutamate to valine while preserving the reading frame.`,
        },
        original: {
          id: `learningBlock.mutationMissenseSubstitution.original`,
          defaultMessage: `Original`,
        },
        changed: {
          id: `learningBlock.mutationMissenseSubstitution.changed`,
          defaultMessage: `Changed`,
        },
        dna: {
          id: `learningBlock.mutationMissenseSubstitution.dna`,
          defaultMessage: `DNA`,
        },
        rna: {
          id: `learningBlock.mutationMissenseSubstitution.rna`,
          defaultMessage: `RNA`,
        },
        protein: {
          id: `learningBlock.mutationMissenseSubstitution.protein`,
          defaultMessage: `Protein`,
        },
        swap: {
          id: `learningBlock.mutationMissenseSubstitution.swap`,
          defaultMessage: `One amino acid changes`,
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
            swap: t.formatMessage(f.swap),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-e0b23814d5bf.js.map
