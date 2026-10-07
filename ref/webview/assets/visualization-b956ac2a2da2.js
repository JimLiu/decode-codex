import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./type-cbad57cb2e22.js";
import { n as u, t as d } from "./flower-v1@3x-10304d9c01f4.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `angiosperm-double-fertilization-embryo-and-endosperm-v1-afc7c7dac2f6.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = n(),
    r = {
      ovule: t.formatMessage({
        id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.ovule`,
        defaultMessage: `Flower ovule`,
      }),
      egg: t.formatMessage({
        id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.egg`,
        defaultMessage: `Egg · n`,
      }),
      polarNuclei: t.formatMessage({
        id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.polarNuclei`,
        defaultMessage: `2 polar nuclei · n`,
      }),
      sperm: t.formatMessage({
        id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.sperm`,
        defaultMessage: `2 sperm · n`,
      }),
      zygote: t.formatMessage({
        id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.zygote`,
        defaultMessage: `Zygote → embryo · 2n`,
      }),
      endosperm: t.formatMessage({
        id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.endosperm`,
        defaultMessage: `Endosperm · 3n`,
      }),
    };
  return (0, h.jsx)(a, {
    animationUrl: f,
    assetsPath: g,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.AngiospermDoubleFertilizationEmbryoAndEndosperm.ariaLabel`,
      defaultMessage: `Follow two haploid sperm through one pollen tube into a flowering-plant ovule: one fuses with the haploid egg to form a diploid zygote, while the other joins two haploid polar nuclei to form triploid endosperm.`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (s(),
      t(),
      i(),
      l(),
      u(),
      p(),
      (h = r()),
      (g = new URL(`.`, new URL(d, import.meta.url)).href));
  }))();
}
_();
export { m as AngiospermDoubleFertilizationEmbryoAndEndospermVisualization };
//# sourceMappingURL=visualization-b956ac2a2da2.js.map
