import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-40eeb111c0e1.js";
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
            `antibody-heavy-light-chain-fab-fc-structure-v1-73f45685319e.json`,
            import.meta.url,
          ).href,
        `` + import.meta.url,
      ).href),
      (u = ({ presentationMode: e = `standard` }) => {
        let t = n();
        return (0, c.jsx)(a, {
          animationUrl: l,
          ariaLabel: t.formatMessage({
            id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.ariaLabel`,
            defaultMessage: `How do an antibody's heavy and light chains create Fab binding arms and an Fc effector stem? Relate the two heavy chains and two light chains of an antibody monomer to its identical Fab antigen-binding sites, flexible hinge, and heavy-chain Fc effector region.`,
          }),
          mode: `static`,
          textReplacements: {
            heavy: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.label.heavy`,
              defaultMessage: `Heavy`,
            }),
            light: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.label.light`,
              defaultMessage: `Light`,
            }),
            fab: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.label.fab`,
              defaultMessage: `Fab`,
            }),
            fc: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.label.fc`,
              defaultMessage: `Fc`,
            }),
            hinge: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.label.hinge`,
              defaultMessage: `Hinge`,
            }),
            binding: t.formatMessage({
              id: `learningBlock.pathogensAndImmuneDefense.antibodyHeavyLightChainFabFcStructure.label.binding`,
              defaultMessage: `Binding`,
            }),
          },
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
d();
export { u as AntibodyHeavyLightChainFabFcStructureVisualization };
//# sourceMappingURL=visualization-3d5d198e53ad.js.map
