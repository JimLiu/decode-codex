import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-faa491a1c84a.js";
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
            `population-ecology-survivorship-curves-v1-21d0a76fca94.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologySurvivorshipCurves.ariaLabel`,
            defaultMessage: `Three equal-start ecological cohorts share normalized-age and logarithmic-survivorship axes: an elephant-associated Type I curve falls mainly late in life, a songbird-associated Type II curve declines at an approximately constant proportional rate, and a sea-turtle-associated Type III curve drops steeply early.`,
          }),
          i = {
            survivors: t.formatMessage({
              id: `learningBlock.populationEcologySurvivorshipCurves.survivors`,
              defaultMessage: `Survivors (log)`,
            }),
            age: t.formatMessage({
              id: `learningBlock.populationEcologySurvivorshipCurves.age`,
              defaultMessage: `Age`,
            }),
            typeI: t.formatMessage({
              id: `learningBlock.populationEcologySurvivorshipCurves.typeI`,
              defaultMessage: `I`,
            }),
            typeII: t.formatMessage({
              id: `learningBlock.populationEcologySurvivorshipCurves.typeII`,
              defaultMessage: `II`,
            }),
            typeIII: t.formatMessage({
              id: `learningBlock.populationEcologySurvivorshipCurves.typeIII`,
              defaultMessage: `III`,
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
//# sourceMappingURL=visualization-117cd03810e1.js.map
