import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-11c776f3fcf0.js";
import { n as l, t as u } from "./type-4e450da83722.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `plant-guard-cell-turgor-stomatal-opening-v1-7eb0010738b6.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            waterEnters: t.formatMessage({
              id: `learningBlock.plantGuardCellTurgorStomatalOpening.waterEnters`,
              defaultMessage: `Water enters`,
            }),
            guardCells: t.formatMessage({
              id: `learningBlock.plantGuardCellTurgorStomatalOpening.guardCells`,
              defaultMessage: `Guard cells`,
            }),
            poreOpens: t.formatMessage({
              id: `learningBlock.plantGuardCellTurgorStomatalOpening.poreOpens`,
              defaultMessage: `Pore opens`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantGuardCellTurgorStomatalOpening.ariaLabel`,
            defaultMessage: `Two guard cells take up water, bow apart as their turgor rises, and reveal an open stomatal pore between the same cells`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-9f64415a2b5a.js.map
