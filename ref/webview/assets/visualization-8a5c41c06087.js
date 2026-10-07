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
import { n as s, r as c, t as l } from "./asset-urls-13aa9673626a.js";
import { n as u, t as d } from "./type-ce2c8996ae63.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `lichen-fungal-algal-symbiosis-v1-6f8c831bdfba.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      lichen: t.formatMessage(g.lichen),
      hyphae: t.formatMessage(g.hyphae),
      algae: t.formatMessage(g.algae),
      water: t.formatMessage(g.water),
      sugar: t.formatMessage(g.sugar),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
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
        aria: {
          id: `learningBlock.lichenFungalAlgalSymbiosis.aria`,
          defaultMessage: `Inspect a recognizable lichen and a magnified fungal-hypha network containing photosynthetic algal cells, with sugar exchanged for water and protection.`,
        },
        lichen: {
          id: `learningBlock.lichenFungalAlgalSymbiosis.lichen`,
          defaultMessage: `Lichen`,
        },
        hyphae: {
          id: `learningBlock.lichenFungalAlgalSymbiosis.hyphae`,
          defaultMessage: `Hyphae`,
        },
        algae: {
          id: `learningBlock.lichenFungalAlgalSymbiosis.algae`,
          defaultMessage: `Algal cells`,
        },
        water: {
          id: `learningBlock.lichenFungalAlgalSymbiosis.water`,
          defaultMessage: `Water`,
        },
        sugar: {
          id: `learningBlock.lichenFungalAlgalSymbiosis.sugar`,
          defaultMessage: `Sugar`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8a5c41c06087.js.map
