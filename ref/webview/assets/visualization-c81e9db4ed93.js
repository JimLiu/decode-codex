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
import { n as s, t as c } from "./type-85dba1f309e2.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `skin-superficial-regeneration-versus-deep-scar-v1-6b8fa1728383.json`,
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
          id: `learningBlock.skinSuperficialRegenerationVersusDeepScar.ariaLabel`,
          defaultMessage: `A shallow epidermal injury can regenerate above an intact basement membrane, while a deeper wound crossing into the dermis can heal with collagen-rich scar tissue.`,
        },
        shallow: {
          id: `learningBlock.skinSuperficialRegenerationVersusDeepScar.label.shallow`,
          defaultMessage: `Shallow`,
        },
        deep: {
          id: `learningBlock.skinSuperficialRegenerationVersusDeepScar.label.deep`,
          defaultMessage: `Deep`,
        },
        regenerates: {
          id: `learningBlock.skinSuperficialRegenerationVersusDeepScar.label.regenerates`,
          defaultMessage: `Regenerates`,
        },
        scar: {
          id: `learningBlock.skinSuperficialRegenerationVersusDeepScar.label.scar`,
          defaultMessage: `Collagen scar`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r();
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.ariaLabel),
          mode: `static`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            shallow: t.formatMessage(f.shallow),
            deep: t.formatMessage(f.deep),
            regenerates: t.formatMessage(f.regenerates),
            scar: t.formatMessage(f.scar),
          },
        });
      }));
  }))();
}
m();
export { p as SkinSuperficialRegenerationVersusDeepScarVisualization };
//# sourceMappingURL=visualization-c81e9db4ed93.js.map
