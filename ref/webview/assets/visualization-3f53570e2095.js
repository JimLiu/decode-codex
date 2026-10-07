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
import { n as s, t as c } from "./type-dae82b908220.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-deletion-frameshift-v1-d2d0a9f5ed7a.json`,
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
          id: `learningBlock.mutationDeletionFrameshift.aria`,
          defaultMessage: `Deleting the first G after the unchanged ATG start codon changes reference ATG GAA TTC CCG into ATG AAT TCC with later bases regrouped; downstream glutamate and phenylalanine become asparagine and serine.`,
        },
        original: {
          id: `learningBlock.mutationDeletionFrameshift.original`,
          defaultMessage: `Original`,
        },
        deletion: {
          id: `learningBlock.mutationDeletionFrameshift.deletion`,
          defaultMessage: `−1 base`,
        },
        shifted: {
          id: `learningBlock.mutationDeletionFrameshift.shifted`,
          defaultMessage: `Frame shifts`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            original: t.formatMessage(f.original),
            deletion: t.formatMessage(f.deletion),
            shifted: t.formatMessage(f.shifted),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-3f53570e2095.js.map
