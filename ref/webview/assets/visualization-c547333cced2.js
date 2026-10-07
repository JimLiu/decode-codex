import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { n as _, t as v } from "./type-8da18ccae221.js";
var y, b, x, S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (r(),
      v(),
      (y = _.parameters.operator.allowedValues),
      (b = [...y, `not`]),
      (x = t({
        falseValue: {
          id: `learningBlock.booleanLogic.false`,
          defaultMessage: `FALSE`,
        },
        trueValue: {
          id: `learningBlock.booleanLogic.true`,
          defaultMessage: `TRUE`,
        },
        andOperator: {
          id: `learningBlock.booleanLogic.andOperator`,
          defaultMessage: `AND`,
        },
        orOperator: {
          id: `learningBlock.booleanLogic.orOperator`,
          defaultMessage: `OR`,
        },
        notOperator: {
          id: `learningBlock.booleanLogic.notOperator`,
          defaultMessage: `NOT`,
        },
        binaryCaption: {
          id: `learningBlock.booleanLogic.binaryCaption`,
          defaultMessage: `{inputA} {operator} {inputB} evaluates to {output}.`,
        },
        notCaption: {
          id: `learningBlock.booleanLogic.notCaption`,
          defaultMessage: `{operator} {inputA} evaluates to {output}.`,
        },
      })),
      (S = _.parameters.inputA.defaultValue),
      (C = _.parameters.inputB.defaultValue),
      (w = _.parameters.operator.defaultValue),
      (T = (e, t) =>
        e === !0 || e === `true` || e === 1
          ? 1
          : e === !1 || e === `false` || e === 0
            ? 0
            : +!!t),
      (E = (e) => (b.includes(e) ? e : w)),
      (D = (e) => {
        let t = T(e.inputA, S),
          n = T(e.inputB, C),
          r = E(e.operator);
        return {
          inputA: t,
          inputB: n,
          operator: r,
          output: +(r === `and`
            ? t === 1 && n === 1
            : r === `or`
              ? t === 1 || n === 1
              : t === 0),
        };
      }),
      (O = (e, t) => t.formatMessage(e === 1 ? x.trueValue : x.falseValue)),
      (k = (e, t) =>
        t.formatMessage(
          e === `and`
            ? x.andOperator
            : e === `or`
              ? x.orOperator
              : x.notOperator,
        )),
      (A = (e, t) => {
        let n = D(e),
          r = {
            inputA: O(n.inputA, t),
            inputB: O(n.inputB, t),
            operator: k(n.operator, t),
            output: O(n.output, t),
          };
        return t.formatMessage(
          n.operator === `not` ? x.notCaption : x.binaryCaption,
          r,
        );
      }));
  }))();
}
var M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (c(),
      (M = a()),
      r(),
      l(),
      p(),
      h(),
      j(),
      v(),
      (N = o()),
      (P = { width: 448, height: 288 }),
      (F = `var(--yellow-300)`),
      (I = `var(--learning-block-color-primary)`),
      (L = `var(--border-heavy)`),
      (R = `var(--bg-secondary)`),
      (z = `var(--text-primary)`),
      (B = `var(--text-secondary)`),
      (V = `var(--gray-950)`),
      (H = ({
        children: e,
        className: t,
        fill: n,
        maxWidth: r,
        x: i,
        y: a,
      }) => {
        let o = (0, M.useRef)(null),
          [s, c] = (0, M.useState)(!1);
        return (
          (0, M.useLayoutEffect)(() => {
            let e = o.current;
            if (!e) return;
            let t = e.getComputedTextLength();
            !Number.isFinite(t) || t <= 0 || c(t > r);
          }, [e, r]),
          (0, N.jsx)(`text`, {
            ref: o,
            x: i,
            y: a,
            textAnchor: `middle`,
            dominantBaseline: `middle`,
            fill: n,
            className: t,
            textLength: s ? r : void 0,
            lengthAdjust: s ? `spacingAndGlyphs` : void 0,
            "data-fitted-svg-text": !0,
            "data-max-width": r,
            children: e,
          })
        );
      }),
      (U = ({ active: e, id: t, points: n, unused: r = !1 }) =>
        (0, N.jsx)(`g`, {
          "data-wire": t,
          children: n.map((t, i) => {
            let a = n[i + 1];
            return a
              ? (0, N.jsx)(
                  g,
                  {
                    "data-circuit-stroke": ``,
                    className: `transition-all duration-200 motion-reduce:transition-none`,
                    from: t,
                    to: a,
                    variant: r
                      ? `guideDashed`
                      : e
                        ? `solidAccent`
                        : `solidNeutral`,
                    color: e ? I : L,
                    strokeWidth: e ? 4 : 2,
                    opacity: r ? 0.35 : e ? 1 : 0.55,
                    dashArray: r ? `5 5` : void 0,
                  },
                  `${t.x}-${t.y}-${a.x}-${a.y}`,
                )
              : null;
          }),
        })),
      (W = ({
        id: e,
        x: t,
        y: n,
        value: r,
        label: i,
        stateText: a,
        secondaryLabel: o,
        showLabel: s,
      }) => {
        let c = r === 1;
        return (0, N.jsxs)(`g`, {
          "data-bulb": e,
          "data-state": c ? `on` : `off`,
          children: [
            (0, N.jsx)(`circle`, { cx: t, cy: n, r: 24, fill: c ? F : R }),
            (0, N.jsx)(g, {
              "data-bulb-base-stroke": ``,
              from: { x: t - 7, y: n + 24 - 1 },
              to: { x: t + 7, y: n + 24 - 1 },
              variant: `solidNeutral`,
              color: L,
              strokeWidth: 3,
            }),
            (0, N.jsx)(g, {
              "data-bulb-base-stroke": ``,
              from: { x: t - 6, y: n + 24 + 5 },
              to: { x: t + 6, y: n + 24 + 5 },
              variant: `solidNeutral`,
              color: L,
              strokeWidth: 3,
            }),
            (0, N.jsx)(
              H,
              {
                x: t,
                y: n,
                fill: c ? V : B,
                className: `text-xs font-semibold`,
                maxWidth: 36,
                children: a,
              },
              a,
            ),
            s
              ? (0, N.jsxs)(N.Fragment, {
                  children: [
                    (0, N.jsx)(H, {
                      x: t,
                      y: n + 40,
                      fill: z,
                      className: `text-xs font-semibold`,
                      maxWidth: 56,
                      children: i,
                    }),
                    o
                      ? (0, N.jsx)(H, {
                          x: t + 64,
                          y: n + 40,
                          fill: B,
                          className: `text-xs`,
                          maxWidth: 64,
                          children: o,
                        })
                      : null,
                  ],
                })
              : null,
          ],
        });
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = i();
        return (0, N.jsx)(f, {
          children: (0, N.jsx)(u, { children: A(e, t) }),
        });
      }),
      (K = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = D(e),
          o = O(0, r),
          c = O(1, r),
          l = [
            { value: 0, label: o },
            { value: 1, label: c },
          ],
          u = r.formatMessage({
            id: `learningBlock.booleanLogic.inputALabel`,
            defaultMessage: `Input A`,
          }),
          f = r.formatMessage({
            id: `learningBlock.booleanLogic.inputBLabel`,
            defaultMessage: `Input B`,
          }),
          p = r.formatMessage({
            id: `learningBlock.booleanLogic.gateLabel`,
            defaultMessage: `Logic gate`,
          }),
          h = b.map((e, t) => ({ value: t, label: k(e, r) })),
          g = (e) => {
            (0, M.startTransition)(() => {
              t(
                {
                  inputA: a.inputA === 1,
                  inputB: a.inputB === 1,
                  operator: a.operator,
                  ...e,
                },
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, N.jsx)(d, {
          screenReaderContent: (0, N.jsx)(n, {
            id: `learningBlock.booleanLogic.controlsDescription`,
            defaultMessage: `Choose whether {inputA} and {inputB} are {trueValue} or {falseValue}, then choose {andOperator}, {orOperator}, or {notOperator}. For {notOperator}, {inputB} is not used. The circuit and output update immediately.`,
            values: {
              inputA: u,
              inputB: f,
              trueValue: c,
              falseValue: o,
              andOperator: k(`and`, r),
              orOperator: k(`or`, r),
              notOperator: k(`not`, r),
            },
          }),
          children: (0, N.jsx)(m, {
            inputs: [
              {
                variable: u,
                min: 0,
                max: 1,
                step: 1,
                value: a.inputA,
                options: l,
                ariaValueText: a.inputA === 1 ? c : o,
                onChange: (e) => g({ inputA: e === 1 }),
              },
              {
                variable: f,
                min: 0,
                max: 1,
                step: 1,
                value: a.inputB,
                options: l,
                disabled: a.operator === `not`,
                ariaValueText: a.inputB === 1 ? c : o,
                onChange: (e) => g({ inputB: e === 1 }),
              },
              {
                variable: p,
                min: 0,
                max: b.length - 1,
                step: 1,
                value: b.indexOf(a.operator),
                options: h,
                ariaLabel: p,
                onChange: (e) =>
                  g({ operator: b[e] ?? _.parameters.operator.defaultValue }),
              },
            ],
          }),
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = (0, M.useDeferredValue)(e),
          a = D(r),
          o = t === `thumbnail`,
          s = a.inputA === 1,
          c = a.inputB === 1,
          l = a.output === 1,
          u = a.operator !== `not`,
          d = n.formatMessage({
            id: `learningBlock.booleanLogic.diagramOff`,
            defaultMessage: `OFF`,
          }),
          f = n.formatMessage({
            id: `learningBlock.booleanLogic.diagramOn`,
            defaultMessage: `ON`,
          }),
          p = n.formatMessage({
            id: `learningBlock.booleanLogic.inputALabel`,
            defaultMessage: `Input A`,
          }),
          m = n.formatMessage({
            id: `learningBlock.booleanLogic.inputBLabel`,
            defaultMessage: `Input B`,
          }),
          h = n.formatMessage({
            id: `learningBlock.booleanLogic.diagramOutput`,
            defaultMessage: `Output`,
          }),
          g = n.formatMessage({
            id: `learningBlock.booleanLogic.notUsed`,
            defaultMessage: `Not used`,
          }),
          _ = s ? f : d,
          v = c ? f : d,
          y = l ? f : d,
          b = (e, t) =>
            n.formatMessage(
              {
                id: `learningBlock.booleanLogic.accessibleState`,
                defaultMessage: `{bulbState} ({booleanValue})`,
              },
              { bulbState: e, booleanValue: O(t, n) },
            ),
          x = {
            inputALabel: p,
            inputA: b(_, a.inputA),
            inputBLabel: m,
            inputB: b(v, a.inputB),
            operator: k(a.operator, n),
            outputLabel: h,
            output: b(y, a.output),
          },
          S =
            a.operator === `not`
              ? n.formatMessage(
                  {
                    id: `learningBlock.booleanLogic.notVisualizationAriaLabel`,
                    defaultMessage: `Boolean logic circuit. {inputALabel} is {inputA}. The selected gate is {operator}. {outputLabel} is {output}. {operator} uses only {inputALabel}; {inputBLabel} is not used.`,
                  },
                  x,
                )
              : n.formatMessage(
                  {
                    id: `learningBlock.booleanLogic.binaryVisualizationAriaLabel`,
                    defaultMessage: `Boolean logic circuit. {inputALabel} is {inputA}. {inputBLabel} is {inputB}. The selected gate is {operator}. {outputLabel} is {output}.`,
                  },
                  x,
                );
        return (0, N.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, N.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${P.width} ${P.height}`,
            role: `img`,
            "aria-label": S,
            className: `h-full w-full max-w-[520px]`,
            "data-boolean-logic-visualization": o ? `thumbnail` : `standard`,
            children: [
              (0, N.jsx)(U, {
                id: `input-a`,
                active: s,
                points: u
                  ? [
                      { x: 88, y: 80 },
                      { x: 152, y: 80 },
                      { x: 152, y: 120 },
                      { x: a.operator === `or` ? 197 : 192, y: 120 },
                    ]
                  : [
                      { x: 88, y: 80 },
                      { x: 152, y: 80 },
                      { x: 152, y: 144 },
                      { x: 192, y: 144 },
                    ],
              }),
              (0, N.jsx)(U, {
                id: `input-b`,
                active: u && c,
                unused: !u,
                points: u
                  ? [
                      { x: 88, y: 208 },
                      { x: 152, y: 208 },
                      { x: 152, y: 168 },
                      { x: a.operator === `or` ? 197 : 192, y: 168 },
                    ]
                  : [
                      { x: 88, y: 208 },
                      { x: 136, y: 208 },
                    ],
              }),
              (0, N.jsx)(U, {
                id: `output`,
                active: l,
                points: [
                  {
                    x:
                      a.operator === `and`
                        ? 264
                        : a.operator === `or`
                          ? 272
                          : 280,
                    y: 144,
                  },
                  { x: 360, y: 144 },
                ],
              }),
              u
                ? null
                : (0, N.jsx)(`circle`, {
                    cx: 140,
                    cy: 208,
                    r: 4,
                    fill: L,
                    opacity: 0.35,
                    "data-wire-terminal": `input-b`,
                  }),
              (0, N.jsx)(W, {
                id: `input-a`,
                x: 64,
                y: 80,
                value: a.inputA,
                label: p,
                stateText: _,
                showLabel: !o,
              }),
              (0, N.jsx)(W, {
                id: `input-b`,
                x: 64,
                y: 208,
                value: a.inputB,
                label: m,
                stateText: v,
                secondaryLabel: u ? void 0 : g,
                showLabel: !o,
              }),
              a.operator === `and`
                ? (0, N.jsx)(`path`, {
                    d: `M 192 104 H 224 A 40 40 0 0 1 224 184 H 192 Z`,
                    "data-gate-shape": `and`,
                    fill: R,
                  })
                : a.operator === `or`
                  ? (0, N.jsx)(`path`, {
                      d: `M 188 104 Q 216 144 188 184 Q 232 184 272 144 Q 232 104 188 104 Z`,
                      "data-gate-shape": `or`,
                      fill: R,
                    })
                  : (0, N.jsxs)(N.Fragment, {
                      children: [
                        (0, N.jsx)(`path`, {
                          d: `M 192 104 L 264 144 L 192 184 Z`,
                          "data-gate-shape": `not`,
                          fill: R,
                        }),
                        (0, N.jsx)(`circle`, {
                          cx: 272,
                          cy: 144,
                          r: 8,
                          fill: R,
                        }),
                      ],
                    }),
              (0, N.jsx)(
                H,
                {
                  x: a.operator === `or` ? 224 : 220,
                  y: 144,
                  fill: z,
                  className: `text-xs font-semibold`,
                  maxWidth: 48,
                  children: k(a.operator, n),
                },
                a.operator,
              ),
              (0, N.jsx)(W, {
                id: `output`,
                x: 384,
                y: 144,
                value: a.output,
                label: h,
                stateText: y,
                showLabel: !o,
              }),
            ],
          }),
        });
      }));
  }))();
}
J();
export {
  G as BooleanLogicCaption,
  K as BooleanLogicControls,
  q as BooleanLogicVisualization,
};
//# sourceMappingURL=visualization-c547333cced2.js.map
