import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c } from "./fern-sporophyte-v1@3x-22ce1d4c9727.js";
import { n as l } from "./conifer-tree-v1@3x-a422bf095f61.js";
import { n as u, t as d } from "./moss-with-sporophyte-v1@3x-c149ec38b5d8.js";
import { n as f } from "./flowering-plant-v1@3x-263a646f1886.js";
import { n as p, t as m } from "./type-c08e9adeca21.js";
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(
        `plant-evolution-vascular-tissue-seeds-and-flowers-v1-9f8a196c03a7.json`,
        import.meta.url,
      ).href;
  }))();
}
function _({ presentationMode: e }) {
  let t = n(),
    r = {
      moss: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.moss`,
        defaultMessage: `Moss`,
      }),
      fern: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.fern`,
        defaultMessage: `Fern`,
      }),
      cone: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.cone`,
        defaultMessage: `Conifer`,
      }),
      flower: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.flower`,
        defaultMessage: `Flower`,
      }),
      vascular: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.vascular`,
        defaultMessage: `Vessels`,
      }),
      seeds: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.seeds`,
        defaultMessage: `Seeds`,
      }),
      flowers: t.formatMessage({
        id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.flowers`,
        defaultMessage: `Flowers`,
      }),
    };
  return (0, v.jsx)(a, {
    animationUrl: h,
    assetsPath: y,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantEvolutionVascularTissueSeedsAndFlowers.ariaLabel`,
      defaultMessage: `Place vascular tissue, seeds, and flowers at successive shared-ancestry branch points without portraying living lineages as a linear ladder.`,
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
export { _ as PlantEvolutionVascularTissueSeedsAndFlowersVisualization };
//# sourceMappingURL=visualization-dcca0c8d8a7a.js.map
