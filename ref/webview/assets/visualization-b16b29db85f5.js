import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-e29ca0dd9ed3.js";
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
            `ecosystem-energy-flow-versus-matter-cycling-v1-e2b86abaedbe.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.ecosystemEnergyFlowVersusMatterCycling.ariaLabel`,
            defaultMessage: `In one plant, rabbit, and fungal-decomposer ecosystem, energy enters as sunlight, passes through organisms, and exits as heat, while a separate matter pathway returns nutrients from decomposers to the same plant; energy flows one way and matter cycles.`,
          }),
          i = {
            energy: t.formatMessage({
              id: `learningBlock.ecosystemEnergyFlowVersusMatterCycling.energy`,
              defaultMessage: `Energy flows →`,
            }),
            heat: t.formatMessage({
              id: `learningBlock.ecosystemEnergyFlowVersusMatterCycling.heat`,
              defaultMessage: `Heat exits`,
            }),
            matter: t.formatMessage({
              id: `learningBlock.ecosystemEnergyFlowVersusMatterCycling.matter`,
              defaultMessage: `Matter cycles`,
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
//# sourceMappingURL=visualization-b16b29db85f5.js.map
