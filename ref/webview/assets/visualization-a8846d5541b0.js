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
import { n as s, r as c, t as l } from "./asset-urls-a7dfdc097335.js";
import { n as u, t as d } from "./type-cb11e0c6fd49.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `animal-cell-cytokinesis-cleavage-v1-1b09fbbe1755.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      twoNuclei: t.formatMessage(g.twoNuclei),
      furrow: t.formatMessage(g.furrow),
      daughterCells: t.formatMessage(g.daughterCells),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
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
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.animalCellCytokinesisCleavage.aria`,
          defaultMessage: `Animal-cell cytokinesis: after mitosis has already produced two nuclei, an equatorial cleavage furrow constricts the plasma membrane and divides one cytoplasm into two daughter cells.`,
        },
        twoNuclei: {
          id: `learningBlock.animalCellCytokinesisCleavage.twoNuclei`,
          defaultMessage: `2 nuclei`,
        },
        furrow: {
          id: `learningBlock.animalCellCytokinesisCleavage.furrow`,
          defaultMessage: `Cleavage furrow`,
        },
        daughterCells: {
          id: `learningBlock.animalCellCytokinesisCleavage.daughterCells`,
          defaultMessage: `2 daughter cells`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-a8846d5541b0.js.map
