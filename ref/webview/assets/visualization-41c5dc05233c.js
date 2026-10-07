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
import { n as s, t as c } from "./type-acd416fdb720.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-buffer-added-base-response-v1-a0ea689c974c.json`,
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
          id: `learning_blocks.biological_buffer_added_base_response.aria`,
          defaultMessage: `When base supplies OH⁻, the buffer's weak acid HA donates H⁺; hydroxide plus proton forms water, and the weak acid becomes its conjugate base A⁻. Total buffer amount remains constant.`,
        },
        added: {
          id: `learning_blocks.biological_buffer_added_base_response.label.added`,
          defaultMessage: `Added base`,
        },
        donates: {
          id: `learning_blocks.biological_buffer_added_base_response.label.donates`,
          defaultMessage: `HA donates H⁺`,
        },
        water: {
          id: `learning_blocks.biological_buffer_added_base_response.label.water`,
          defaultMessage: `Water forms`,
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
            donates: t.formatMessage(f.donates),
            water: t.formatMessage(f.water),
            reaction: `HA + OH⁻ → A⁻ + H₂O`,
            reserve: `HA → A⁻`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-41c5dc05233c.js.map
