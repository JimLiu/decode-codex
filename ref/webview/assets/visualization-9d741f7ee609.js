import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-504118e2c088.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `somatic-versus-autonomic-motor-pathways-v1-3d4b05c17371.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            somatic: t.formatMessage({
              id: `learningBlock.somaticVersusAutonomicMotorPathways.label.somatic`,
              defaultMessage: `Somatic`,
            }),
            autonomic: t.formatMessage({
              id: `learningBlock.somaticVersusAutonomicMotorPathways.label.autonomic`,
              defaultMessage: `Autonomic`,
            }),
            ganglion: t.formatMessage({
              id: `learningBlock.somaticVersusAutonomicMotorPathways.label.ganglion`,
              defaultMessage: `Ganglion`,
            }),
            muscle: t.formatMessage({
              id: `learningBlock.somaticVersusAutonomicMotorPathways.label.muscle`,
              defaultMessage: `Muscle`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.somaticVersusAutonomicMotorPathways.ariaLabel`,
            defaultMessage: `A somatic motor neuron travels directly from the central nervous system to skeletal muscle, while an autonomic motor pathway uses two neurons joined in a peripheral ganglion.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as SomaticVersusAutonomicMotorPathwaysVisualization };
//# sourceMappingURL=visualization-9d741f7ee609.js.map
