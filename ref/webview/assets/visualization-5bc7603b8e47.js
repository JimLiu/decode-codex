import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, r as s, t as c } from "./asset-urls-b0e3aabfe372.js";
import { n as l, t as u } from "./type-1a2c38f9cd50.js";
var d;
function f() {
  return (f = e(() => {
    d =
      `` +
      new URL(
        `bacterial-transformation-antibiotic-selection-v1-6def215ccbed.json`,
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
            withPlasmid: t.formatMessage({
              id: `learningBlock.bacterialTransformationAntibioticSelection.label.withPlasmid`,
              defaultMessage: `Plasmid +`,
            }),
            withoutPlasmid: t.formatMessage({
              id: `learningBlock.bacterialTransformationAntibioticSelection.label.withoutPlasmid`,
              defaultMessage: `Plasmid −`,
            }),
            antibiotic: t.formatMessage({
              id: `learningBlock.bacterialTransformationAntibioticSelection.label.antibiotic`,
              defaultMessage: `Antibiotic`,
            }),
            resistance: t.formatMessage({
              id: `learningBlock.bacterialTransformationAntibioticSelection.label.resistance`,
              defaultMessage: `Resistance`,
            }),
            survives: t.formatMessage({
              id: `learningBlock.bacterialTransformationAntibioticSelection.label.survives`,
              defaultMessage: `Survives`,
            }),
            inhibited: t.formatMessage({
              id: `learningBlock.bacterialTransformationAntibioticSelection.label.inhibited`,
              defaultMessage: `Inhibited`,
            }),
          };
        return (0, p.jsx)(a, {
          animationUrl: d,
          assetsPath: c,
          imageAssetUrls: s,
          ariaLabel: t.formatMessage({
            id: `learningBlock.bacterialTransformationAntibioticSelection.aria`,
            defaultMessage: `Two comparable bacterial hosts face equal visibly counted antibiotic doses; only the plasmid-positive cell contains the marked resistance gene and survives, while the plasmid-negative host is inhibited.`,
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
//# sourceMappingURL=visualization-5bc7603b8e47.js.map
