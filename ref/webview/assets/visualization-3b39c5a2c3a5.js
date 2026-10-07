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
import { i as s, r as c, t as l } from "./asset-urls-81f43b1f797a.js";
import { n as u, t as d } from "./type-615085e849cf.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `evolution-comparative-embryology-v1-c3811bc53599.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      c(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.evolutionComparativeEmbryology.aria`,
          defaultMessage: `How can shared early developmental features support vertebrate common ancestry?`,
        },
        lineageA: {
          id: `learningBlock.evolutionComparativeEmbryology.lineageA`,
          defaultMessage: `Fish`,
        },
        lineageB: {
          id: `learningBlock.evolutionComparativeEmbryology.lineageB`,
          defaultMessage: `Chick`,
        },
        early: {
          id: `learningBlock.evolutionComparativeEmbryology.early`,
          defaultMessage: `Early`,
        },
        later: {
          id: `learningBlock.evolutionComparativeEmbryology.later`,
          defaultMessage: `Later`,
        },
        features: {
          id: `learningBlock.evolutionComparativeEmbryology.features`,
          defaultMessage: `Arches + tail`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: l,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            lineageA: t.formatMessage(h.lineageA),
            lineageB: t.formatMessage(h.lineageB),
            early: t.formatMessage(h.early),
            later: t.formatMessage(h.later),
            features: t.formatMessage(h.features),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as EvolutionComparativeEmbryologyVisualization };
//# sourceMappingURL=visualization-3b39c5a2c3a5.js.map
