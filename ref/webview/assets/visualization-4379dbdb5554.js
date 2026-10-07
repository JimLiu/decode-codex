import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-53728c5f3da2.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `innate-versus-adaptive-immune-response-timing-v1-dda73463616e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.innateVersusAdaptiveImmuneResponseTiming.ariaLabel`,
            defaultMessage: `How do innate and adaptive responses differ across a first and repeated infection? Distinguish the rapid broad innate response from slower antigen-specific primary adaptive activation and the faster secondary adaptive response produced by matching immune memory.`,
          }),
          mode: `static`,
          textReplacements: {
            innate: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.innateVersusAdaptiveImmuneResponseTiming.label.innate`,
              defaultMessage: `Innate`,
            }),
            adaptive: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.innateVersusAdaptiveImmuneResponseTiming.label.adaptive`,
              defaultMessage: `Adaptive`,
            }),
            first: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.innateVersusAdaptiveImmuneResponseTiming.label.first`,
              defaultMessage: `First`,
            }),
            again: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.innateVersusAdaptiveImmuneResponseTiming.label.again`,
              defaultMessage: `Again`,
            }),
            memory: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.innateVersusAdaptiveImmuneResponseTiming.label.memory`,
              defaultMessage: `Memory`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as InnateVersusAdaptiveImmuneResponseTimingVisualization };
//# sourceMappingURL=visualization-4379dbdb5554.js.map
