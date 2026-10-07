import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./flower-v1@3x-10304d9c01f4.js";
import { n as u, t as d } from "./type-90bfb33d04c2.js";
import { n as f } from "./fruit-cross-section-v1@3x-d76e692e88d0.js";
var p;
function m() {
  return (m = e(() => {
    p =
      `` +
      new URL(
        `angiosperm-flower-fertilization-fruit-and-seeds-v1-f40884b1b245.json`,
        import.meta.url,
      ).href;
  }))();
}
function h({ presentationMode: e }) {
  let t = n(),
    r = {
      flower: t.formatMessage({
        id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.flower`,
        defaultMessage: `Flower`,
      }),
      ovary: t.formatMessage({
        id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.ovary`,
        defaultMessage: `Ovary + ovule`,
      }),
      pollen: t.formatMessage({
        id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.pollen`,
        defaultMessage: `Pollen`,
      }),
      tube: t.formatMessage({
        id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.tube`,
        defaultMessage: `Pollen tube`,
      }),
      fruit: t.formatMessage({
        id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.fruit`,
        defaultMessage: `Ovary → fruit`,
      }),
      seeds: t.formatMessage({
        id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.seeds`,
        defaultMessage: `Enclosed seeds`,
      }),
    };
  return (0, g.jsx)(a, {
    animationUrl: p,
    assetsPath: _,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.AngiospermFlowerFertilizationFruitAndSeeds.ariaLabel`,
      defaultMessage: `Trace one recognizable flower and its enclosed ovule through pollen landing, pollen-tube sperm delivery, fertilization, and development of that same ovary into a seed-containing fruit.`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var g, _;
function v() {
  return (v = e(() => {
    (s(),
      t(),
      i(),
      d(),
      c(),
      f(),
      m(),
      (g = r()),
      (_ = new URL(`.`, new URL(l, import.meta.url)).href));
  }))();
}
v();
export { h as AngiospermFlowerFertilizationFruitAndSeedsVisualization };
//# sourceMappingURL=visualization-2e01d875badb.js.map
