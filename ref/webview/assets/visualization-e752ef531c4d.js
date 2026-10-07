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
import { n as s, t as c } from "./type-eefe1b0d8c69.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `musculoskeletal-motor-unit-recruitment-v1-d0574bb759ca.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        unitOne: {
          id: `learningBlock.musculoskeletalMotorUnitRecruitment.unitOne`,
          defaultMessage: `Unit 1`,
        },
        unitTwo: {
          id: `learningBlock.musculoskeletalMotorUnitRecruitment.unitTwo`,
          defaultMessage: `Unit 2`,
        },
        force: {
          id: `learningBlock.musculoskeletalMotorUnitRecruitment.force`,
          defaultMessage: `Force`,
        },
        aria: {
          id: `learningBlock.musculoskeletalMotorUnitRecruitment.aria`,
          defaultMessage: `A motor unit consists of one motor neuron and every skeletal muscle fiber it innervates. Activating one unit contracts its associated fibers; recruiting additional motor units activates more fibers and increases the total force produced by the muscle.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            unitOne: t.formatMessage(f.unitOne),
            unitTwo: t.formatMessage(f.unitTwo),
            force: t.formatMessage(f.force),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as MusculoskeletalMotorUnitRecruitmentVisualization };
//# sourceMappingURL=visualization-e752ef531c4d.js.map
