import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-89e0028a0ec7.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.freshwaterFishOsmoregulation.aria`,
      defaultMessage: `How does a freshwater bony fish prevent swelling while replacing lost salts?`,
    }),
    i = {
      waterIn: t.formatMessage({
        id: `learningBlock.freshwaterFishOsmoregulation.waterIn`,
        defaultMessage: `Water in`,
      }),
      saltIn: t.formatMessage({
        id: `learningBlock.freshwaterFishOsmoregulation.saltIn`,
        defaultMessage: `Salt in`,
      }),
      diluteUrine: t.formatMessage({
        id: `learningBlock.freshwaterFishOsmoregulation.diluteUrine`,
        defaultMessage: `Dilute urine`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: f,
    assetsPath: m,
    imageAssetUrls: o,
    ariaLabel: r,
    mode: `animated`,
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
            `freshwater-fish-osmoregulation-v1-ad49e6934ca3.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = new URL(
        `` +
          new URL(`teleost-fish-v1@3x-71451a622101.webp`, import.meta.url).href,
        `` + import.meta.url,
      ).href),
      (m = p.slice(0, p.lastIndexOf(`/`) + 1)));
  }))();
}
h();
export { u as FreshwaterFishOsmoregulationVisualization };
//# sourceMappingURL=visualization-dc2815f71c9e.js.map
