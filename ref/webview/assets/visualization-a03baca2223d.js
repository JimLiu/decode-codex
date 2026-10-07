import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-b1f5bdff361b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `pcr-temperature-cycle-overview-v1-12d4915a6974.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            denature: t.formatMessage({
              id: `learningBlock.pcrTemperatureCycleOverview.label.denature`,
              defaultMessage: `Denature`,
            }),
            anneal: t.formatMessage({
              id: `learningBlock.pcrTemperatureCycleOverview.label.anneal`,
              defaultMessage: `Anneal`,
            }),
            extend: t.formatMessage({
              id: `learningBlock.pcrTemperatureCycleOverview.label.extend`,
              defaultMessage: `Extend`,
            }),
            hot: `95 °C`,
            cool: `55 °C`,
            warm: `72 °C`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pcrTemperatureCycleOverview.aria`,
            defaultMessage: `Three adjacent molecular DNA states compare separated template strands at 95 °C, complementary primers bound near 55 °C, and newly synthesized complementary strands near 72 °C beside a recognizable thermal cycler.`,
          }),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-a03baca2223d.js.map
