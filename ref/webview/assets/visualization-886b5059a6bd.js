import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import {
  i as o,
  n as s,
  r as c,
  t as l,
} from "./target-cell-cutaway-v1@3x-278cbb6295c5.js";
import { n as u, t as d } from "./type-e3a99bb3880b.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(
        `signal-response-gene-expression-versus-enzyme-activation-v1-5ca86497031b.json`,
        import.meta.url,
      ).href;
  }))();
}
var m, h;
function g() {
  return (g = e(() => {
    (c(),
      t(),
      l(),
      i(),
      d(),
      p(),
      (m = r()),
      (h = ({ presentationMode: e }) => {
        let t = n(),
          r = s.slice(0, s.lastIndexOf(`/`) + 1),
          i = {
            relay: t.formatMessage({
              id: `learningBlock.signalResponseGeneExpressionVersusEnzymeActivation.relay`,
              defaultMessage: `Shared relay`,
            }),
            enzyme: t.formatMessage({
              id: `learningBlock.signalResponseGeneExpressionVersusEnzymeActivation.enzyme`,
              defaultMessage: `Enzyme activity`,
            }),
            gene: t.formatMessage({
              id: `learningBlock.signalResponseGeneExpressionVersusEnzymeActivation.gene`,
              defaultMessage: `Gene expression`,
            }),
          };
        return (0, m.jsx)(a, {
          animationUrl: f,
          assetsPath: r,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.signalResponseGeneExpressionVersusEnzymeActivation.ariaLabel`,
            defaultMessage: `Cellular response comparison: one membrane receptor and shared intracellular relay branch toward a cytoplasmic enzyme-activity response or a nucleus-associated gene-expression response.`,
          }),
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: u.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
g();
export { h as Visualization };
//# sourceMappingURL=visualization-886b5059a6bd.js.map
