import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-913cfe23625b.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.animalExcretionAndOsmoregulation.aria`,
      defaultMessage: `How do animal excretory organs remove nitrogenous waste while balancing water and salts?`,
    }),
    i = {
      blood: t.formatMessage({
        id: `learningBlock.animalExcretionAndOsmoregulation.blood`,
        defaultMessage: `Blood`,
      }),
      kidney: t.formatMessage({
        id: `learningBlock.animalExcretionAndOsmoregulation.kidney`,
        defaultMessage: `Kidney`,
      }),
      recovery: t.formatMessage({
        id: `learningBlock.animalExcretionAndOsmoregulation.recovery`,
        defaultMessage: `Water saved`,
      }),
      waste: t.formatMessage({
        id: `learningBlock.animalExcretionAndOsmoregulation.waste`,
        defaultMessage: `Waste out`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: f,
    assetsPath: m,
    imageAssetUrls: o,
    ariaLabel: r,
    mode: `static`,
    textReplacements: i,
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var d, f, p, m;
function h() {
  return (h = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `animal-excretion-and-osmoregulation-v1-23249008f634.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = new URL(
        `` +
          new URL(`mammalian-kidney-v1@3x-cc10f0a1062d.webp`, import.meta.url)
            .href,
        `` + import.meta.url,
      ).href),
      (m = p.slice(0, p.lastIndexOf(`/`) + 1)));
  }))();
}
h();
export { u as AnimalExcretionAndOsmoregulationVisualization };
//# sourceMappingURL=visualization-da549c421de6.js.map
