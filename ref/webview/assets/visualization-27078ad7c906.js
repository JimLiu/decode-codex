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
import { n as u, t as d } from "./type-f4498f9db9f3.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `microrna-mrna-translational-silencing-v1-efe3efa67b74.json`,
        import.meta.url,
      ).href;
  }))();
}
function m({ presentationMode: e }) {
  let t = r(),
    n = {
      mrna: t.formatMessage(g.mrna),
      mirna: t.formatMessage(g.mirna),
      less: t.formatMessage(g.less),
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
          id: `learningBlock.micrornaMrnaTranslationalSilencing.aria`,
          defaultMessage: `A complementary microRNA binds an existing mature mRNA, suppresses translation or promotes RNA degradation, and reduces protein output after transcription.`,
        },
        mrna: {
          id: `learningBlock.micrornaMrnaTranslationalSilencing.mrna`,
          defaultMessage: `mRNA`,
        },
        mirna: {
          id: `learningBlock.micrornaMrnaTranslationalSilencing.mirna`,
          defaultMessage: `miRNA`,
        },
        less: {
          id: `learningBlock.micrornaMrnaTranslationalSilencing.less`,
          defaultMessage: `Less protein`,
        },
      })));
  }))();
}
_();
export { m as Visualization };
//# sourceMappingURL=visualization-27078ad7c906.js.map
