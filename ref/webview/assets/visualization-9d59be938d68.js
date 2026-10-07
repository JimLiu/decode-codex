import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-4f9c4bf41a5b.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `cell-type-specific-transcription-factors-v1-3346d98d5a2c.json`,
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
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTypeSpecificTranscriptionFactors.aria`,
            defaultMessage: `Cell-specific transcription factors: a nerve cell and muscle cell retain the same regulatory DNA, but different matching transcription factors activate different target genes.`,
          }),
          mode: `static`,
          textReplacements: {
            sameDna: t.formatMessage({
              id: `learningBlock.cellTypeSpecificTranscriptionFactors.label.sameDna`,
              defaultMessage: `Same DNA`,
            }),
            neuron: t.formatMessage({
              id: `learningBlock.cellTypeSpecificTranscriptionFactors.label.neuron`,
              defaultMessage: `Nerve`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.cellTypeSpecificTranscriptionFactors.label.muscle`,
              defaultMessage: `Muscle`,
            }),
            nerveOn: t.formatMessage({
              id: `learningBlock.cellTypeSpecificTranscriptionFactors.label.nerveOn`,
              defaultMessage: `Nerve ON`,
            }),
            muscleOn: t.formatMessage({
              id: `learningBlock.cellTypeSpecificTranscriptionFactors.label.muscleOn`,
              defaultMessage: `Muscle ON`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-9d59be938d68.js.map
