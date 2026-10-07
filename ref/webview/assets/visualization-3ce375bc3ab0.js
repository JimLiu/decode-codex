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
import { n as u, t as d } from "./type-802b4dd6e13b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `antibiotic-selection-resistant-bacteria-v1-6c9ac639f208.json`,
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
        susceptible: t({
          id: `learningBlock.antibioticSelectionResistantBacteria.label.susceptible`,
          defaultMessage: `Susceptible`,
        }),
        antibiotic: t({
          id: `learningBlock.antibioticSelectionResistantBacteria.label.antibiotic`,
          defaultMessage: `Antibiotic`,
        }),
        resistant: t({
          id: `learningBlock.antibioticSelectionResistantBacteria.label.resistant`,
          defaultMessage: `Resistant`,
        }),
        aria: t({
          id: `learningBlock.antibioticSelectionResistantBacteria.aria`,
          defaultMessage: `Baseline callouts distinguish unmarked susceptible bacteria from one bacterium already carrying an amber resistance plasmid; antibiotic marks remove susceptible hosts while the marked survivor remains and produces another marked cell.`,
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
            susceptible: t.formatMessage(h.susceptible),
            antibiotic: t.formatMessage(h.antibiotic),
            resistant: t.formatMessage(h.resistant),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AntibioticSelectionResistantBacteriaVisualization };
//# sourceMappingURL=visualization-3ce375bc3ab0.js.map
