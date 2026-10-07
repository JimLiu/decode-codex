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
import { n as s, t as c } from "./type-69b19a38a764.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-buffer-capacity-and-exhaustion-v1-4d1008482401.json`,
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
          id: `learning_blocks.biological_buffer_capacity_and_exhaustion.aria`,
          defaultMessage: `Buffer capacity is finite because each conjugate-base particle can consume one added proton. Once A⁻ is exhausted, additional acid remains unbuffered and pH can fall rapidly even though existing HA remains.`,
        },
        reserve: {
          id: `learning_blocks.biological_buffer_capacity_and_exhaustion.label.reserve`,
          defaultMessage: `A⁻ reserve`,
        },
        depleted: {
          id: `learning_blocks.biological_buffer_capacity_and_exhaustion.label.depleted`,
          defaultMessage: `Reserve depleted`,
        },
        drop: {
          id: `learning_blocks.biological_buffer_capacity_and_exhaustion.label.drop`,
          defaultMessage: `pH falls`,
        },
        free: {
          id: `learning_blocks.biological_buffer_capacity_and_exhaustion.label.free`,
          defaultMessage: `Free H⁺`,
        },
      })),
      (p = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            reserve: t.formatMessage(f.reserve),
            depleted: t.formatMessage(f.depleted),
            drop: t.formatMessage(f.drop),
            acid_units: `A⁻ → HA`,
            free: t.formatMessage(f.free),
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-d3aa34374046.js.map
