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
import { r as s, t as c } from "./asset-urls-51f9c62405d9.js";
import { t as l } from "./asset-urls-c4d632059b62.js";
import { n as u, t as d } from "./type-7956eb431ee9.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `fossil-record-preservation-and-sampling-bias-v1-d0be64fc98c4.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r();
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: c,
    imageAssetUrls: s,
    ariaLabel: t.formatMessage(g.aria),
    mode: `static`,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
    textReplacements: {
      hardParts: t.formatMessage(g.hardParts),
      softTissue: t.formatMessage(g.softTissue),
      record: t.formatMessage(g.record),
    },
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      a(),
      d(),
      l(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.evolutionaryTime.fossilRecordPreservationAndSamplingBias.aria`,
          defaultMessage: `Why does the fossil record preserve some organisms and intervals much better than others?`,
        },
        hardParts: {
          id: `learningBlock.evolutionaryTime.fossilRecordPreservationAndSamplingBias.hardParts`,
          defaultMessage: `Hard parts`,
        },
        softTissue: {
          id: `learningBlock.evolutionaryTime.fossilRecordPreservationAndSamplingBias.softTissue`,
          defaultMessage: `Soft tissue`,
        },
        record: {
          id: `learningBlock.evolutionaryTime.fossilRecordPreservationAndSamplingBias.record`,
          defaultMessage: `Incomplete record`,
        },
      })));
  }))();
}
_();
export { m as FossilRecordPreservationAndSamplingBiasVisualization };
//# sourceMappingURL=visualization-4174b72099ca.js.map
