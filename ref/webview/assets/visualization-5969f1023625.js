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
import { a as x, i as S, n as C, r as w } from "./template-f75272b4eabf.js";
var T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (o(),
      n(),
      m(),
      _(),
      s(),
      y(),
      d(),
      S(),
      w(),
      (T = i()),
      (E = 110),
      (D = 36),
      (O = 220),
      (k = (e, t, n) => Math.min(Math.max(e, t), n)),
      (A = (e, t, n) =>
        !Number.isFinite(e) || t === n ? 0 : k((e - t) / (n - t), 0, 1)),
      (j = (e, t) =>
        p(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (M = x.parameters.radius),
      (N = { baseMin: C.min, baseMax: C.max, step: C.step }),
      (P = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s } = g({
            allowed: M,
            control: N,
            onChange: (t) => {
              i(
                { ...e, radius: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.radius,
            valuesVersion: n,
          });
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(T.Fragment, {
            children: (0, T.jsx)(t, {
              id: `learningBlock.circleArea.circleRadiusSliderUpdatesTheComputedArea`,
              defaultMessage: `Circle radius slider updates the computed area.`,
            }),
          }),
          children: (0, T.jsx)(h, {
            inputs: [{ variable: C.label, ...s, ...f(o) }],
          }),
        });
      }),
      (F = ({ values: e }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = v({ allowed: M, control: N, value: e.radius });
        return (0, T.jsxs)(u, {
          children: [
            (0, T.jsx)(c, {
              content: `A=\\pi r^2=\\pi(${b(j(n, i))})^2=${b(j(n, Math.PI * i * i))}`,
              format: `katex`,
            }),
            (0, T.jsx)(c, {
              children: (0, T.jsx)(t, {
                id: `learningBlock.circleArea.radiusMeaning`,
                defaultMessage: `r = {radius} is center to edge. Double r gives 4× area.`,
                values: { radius: j(n, i) },
              }),
            }),
          ],
        });
      }),
      (I = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = t === `thumbnail`,
          i = r(),
          { bounds: a, safeValue: o } = v({
            allowed: M,
            control: N,
            value: e.radius,
          }),
          s = j(i, o),
          c = A(o, a.min, a.max),
          l = D + c * 56,
          u = Math.min(l * (n ? 1.22 : 1), 100),
          d = i.formatMessage(
            { id: `ahIE1t`, defaultMessage: `r = {radius}` },
            { radius: s },
          ),
          f = j(i, Math.PI * o * o),
          p = i.formatMessage(
            {
              id: `learningBlock.circleArea.currentRadiusAndArea`,
              defaultMessage: `Circle with radius {radius} and area {area}.`,
            },
            { radius: s, area: f },
          );
        return (0, T.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${O} ${O}`,
          role: `img`,
          "aria-label": p,
          className: n
            ? `h-full max-h-none w-full max-w-none`
            : `mx-auto block max-h-[240px] max-w-[240px]`,
          children: [
            (0, T.jsx)(`circle`, {
              cx: E,
              cy: E,
              r: u,
              fill: `var(--learning-block-accent)`,
              fillOpacity: 0.08,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1.25,
            }),
            (0, T.jsx)(`line`, {
              x1: E,
              y1: E,
              x2: E + u,
              y2: E,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: 1,
              strokeDasharray: `1 2`,
              opacity: 0.7,
            }),
            (0, T.jsx)(`text`, {
              x: E,
              y: 102,
              textAnchor: `start`,
              fill: `var(--learning-block-accent)`,
              className: `text-[11px]`,
              children: d,
            }),
          ],
        });
      }));
  }))();
}
L();
export {
  F as CircleAreaCaption,
  P as CircleAreaControls,
  I as CircleAreaVisualization,
};
//# sourceMappingURL=visualization-5969f1023625.js.map
