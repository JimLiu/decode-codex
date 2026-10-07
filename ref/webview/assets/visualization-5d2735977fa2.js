import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, r as c, t as l } from "./asset-urls-f93b24b63058.js";
import { n as u, t as d } from "./type-69751cc87d2a.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `gram-positive-versus-gram-negative-envelopes-v1-92cfffbbe958.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (n(),
      l(),
      a(),
      d(),
      p(),
      (m = i()),
      (h = {
        positive: t({
          id: `learningBlock.gramPositiveVersusGramNegativeEnvelopes.label.positive`,
          defaultMessage: `Gram-positive`,
        }),
        negative: t({
          id: `learningBlock.gramPositiveVersusGramNegativeEnvelopes.label.negative`,
          defaultMessage: `Gram-negative`,
        }),
        thick: t({
          id: `learningBlock.gramPositiveVersusGramNegativeEnvelopes.label.thick`,
          defaultMessage: `Thick wall`,
        }),
        outer: t({
          id: `learningBlock.gramPositiveVersusGramNegativeEnvelopes.label.outer`,
          defaultMessage: `Outer membrane`,
        }),
        aria: t({
          id: `learningBlock.gramPositiveVersusGramNegativeEnvelopes.aria`,
          defaultMessage: `Two comparable bacterial hosts appear beneath vector envelope cross-sections that show a thick amber Gram-positive wall versus a thin amber Gram-negative wall with a separate blue outer membrane.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `static`,
          textReplacements: {
            positive: t.formatMessage(h.positive),
            negative: t.formatMessage(h.negative),
            thick: t.formatMessage(h.thick),
            outer: t.formatMessage(h.outer),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as GramPositiveVersusGramNegativeEnvelopesVisualization };
//# sourceMappingURL=visualization-5d2735977fa2.js.map
