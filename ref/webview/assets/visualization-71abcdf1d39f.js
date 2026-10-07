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
import { n as s, t as c } from "./type-a9265b5284a6.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `flat-enzyme-scaffold-v1@3x-e1ffdd702464.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var d, f;
function p() {
  return (p = e(() => {
    (u(),
      (d = l.slice(0, l.lastIndexOf(`/`) + 1)),
      (f = { "flat-enzyme-scaffold-v1@3x.webp": l }));
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m =
      `` +
      new URL(
        `biological-ph-enzyme-active-site-charge-v1-e4dfab819c59.json`,
        import.meta.url,
      ).href;
  }))();
}
var g, _, v;
function y() {
  return (y = e(() => {
    (n(),
      p(),
      a(),
      c(),
      h(),
      (g = i()),
      (_ = t({
        aria: {
          id: `learning_blocks.biological_ph_enzyme_active_site_charge.aria`,
          defaultMessage: `Ionizable amino-acid side chains can change protonation as pH changes. Protonating a carboxylate converts negatively charged COO⁻ to neutral COOH, potentially removing an ionic interaction needed for substrate binding and lowering activity.`,
        },
        binding: {
          id: `learning_blocks.biological_ph_enzyme_active_site_charge.label.binding`,
          defaultMessage: `Enzyme: substrate binds`,
        },
        protonated: {
          id: `learning_blocks.biological_ph_enzyme_active_site_charge.label.protonated`,
          defaultMessage: `Enzyme: site protonated`,
        },
        released: {
          id: `learning_blocks.biological_ph_enzyme_active_site_charge.label.released`,
          defaultMessage: `Enzyme: binding weakens`,
        },
        substrate: {
          id: `learning_blocks.biological_ph_enzyme_active_site_charge.label.substrate`,
          defaultMessage: `Substrate⁺`,
        },
        activeSite: {
          id: `learning_blocks.biological_ph_enzyme_active_site_charge.label.active_site`,
          defaultMessage: `Active site`,
        },
      })),
      (v = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, g.jsx)(o, {
          animationUrl: m,
          assetsPath: d,
          imageAssetUrls: f,
          ariaLabel: t.formatMessage(_.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            binding: t.formatMessage(_.binding),
            protonated: t.formatMessage(_.protonated),
            released: t.formatMessage(_.released),
            charged: `COO⁻`,
            neutral: `COOH`,
            substrate: t.formatMessage(_.substrate),
            active_site: t.formatMessage(_.activeSite),
          },
        });
      }));
  }))();
}
y();
export { v as Visualization };
//# sourceMappingURL=visualization-71abcdf1d39f.js.map
