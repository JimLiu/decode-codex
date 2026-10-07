import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./type-92b3231a4a1e.js";
import { n as u, t as d } from "./fern-sporophyte-v1@3x-22ce1d4c9727.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fern-sori-sporangia-and-spore-production-v1-5c5fde335ae5.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = n(),
    r = {
      frond: t.formatMessage({
        id: `learningBlock.FernSoriSporangiaAndSporeProduction.frond`,
        defaultMessage: `Frond · 2n`,
      }),
      sorus: t.formatMessage({
        id: `learningBlock.FernSoriSporangiaAndSporeProduction.sorus`,
        defaultMessage: `Sorus`,
      }),
      sporangia: t.formatMessage({
        id: `learningBlock.FernSoriSporangiaAndSporeProduction.sporangia`,
        defaultMessage: `Sporangia`,
      }),
      spores: t.formatMessage({
        id: `learningBlock.FernSoriSporangiaAndSporeProduction.spores`,
        defaultMessage: `Spores · n`,
      }),
    };
  return (0, h.jsx)(a, {
    animationUrl: f,
    assetsPath: g,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.FernSoriSporangiaAndSporeProduction.ariaLabel`,
      defaultMessage: `Locate sori on a fern sporophyte frond and identify the sporangia within each sorus as structures that produce haploid spores by meiosis.`,
    }),
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (s(),
      t(),
      i(),
      l(),
      u(),
      p(),
      (h = r()),
      (g = new URL(`.`, new URL(d, import.meta.url)).href));
  }))();
}
_();
export { m as FernSoriSporangiaAndSporeProductionVisualization };
//# sourceMappingURL=visualization-5d3dc17254ea.js.map
