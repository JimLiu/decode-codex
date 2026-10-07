import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-7187246792b9.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `biological-serial-dilution-and-concentration-v1-ca83d2e9a2a6.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n(),
    r = {
      transfer: t.formatMessage({
        defaultMessage: `Equal transfer`,
        id: `learningBlock.biologicalSerialDilutionAndConcentration.transfer`,
      }),
      dilution: t.formatMessage({
        defaultMessage: `Tenfold dilution`,
        id: `learningBlock.biologicalSerialDilutionAndConcentration.dilution`,
      }),
      stock: t.formatMessage({
        defaultMessage: `1×`,
        id: `learningBlock.biologicalSerialDilutionAndConcentration.stock`,
      }),
      first: t.formatMessage({
        defaultMessage: `1/10`,
        id: `learningBlock.biologicalSerialDilutionAndConcentration.first`,
      }),
      second: t.formatMessage({
        defaultMessage: `1/100`,
        id: `learningBlock.biologicalSerialDilutionAndConcentration.second`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      defaultMessage: `Trace equal-volume aliquots through successive tenfold serial-dilution steps and recognize that each repeated dilution divides concentration by ten relative to the previous tube.`,
      id: `learningBlock.biologicalSerialDilutionAndConcentration.ariaLabel`,
    }),
    mode: `animated`,
    textReplacements: r,
    thumbnailAssetKey: o.thumbnailAssetKey,
    presentationMode: e,
  });
}
var d;
function f() {
  return (f = e(() => {
    (t(), i(), s(), l(), (d = r()));
  }))();
}
f();
export { u as BiologicalSerialDilutionAndConcentrationVisualization };
//# sourceMappingURL=visualization-4d79d7c9ab11.js.map
