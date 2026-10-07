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
import { n as u, t as d } from "./type-7d3e23e63010.js";
var f;
function p() {
  return (p = e(() => {
    f =
      `` +
      new URL(`signal-transduction-v1-a7a85a1c3cd4.json`, import.meta.url).href;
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
            reception: t.formatMessage({
              id: `learningBlock.signalTransduction.reception`,
              defaultMessage: `Reception`,
            }),
            transduction: t.formatMessage({
              id: `learningBlock.signalTransduction.transduction`,
              defaultMessage: `Transduction`,
            }),
            response: t.formatMessage({
              id: `learningBlock.signalTransduction.response`,
              defaultMessage: `Response`,
            }),
            outside: t.formatMessage({
              id: `learningBlock.signalTransduction.outside`,
              defaultMessage: `Outside`,
            }),
            inside: t.formatMessage({
              id: `learningBlock.signalTransduction.inside`,
              defaultMessage: `Inside`,
            }),
          };
        return (0, m.jsx)(a, {
          animationUrl: f,
          assetsPath: r,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.signalTransduction.ariaLabel`,
            defaultMessage: `Signal-transduction architecture: an extracellular ligand binds a membrane receptor during reception, intracellular relay proteins carry the signal during transduction, and an activated target produces the cellular response.`,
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
//# sourceMappingURL=visualization-6972fe5978a4.js.map
