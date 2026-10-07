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
import { n as s, t as c } from "./type-8eeb77b86b9e.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-buffer-conjugate-pair-v1-f503234a8369.json`,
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
          id: `learning_blocks.biological_buffer_conjugate_pair.aria`,
          defaultMessage: `A biological buffer requires appreciable amounts of both weak acid HA and conjugate base A⁻. A⁻ consumes added acid, whereas HA consumes added hydroxide, so each partner protects against the opposite chemical challenge.`,
        },
        weak_acid: {
          id: `learning_blocks.biological_buffer_conjugate_pair.label.weak_acid`,
          defaultMessage: `Weak acid`,
        },
        conjugate_base: {
          id: `learning_blocks.biological_buffer_conjugate_pair.label.conjugate_base`,
          defaultMessage: `Conjugate base`,
        },
        catches_acid: {
          id: `learning_blocks.biological_buffer_conjugate_pair.label.catches_acid`,
          defaultMessage: `Catches H⁺`,
        },
        catches_base: {
          id: `learning_blocks.biological_buffer_conjugate_pair.label.catches_base`,
          defaultMessage: `Catches OH⁻`,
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
            weak_acid: t.formatMessage(f.weak_acid),
            conjugate_base: t.formatMessage(f.conjugate_base),
            catches_acid: t.formatMessage(f.catches_acid),
            catches_base: t.formatMessage(f.catches_base),
            ha: `HA`,
            a_minus: `A⁻`,
            equilibrium: `HA ⇌ H⁺ + A⁻`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-a7098efbef17.js.map
