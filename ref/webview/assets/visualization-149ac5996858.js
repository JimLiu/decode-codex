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
import { n as s, r as c, t as l } from "./asset-urls-1d42b581ac8f.js";
import { n as u, t as d } from "./type-ac534fbf2909.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `cellular-respiration-pathway-overview-v1-2dcca31a21f2.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.cellularRespirationPathwayOverview.aria`,
          defaultMessage: `Cellular respiration pathway: glycolysis in the cytosol feeds pyruvate oxidation and the citric acid cycle in the mitochondrial matrix; reduced electron carriers feed inner-membrane electron transport, oxygen becomes water, and oxidative phosphorylation makes most ATP.`,
        },
        cytosol: {
          id: `learningBlock.cellularRespirationPathwayOverview.cytosol`,
          defaultMessage: `Cytosol`,
        },
        glycolysis: {
          id: `learningBlock.cellularRespirationPathwayOverview.glycolysis`,
          defaultMessage: `Glycolysis`,
        },
        oxidation: {
          id: `learningBlock.cellularRespirationPathwayOverview.oxidation`,
          defaultMessage: `Oxidation`,
        },
        matrix: {
          id: `learningBlock.cellularRespirationPathwayOverview.matrix`,
          defaultMessage: `Matrix`,
        },
        citricCycle: {
          id: `learningBlock.cellularRespirationPathwayOverview.citricCycle`,
          defaultMessage: `Citric cycle`,
        },
        electronTransport: {
          id: `learningBlock.cellularRespirationPathwayOverview.electronTransport`,
          defaultMessage: `ETC`,
        },
        oxidativeAtp: {
          id: `learningBlock.cellularRespirationPathwayOverview.oxidativeAtp`,
          defaultMessage: `Most ATP`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            cytosol: t.formatMessage(h.cytosol),
            glycolysis: t.formatMessage(h.glycolysis),
            oxidation: t.formatMessage(h.oxidation),
            matrix: t.formatMessage(h.matrix),
            citricCycle: t.formatMessage(h.citricCycle),
            electronTransport: t.formatMessage(h.electronTransport),
            glycolysisAtp: `2 ATP`,
            cycleAtp: `2 ATP`,
            oxidativeAtp: t.formatMessage(h.oxidativeAtp),
            carbonDioxide: `CO₂`,
            carriers: `NADH`,
            oxygenWater: `O₂ → H₂O`,
          };
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
_();
export { g as CellularRespirationPathwayOverviewVisualization };
//# sourceMappingURL=visualization-149ac5996858.js.map
