import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-1610708eabce.js";
import { n as l, t as u } from "./type-3727660a2c24.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `adh-osmoregulation-neuroendocrine-loop-v1-d671da44027a.json`,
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
            sensor: t.formatMessage({
              id: `learningBlock.AdhOsmoregulationNeuroendocrineLoop.label.sensor`,
              defaultMessage: `Osmoreceptors`,
            }),
            adh: t.formatMessage({
              id: `learningBlock.AdhOsmoregulationNeuroendocrineLoop.label.adh`,
              defaultMessage: `ADH`,
            }),
            water: t.formatMessage({
              id: `learningBlock.AdhOsmoregulationNeuroendocrineLoop.label.water`,
              defaultMessage: `Water retained`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.AdhOsmoregulationNeuroendocrineLoop.ariaLabel`,
            defaultMessage: `ADH osmoregulation: hypothalamic osmoreceptors detect high osmolality, posterior-pituitary neurons release ADH into blood, the kidney retains water, and restored osmolality reduces the initiating brain signal.`,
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
//# sourceMappingURL=visualization-87c967f3cef1.js.map
