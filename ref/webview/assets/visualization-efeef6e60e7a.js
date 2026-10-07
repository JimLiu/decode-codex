import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-77cc63d10a98.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacteriophage-transduction-bacterial-gene-transfer-v1-31e1b59f55e0.json`,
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
      (h = {
        donor: t({
          id: `learningBlock.bacteriophageTransductionBacterialGeneTransfer.label.donor`,
          defaultMessage: `Donor`,
        }),
        phage: t({
          id: `learningBlock.bacteriophageTransductionBacterialGeneTransfer.label.phage`,
          defaultMessage: `Phage`,
        }),
        recipient: t({
          id: `learningBlock.bacteriophageTransductionBacterialGeneTransfer.label.recipient`,
          defaultMessage: `Recipient`,
        }),
        acquired: t({
          id: `learningBlock.bacteriophageTransductionBacterialGeneTransfer.label.acquired`,
          defaultMessage: `Gene acquired`,
        }),
        aria: t({
          id: `learningBlock.bacteriophageTransductionBacterialGeneTransfer.aria`,
          defaultMessage: `A donor bacterial chromosome contributes one traceable amber gene to a bacteriophage, which carries it to a separate recipient whose chromosome visibly acquires that same gene.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            donor: t.formatMessage(h.donor),
            phage: t.formatMessage(h.phage),
            recipient: t.formatMessage(h.recipient),
            acquired: t.formatMessage(h.acquired),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacteriophageTransductionBacterialGeneTransferVisualization };
//# sourceMappingURL=visualization-efeef6e60e7a.js.map
