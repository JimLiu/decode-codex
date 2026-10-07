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
import { n as s, r as c, t as l } from "./asset-urls-2fd5e3c1e6bc.js";
import { n as u, t as d } from "./type-db92c466be6e.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `kinesis-environmental-accumulation-v1-3b555f1a90da.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = t({
        aria: {
          id: `learningBlock.kinesisEnvironmentalAccumulation.aria`,
          defaultMessage: `Isopods move rapidly and turn without a fixed direction in a dry habitat, then slow and accumulate in a favorable moist habitat.`,
        },
        dry: {
          id: `learningBlock.kinesisEnvironmentalAccumulation.dry`,
          defaultMessage: `Dry`,
        },
        moist: {
          id: `learningBlock.kinesisEnvironmentalAccumulation.moist`,
          defaultMessage: `Moist`,
        },
        kinesis: {
          id: `learningBlock.kinesisEnvironmentalAccumulation.kinesis`,
          defaultMessage: `Kinesis`,
        },
      })),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            dry: t.formatMessage(h.dry),
            moist: t.formatMessage(h.moist),
            kinesis: t.formatMessage(h.kinesis),
          },
        });
      }));
  }))();
}
_();
export { g as KinesisEnvironmentalAccumulationVisualization };
//# sourceMappingURL=visualization-f7a09bf9b0d4.js.map
