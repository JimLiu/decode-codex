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
import { n as s, t as c } from "./type-6cbf6f94a417.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`atp-synthase-chemiosmosis-v1-4f36fd7022f8.json`, import.meta.url)
        .href;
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
        aria: {
          id: `learningBlock.atpSynthaseChemiosmosis.aria`,
          defaultMessage: `Chemiosmosis through ATP synthase: a high proton concentration in the intermembrane space drives protons down their gradient through the inner-membrane enzyme into the matrix, where ADP and inorganic phosphate form ATP.`,
        },
        intermembrane: {
          id: `learningBlock.atpSynthaseChemiosmosis.intermembrane`,
          defaultMessage: `Intermembrane`,
        },
        matrix: {
          id: `learningBlock.atpSynthaseChemiosmosis.matrix`,
          defaultMessage: `Matrix`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            intermembrane: t.formatMessage(f.intermembrane),
            matrix: t.formatMessage(f.matrix),
            protons: `H⁺`,
            substrates: `ADP + Pᵢ`,
            atp: `ATP`,
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
m();
export { p as AtpSynthaseChemiosmosisVisualization };
//# sourceMappingURL=visualization-56ba506197ae.js.map
