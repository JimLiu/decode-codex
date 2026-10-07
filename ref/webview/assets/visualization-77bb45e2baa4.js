import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-846d6fd82f4e.js";
import { n as c, t as l } from "./flower-v1@3x-10304d9c01f4.js";
import { n as u, t as d } from "./type-a7661cf22b89.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `plant-pollen-fertilization-without-standing-water-v1-d46790a6ab01.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = n(),
    r = {
      flower: t.formatMessage({
        id: `learningBlock.PlantPollenFertilizationWithoutStandingWater.flower`,
        defaultMessage: `Flower`,
      }),
      pollen: t.formatMessage({
        id: `learningBlock.PlantPollenFertilizationWithoutStandingWater.pollen`,
        defaultMessage: `Pollen`,
      }),
      ovule: t.formatMessage({
        id: `learningBlock.PlantPollenFertilizationWithoutStandingWater.ovule`,
        defaultMessage: `Ovule + egg · n`,
      }),
      tube: t.formatMessage({
        id: `learningBlock.PlantPollenFertilizationWithoutStandingWater.tube`,
        defaultMessage: `Internal pollen tube`,
      }),
      zygote: t.formatMessage({
        id: `learningBlock.PlantPollenFertilizationWithoutStandingWater.zygote`,
        defaultMessage: `Zygote · 2n`,
      }),
    };
  return (0, h.jsx)(a, {
    animationUrl: f,
    assetsPath: g,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.PlantPollenFertilizationWithoutStandingWater.ariaLabel`,
      defaultMessage: `Follow pollen landing on a recognizable flower, internal pollen-tube sperm transport to a protected haploid egg, and formation of a visible diploid zygote without an external water film.`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (s(),
      t(),
      i(),
      d(),
      c(),
      p(),
      (h = r()),
      (g = new URL(`.`, new URL(l, import.meta.url)).href));
  }))();
}
_();
export { m as PlantPollenFertilizationWithoutStandingWaterVisualization };
//# sourceMappingURL=visualization-77bb45e2baa4.js.map
