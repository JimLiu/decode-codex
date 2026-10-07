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
import { n as u, t as d } from "./type-7a6838122995.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `transcription-and-rna-processing-v1-a364fe4b2ff2.json`,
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
        gene: {
          id: `learningBlock.transcriptionAndRnaProcessing.gene`,
          defaultMessage: `DNA gene`,
        },
        primary: {
          id: `learningBlock.transcriptionAndRnaProcessing.primary`,
          defaultMessage: `Pre-mRNA`,
        },
        mature: {
          id: `learningBlock.transcriptionAndRnaProcessing.mature`,
          defaultMessage: `Mature mRNA`,
        },
        cap: {
          id: `learningBlock.transcriptionAndRnaProcessing.cap`,
          defaultMessage: `5′ cap`,
        },
        tail: {
          id: `learningBlock.transcriptionAndRnaProcessing.tail`,
          defaultMessage: `Poly-A`,
        },
        aria: {
          id: `learningBlock.transcriptionAndRnaProcessing.ariaLabel`,
          defaultMessage: `How does a eukaryotic gene become a processed mature messenger RNA?`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            gene: t.formatMessage(h.gene),
            primary: t.formatMessage(h.primary),
            mature: t.formatMessage(h.mature),
            cap: t.formatMessage(h.cap),
            tail: t.formatMessage(h.tail),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-c0a3d3032e09.js.map
