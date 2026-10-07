import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-f195fc53fca2.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `population-ecology-life-history-tradeoffs-v1-5ac53df7bafa.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyLifeHistoryTradeoffs.ariaLabel`,
            defaultMessage: `An elephant example has few offspring represented by three larger tokens and high care per offspring, while a sea-turtle example has many offspring represented by twelve smaller tokens and lower individual investment; the comparison illustrates a reproductive-allocation continuum rather than rigid r/K categories.`,
          }),
          i = {
            fewHighCare: t.formatMessage({
              id: `learningBlock.populationEcologyLifeHistoryTradeoffs.fewHighCare`,
              defaultMessage: `Few, high care`,
            }),
            manyLowCare: t.formatMessage({
              id: `learningBlock.populationEcologyLifeHistoryTradeoffs.manyLowCare`,
              defaultMessage: `Many, low care`,
            }),
            investment: t.formatMessage({
              id: `learningBlock.populationEcologyLifeHistoryTradeoffs.investment`,
              defaultMessage: `Care per offspring`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-f6a98cb014e6.js.map
