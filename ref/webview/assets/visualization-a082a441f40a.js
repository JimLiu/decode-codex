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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { t as l } from "./asset-urls-dd18001507b7.js";
import { n as u, t as d } from "./type-61c57c98ee7f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `sequential-colonization-of-land-by-life-v1-1806aec3c3f5.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      ocean: t.formatMessage(g.ocean),
      land: t.formatMessage(g.land),
      plants: t.formatMessage(g.plants),
      arthropods: t.formatMessage(g.arthropods),
      tetrapods: t.formatMessage(g.tetrapods),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.sequentialColonizationOfLandByLife.aria`,
          defaultMessage: `In what broad order did plants, arthropods, and tetrapods establish terrestrial ecosystems?`,
        },
        ocean: {
          id: `learningBlock.evolutionaryTime.sequentialColonizationOfLandByLife.ocean`,
          defaultMessage: `Ocean`,
        },
        land: {
          id: `learningBlock.evolutionaryTime.sequentialColonizationOfLandByLife.land`,
          defaultMessage: `Land`,
        },
        plants: {
          id: `learningBlock.evolutionaryTime.sequentialColonizationOfLandByLife.plants`,
          defaultMessage: `Plants`,
        },
        arthropods: {
          id: `learningBlock.evolutionaryTime.sequentialColonizationOfLandByLife.arthropods`,
          defaultMessage: `Arthropods`,
        },
        tetrapods: {
          id: `learningBlock.evolutionaryTime.sequentialColonizationOfLandByLife.tetrapods`,
          defaultMessage: `Tetrapods`,
        },
      })));
  }))();
}
_();
export { m as SequentialColonizationOfLandByLifeVisualization };
//# sourceMappingURL=visualization-a082a441f40a.js.map
