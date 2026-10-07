import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  n as a,
  t as o,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as s, t as c } from "./type-414481fae786.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-acid-strength-versus-concentration-v1-d898ba8fa27b.json`,
        import.meta.url,
      ).href;
  }))();
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      a(),
      c(),
      u(),
      (d = i()),
      (f = t({
        aria: {
          id: `learning_blocks.biological_acid_strength_versus_concentration.aria`,
          defaultMessage: `Concentration describes how many acid units occupy a volume, whereas acid strength describes the fraction that transfers a proton to water. Equal concentrations can therefore yield different hydronium concentrations.`,
        },
        strong: {
          id: `learning_blocks.biological_acid_strength_versus_concentration.label.strong`,
          defaultMessage: `Strong acid`,
        },
        weak: {
          id: `learning_blocks.biological_acid_strength_versus_concentration.label.weak`,
          defaultMessage: `Weak acid`,
        },
        same: {
          id: `learning_blocks.biological_acid_strength_versus_concentration.label.same`,
          defaultMessage: `Same concentration`,
        },
        ionized: {
          id: `learning_blocks.biological_acid_strength_versus_concentration.label.ionized`,
          defaultMessage: `Mostly ionized`,
        },
        intact: {
          id: `learning_blocks.biological_acid_strength_versus_concentration.label.intact`,
          defaultMessage: `Mostly intact`,
        },
      })),
      (p = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            strong: t.formatMessage(f.strong),
            weak: t.formatMessage(f.weak),
            same: t.formatMessage(f.same),
            ionized: t.formatMessage(f.ionized),
            intact: t.formatMessage(f.intact),
            strong_formula: `4 H⁺ + 4 A⁻`,
            weak_formula: `H⁺ + A⁻ + 3 HA`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-a76f4d00c917.js.map
