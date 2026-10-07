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
import { n as u, t as d } from "./type-41099eb227b7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `shade-avoidance-red-far-red-signaling-v1-09b78ab507b8.json`,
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
      shade: t.formatMessage(g.shade),
      signals: t.formatMessage(g.signals),
      growth: t.formatMessage(g.growth),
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
          id: `learningBlock.plantHormones.shadeAvoidanceRedFarRedSignaling.ariaLabel`,
          defaultMessage: `How does neighboring vegetation make a plant lengthen its stem toward available light?`,
        },
        shade: {
          id: `learningBlock.plantHormones.shadeAvoidanceRedFarRedSignaling.shade`,
          defaultMessage: `Shade`,
        },
        signals: {
          id: `learningBlock.plantHormones.shadeAvoidanceRedFarRedSignaling.signals`,
          defaultMessage: `Auxin + GA`,
        },
        growth: {
          id: `learningBlock.plantHormones.shadeAvoidanceRedFarRedSignaling.growth`,
          defaultMessage: `Growth`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-edf14a531fb8.js.map
