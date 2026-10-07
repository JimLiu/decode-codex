import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { i as o, n as s, r as c, t as l } from "./asset-urls-e64973573667.js";
import { n as u, t as d } from "./type-d0c6c533fe7a.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-digestive-tract-organ-sequence-v1-9a0ccf20a513.json`,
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
      id: `learningBlock.animalDigestiveTractOrganSequence.aria`,
      defaultMessage: `Digestive tract anatomy with one continuous meal route from the mouth through the esophagus and stomach, into the nutrient-absorbing small intestine, and finally into the water-recovering colon.`,
    }),
    mode: `static`,
    textReplacements: {
      mouth: t.formatMessage({
        id: `learningBlock.animalDigestiveTractOrganSequence.label.mouth`,
        defaultMessage: `Mouth`,
      }),
      stomach: t.formatMessage({
        id: `learningBlock.animalDigestiveTractOrganSequence.label.stomach`,
        defaultMessage: `Stomach`,
      }),
      smallIntestine: t.formatMessage({
        id: `learningBlock.animalDigestiveTractOrganSequence.label.smallIntestine`,
        defaultMessage: `Small intestine`,
      }),
      colon: t.formatMessage({
        id: `learningBlock.animalDigestiveTractOrganSequence.label.colon`,
        defaultMessage: `Colon`,
      }),
      nutrients: t.formatMessage({
        id: `learningBlock.animalDigestiveTractOrganSequence.label.nutrients`,
        defaultMessage: `Nutrients`,
      }),
      water: `H₂O`,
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
export { m as AnimalDigestiveTractOrganSequenceVisualization };
//# sourceMappingURL=visualization-55f744b99c38.js.map
