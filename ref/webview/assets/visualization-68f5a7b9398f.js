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
import { n as s, t as c } from "./type-f22d40e897cf.js";
var l;
function u() {
  return (u = e(() => {
    l = `` + new URL(`mutations-v1-6be0fef76dd8.json`, import.meta.url).href;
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
          id: `learningBlock.mutations.aria`,
          defaultMessage: `One original coding-DNA sequence is compared with a substitution that replaces one base, an insertion that adds one base, and a deletion that removes one base; the aligned triplets reveal the three small-scale mutation classes.`,
        },
        original: {
          id: `learningBlock.mutations.original`,
          defaultMessage: `Original`,
        },
        swap: { id: `learningBlock.mutations.swap`, defaultMessage: `Swap` },
        insertion: {
          id: `learningBlock.mutations.insertion`,
          defaultMessage: `+1 base`,
        },
        deletion: {
          id: `learningBlock.mutations.deletion`,
          defaultMessage: `−1 base`,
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
            swap: t.formatMessage(f.swap),
            insertion: t.formatMessage(f.insertion),
            deletion: t.formatMessage(f.deletion),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-68f5a7b9398f.js.map
