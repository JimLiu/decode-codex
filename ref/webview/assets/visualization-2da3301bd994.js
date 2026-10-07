import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-bb7e74c71801.js";
function c({ presentationMode: e }) {
  let t = n(),
    r = t.formatMessage({
      id: `learningBlock.loopOfHenleCountercurrentConcentration.aria`,
      defaultMessage: `Why do the descending and ascending nephron limbs move different substances?`,
    }),
    i = {
      waterOut: t.formatMessage({
        id: `learningBlock.loopOfHenleCountercurrentConcentration.waterOut`,
        defaultMessage: `Water out`,
      }),
      saltOut: t.formatMessage({
        id: `learningBlock.loopOfHenleCountercurrentConcentration.saltOut`,
        defaultMessage: `Salt out`,
      }),
      concentrated: t.formatMessage({
        id: `learningBlock.loopOfHenleCountercurrentConcentration.concentrated`,
        defaultMessage: `Concentrated`,
      }),
    };
  return (0, l.jsx)(a, {
    animationUrl: u,
    ariaLabel: r,
    mode: `animated`,
    textReplacements: i,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (l = r()),
      (u = new URL(
        `` +
          new URL(
            `loop-of-henle-countercurrent-concentration-v1-a42a2c717f14.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href));
  }))();
}
d();
export { c as LoopOfHenleCountercurrentConcentrationVisualization };
//# sourceMappingURL=visualization-2da3301bd994.js.map
