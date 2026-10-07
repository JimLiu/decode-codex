import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-e955b305f0fb.js";
import { n as c, t as l } from "./type-5bf56dfcdd91.js";
var u, d, f;
function p() {
  return (p = e(() => {
    (s(),
      t(),
      i(),
      l(),
      (u = r()),
      (d = new URL(
        `` +
          new URL(
            `cytotoxic-t-cell-infected-cell-killing-v1-c1bf8a212420.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (f = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, u.jsx)(a, {
          animationUrl: d,
          imageAssetUrls: o,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.cytotoxicTCellInfectedCellKilling.ariaLabel`,
            defaultMessage: `How does a cytotoxic T cell remove a virus-infected host cell? Follow an ordinary infected host cell through specific peptide-MHC I recognition, CD8 contact, targeted apoptosis, and disappearance of both the target and its virus while the CD8 T cell survives.`,
          }),
          mode: `animated`,
          textReplacements: {
            cdEight: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.cytotoxicTCellInfectedCellKilling.label.cdEight`,
              defaultMessage: `CD8 T`,
            }),
            mhcOne: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.cytotoxicTCellInfectedCellKilling.label.mhcOne`,
              defaultMessage: `MHC I`,
            }),
            infected: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.cytotoxicTCellInfectedCellKilling.label.infected`,
              defaultMessage: `Infected`,
            }),
            apoptosis: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.cytotoxicTCellInfectedCellKilling.label.apoptosis`,
              defaultMessage: `Apoptosis`,
            }),
            cleared: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.cytotoxicTCellInfectedCellKilling.label.cleared`,
              defaultMessage: `Cleared`,
            }),
          },
          thumbnailAssetKey: c.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
p();
export { f as CytotoxicTCellInfectedCellKillingVisualization };
//# sourceMappingURL=visualization-b3aca6ffb129.js.map
