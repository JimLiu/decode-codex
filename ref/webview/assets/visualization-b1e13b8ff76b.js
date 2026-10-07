import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-c550cf95a1b9.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.marineFishOsmoregulation.aria`,
      defaultMessage: `How does a marine bony fish replace water lost to seawater and remove excess salt?`,
    }),
    i = {
      waterOut: t.formatMessage({
        id: `learningBlock.marineFishOsmoregulation.waterOut`,
        defaultMessage: `Water out`,
      }),
      drink: t.formatMessage({
        id: `learningBlock.marineFishOsmoregulation.drink`,
        defaultMessage: `Drink`,
      }),
      saltOut: t.formatMessage({
        id: `learningBlock.marineFishOsmoregulation.saltOut`,
        defaultMessage: `Salt out`,
      }),
      littleUrine: t.formatMessage({
        id: `learningBlock.marineFishOsmoregulation.littleUrine`,
        defaultMessage: `Little urine`,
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
            `marine-fish-osmoregulation-v1-4b7043585839.json`,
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
export { u as MarineFishOsmoregulationVisualization };
//# sourceMappingURL=visualization-b1e13b8ff76b.js.map
