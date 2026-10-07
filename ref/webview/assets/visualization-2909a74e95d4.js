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
import { n as s, r as c, t as l } from "./asset-urls-13aa9673626a.js";
import { n as u, t as d } from "./type-47746364e6cc.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bread-mold-sporangium-spore-release-v1-98684cd32e32.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      mold: t.formatMessage(g.mold),
      sporangium: t.formatMessage(g.sporangium),
      spores: t.formatMessage(g.spores),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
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
          id: `learningBlock.breadMoldSporangiumSporeRelease.aria`,
          defaultMessage: `Watch an upright bread-mold sporangiophore hold a sporangium that opens and disperses its previously enclosed asexual spores.`,
        },
        mold: {
          id: `learningBlock.breadMoldSporangiumSporeRelease.mold`,
          defaultMessage: `Mold`,
        },
        sporangium: {
          id: `learningBlock.breadMoldSporangiumSporeRelease.sporangium`,
          defaultMessage: `Sporangium`,
        },
        spores: {
          id: `learningBlock.breadMoldSporangiumSporeRelease.spores`,
          defaultMessage: `Spores`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-2909a74e95d4.js.map
