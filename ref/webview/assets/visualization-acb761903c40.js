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
import { n as s, r as c, t as l } from "./asset-urls-3779e7102bbf.js";
import { n as u, t as d } from "./type-e170c982f551.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `biodiversity-genetic-variation-environmental-change-v1-70dcdb09ad37.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      before: t.formatMessage(g.before),
      disturbance: t.formatMessage(g.disturbance),
      survivors: t.formatMessage(g.survivors),
      variants: t.formatMessage(g.variants),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        before: {
          id: `learningBlock.biodiversityGeneticVariationEnvironmentalChange.before`,
          defaultMessage: `Before drought`,
        },
        disturbance: {
          id: `learningBlock.biodiversityGeneticVariationEnvironmentalChange.disturbance`,
          defaultMessage: `Drought`,
        },
        survivors: {
          id: `learningBlock.biodiversityGeneticVariationEnvironmentalChange.survivors`,
          defaultMessage: `Survivors`,
        },
        variants: {
          id: `learningBlock.biodiversityGeneticVariationEnvironmentalChange.variants`,
          defaultMessage: `Inherited variants`,
        },
        ariaLabel: {
          id: `learningBlock.biodiversityGeneticVariationEnvironmentalChange.ariaLabel`,
          defaultMessage: `A single plant population begins with pre-existing inherited variants; drought affects the unchanged individuals, and only plants that already carried the represented tolerant variant remain clearly visible.`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-acb761903c40.js.map
