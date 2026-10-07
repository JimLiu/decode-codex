import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-22a22f45a358.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-phosphorus-no-atmospheric-reservoir-v1-2da3d7da3432.json`,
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
            gases: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusNoAtmosphericReservoir.gases`,
              defaultMessage: `CO₂ + N₂`,
            }),
            rock: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusNoAtmosphericReservoir.rock`,
              defaultMessage: `Rock`,
            }),
            water: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusNoAtmosphericReservoir.water`,
              defaultMessage: `Water`,
            }),
            phosphorus: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusNoAtmosphericReservoir.phosphorus`,
              defaultMessage: `P stays below`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalPhosphorusNoAtmosphericReservoir.ariaLabel`,
            defaultMessage: `Why does the phosphorus cycle differ from the carbon and nitrogen cycles? Distinguish phosphorus's mainly geological, aquatic, and biological reservoirs from the major atmospheric gas reservoirs of carbon and nitrogen.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-794153f52f3f.js.map
