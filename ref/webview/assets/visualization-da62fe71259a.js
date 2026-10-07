import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-9577d13255f9.js";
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
            `shared-derived-character-clade-v1-fadd39c28095.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.sharedDerivedCharacterClade.ariaLabel`,
            defaultMessage: `Nested derived characters on a rooted vertebrate tree: limbs identify the frog, mouse, lizard, and bird tetrapod clade, while the amniotic egg identifies its nested mouse, lizard, and bird amniote clade.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.bird`,
              defaultMessage: `Bird`,
            }),
            limbsLabel: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.limbsLabel`,
              defaultMessage: `Limbs`,
            }),
            eggLabel: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.eggLabel`,
              defaultMessage: `Amniotic egg`,
            }),
            nestedLabel: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterClade.nestedLabel`,
              defaultMessage: `Nested clades`,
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
//# sourceMappingURL=visualization-da62fe71259a.js.map
