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
import { n as s, t as c } from "./type-20662f220b13.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `dna-template-rna-complementarity-v1-8ba5a3b45cd4.json`,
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
          id: `learningBlock.dnaTemplateRnaComplementarity.aria`,
          defaultMessage: `A DNA template with thymine, adenine, cytosine, and guanine pairs respectively with RNA adenine, uracil, guanine, and cytosine. The DNA and RNA strands run in opposite directions.`,
        },
        template: {
          id: `learningBlock.dnaTemplateRnaComplementarity.template`,
          defaultMessage: `Template`,
        },
        mrna: {
          id: `learningBlock.dnaTemplateRnaComplementarity.mrna`,
          defaultMessage: `mRNA`,
        },
        uracil: {
          id: `learningBlock.dnaTemplateRnaComplementarity.uracil`,
          defaultMessage: `A pairs with U`,
        },
      })),
      (p = (e) => ({
        template: e.formatMessage(f.template),
        mrna: e.formatMessage(f.mrna),
        uracil: e.formatMessage(f.uracil),
      })),
      (m = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: p(t),
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as DnaTemplateRnaComplementarityVisualization };
//# sourceMappingURL=visualization-b35f032c0892.js.map
