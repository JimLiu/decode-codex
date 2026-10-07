import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8300643c305a.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `atp-hydrolysis-and-regeneration-v1-810912147a25.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            atp: t.formatMessage({
              id: `learningBlock.atpHydrolysisAndRegeneration.atp`,
              defaultMessage: `ATP`,
            }),
            adp: t.formatMessage({
              id: `learningBlock.atpHydrolysisAndRegeneration.adp`,
              defaultMessage: `ADP + Pᵢ`,
            }),
            work: t.formatMessage({
              id: `learningBlock.atpHydrolysisAndRegeneration.work`,
              defaultMessage: `Work`,
            }),
            energyInput: t.formatMessage({
              id: `learningBlock.atpHydrolysisAndRegeneration.energyInput`,
              defaultMessage: `Energy in`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.atpHydrolysisAndRegeneration.ariaLabel`,
            defaultMessage: `ATP hydrolysis and regeneration animation: one conserved terminal phosphate leaves ATP as cellular work occurs, then energy input returns that same phosphate to ADP and regenerates ATP.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as AtpHydrolysisAndRegenerationVisualization };
//# sourceMappingURL=visualization-5409fe556e0d.js.map
