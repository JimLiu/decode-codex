import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, r as h, t as g } from "./shape-fill-130b7dcd03c8.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (s(),
      (_ = i()),
      n(),
      f(),
      c(),
      h(),
      (v = a()),
      (y = { min: 2, max: 16, step: 0.5, defaultValue: 9 }),
      (b = { min: 1, max: 12, step: 0.5, defaultValue: 4 }),
      (x = 0.5),
      (S = `var(--border-heavy)`),
      (C = `var(--bg-elevated-primary)`),
      (w = `var(--text-primary)`),
      (T = `var(--text-secondary)`),
      (E = 360),
      (D = 220),
      (O = 96),
      (k = 52),
      (A = (e, t, n) => Math.min(Math.max(e, t), n)),
      (j = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (M = (e, t) => {
        let n = e?.trim();
        return n && /^[a-z]$/i.test(n) ? n : t;
      }),
      (N = (e) => Math.min(b.max, e - x)),
      (P = (e) => {
        let t = A(e.a ?? y.defaultValue, y.min, y.max),
          n = N(t);
        return {
          a: t,
          b: A(e.b ?? b.defaultValue, b.min, n),
          aSymbol: M(e.aSymbol, `a`),
          bSymbol: M(e.bSymbol, `b`),
        };
      }),
      (F = ({ values: e }) => {
        let t = P(e);
        return (0, v.jsx)(d, {
          children: (0, v.jsx)(l, {
            content: `${j(t.a)}^2-${j(t.b)}^2=(${j(t.a)}-${j(t.b)})(${j(t.a)}+${j(t.b)})=${j(t.a * t.a - t.b * t.b)}`,
            format: `katex`,
          }),
        });
      }),
      (I = ({ values: e, setValues: n }) => {
        "use forget";
        let r = P(e),
          i = Math.max(y.min, r.b + x),
          a = N(r.a);
        return (0, v.jsx)(u, {
          screenReaderContent: (0, v.jsx)(v.Fragment, {
            children: (0, v.jsx)(t, {
              id: `learningBlock.differenceOfSquares.theAAndBSlidersUpdateA`,
              defaultMessage: `The a and b sliders update a difference of squares area model showing a squared minus b squared as open parenthesis a minus b close parenthesis open parenthesis a plus b close parenthesis.`,
            }),
          }),
          children: (0, v.jsx)(p, {
            inputs: [
              {
                variable: r.aSymbol,
                min: i,
                max: y.max,
                step: y.step,
                value: r.a,
                onChange: (t) => {
                  let r = A(t, i, y.max);
                  n(
                    { ...e, a: r },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: r.bSymbol,
                min: b.min,
                max: a,
                step: b.step,
                value: r.b,
                onChange: (t) => {
                  n(
                    { ...e, b: A(t, b.min, a) },
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = {
            id: `${(0, _.useId)().replace(/:/g, ``)}-difference-of-squares-hole-fill`,
            pattern: `lines`,
          },
          i = P(e),
          a = O / i.a,
          o = O,
          s = i.b * a,
          c = (i.a - i.b) * a,
          l = (i.a + i.b) * a,
          u = 148 + l,
          d = (E - u) / 2,
          f = d + o + k,
          p = (D - c) / 2,
          h = i.a * i.a - i.b * i.b,
          y = t.formatMessage(
            {
              id: `learningBlock.differenceOfSquares.differenceOfSquaresAreaVisualizationWhereAsymbol`,
              defaultMessage: `Difference of squares area visualization where {aSymbol} equals {aValue} and {bSymbol} equals {bValue}. The area {aSymbol} squared minus {bSymbol} squared equals {difference}, matching open parenthesis {aSymbol} minus {bSymbol} close parenthesis open parenthesis {aSymbol} plus {bSymbol} close parenthesis.`,
            },
            {
              aSymbol: i.aSymbol,
              aValue: j(i.a),
              bSymbol: i.bSymbol,
              bValue: j(i.b),
              difference: j(h),
            },
          );
        return (0, v.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-4`,
          children: (0, v.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${E} ${D}`,
            role: `img`,
            "aria-label": y,
            className: `h-full w-full max-w-[420px]`,
            children: [
              (0, v.jsx)(`defs`, { children: (0, v.jsx)(g, { ...n }) }),
              (0, v.jsx)(`rect`, {
                x: d,
                y: 62,
                width: o,
                height: o,
                fill: C,
                stroke: S,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`rect`, {
                x: d,
                y: 62,
                width: c,
                height: o,
                fill: `var(--learning-block-accent)`,
                opacity: 0.68,
              }),
              (0, v.jsx)(`rect`, {
                x: d + c,
                y: 62 + s,
                width: s,
                height: c,
                fill: `var(--learning-block-accent)`,
                opacity: 0.9,
              }),
              (0, v.jsx)(`rect`, {
                x: d + c,
                y: 62,
                width: s,
                height: s,
                fill: m(n),
                stroke: `var(--learning-block-accent)`,
                strokeWidth: 1,
              }),
              (0, v.jsx)(`line`, {
                x1: d - 10,
                y1: 62,
                x2: d - 10,
                y2: 158,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: d - 14,
                y1: 62,
                x2: d - 6,
                y2: 62,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: d - 14,
                y1: 158,
                x2: d - 6,
                y2: 158,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`text`, {
                x: d - 16,
                y: 114,
                textAnchor: `end`,
                fill: w,
                className: `text-[11px]`,
                fontWeight: 500,
                children: i.aSymbol,
              }),
              (0, v.jsx)(`line`, {
                x1: d + c,
                y1: 52,
                x2: d + o,
                y2: 52,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: d + c,
                y1: 48,
                x2: d + c,
                y2: 56,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: d + o,
                y1: 48,
                x2: d + o,
                y2: 56,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`text`, {
                x: d + c + s / 2,
                y: 46,
                textAnchor: `middle`,
                fill: w,
                className: `text-[11px]`,
                fontWeight: 500,
                children: i.bSymbol,
              }),
              (0, v.jsx)(`rect`, {
                x: f,
                y: p,
                width: l,
                height: c,
                fill: C,
                stroke: S,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`rect`, {
                x: f,
                y: p,
                width: o,
                height: c,
                fill: `var(--learning-block-accent)`,
                opacity: 0.68,
              }),
              (0, v.jsx)(`rect`, {
                x: f + o,
                y: p,
                width: s,
                height: c,
                fill: `var(--learning-block-accent)`,
                opacity: 0.9,
              }),
              (0, v.jsx)(`line`, {
                x1: f,
                y1: p - 10,
                x2: f + l,
                y2: p - 10,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: f,
                y1: p - 14,
                x2: f,
                y2: p - 6,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: f + l,
                y1: p - 14,
                x2: f + l,
                y2: p - 6,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`text`, {
                x: f + l / 2,
                y: p - 16,
                textAnchor: `middle`,
                fill: w,
                className: `text-[11px]`,
                fontWeight: 500,
                children: `${i.aSymbol} + ${i.bSymbol}`,
              }),
              (0, v.jsx)(`line`, {
                x1: f - 10,
                y1: p,
                x2: f - 10,
                y2: p + c,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: f - 14,
                y1: p,
                x2: f - 6,
                y2: p,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`line`, {
                x1: f - 14,
                y1: p + c,
                x2: f - 6,
                y2: p + c,
                stroke: T,
                strokeWidth: 1.2,
              }),
              (0, v.jsx)(`text`, {
                x: f - 16,
                y: p + c / 2 + 4,
                textAnchor: `end`,
                fill: w,
                className: `text-[11px]`,
                fontWeight: 500,
                children: `${i.aSymbol} - ${i.bSymbol}`,
              }),
            ],
          }),
        });
      }));
  }))();
}
R();
export {
  F as DifferenceOfSquaresCaption,
  I as DifferenceOfSquaresControls,
  L as DifferenceOfSquaresVisualization,
};
//# sourceMappingURL=visualization-67961839c7b9.js.map
