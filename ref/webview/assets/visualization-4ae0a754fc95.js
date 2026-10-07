import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-2595d26b3297.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `camp-second-messenger-relay-v1-5090af1aaad9.json`,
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
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.campSecondMessengerRelay.ariaLabel`,
            defaultMessage: `cAMP second-messenger animation: an extracellular ligand activates a receptor and adenylyl cyclase, ATP becomes multiple intracellular cAMP molecules, and cAMP activates protein kinase A and its target.`,
          }),
          mode: `animated`,
          textReplacements: { atp: `ATP`, camp: `cAMP`, pka: `PKA` },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-4ae0a754fc95.js.map
