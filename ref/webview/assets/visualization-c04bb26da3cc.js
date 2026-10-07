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
import { n as s, t as c } from "./type-2a071fe8df9a.js";
var l;
function u() {
  return (u = e(() => {
    l =
      `` +
      new URL(
        `electron-transport-chain-proton-pumping-v1-2d194d77c7a9.json`,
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
          id: `learningBlock.electronTransportChainProtonPumping.aria`,
          defaultMessage: `Electron transport at the inner mitochondrial membrane: NADH and FADH2 donate electrons, membrane complexes pump protons from the matrix into the intermembrane space, and oxygen accepts the terminal electrons to form water.`,
        },
        intermembrane: {
          id: `learningBlock.electronTransportChainProtonPumping.intermembrane`,
          defaultMessage: `Intermembrane`,
        },
        matrix: {
          id: `learningBlock.electronTransportChainProtonPumping.matrix`,
          defaultMessage: `Matrix`,
        },
      })),
      (p = ({ presentationMode: e }) => {
        let t = r(),
          n = {
            intermembrane: t.formatMessage(f.intermembrane),
            matrix: t.formatMessage(f.matrix),
            carriers: `NADH + FADH₂`,
            oxygen: `O₂`,
            water: `H₂O`,
            protons: `H⁺`,
          };
        return (0, d.jsx)(o, {
          animationUrl: l,
          ariaLabel: t.formatMessage(f.aria),
          mode: `animated`,
          thumbnailAssetKey: s.thumbnailAssetKey,
          presentationMode: e,
          textReplacements: n,
        });
      }));
  }))();
}
m();
export { p as ElectronTransportChainProtonPumpingVisualization };
//# sourceMappingURL=visualization-c04bb26da3cc.js.map
