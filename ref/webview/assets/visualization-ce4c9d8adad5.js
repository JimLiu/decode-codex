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
import { n as s, t as c } from "./type-c4fe17689039.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `dna-sequence-change-rna-message-v1-83ba7d32be70.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.dnaSequenceChangeRnaMessage.aria`,
          defaultMessage: `One coding DNA thymine changes to cytosine while the paired template adenine changes to guanine. The corresponding RNA nucleotide then changes from uracil to cytosine, while every neighboring sequence position remains unchanged.`,
        },
        coding: {
          id: `learningBlock.dnaSequenceChangeRnaMessage.coding`,
          defaultMessage: `Coding`,
        },
        template: {
          id: `learningBlock.dnaSequenceChangeRnaMessage.template`,
          defaultMessage: `Template`,
        },
        mrna: {
          id: `learningBlock.dnaSequenceChangeRnaMessage.mrna`,
          defaultMessage: `mRNA`,
        },
      })),
      (p = (e) => ({
        coding: e.formatMessage(f.coding),
        template: e.formatMessage(f.template),
        mrna: e.formatMessage(f.mrna),
      })),
      (m = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          textReplacements: p(t),
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as DnaSequenceChangeRnaMessageVisualization };
//# sourceMappingURL=visualization-ce4c9d8adad5.js.map
