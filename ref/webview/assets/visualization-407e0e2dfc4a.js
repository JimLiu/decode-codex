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
import { n as u, t as d } from "./type-540bf415710b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fungal-spore-dispersal-and-germination-v1-75d1dc509680.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      spore: t.formatMessage(g.spore),
      hyphae: t.formatMessage(g.hyphae),
      fruitingBody: t.formatMessage(g.fruitingBody),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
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
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.fungalSporeDispersalAndGermination.aria`,
          defaultMessage: `Follow one fungal spore from a mushroom through dispersal and landing, then watch it germinate into connected hyphae and a new fruiting body.`,
        },
        spore: {
          id: `learningBlock.fungalSporeDispersalAndGermination.spore`,
          defaultMessage: `Spore`,
        },
        hyphae: {
          id: `learningBlock.fungalSporeDispersalAndGermination.hyphae`,
          defaultMessage: `Hyphae`,
        },
        fruitingBody: {
          id: `learningBlock.fungalSporeDispersalAndGermination.fruitingBody`,
          defaultMessage: `Fruiting body`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-407e0e2dfc4a.js.map
