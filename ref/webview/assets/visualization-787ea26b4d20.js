import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-9cec470e9471.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` +
          new URL(
            `monophyletic-clade-membership-v1-34ef8d8bf397.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.monophyleticCladeMembership.ariaLabel`,
            defaultMessage: `The complete monophyletic amniote clade includes one common ancestor and all three sampled descendants—mouse, lizard, and bird—while excluding the earlier-diverging frog and fish.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.bird`,
              defaultMessage: `Bird`,
            }),
            cladeLabel: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.cladeLabel`,
              defaultMessage: `One ancestor`,
            }),
            descendantsLabel: t.formatMessage({
              id: `learningBlock.monophyleticCladeMembership.descendantsLabel`,
              defaultMessage: `All descendants`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-787ea26b4d20.js.map
