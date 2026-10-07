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
import { n as s, t as c } from "./type-b41904e68997.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `three-prime-poly-a-tail-addition-v1-a37f3c2ff49b.json`,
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
        rna: {
          id: `learningBlock.threePrimePolyATailAddition.rna`,
          defaultMessage: `mRNA`,
        },
        threePrime: {
          id: `learningBlock.threePrimePolyATailAddition.threePrime`,
          defaultMessage: `3′ end`,
        },
        tail: {
          id: `learningBlock.threePrimePolyATailAddition.tail`,
          defaultMessage: `Poly-A tail`,
        },
        aria: {
          id: `learningBlock.threePrimePolyATailAddition.ariaLabel`,
          defaultMessage: `How is a poly-A tail added to the cleaved 3′ RNA end?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            rna: t.formatMessage(f.rna),
            threePrime: t.formatMessage(f.threePrime),
            tail: t.formatMessage(f.tail),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-cdfb5cc3cff5.js.map
