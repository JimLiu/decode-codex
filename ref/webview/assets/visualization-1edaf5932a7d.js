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
import { n as u, t as d } from "./type-b07ef11f08ac.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `ecosystem-disturbance-food-web-cascade-v1-4bc53defa6f1.json`,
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
          id: `learningBlock.ecosystemDisturbanceFoodWebCascade.aria`,
          defaultMessage: `A recognizable pike predator declines first, allowing its fish prey to increase and consume more rooted aquatic plants; common-scale abundance bars hold the complete trophic cascade.`,
        },
        predator: {
          id: `learningBlock.ecosystemDisturbanceFoodWebCascade.predator`,
          defaultMessage: `Predator`,
        },
        pressure: {
          id: `learningBlock.ecosystemDisturbanceFoodWebCascade.pressure`,
          defaultMessage: `Pressure`,
        },
        consumer: {
          id: `learningBlock.ecosystemDisturbanceFoodWebCascade.consumer`,
          defaultMessage: `Consumer`,
        },
        producers: {
          id: `learningBlock.ecosystemDisturbanceFoodWebCascade.producers`,
          defaultMessage: `Producers`,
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
            predator: t.formatMessage(h.predator),
            pressure: t.formatMessage(h.pressure),
            consumer: t.formatMessage(h.consumer),
            producers: t.formatMessage(h.producers),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EcosystemDisturbanceFoodWebCascadeVisualization };
//# sourceMappingURL=visualization-1edaf5932a7d.js.map
