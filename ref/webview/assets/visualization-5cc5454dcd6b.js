import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-2342437ab675.js";
import { n as l, t as u } from "./type-5708de5d2d55.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `developmental-apoptosis-and-digit-separation-v1-ad2c7b7ee75a.json`,
        import.meta.url,
      ).href;
  }))();
}
var p, m;
function h() {
  return (h = e(() => {
    (t(),
      o(),
      i(),
      u(),
      f(),
      (p = r()),
      (m = ({ presentationMode: e }) => {
        let t = n();
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.developmentalApoptosisAndDigitSeparation.aria`,
            defaultMessage: `Developmental apoptosis and digit separation: one recognizable developing hand begins with webbed fingers, selected cells between its digits undergo orderly programmed removal, and the same separated fingers and connected living palm remain.`,
          }),
          mode: `animated`,
          textReplacements: {
            webbedTissue: t.formatMessage({
              id: `learningBlock.developmentalApoptosisAndDigitSeparation.label.webbedTissue`,
              defaultMessage: `Webbed tissue`,
            }),
            selectedCells: t.formatMessage({
              id: `learningBlock.developmentalApoptosisAndDigitSeparation.label.selectedCells`,
              defaultMessage: `Selected cells`,
            }),
            digitsSeparate: t.formatMessage({
              id: `learningBlock.developmentalApoptosisAndDigitSeparation.label.digitsSeparate`,
              defaultMessage: `Digits separate`,
            }),
            programmedRemoval: t.formatMessage({
              id: `learningBlock.developmentalApoptosisAndDigitSeparation.label.programmedRemoval`,
              defaultMessage: `Programmed removal`,
            }),
            neighborsSurvive: t.formatMessage({
              id: `learningBlock.developmentalApoptosisAndDigitSeparation.label.neighborsSurvive`,
              defaultMessage: `Neighbors survive`,
            }),
          },
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-5cc5454dcd6b.js.map
