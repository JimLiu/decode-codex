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
import { n as u, t as d } from "./type-8361d3883c3e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `circadian-rhythm-light-entrainment-v1-2b17273aabf7.json`,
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
          id: `learningBlock.circadianRhythmLightEntrainment.aria`,
          defaultMessage: `A bird's daytime activity interval aligns with the environmental light period and decreases during adjacent nighttime intervals.`,
        },
        night: {
          id: `learningBlock.circadianRhythmLightEntrainment.night`,
          defaultMessage: `Night`,
        },
        day: {
          id: `learningBlock.circadianRhythmLightEntrainment.day`,
          defaultMessage: `Day`,
        },
        activity: {
          id: `learningBlock.circadianRhythmLightEntrainment.activity`,
          defaultMessage: `Activity`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            night: t.formatMessage(h.night),
            day: t.formatMessage(h.day),
            activity: t.formatMessage(h.activity),
          },
        });
      }));
  }))();
}
_();
export { g as CircadianRhythmLightEntrainmentVisualization };
//# sourceMappingURL=visualization-1c8f4b250434.js.map
