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
import { n as u, t as d } from "./type-ea30f50b04d8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `index-fossil-correlation-across-rock-layers-v1-3822a6ea9eef.json`,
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
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      siteA: t.formatMessage(g.siteA),
      siteB: t.formatMessage(g.siteB),
      sameInterval: t.formatMessage(g.sameInterval),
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
          id: `learningBlock.evolutionaryTime.indexFossilCorrelationAcrossRockLayers.aria`,
          defaultMessage: `How can the same distinctive fossil correlate separated rock layers?`,
        },
        siteA: {
          id: `learningBlock.evolutionaryTime.indexFossilCorrelationAcrossRockLayers.siteA`,
          defaultMessage: `Site A`,
        },
        siteB: {
          id: `learningBlock.evolutionaryTime.indexFossilCorrelationAcrossRockLayers.siteB`,
          defaultMessage: `Site B`,
        },
        sameInterval: {
          id: `learningBlock.evolutionaryTime.indexFossilCorrelationAcrossRockLayers.sameInterval`,
          defaultMessage: `Same interval`,
        },
      })));
  }))();
}
_();
export { m as IndexFossilCorrelationAcrossRockLayersVisualization };
//# sourceMappingURL=visualization-c8cbbe0d2f5f.js.map
