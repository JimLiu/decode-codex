import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-a557c884f6f0.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-phosphorus-reservoirs-and-return-pathways-v1-543784a1538a.json`,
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
            rock: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.rock`,
              defaultMessage: `Rock`,
            }),
            living: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.living`,
              defaultMessage: `Living P`,
            }),
            soil: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.soil`,
              defaultMessage: `Soil P`,
            }),
            water: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.water`,
              defaultMessage: `Water P`,
            }),
            sediment: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.sediment`,
              defaultMessage: `Sediment`,
            }),
            geological: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.geological`,
              defaultMessage: `Slow return`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalPhosphorusReservoirsAndReturnPathways.ariaLabel`,
            defaultMessage: `How do biological recycling and geological return connect one complete phosphorus cycle? Compare connected rock, soil, producer, consumer, decomposer, water, and sediment reservoirs with rapid biological and slower geological phosphate return.`,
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
//# sourceMappingURL=visualization-b52a181a9adc.js.map
