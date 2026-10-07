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
import { n as s, t as c } from "./type-cdcc03897190.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-buffer-effective-ph-range-v1-e5724ca9699e.json`,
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
          id: `learning_blocks.biological_buffer_effective_ph_range.aria`,
          defaultMessage: `For a weak acid HA and conjugate base A⁻, pH = pKa + log10([A⁻]/[HA]). At pH = pKa the partners are equally abundant. At pKa − 1 the HA:A⁻ ratio is 10:1, and at pKa + 1 it is 1:10. Both partners remain appreciable across this approximate range, but resistance weakens continuously as either reserve becomes scarce; the limits are not abrupt cutoff points.`,
        },
        useful: {
          id: `learning_blocks.biological_buffer_effective_ph_range.label.useful`,
          defaultMessage: `Useful range`,
        },
        acid_edge: {
          id: `learning_blocks.biological_buffer_effective_ph_range.label.acid_edge`,
          defaultMessage: `HA-rich`,
        },
        center: {
          id: `learning_blocks.biological_buffer_effective_ph_range.label.center`,
          defaultMessage: `Balanced`,
        },
        base_edge: {
          id: `learning_blocks.biological_buffer_effective_ph_range.label.base_edge`,
          defaultMessage: `A⁻-rich`,
        },
        ratio: {
          id: `learning_blocks.biological_buffer_effective_ph_range.label.ratio`,
          defaultMessage: `HA : A⁻`,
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
            useful: t.formatMessage(f.useful),
            acid_edge: t.formatMessage(f.acid_edge),
            center: t.formatMessage(f.center),
            base_edge: t.formatMessage(f.base_edge),
            ratio: t.formatMessage(f.ratio),
            low: `pKa − 1`,
            middle: `pKa`,
            high: `pKa + 1`,
            ratio_low: `10 : 1`,
            ratio_mid: `1 : 1`,
            ratio_high: `1 : 10`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-4a0486d1aa65.js.map
