import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./asset-urls-de74772d014d.js";
import { n as c, t as l } from "./type-ef881225bb1f.js";
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(
        `animal-cardiac-electrical-conduction-v1-91dc469a1563.json`,
        import.meta.url,
      ).href;
  }))();
}
function f({ presentationMode: e }) {
  let t = n();
  return (0, p.jsx)(a, {
    animationUrl: u,
    imageAssetUrls: o,
    ariaLabel: t.formatMessage({
      id: `learningBlock.animalCardiacElectricalConduction.aria`,
      defaultMessage: `Cardiac electrical-conduction animation: one impulse starts at the sinoatrial node, activates the atria, pauses at the atrioventricular node, and then splits through both ventricular conduction branches to coordinate ventricular contraction.`,
    }),
    mode: `animated`,
    textReplacements: {
      saNode: t.formatMessage({
        id: `learningBlock.animalCardiacElectricalConduction.label.saNode`,
        defaultMessage: `SA node`,
      }),
      avNode: t.formatMessage({
        id: `learningBlock.animalCardiacElectricalConduction.label.avNode`,
        defaultMessage: `AV node`,
      }),
      ventricles: t.formatMessage({
        id: `learningBlock.animalCardiacElectricalConduction.label.ventricles`,
        defaultMessage: `Ventricles`,
      }),
    },
    thumbnailAssetKey: c.thumbnailAssetKey,
    presentationMode: e,
  });
}
var p;
function m() {
  return (m = e(() => {
    (s(), t(), i(), l(), d(), (p = r()));
  }))();
}
m();
export { f as AnimalCardiacElectricalConductionVisualization };
//# sourceMappingURL=visualization-41f86d227aab.js.map
