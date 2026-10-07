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
import { n as s, t as c } from "./type-7240b8a55edc.js";
import { n as l, r as u, t as d } from "./asset-urls-26f62bef736e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `promoter-rna-polymerase-initiation-v1-bbb25907c0c5.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      c(),
      d(),
      p(),
      (m = i()),
      (h = t({
        promoter: {
          id: `learningBlock.promoterRnaPolymeraseInitiation.promoter`,
          defaultMessage: `Promoter`,
        },
        polymerase: {
          id: `learningBlock.promoterRnaPolymeraseInitiation.polymerase`,
          defaultMessage: `RNA polymerase`,
        },
        rna: {
          id: `learningBlock.promoterRnaPolymeraseInitiation.rna`,
          defaultMessage: `RNA begins`,
        },
        aria: {
          id: `learningBlock.promoterRnaPolymeraseInitiation.ariaLabel`,
          defaultMessage: `How does RNA polymerase initiate transcription at a promoter?`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            promoter: t.formatMessage(h.promoter),
            polymerase: t.formatMessage(h.polymerase),
            rna: t.formatMessage(h.rna),
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: u,
          imageAssetUrls: l,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-42cef8f4f7e9.js.map
