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
import { n as u, t as d } from "./type-c7643a3d5e8b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `lac-operon-catabolite-activation-v1-ec9e7bfe9cc2.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      glucose: t.formatMessage(g.glucose),
      lactose: t.formatMessage(g.lactose),
      cap: t.formatMessage(g.cap),
      basal: t.formatMessage(g.basal),
      high: t.formatMessage(g.high),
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
          id: `learningBlock.lacOperonCataboliteActivation.aria`,
          defaultMessage: `When lactose is already present and glucose falls, cAMP binds CAP, the CAP–cAMP complex recruits RNA polymerase, and lac transcription increases.`,
        },
        glucose: {
          id: `learningBlock.lacOperonCataboliteActivation.glucose`,
          defaultMessage: `Low glucose`,
        },
        lactose: {
          id: `learningBlock.lacOperonCataboliteActivation.lactose`,
          defaultMessage: `Lactose +`,
        },
        cap: {
          id: `learningBlock.lacOperonCataboliteActivation.cap`,
          defaultMessage: `CAP–cAMP`,
        },
        basal: {
          id: `learningBlock.lacOperonCataboliteActivation.basal`,
          defaultMessage: `Basal RNA`,
        },
        high: {
          id: `learningBlock.lacOperonCataboliteActivation.high`,
          defaultMessage: `High RNA`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-9df135f566de.js.map
