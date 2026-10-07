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
import { n as u, t as d } from "./type-e6bc5423dc0f.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `chromatin-accessibility-gene-expression-v1-236ef8e16fa9.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      closed: t.formatMessage(g.closed),
      off: t.formatMessage(g.off),
      open: t.formatMessage(g.open),
      on: t.formatMessage(g.on),
      same: t.formatMessage(g.same),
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
          id: `learningBlock.chromatinAccessibilityGeneExpression.aria`,
          defaultMessage: `The same DNA sequence is compared in tightly packed inaccessible chromatin and open accessible chromatin with RNA polymerase and transcript output.`,
        },
        closed: {
          id: `learningBlock.chromatinAccessibilityGeneExpression.closed`,
          defaultMessage: `Closed`,
        },
        off: {
          id: `learningBlock.chromatinAccessibilityGeneExpression.off`,
          defaultMessage: `OFF`,
        },
        open: {
          id: `learningBlock.chromatinAccessibilityGeneExpression.open`,
          defaultMessage: `Open`,
        },
        on: {
          id: `learningBlock.chromatinAccessibilityGeneExpression.on`,
          defaultMessage: `ON`,
        },
        same: {
          id: `learningBlock.chromatinAccessibilityGeneExpression.same`,
          defaultMessage: `Same DNA`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-4b83bc66c273.js.map
