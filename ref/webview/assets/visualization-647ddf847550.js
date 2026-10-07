import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-878dfade23e3.js";
import { n as l, t as u } from "./type-9660c42abf3b.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      o(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `ecosystem-trophic-energy-pyramid-v1-bd7f6420b789.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.ecosystemTrophicEnergyPyramid.ariaLabel`,
            defaultMessage: `An upright energy pyramid shows 10,000 energy-rate units at the producer level, 1,000 at primary consumers, 100 at secondary consumers, and 10 at tertiary consumers; approximately ten percent transfers at each illustrative step, although actual efficiencies vary.`,
          }),
          i = {
            producer: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.producer`,
              defaultMessage: `Producer`,
            }),
            primary: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.primary`,
              defaultMessage: `1°`,
            }),
            secondary: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.secondary`,
              defaultMessage: `2°`,
            }),
            tertiary: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.tertiary`,
              defaultMessage: `3°`,
            }),
            producerValue: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.producerValue`,
              defaultMessage: `10,000`,
            }),
            primaryValue: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.primaryValue`,
              defaultMessage: `1,000`,
            }),
            secondaryValue: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.secondaryValue`,
              defaultMessage: `100`,
            }),
            tertiaryValue: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.tertiaryValue`,
              defaultMessage: `10`,
            }),
            transfer: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.transfer`,
              defaultMessage: `≈10%`,
            }),
            units: t.formatMessage({
              id: `learningBlock.ecosystemTrophicEnergyPyramid.units`,
              defaultMessage: `Energy / area / time`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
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
//# sourceMappingURL=visualization-647ddf847550.js.map
