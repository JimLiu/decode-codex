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
import { n as s, r as c, t as l } from "./asset-urls-ef6869971804.js";
import { n as u, t as d } from "./type-2997e16bf52b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `musculoskeletal-antagonistic-elbow-flexion-extension-v1-4e5fe0d91f03.json`,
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
        biceps: {
          id: `learningBlock.musculoskeletalAntagonisticElbowFlexionExtension.biceps`,
          defaultMessage: `Biceps`,
        },
        triceps: {
          id: `learningBlock.musculoskeletalAntagonisticElbowFlexionExtension.triceps`,
          defaultMessage: `Triceps`,
        },
        pivot: {
          id: `learningBlock.musculoskeletalAntagonisticElbowFlexionExtension.pivot`,
          defaultMessage: `Elbow pivot`,
        },
        aria: {
          id: `learningBlock.musculoskeletalAntagonisticElbowFlexionExtension.aria`,
          defaultMessage: `Skeletal muscles pull but do not push. During simplified elbow flexion, the biceps contracts while the triceps lengthens; during extension the triceps contracts while the biceps lengthens. Tendons transmit each pull to the forearm bones about the elbow joint.`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            biceps: t.formatMessage(h.biceps),
            triceps: t.formatMessage(h.triceps),
            pivot: t.formatMessage(h.pivot),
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
export { g as MusculoskeletalAntagonisticElbowFlexionExtensionVisualization };
//# sourceMappingURL=visualization-888090ff2d52.js.map
