import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-6f0a0aa819a2.js";
import { n as l, t as u } from "./type-b23f5a244906.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `animal-amniotic-egg-membranes-v1-64ff91c19cef.json`,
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
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.animalAmnioticEggMembranes.ariaLabel`,
            defaultMessage: `Amniotic egg and extraembryonic membranes: An amniotic egg encloses an embryo within a fluid-filled amnion, provides nutrients through a yolk sac, and includes an allantois extending toward the outer layer.`,
          }),
          mode: `static`,
          textReplacements: {
            outerLayer: t.formatMessage({
              id: `learningBlock.animalAmnioticEggMembranes.outerLayer`,
              defaultMessage: `Outer layer`,
            }),
            amnion: t.formatMessage({
              id: `learningBlock.animalAmnioticEggMembranes.amnion`,
              defaultMessage: `Amnion`,
            }),
            embryo: t.formatMessage({
              id: `learningBlock.animalAmnioticEggMembranes.embryo`,
              defaultMessage: `Embryo`,
            }),
            yolk: t.formatMessage({
              id: `learningBlock.animalAmnioticEggMembranes.yolk`,
              defaultMessage: `Yolk`,
            }),
            allantois: t.formatMessage({
              id: `learningBlock.animalAmnioticEggMembranes.allantois`,
              defaultMessage: `Allantois`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as AnimalAmnioticEggMembranesVisualization };
//# sourceMappingURL=visualization-e4a79ac6311d.js.map
