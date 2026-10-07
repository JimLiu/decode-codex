import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { i as o, n as s, r as c, t as l } from "./asset-urls-e64973573667.js";
import { n as u, t as d } from "./type-dd795f50e100.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-hepatic-portal-nutrient-routing-v1-49c257adefd2.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = n();
  return (0, h.jsx)(a, {
    animationUrl: f,
    assetsPath: g,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalHepaticPortalNutrientRouting.aria`,
      defaultMessage: `Animated hepatic portal circulation: one water-soluble nutrient crosses from the intestine into a blood capillary, follows the hepatic portal vein to the liver, and only then continues toward the heart.`,
    }),
    mode: `animated`,
    textReplacements: {
      gut: t.formatMessage({
        id: `learningBlock.animalHepaticPortalNutrientRouting.label.gut`,
        defaultMessage: `Gut`,
      }),
      liver: t.formatMessage({
        id: `learningBlock.animalHepaticPortalNutrientRouting.label.liver`,
        defaultMessage: `Liver`,
      }),
      heart: t.formatMessage({
        id: `learningBlock.animalHepaticPortalNutrientRouting.label.heart`,
        defaultMessage: `To heart`,
      }),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (l(), t(), i(), d(), o(), p(), (h = r()), (g = `${c}?lottieAsset=`));
  }))();
}
_();
export { m as AnimalHepaticPortalNutrientRoutingVisualization };
//# sourceMappingURL=visualization-ad438ffaa99a.js.map
