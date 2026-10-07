import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-65a92b70efc5.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `restriction-enzyme-recognition-sites-v1-f59e9cf8a25e.json`,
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
            match: t.formatMessage({
              id: `learningBlock.restrictionEnzymeRecognitionSites.label.match`,
              defaultMessage: `Match`,
            }),
            noCut: t.formatMessage({
              id: `learningBlock.restrictionEnzymeRecognitionSites.label.noCut`,
              defaultMessage: `No cut`,
            }),
            topMatch: `GAATTC`,
            bottomMatch: `CTTAAG`,
            topMismatch: `GACTTC`,
            bottomMismatch: `CTGAAG`,
          };
        return (0, u.jsx)(a, {
          animationUrl: c,
          ariaLabel: t.formatMessage({
            id: `learningBlock.restrictionEnzymeRecognitionSites.aria`,
            defaultMessage: `Two double-stranded DNA sequences compare the canonical EcoRI recognition palindrome GAATTC/CTTAAG with a one-base nonmatching sequence; offset cut marks identify the matching site's staggered cleavage positions.`,
          }),
          mode: `static`,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
f();
export { d as Visualization };
//# sourceMappingURL=visualization-586a06d4ee77.js.map
