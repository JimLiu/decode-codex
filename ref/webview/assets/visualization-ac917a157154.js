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
import { n as u, t as d } from "./type-ffec32f63499.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `bacteriophage-lytic-versus-lysogenic-pathways-v1-bed1194d386f.json`,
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
        infection: t({
          id: `learningBlock.bacteriophageLyticVersusLysogenicPathways.label.infection`,
          defaultMessage: `Infection`,
        }),
        lytic: t({
          id: `learningBlock.bacteriophageLyticVersusLysogenicPathways.label.lytic`,
          defaultMessage: `Lytic`,
        }),
        lysogenic: t({
          id: `learningBlock.bacteriophageLyticVersusLysogenicPathways.label.lysogenic`,
          defaultMessage: `Lysogenic`,
        }),
        prophage: t({
          id: `learningBlock.bacteriophageLyticVersusLysogenicPathways.label.prophage`,
          defaultMessage: `Prophage`,
        }),
        induction: t({
          id: `learningBlock.bacteriophageLyticVersusLysogenicPathways.label.induction`,
          defaultMessage: `Induction`,
        }),
        aria: t({
          id: `learningBlock.bacteriophageLyticVersusLysogenicPathways.aria`,
          defaultMessage: `One bacteriophage infection branches toward immediate phage production and bacterial lysis or toward living daughter cells carrying an integrated prophage; induction connects lysogeny back to the lytic pathway.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            infection: t.formatMessage(h.infection),
            lytic: t.formatMessage(h.lytic),
            lysogenic: t.formatMessage(h.lysogenic),
            prophage: t.formatMessage(h.prophage),
            induction: t.formatMessage(h.induction),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as BacteriophageLyticVersusLysogenicPathwaysVisualization };
//# sourceMappingURL=visualization-ac917a157154.js.map
