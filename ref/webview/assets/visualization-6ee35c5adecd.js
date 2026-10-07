import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-4ad7a58993ce.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sympathetic-adrenal-medulla-response-v1-5cc2bb3f885e.json`,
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
            nerve: t.formatMessage({
              id: `learningBlock.SympatheticAdrenalMedullaResponse.label.nerve`,
              defaultMessage: `Sympathetic`,
            }),
            medulla: t.formatMessage({
              id: `learningBlock.SympatheticAdrenalMedullaResponse.label.medulla`,
              defaultMessage: `Medulla`,
            }),
            epinephrine: t.formatMessage({
              id: `learningBlock.SympatheticAdrenalMedullaResponse.label.epinephrine`,
              defaultMessage: `Epinephrine`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.SympatheticAdrenalMedullaResponse.ariaLabel`,
            defaultMessage: `Rapid sympathetic adrenal response: one blue sympathetic nerve impulse reaches the adrenal medulla, which releases amber epinephrine into the bloodstream to activate a distant target.`,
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
//# sourceMappingURL=visualization-6ee35c5adecd.js.map
