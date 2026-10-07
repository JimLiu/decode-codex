import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-6e741851241a.js";
import { n as u, t as d } from "./type-95dd63dfb100.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `non-enveloped-virus-endocytosis-and-uncoating-v1-30e2003e2430.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        uptake: t({
          id: `learningBlock.nonEnvelopedVirusEndocytosisAndUncoating.label.uptake`,
          defaultMessage: `Uptake`,
        }),
        endosome: t({
          id: `learningBlock.nonEnvelopedVirusEndocytosisAndUncoating.label.endosome`,
          defaultMessage: `Endosome`,
        }),
        genome: t({
          id: `learningBlock.nonEnvelopedVirusEndocytosisAndUncoating.label.genome`,
          defaultMessage: `Genome released`,
        }),
        aria: t({
          id: `learningBlock.nonEnvelopedVirusEndocytosisAndUncoating.aria`,
          defaultMessage: `An exposed-capsid animal virion binds a host-cell receptor, enters within a visible host-derived endocytic vesicle, and releases its genome after uncoating.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            uptake: t.formatMessage(h.uptake),
            endosome: t.formatMessage(h.endosome),
            genome: t.formatMessage(h.genome),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export {
  g as NonEnvelopedVirusEndocytosisAndUncoatingVisualization,
  g as default,
};
//# sourceMappingURL=visualization-1abf1c04af23.js.map
