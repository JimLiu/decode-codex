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
import { n as s, r as c, t as l } from "./asset-urls-8d78b68a1514.js";
import { n as u, t as d } from "./type-f142f4215cdc.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      l(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `photosynthesis-calvin-cycle-carbon-fixation-v1-a29e7a85cd08.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        fixation: {
          id: `learningBlock.photosynthesisCalvinCycleCarbonFixation.label.fixation`,
          defaultMessage: `Fixation`,
        },
        reduction: {
          id: `learningBlock.photosynthesisCalvinCycleCarbonFixation.label.reduction`,
          defaultMessage: `Reduction`,
        },
        regeneration: {
          id: `learningBlock.photosynthesisCalvinCycleCarbonFixation.label.regeneration`,
          defaultMessage: `Regeneration`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisCalvinCycleCarbonFixation.ariaLabel`,
          defaultMessage: `Inside a chloroplast, carbon dioxide enters the Calvin cycle at a labeled RuBP acceptor; one continuous carbon marker passes fixation and ATP- and NADPH-dependent reduction, a G3P product exits, and the cycle regenerates RuBP at the same starting point.`,
        },
      })),
      (h = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            carbonDioxide: `CO₂`,
            rubp: `RuBP`,
            fixation: t.formatMessage(m.fixation),
            reduction: t.formatMessage(m.reduction),
            carriers: `ATP + NADPH`,
            g3p: `G3P`,
            regeneration: t.formatMessage(m.regeneration),
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-d0056140c470.js.map
