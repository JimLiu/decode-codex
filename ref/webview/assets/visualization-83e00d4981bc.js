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
import { n as s, t as c } from "./type-39a8560c3bfb.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `musculoskeletal-atp-cross-bridge-cycle-v1-8d29b1fcd211.json`,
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
        atp: {
          id: `learningBlock.musculoskeletalAtpCrossBridgeCycle.atp`,
          defaultMessage: `ATP`,
        },
        actin: {
          id: `learningBlock.musculoskeletalAtpCrossBridgeCycle.actin`,
          defaultMessage: `Actin`,
        },
        myosin: {
          id: `learningBlock.musculoskeletalAtpCrossBridgeCycle.myosin`,
          defaultMessage: `Myosin`,
        },
        aria: {
          id: `learningBlock.musculoskeletalAtpCrossBridgeCycle.aria`,
          defaultMessage: `ATP binding to myosin releases the attached head from actin. ATP hydrolysis energizes and reorients the head, which can bind an exposed actin site; subsequent phosphate release is associated with the power stroke that pulls actin while the filaments retain their lengths.`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            atp: t.formatMessage(f.atp),
            actin: t.formatMessage(f.actin),
            myosin: t.formatMessage(f.myosin),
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
export { p as MusculoskeletalAtpCrossBridgeCycleVisualization };
//# sourceMappingURL=visualization-83e00d4981bc.js.map
