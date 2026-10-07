import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-4f238c17a2a5.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `crispr-cas9-target-recognition-v1-6eb984d2a342.json`,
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
        let t = n(),
          r = {
            guide: t.formatMessage({
              id: `learningBlock.crisprCas9TargetRecognition.label.guide`,
              defaultMessage: `Guide RNA`,
            }),
            cas9: `Cas9`,
            target: t.formatMessage({
              id: `learningBlock.crisprCas9TargetRecognition.label.target`,
              defaultMessage: `Target`,
            }),
            pam: `PAM`,
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.crisprCas9TargetRecognition.aria`,
            defaultMessage: `A recognizable folded Cas9 protein holds a guide RNA base-paired to one target DNA strand, with an intact adjacent PAM and a distinct cleavage marker upstream of that PAM.`,
          }),
          mode: `static`,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: r,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-b8acc7f31729.js.map
