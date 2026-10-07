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
import { n as s, t as c } from "./type-6ea333a284e9.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-codon-reading-frame-v1-96e77b350a3f.json`,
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
          id: `learningBlock.mutationCodonReadingFrame.aria`,
          defaultMessage: `Coding DNA ATG GAA TTT aligns with messenger RNA AUG GAA UUU and the amino-acid sequence methionine, glutamate, phenylalanine, showing that each consecutive three-base codon specifies one amino acid.`,
        },
        dna: {
          id: `learningBlock.mutationCodonReadingFrame.dna`,
          defaultMessage: `DNA`,
        },
        rna: {
          id: `learningBlock.mutationCodonReadingFrame.rna`,
          defaultMessage: `RNA`,
        },
        protein: {
          id: `learningBlock.mutationCodonReadingFrame.protein`,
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
            dna: t.formatMessage(f.dna),
            rna: t.formatMessage(f.rna),
            protein: t.formatMessage(f.protein),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-4cc5d0a334f1.js.map
