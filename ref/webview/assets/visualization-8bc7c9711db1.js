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
import { n as u, t as d } from "./type-8520cf5c3419.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiosis-two-nondisjunction-segregation-v1-9d45e1056ea4.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      error: t.formatMessage(g.error),
      plus: t.formatMessage(g.plus),
      minus: t.formatMessage(g.minus),
      normalA: t.formatMessage(g.normalA),
      normalB: t.formatMessage(g.normalB),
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
          id: `learningBlock.meiosisTwoNondisjunctionSegregation.aria`,
          defaultMessage: `One haploid meiotic cell fails to separate its sister chromatids while its partner divides normally, yielding final gametes n+1, n−1, n, and n.`,
        },
        error: {
          id: `learningBlock.meiosisTwoNondisjunctionSegregation.error`,
          defaultMessage: `Meiosis II error`,
        },
        plus: {
          id: `learningBlock.meiosisTwoNondisjunctionSegregation.plus`,
          defaultMessage: `n+1`,
        },
        minus: {
          id: `learningBlock.meiosisTwoNondisjunctionSegregation.minus`,
          defaultMessage: `n−1`,
        },
        normalA: {
          id: `learningBlock.meiosisTwoNondisjunctionSegregation.normalA`,
          defaultMessage: `n`,
        },
        normalB: {
          id: `learningBlock.meiosisTwoNondisjunctionSegregation.normalB`,
          defaultMessage: `n`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8bc7c9711db1.js.map
