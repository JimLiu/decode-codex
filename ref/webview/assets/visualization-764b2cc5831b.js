import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import { n as x, t as S } from "./cone-visualization-8eed3fccca07.js";
import { a as C, i as w, n as T, o as E, t as D } from "./type-92907d86d962.js";
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      _(),
      m(),
      s(),
      y(),
      d(),
      x(),
      E(),
      D(),
      (O = i()),
      (k = (e, t, n) => Math.min(Math.max(e, t), n)),
      (A = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : k((e - t) / (n - t), 0, 1)),
      (j = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(3, r);
        return p(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (M = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (N = T.parameters.radius),
      (P = T.parameters.height),
      (F = { baseMin: C.min, baseMax: C.max, step: C.step }),
      (I = { baseMin: w.min, baseMax: w.max, step: w.step }),
      (L = ({ values: e }) => {
        let t = r(),
          { safeValue: n } = v({ allowed: N, control: F, value: e.radius }),
          { safeValue: i } = v({ allowed: P, control: I, value: e.height }),
          a = (Math.PI * n * n * i) / 3;
        return (0, O.jsx)(u, {
          children: (0, O.jsx)(c, {
            content: `V=\\frac{1}{3}\\pi r^2h=\\frac{1}{3}\\pi(${b(j(t, n, C.step))})^2(${b(j(t, i, w.step))})=${b(M(t, a))}`,
            format: `katex`,
          }),
        });
      }),
      (R = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = g({
            allowed: N,
            control: F,
            onChange: (t) => {
              i(
                { ...e, radius: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.radius,
            valuesVersion: n,
          }),
          { inputSelectorProps: c } = g({
            allowed: P,
            control: I,
            onChange: (t) => {
              i(
                { ...e, height: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.height,
            valuesVersion: n,
          });
        return (0, O.jsx)(l, {
          screenReaderContent: (0, O.jsx)(O.Fragment, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.coneVolume.radiusAndHeightSlidersUpdateTheCone`,
              defaultMessage: `Radius and height sliders update the cone base area and volume.`,
            }),
          }),
          children: (0, O.jsx)(h, {
            inputs: [
              { variable: C.label, ...s, ...f(o) },
              { variable: w.label, ...c, ...f(o) },
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { bounds: i, safeValue: a } = v({
            allowed: N,
            control: F,
            value: e.radius,
          }),
          { bounds: o, safeValue: s } = v({
            allowed: P,
            control: I,
            value: e.height,
          }),
          c = (Math.PI * a * a * s) / 3,
          l = A(a, i.min, i.max),
          u = A(s, o.min, o.max),
          d = j(n, a, C.step),
          f = j(n, s, w.step),
          p = M(n, c),
          m = n.formatMessage(
            { id: `30bz99`, defaultMessage: `r = {radius}` },
            { radius: d },
          ),
          h = n.formatMessage(
            { id: `P75WKz`, defaultMessage: `h = {height}` },
            { height: f },
          ),
          g = n.formatMessage(
            {
              id: `learningBlock.coneVolume.coneVolumeIsVolumeWithRadiusRadius`,
              defaultMessage: `Cone volume is {volume} with radius {radius} and height {height}.`,
            },
            { volume: p, radius: d, height: f },
          );
        return (0, O.jsx)(S, {
          radiusValue: a,
          bodyHeightValue: s,
          radiusRatio: l,
          bodyHeightRatio: u,
          radiusLabel: m,
          dimensionLabel: h,
          dimension: `height`,
          ariaLabel: g,
          presentationMode: t,
        });
      }));
  }))();
}
B();
export {
  L as ConeVolumeCaption,
  R as ConeVolumeControls,
  z as ConeVolumeVisualization,
};
//# sourceMappingURL=visualization-764b2cc5831b.js.map
