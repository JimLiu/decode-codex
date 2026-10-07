import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b6e1607abec3.js";
import { n as l, t as u } from "./type-9a0afcf611ce.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `predation-energy-and-population-effects-v1-b092ddf7bce9.json`,
        import.meta.url,
      ).href;
  }))();
}
function p({ presentationMode: e }) {
  let t = n(),
    r = {
      prey: t.formatMessage({
        id: `learningBlock.communityEcology.predationEnergyAndPopulationEffects.prey`,
        defaultMessage: `Prey`,
      }),
      predator: t.formatMessage({
        id: `learningBlock.communityEcology.predationEnergyAndPopulationEffects.predator`,
        defaultMessage: `Predator`,
      }),
      energy: t.formatMessage({
        id: `learningBlock.communityEcology.predationEnergyAndPopulationEffects.energy`,
        defaultMessage: `Food energy`,
      }),
    },
    i = t.formatMessage({
      id: `learningBlock.communityEcology.predationEnergyAndPopulationEffects.ariaLabel`,
      defaultMessage: `Distinguish the prey-to-predator direction of food-energy transfer from the predator's negative effect on prey.`,
    });
  return (0, m.jsx)(a, {
    animationUrl: d,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: i,
    mode: `static`,
    textReplacements: r,
    thumbnailAssetKey: l.thumbnailAssetKey,
    presentationMode: e,
  });
}
var m;
function h() {
  return (h = e(() => {
    (t(), i(), u(), o(), f(), (m = r()));
  }))();
}
h();
export { p as PredationEnergyAndPopulationEffectsVisualization };
//# sourceMappingURL=visualization-35dc077df21c.js.map
