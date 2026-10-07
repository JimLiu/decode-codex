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
import { a as C, i as w, n as T, o as E, t as D } from "./type-286f80bf78cd.js";
var O;
function k() {
  return (k = e(() => {
    O = (e, t) => Math.sqrt(Math.max(t * t - e * e, 0));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      _(),
      m(),
      s(),
      y(),
      d(),
      k(),
      x(),
      E(),
      D(),
      (A = i()),
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : j((e - t) / (n - t), 0, 1)),
      (N = (e, t, n) => {
        let r = n.toString().split(`.`)[1]?.length ?? 0,
          i = Math.min(3, r);
        return p(e, t, {
          minimumFractionDigits: i,
          maximumFractionDigits: i,
          useGrouping: !1,
        });
      }),
      (P = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (F = T.parameters.radius),
      (I = T.parameters.slantHeight),
      (L = { baseMin: w.min, baseMax: w.max, step: w.step }),
      (R = { baseMin: C.min, baseMax: C.max, step: C.step }),
      (z = ({ values: e }) => {
        let t = r(),
          { safeValue: n } = v({ allowed: F, control: L, value: e.radius }),
          { safeValue: i } = v({
            allowed: I,
            control: R,
            value: e.slantHeight,
          }),
          a = Math.PI * n * (n + i);
        return (0, A.jsx)(u, {
          children: (0, A.jsx)(c, {
            content: `A=\\pi r(r+l)=\\pi(${b(N(t, n, w.step))})(${b(N(t, n, w.step))}+${b(N(t, i, C.step))})=${b(P(t, a))}`,
            format: `katex`,
          }),
        });
      }),
      (B = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = g({
            allowed: F,
            control: L,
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
            allowed: I,
            control: R,
            onChange: (t) => {
              i(
                { ...e, slantHeight: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.slantHeight,
            valuesVersion: n,
          });
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(A.Fragment, {
            children: (0, A.jsx)(t, {
              id: `learningBlock.coneSurfaceArea.radiusAndSlantHeightSlidersUpdateThe`,
              defaultMessage: `Radius and slant height sliders update the cone surface area.`,
            }),
          }),
          children: (0, A.jsx)(h, {
            inputs: [
              { variable: w.label, ...s, ...f(o) },
              { variable: C.label, ...c, ...f(o) },
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { bounds: i, safeValue: a } = v({
            allowed: F,
            control: L,
            value: e.radius,
          }),
          { bounds: o, safeValue: s } = v({
            allowed: I,
            control: R,
            value: e.slantHeight,
          }),
          c = Math.PI * a * a + Math.PI * a * s,
          l = M(a, i.min, i.max),
          u = M(s, o.min, o.max),
          d = O(a, s),
          f = N(n, a, w.step),
          p = N(n, s, C.step),
          m = P(n, c),
          h = n.formatMessage(
            { id: `w6BbEo`, defaultMessage: `r = {radius}` },
            { radius: f },
          ),
          g = n.formatMessage(
            { id: `/Kpo9Y`, defaultMessage: `l = {slant}` },
            { slant: p },
          ),
          _ = n.formatMessage(
            {
              id: `learningBlock.coneSurfaceArea.coneSurfaceAreaIsAreaWithRadius`,
              defaultMessage: `Cone surface area is {area} with radius {radius} and slant height {slant}.`,
            },
            { area: m, radius: f, slant: p },
          );
        return (0, A.jsx)(S, {
          radiusValue: a,
          bodyHeightValue: d,
          radiusRatio: l,
          bodyHeightRatio: u,
          radiusLabel: h,
          dimensionLabel: g,
          dimension: `slantHeight`,
          ariaLabel: _,
          presentationMode: t,
        });
      }));
  }))();
}
H();
export {
  z as ConeSurfaceAreaCaption,
  B as ConeSurfaceAreaControls,
  V as ConeSurfaceAreaVisualization,
};
//# sourceMappingURL=visualization-fd1f8183597f.js.map
