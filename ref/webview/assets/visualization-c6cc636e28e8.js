import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-8bf5d00b3eb9.js";
var c, l, u;
function d() {
  return (d = e(() => {
    (t(),
      i(),
      s(),
      (c = r()),
      (l = new URL(
        `` +
          new URL(
            `actin-filament-treadmilling-v1-51367db0aebf.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.actinFilamentTreadmilling.ariaLabel`,
            defaultMessage: `Explain actin treadmilling as barbed-end addition balanced by pointed-end loss while identifiable subunits move through an approximately constant-length filament.`,
          }),
          mode: `animated`,
          textReplacements: {
            pointedEnd: t.formatMessage({
              id: `learningBlock.actinFilamentTreadmilling.pointedEnd`,
              defaultMessage: `Pointed − end`,
            }),
            barbedEnd: t.formatMessage({
              id: `learningBlock.actinFilamentTreadmilling.barbedEnd`,
              defaultMessage: `Barbed + end`,
            }),
            constantLength: t.formatMessage({
              id: `learningBlock.actinFilamentTreadmilling.constantLength`,
              defaultMessage: `Length stays constant`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as Visualization };
//# sourceMappingURL=visualization-c6cc636e28e8.js.map
