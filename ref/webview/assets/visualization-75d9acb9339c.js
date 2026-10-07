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
import { n as u, t as d } from "./type-9ed00bb79a1b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `plant-cell-wall-membrane-and-vacuole-v1-2aaed6f90941.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      wall: t.formatMessage(g.wall),
      membrane: t.formatMessage(g.membrane),
      vacuole: t.formatMessage(g.vacuole),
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
          id: `learningBlock.plantCellWallMembraneAndVacuole.aria`,
          defaultMessage: `How do a plant cell's wall, plasma membrane, and central vacuole differ: Cell wall, Membrane, Vacuole.`,
        },
        wall: {
          id: `learningBlock.plantCellWallMembraneAndVacuole.wall`,
          defaultMessage: `Cell wall`,
        },
        membrane: {
          id: `learningBlock.plantCellWallMembraneAndVacuole.membrane`,
          defaultMessage: `Membrane`,
        },
        vacuole: {
          id: `learningBlock.plantCellWallMembraneAndVacuole.vacuole`,
          defaultMessage: `Vacuole`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-75d9acb9339c.js.map
