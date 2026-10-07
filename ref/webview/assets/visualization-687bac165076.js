import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-cf3233c2081b.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `plant-seed-germination-root-before-shoot-v1-53993c263f71.json`,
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
            seed: t.formatMessage({
              id: `learningBlock.plantSeedGerminationRootBeforeShoot.seed`,
              defaultMessage: `Seed`,
            }),
            rootFirst: t.formatMessage({
              id: `learningBlock.plantSeedGerminationRootBeforeShoot.rootFirst`,
              defaultMessage: `Root first`,
            }),
            shootLater: t.formatMessage({
              id: `learningBlock.plantSeedGerminationRootBeforeShoot.shootLater`,
              defaultMessage: `Shoot later`,
            }),
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.plantSeedGerminationRootBeforeShoot.ariaLabel`,
            defaultMessage: `One living seed taking up water, sending a radicle root downward first, then growing an upward shoot and first leaves`,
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
//# sourceMappingURL=visualization-687bac165076.js.map
