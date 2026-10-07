import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  n as i,
  t as a,
} from "./responsive-lottie-visualization-3249109c874f.js";
import { n as o, t as s } from "./type-fbf512d18a6c.js";
var c;
function l() {
  return (l = e(() => {
    c =
      `` +
      new URL(
        `image-icon-insulin-responsive-muscle-target-v1@3x-bc6f12883835.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var u;
function d() {
  return (d = e(() => {
    u =
      `` +
      new URL(`pancreas-v1@3x-5fa9159aa22e.webp?as=url`, import.meta.url).href;
  }))();
}
var f;
function p() {
  return (p = e(() => {
    (l(),
      d(),
      (f = {
        "image-icon-insulin-responsive-muscle-target-v1@3x.webp": c,
        "pancreas-v1@3x.webp": u,
      }));
  }))();
}
var m;
function h() {
  return (h = e(() => {
    m = `` + new URL(`pancreas-v1@3x-5fa9159aa22e.webp`, import.meta.url).href;
  }))();
}
var g;
function _() {
  return (_ = e(() => {
    g =
      `` +
      new URL(
        `feedback-sensor-and-effector-roles-v1-44f2ff6992ac.json`,
        import.meta.url,
      ).href;
  }))();
}
var v, y;
function b() {
  return (b = e(() => {
    (p(),
      t(),
      h(),
      i(),
      s(),
      _(),
      (v = r()),
      (y = ({ presentationMode: e }) => {
        let t = n(),
          r = m.slice(0, m.lastIndexOf(`/`) + 1),
          i = {
            highGlucose: t.formatMessage({
              id: `learningBlock.feedbackSensorAndEffectorRoles.highGlucose`,
              defaultMessage: `High glucose`,
            }),
            pancreas: t.formatMessage({
              id: `learningBlock.feedbackSensorAndEffectorRoles.pancreas`,
              defaultMessage: `Pancreas`,
            }),
            insulin: t.formatMessage({
              id: `learningBlock.feedbackSensorAndEffectorRoles.insulin`,
              defaultMessage: `Insulin`,
            }),
            muscleTarget: t.formatMessage({
              id: `learningBlock.feedbackSensorAndEffectorRoles.muscleTarget`,
              defaultMessage: `Muscle target`,
            }),
            uptake: t.formatMessage({
              id: `learningBlock.feedbackSensorAndEffectorRoles.uptake`,
              defaultMessage: `Glucose uptake`,
            }),
            towardNormal: t.formatMessage({
              id: `learningBlock.feedbackSensorAndEffectorRoles.towardNormal`,
              defaultMessage: `Toward normal`,
            }),
          };
        return (0, v.jsx)(a, {
          animationUrl: g,
          assetsPath: r,
          imageAssetUrls: f,
          ariaLabel: t.formatMessage({
            id: `learningBlock.feedbackSensorAndEffectorRoles.ariaLabel`,
            defaultMessage: `High blood glucose is detected by the pancreas, insulin signals an insulin-responsive skeletal muscle target, and glucose uptake lowers the same blood-glucose deviation toward normal.`,
          }),
          mode: `static`,
          textReplacements: i,
          thumbnailAssetKey: o.thumbnailAssetKey,
          presentationMode: e,
        });
      }));
  }))();
}
b();
export { y as FeedbackSensorAndEffectorRolesVisualization };
//# sourceMappingURL=visualization-88089aaa6a1d.js.map
