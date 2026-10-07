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
import { n as s, t as c } from "./type-49869326c395.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`mature-mrna-structure-v1-7748e6dc19ae.json`, import.meta.url)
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
        cap: {
          id: `learningBlock.matureMrnaStructure.cap`,
          defaultMessage: `5′ cap`,
        },
        fiveUtr: {
          id: `learningBlock.matureMrnaStructure.fiveUtr`,
          defaultMessage: `5′ UTR`,
        },
        coding: {
          id: `learningBlock.matureMrnaStructure.coding`,
          defaultMessage: `Coding exons`,
        },
        threeUtr: {
          id: `learningBlock.matureMrnaStructure.threeUtr`,
          defaultMessage: `3′ UTR`,
        },
        tail: {
          id: `learningBlock.matureMrnaStructure.tail`,
          defaultMessage: `Poly-A`,
        },
        aria: {
          id: `learningBlock.matureMrnaStructure.ariaLabel`,
          defaultMessage: `What features define a mature translation-ready eukaryotic mRNA?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            cap: t.formatMessage(f.cap),
            fiveUtr: t.formatMessage(f.fiveUtr),
            coding: t.formatMessage(f.coding),
            threeUtr: t.formatMessage(f.threeUtr),
            tail: t.formatMessage(f.tail),
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          textReplacements: n,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-4bca79220238.js.map
