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
import { n as s, t as c } from "./type-aaecd71e70d3.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`mutation-in-frame-indels-v1-dbe37ba670f1.json`, import.meta.url)
        .href;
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
          id: `learningBlock.mutationInFrameIndels.aria`,
          defaultMessage: `Original coding DNA ATG GAA TTT becomes ATG CCC GAA TTT after a three-base insertion and ATG TTT after deleting the complete GAA codon; both in-frame changes preserve downstream codon grouping.`,
        },
        original: {
          id: `learningBlock.mutationInFrameIndels.original`,
          defaultMessage: `Original`,
        },
        insertion: {
          id: `learningBlock.mutationInFrameIndels.insertion`,
          defaultMessage: `+3 bases`,
        },
        deletion: {
          id: `learningBlock.mutationInFrameIndels.deletion`,
          defaultMessage: `−3 bases`,
        },
        preserved: {
          id: `learningBlock.mutationInFrameIndels.preserved`,
          defaultMessage: `Frame preserved`,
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
            insertion: t.formatMessage(f.insertion),
            deletion: t.formatMessage(f.deletion),
            preserved: t.formatMessage(f.preserved),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-1ecba198e156.js.map
