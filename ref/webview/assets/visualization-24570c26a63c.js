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
import { n as s, t as c } from "./type-431599afd2c5.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(`pre-mrna-intron-splicing-v1-44c32196d302.json`, import.meta.url)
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
        exons: {
          id: `learningBlock.preMrnaIntronSplicing.exons`,
          defaultMessage: `Exons`,
        },
        intron: {
          id: `learningBlock.preMrnaIntronSplicing.intron`,
          defaultMessage: `Intron`,
        },
        joined: {
          id: `learningBlock.preMrnaIntronSplicing.joined`,
          defaultMessage: `Exons joined`,
        },
        aria: {
          id: `learningBlock.preMrnaIntronSplicing.ariaLabel`,
          defaultMessage: `How does splicing remove an intron and join adjacent exons?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            exons: t.formatMessage(f.exons),
            intron: t.formatMessage(f.intron),
            joined: t.formatMessage(f.joined),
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
//# sourceMappingURL=visualization-24570c26a63c.js.map
