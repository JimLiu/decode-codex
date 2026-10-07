import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-1698edce641a.js";
import { n as u, t as d } from "./type-ccd61b53bbb0.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `lac-operon-inducer-repression-switch-v1-f0d90b4378ee.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      repressor: t.formatMessage(g.repressor),
      lactose: t.formatMessage(g.lactose),
      off: t.formatMessage(g.off),
      on: t.formatMessage(g.on),
      mrna: t.formatMessage(g.mrna),
    };
  return (0, h.jsx)(o, {
    animationUrl: f,
    assetsPath: l,
    imageAssetUrls: c,
    ariaLabel: t.formatMessage(g.aria),
    mode: `animated`,
    textReplacements: n,
    thumbnailAssetKey: u.thumbnailAssetKey,
    presentationMode: e,
  });
}
var h, g;
function _() {
  return (_ = e(() => {
    (n(),
      s(),
      a(),
      d(),
      p(),
      (h = i()),
      (g = t({
        aria: {
          id: `learningBlock.lacOperonInducerRepressionSwitch.aria`,
          defaultMessage: `Allolactose inactivates the operator-bound LacI repressor, allowing RNA polymerase to transcribe the lac structural genes.`,
        },
        repressor: {
          id: `learningBlock.lacOperonInducerRepressionSwitch.repressor`,
          defaultMessage: `lac repressor`,
        },
        lactose: {
          id: `learningBlock.lacOperonInducerRepressionSwitch.lactose`,
          defaultMessage: `Lactose`,
        },
        off: {
          id: `learningBlock.lacOperonInducerRepressionSwitch.off`,
          defaultMessage: `OFF`,
        },
        on: {
          id: `learningBlock.lacOperonInducerRepressionSwitch.on`,
          defaultMessage: `ON`,
        },
        mrna: {
          id: `learningBlock.lacOperonInducerRepressionSwitch.mrna`,
          defaultMessage: `lac mRNA`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-95b3ad6e8c63.js.map
