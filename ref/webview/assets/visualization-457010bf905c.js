import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-34fa4d2188aa.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-water-infiltration-and-groundwater-return-v1-54a28b25a150.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            infiltration: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterInfiltrationAndGroundwaterReturn.infiltration`,
              defaultMessage: `Infiltration`,
            }),
            groundwater: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterInfiltrationAndGroundwaterReturn.groundwater`,
              defaultMessage: `Groundwater`,
            }),
            discharge: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalWaterInfiltrationAndGroundwaterReturn.discharge`,
              defaultMessage: `Discharge`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalWaterInfiltrationAndGroundwaterReturn.ariaLabel`,
            defaultMessage: `How can precipitation return to surface water through groundwater? Trace one conserved water marker through precipitation, infiltration, connected soil pore spaces, groundwater movement, and discharge into surface water.`,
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
//# sourceMappingURL=visualization-457010bf905c.js.map
