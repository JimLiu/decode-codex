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
import { n as s, r as c, t as l } from "./asset-urls-11e07fa2eb2a.js";
import { n as u, t as d } from "./type-e36233912456.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `metaphase-one-independent-assortment-v1-d5a837a0340f.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      orientationA: t.formatMessage(g.orientationA),
      orientationB: t.formatMessage(g.orientationB),
      sameOrigin: t.formatMessage(g.sameOrigin),
      mixedOrigin: t.formatMessage(g.mixedOrigin),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.metaphaseOneIndependentAssortment.aria`,
          defaultMessage: `Two different meiotic cells display the alternative relative orientations of one long and one short homologous pair, producing MM/PP or MP/PM complementary chromosome combinations.`,
        },
        orientationA: {
          id: `learningBlock.metaphaseOneIndependentAssortment.orientationA`,
          defaultMessage: `Orientation A`,
        },
        orientationB: {
          id: `learningBlock.metaphaseOneIndependentAssortment.orientationB`,
          defaultMessage: `Orientation B`,
        },
        sameOrigin: {
          id: `learningBlock.metaphaseOneIndependentAssortment.sameOrigin`,
          defaultMessage: `MM / PP`,
        },
        mixedOrigin: {
          id: `learningBlock.metaphaseOneIndependentAssortment.mixedOrigin`,
          defaultMessage: `MP / PM`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-cbf17434695a.js.map
