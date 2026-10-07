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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-12cccf874cb5.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `rough-versus-smooth-endoplasmic-reticulum-v1-e2a329738861.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      roughEr: t.formatMessage(g.roughEr),
      proteins: t.formatMessage(g.proteins),
      smoothEr: t.formatMessage(g.smoothEr),
      lipids: t.formatMessage(g.lipids),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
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
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.roughVersusSmoothEndoplasmicReticulum.aria`,
          defaultMessage: `Why do rough and smooth endoplasmic reticulum have different cellular functions: Rough ER, Proteins, Smooth ER, Lipids.`,
        },
        roughEr: {
          id: `learningBlock.roughVersusSmoothEndoplasmicReticulum.roughEr`,
          defaultMessage: `Rough ER`,
        },
        proteins: {
          id: `learningBlock.roughVersusSmoothEndoplasmicReticulum.proteins`,
          defaultMessage: `Proteins`,
        },
        smoothEr: {
          id: `learningBlock.roughVersusSmoothEndoplasmicReticulum.smoothEr`,
          defaultMessage: `Smooth ER`,
        },
        lipids: {
          id: `learningBlock.roughVersusSmoothEndoplasmicReticulum.lipids`,
          defaultMessage: `Lipids`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8e7127aea308.js.map
