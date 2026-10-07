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
import { n as s, t as c } from "./type-4574a5c56f9f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-carboxyl-amino-zwitterion-v1-98f13a0dc486.json`,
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
          id: `learning_blocks.biological_carboxyl_amino_zwitterion.aria`,
          defaultMessage: `Near many amino acids' isoelectric region, the amino group accepts a proton and is positively charged as NH₃⁺ while the carboxyl group has donated a proton and is negatively charged as COO⁻. Such a molecule has distinct opposite charges even when net charge is zero.`,
        },
        amino: {
          id: `learning_blocks.biological_carboxyl_amino_zwitterion.label.amino`,
          defaultMessage: `Positive amino`,
        },
        carboxyl: {
          id: `learning_blocks.biological_carboxyl_amino_zwitterion.label.carboxyl`,
          defaultMessage: `Negative carboxyl`,
        },
        net: {
          id: `learning_blocks.biological_carboxyl_amino_zwitterion.label.net`,
          defaultMessage: `Net charge 0`,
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
            amino: t.formatMessage(f.amino),
            carboxyl: t.formatMessage(f.carboxyl),
            net: t.formatMessage(f.net),
            amino_formula: `NH₃⁺`,
            carboxyl_formula: `COO⁻`,
            carbon: `Cα`,
            r_group: `R`,
            hydrogen: `H`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-5c283a09bc69.js.map
