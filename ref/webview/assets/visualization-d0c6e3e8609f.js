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
import { n as u, t as d } from "./type-730967eec15c.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiotic-nondisjunction-outcome-comparison-v1-ea8c03d13e3a.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      heading: t.formatMessage(g.heading),
      divisionOne: t.formatMessage(g.divisionOne),
      divisionTwo: t.formatMessage(g.divisionTwo),
      onePlusA: t.formatMessage(g.onePlusA),
      onePlusB: t.formatMessage(g.onePlusB),
      oneMinusA: t.formatMessage(g.oneMinusA),
      oneMinusB: t.formatMessage(g.oneMinusB),
      twoPlus: t.formatMessage(g.twoPlus),
      twoMinus: t.formatMessage(g.twoMinus),
      twoNormalA: t.formatMessage(g.twoNormalA),
      twoNormalB: t.formatMessage(g.twoNormalB),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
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
      l(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.aria`,
          defaultMessage: `Meiosis-I nondisjunction yields n+1, n+1, n−1, n−1; meiosis-II nondisjunction yields n+1, n−1, n, n.`,
        },
        heading: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.heading`,
          defaultMessage: `Nondisjunction`,
        },
        divisionOne: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.divisionOne`,
          defaultMessage: `I`,
        },
        divisionTwo: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.divisionTwo`,
          defaultMessage: `II`,
        },
        onePlusA: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.onePlusA`,
          defaultMessage: `n+1`,
        },
        onePlusB: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.onePlusB`,
          defaultMessage: `n+1`,
        },
        oneMinusA: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.oneMinusA`,
          defaultMessage: `n−1`,
        },
        oneMinusB: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.oneMinusB`,
          defaultMessage: `n−1`,
        },
        twoPlus: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.twoPlus`,
          defaultMessage: `n+1`,
        },
        twoMinus: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.twoMinus`,
          defaultMessage: `n−1`,
        },
        twoNormalA: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.twoNormalA`,
          defaultMessage: `n`,
        },
        twoNormalB: {
          id: `learningBlock.meioticNondisjunctionOutcomeComparison.twoNormalB`,
          defaultMessage: `n`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-d0c6e3e8609f.js.map
