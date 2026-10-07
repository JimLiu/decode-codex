import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-4f8dca8d977d.js";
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
            `population-ecology-demographic-change-v1-2cc5ae9a4f96.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyDemographicChange.ariaLabel`,
            defaultMessage: `A rabbit population gains one newborn and one continuously arriving immigrant, then loses one individual to death and one continuously departing emigrant; births and immigration add while deaths and emigration subtract.`,
          }),
          i = {
            birth: t.formatMessage({
              id: `learningBlock.populationEcologyDemographicChange.birth`,
              defaultMessage: `Birth`,
            }),
            immigration: t.formatMessage({
              id: `learningBlock.populationEcologyDemographicChange.immigration`,
              defaultMessage: `Immigration`,
            }),
            death: t.formatMessage({
              id: `learningBlock.populationEcologyDemographicChange.death`,
              defaultMessage: `Death`,
            }),
            emigration: t.formatMessage({
              id: `learningBlock.populationEcologyDemographicChange.emigration`,
              defaultMessage: `Emigration`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-10842656507a.js.map
