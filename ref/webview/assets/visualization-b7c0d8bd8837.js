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
import { n as s, r as c, t as l } from "./asset-urls-6e741851241a.js";
import { n as u, t as d } from "./type-f82f0a970c7b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `non-enveloped-virus-cell-lysis-and-release-v1-2dc01c434095.json`,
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
        assemble: t({
          id: `learningBlock.nonEnvelopedVirusCellLysisAndRelease.label.assemble`,
          defaultMessage: `Assemble`,
        }),
        lysis: t({
          id: `learningBlock.nonEnvelopedVirusCellLysisAndRelease.label.lysis`,
          defaultMessage: `Cell lysis`,
        }),
        release: t({
          id: `learningBlock.nonEnvelopedVirusCellLysisAndRelease.label.release`,
          defaultMessage: `Release`,
        }),
        aria: t({
          id: `learningBlock.nonEnvelopedVirusCellLysisAndRelease.aria`,
          defaultMessage: `An animal cell accumulates multiple exposed-capsid progeny particles, its plasma membrane visibly ruptures, and those same non-enveloped particles move outside.`,
        }),
      }),
      (g = ({ presentationMode: e }) => {
        let t = r();
        return (0, m.jsx)(o, {
          animationUrl: f,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage(h.aria),
          mode: `animated`,
          textReplacements: {
            assemble: t.formatMessage(h.assemble),
            lysis: t.formatMessage(h.lysis),
            release: t.formatMessage(h.release),
          },
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
_();
export { g as NonEnvelopedVirusCellLysisAndReleaseVisualization, g as default };
//# sourceMappingURL=visualization-b7c0d8bd8837.js.map
