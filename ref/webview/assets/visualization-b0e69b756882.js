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
import { n as f, t as p } from "./type-5a4bba801ffe.js";
import { n as m } from "./flowering-plant-v1@3x-263a646f1886.js";
var h;
function g() {
  return (g = e(() => {
    h =
      `` +
      new URL(
        `plant-diversity-and-life-cycles-v1-b296740d81ff.json`,
        import.meta.url,
      ).href;
  }))();
}
function _({ presentationMode: e }) {
  let t = n(),
    r = {
      moss: t.formatMessage({
        id: `learningBlock.PlantDiversityAndLifeCycles.moss`,
        defaultMessage: `Moss`,
      }),
      fern: t.formatMessage({
        id: `learningBlock.PlantDiversityAndLifeCycles.fern`,
        defaultMessage: `Fern`,
      }),
      cone: t.formatMessage({
        id: `learningBlock.PlantDiversityAndLifeCycles.cone`,
        defaultMessage: `Conifer`,
      }),
      flower: t.formatMessage({
        id: `learningBlock.PlantDiversityAndLifeCycles.flower`,
        defaultMessage: `Flower`,
      }),
      spores: t.formatMessage({
        id: `learningBlock.PlantDiversityAndLifeCycles.spores`,
        defaultMessage: `Spores`,
      }),
      seeds: t.formatMessage({
        id: `learningBlock.PlantDiversityAndLifeCycles.seeds`,
        defaultMessage: `Seeds`,
      }),
    };
  return (0, v.jsx)(a, {
    animationUrl: h,
    assetsPath: y,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantDiversityAndLifeCycles.ariaLabel`,
      defaultMessage: `Compare four major living land-plant groups by their recognizable body forms and their spore-based or seed-based reproduction.`,
    }),
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: f.thumbnailAssetKey,
    presentationMode: e,
  });
}
var v, y;
function b() {
  return (b = e(() => {
    (s(),
      t(),
      i(),
      p(),
      d(),
      c(),
      l(),
      m(),
      g(),
      (v = r()),
      (y = new URL(`.`, new URL(u, import.meta.url)).href));
  }))();
}
b();
export { _ as PlantDiversityAndLifeCyclesVisualization };
//# sourceMappingURL=visualization-b0e69b756882.js.map
