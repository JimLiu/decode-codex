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
import { n as s, r as c, t as l } from "./asset-urls-d123914bbcd6.js";
import { n as u, t as d } from "./type-1ca05a6f8caf.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`paramecium-cell-structure-v1-f0be1e3dc033.json`, import.meta.url)
        .href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      cilia: t.formatMessage(g.cilia),
      nuclei: t.formatMessage(g.nuclei),
      oralGroove: t.formatMessage(g.oralGroove),
      foodVacuole: t.formatMessage(g.foodVacuole),
      contractileVacuole: t.formatMessage(g.contractileVacuole),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: n,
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
          id: `learningBlock.parameciumCellStructure.aria`,
          defaultMessage: `Inspect one paramecium with surface cilia, a feeding oral groove, separate macro- and micronuclei, a food vacuole, and a contractile vacuole that removes excess water.`,
        },
        cilia: {
          id: `learningBlock.parameciumCellStructure.cilia`,
          defaultMessage: `Cilia`,
        },
        nuclei: {
          id: `learningBlock.parameciumCellStructure.nuclei`,
          defaultMessage: `Nuclei`,
        },
        oralGroove: {
          id: `learningBlock.parameciumCellStructure.oralGroove`,
          defaultMessage: `Oral groove`,
        },
        foodVacuole: {
          id: `learningBlock.parameciumCellStructure.foodVacuole`,
          defaultMessage: `Food vacuole`,
        },
        contractileVacuole: {
          id: `learningBlock.parameciumCellStructure.contractileVacuole`,
          defaultMessage: `Contractile vacuole`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-23132b3262d9.js.map
