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
import { n as u, t as d } from "./type-903f216ef2d9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiosis-and-genetic-diversity-v1-c80e54e5f49b.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      diploid: t.formatMessage(g.diploid),
      meiosisOne: t.formatMessage(g.meiosisOne),
      meiosisTwo: t.formatMessage(g.meiosisTwo),
      haploid: t.formatMessage(g.haploid),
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
          id: `learningBlock.meiosisAndGeneticDiversity.aria`,
          defaultMessage: `One replicated diploid germ cell undergoes meiosis I and meiosis II to produce four haploid gametes carrying distinguishable parental chromosome segments.`,
        },
        diploid: {
          id: `learningBlock.meiosisAndGeneticDiversity.diploid`,
          defaultMessage: `2n`,
        },
        meiosisOne: {
          id: `learningBlock.meiosisAndGeneticDiversity.meiosisOne`,
          defaultMessage: `Meiosis I`,
        },
        meiosisTwo: {
          id: `learningBlock.meiosisAndGeneticDiversity.meiosisTwo`,
          defaultMessage: `Meiosis II`,
        },
        haploid: {
          id: `learningBlock.meiosisAndGeneticDiversity.haploid`,
          defaultMessage: `4 × n`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-34e4d6db7906.js.map
