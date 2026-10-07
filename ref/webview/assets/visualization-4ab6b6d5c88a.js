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
import { n as s, t as c } from "./type-6d75a72828bb.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epidermal-melanocyte-melanin-uv-protection-v1-1b1b8a8deced.json`,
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
        ariaLabel: {
          id: `learningBlock.epidermalMelanocyteMelaninUvProtection.ariaLabel`,
          defaultMessage: `A basal epidermal melanocyte transfers melanin granules to neighboring keratinocytes, where pigment above their nuclei reduces incoming ultraviolet exposure.`,
        },
        melanocyte: {
          id: `learningBlock.epidermalMelanocyteMelaninUvProtection.label.melanocyte`,
          defaultMessage: `Melanocyte`,
        },
        transfer: {
          id: `learningBlock.epidermalMelanocyteMelaninUvProtection.label.transfer`,
          defaultMessage: `Melanin moves`,
        },
        shield: {
          id: `learningBlock.epidermalMelanocyteMelaninUvProtection.label.shield`,
          defaultMessage: `UV shield`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            melanocyte: t.formatMessage(f.melanocyte),
            transfer: t.formatMessage(f.transfer),
            shield: t.formatMessage(f.shield),
          },
        });
      }));
  }))();
}
m();
export { p as EpidermalMelanocyteMelaninUvProtectionVisualization };
//# sourceMappingURL=visualization-4ab6b6d5c88a.js.map
