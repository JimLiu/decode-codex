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
import { n as u, t as d } from "./type-1805cba087c8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `auxin-acid-growth-cell-elongation-v1-c7390eaea504.json`,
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
      auxin: t.formatMessage(g.auxin),
      protons: t.formatMessage(g.protons),
      wall: t.formatMessage(g.wall),
      turgor: t.formatMessage(g.turgor),
      elongation: t.formatMessage(g.elongation),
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
          id: `learningBlock.plantHormones.auxinAcidGrowthCellElongation.ariaLabel`,
          defaultMessage: `How can auxin make a shoot cell elongate?`,
        },
        auxin: {
          id: `learningBlock.plantHormones.auxinAcidGrowthCellElongation.auxin`,
          defaultMessage: `Auxin`,
        },
        protons: {
          id: `learningBlock.plantHormones.auxinAcidGrowthCellElongation.protons`,
          defaultMessage: `H⁺`,
        },
        wall: {
          id: `learningBlock.plantHormones.auxinAcidGrowthCellElongation.wall`,
          defaultMessage: `Wall loosens`,
        },
        turgor: {
          id: `learningBlock.plantHormones.auxinAcidGrowthCellElongation.turgor`,
          defaultMessage: `Turgor`,
        },
        elongation: {
          id: `learningBlock.plantHormones.auxinAcidGrowthCellElongation.elongation`,
          defaultMessage: `Elongation`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-bd6ff53fce16.js.map
