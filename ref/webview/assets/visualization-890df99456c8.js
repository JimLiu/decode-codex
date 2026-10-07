import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-17ac95f695ab.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `temporal-versus-spatial-summation-v1-ff1e80dbf13d.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            temporal: t.formatMessage({
              id: `learningBlock.temporalVersusSpatialSummation.label.temporal`,
              defaultMessage: `Temporal`,
            }),
            spatial: t.formatMessage({
              id: `learningBlock.temporalVersusSpatialSummation.label.spatial`,
              defaultMessage: `Spatial`,
            }),
            threshold: t.formatMessage({
              id: `learningBlock.temporalVersusSpatialSummation.label.threshold`,
              defaultMessage: `Threshold`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.temporalVersusSpatialSummation.ariaLabel`,
            defaultMessage: `Temporal summation combines closely repeated inputs from one synapse, while spatial summation combines simultaneous inputs from separate synapses; both can reach neuronal firing threshold.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as TemporalVersusSpatialSummationVisualization };
//# sourceMappingURL=visualization-890df99456c8.js.map
