import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-b35c39150721.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `biological-calibration-curve-and-unknown-concentration-v1-a3ef621edc66.json`,
        import.meta.url,
      ).href;
  }))();
}
function u({ presentationMode: e }) {
  let t = n(),
    r = {
      signal: t.formatMessage({
        defaultMessage: `Signal`,
        id: `learningBlock.biologicalCalibrationCurveAndUnknownConcentration.signal`,
      }),
      unknown: t.formatMessage({
        defaultMessage: `Unknown`,
        id: `learningBlock.biologicalCalibrationCurveAndUnknownConcentration.unknown`,
      }),
      concentration: t.formatMessage({
        defaultMessage: `Concentration`,
        id: `learningBlock.biologicalCalibrationCurveAndUnknownConcentration.concentration`,
      }),
    };
  return (0, d.jsx)(a, {
    animationUrl: c,
    ariaLabel: t.formatMessage({
      defaultMessage: `Interpolate an unknown biological sample concentration from its measured instrument response and a calibration curve defined by known standards without extrapolating beyond the calibrated range.`,
      id: `learningBlock.biologicalCalibrationCurveAndUnknownConcentration.ariaLabel`,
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
export { u as BiologicalCalibrationCurveAndUnknownConcentrationVisualization };
//# sourceMappingURL=visualization-b15d7d79ead4.js.map
