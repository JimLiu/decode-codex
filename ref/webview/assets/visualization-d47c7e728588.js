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
import { n as s, r as c, t as l } from "./asset-urls-d123914bbcd6.js";
import { n as u, t as d } from "./type-a1c7352f47a1.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `algal-photosynthesis-oxygen-production-v1-9cec72ce08c0.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      sunlight: t.formatMessage(g.sunlight),
      carbonDioxide: t.formatMessage(g.carbonDioxide),
      oxygen: t.formatMessage(g.oxygen),
      sugar: t.formatMessage(g.sugar),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.algalPhotosynthesisOxygenProduction.aria`,
          defaultMessage: `Follow sunlight and dissolved carbon dioxide into a kelp alga, then see it retain organic sugar and release oxygen into the surrounding water.`,
        },
        sunlight: {
          id: `learningBlock.algalPhotosynthesisOxygenProduction.sunlight`,
          defaultMessage: `Sunlight`,
        },
        carbonDioxide: {
          id: `learningBlock.algalPhotosynthesisOxygenProduction.carbonDioxide`,
          defaultMessage: `CO₂ in`,
        },
        oxygen: {
          id: `learningBlock.algalPhotosynthesisOxygenProduction.oxygen`,
          defaultMessage: `O₂ out`,
        },
        sugar: {
          id: `learningBlock.algalPhotosynthesisOxygenProduction.sugar`,
          defaultMessage: `Sugar`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-d47c7e728588.js.map
