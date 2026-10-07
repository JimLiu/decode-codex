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
import { n as s, t as c } from "./type-bd6cdbdaf26f.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `biological-sulfhydryl-disulfide-bond-formation-v1-14eeb6d8ea96.json`,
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
          id: `learning_blocks.biological_sulfhydryl_disulfide_bond_formation.aria`,
          defaultMessage: `Two thiol or sulfhydryl groups can be oxidized to a disulfide according to 2 R–SH ⇌ R–S–S–R + 2 H⁺ + 2 e⁻. The sulfur atoms form one covalent sulfur-sulfur bond while each original S–H bond is lost. Disulfide bridges can stabilize protein structure or link protein chains; the precise fate of released proton and electron equivalents depends on the oxidizing system.`,
        },
        thiols: {
          id: `learning_blocks.biological_sulfhydryl_disulfide_bond_formation.label.thiols`,
          defaultMessage: `Two sulfhydryls`,
        },
        oxidation: {
          id: `learning_blocks.biological_sulfhydryl_disulfide_bond_formation.label.oxidation`,
          defaultMessage: `Oxidation`,
        },
        bridge: {
          id: `learning_blocks.biological_sulfhydryl_disulfide_bond_formation.label.bridge`,
          defaultMessage: `Disulfide bridge`,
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
            thiols: t.formatMessage(f.thiols),
            oxidation: t.formatMessage(f.oxidation),
            bridge: t.formatMessage(f.bridge),
            left_r: `R`,
            left_s: `S`,
            right_s: `S`,
            right_r: `R`,
            products: `2 H⁺ + 2 e⁻`,
            reaction: `2 R–SH → R–S–S–R`,
          },
        });
      }));
  }))();
}
m();
export { p as Visualization };
//# sourceMappingURL=visualization-408883007a33.js.map
