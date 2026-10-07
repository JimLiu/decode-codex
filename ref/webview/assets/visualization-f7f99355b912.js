import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, t as l } from "./visualization-animations-af8398eaaec2.js";
import { n as u, s as d } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as f,
  n as p,
  r as m,
  t as h,
} from "./control-panel-8a714d48e044.js";
import { n as g, t as _ } from "./learning-block-katex-c3eca68090f3.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import { i as b, r as x } from "./learning-block-stroke-9948196f3e51.js";
import { n as S, r as C, t as w } from "./button-a9047f567576.js";
import { n as T, t as E } from "./type-08ab5fc42dc6.js";
var D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    (d(),
      o(),
      i(),
      C(),
      f(),
      v(),
      g(),
      b(),
      c(),
      E(),
      (D = s()),
      (O = T.parameters.input_value),
      (k = T.parameters.g_operation.allowedValues),
      (A = T.parameters.composition_order.allowedValues),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-accent)`),
      (P = `var(--text-primary)`),
      (F = `var(--text-secondary)`),
      (I = `var(--bg-elevated-primary)`),
      (L = (e, t, n) => Math.min(n, Math.max(t, e))),
      (R = (e, t) => (k.includes(e) ? e : t)),
      (z = (e) =>
        A.includes(e) ? e : T.parameters.composition_order.defaultValue),
      (B = t({
        addTwo: {
          id: `learningBlock.functionComposition.operation.addTwo`,
          defaultMessage: `add 2`,
        },
        multiplyByThree: {
          id: `learningBlock.functionComposition.operation.multiplyByThree`,
          defaultMessage: `multiply by 3`,
        },
        square: {
          id: `learningBlock.functionComposition.operation.square`,
          defaultMessage: `square`,
        },
        negate: {
          id: `learningBlock.functionComposition.operation.negate`,
          defaultMessage: `negate`,
        },
      })),
      (V = {
        "add 2": B.addTwo,
        "multiply by 3": B.multiplyByThree,
        square: B.square,
        negate: B.negate,
      }),
      (H = (e) => ({
        input_value: L(
          Number.isFinite(e.input_value) ? e.input_value : O.defaultValue,
          O.min,
          O.max,
        ),
        g_operation: R(e.g_operation, T.parameters.g_operation.defaultValue),
        f_operation: R(e.f_operation, T.parameters.f_operation.defaultValue),
        composition_order: z(e.composition_order),
      })),
      (U = (e, t) => {
        switch (e) {
          case `add 2`:
            return t + 2;
          case `multiply by 3`:
            return t * 3;
          case `square`:
            return t * t;
          case `negate`:
            return -t;
          default:
            return t;
        }
      }),
      (W = (e, t) => {
        switch (e) {
          case `add 2`:
            return `${t}+2`;
          case `multiply by 3`:
            return `3${t}`;
          case `square`:
            return `${t}^2`;
          case `negate`:
            return `-${t}`;
          default:
            return t;
        }
      }),
      (G = (e) =>
        Number.isInteger(e) ? String(e) : e.toFixed(2).replace(/\.?0+$/, ``)),
      (K = (e) => {
        let t = H(e),
          n = t.composition_order === `g_then_f`,
          r = n
            ? { name: `g`, operation: t.g_operation }
            : { name: `f`, operation: t.f_operation },
          i = n
            ? { name: `f`, operation: t.f_operation }
            : { name: `g`, operation: t.g_operation },
          a = U(r.operation, t.input_value);
        return {
          safe: t,
          innerFunction: r,
          outerFunction: i,
          intermediate: a,
          output: U(i.operation, a),
        };
      }),
      (q = ({ values: e }) => {
        "use forget";
        let {
          safe: t,
          innerFunction: n,
          outerFunction: i,
          intermediate: a,
          output: o,
        } = K(e);
        return (0, D.jsxs)(h, {
          children: [
            (0, D.jsx)(p, {
              content: `${n.name}(${G(t.input_value)})=${G(a)},\\quad ${i.name}(${n.name}(${G(t.input_value)}))=${G(o)}`,
              format: `katex`,
            }),
            (0, D.jsx)(p, {
              children: (0, D.jsx)(r, {
                id: `learningBlock.functionComposition.caption`,
                defaultMessage: `The output of {innerFunction} becomes the input to {outerFunction}`,
                values: { innerFunction: n.name, outerFunction: i.name },
              }),
            }),
          ],
        });
      }),
      (J = ({ values: e, setValues: t }) => {
        "use forget";
        let n = a(),
          { safe: i } = K(e),
          o = k.map((e, t) => ({ value: t, label: n.formatMessage(V[e]) }));
        return (0, D.jsxs)(m, {
          screenReaderContent: (0, D.jsx)(r, {
            id: `learningBlock.functionComposition.controlsDescription`,
            defaultMessage: `Change the input and the definitions of f and g. Swapping the function order preserves both definitions and reverses which function acts first.`,
          }),
          children: [
            (0, D.jsx)(y, {
              inputs: [
                {
                  variable: `x`,
                  min: O.min,
                  max: O.max,
                  step: 0.5,
                  value: i.input_value,
                  onChange: (e) =>
                    t(
                      { ...i, input_value: e },
                      u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  variable: `g`,
                  variableFormat: `katex`,
                  min: 0,
                  max: k.length - 1,
                  step: 1,
                  value: k.indexOf(i.g_operation),
                  options: o,
                  onChange: (e) =>
                    t(
                      { ...i, g_operation: k[Math.round(e)] ?? k[0] },
                      u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
                {
                  variable: `f`,
                  variableFormat: `katex`,
                  min: 0,
                  max: k.length - 1,
                  step: 1,
                  value: k.indexOf(i.f_operation),
                  options: o,
                  onChange: (e) =>
                    t(
                      { ...i, f_operation: k[Math.round(e)] ?? k[0] },
                      u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, D.jsx)(S, {
              children: (0, D.jsx)(w, {
                onClick: () =>
                  t(
                    {
                      ...i,
                      composition_order:
                        i.composition_order === `g_then_f`
                          ? `f_then_g`
                          : `g_then_f`,
                    },
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                  ),
                children: (0, D.jsx)(r, {
                  id: `learningBlock.functionComposition.swapButton`,
                  defaultMessage: `Swap function order`,
                }),
              }),
            }),
          ],
        });
      }),
      (Y = ({
        children: e,
        className: t,
        color: n,
        height: r,
        width: i,
        x: a,
        y: o,
      }) =>
        (0, D.jsx)(`foreignObject`, {
          x: a,
          y: o,
          width: i,
          height: r,
          children: (0, D.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center text-center leading-tight ${t ?? ``}`,
            style: { color: n },
            children: e,
          }),
        })),
      (X = ({ color: e, label: t, operation: n, variable: r, x: i }) =>
        (0, D.jsxs)(`g`, {
          children: [
            (0, D.jsx)(`rect`, {
              x: i,
              y: `76`,
              width: `94`,
              height: `82`,
              rx: `16`,
              fill: I,
              stroke: e,
              strokeWidth: `2`,
            }),
            (0, D.jsx)(Y, {
              x: i + 4,
              y: 80,
              width: 86,
              height: 24,
              color: e,
              className: `text-xs font-semibold`,
              children: t,
            }),
            (0, D.jsx)(`foreignObject`, {
              x: i + 10,
              y: `105`,
              width: `74`,
              height: `42`,
              children: (0, D.jsx)(_, {
                latex: W(n, r),
                className: `text-token-text-primary flex h-full w-full items-center justify-center`,
              }),
            }),
          ],
        })),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = a(),
          {
            safe: i,
            innerFunction: o,
            outerFunction: s,
            intermediate: c,
            output: u,
          } = K(e),
          d = t === `thumbnail`,
          f = r.formatMessage({
            id: `learningBlock.functionComposition.inputLabel`,
            defaultMessage: `input`,
          }),
          p = r.formatMessage({
            id: `learningBlock.functionComposition.intermediateLabel`,
            defaultMessage: `handoff`,
          }),
          m = r.formatMessage({
            id: `learningBlock.functionComposition.outputLabel`,
            defaultMessage: `output`,
          }),
          h = r.formatMessage(
            {
              id: `learningBlock.functionComposition.innerLabel`,
              defaultMessage: `{functionName} · first`,
            },
            { functionName: o.name },
          ),
          g = r.formatMessage(
            {
              id: `learningBlock.functionComposition.outerLabel`,
              defaultMessage: `{functionName} · second`,
            },
            { functionName: s.name },
          ),
          _ = r.formatMessage(
            {
              id: `learningBlock.functionComposition.visualizationAriaLabel`,
              defaultMessage: `Input {input} enters {innerFunction} first, producing {intermediate}. That value enters {outerFunction} second, producing {output}.`,
            },
            {
              input: G(i.input_value),
              innerFunction: o.name,
              intermediate: G(c),
              outerFunction: s.name,
              output: G(u),
            },
          ),
          v = `${i.input_value}-${i.g_operation}-${i.f_operation}-${i.composition_order}`;
        return (0, D.jsx)(`div`, {
          className: n(
            `flex h-full w-full items-center justify-center overflow-hidden`,
            d ? `p-1` : `p-6 learning-block-wide-safe-spacing`,
          ),
          children: (0, D.jsxs)(`svg`, {
            viewBox: d ? `3 68 414 98` : `0 0 420 230`,
            className: `h-full w-full max-w-[640px]`,
            role: `img`,
            "aria-label": _,
            children: [
              (0, D.jsx)(X, {
                x: 72,
                color: j,
                label: h,
                operation: o.operation,
                variable: `x`,
              }),
              (0, D.jsx)(X, {
                x: 254,
                color: M,
                label: g,
                operation: s.operation,
                variable: `u`,
              }),
              (0, D.jsx)(x, {
                from: { x: 30, y: 117 },
                to: { x: 68, y: 117 },
                variant: `solidNeutral`,
                color: F,
                strokeWidth: 2,
              }),
              (0, D.jsx)(x, {
                from: { x: 170, y: 117 },
                to: { x: 250, y: 117 },
                variant: `solidNeutral`,
                color: F,
                strokeWidth: 2,
              }),
              (0, D.jsx)(x, {
                from: { x: 352, y: 117 },
                to: { x: 390, y: 117 },
                variant: `solidNeutral`,
                color: F,
                strokeWidth: 2,
              }),
              [
                { x: 27, value: i.input_value, label: f, labelWidth: 72 },
                { x: 210, value: c, label: p, labelWidth: 120 },
                { x: 393, value: u, label: m, labelWidth: 72 },
              ].map(({ x: e, value: t, label: n, labelWidth: r }) =>
                (0, D.jsxs)(
                  `g`,
                  {
                    children: [
                      (0, D.jsx)(`circle`, {
                        cx: e,
                        cy: `117`,
                        r: `20`,
                        fill: `var(--bg-primary)`,
                        stroke: N,
                        strokeWidth: `2`,
                      }),
                      (0, D.jsx)(Y, {
                        x: e - 20,
                        y: 97,
                        width: 40,
                        height: 40,
                        color: P,
                        className: `text-xs font-semibold`,
                        children: G(t),
                      }),
                      d
                        ? null
                        : (0, D.jsx)(Y, {
                            x: e - r / 2,
                            y: 140,
                            width: r,
                            height: 44,
                            color: F,
                            className: `text-xs`,
                            children: n,
                          }),
                    ],
                  },
                  e,
                ),
              ),
              d
                ? null
                : (0, D.jsx)(
                    `g`,
                    {
                      className: `motion-reduce:hidden`,
                      children: [27, 210, 393].map((e, t) =>
                        (0, D.jsx)(
                          `circle`,
                          {
                            cx: e,
                            cy: `117`,
                            r: `24`,
                            fill: `none`,
                            stroke: N,
                            strokeWidth: `2`,
                            opacity: `0`,
                            children: (0, D.jsx)(l, {
                              attributeName: `opacity`,
                              values: `0;1;0`,
                              keyTimes: `0;0.45;1`,
                              begin: `${t * 0.28}s`,
                              dur: `0.65s`,
                              fill: `freeze`,
                            }),
                          },
                          e,
                        ),
                      ),
                    },
                    v,
                  ),
            ],
          }),
        });
      }));
  }))();
}
Q();
export {
  q as FunctionCompositionCaption,
  J as FunctionCompositionControls,
  Z as FunctionCompositionVisualization,
};
//# sourceMappingURL=visualization-f7f99355b912.js.map
