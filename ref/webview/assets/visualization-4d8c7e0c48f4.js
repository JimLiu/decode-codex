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
import { n as s, t as c } from "./type-64bc0103213d.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-buffer-added-acid-response-v1-d818f64eeea8.json`,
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
          id: `learning_blocks.biological_buffer_added_acid_response.aria`,
          defaultMessage: `When acid supplies H⁺, the buffer's conjugate base A⁻ accepts the proton to form HA. This consumes free proton while exchanging one A⁻ for one HA; pH shifts modestly while A⁻ remains available.`,
        },
        added: {
          id: `learning_blocks.biological_buffer_added_acid_response.label.added`,
          defaultMessage: `Added acid`,
        },
        captures: {
          id: `learning_blocks.biological_buffer_added_acid_response.label.captures`,
          defaultMessage: `A⁻ captures H⁺`,
        },
        stable: {
          id: `learning_blocks.biological_buffer_added_acid_response.label.stable`,
          defaultMessage: `Small pH change`,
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
            added: t.formatMessage(f.added),
            captures: t.formatMessage(f.captures),
            stable: t.formatMessage(f.stable),
            reaction: `A⁻ + H⁺ → HA`,
            reserve: `A⁻ → HA`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-4d8c7e0c48f4.js.map
