import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-1d40c81439ff.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `plasmid-sticky-end-ligation-v1-3044c73291af.json`,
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
            cut: t.formatMessage({
              id: `learningBlock.plasmidStickyEndLigation.label.cut`,
              defaultMessage: `Cut`,
            }),
            matching: t.formatMessage({
              id: `learningBlock.plasmidStickyEndLigation.label.matching`,
              defaultMessage: `Matching ends`,
            }),
            ligase: t.formatMessage({
              id: `learningBlock.plasmidStickyEndLigation.label.ligase`,
              defaultMessage: `Ligase`,
            }),
            insert: t.formatMessage({
              id: `learningBlock.plasmidStickyEndLigation.label.insert`,
              defaultMessage: `Donor insert`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plasmidStickyEndLigation.aria`,
            defaultMessage: `An open circular plasmid and donor DNA each expose complementary sticky ends; both donor ends align, ligase seals two junctions, and the closed recombinant plasmid retains a conspicuous donor insert.`,
          }),
          mode: `animated`,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-3bdabeffb3f0.js.map
