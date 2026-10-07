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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-dace53f04818.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `mitosis-chromosome-segregation-v1-411d01946b54.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      align: t.formatMessage(g.align),
      separate: t.formatMessage(g.separate),
      twoNuclei: t.formatMessage(g.twoNuclei),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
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
        aria: {
          id: `learningBlock.mitosisChromosomeSegregation.aria`,
          defaultMessage: `Mitotic chromosome segregation: one duplicated chromosome aligns at the metaphase equator, attaches to opposite spindle poles, separates into matching sister chromatids, and becomes enclosed in two reformed daughter nuclei.`,
        },
        align: {
          id: `learningBlock.mitosisChromosomeSegregation.align`,
          defaultMessage: `Align`,
        },
        separate: {
          id: `learningBlock.mitosisChromosomeSegregation.separate`,
          defaultMessage: `Separate`,
        },
        twoNuclei: {
          id: `learningBlock.mitosisChromosomeSegregation.twoNuclei`,
          defaultMessage: `2 nuclei`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-d18f63fdfe78.js.map
