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
import { i as s, r as c, t as l } from "./asset-urls-bc284ac40d1b.js";
import { n as u, t as d } from "./type-3112f6a513b6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `plant-cell-structure-and-function-v1-acd5d0ac7ef9.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      wall: t.formatMessage(g.wall),
      chloroplast: t.formatMessage(g.chloroplast),
      vacuole: t.formatMessage(g.vacuole),
      mitochondrion: t.formatMessage(g.mitochondrion),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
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
      c(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.plantCellStructureAndFunction.aria`,
          defaultMessage: `Which plant-cell structures support photosynthesis, storage, and shared cellular respiration: Cell wall, Chloroplast, Vacuole, Mitochondrion.`,
        },
        wall: {
          id: `learningBlock.plantCellStructureAndFunction.wall`,
          defaultMessage: `Cell wall`,
        },
        chloroplast: {
          id: `learningBlock.plantCellStructureAndFunction.chloroplast`,
          defaultMessage: `Chloroplast`,
        },
        vacuole: {
          id: `learningBlock.plantCellStructureAndFunction.vacuole`,
          defaultMessage: `Vacuole`,
        },
        mitochondrion: {
          id: `learningBlock.plantCellStructureAndFunction.mitochondrion`,
          defaultMessage: `Mitochondrion`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-8500cdee1025.js.map
