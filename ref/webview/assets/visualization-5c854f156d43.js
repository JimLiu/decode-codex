import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-32d2e210b282.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-retinal-phototransduction-hyperpolarization-v1-5cc554934b6d.json`,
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
              id: `learningBlock.sensoryRetinalPhototransductionHyperpolarization.label.light`,
              defaultMessage: `Light`,
            }),
            polarized: t.formatMessage({
              id: `learningBlock.sensoryRetinalPhototransductionHyperpolarization.label.polarized`,
              defaultMessage: `Hyperpolarized`,
            }),
            transmitter: t.formatMessage({
              id: `learningBlock.sensoryRetinalPhototransductionHyperpolarization.label.transmitter`,
              defaultMessage: `Less transmitter`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryRetinalPhototransductionHyperpolarization.ariaLabel`,
            defaultMessage: `Light activates a retinal photoreceptor, closes its light-sensitive ion channels, hyperpolarizes the cell, and reduces neurotransmitter release onto downstream retinal neurons.`,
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
//# sourceMappingURL=visualization-5c854f156d43.js.map
