import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-184ee5d16a84.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `complementary-base-pairing-v1-7bbd6d0a9d14.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n(),
          r = {
            dnaPairs: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.dnaPairs`,
              defaultMessage: `DNA base pairs`,
            }),
            adenine: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.adenine`,
              defaultMessage: `Adenine`,
            }),
            thymine: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.thymine`,
              defaultMessage: `Thymine`,
            }),
            guanine: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.guanine`,
              defaultMessage: `Guanine`,
            }),
            cytosine: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.cytosine`,
              defaultMessage: `Cytosine`,
            }),
            atA: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.atA`,
              defaultMessage: `A`,
            }),
            atT: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.atT`,
              defaultMessage: `T`,
            }),
            gcG: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.gcG`,
              defaultMessage: `G`,
            }),
            gcC: t.formatMessage({
              id: `learningBlock.complementaryBasePairing.gcC`,
              defaultMessage: `C`,
            }),
          };
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.complementaryBasePairing.aria`,
            defaultMessage: `In DNA, adenine pairs specifically with thymine, and guanine pairs specifically with cytosine.`,
          }),
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-dce5ee923c88.js.map
