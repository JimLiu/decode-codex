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
import { n as s, r as c, t as l } from "./asset-urls-d9b0019c52e2.js";
import { n as u, t as d } from "./type-67b650603009.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `enzyme-structure-and-function-v1-3fe79d5a6ded.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      enzyme: t.formatMessage(g.enzyme),
      activeSite: t.formatMessage(g.activeSite),
      substrate: t.formatMessage(g.substrate),
      products: t.formatMessage(g.products),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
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
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.enzymeStructureAndFunction.aria`,
          defaultMessage: `Which enzyme structures bind and transform a specific substrate? Identify how a folded enzyme's complementary active site binds a specific substrate, converts it to products, and remains available for another catalytic reaction.`,
        },
        enzyme: {
          id: `learningBlock.enzymeStructureAndFunction.enzyme`,
          defaultMessage: `Enzyme`,
        },
        activeSite: {
          id: `learningBlock.enzymeStructureAndFunction.activeSite`,
          defaultMessage: `Active site`,
        },
        substrate: {
          id: `learningBlock.enzymeStructureAndFunction.substrate`,
          defaultMessage: `Substrate`,
        },
        products: {
          id: `learningBlock.enzymeStructureAndFunction.products`,
          defaultMessage: `Products`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8988af2e4e3f.js.map
