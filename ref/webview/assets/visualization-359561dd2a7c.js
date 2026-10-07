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
import { n as s, t as c } from "./type-49cdf9fb2e2a.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`pre-mrna-processing-v1-36e4311d804f.json`, import.meta.url).href;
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
        primary: {
          id: `learningBlock.preMrnaProcessing.primary`,
          defaultMessage: `Pre-mRNA`,
        },
        intron: {
          id: `learningBlock.preMrnaProcessing.intron`,
          defaultMessage: `Introns`,
        },
        mature: {
          id: `learningBlock.preMrnaProcessing.mature`,
          defaultMessage: `Mature mRNA`,
        },
        cap: {
          id: `learningBlock.preMrnaProcessing.cap`,
          defaultMessage: `5′ cap`,
        },
        tail: {
          id: `learningBlock.preMrnaProcessing.tail`,
          defaultMessage: `Poly-A`,
        },
        aria: {
          id: `learningBlock.preMrnaProcessing.ariaLabel`,
          defaultMessage: `What changes distinguish primary RNA from mature messenger RNA?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            primary: t.formatMessage(f.primary),
            intron: t.formatMessage(f.intron),
            mature: t.formatMessage(f.mature),
            cap: t.formatMessage(f.cap),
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
//# sourceMappingURL=visualization-359561dd2a7c.js.map
