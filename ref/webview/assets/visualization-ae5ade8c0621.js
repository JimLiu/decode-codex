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
import { n as s, t as c } from "./type-56a4ca180bc0.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `pre-mrna-exon-intron-structure-v1-a1c6361de584.json`,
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
        exons: {
          id: `learningBlock.preMrnaExonIntronStructure.exons`,
          defaultMessage: `Exons`,
        },
        introns: {
          id: `learningBlock.preMrnaExonIntronStructure.introns`,
          defaultMessage: `Introns`,
        },
        primary: {
          id: `learningBlock.preMrnaExonIntronStructure.primary`,
          defaultMessage: `Primary RNA`,
        },
        aria: {
          id: `learningBlock.preMrnaExonIntronStructure.ariaLabel`,
          defaultMessage: `Where are exons, introns, and transcript direction in pre-mRNA?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            exons: t.formatMessage(f.exons),
            introns: t.formatMessage(f.introns),
            primary: t.formatMessage(f.primary),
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
//# sourceMappingURL=visualization-ae5ade8c0621.js.map
