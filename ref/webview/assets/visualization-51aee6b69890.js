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
import { n as u, t as d } from "./type-cf97b8333197.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `rna-polymerase-template-strand-reading-v1-513456cabe32.json`,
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
        template: {
          id: `learningBlock.rnaPolymeraseTemplateStrandReading.template`,
          defaultMessage: `Template DNA`,
        },
        rna: {
          id: `learningBlock.rnaPolymeraseTemplateStrandReading.rna`,
          defaultMessage: `RNA 5′ → 3′`,
        },
        direction: {
          id: `learningBlock.rnaPolymeraseTemplateStrandReading.direction`,
          defaultMessage: `Reads 3′ → 5′`,
        },
        aria: {
          id: `learningBlock.rnaPolymeraseTemplateStrandReading.ariaLabel`,
          defaultMessage: `Why does polymerase read DNA 3′→5′ while making RNA 5′→3′?`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            template: t.formatMessage(h.template),
            rna: t.formatMessage(h.rna),
            direction: t.formatMessage(h.direction),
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
//# sourceMappingURL=visualization-51aee6b69890.js.map
