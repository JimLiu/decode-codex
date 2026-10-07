import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-c488b3fb18f1.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `circadian-melatonin-neuroendocrine-pathway-v1-682e1510a87c.json`,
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
            light: t.formatMessage({
              id: `learningBlock.CircadianMelatoninNeuroendocrinePathway.label.light`,
              defaultMessage: `Light`,
            }),
            dark: t.formatMessage({
              id: `learningBlock.CircadianMelatoninNeuroendocrinePathway.label.dark`,
              defaultMessage: `Dark`,
            }),
            scn: t.formatMessage({
              id: `learningBlock.CircadianMelatoninNeuroendocrinePathway.label.scn`,
              defaultMessage: `SCN`,
            }),
            melatonin: t.formatMessage({
              id: `learningBlock.CircadianMelatoninNeuroendocrinePathway.label.melatonin`,
              defaultMessage: `Melatonin`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.CircadianMelatoninNeuroendocrinePathway.ariaLabel`,
            defaultMessage: `Circadian melatonin pathway: retinal light reaches the hypothalamic suprachiasmatic nucleus, which suppresses sympathetic stimulation of the pineal gland; darkness removes that suppression and the pineal gland releases melatonin into blood.`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-b118493a2ea9.js.map
