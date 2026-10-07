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
import { n as ee, r as te, t as ne } from "./button-a9047f567576.js";
import { n as h, t as re } from "./type-501bb4244183.js";
var g, _, v, y, b, x, S, C, w, ie, ae;
function T() {
  return (T = e(() => {
    (re(),
      (g = [
        `observation1`,
        `observation2`,
        `observation3`,
        `observation4`,
        `observation5`,
      ]),
      (_ = {
        observation1: h.parameters.observation1,
        observation2: h.parameters.observation2,
        observation3: h.parameters.observation3,
        observation4: { ...h.parameters.observation1, defaultValue: 4 },
        observation5: { ...h.parameters.observation1, defaultValue: 4 },
      }),
      (v = { defaultValue: 3, min: 2, max: 5 }),
      (y = { min: _.observation1.min, max: _.observation1.max, step: 1 }),
      (b = (e, t, n) => Math.min(Math.max(e, t), n)),
      (x = (e, t) =>
        typeof e != `number` || !Number.isFinite(e)
          ? t.defaultValue
          : b(Math.round(e), t.min, t.max)),
      (S = (e) => ({
        count: x(e.count, v),
        observation1: x(e.observation1, _.observation1),
        observation2: x(e.observation2, _.observation2),
        observation3: x(e.observation3, _.observation3),
        observation4: x(e.observation4, _.observation4),
        observation5: x(e.observation5, _.observation5),
      })),
      (C = (e, t) => (t === 0 ? Math.abs(e) : C(t, e % t))),
      (w = (e) => {
        let t = S(e),
          n = g.slice(0, t.count).map((e) => t[e]),
          r = n.reduce((e, t) => e + t, 0),
          i = n.length,
          a = Math.floor(r / i),
          o = r % i,
          s = o === 0 ? 1 : C(o, i),
          c = o / s,
          l = i / s;
        return {
          template: t,
          values: n,
          sum: r,
          count: i,
          whole: a,
          remainder: o,
          fractionNumerator: c,
          fractionDenominator: l,
          mean: r / i,
          formattedMean:
            o === 0 ? `${a}` : a === 0 ? `${c}/${l}` : `${a} ${c}/${l}`,
        };
      }),
      (ie = (e) => {
        let t = w(e);
        if (t.count >= v.max) return t.template;
        let n = t.count + 1,
          r = g[n - 1];
        return r === void 0
          ? t.template
          : {
              ...t.template,
              count: n,
              [r]: b(Math.round(t.mean), y.min, y.max),
            };
      }),
      (ae = (e) => {
        let t = S(e);
        return { ...t, count: Math.max(v.min, t.count - 1) };
      }));
  }))();
}
var E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  oe,
  F,
  I,
  L,
  R,
  se,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  ce,
  Y,
  X,
  Z,
  le,
  ue,
  Q,
  $,
  de,
  fe,
  pe,
  me;
function he() {
  return (he = e(() => {
    (o(),
      n(),
      s(),
      te(),
      d(),
      p(),
      T(),
      (E = i()),
      (D = { width: 400, height: 180 }),
      (O = 128),
      (k = 30),
      (A = D.width - k - O),
      (j = 4),
      (M = 28),
      (N = 160),
      (P = 164),
      (oe = 16),
      (F = 10),
      (I = 7),
      (L = 6),
      (R = 8),
      (se = 24),
      (z = D.width / 2),
      (B = 114),
      (V = { width: 240, height: 180 }),
      (H = 80),
      (U = 14),
      (W = V.width - U - H),
      (G = 154),
      (K = 10),
      (q = 7),
      (J = 4),
      (ce = 14),
      (Y = `var(--learning-block-accent)`),
      (X = `color-mix(in srgb, var(--learning-block-accent) 62%, var(--bg-primary))`),
      (Z = (e, t) => {
        let n = e === 5 ? 16 : se,
          r = n * e + R * (e - 1);
        return { stackWidth: n, startX: t + (O - r) / 2 };
      }),
      (le = (
        e,
        {
          whole: t,
          remainder: n,
          fractionNumerator: r,
          fractionDenominator: i,
        },
      ) => {
        let a = e.formatNumber(t);
        if (n === 0) return a;
        let o = `${e.formatNumber(r)}/${e.formatNumber(i)}`;
        return t === 0 ? o : `${a} ${o}`;
      }),
      (ue = (
        e,
        {
          whole: t,
          remainder: n,
          fractionNumerator: r,
          fractionDenominator: i,
        },
      ) => {
        let a = e.formatNumber(t);
        if (n === 0) return a;
        let o = `\\frac{` + e.formatNumber(r) + `}{` + e.formatNumber(i) + `}`;
        return t === 0 ? o : a + `\\ ` + o;
      }),
      (Q = (e, t) => {
        let n = e === 5 ? 12 : ce,
          r = n * e + J * (e - 1);
        return { stackWidth: n, startX: t + (H - r) / 2 };
      }),
      ($ = ({ children: e, sceneX: t }) =>
        (0, E.jsx)(`foreignObject`, {
          x: t,
          y: j,
          width: O,
          height: M,
          children: (0, E.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center px-2 text-center text-xs font-semibold [overflow-wrap:anywhere]`,
            style: { color: `var(--text-secondary)` },
            children: e,
          }),
        })),
      (de = ({ children: e, x: t, width: n, testId: r }) =>
        (0, E.jsx)(`foreignObject`, {
          x: t,
          y: P,
          width: n,
          height: oe,
          "data-testid": r,
          children: (0, E.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center text-center text-xs font-semibold`,
            style: { color: `var(--text-secondary)` },
            children: e,
          }),
        })),
      (fe = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = w(e),
          i = n.values.map((e) => t.formatNumber(e)).join(` + `),
          a = ue(t, n),
          o = t.formatNumber(n.count),
          s =
            `\\bar{x} = \\frac{` +
            i +
            `}{` +
            o +
            `} = \\frac{` +
            t.formatNumber(n.sum) +
            `}{` +
            o +
            `} = ` +
            a;
        return (0, E.jsxs)(u, {
          children: [
            (0, E.jsx)(c, { format: `katex`, content: s }),
            (0, E.jsx)(c, {
              content: t.formatMessage({
                id: `learningBlock.arithmeticMean.captionDefinition`,
                defaultMessage: `x̄ is the arithmetic mean (simple average)`,
              }),
            }),
          ],
        });
      }),
      (pe = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = w(e),
          s = o.template,
          c = (e) => n(e, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          u = (e) =>
            n(
              (t) => e(w(t).template),
              a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
          d = o.values.map((e, t) => {
            let n = g[t] ?? `observation1`;
            return {
              variable: `x_${t + 1}`,
              variableFormat: `katex`,
              min: y.min,
              max: y.max,
              step: y.step,
              value: e,
              formatValueForInput: (e) => i.formatNumber(e),
              ariaLabel: i.formatMessage(
                {
                  id: `learningBlock.arithmeticMean.valueAriaLabel`,
                  defaultMessage: `Value {number}`,
                },
                { number: i.formatNumber(t + 1) },
              ),
              onChange: (e) => {
                c({ ...s, [n]: e });
              },
            };
          }),
          p = d.length > 3,
          m = Math.ceil(d.length / 2);
        return (0, E.jsxs)(l, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.arithmeticMean.controlsDescription`,
            defaultMessage: `Change two to five whole-number amounts. The picture redistributes their total into equal shares and shows the arithmetic mean.`,
          }),
          children: [
            p
              ? (0, E.jsxs)(`div`, {
                  className: `grid grid-cols-2 gap-x-3`,
                  children: [
                    (0, E.jsx)(f, { inputs: d.slice(0, m) }),
                    (0, E.jsx)(f, { inputs: d.slice(m) }),
                  ],
                })
              : (0, E.jsx)(f, { inputs: d }),
            (0, E.jsxs)(ee, {
              columns: 2,
              role: `group`,
              "aria-label": i.formatMessage({
                id: `learningBlock.arithmeticMean.valueListActions`,
                defaultMessage: `Value list actions`,
              }),
              children: [
                (0, E.jsx)(ne, {
                  disabled: o.count <= v.min,
                  onClick: () => u(ae),
                  children: (0, E.jsx)(t, {
                    id: `learningBlock.arithmeticMean.removeValue`,
                    defaultMessage: `Remove value`,
                  }),
                }),
                (0, E.jsx)(ne, {
                  disabled: o.count >= v.max,
                  onClick: () => u(ie),
                  children: (0, E.jsx)(t, {
                    id: `learningBlock.arithmeticMean.addValue`,
                    defaultMessage: `Add value`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (me = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = w(e),
          a = t === `thumbnail`,
          o = Z(i.count, k),
          s = Z(i.count, A),
          c = i.remainder / i.count,
          l = i.remainder > 0 ? I * c : 0,
          u = N - i.whole * F - L,
          d = n.formatList(
            i.values.map((e) => n.formatNumber(e)),
            { type: `conjunction` },
          ),
          f = le(n, i),
          p = n.formatMessage(
            {
              id: `learningBlock.arithmeticMean.visualizationAriaLabel`,
              defaultMessage: `Original stacks with values {values} have total {sum}. Sharing the total equally among {count} stacks gives an arithmetic mean of {mean}.`,
            },
            {
              values: d,
              sum: n.formatNumber(i.sum),
              count: n.formatNumber(i.count),
              mean: f,
            },
          ),
          ee = n.formatMessage({
            id: `learningBlock.arithmeticMean.beforeLabel`,
            defaultMessage: `Original amounts`,
          }),
          te = n.formatMessage({
            id: `learningBlock.arithmeticMean.equalSharesLabel`,
            defaultMessage: `Equal shares`,
          });
        if (a) {
          let e = Q(i.count, U),
            t = Q(i.count, W),
            n = i.remainder > 0 ? q * c : 0,
            r = G - i.whole * K - L;
          return (0, E.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ` + V.width + ` ` + V.height,
            role: `img`,
            "aria-label": p,
            className: `mx-auto block h-auto max-h-[120px] w-full`,
            children: [
              (0, E.jsx)(m, {
                from: { x: 108, y: 96 },
                to: { x: 132, y: 96 },
                variant: `roundedArrowAccent`,
                strokeWidth: 2,
                arrowHeadLength: 7,
                arrowHeadHalfWidth: 7,
              }),
              i.values.map((t, n) => {
                let r = e.startX + n * (e.stackWidth + J);
                return (0, E.jsx)(
                  `g`,
                  {
                    children: Array.from({ length: t }, (t, n) =>
                      (0, E.jsx)(
                        `rect`,
                        {
                          x: r,
                          y: G - (n + 1) * K,
                          width: e.stackWidth,
                          height: q,
                          rx: 2,
                          fill: Y,
                        },
                        n,
                      ),
                    ),
                  },
                  `thumbnail-before-` + n,
                );
              }),
              i.values.map((e, a) => {
                let o = t.startX + a * (t.stackWidth + J);
                return (0, E.jsxs)(
                  `g`,
                  {
                    children: [
                      Array.from({ length: i.whole }, (e, n) =>
                        (0, E.jsx)(
                          `rect`,
                          {
                            x: o,
                            y: G - (n + 1) * K,
                            width: t.stackWidth,
                            height: q,
                            rx: 2,
                            fill: Y,
                          },
                          n,
                        ),
                      ),
                      i.remainder > 0
                        ? (0, E.jsx)(`rect`, {
                            x: o,
                            y: r - n,
                            width: t.stackWidth,
                            height: n,
                            rx: Math.min(2, n / 2),
                            fill: X,
                          })
                        : null,
                    ],
                  },
                  `thumbnail-after-` + a,
                );
              }),
            ],
          });
        }
        return (0, E.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${D.width} ${D.height}`,
          role: `img`,
          "aria-label": p,
          className: `learning-block-wide-safe-bottom mx-auto block h-auto max-h-[240px] w-full max-w-[560px]`,
          children: [
            (0, E.jsx)($, { sceneX: k, children: ee }),
            (0, E.jsx)($, { sceneX: A, children: te }),
            (0, E.jsx)(m, {
              from: { x: z - 16, y: B },
              to: { x: z + 16, y: B },
              variant: `roundedArrowAccent`,
              strokeWidth: 2,
              arrowHeadLength: 8,
              arrowHeadHalfWidth: 8,
            }),
            i.values.map((e, t) => {
              let r = o.startX + t * (o.stackWidth + R);
              return (0, E.jsxs)(
                `g`,
                {
                  children: [
                    Array.from({ length: e }, (e, t) =>
                      (0, E.jsx)(
                        `rect`,
                        {
                          x: r,
                          y: N - (t + 1) * F,
                          width: o.stackWidth,
                          height: I,
                          rx: 2,
                          fill: Y,
                        },
                        t,
                      ),
                    ),
                    (0, E.jsx)(de, {
                      x: r - 4,
                      width: o.stackWidth + 8,
                      testId: `arithmetic-mean-value-label`,
                      children: n.formatNumber(e),
                    }),
                  ],
                },
                `before-${t}`,
              );
            }),
            i.values.map((e, t) => {
              let n = s.startX + t * (s.stackWidth + R);
              return (0, E.jsxs)(
                `g`,
                {
                  children: [
                    Array.from({ length: i.whole }, (e, t) =>
                      (0, E.jsx)(
                        `rect`,
                        {
                          x: n,
                          y: N - (t + 1) * F,
                          width: s.stackWidth,
                          height: I,
                          rx: 2,
                          fill: Y,
                        },
                        t,
                      ),
                    ),
                    i.remainder > 0
                      ? (0, E.jsx)(`rect`, {
                          x: n,
                          y: u - l,
                          width: s.stackWidth,
                          height: l,
                          rx: Math.min(2, l / 2),
                          fill: X,
                        })
                      : null,
                  ],
                },
                `after-${t}`,
              );
            }),
          ],
        });
      }));
  }))();
}
he();
export {
  fe as ArithmeticMeanCaption,
  pe as ArithmeticMeanControls,
  me as ArithmeticMeanVisualization,
};
//# sourceMappingURL=visualization-f26fbd1bf244.js.map
