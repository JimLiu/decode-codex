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
import { n as u, t as d } from "./type-f023a589001e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `meiotic-nondisjunction-fertilization-trisomy-v1-8a0deef62ca6.json`,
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
      error: t.formatMessage(g.error),
      extraGamete: t.formatMessage(g.extraGamete),
      normalGamete: t.formatMessage(g.normalGamete),
      trisomy: t.formatMessage(g.trisomy),
      zygoteTotal: t.formatMessage(g.zygoteTotal),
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
          id: `learningBlock.meioticNondisjunctionFertilizationTrisomy.aria`,
          defaultMessage: `Chromosome-21 sister chromatids fail to separate, creating an abnormal 24-chromosome gamete with two copies; fertilization by a normal 23-chromosome gamete adds a third copy and produces a trisomy-21 zygote with 47 chromosomes.`,
        },
        error: {
          id: `learningBlock.meioticNondisjunctionFertilizationTrisomy.error`,
          defaultMessage: `Nondisjunction`,
        },
        extraGamete: {
          id: `learningBlock.meioticNondisjunctionFertilizationTrisomy.extraGameteCount`,
          defaultMessage: `n + 1 (24)`,
        },
        normalGamete: {
          id: `learningBlock.meioticNondisjunctionFertilizationTrisomy.normalGameteCount`,
          defaultMessage: `n (23)`,
        },
        trisomy: {
          id: `learningBlock.meioticNondisjunctionFertilizationTrisomy.trisomy`,
          defaultMessage: `Trisomy 21`,
        },
        zygoteTotal: {
          id: `learningBlock.meioticNondisjunctionFertilizationTrisomy.zygoteChromosomeCount`,
          defaultMessage: `2n + 1 (47)`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-23a26ab8ff88.js.map
