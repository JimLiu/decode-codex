import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c } from "./fern-sporophyte-v1@3x-22ce1d4c9727.js";
import { n as l } from "./conifer-tree-v1@3x-a422bf095f61.js";
import { n as u, t as d } from "./moss-gametophyte-v1@3x-692fdc591377.js";
import { n as f } from "./flowering-plant-v1@3x-263a646f1886.js";
import { n as p, t as m } from "./type-2b6de71a891e.js";
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(
        `plant-gametophyte-sporophyte-dominance-comparison-v1-ddd48a36effe.json`,
        import.meta.url,
      ).href;
  }))();
}
function _({ presentationMode: e }) {
  let t = n(),
    r = {
      moss: t.formatMessage({
        id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.moss`,
        defaultMessage: `Moss`,
      }),
      fern: t.formatMessage({
        id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.fern`,
        defaultMessage: `Fern`,
      }),
      cone: t.formatMessage({
        id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.cone`,
        defaultMessage: `Conifer`,
      }),
      flower: t.formatMessage({
        id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.flower`,
        defaultMessage: `Flower`,
      }),
      haploid: t.formatMessage({
        id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.haploid`,
        defaultMessage: `n`,
      }),
      diploid: t.formatMessage({
        id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.diploid`,
        defaultMessage: `2n`,
      }),
    };
  return (0, v.jsx)(a, {
    animationUrl: h,
    assetsPath: y,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantGametophyteSporophyteDominanceComparison.ariaLabel`,
      defaultMessage: `Compare the conspicuous haploid moss gametophyte with the dominant diploid sporophytes of ferns, conifers, and flowering plants while retaining both generations in every lineage.`,
    }),
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: p.thumbnailAssetKey,
    presentationMode: e,
  });
}
var v, y;
function b() {
  return (b = e(() => {
    (s(),
      t(),
      i(),
      m(),
      d(),
      c(),
      l(),
      f(),
      g(),
      (v = r()),
      (y = new URL(`.`, new URL(u, import.meta.url)).href));
  }))();
}
b();
export { _ as PlantGametophyteSporophyteDominanceComparisonVisualization };
//# sourceMappingURL=visualization-e4a57b7f0f8d.js.map
