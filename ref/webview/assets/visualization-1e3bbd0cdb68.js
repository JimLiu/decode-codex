import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-7696c3cb0574.js";
import { n as l, t as u } from "./type-2b8c3230c712.js";
var d, f, p;
function m() {
  return (m = e(() => {
    (t(),
      c(),
      i(),
      u(),
      (d = r()),
      (f = new URL(
        `` + new URL(`phylogeny-v1-f9300d482363.json`, import.meta.url).href,
        `` + import.meta.url,
      ).href),
      (p = ({ presentationMode: e }) => {
        let t = n(),
          r = t.formatMessage({
            id: `learningBlock.phylogeny.ariaLabel`,
            defaultMessage: `Rooted vertebrate phylogeny: fish is the outgroup; frog, mouse, lizard, and bird share a tetrapod ancestor and limbs; lizard and bird share their most recent exclusive sister-taxon ancestor.`,
          }),
          i = {
            fish: t.formatMessage({
              id: `learningBlock.phylogeny.fish`,
              defaultMessage: `Fish`,
            }),
            frog: t.formatMessage({
              id: `learningBlock.phylogeny.frog`,
              defaultMessage: `Frog`,
            }),
            mouse: t.formatMessage({
              id: `learningBlock.phylogeny.mouse`,
              defaultMessage: `Mouse`,
            }),
            lizard: t.formatMessage({
              id: `learningBlock.phylogeny.lizard`,
              defaultMessage: `Lizard`,
            }),
            bird: t.formatMessage({
              id: `learningBlock.phylogeny.bird`,
              defaultMessage: `Bird`,
            }),
            rootLabel: t.formatMessage({
              id: `learningBlock.phylogeny.rootLabel`,
              defaultMessage: `Root`,
            }),
            cladeLabel: t.formatMessage({
              id: `learningBlock.phylogeny.cladeLabel`,
              defaultMessage: `Clade`,
            }),
            traitLabel: t.formatMessage({
              id: `learningBlock.phylogeny.traitLabel`,
              defaultMessage: `Limbs`,
            }),
            sisterLabel: t.formatMessage({
              id: `learningBlock.phylogeny.sisterLabel`,
              defaultMessage: `Sister taxa`,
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
//# sourceMappingURL=visualization-1e3bbd0cdb68.js.map
