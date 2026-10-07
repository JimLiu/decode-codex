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
import { n as s, r as c, t as l } from "./asset-urls-1698edce641a.js";
import { n as u, t as d } from "./type-9b624db869d2.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `cell-type-specific-gene-expression-v1-def7ee8db162.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      same: t.formatMessage(g.same),
      cellA: t.formatMessage(g.cellA),
      cellB: t.formatMessage(g.cellB),
      outputs: t.formatMessage(g.outputs),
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
          id: `learningBlock.cellTypeSpecificGeneExpression.aria`,
          defaultMessage: `Two recognizable eukaryotic cells retain the same genome while different regulatory states activate different genes and produce different proteins.`,
        },
        same: {
          id: `learningBlock.cellTypeSpecificGeneExpression.same`,
          defaultMessage: `Same DNA`,
        },
        cellA: {
          id: `learningBlock.cellTypeSpecificGeneExpression.cellA`,
          defaultMessage: `Cell A`,
        },
        cellB: {
          id: `learningBlock.cellTypeSpecificGeneExpression.cellB`,
          defaultMessage: `Cell B`,
        },
        outputs: {
          id: `learningBlock.cellTypeSpecificGeneExpression.outputs`,
          defaultMessage: `Different proteins`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-7bbe76c72a35.js.map
