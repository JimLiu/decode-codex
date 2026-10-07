import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-40644034cec7.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `restriction-digest-gel-band-patterns-v1-eb63ec9f6b3a.json`,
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
            cuts: t.formatMessage({
              id: `learningBlock.restrictionDigestGelBandPatterns.label.cuts`,
              defaultMessage: `2 cuts`,
            }),
            ladder: t.formatMessage({
              id: `learningBlock.restrictionDigestGelBandPatterns.label.ladder`,
              defaultMessage: `Ladder`,
            }),
            uncut: t.formatMessage({
              id: `learningBlock.restrictionDigestGelBandPatterns.label.uncut`,
              defaultMessage: `Uncut`,
            }),
            digest: t.formatMessage({
              id: `learningBlock.restrictionDigestGelBandPatterns.label.digest`,
              defaultMessage: `Digest`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.restrictionDigestGelBandPatterns.aria`,
            defaultMessage: `One linear DNA molecule contains two marked restriction sites; its uncut lane retains one high band, while a digested lane contains three size-ordered bands beside a DNA ladder.`,
          }),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-25ee047d33b8.js.map
