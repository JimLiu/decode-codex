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
import { n as s, t as c } from "./type-9c1e4e00b6d6.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-acid-base-proton-transfer-v1-137f700929e5.json`,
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
          id: `learning_blocks.biological_acid_base_proton_transfer.aria`,
          defaultMessage: `A Brønsted-Lowry acid donates exactly one proton and a base accepts that proton; HA becomes A⁻, B becomes HB⁺, and the underlying molecular groups and total charge remain conserved.`,
        },
        donor: {
          id: `learning_blocks.biological_acid_base_proton_transfer.label.donor`,
          defaultMessage: `Donates H⁺`,
        },
        acceptor: {
          id: `learning_blocks.biological_acid_base_proton_transfer.label.acceptor`,
          defaultMessage: `Accepts H⁺`,
        },
        products: {
          id: `learning_blocks.biological_acid_base_proton_transfer.label.products`,
          defaultMessage: `Conjugate products`,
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
            donor: t.formatMessage(f.donor),
            acceptor: t.formatMessage(f.acceptor),
            products: t.formatMessage(f.products),
            acid: `HA`,
            base: `B`,
            conjugate_base: `A⁻`,
            conjugate_acid: `HB⁺`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-da8bd68d79d0.js.map
