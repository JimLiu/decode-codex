import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-742afae4dfb8.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-butterfly-complete-metamorphosis-v1-cb497193cce9.json`,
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
              id: `learningBlock.organismButterflyCompleteMetamorphosis.label.egg`,
              defaultMessage: `Egg`,
            }),
            larva: t.formatMessage({
              id: `learningBlock.organismButterflyCompleteMetamorphosis.label.larva`,
              defaultMessage: `Larva`,
            }),
            pupa: t.formatMessage({
              id: `learningBlock.organismButterflyCompleteMetamorphosis.label.pupa`,
              defaultMessage: `Pupa`,
            }),
            adult: t.formatMessage({
              id: `learningBlock.organismButterflyCompleteMetamorphosis.label.adult`,
              defaultMessage: `Adult`,
            }),
            newEggs: t.formatMessage({
              id: `learningBlock.organismButterflyCompleteMetamorphosis.label.newEggs`,
              defaultMessage: `New eggs`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismButterflyCompleteMetamorphosis.aria`,
            defaultMessage: `Butterfly complete metamorphosis: an egg becomes a caterpillar larva, then a chrysalis pupa, then an adult butterfly that produces new eggs.`,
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
export { m as OrganismButterflyCompleteMetamorphosisVisualization };
//# sourceMappingURL=visualization-c32181b352f1.js.map
