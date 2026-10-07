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
import { n as s, t as c } from "./type-65285c5241d7.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `mutation-nonsense-premature-stop-v1-72512ba474ef.json`,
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
          id: `learningBlock.mutationNonsensePrematureStop.aria`,
          defaultMessage: `A nonsense substitution changes coding DNA ATG GAA TTT to ATG TAA TTT, creating RNA stop codon UAA at the second codon; translation terminates there, so the downstream phenylalanine is not added.`,
        },
        original: {
          id: `learningBlock.mutationNonsensePrematureStop.original`,
          defaultMessage: `Original`,
        },
        stop: {
          id: `learningBlock.mutationNonsensePrematureStop.stop`,
          defaultMessage: `Early stop`,
        },
        truncated: {
          id: `learningBlock.mutationNonsensePrematureStop.truncated`,
          defaultMessage: `Protein ends early`,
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
            stop: t.formatMessage(f.stop),
            truncated: t.formatMessage(f.truncated),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-7d1d9cafd424.js.map
