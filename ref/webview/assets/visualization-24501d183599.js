import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, r as o, t as s } from "./asset-urls-618233c75fdc.js";
import {
  n as c,
  t as l,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as u, t as d } from "./type-581b22ad7267.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `tendril-thigmotropism-touch-coiling-v1-c5a0d1a455ed.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(l, {
    animationUrl: f,
    assetsPath: o,
    imageAssetUrls: a,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `animated`,
    textReplacements: {
      touch: t.formatMessage(g.touch),
      growth: t.formatMessage(g.growth),
      coil: t.formatMessage(g.coil),
    },
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      c(),
      d(),
      p(),
      (h = i()),
      (g = t({
        ariaLabel: {
          id: `learningBlock.plantHormones.tendrilThigmotropismTouchCoiling.ariaLabel`,
          defaultMessage: `How does a plant tendril coil around a support after it senses touch?`,
        },
        touch: {
          id: `learningBlock.plantHormones.tendrilThigmotropismTouchCoiling.touch`,
          defaultMessage: `Touch`,
        },
        growth: {
          id: `learningBlock.plantHormones.tendrilThigmotropismTouchCoiling.growth`,
          defaultMessage: `Growth`,
        },
        coil: {
          id: `learningBlock.plantHormones.tendrilThigmotropismTouchCoiling.coil`,
          defaultMessage: `Coil`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-24501d183599.js.map
