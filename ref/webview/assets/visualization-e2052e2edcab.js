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
import { n as s, t as c } from "./type-cd83bfb62ac5.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `coding-template-rna-strand-comparison-v1-5f5af423df92.json`,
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
        coding: {
          id: `learningBlock.codingTemplateRnaStrandComparison.coding`,
          defaultMessage: `Coding DNA`,
        },
        template: {
          id: `learningBlock.codingTemplateRnaStrandComparison.template`,
          defaultMessage: `Template DNA`,
        },
        rna: {
          id: `learningBlock.codingTemplateRnaStrandComparison.rna`,
          defaultMessage: `RNA`,
        },
        aria: {
          id: `learningBlock.codingTemplateRnaStrandComparison.ariaLabel`,
          defaultMessage: `How do coding DNA, template DNA, and RNA sequences compare?`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            coding: t.formatMessage(f.coding),
            template: t.formatMessage(f.template),
            rna: t.formatMessage(f.rna),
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
//# sourceMappingURL=visualization-e2052e2edcab.js.map
