import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-8d101a5ae687.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `restriction-enzyme-sticky-end-cleavage-v1-2fd1fede8f60.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            recognition: t.formatMessage({
              id: `learningBlock.restrictionEnzymeStickyEndCleavage.label.recognition`,
              defaultMessage: `Recognition`,
            }),
            cut: t.formatMessage({
              id: `learningBlock.restrictionEnzymeStickyEndCleavage.label.cut`,
              defaultMessage: `Cut`,
            }),
            stickyEnds: t.formatMessage({
              id: `learningBlock.restrictionEnzymeStickyEndCleavage.label.stickyEnds`,
              defaultMessage: `Sticky ends`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.restrictionEnzymeStickyEndCleavage.aria`,
            defaultMessage: `One intact DNA duplex recruits a recognizable restriction endonuclease to its marked recognition sequence, acquires staggered cuts, and separates into two products with conspicuous complementary sticky ends.`,
          }),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-e3b10d586a70.js.map
