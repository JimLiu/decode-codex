import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-b04740436bb8.js";
import { n as c, t as l } from "./type-2a967b7defda.js";
function u({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.adhWaterBalanceNegativeFeedback.aria`,
      defaultMessage: `How does antidiuretic hormone help the kidney correct a body-water deficit?`,
    }),
    i = {
      waterLow: t.formatMessage({
        id: `learningBlock.adhWaterBalanceNegativeFeedback.waterLow`,
        defaultMessage: `Water low`,
      }),
      waterRestored: t.formatMessage({
        id: `learningBlock.adhWaterBalanceNegativeFeedback.waterRestored`,
        defaultMessage: `Water restored`,
      }),
      adh: t.formatMessage({
        id: `learningBlock.adhWaterBalanceNegativeFeedback.adh`,
        defaultMessage: `ADH`,
      }),
      adhFalls: t.formatMessage({
        id: `learningBlock.adhWaterBalanceNegativeFeedback.adhFalls`,
        defaultMessage: `ADH falls`,
      }),
      waterSaved: t.formatMessage({
        id: `learningBlock.adhWaterBalanceNegativeFeedback.waterSaved`,
        defaultMessage: `Water saved`,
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
            `adh-water-balance-negative-feedback-v1-2dd70c4c5d6f.json`,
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
export { u as AdhWaterBalanceNegativeFeedbackVisualization };
//# sourceMappingURL=visualization-17672c3525eb.js.map
