import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-e0fcbe4d2d3f.js";
import { n as l, t as u } from "./type-f76c55fd1b22.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `biogeochemical-matter-cycling-versus-energy-flow-v1-b6b067a602e5.json`,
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
            sunlight: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalMatterCyclingVersusEnergyFlow.sunlight`,
              defaultMessage: `Sunlight`,
            }),
            matter: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalMatterCyclingVersusEnergyFlow.matter`,
              defaultMessage: `Matter cycles`,
            }),
            heat: t.formatMessage({
              id: `biogeochemicalCycles.biogeochemicalMatterCyclingVersusEnergyFlow.heat`,
              defaultMessage: `Heat leaves`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `biogeochemicalCycles.biogeochemicalMatterCyclingVersusEnergyFlow.ariaLabel`,
            defaultMessage: `Why can atoms cycle through an ecosystem while usable energy must enter and leave? Distinguish conserved cycling matter from usable energy that enters as sunlight and leaves organisms as dispersed heat.`,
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
//# sourceMappingURL=visualization-6113128e344f.js.map
