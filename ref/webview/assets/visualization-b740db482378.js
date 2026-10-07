import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-f26d8b834324.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `trophic-transfer-efficiency-and-heat-loss-v1-d6a6000b04c0.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.trophicTransferEfficiencyAndHeatLoss.ariaLabel`,
            defaultMessage: `A rabbit receives 100 illustrative energy and organic-matter units; its metabolism releases 70 as heat, 20 enters waste or uneaten detrital pathways for decomposers, and 10 remains as new production available to a hawk. The approximately ten-percent transfer is an example, not a universal law.`,
          }),
          i = {
            input: t.formatMessage({
              id: `learningBlock.trophicTransferEfficiencyAndHeatLoss.input`,
              defaultMessage: `Input 100`,
            }),
            heat: t.formatMessage({
              id: `learningBlock.trophicTransferEfficiencyAndHeatLoss.heat`,
              defaultMessage: `Heat 70`,
            }),
            detritus: t.formatMessage({
              id: `learningBlock.trophicTransferEfficiencyAndHeatLoss.detritus`,
              defaultMessage: `Detritus 20`,
            }),
            next: t.formatMessage({
              id: `learningBlock.trophicTransferEfficiencyAndHeatLoss.next`,
              defaultMessage: `Next level 10`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-b740db482378.js.map
