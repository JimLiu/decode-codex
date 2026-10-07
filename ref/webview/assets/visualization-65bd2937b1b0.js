import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-e04eaf16d16a.js";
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
            `shared-derived-character-inheritance-v1-c7ea25a45b0f.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.sharedDerivedCharacterInheritance.ariaLabel`,
            defaultMessage: `A limbs trait arises once on the ancestral tetrapod branch and is inherited through connected frog, mouse, lizard, and bird descendant lineages; the earlier-diverging fish outgroup does not inherit it.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.bird`,
              defaultMessage: `Bird`,
            }),
            originLabel: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.originLabel`,
              defaultMessage: `One trait origin`,
            }),
            inheritLabel: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.inheritLabel`,
              defaultMessage: `All descendants inherit`,
            }),
            traitLabel: t.formatMessage({
              id: `learningBlock.sharedDerivedCharacterInheritance.traitLabel`,
              defaultMessage: `Limbs`,
            }),
          };
        return (0, d.jsx)(a, {
          animationUrl: f,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: r,
          mode: `animated`,
          textReplacements: i,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-65bd2937b1b0.js.map
