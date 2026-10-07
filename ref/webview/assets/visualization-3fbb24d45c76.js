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
import { n as s, r as c, t as l } from "./asset-urls-2fd5e3c1e6bc.js";
import { n as u, t as d } from "./type-776db5ea682f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `behavioral-thermoregulation-microhabitat-choice-v1-cc3b73686155.json`,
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
      (h = t({
        aria: {
          id: `learningBlock.behavioralThermoregulationMicrohabitatChoice.aria`,
          defaultMessage: `An ectothermic lizard moves continuously out of a hot exposed microhabitat into cooler shade, reducing its body temperature.`,
        },
        hotSun: {
          id: `learningBlock.behavioralThermoregulationMicrohabitatChoice.hotSun`,
          defaultMessage: `Hot sun`,
        },
        shade: {
          id: `learningBlock.behavioralThermoregulationMicrohabitatChoice.shade`,
          defaultMessage: `Shade`,
        },
        cooling: {
          id: `learningBlock.behavioralThermoregulationMicrohabitatChoice.cooling`,
          defaultMessage: `Cooling`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            hotSun: t.formatMessage(h.hotSun),
            shade: t.formatMessage(h.shade),
            cooling: t.formatMessage(h.cooling),
          },
        });
      }));
  }))();
}
_();
export { g as BehavioralThermoregulationMicrohabitatChoiceVisualization };
//# sourceMappingURL=visualization-3fbb24d45c76.js.map
