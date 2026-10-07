import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-8d78b68a1514.js";
import { n as u, t as d } from "./type-1e708a76dbab.js";
var f, p, m, h;
function g() {
  return (g = e(() => {
    (n(),
      l(),
      a(),
      d(),
      (f = i()),
      (p = new URL(
        `` +
          new URL(
            `photosynthesis-stomatal-water-carbon-tradeoff-v1-be7998e8735e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (m = t({
        open: {
          id: `learningBlock.photosynthesisStomatalWaterCarbonTradeoff.label.open`,
          defaultMessage: `Open`,
        },
        closed: {
          id: `learningBlock.photosynthesisStomatalWaterCarbonTradeoff.label.closed`,
          defaultMessage: `Closed`,
        },
        ariaLabel: {
          id: `learningBlock.photosynthesisStomatalWaterCarbonTradeoff.ariaLabel`,
          defaultMessage: `Matched leaves compare an open stoma that admits carbon dioxide while losing water vapor with a closed stoma that conserves water but blocks carbon dioxide, reducing the carbon available for photosynthesis.`,
        },
      })),
      (h = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, f.jsx)(o, {
          animationUrl: p,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(m.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            open: t.formatMessage(m.open),
            closed: t.formatMessage(m.closed),
            carbonDioxide: `CO₂`,
            water: `H₂O`,
          },
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-244ea7068090.js.map
