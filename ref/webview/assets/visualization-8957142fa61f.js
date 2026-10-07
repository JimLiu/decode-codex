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
import { n as s, r as c, t as l } from "./asset-urls-e424889de0f5.js";
import { n as u, t as d } from "./type-9013930a3d2c.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-sponge-filter-feeding-v1-aaf57111fef4.json`,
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
          id: `learningBlock.animalSpongeFilterFeeding.aria`,
          defaultMessage: `How does water move through a sponge while food is retained: trace continuous water entry through sponge pores, internal food capture, and exit through the top osculum.`,
        },
        pores: {
          id: `learningBlock.animalSpongeFilterFeeding.pores`,
          defaultMessage: `Pores`,
        },
        osculum: {
          id: `learningBlock.animalSpongeFilterFeeding.osculum`,
          defaultMessage: `Osculum`,
        },
        foodRetained: {
          id: `learningBlock.animalSpongeFilterFeeding.foodRetained`,
          defaultMessage: `Food retained`,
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
            pores: t.formatMessage(h.pores),
            osculum: t.formatMessage(h.osculum),
            foodRetained: t.formatMessage(h.foodRetained),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as AnimalSpongeFilterFeedingVisualization };
//# sourceMappingURL=visualization-8957142fa61f.js.map
