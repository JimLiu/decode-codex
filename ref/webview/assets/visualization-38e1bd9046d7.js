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
import { n as s, t as c } from "./type-688c92b9a52f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-ph-scale-tenfold-proton-change-v1-a05d7ac1e2a1.json`,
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
          id: `learning_blocks.biological_ph_scale_tenfold_proton_change.aria`,
          defaultMessage: `pH is the negative base-10 logarithm of hydrogen-ion activity; in the introductory concentration approximation, increasing pH by one divides proton concentration by ten and decreasing pH by one multiplies it by ten.`,
        },
        acidic: {
          id: `learning_blocks.biological_ph_scale_tenfold_proton_change.label.acidic`,
          defaultMessage: `More acidic`,
        },
        basic: {
          id: `learning_blocks.biological_ph_scale_tenfold_proton_change.label.basic`,
          defaultMessage: `More basic`,
        },
        tenfold: {
          id: `learning_blocks.biological_ph_scale_tenfold_proton_change.label.tenfold`,
          defaultMessage: `10× less H⁺`,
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
            acidic: t.formatMessage(f.acidic),
            basic: t.formatMessage(f.basic),
            tenfold: t.formatMessage(f.tenfold),
            ph5: `pH 5`,
            ph6: `pH 6`,
            ph7: `pH 7`,
            ph8: `pH 8`,
            hundred: `100×`,
            ten: `10×`,
            one: `1×`,
            tenth: `0.1×`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-38e1bd9046d7.js.map
