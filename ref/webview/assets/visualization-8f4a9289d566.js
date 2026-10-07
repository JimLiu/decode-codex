import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-176ec8799755.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `cell-theory-pasteur-swan-neck-experiment-v1-92098539fa87.json`,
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
            dustTrapped: t.formatMessage({
              id: `learningBlock.cellTheoryPasteurSwanNeckExperiment.dustTrapped`,
              defaultMessage: `Dust trapped`,
            }),
            dustEnters: t.formatMessage({
              id: `learningBlock.cellTheoryPasteurSwanNeckExperiment.dustEnters`,
              defaultMessage: `Dust enters`,
            }),
            clearBroth: t.formatMessage({
              id: `learningBlock.cellTheoryPasteurSwanNeckExperiment.clearBroth`,
              defaultMessage: `Clear`,
            }),
            cloudyBroth: t.formatMessage({
              id: `learningBlock.cellTheoryPasteurSwanNeckExperiment.cloudyBroth`,
              defaultMessage: `Cloudy`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.cellTheoryPasteurSwanNeckExperiment.aria`,
            defaultMessage: `Two matched air-exposed flasks contain sterile broth. The intact swan neck traps airborne microbes and stays clear, while the broken neck admits a microbe and its broth turns cloudy.`,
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
export { d as Visualization };
//# sourceMappingURL=visualization-8f4a9289d566.js.map
