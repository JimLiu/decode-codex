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
import { n as u, t as d } from "./type-58c4175b99e7.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacterial-prophage-induction-v1-7a9c1c417bf9.json`,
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
        prophage: t({
          id: `learningBlock.bacterialProphageInduction.label.prophage`,
          defaultMessage: `Prophage`,
        }),
        excise: t({
          id: `learningBlock.bacterialProphageInduction.label.excise`,
          defaultMessage: `Excise`,
        }),
        copy: t({
          id: `learningBlock.bacterialProphageInduction.label.copy`,
          defaultMessage: `Copy`,
        }),
        aria: t({
          id: `learningBlock.bacterialProphageInduction.aria`,
          defaultMessage: `The opening bacterial chromosome contains an integrated coral segment; that segment separates as one traceable genome, duplicates, and precedes assembly of complete phages inside the same host.`,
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
            prophage: t.formatMessage(h.prophage),
            excise: t.formatMessage(h.excise),
            copy: t.formatMessage(h.copy),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacterialProphageInductionVisualization };
//# sourceMappingURL=visualization-aec24267e6c1.js.map
