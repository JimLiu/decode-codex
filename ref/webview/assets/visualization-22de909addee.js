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
import { n as s, r as c, t as l } from "./asset-urls-3779e7102bbf.js";
import { n as u, t as d } from "./type-cccc281bbee7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `biodiversity-functional-redundancy-v1-a1b19dd1701c.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      twoPollinators: t.formatMessage(g.twoPollinators),
      disturbance: t.formatMessage(g.disturbance),
      retained: t.formatMessage(g.retained),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.ariaLabel),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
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
        twoPollinators: {
          id: `learningBlock.biodiversityFunctionalRedundancy.twoPollinators`,
          defaultMessage: `Two pollinators`,
        },
        disturbance: {
          id: `learningBlock.biodiversityFunctionalRedundancy.disturbance`,
          defaultMessage: `Disturbance`,
        },
        retained: {
          id: `learningBlock.biodiversityFunctionalRedundancy.retained`,
          defaultMessage: `Pollination remains`,
        },
        ariaLabel: {
          id: `learningBlock.biodiversityFunctionalRedundancy.ariaLabel`,
          defaultMessage: `A bumblebee and a hoverfly both connect to the same flowering plant; after the bumblebee is lost, the hoverfly remains and pollination continues in this represented case.`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-22de909addee.js.map
