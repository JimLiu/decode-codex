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
import { n as u, t as d } from "./type-3c23925a2cff.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `human-land-use-biodiversity-loss-v1-a27e19f208d6.json`,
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
          id: `learningBlock.humanLandUseBiodiversityLoss.aria`,
          defaultMessage: `How can converting habitat into developed land reduce biodiversity?`,
        },
        habitat: {
          id: `learningBlock.humanLandUseBiodiversityLoss.habitat`,
          defaultMessage: `Habitat`,
        },
        landUse: {
          id: `learningBlock.humanLandUseBiodiversityLoss.landUse`,
          defaultMessage: `Land use`,
        },
        biodiversity: {
          id: `learningBlock.humanLandUseBiodiversityLoss.biodiversity`,
          defaultMessage: `Biodiversity`,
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
            habitat: t.formatMessage(h.habitat),
            landUse: t.formatMessage(h.landUse),
            biodiversity: t.formatMessage(h.biodiversity),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as HumanLandUseBiodiversityLossVisualization };
//# sourceMappingURL=visualization-2633a2484d4b.js.map
