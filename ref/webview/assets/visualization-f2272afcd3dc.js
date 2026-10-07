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
import {
  a as f,
  i as p,
  n as m,
  r as h,
} from "./format-number-input-b026fe0339b2.js";
import { o as g, r as ee } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { i as y, r as b } from "./learning-block-stroke-9948196f3e51.js";
import { a as x, n as te } from "./adaptive-slider-field-38d0711e14bf.js";
import { n as S, r as C, t as ne } from "./button-a9047f567576.js";
import {
  a as w,
  c as re,
  d as T,
  f as ie,
  i as E,
  l as ae,
  m as oe,
  n as D,
  o as O,
  p as k,
  r as A,
  s as se,
  t as ce,
} from "./model-2ea1a60fd78b.js";
var j,
  M,
  le,
  N,
  ue,
  P,
  F,
  I,
  L,
  de,
  R,
  fe,
  pe,
  z,
  B,
  V,
  me,
  he,
  ge,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  _e,
  Z,
  Q,
  ve,
  ye;
function be() {
  return (be = e(() => {
    (s(),
      (j = i()),
      n(),
      te(),
      c(),
      C(),
      _(),
      g(),
      p(),
      y(),
      ie(),
      (M = a()),
      (le = 352),
      (N = 328),
      (ue = 208),
      (P = 192),
      (F = 32),
      (I = 320),
      (L = [80, 176, 272]),
      (de = [-20, -12, -4, 4, 12, 20]),
      (R = 25),
      (fe = 216),
      (pe = 232),
      (z = 248),
      (B = 264),
      (V = 288),
      (me = 280),
      (he = 296),
      (ge = 312),
      (H = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-third)`,
      ]),
      (U = `var(--text-primary)`),
      (W = `var(--text-secondary)`),
      (G = `color-mix(in srgb, var(--text-primary) 14%, transparent)`),
      (K = A),
      (q = E),
      (J = { baseMin: A.min, baseMax: A.max, step: A.step }),
      (Y = { baseMin: 0.35, baseMax: E.max, step: E.step }),
      (X = (e) => P - ((e - O) / (w - O)) * 160),
      (_e = (e) => O + ((P - e) / 160) * (w - O)),
      (Z = ({ values: e }) => {
        "use forget";
        let n = ae(k(e));
        return (0, M.jsx)(d, {
          children: (0, M.jsx)(l, {
            children:
              n.fStatistic === null
                ? (0, M.jsx)(t, {
                    id: `learningBlock.anovaDecomposition.undefinedTestDescription`,
                    defaultMessage: `the F test is undefined because the observations have no variation`,
                  })
                : n.significant
                  ? (0, M.jsx)(t, {
                      id: `learningBlock.anovaDecomposition.rejectNullLabel`,
                      defaultMessage: `Evidence of difference`,
                    })
                  : (0, M.jsx)(t, {
                      id: `learningBlock.anovaDecomposition.doNotRejectNullLabel`,
                      defaultMessage: `No clear difference`,
                    }),
          }),
        });
      }),
      (Q = ({ children: e, className: t, maxWidth: n, ...r }) => {
        let i = (0, j.useRef)(null),
          [a, o] = (0, j.useState)(!1);
        return (
          (0, j.useLayoutEffect)(() => {
            let e = i.current;
            if (!e) return;
            let t = () => {
              let t = e.getAttribute(`textLength`),
                r = e.getAttribute(`lengthAdjust`);
              (e.removeAttribute(`textLength`),
                e.removeAttribute(`lengthAdjust`));
              let i = e.getComputedTextLength();
              (t !== null && e.setAttribute(`textLength`, t),
                r !== null && e.setAttribute(`lengthAdjust`, r),
                !(!Number.isFinite(i) || i <= 0) && o(i > n));
            };
            (t(), document.fonts?.ready.then(t));
          }, [e, t, n]),
          (0, M.jsx)(`text`, {
            ref: i,
            ...r,
            className: t,
            textLength: a ? n : void 0,
            lengthAdjust: a ? `spacingAndGlyphs` : void 0,
            children: e,
          })
        );
      }),
      (ve = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          s = k(e),
          c = x({
            allowed: K,
            control: J,
            onChange: (e) =>
              i(se(s, e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: s.separation,
            valuesVersion: n,
          }),
          l = x({
            allowed: q,
            control: Y,
            onChange: (e) =>
              i(re(s, e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: s.spread,
            valuesVersion: n,
          }),
          d = a.formatMessage({
            id: `learningBlock.anovaDecomposition.groupSeparationLabel`,
            defaultMessage: `Mean spacing`,
          }),
          p = a.formatMessage({
            id: `learningBlock.anovaDecomposition.withinGroupSpreadLabel`,
            defaultMessage: `Within spread`,
          }),
          g = a.formatMessage({
            id: `learningBlock.anovaDecomposition.generateDataLabel`,
            defaultMessage: `Generate data`,
          }),
          _ = ee([
            {
              value: 0,
              label: a.formatMessage({
                id: `learningBlock.anovaDecomposition.plotViewLabel`,
                defaultMessage: `Plot`,
              }),
            },
            {
              value: 1,
              label: a.formatMessage({
                id: `learningBlock.anovaDecomposition.tableViewLabel`,
                defaultMessage: `Table`,
              }),
            },
          ]),
          y = h(a);
        return (0, M.jsxs)(u, {
          screenReaderContent: (0, M.jsx)(t, {
            id: `learningBlock.anovaDecomposition.controlsDescription`,
            defaultMessage: `Adjust group mean spacing or within-group spread. The dot plot and ANOVA result update together.`,
          }),
          children: [
            (0, M.jsx)(v, {
              inputs: [
                {
                  ariaLabel: a.formatMessage({
                    id: `learningBlock.anovaDecomposition.viewControlLabel`,
                    defaultMessage: `Data view`,
                  }),
                  min: 0,
                  max: 1,
                  step: 1,
                  value: +(s.viewMode === `table`),
                  options: _,
                  optionLabelFormat: `text`,
                  onChange: (e) =>
                    i(
                      {
                        ...s,
                        viewMode: Math.round(e) === 1 ? `table` : `plot`,
                      },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                { variable: d, ...c.inputSelectorProps, ...y },
                {
                  variable: p,
                  ...l.inputSelectorProps,
                  ...y,
                  formatValueForInput: (e, t) => `${m(a, e, t)}×`,
                  parseInputValue: (e) => f(a, e.replace(`×`, ``)),
                },
              ],
            }),
            (0, M.jsx)(S, {
              children: (0, M.jsx)(ne, {
                onClick: () =>
                  i((e) => T(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: g,
              }),
            }),
          ],
        });
      }),
      (ye = ({ values: e, setValues: t, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          a = (0, j.useRef)(null),
          s = (0, j.useRef)(null),
          [c, l] = (0, j.useState)(null),
          u = k(e),
          d = ae(u),
          f = n === `thumbnail`,
          p = () =>
            i.formatMessage({
              id: `learningBlock.anovaDecomposition.undefined`,
              defaultMessage: `undefined`,
            }),
          m = (e, t = 2) =>
            e === null
              ? p()
              : e === 1 / 0
                ? `∞`
                : i.formatNumber(e, {
                    maximumFractionDigits: t,
                    minimumFractionDigits: 0,
                  }),
          h = (e) =>
            e === null
              ? p()
              : e < 0.001
                ? `< ${i.formatNumber(0.001, { maximumFractionDigits: 3, minimumFractionDigits: 3 })}`
                : `= ${i.formatNumber(e, { maximumFractionDigits: 3, minimumFractionDigits: 3 })}`,
          g = i.formatNumber(ce, {
            maximumFractionDigits: 2,
            minimumFractionDigits: 2,
          }),
          ee = i.formatMessage({
            id: `learningBlock.anovaDecomposition.dragDotsLabel`,
            defaultMessage: `Drag dots`,
          }),
          _ = i.formatMessage(
            {
              id: `learningBlock.anovaDecomposition.grandMeanLabel`,
              defaultMessage: `Grand mean {value}`,
            },
            { value: m(d.grandMean, 1) },
          ),
          v = i.formatMessage({
            id: `learningBlock.anovaDecomposition.withinVariationLabel`,
            defaultMessage: `Within variation`,
          }),
          y = i.formatMessage({
            id: `learningBlock.anovaDecomposition.betweenVariationLabel`,
            defaultMessage: `Between variation`,
          }),
          x = (e) =>
            i.formatMessage(
              {
                id: `learningBlock.anovaDecomposition.meanSquareLabel`,
                defaultMessage: `Mean square {value}`,
              },
              { value: m(e, 1) },
            ),
          te = i.formatMessage(
            {
              id: `learningBlock.anovaDecomposition.overallTestLabel`,
              defaultMessage: `ANOVA · α = {alpha}`,
            },
            { alpha: g },
          ),
          S = i.formatMessage({
            id: `learningBlock.anovaDecomposition.rejectNullLabel`,
            defaultMessage: `Evidence of difference`,
          }),
          C = i.formatMessage({
            id: `learningBlock.anovaDecomposition.doNotRejectNullLabel`,
            defaultMessage: `No clear difference`,
          }),
          ne = i.formatMessage({
            id: `learningBlock.anovaDecomposition.rejectNullDescription`,
            defaultMessage: `reject the null hypothesis that all group means are equal`,
          }),
          re = i.formatMessage({
            id: `learningBlock.anovaDecomposition.doNotRejectNullDescription`,
            defaultMessage: `do not reject the null hypothesis that all group means are equal`,
          }),
          T =
            d.significant === null
              ? i.formatMessage({
                  id: `learningBlock.anovaDecomposition.undefinedTestLabel`,
                  defaultMessage: `Test undefined`,
                })
              : ``,
          ie =
            d.significant === null
              ? i.formatMessage({
                  id: `learningBlock.anovaDecomposition.undefinedTestDescription`,
                  defaultMessage: `the F test is undefined because the observations have no variation`,
                })
              : ``,
          E = (e, n) => {
            let r = a.current;
            if (!r) return;
            let i = r.getBoundingClientRect();
            if (!i.height) return;
            let s = ((e.clientY - i.top) / i.height) * N;
            t(
              oe(u, n.groupIndex, n.pointIndex, _e(s)),
              o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            );
          },
          A = (e, t) => (n) => {
            let r = { groupIndex: e, pointIndex: t, pointerId: n.pointerId };
            ((s.current = r),
              l(`${e}-${t}`),
              a.current?.setPointerCapture(n.pointerId),
              n.preventDefault());
          },
          se = (e) => {
            let t = s.current;
            t && t.pointerId === e.pointerId && (E(e, t), e.preventDefault());
          },
          P = (e) => {
            s.current?.pointerId === e.pointerId &&
              ((s.current = null),
              l(null),
              a.current?.releasePointerCapture?.(e.pointerId));
          },
          K = (e, n) => (r) => {
            if (
              r.key !== `ArrowUp` &&
              r.key !== `ArrowDown` &&
              r.key !== `Home` &&
              r.key !== `End`
            )
              return;
            let i = d.groups[e][n],
              a = r.shiftKey ? 5 : 1,
              s =
                r.key === `Home`
                  ? O
                  : r.key === `End`
                    ? w
                    : i + (r.key === `ArrowUp` ? a : -a);
            (t(oe(u, e, n, s), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT),
              r.preventDefault());
          },
          q = i.formatMessage(
            {
              id: `learningBlock.anovaDecomposition.visualizationDescription`,
              defaultMessage: `One-way ANOVA dot plot. Group means are {meanA}, {meanB}, and {meanC}. The grand mean is {grandMean}. F with {dfBetween} and {dfWithin} degrees of freedom is {fStatistic}, p {pValue}. At alpha {alpha}, {conclusion}.`,
            },
            {
              meanA: m(d.groupMeans[0], 1),
              meanB: m(d.groupMeans[1], 1),
              meanC: m(d.groupMeans[2], 1),
              grandMean: m(d.grandMean, 1),
              dfBetween: d.dfBetween,
              dfWithin: d.dfWithin,
              fStatistic: m(d.fStatistic),
              pValue: h(d.pValue),
              alpha: g,
              conclusion: d.significant === null ? ie : d.significant ? ne : re,
            },
          ),
          J = i.formatMessage({
            id: `learningBlock.anovaDecomposition.tableTitle`,
            defaultMessage: `ANOVA data table`,
          }),
          Y = i.formatMessage({
            id: `learningBlock.anovaDecomposition.tableGroupHeader`,
            defaultMessage: `Group`,
          }),
          Z = i.formatMessage({
            id: `learningBlock.anovaDecomposition.tableObservationsHeader`,
            defaultMessage: `Observations`,
          }),
          ve = i.formatMessage({
            id: `learningBlock.anovaDecomposition.tableMeanHeader`,
            defaultMessage: `Mean`,
          }),
          ye = i.formatMessage({
            id: `learningBlock.anovaDecomposition.interactionGuidance`,
            defaultMessage: `Drag a dot to test one observation · Generate data makes another simulated dataset`,
          }),
          be = d.significant === null ? T : d.significant ? S : C,
          $ = (e) => 88 - (e / 100) * 76;
        return f
          ? (0, M.jsx)(`div`, {
              className: `flex h-full min-h-0 w-full items-center justify-center p-1`,
              children: (0, M.jsxs)(`svg`, {
                viewBox: `0 0 100 100`,
                className: `h-full w-full`,
                role: `img`,
                "aria-label": q,
                children: [
                  (0, M.jsx)(b, {
                    from: { x: 8, y: $(d.grandMean) },
                    to: { x: 92, y: $(d.grandMean) },
                    variant: `guideDashed`,
                    color: U,
                    strokeWidth: 1.4,
                    dashArray: `3 3`,
                    opacity: 0.68,
                  }),
                  d.groups.map((e, t) => {
                    let n = [22, 50, 78][t],
                      r = H[t],
                      i = d.groupMeans[t];
                    return (0, M.jsxs)(
                      `g`,
                      {
                        children: [
                          e.map((e, a) =>
                            (0, M.jsxs)(
                              `g`,
                              {
                                children: [
                                  (0, M.jsx)(b, {
                                    from: {
                                      x: n + [-7, -4, -1, 1, 4, 7][a],
                                      y: $(e),
                                    },
                                    to: {
                                      x: n + [-7, -4, -1, 1, 4, 7][a],
                                      y: $(i),
                                    },
                                    variant: `solidAccent`,
                                    color: r,
                                    strokeWidth: 1,
                                    opacity: 0.45,
                                  }),
                                  (0, M.jsx)(`circle`, {
                                    cx: n + [-7, -4, -1, 1, 4, 7][a],
                                    cy: $(e),
                                    r: `2.3`,
                                    fill: r,
                                  }),
                                ],
                              },
                              `${D[t]}-${a}`,
                            ),
                          ),
                          (0, M.jsx)(b, {
                            from: { x: n - 11, y: $(i) },
                            to: { x: n + 11, y: $(i) },
                            variant: `solidAccent`,
                            color: r,
                            strokeWidth: 2.8,
                          }),
                        ],
                      },
                      D[t],
                    );
                  }),
                ],
              }),
            })
          : (0, M.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 w-full flex-col items-center justify-center p-6`,
              children: [
                (0, M.jsx)(`div`, {
                  className: `text-token-text-secondary mb-2 w-full text-center text-xs`,
                  children: (0, M.jsx)(`div`, { children: ye }),
                }),
                u.viewMode === `table`
                  ? (0, M.jsxs)(`div`, {
                      className: `flex min-h-0 w-full flex-1 flex-col justify-center`,
                      role: `region`,
                      "aria-label": J,
                      children: [
                        (0, M.jsxs)(`table`, {
                          className: `w-full table-fixed text-xs`,
                          children: [
                            (0, M.jsx)(`thead`, {
                              children: (0, M.jsxs)(`tr`, {
                                className: `text-token-text-secondary`,
                                children: [
                                  (0, M.jsx)(`th`, {
                                    className: `w-1/5 pb-1 text-start font-semibold`,
                                    children: Y,
                                  }),
                                  (0, M.jsx)(`th`, {
                                    className: `w-3/5 pb-1 text-start font-semibold`,
                                    children: Z,
                                  }),
                                  (0, M.jsx)(`th`, {
                                    className: `w-1/5 pb-1 text-end font-semibold`,
                                    children: ve,
                                  }),
                                ],
                              }),
                            }),
                            (0, M.jsx)(`tbody`, {
                              children: d.groups.map((e, t) =>
                                (0, M.jsxs)(
                                  `tr`,
                                  {
                                    className: `border-token-border-light border-t`,
                                    children: [
                                      (0, M.jsx)(`th`, {
                                        className: `py-1 text-start font-semibold`,
                                        children: D[t],
                                      }),
                                      (0, M.jsx)(`td`, {
                                        className: `py-1 pe-2 text-start break-words`,
                                        children: e
                                          .map((e) => m(e, 1))
                                          .join(`, `),
                                      }),
                                      (0, M.jsx)(`td`, {
                                        className: `py-1 text-end font-semibold`,
                                        children: m(d.groupMeans[t], 1),
                                      }),
                                    ],
                                  },
                                  D[t],
                                ),
                              ),
                            }),
                          ],
                        }),
                        (0, M.jsxs)(`div`, {
                          className: `mt-3 grid grid-cols-2 gap-x-3 gap-y-1 text-xs`,
                          children: [
                            (0, M.jsxs)(`div`, {
                              children: [
                                v,
                                `:`,
                                ` `,
                                (0, M.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: m(d.msWithin, 1),
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              children: [
                                y,
                                `:`,
                                ` `,
                                (0, M.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: m(d.msBetween, 1),
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              children: [
                                `F =`,
                                ` `,
                                (0, M.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: m(d.fStatistic),
                                }),
                              ],
                            }),
                            (0, M.jsxs)(`div`, {
                              children: [
                                `p`,
                                ` `,
                                (0, M.jsx)(`span`, {
                                  className: `font-semibold`,
                                  children: h(d.pValue),
                                }),
                              ],
                            }),
                          ],
                        }),
                        (0, M.jsx)(`div`, {
                          className: `mt-2 text-xs font-semibold`,
                          children: be,
                        }),
                      ],
                    })
                  : (0, M.jsxs)(`svg`, {
                      ref: a,
                      viewBox: `0 0 ${le} ${f ? ue : N}`,
                      className: `h-full min-h-0 w-full flex-1 touch-none select-none`,
                      role: `img`,
                      "aria-label": q,
                      onPointerMove: f ? void 0 : se,
                      onPointerUp: f ? void 0 : P,
                      onPointerCancel: f ? void 0 : P,
                      children: [
                        f
                          ? null
                          : (0, M.jsxs)(M.Fragment, {
                              children: [
                                (0, M.jsx)(b, {
                                  from: { x: F, y: 11 },
                                  to: { x: F, y: 21 },
                                  variant: `cappedNeutral`,
                                  color: W,
                                  capLength: 5,
                                }),
                                (0, M.jsx)(Q, {
                                  x: 40,
                                  y: `19`,
                                  className: `text-xs`,
                                  maxWidth: 112,
                                  fill: W,
                                  children: ee,
                                }),
                                (0, M.jsx)(b, {
                                  from: { x: 200, y: 16 },
                                  to: { x: 224, y: 16 },
                                  variant: `guideDashed`,
                                  color: U,
                                  strokeWidth: 1.2,
                                  dashArray: `5 4`,
                                  opacity: 0.68,
                                }),
                                (0, M.jsx)(Q, {
                                  x: `230`,
                                  y: `19`,
                                  className: `text-xs`,
                                  maxWidth: 76,
                                  fill: W,
                                  children: _,
                                }),
                                [0, 25, 50, 75, 100].map((e) =>
                                  (0, M.jsxs)(
                                    `g`,
                                    {
                                      children: [
                                        (0, M.jsx)(b, {
                                          from: { x: F, y: X(e) },
                                          to: { x: I, y: X(e) },
                                          variant: `solidNeutral`,
                                          color: G,
                                          strokeWidth: 0.8,
                                        }),
                                        (0, M.jsx)(`text`, {
                                          x: 25,
                                          y: X(e) + 4,
                                          textAnchor: `end`,
                                          className: `text-xs`,
                                          fill: W,
                                          children: e,
                                        }),
                                      ],
                                    },
                                    e,
                                  ),
                                ),
                              ],
                            }),
                        (0, M.jsx)(b, {
                          from: { x: F, y: X(d.grandMean) },
                          to: { x: I, y: X(d.grandMean) },
                          variant: `guideDashed`,
                          color: U,
                          strokeWidth: 1.2,
                          dashArray: `5 4`,
                          opacity: 0.68,
                        }),
                        d.groups.map((e, t) => {
                          let n = d.groupMeans[t],
                            r = L[t],
                            a = r + R,
                            o = H[t],
                            s = i.formatMessage(
                              {
                                id: `learningBlock.anovaDecomposition.groupLabel`,
                                defaultMessage: `Group {group}`,
                              },
                              { group: D[t] },
                            ),
                            u = i.formatMessage(
                              {
                                id: `learningBlock.anovaDecomposition.groupMeanLabel`,
                                defaultMessage: `Mean {value}`,
                              },
                              { value: m(n, 1) },
                            );
                          return (0, M.jsxs)(
                            `g`,
                            {
                              children: [
                                f
                                  ? null
                                  : (0, M.jsx)(b, {
                                      from: { x: a, y: X(n) },
                                      to: { x: a, y: X(d.grandMean) },
                                      variant: `guideDashed`,
                                      color: o,
                                      strokeWidth: 2,
                                      dashArray: `3 3`,
                                      opacity: 0.8,
                                    }),
                                e.map((e, a) => {
                                  let s = `${t}-${a}`,
                                    u = r + de[a],
                                    d = c === s,
                                    p = i.formatMessage(
                                      {
                                        id: `learningBlock.anovaDecomposition.observationAriaLabel`,
                                        defaultMessage: `Group {group}, observation {observationNumber}`,
                                      },
                                      { group: D[t], observationNumber: a + 1 },
                                    );
                                  return (0, M.jsxs)(
                                    `g`,
                                    {
                                      children: [
                                        f
                                          ? null
                                          : (0, M.jsx)(b, {
                                              from: { x: u, y: X(e) },
                                              to: { x: u, y: X(n) },
                                              variant: `solidAccent`,
                                              color: o,
                                              strokeWidth: d ? 2.2 : 1.1,
                                              opacity: d ? 0.9 : 0.32,
                                            }),
                                        d && !f
                                          ? (0, M.jsx)(`circle`, {
                                              cx: u,
                                              cy: X(e),
                                              r: `7`,
                                              fill: o,
                                              opacity: `0.18`,
                                              pointerEvents: `none`,
                                            })
                                          : null,
                                        (0, M.jsx)(`circle`, {
                                          cx: u,
                                          cy: X(e),
                                          r: f ? 3 : 3.5,
                                          fill: o,
                                          style: {
                                            cursor: f ? `default` : `ns-resize`,
                                          },
                                        }),
                                        f
                                          ? null
                                          : (0, M.jsx)(`circle`, {
                                              cx: u,
                                              cy: X(e),
                                              r: `10`,
                                              fill: `transparent`,
                                              role: `slider`,
                                              tabIndex: 0,
                                              "aria-label": p,
                                              "aria-valuemin": O,
                                              "aria-valuemax": w,
                                              "aria-valuenow":
                                                Math.round(e * 10) / 10,
                                              style: {
                                                cursor: `ns-resize`,
                                                outline: `none`,
                                              },
                                              onPointerDown: A(t, a),
                                              onKeyDown: K(t, a),
                                              onFocus: () => l(s),
                                              onBlur: () => l(null),
                                            }),
                                      ],
                                    },
                                    s,
                                  );
                                }),
                                (0, M.jsx)(b, {
                                  from: { x: r - R, y: X(n) },
                                  to: { x: a, y: X(n) },
                                  variant: `solidAccent`,
                                  color: o,
                                  strokeWidth: 3,
                                }),
                                f
                                  ? null
                                  : (0, M.jsxs)(M.Fragment, {
                                      children: [
                                        (0, M.jsx)(Q, {
                                          x: r,
                                          y: fe,
                                          textAnchor: `middle`,
                                          className: `text-xs font-semibold`,
                                          maxWidth: 80,
                                          fill: U,
                                          children: s,
                                        }),
                                        (0, M.jsx)(Q, {
                                          x: r,
                                          y: pe,
                                          textAnchor: `middle`,
                                          className: `text-xs`,
                                          maxWidth: 80,
                                          fill: o,
                                          children: u,
                                        }),
                                      ],
                                    }),
                              ],
                            },
                            D[t],
                          );
                        }),
                        f
                          ? null
                          : (0, M.jsxs)(M.Fragment, {
                              children: [
                                (0, M.jsx)(b, {
                                  from: { x: F, y: z },
                                  to: { x: I, y: z },
                                  variant: `solidNeutral`,
                                  color: G,
                                }),
                                (0, M.jsxs)(`g`, {
                                  children: [
                                    (0, M.jsx)(Q, {
                                      x: L[0],
                                      y: B,
                                      textAnchor: `middle`,
                                      className: `text-xs`,
                                      maxWidth: 84,
                                      fill: W,
                                      children: v,
                                    }),
                                    (0, M.jsx)(Q, {
                                      x: L[0],
                                      y: V,
                                      textAnchor: `middle`,
                                      className: `text-xs font-semibold`,
                                      maxWidth: 84,
                                      fill: U,
                                      children: x(d.msWithin),
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`g`, {
                                  children: [
                                    (0, M.jsx)(Q, {
                                      x: L[1],
                                      y: B,
                                      textAnchor: `middle`,
                                      className: `text-xs`,
                                      maxWidth: 84,
                                      fill: W,
                                      children: y,
                                    }),
                                    (0, M.jsx)(Q, {
                                      x: L[1],
                                      y: V,
                                      textAnchor: `middle`,
                                      className: `text-xs font-semibold`,
                                      maxWidth: 84,
                                      fill: U,
                                      children: x(d.msBetween),
                                    }),
                                  ],
                                }),
                                (0, M.jsxs)(`g`, {
                                  children: [
                                    (0, M.jsx)(Q, {
                                      x: L[2],
                                      y: B,
                                      textAnchor: `middle`,
                                      className: `text-xs`,
                                      maxWidth: 84,
                                      fill: W,
                                      children: te,
                                    }),
                                    (0, M.jsxs)(`text`, {
                                      x: L[2],
                                      y: me,
                                      textAnchor: `middle`,
                                      className: `text-xs font-semibold`,
                                      fill: U,
                                      children: [`F = `, m(d.fStatistic)],
                                    }),
                                    (0, M.jsxs)(`text`, {
                                      x: L[2],
                                      y: he,
                                      textAnchor: `middle`,
                                      className: `text-xs font-semibold`,
                                      fill: U,
                                      children: [`p `, h(d.pValue)],
                                    }),
                                    (0, M.jsx)(Q, {
                                      x: L[2],
                                      y: ge,
                                      textAnchor: `middle`,
                                      className: `text-xs font-semibold`,
                                      maxWidth: 90,
                                      fill:
                                        d.significant === !0
                                          ? `var(--learning-block-accent)`
                                          : U,
                                      children:
                                        d.significant === null
                                          ? T
                                          : d.significant
                                            ? S
                                            : C,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                      ],
                    }),
              ],
            });
      }));
  }))();
}
be();
export {
  Z as AnovaDecompositionCaption,
  ve as AnovaDecompositionControls,
  ye as AnovaDecompositionVisualization,
};
//# sourceMappingURL=visualization-f2272afcd3dc.js.map
