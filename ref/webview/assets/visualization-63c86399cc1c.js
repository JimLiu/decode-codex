import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-eb58d40a2be5.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `recombinant-dna-plasmid-workflow-v1-51665364012e.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            gene: t.formatMessage({
              id: `learningBlock.recombinantDnaPlasmidWorkflow.label.gene`,
              defaultMessage: `Gene`,
            }),
            plasmid: t.formatMessage({
              id: `learningBlock.recombinantDnaPlasmidWorkflow.label.plasmid`,
              defaultMessage: `Plasmid`,
            }),
            recombinant: t.formatMessage({
              id: `learningBlock.recombinantDnaPlasmidWorkflow.label.recombinant`,
              defaultMessage: `Recombinant`,
            }),
            host: t.formatMessage({
              id: `learningBlock.recombinantDnaPlasmidWorkflow.label.host`,
              defaultMessage: `Host`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.recombinantDnaPlasmidWorkflow.aria`,
            defaultMessage: `One conspicuous donor gene joins an initially empty circular plasmid; the same thick donor arc stays visible on the recombinant ring and on that same recombinant plasmid inside a recognizable bacterial host.`,
          }),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-63c86399cc1c.js.map
