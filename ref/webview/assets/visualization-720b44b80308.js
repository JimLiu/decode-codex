import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-218e81c32abc.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `rna-template-directed-replication-v1-b38d719c5645.json`,
        import.meta.url,
      ).href;
  }))();
}
var u, d;
function f() {
  return (f = e(() => {
    (t(),
      i(),
      s(),
      l(),
      (u = r()),
      (d = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.originOfLife.rnaTemplateDirectedReplication.aria`,
            defaultMessage: `Plausible RNA template-directed copying: an A-U-G-C template recruits complementary U-A-C-G RNA bases, joins a daughter strand, and separates the copy; a fully autonomous first replicator is not claimed.`,
          });
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: {
            template: t.formatMessage({
              id: `learningBlock.originOfLife.rnaTemplateDirectedReplication.template`,
              defaultMessage: `Template RNA`,
            }),
            complement: t.formatMessage({
              id: `learningBlock.originOfLife.rnaTemplateDirectedReplication.complement`,
              defaultMessage: `Complement`,
            }),
            copy: t.formatMessage({
              id: `learningBlock.originOfLife.rnaTemplateDirectedReplication.copy`,
              defaultMessage: `Copied RNA`,
            }),
            template0: `A`,
            template1: `U`,
            template2: `G`,
            template3: `C`,
            daughter0: `U`,
            daughter1: `A`,
            daughter2: `C`,
            daughter3: `G`,
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-720b44b80308.js.map
