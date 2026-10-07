import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-b1aa2146fe45.js";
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
            `ecosystem-primary-productivity-gpp-npp-v1-b83bb6fc75e8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.ecosystemPrimaryProductivityGppNpp.ariaLabel`,
            defaultMessage: `A producer fixes 100 common rate units of gross primary productivity, uses 40 units in autotrophic producer respiration, and retains 60 units as net primary productivity; NPP equals GPP minus producer respiration and supplies new biomass to the food web.`,
          }),
          i = {
            sunlight: t.formatMessage({
              id: `learningBlock.ecosystemPrimaryProductivityGppNpp.sunlight`,
              defaultMessage: `Sunlight`,
            }),
            gpp: t.formatMessage({
              id: `learningBlock.ecosystemPrimaryProductivityGppNpp.gpp`,
              defaultMessage: `GPP 100`,
            }),
            npp: t.formatMessage({
              id: `learningBlock.ecosystemPrimaryProductivityGppNpp.npp`,
              defaultMessage: `NPP 60`,
            }),
            available: t.formatMessage({
              id: `learningBlock.ecosystemPrimaryProductivityGppNpp.available`,
              defaultMessage: `Available`,
            }),
            respiration: t.formatMessage({
              id: `learningBlock.ecosystemPrimaryProductivityGppNpp.respiration`,
              defaultMessage: `Rₐ 40`,
            }),
            equation: t.formatMessage({
              id: `learningBlock.ecosystemPrimaryProductivityGppNpp.equation`,
              defaultMessage: `GPP = NPP + Rₐ`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-7d8ded0ff631.js.map
