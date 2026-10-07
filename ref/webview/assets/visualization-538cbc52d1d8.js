import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7b221e9a12f7.js";
import { n as l, t as u } from "./type-e55422374e65.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `withdrawal-reflex-sensory-motor-response-v1-c1d5bee654e9.json`,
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
            stimulus: t.formatMessage({
              id: `learningBlock.withdrawalReflexSensoryMotorResponse.label.stimulus`,
              defaultMessage: `Painful stimulus`,
            }),
            spinal: t.formatMessage({
              id: `learningBlock.withdrawalReflexSensoryMotorResponse.label.spinal`,
              defaultMessage: `Spinal relay`,
            }),
            withdrawal: t.formatMessage({
              id: `learningBlock.withdrawalReflexSensoryMotorResponse.label.withdrawal`,
              defaultMessage: `Hand withdraws`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.withdrawalReflexSensoryMotorResponse.ariaLabel`,
            defaultMessage: `A painful hand stimulus travels along a sensory neuron into the spinal cord. A spinal interneuron activates a motor neuron, skeletal muscle contracts, and the same hand withdraws before conscious brain processing is needed.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as WithdrawalReflexSensoryMotorResponseVisualization };
//# sourceMappingURL=visualization-538cbc52d1d8.js.map
