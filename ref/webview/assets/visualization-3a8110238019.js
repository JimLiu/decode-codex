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
import { n as s, r as c, t as l } from "./asset-urls-26f62bef736e.js";
import { n as u, t as d } from "./type-ac3675c15171.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `transcription-elongation-rna-synthesis-v1-ddb418fcf07e.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (m = i()),
      (h = t({
        promoter: {
          id: `learningBlock.transcriptionElongationRnaSynthesis.promoter`,
          defaultMessage: `Promoter`,
        },
        terminator: {
          id: `learningBlock.transcriptionElongationRnaSynthesis.terminator`,
          defaultMessage: `Terminator`,
        },
        rna: {
          id: `learningBlock.transcriptionElongationRnaSynthesis.rna`,
          defaultMessage: `RNA grows`,
        },
        aria: {
          id: `learningBlock.transcriptionElongationRnaSynthesis.ariaLabel`,
          defaultMessage: `How does RNA length change as polymerase moves through a gene?`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            promoter: t.formatMessage(h.promoter),
            terminator: t.formatMessage(h.terminator),
            rna: t.formatMessage(h.rna),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-3a8110238019.js.map
