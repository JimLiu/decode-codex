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
import { n as u, t as d } from "./type-87082793c117.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `plant-statolith-gravity-sensing-v1-40d64b1c9171.json`,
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
      gravity: t.formatMessage(g.gravity),
      statoliths: t.formatMessage(g.statoliths),
      auxin: t.formatMessage(g.auxin),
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
          id: `learningBlock.plantHormones.plantStatolithGravitySensing.ariaLabel`,
          defaultMessage: `How does a root cap detect which direction is down?`,
        },
        gravity: {
          id: `learningBlock.plantHormones.plantStatolithGravitySensing.gravity`,
          defaultMessage: `Gravity`,
        },
        statoliths: {
          id: `learningBlock.plantHormones.plantStatolithGravitySensing.statoliths`,
          defaultMessage: `Statoliths`,
        },
        auxin: {
          id: `learningBlock.plantHormones.plantStatolithGravitySensing.auxin`,
          defaultMessage: `Auxin`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-1a1096b557b2.js.map
