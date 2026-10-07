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
import { n as s, t as c } from "./type-f192ed5b50f7.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `alternative-rna-splicing-isoforms-v1-1a9f6b6f1f3a.json`,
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
        primary: {
          id: `learningBlock.alternativeRnaSplicingIsoforms.primary`,
          defaultMessage: `One pre-mRNA`,
        },
        included: {
          id: `learningBlock.alternativeRnaSplicingIsoforms.included`,
          defaultMessage: `Exon included`,
        },
        skipped: {
          id: `learningBlock.alternativeRnaSplicingIsoforms.skipped`,
          defaultMessage: `Exon skipped`,
        },
        aria: {
          id: `learningBlock.alternativeRnaSplicingIsoforms.ariaLabel`,
          defaultMessage: `How can one primary transcript produce two different mature RNAs?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            primary: t.formatMessage(f.primary),
            included: t.formatMessage(f.included),
            skipped: t.formatMessage(f.skipped),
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
//# sourceMappingURL=visualization-05d8f0e735af.js.map
