import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-f323766213be.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-frog-metamorphosis-v1-e820201c4a67.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      c(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            egg: t.formatMessage({
              id: `learningBlock.organismFrogMetamorphosis.label.egg`,
              defaultMessage: `Egg`,
            }),
            tadpole: t.formatMessage({
              id: `learningBlock.organismFrogMetamorphosis.label.tadpole`,
              defaultMessage: `Tadpole`,
            }),
            froglet: t.formatMessage({
              id: `learningBlock.organismFrogMetamorphosis.label.froglet`,
              defaultMessage: `Froglet`,
            }),
            adult: t.formatMessage({
              id: `learningBlock.organismFrogMetamorphosis.label.adult`,
              defaultMessage: `Adult`,
            }),
            newEggs: t.formatMessage({
              id: `learningBlock.organismFrogMetamorphosis.label.newEggs`,
              defaultMessage: `New eggs`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismFrogMetamorphosis.aria`,
            defaultMessage: `Frog metamorphosis: an egg becomes a tadpole, then a legged froglet with a shortening tail, then an adult frog that produces new eggs.`,
          }),
          mode: `animated`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as OrganismFrogMetamorphosisVisualization };
//# sourceMappingURL=visualization-472e0614931c.js.map
