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
import { n as s, r as c, t as l } from "./asset-urls-29c805596712.js";
import { n as u, t as d } from "./type-7c909b1a818f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `ecological-disturbance-secondary-succession-v1-174ce41a8a38.json`,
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
          id: `learningBlock.ecologicalDisturbanceSecondarySuccession.aria`,
          defaultMessage: `How does a disturbed habitat recover when its soil survives?`,
        },
        soil: {
          id: `learningBlock.ecologicalDisturbanceSecondarySuccession.soil`,
          defaultMessage: `Soil remains`,
        },
        pioneers: {
          id: `learningBlock.ecologicalDisturbanceSecondarySuccession.pioneers`,
          defaultMessage: `Pioneers`,
        },
        recovery: {
          id: `learningBlock.ecologicalDisturbanceSecondarySuccession.recovery`,
          defaultMessage: `Recovery`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: c,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            soil: t.formatMessage(h.soil),
            pioneers: t.formatMessage(h.pioneers),
            recovery: t.formatMessage(h.recovery),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EcologicalDisturbanceSecondarySuccessionVisualization };
//# sourceMappingURL=visualization-51af4f778938.js.map
