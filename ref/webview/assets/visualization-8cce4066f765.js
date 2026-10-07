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
import { a as x, i as S } from "./geometry-shapes-e8be07501c19.js";
import { a as C, i as w, r as T, t as E } from "./template-c6ddf2ee2bfb.js";
var D, O;
function k() {
  return (k = e(() => {
    (x(),
      (D = i()),
      (O = ({
        radiusRatio: e,
        radiusLabel: t,
        ariaLabel: n,
        presentationMode: r,
      }) => {
        "use forget";
        let i = r === `thumbnail`,
          a = i ? 62 : 52,
          o = a + e * ((i ? 112 : 104) - a),
          s = o * 2,
          c = 120 - o,
          l = 120 - o,
          u = 120 + o * 0.1;
        return (0, D.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, D.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 240 240`,
            role: `img`,
            "aria-label": n,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[240px] max-w-[240px]`,
            children: [
              (0, D.jsx)(S, { x: c, y: l, width: s, height: s }),
              (0, D.jsx)(`line`, {
                x1: 120,
                y1: u,
                x2: 120 + o,
                y2: u,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.3,
                strokeDasharray: `4 4`,
                opacity: 0.75,
              }),
              (0, D.jsx)(`text`, {
                x: 120 + o * 0.5,
                y: u - 8,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                className: `text-[11px]`,
                children: t,
              }),
            ],
          }),
        });
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      n(),
      m(),
      _(),
      s(),
      y(),
      d(),
      k(),
      w(),
      T(),
      (A = i()),
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : j((e - t) / (n - t), 0, 1)),
      (N = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (P = C.parameters.radius),
      (F = { baseMin: E.min, baseMax: E.max, step: E.step }),
      (I = (e, t) => p(e, t, { maximumFractionDigits: 2, useGrouping: !1 })),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = v({ allowed: P, control: F, value: e.radius }),
          i = 4 * Math.PI * n ** 2;
        return (0, A.jsx)(u, {
          children: (0, A.jsx)(c, {
            content: `S=4\\pi(${b(I(t, n))})^2\\approx ${b(N(t, i))}`,
            format: `katex`,
          }),
        });
      }),
      (R = ({ values: e, setValues: n, valuesVersion: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = g({
            allowed: P,
            control: F,
            onChange: (t) => {
              n(
                { ...e, radius: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.radius,
            valuesVersion: i,
          });
        return (0, A.jsx)(l, {
          screenReaderContent: (0, A.jsx)(A.Fragment, {
            children: (0, A.jsx)(t, {
              id: `learningBlock.surfaceAreaSphere.radiusSliderUpdatesTheSphereSurfaceArea`,
              defaultMessage: `Radius slider updates the sphere surface area.`,
            }),
          }),
          children: (0, A.jsx)(h, {
            inputs: [{ variable: E.label, ...s, ...f(o) }],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { bounds: i, safeValue: a } = v({
            allowed: P,
            control: F,
            value: e.radius,
          }),
          o = 4 * Math.PI * a * a,
          s = M(a, i.min, i.max),
          c = I(n, a),
          l = N(n, o),
          u = n.formatMessage(
            { id: `um9jUC`, defaultMessage: `r = {radius}` },
            { radius: c },
          ),
          d = n.formatMessage(
            {
              id: `learningBlock.surfaceAreaSphere.sphereSurfaceAreaSEqualsSurfaceareaFor`,
              defaultMessage: `Sphere surface area S equals {surfaceArea} for radius {radius}.`,
            },
            { surfaceArea: l, radius: c },
          );
        return (0, A.jsx)(O, {
          radiusRatio: s,
          radiusLabel: u,
          ariaLabel: d,
          presentationMode: t,
        });
      }));
  }))();
}
B();
export {
  L as SurfaceAreaSphereCaption,
  R as SurfaceAreaSphereControls,
  z as SurfaceAreaSphereVisualization,
};
//# sourceMappingURL=visualization-8cce4066f765.js.map
