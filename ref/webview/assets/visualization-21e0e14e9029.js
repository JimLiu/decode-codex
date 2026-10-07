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
import { n as u, t as d } from "./type-dd55cfa4fea1.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `ethylene-fruit-ripening-feedback-v1-de12a0c2fa77.json`,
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
      ethylene: t.formatMessage(g.ethylene),
      unripe: t.formatMessage(g.unripe),
      ripe: t.formatMessage(g.ripe),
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
          id: `learningBlock.plantHormones.ethyleneFruitRipeningFeedback.ariaLabel`,
          defaultMessage: `How can one ripening fruit accelerate the ripening of another?`,
        },
        ethylene: {
          id: `learningBlock.plantHormones.ethyleneFruitRipeningFeedback.ethylene`,
          defaultMessage: `Ethylene`,
        },
        unripe: {
          id: `learningBlock.plantHormones.ethyleneFruitRipeningFeedback.unripe`,
          defaultMessage: `Unripe`,
        },
        ripe: {
          id: `learningBlock.plantHormones.ethyleneFruitRipeningFeedback.ripe`,
          defaultMessage: `Ripe`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-21e0e14e9029.js.map
