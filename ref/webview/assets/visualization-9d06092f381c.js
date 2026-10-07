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
import { n as s, t as c } from "./type-883dc4ee9e3f.js";
var l, u, d, f;
function p() {
  return (p = e(() => {
    (n(),
      a(),
      c(),
      (l = i()),
      (u = new URL(
        `` +
          new URL(
            `exocytosis-vesicle-secretion-v1-6024fddaf96e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (d = t({
        outside: {
          id: `learningBlock.exocytosisVesicleSecretion.label.outside`,
          defaultMessage: `Outside`,
        },
        exocytosis: {
          id: `learningBlock.exocytosisVesicleSecretion.label.exocytosis`,
          defaultMessage: `Exocytosis`,
        },
        inside: {
          id: `learningBlock.exocytosisVesicleSecretion.label.inside`,
          defaultMessage: `Inside`,
        },
        ariaLabel: {
          id: `learningBlock.exocytosisVesicleSecretion.ariaLabel`,
          defaultMessage: `An intracellular membrane-bound vesicle carries identifiable cargo toward the plasma membrane, fuses with the cell boundary, and releases that same cargo into the extracellular space, demonstrating exocytosis rather than diffusion.`,
        },
      })),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = r();
        return (0, l.jsx)(o, {
          animationUrl: u,
          ariaLabel: t.formatMessage(d.ariaLabel),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: {
            outside: t.formatMessage(d.outside),
            exocytosis: t.formatMessage(d.exocytosis),
            inside: t.formatMessage(d.inside),
          },
        });
      }));
  }))();
}
p();
export { f as Visualization };
//# sourceMappingURL=visualization-9d06092f381c.js.map
