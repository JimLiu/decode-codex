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
import { n as s, t as c } from "./type-4a91b425b9ac.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `epidermal-corneocytes-lipid-water-barrier-v1-fffb30253b5c.json`,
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
          id: `learningBlock.epidermalCorneocytesLipidWaterBarrier.ariaLabel`,
          defaultMessage: `Flattened outer corneocytes sit in a continuous extracellular lipid matrix that limits water loss from the living epidermis.`,
        },
        outside: {
          id: `learningBlock.epidermalCorneocytesLipidWaterBarrier.label.outside`,
          defaultMessage: `Outside`,
        },
        lipids: {
          id: `learningBlock.epidermalCorneocytesLipidWaterBarrier.label.lipids`,
          defaultMessage: `Lipid seal`,
        },
        corneocytes: {
          id: `learningBlock.epidermalCorneocytesLipidWaterBarrier.label.corneocytes`,
          defaultMessage: `Corneocytes`,
        },
        water: {
          id: `learningBlock.epidermalCorneocytesLipidWaterBarrier.label.water`,
          defaultMessage: `Water stays in`,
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
            outside: t.formatMessage(f.outside),
            lipids: t.formatMessage(f.lipids),
            corneocytes: t.formatMessage(f.corneocytes),
            water: t.formatMessage(f.water),
          },
        });
      }));
  }))();
}
m();
export { p as EpidermalCorneocytesLipidWaterBarrierVisualization };
//# sourceMappingURL=visualization-b77cfca1a69f.js.map
