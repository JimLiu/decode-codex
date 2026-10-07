import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-577a57605352.js";
import { n as l, t as u } from "./type-abaf090ceac1.js";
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
            `population-ecology-density-and-area-v1-3fb0c5faba14.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.populationEcologyDensityAndArea.ariaLabel`,
            defaultMessage: `Two ecological habitats each contain six rabbits, but the smaller habitat has higher population density because the same abundance occupies less area.`,
          }),
          i = {
            sameAbundance: t.formatMessage({
              id: `learningBlock.populationEcologyDensityAndArea.sameAbundance`,
              defaultMessage: `Same N`,
            }),
            smallerArea: t.formatMessage({
              id: `learningBlock.populationEcologyDensityAndArea.smallerArea`,
              defaultMessage: `Small area`,
            }),
            largerArea: t.formatMessage({
              id: `learningBlock.populationEcologyDensityAndArea.largerArea`,
              defaultMessage: `Large area`,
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
//# sourceMappingURL=visualization-19f4130d67e4.js.map
