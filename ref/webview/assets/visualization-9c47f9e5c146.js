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
import { n as s, r as c, t as l } from "./asset-urls-ad847ea032bd.js";
import { n as u, t as d } from "./type-9a2714f81251.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `rna-polymerase-template-directed-synthesis-v1-19c4d5ab2c21.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g, _;
function v() {
  return (v = e(() => {
    (n(),
      a(),
      d(),
      s(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.rnaPolymeraseTemplateDirectedSynthesis.aria`,
          defaultMessage: `RNA polymerase reads a DNA template three prime to five prime. Complementary RNA nucleotides appear in order as the RNA strand grows five prime to three prime, with uracil paired to template adenine.`,
        },
        polymerase: {
          id: `learningBlock.rnaPolymeraseTemplateDirectedSynthesis.polymerase`,
          defaultMessage: `RNA polymerase`,
        },
        template: {
          id: `learningBlock.rnaPolymeraseTemplateDirectedSynthesis.template`,
          defaultMessage: `Template`,
        },
        mrna: {
          id: `learningBlock.rnaPolymeraseTemplateDirectedSynthesis.mrna`,
          defaultMessage: `mRNA`,
        },
      })),
      (g = (e) => ({
        polymerase: e.formatMessage(h.polymerase),
        template: e.formatMessage(h.template),
        mrna: e.formatMessage(h.mrna),
      })),
      (_ = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: g(t),
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
v();
export { _ as RnaPolymeraseTemplateDirectedSynthesisVisualization };
//# sourceMappingURL=visualization-9c47f9e5c146.js.map
