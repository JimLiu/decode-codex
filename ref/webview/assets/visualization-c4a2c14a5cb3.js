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
import { n as s, t as c } from "./type-cc1dd2f67540.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-insertion-frameshift-v1-6f36bec1c03f.json`,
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
          id: `learningBlock.mutationInsertionFrameshift.aria`,
          defaultMessage: `Adding one C after the unchanged ATG start codon transforms reference ATG GAA TTT into ATG CGA ATT with one remaining base; the downstream reading frame shifts and glutamate-phenylalanine becomes arginine-isoleucine.`,
        },
        original: {
          id: `learningBlock.mutationInsertionFrameshift.original`,
          defaultMessage: `Original`,
        },
        insertion: {
          id: `learningBlock.mutationInsertionFrameshift.insertion`,
          defaultMessage: `+1 base`,
        },
        shifted: {
          id: `learningBlock.mutationInsertionFrameshift.shifted`,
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
            insertion: t.formatMessage(f.insertion),
            shifted: t.formatMessage(f.shifted),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-c4a2c14a5cb3.js.map
