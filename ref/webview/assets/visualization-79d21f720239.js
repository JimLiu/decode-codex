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
import { n as u, t as d } from "./type-451f45882761.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-oxygen-requirements-and-growth-v1-27698ace5936.json`,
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
        oxygen: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.label.oxygen`,
          defaultMessage: `O₂`,
        }),
        high: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.label.high`,
          defaultMessage: `High`,
        }),
        low: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.label.low`,
          defaultMessage: `Low`,
        }),
        aerobe: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.label.aerobe`,
          defaultMessage: `Aerobe`,
        }),
        facultative: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.label.facultative`,
          defaultMessage: `Facultative`,
        }),
        anaerobe: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.label.anaerobe`,
          defaultMessage: `Anaerobe`,
        }),
        aria: t({
          id: `learningBlock.bacterialOxygenRequirementsAndGrowth.aria`,
          defaultMessage: `One decreasing oxygen gradient shows obligate aerobic bacteria growing near oxygen, facultative anaerobes growing throughout, and obligate anaerobes growing only in the oxygen-poor region.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            oxygen: t.formatMessage(h.oxygen),
            high: t.formatMessage(h.high),
            low: t.formatMessage(h.low),
            aerobe: t.formatMessage(h.aerobe),
            facultative: t.formatMessage(h.facultative),
            anaerobe: t.formatMessage(h.anaerobe),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialOxygenRequirementsAndGrowthVisualization };
//# sourceMappingURL=visualization-79d21f720239.js.map
