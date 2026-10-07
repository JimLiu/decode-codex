import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-b63773132957.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.aria`,
      defaultMessage: `Why do freshwater and marine bony fish move water and salt in opposite directions?`,
    }),
    i = {
      freshwater: t.formatMessage({
        id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.freshwater`,
        defaultMessage: `Freshwater`,
      }),
      seawater: t.formatMessage({
        id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.seawater`,
        defaultMessage: `Seawater`,
      }),
      waterIn: t.formatMessage({
        id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.waterIn`,
        defaultMessage: `Water in`,
      }),
      waterOut: t.formatMessage({
        id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.waterOut`,
        defaultMessage: `Water out`,
      }),
      saltIn: t.formatMessage({
        id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.saltIn`,
        defaultMessage: `Salt in`,
      }),
      saltOut: t.formatMessage({
        id: `learningBlock.freshwaterVersusMarineFishOsmoregulation.saltOut`,
        defaultMessage: `Salt out`,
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
            `freshwater-versus-marine-fish-osmoregulation-v1-8ec83d77d5f4.json`,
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
export { u as FreshwaterVersusMarineFishOsmoregulationVisualization };
//# sourceMappingURL=visualization-adcaf814f39d.js.map
