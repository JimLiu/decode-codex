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
import { n as s, t as c } from "./type-3ed86fb590b6.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`animal-v1@3x-5bbb15a1b927.webp?as=url`, import.meta.url).href;
  }))();
}
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(`plant-v1@3x-529c955359c3.webp?as=url`, import.meta.url).href;
  }))();
}
var p;
function m() {
  return (m = e(() => {
    (u(), f(), (p = { "animal-v1@3x.webp": l, "plant-v1@3x.webp": d }));
  }))();
}
function h({ presentationMode: e = `standard` }) {
  let t = r();
  return (0, g.jsx)(o, {
    animationUrl: _,
    ariaLabel: t.formatMessage(v.aria),
    imageAssetUrls: p,
    mode: `static`,
    thumbnailAssetKey: s.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      cellulose: t.formatMessage(v.cellulose),
      structure: t.formatMessage(v.structure),
      linear: t.formatMessage(v.linear),
      starch: t.formatMessage(v.starch),
      plantStorage: t.formatMessage(v.plantStorage),
      branched: t.formatMessage(v.branched),
      glycogen: t.formatMessage(v.glycogen),
      animalStorage: t.formatMessage(v.animalStorage),
      moreBranched: t.formatMessage(v.moreBranched),
    },
  });
}
var g, _, v;
function y() {
  return (y = e(() => {
    (m(),
      n(),
      a(),
      c(),
      (g = i()),
      (_ = new URL(
        `` +
          new URL(
            `carbohydrate-structure-function-v1-bd341cd48d46.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (v = t({
        cellulose: {
          id: `learningBlock.carbohydrateStructureFunction.cellulose`,
          defaultMessage: `Cellulose`,
        },
        structure: {
          id: `learningBlock.carbohydrateStructureFunction.structure`,
          defaultMessage: `Support`,
        },
        linear: {
          id: `learningBlock.carbohydrateStructureFunction.linear`,
          defaultMessage: `Linear`,
        },
        starch: {
          id: `learningBlock.carbohydrateStructureFunction.starch`,
          defaultMessage: `Starch`,
        },
        plantStorage: {
          id: `learningBlock.carbohydrateStructureFunction.plantStorage`,
          defaultMessage: `Storage`,
        },
        branched: {
          id: `learningBlock.carbohydrateStructureFunction.branched`,
          defaultMessage: `Branched`,
        },
        glycogen: {
          id: `learningBlock.carbohydrateStructureFunction.glycogen`,
          defaultMessage: `Glycogen`,
        },
        animalStorage: {
          id: `learningBlock.carbohydrateStructureFunction.animalStorage`,
          defaultMessage: `Storage`,
        },
        moreBranched: {
          id: `learningBlock.carbohydrateStructureFunction.moreBranched`,
          defaultMessage: `More branched`,
        },
        aria: {
          id: `learningBlock.carbohydrateStructureFunction.aria`,
          defaultMessage: `The same sugar monomers form polysaccharides with different functions: linear cellulose supports plants, branched starch stores energy in plants, and more-branched glycogen stores energy in animals.`,
        },
      })));
  }))();
}
y();
export { h as Visualization };
//# sourceMappingURL=visualization-24994fdddc3b.js.map
