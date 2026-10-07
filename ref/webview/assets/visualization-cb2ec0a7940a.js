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
import { n as u, t as d } from "./type-da50844dbb13.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-conjugation-plasmid-transfer-v1-f618c299e23a.json`,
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
          id: `learningBlock.bacterialConjugationPlasmidTransfer.label.donor`,
          defaultMessage: `Donor`,
        }),
        recipient: t({
          id: `learningBlock.bacterialConjugationPlasmidTransfer.label.recipient`,
          defaultMessage: `Recipient`,
        }),
        pilus: t({
          id: `learningBlock.bacterialConjugationPlasmidTransfer.label.pilus`,
          defaultMessage: `Pilus`,
        }),
        aria: t({
          id: `learningBlock.bacterialConjugationPlasmidTransfer.aria`,
          defaultMessage: `Two stable generated bacteria remain separated until a vector pilus connects them; an amber circular plasmid copy moves continuously from donor to recipient while the donor copy remains in place.`,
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
            recipient: t.formatMessage(h.recipient),
            pilus: t.formatMessage(h.pilus),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialConjugationPlasmidTransferVisualization };
//# sourceMappingURL=visualization-cb2ec0a7940a.js.map
