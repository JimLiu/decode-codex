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
import { n as u, t as d } from "./type-11defa77e1c6.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `trp-operon-corepressor-switch-v1-55bc9b693d80.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      tryptophan: t.formatMessage(g.tryptophan),
      on: t.formatMessage(g.on),
      off: t.formatMessage(g.off),
      repressor: t.formatMessage(g.repressor),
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
          id: `learningBlock.trpOperonCorepressorSwitch.aria`,
          defaultMessage: `Abundant tryptophan binds an inactive trp repressor, enabling the complex to occupy the operator and stop tryptophan-biosynthesis transcription.`,
        },
        tryptophan: {
          id: `learningBlock.trpOperonCorepressorSwitch.tryptophan`,
          defaultMessage: `Tryptophan`,
        },
        on: {
          id: `learningBlock.trpOperonCorepressorSwitch.on`,
          defaultMessage: `ON`,
        },
        off: {
          id: `learningBlock.trpOperonCorepressorSwitch.off`,
          defaultMessage: `OFF`,
        },
        repressor: {
          id: `learningBlock.trpOperonCorepressorSwitch.repressor`,
          defaultMessage: `Repressor`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-82641df480d7.js.map
