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
import { n as u, t as d } from "./type-abce2ea9e6f8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `cytokinin-cell-division-and-bud-growth-v1-987d973f4a2b.json`,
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
      cytokinin: t.formatMessage(g.cytokinin),
      division: t.formatMessage(g.division),
      bud: t.formatMessage(g.bud),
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
          id: `learningBlock.plantHormones.cytokininCellDivisionAndBudGrowth.ariaLabel`,
          defaultMessage: `Cytokinin reaches a side bud attached to the parent stem, its meristem cells divide, and the same bud develops into an attached leafy shoot.`,
        },
        cytokinin: {
          id: `learningBlock.plantHormones.cytokininCellDivisionAndBudGrowth.cytokinin`,
          defaultMessage: `Cytokinin`,
        },
        division: {
          id: `learningBlock.plantHormones.cytokininCellDivisionAndBudGrowth.division`,
          defaultMessage: `Division`,
        },
        bud: {
          id: `learningBlock.plantHormones.cytokininCellDivisionAndBudGrowth.bud`,
          defaultMessage: `Leafy shoot`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-2ba29ec30597.js.map
