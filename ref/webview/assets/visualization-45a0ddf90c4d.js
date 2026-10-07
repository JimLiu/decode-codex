import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-53cf0131da80.js";
import { n as l, t as u } from "./type-44bde8bcd42d.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `sensory-population-recruitment-intensity-coding-v1-95033e505d09.json`,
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
            weak: t.formatMessage({
              id: `learningBlock.sensoryPopulationRecruitmentIntensityCoding.label.weak`,
              defaultMessage: `Weak stimulus`,
            }),
            strong: t.formatMessage({
              id: `learningBlock.sensoryPopulationRecruitmentIntensityCoding.label.strong`,
              defaultMessage: `Strong stimulus`,
            }),
            recruitment: t.formatMessage({
              id: `learningBlock.sensoryPopulationRecruitmentIntensityCoding.label.recruitment`,
              defaultMessage: `More active neurons`,
            }),
          },
          i = t.formatMessage({
            id: `learningBlock.sensoryPopulationRecruitmentIntensityCoding.ariaLabel`,
            defaultMessage: `A weak touch activates one sensory afferent, whereas a stronger touch recruits three afferents that all produce action potentials of the same height.`,
          });
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: s,
          imageAssetUrls: o,
          ariaLabel: i,
          mode: `static`,
          textReplacements: r,
          thumbnailAssetKey: l.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
h();
export { m as Visualization };
//# sourceMappingURL=visualization-45a0ddf90c4d.js.map
