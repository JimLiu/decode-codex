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
import { n as u, t as d } from "./type-46c3ec3902e8.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiosis-one-nondisjunction-segregation-v1-8a5b25a97973.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      error: t.formatMessage(g.error),
      plusA: t.formatMessage(g.plusA),
      plusB: t.formatMessage(g.plusB),
      minusA: t.formatMessage(g.minusA),
      minusB: t.formatMessage(g.minusB),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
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
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.meiosisOneNondisjunctionSegregation.aria`,
          defaultMessage: `Both homologous chromosomes move to the same meiosis-I pole, so the four final gametes contain n+1, n+1, n−1, and n−1 chromosome sets.`,
        },
        error: {
          id: `learningBlock.meiosisOneNondisjunctionSegregation.error`,
          defaultMessage: `Meiosis I error`,
        },
        plusA: {
          id: `learningBlock.meiosisOneNondisjunctionSegregation.plusA`,
          defaultMessage: `n+1`,
        },
        plusB: {
          id: `learningBlock.meiosisOneNondisjunctionSegregation.plusB`,
          defaultMessage: `n+1`,
        },
        minusA: {
          id: `learningBlock.meiosisOneNondisjunctionSegregation.minusA`,
          defaultMessage: `n−1`,
        },
        minusB: {
          id: `learningBlock.meiosisOneNondisjunctionSegregation.minusB`,
          defaultMessage: `n−1`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-7be8612af575.js.map
