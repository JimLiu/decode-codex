import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-c5e965dedd58.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `pcr-exponential-dna-amplification-v1-27ed48a775d8.json`,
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
            id: `learningBlock.pcrExponentialDnaAmplification.aria`,
            defaultMessage: `A branching molecular PCR diagram starts with one DNA duplex and successively shows two, four, and eight traceable double-stranded target copies beside a recognizable thermal cycler.`,
          }),
          mode: `animated`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: { one: `1`, two: `2`, four: `4`, eight: `8` },
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-983dada59ca5.js.map
