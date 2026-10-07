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
import { n as s, t as c } from "./type-4bb2814e92f7.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-frameshift-versus-in-frame-v1-ad6aadb0ff2d.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learningBlock.mutationFrameshiftVersusInFrame.aria`,
          defaultMessage: `At the same site in reference ATG GAA TTT, inserting one C creates shifted codons ATG CGA ATT, while inserting three Cs creates ATG CCC GAA TTT and preserves the downstream GAA and TTT reading frame.`,
        },
        original: {
          id: `learningBlock.mutationFrameshiftVersusInFrame.original`,
          defaultMessage: `Original`,
        },
        shifted: {
          id: `learningBlock.mutationFrameshiftVersusInFrame.shifted`,
          defaultMessage: `+1 shifts`,
        },
        preserved: {
          id: `learningBlock.mutationFrameshiftVersusInFrame.preserved`,
          defaultMessage: `+3 stays`,
        },
        comparison: {
          id: `learningBlock.mutationFrameshiftVersusInFrame.comparison`,
          defaultMessage: `Change size matters`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            original: t.formatMessage(f.original),
            shifted: t.formatMessage(f.shifted),
            preserved: t.formatMessage(f.preserved),
            comparison: t.formatMessage(f.comparison),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-c2e048ffa5f3.js.map
