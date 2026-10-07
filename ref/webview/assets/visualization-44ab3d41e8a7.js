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
import { n as u, t as d } from "./type-36434ad5d741.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiotic-sex-chromosome-segregation-v1-21525955cfd4.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    textReplacements: {
      parentX: `X`,
      parentY: `Y`,
      daughterX: `X`,
      daughterY: `Y`,
      gamete1: `X`,
      gamete2: `X`,
      gamete3: `Y`,
      gamete4: `Y`,
      divisionOne: t.formatMessage(g.divisionOne),
      divisionTwo: t.formatMessage(g.divisionTwo),
      outcome: t.formatMessage(g.outcome),
    },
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
          id: `learningBlock.meioticSexChromosomeSegregation.aria`,
          defaultMessage: `One typical XY germ cell separates its replicated X and shorter Y chromosomes in meiosis I, then separates sister chromatids in meiosis II to produce two X-bearing and two Y-bearing haploid gametes.`,
        },
        divisionOne: {
          id: `learningBlock.meioticSexChromosomeSegregation.divisionOne`,
          defaultMessage: `Meiosis I`,
        },
        divisionTwo: {
          id: `learningBlock.meioticSexChromosomeSegregation.divisionTwo`,
          defaultMessage: `Meiosis II`,
        },
        outcome: {
          id: `learningBlock.meioticSexChromosomeSegregation.outcome`,
          defaultMessage: `X or Y sperm`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-44ab3d41e8a7.js.map
