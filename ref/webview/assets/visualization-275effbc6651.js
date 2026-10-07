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
import { t as l } from "./asset-urls-c4d632059b62.js";
import { n as u, t as d } from "./type-16af45aaa5a5.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fossilization-burial-mineralization-exposure-v1-9369838de0af.json`,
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
      burial: t.formatMessage(g.burial),
      minerals: t.formatMessage(g.minerals),
      exposure: t.formatMessage(g.exposure),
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
          id: `learningBlock.evolutionaryTime.fossilizationBurialMineralizationExposure.aria`,
          defaultMessage: `How do rapid burial, mineral replacement, and later exposure produce an accessible fossil?`,
        },
        burial: {
          id: `learningBlock.evolutionaryTime.fossilizationBurialMineralizationExposure.burial`,
          defaultMessage: `Burial`,
        },
        minerals: {
          id: `learningBlock.evolutionaryTime.fossilizationBurialMineralizationExposure.minerals`,
          defaultMessage: `Minerals`,
        },
        exposure: {
          id: `learningBlock.evolutionaryTime.fossilizationBurialMineralizationExposure.exposure`,
          defaultMessage: `Exposure`,
        },
      })));
  }))();
}
_();
export { m as FossilizationBurialMineralizationExposureVisualization };
//# sourceMappingURL=visualization-275effbc6651.js.map
