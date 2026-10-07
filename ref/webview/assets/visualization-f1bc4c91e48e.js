import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-4539f7173e98.js";
import { n as l, t as u } from "./type-43e787595df8.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `organism-complete-versus-incomplete-metamorphosis-v1-378c3b84dcec.json`,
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
            complete: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.complete`,
              defaultMessage: `Complete`,
            }),
            incomplete: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.incomplete`,
              defaultMessage: `Incomplete`,
            }),
            eggComplete: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.eggComplete`,
              defaultMessage: `Egg`,
            }),
            larva: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.larva`,
              defaultMessage: `Larva`,
            }),
            pupa: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.pupa`,
              defaultMessage: `Pupa`,
            }),
            adultComplete: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.adultComplete`,
              defaultMessage: `Adult`,
            }),
            eggIncomplete: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.eggIncomplete`,
              defaultMessage: `Egg`,
            }),
            nymph: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.nymph`,
              defaultMessage: `Nymph`,
            }),
            adultIncomplete: t.formatMessage({
              id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.label.adultIncomplete`,
              defaultMessage: `Adult`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.organismCompleteVersusIncompleteMetamorphosis.aria`,
            defaultMessage: `Complete metamorphosis has egg, larva, pupa, and adult butterfly; incomplete metamorphosis has egg, nymph, and adult grasshopper with no pupa.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as OrganismCompleteVersusIncompleteMetamorphosisVisualization };
//# sourceMappingURL=visualization-f1bc4c91e48e.js.map
