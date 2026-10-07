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
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-c03b23303f20.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-quorum-sensing-density-threshold-v1-802451b9eb4d.json`,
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
        lowDensity: t({
          id: `learningBlock.bacterialQuorumSensingDensityThreshold.label.lowDensity`,
          defaultMessage: `Bacteria`,
        }),
        signals: t({
          id: `learningBlock.bacterialQuorumSensingDensityThreshold.label.signals`,
          defaultMessage: `Signals`,
        }),
        quorum: t({
          id: `learningBlock.bacterialQuorumSensingDensityThreshold.label.quorum`,
          defaultMessage: `Threshold`,
        }),
        genesOn: t({
          id: `learningBlock.bacterialQuorumSensingDensityThreshold.label.genesOn`,
          defaultMessage: `Genes on`,
        }),
        aria: t({
          id: `learningBlock.bacterialQuorumSensingDensityThreshold.aria`,
          defaultMessage: `A growing bacterial population accumulates visible extracellular signals on a persistent concentration scale; only after the marked threshold is crossed do neighboring bacteria activate the same gene-expression response.`,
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
            lowDensity: t.formatMessage(h.lowDensity),
            signals: t.formatMessage(h.signals),
            quorum: t.formatMessage(h.quorum),
            genesOn: t.formatMessage(h.genesOn),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialQuorumSensingDensityThresholdVisualization };
//# sourceMappingURL=visualization-129eeb27e692.js.map
