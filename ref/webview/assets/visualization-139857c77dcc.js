import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-b6d38700d2b7.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `lymphocyte-development-recirculation-v1-f6a484f58eb8.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.lymphocyteDevelopmentRecirculation.ariaLabel`,
            defaultMessage: `How do B and T lymphocytes mature and recirculate to survey secondary lymphoid organs? Distinguish B-cell maturation in bone marrow from T-cell maturation in the thymus and trace both mature lymphocyte populations through blood and lymph to secondary lymphoid surveillance sites.`,
          }),
          mode: `animated`,
          textReplacements: {
            marrow: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.lymphocyteDevelopmentRecirculation.label.marrow`,
              defaultMessage: `Marrow`,
            }),
            thymus: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.lymphocyteDevelopmentRecirculation.label.thymus`,
              defaultMessage: `Thymus`,
            }),
            node: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.lymphocyteDevelopmentRecirculation.label.node`,
              defaultMessage: `Node`,
            }),
            circulation: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.lymphocyteDevelopmentRecirculation.label.circulation`,
              defaultMessage: `Blood + lymph`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as LymphocyteDevelopmentRecirculationVisualization };
//# sourceMappingURL=visualization-139857c77dcc.js.map
