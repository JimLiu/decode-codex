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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { i as p, r as m } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as h,
  i as g,
  n as _,
  o as v,
  r as y,
} from "./model-b7e30c22fb74.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      (b = i()),
      (x = 352),
      (S = 160),
      (C = 192),
      (w = 128),
      (T = 0),
      (E = 28),
      (D = 288),
      (O = 112),
      (k = 32),
      (A = 320),
      (j = 120),
      (M = 16),
      (N = 4),
      (P = 3),
      (F = `color-mix(in srgb, var(--learning-block-color-primary) 85%, var(--text-primary))`),
      (I = `var(--text-primary)`),
      (L = `var(--text-secondary)`),
      (R = `color-mix(in srgb, var(--learning-block-color-primary) 18%, var(--bg-primary))`),
      (z = ({ values: e }) => {
        "use forget";
        let n = g(e);
        return (0, b.jsx)(u, {
          children: (0, b.jsx)(c, {
            children: (0, b.jsx)(t, {
              id: `learningBlock.factorPairsArrays.caption`,
              defaultMessage: `{rows} {rows, plural, one {row} other {rows}} × {columns} {columns, plural, one {column} other {columns}} = {number} {number, plural, one {square} other {squares}}.`,
              values: {
                number: n.wholeNumber,
                rows: n.rows,
                columns: n.columns,
              },
            }),
          }),
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          o = a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
          s = n.formatMessage({
            id: `learningBlock.factorPairsArrays.numberLabel`,
            defaultMessage: `Total`,
          }),
          c = n.formatMessage({
            id: `learningBlock.factorPairsArrays.numberAriaLabel`,
            defaultMessage: `Total number of unit squares`,
          }),
          u = n.formatMessage({
            id: `learningBlock.factorPairsArrays.rowsLabel`,
            defaultMessage: `Rows`,
          });
        return (0, b.jsx)(l, {
          children: (0, b.jsxs)(`div`, {
            className: `grid gap-3 max-sm:gap-2`,
            children: [
              (0, b.jsx)(f, {
                inputs: [
                  {
                    variable: s,
                    variableFormat: `text`,
                    ...y,
                    value: i.wholeNumber,
                    formatValueForInput: (e) => String(Math.round(e)),
                    ariaLabel: c,
                    ariaValueText: n.formatMessage(
                      {
                        id: `learningBlock.factorPairsArrays.numberAriaValue`,
                        defaultMessage: `{number, plural, one {One unit square} other {# unit squares}}`,
                      },
                      { number: i.wholeNumber },
                    ),
                    onChange: (e) =>
                      t(v({ wholeNumber: e, divisor: i.divisor }), o),
                  },
                ],
              }),
              (0, b.jsx)(f, {
                inputs: [
                  {
                    variable: u,
                    variableFormat: `text`,
                    ..._,
                    max: Math.min(
                      _.max,
                      i.factorPairs[i.factorPairs.length - 1].divisor,
                    ),
                    value: i.divisor,
                    ariaLabel: n.formatMessage({
                      id: `learningBlock.factorPairsArrays.rowsAriaLabel`,
                      defaultMessage: `Rows in the array`,
                    }),
                    options: i.factorPairs.map((e) => ({
                      value: e.divisor,
                      label: String(e.divisor),
                      ariaLabel: n.formatMessage(
                        {
                          id: `learningBlock.factorPairsArrays.rowOptionAriaLabel`,
                          defaultMessage: `{divisor, plural, one {# row} other {# rows}} and {quotient, plural, one {# column} other {# columns}}`,
                        },
                        e,
                      ),
                    })),
                    onChange: (e) =>
                      t(v({ wholeNumber: i.wholeNumber, divisor: e }), o),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (V = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = g(e),
          a = i.divisor,
          o = i.quotient,
          s = t === `thumbnail`,
          c = Math.min(s ? k : E, (s ? A : D) / o, (s ? j : O) / a),
          l = o * c,
          u = a * c,
          d = C - l / 2,
          f = T + (w - u) / 2,
          p = f + u + M,
          h = p + M,
          _ = d - M,
          v = _ - M,
          y = l < 16 ? 2 : 4,
          z = u < 16 ? 2 : 4,
          B = s ? `${d - 6} ${f - 6} ${l + 12} ${u + 12}` : `0 0 ${x} ${S}`,
          V = n.formatMessage(
            {
              id: `learningBlock.factorPairsArrays.visualizationAriaLabel`,
              defaultMessage: `{number, plural, one {One unit square} other {# unit squares}} arranged in {rows, plural, one {one row} other {# rows}} and {columns, plural, one {one column} other {# columns}}. The factor pair is {rows} times {columns}. This number has {pairCount, plural, one {one factor pair} other {# factor pairs}}.`,
            },
            {
              number: i.wholeNumber,
              rows: a,
              columns: o,
              pairCount: i.factorPairs.length,
            },
          );
        return (0, b.jsxs)(`div`, {
          className: s
            ? `flex h-full w-full flex-col items-center justify-center p-1`
            : `learning-block-wide-safe-spacing flex h-full w-full flex-col items-center justify-center gap-4 p-6`,
          children: [
            (0, b.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: B,
              role: `img`,
              "aria-label": V,
              className: s
                ? `min-h-0 w-full flex-1`
                : `min-h-0 w-full max-w-[520px] flex-1`,
              children: [
                (0, b.jsxs)(`g`, {
                  shapeRendering: `crispEdges`,
                  children: [
                    (0, b.jsx)(`rect`, {
                      "data-array-fill": !0,
                      x: d,
                      y: f,
                      width: l,
                      height: u,
                      fill: R,
                    }),
                    Array.from({ length: o - 1 }, (e, t) => {
                      let n = d + (t + 1) * c;
                      return (0, b.jsx)(
                        m,
                        {
                          "data-grid-line": `column`,
                          from: { x: n, y: f },
                          to: { x: n, y: f + u },
                          variant: `solidAccent`,
                          color: F,
                          strokeWidth: 1,
                          opacity: 0.48,
                        },
                        `column-${t}`,
                      );
                    }),
                    Array.from({ length: a - 1 }, (e, t) => {
                      let n = f + (t + 1) * c;
                      return (0, b.jsx)(
                        m,
                        {
                          "data-grid-line": `row`,
                          from: { x: d, y: n },
                          to: { x: d + l, y: n },
                          variant: `solidAccent`,
                          color: F,
                          strokeWidth: 1,
                          opacity: 0.48,
                        },
                        `row-${t}`,
                      );
                    }),
                    (0, b.jsx)(m, {
                      "data-array-border": `top`,
                      from: { x: d, y: f },
                      to: { x: d + l, y: f },
                      variant: `solidAccent`,
                      color: F,
                      strokeWidth: 2,
                    }),
                    (0, b.jsx)(m, {
                      "data-array-border": `right`,
                      from: { x: d + l, y: f },
                      to: { x: d + l, y: f + u },
                      variant: `solidAccent`,
                      color: F,
                      strokeWidth: 2,
                    }),
                    (0, b.jsx)(m, {
                      "data-array-border": `bottom`,
                      from: { x: d + l, y: f + u },
                      to: { x: d, y: f + u },
                      variant: `solidAccent`,
                      color: F,
                      strokeWidth: 2,
                    }),
                    (0, b.jsx)(m, {
                      "data-array-border": `left`,
                      from: { x: d, y: f + u },
                      to: { x: d, y: f },
                      variant: `solidAccent`,
                      color: F,
                      strokeWidth: 2,
                    }),
                  ],
                }),
                (0, b.jsx)(m, {
                  "data-extension-line": `columns-start`,
                  from: { x: d, y: f + u + N },
                  to: { x: d, y: p + P },
                  variant: `solidAccent`,
                  color: F,
                  strokeWidth: 1,
                  opacity: 0.52,
                }),
                (0, b.jsx)(m, {
                  "data-extension-line": `columns-end`,
                  from: { x: d + l, y: f + u + N },
                  to: { x: d + l, y: p + P },
                  variant: `solidAccent`,
                  color: F,
                  strokeWidth: 1,
                  opacity: 0.52,
                }),
                (0, b.jsx)(m, {
                  "data-extension-line": `rows-start`,
                  from: { x: d - N, y: f },
                  to: { x: _ - P, y: f },
                  variant: `solidAccent`,
                  color: F,
                  strokeWidth: 1,
                  opacity: 0.52,
                }),
                (0, b.jsx)(m, {
                  "data-extension-line": `rows-end`,
                  from: { x: d - N, y: f + u },
                  to: { x: _ - P, y: f + u },
                  variant: `solidAccent`,
                  color: F,
                  strokeWidth: 1,
                  opacity: 0.52,
                }),
                (0, b.jsx)(m, {
                  "data-dimension-line": `columns-start`,
                  from: { x: C, y: p },
                  to: { x: d, y: p },
                  variant: `roundedArrowAccent`,
                  color: F,
                  strokeWidth: 1.4,
                  arrowHeadLength: y,
                  arrowHeadHalfWidth: y,
                }),
                (0, b.jsx)(m, {
                  "data-dimension-line": `columns-end`,
                  from: { x: C, y: p },
                  to: { x: d + l, y: p },
                  variant: `roundedArrowAccent`,
                  color: F,
                  strokeWidth: 1.4,
                  arrowHeadLength: y,
                  arrowHeadHalfWidth: y,
                }),
                (0, b.jsx)(m, {
                  "data-dimension-line": `rows-start`,
                  from: { x: _, y: f + u / 2 },
                  to: { x: _, y: f },
                  variant: `roundedArrowAccent`,
                  color: F,
                  strokeWidth: 1.4,
                  arrowHeadLength: z,
                  arrowHeadHalfWidth: z,
                }),
                (0, b.jsx)(m, {
                  "data-dimension-line": `rows-end`,
                  from: { x: _, y: f + u / 2 },
                  to: { x: _, y: f + u },
                  variant: `roundedArrowAccent`,
                  color: F,
                  strokeWidth: 1.4,
                  arrowHeadLength: z,
                  arrowHeadHalfWidth: z,
                }),
                (0, b.jsx)(`text`, {
                  x: C,
                  y: h,
                  textAnchor: `middle`,
                  fill: I,
                  className: `text-xs font-semibold`,
                  children: o,
                }),
                (0, b.jsx)(`text`, {
                  x: v,
                  y: f + u / 2,
                  textAnchor: `middle`,
                  dominantBaseline: `middle`,
                  fill: I,
                  className: `text-xs font-semibold`,
                  transform: `rotate(-90 ${v} ${f + u / 2})`,
                  children: a,
                }),
              ],
            }),
            s
              ? null
              : (0, b.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `w-full max-w-[520px] min-w-0 shrink-0 text-center`,
                  children: [
                    (0, b.jsx)(`div`, {
                      "data-factor-pairs-heading": !0,
                      className: `text-token-text-secondary mx-auto max-w-full px-4 text-xs font-semibold [text-wrap:balance] break-words hyphens-auto`,
                      children: n.formatMessage({
                        id: `learningBlock.factorPairsArrays.factorPairsLabel`,
                        defaultMessage: `Factor pairs`,
                      }),
                    }),
                    (0, b.jsx)(`div`, {
                      "data-factor-pairs-list": !0,
                      className: `mt-2 flex max-w-full flex-wrap justify-center gap-x-4 gap-y-1 px-2`,
                      dir: `ltr`,
                      children: i.factorPairs.map((e) => {
                        let t = e.divisor === i.divisor;
                        return (0, b.jsxs)(
                          `span`,
                          {
                            className: t ? `text-xs font-semibold` : `text-xs`,
                            style: { color: t ? F : L },
                            children: [e.divisor, ` × `, e.quotient],
                          },
                          e.divisor,
                        );
                      }),
                    }),
                  ],
                }),
          ],
        });
      }));
  }))();
}
H();
export {
  z as FactorPairsArraysCaption,
  B as FactorPairsArraysControls,
  V as FactorPairsArraysVisualization,
};
//# sourceMappingURL=visualization-280819457a49.js.map
