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
import { n as u, t as d } from "./type-4fd95528f685.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `homologous-chromosome-segregation-meiosis-one-v1-6336b3b72c48.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      diploid: t.formatMessage(g.diploid),
      division: t.formatMessage(g.division),
      haploid: t.formatMessage(g.haploid),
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
          id: `learningBlock.homologousChromosomeSegregationMeiosisOne.aria`,
          defaultMessage: `A replicated maternal homolog and replicated paternal homolog separate toward opposite poles, yielding two haploid cells while the sister chromatids in each chromosome remain joined.`,
        },
        diploid: {
          id: `learningBlock.homologousChromosomeSegregationMeiosisOne.diploid`,
          defaultMessage: `2n`,
        },
        division: {
          id: `learningBlock.homologousChromosomeSegregationMeiosisOne.division`,
          defaultMessage: `Meiosis I`,
        },
        haploid: {
          id: `learningBlock.homologousChromosomeSegregationMeiosisOne.haploid`,
          defaultMessage: `n + n`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-990501eb3f95.js.map
