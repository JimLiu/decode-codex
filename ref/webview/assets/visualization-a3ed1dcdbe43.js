import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-d1c80e1d0db4.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `reception-transduction-response-v1-4465a69e51e5.json`,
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
          r = {
            reception: t.formatMessage({
              id: `learningBlock.receptionTransductionResponse.reception`,
              defaultMessage: `Reception`,
            }),
            transduction: t.formatMessage({
              id: `learningBlock.receptionTransductionResponse.transduction`,
              defaultMessage: `Transduction`,
            }),
            response: t.formatMessage({
              id: `learningBlock.receptionTransductionResponse.response`,
              defaultMessage: `Response`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.receptionTransductionResponse.ariaLabel`,
            defaultMessage: `Reception-to-response animation: one extracellular ligand binds its receptor, intracellular relay proteins activate in order, and the downstream cellular response switches on.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-a3ed1dcdbe43.js.map
