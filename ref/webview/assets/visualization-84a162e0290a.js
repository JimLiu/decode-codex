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
import { n as u, t as d } from "./type-d1b77d25749f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-chemotaxis-run-and-tumble-v1-500de9552aa5.json`,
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
        run: t({
          id: `learningBlock.bacterialChemotaxisRunAndTumble.label.run`,
          defaultMessage: `Run`,
        }),
        tumble: t({
          id: `learningBlock.bacterialChemotaxisRunAndTumble.label.tumble`,
          defaultMessage: `Tumble`,
        }),
        longerRun: t({
          id: `learningBlock.bacterialChemotaxisRunAndTumble.label.longerRun`,
          defaultMessage: `Longer run`,
        }),
        food: t({
          id: `learningBlock.bacterialChemotaxisRunAndTumble.label.food`,
          defaultMessage: `Food`,
        }),
        moreFood: t({
          id: `learningBlock.bacterialChemotaxisRunAndTumble.label.moreFood`,
          defaultMessage: `More food`,
        }),
        aria: t({
          id: `learningBlock.bacterialChemotaxisRunAndTumble.aria`,
          defaultMessage: `One flagellated bacterium makes a short run, briefly tumbles to reorient, and then makes a longer run toward a region containing more nutrient molecules.`,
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
            run: t.formatMessage(h.run),
            tumble: t.formatMessage(h.tumble),
            longerRun: t.formatMessage(h.longerRun),
            food: t.formatMessage(h.food),
            moreFood: t.formatMessage(h.moreFood),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialChemotaxisRunAndTumbleVisualization };
//# sourceMappingURL=visualization-84a162e0290a.js.map
