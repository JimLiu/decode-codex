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
import { n as s, r as c, t as l } from "./asset-urls-bde5f648156d.js";
import { n as u, t as d } from "./type-b3a0c8b50778.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `life-fungal-decomposition-and-matter-cycling-v1-1f1b9ea2f3bc.json`,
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
          id: `learningBlock.lifeFungalDecompositionAndMatterCycling.aria`,
          defaultMessage: `Explain how fungal decomposition transforms organic material into recycled mineral nutrients without recycling usable energy.`,
        },
        plant: {
          id: `learningBlock.lifeFungalDecompositionAndMatterCycling.plant`,
          defaultMessage: `Plant`,
        },
        fungus: {
          id: `learningBlock.lifeFungalDecompositionAndMatterCycling.fungus`,
          defaultMessage: `Fungus`,
        },
        matter: {
          id: `learningBlock.lifeFungalDecompositionAndMatterCycling.matter`,
          defaultMessage: `Organic matter`,
        },
        nutrients: {
          id: `learningBlock.lifeFungalDecompositionAndMatterCycling.nutrients`,
          defaultMessage: `Mineral nutrients`,
        },
        heat: {
          id: `learningBlock.lifeFungalDecompositionAndMatterCycling.heat`,
          defaultMessage: `Heat`,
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
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            plant: t.formatMessage(h.plant),
            fungus: t.formatMessage(h.fungus),
            matter: t.formatMessage(h.matter),
            nutrients: t.formatMessage(h.nutrients),
            heat: t.formatMessage(h.heat),
          },
        });
      }));
  }))();
}
_();
export { g as Visualization };
//# sourceMappingURL=visualization-8644195d4a3d.js.map
