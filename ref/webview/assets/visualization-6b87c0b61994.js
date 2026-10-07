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
import { n as s, t as c } from "./type-5cb90db1e742.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `connective-tissue-loose-dense-adipose-blood-matrix-v1-d8eecb037e21.json`,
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
        ariaLabel: {
          id: `learningBlock.connectiveTissueLooseDenseAdiposeBloodMatrix.ariaLabel`,
          defaultMessage: `Connective tissues share cells plus extracellular matrix, but loose tissue has open fibers, dense tissue has packed collagen, adipose tissue contains lipid-filled adipocytes, and blood has a fluid plasma matrix.`,
        },
        loose: {
          id: `learningBlock.connectiveTissueLooseDenseAdiposeBloodMatrix.label.loose`,
          defaultMessage: `Loose`,
        },
        dense: {
          id: `learningBlock.connectiveTissueLooseDenseAdiposeBloodMatrix.label.dense`,
          defaultMessage: `Dense`,
        },
        fat: {
          id: `learningBlock.connectiveTissueLooseDenseAdiposeBloodMatrix.label.fat`,
          defaultMessage: `Adipose`,
        },
        blood: {
          id: `learningBlock.connectiveTissueLooseDenseAdiposeBloodMatrix.label.blood`,
          defaultMessage: `Blood`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            loose: t.formatMessage(f.loose),
            dense: t.formatMessage(f.dense),
            fat: t.formatMessage(f.fat),
            blood: t.formatMessage(f.blood),
          },
        });
      }));
  }))();
}
m();
export { p as ConnectiveTissueLooseDenseAdiposeBloodMatrixVisualization };
//# sourceMappingURL=visualization-6b87c0b61994.js.map
