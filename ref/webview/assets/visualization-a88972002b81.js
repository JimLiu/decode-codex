import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as ee,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as te, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as ne } from "./learning-block-stroke-9948196f3e51.js";
import {
  i as re,
  n as ie,
  r as _,
  t as v,
} from "./learning-block-number-line-64155ee3d041.js";
import { n as ae, t as y } from "./escape-latex-text-77b4ee5f398b.js";
import { n as b, t as x } from "./type-afc86e267b1f.js";
var S, C, w, T;
function E() {
  return (E = e(() => {
    ((S = (e, t) => {
      let n = Math.abs(Math.round(e)),
        r = Math.abs(Math.round(t));
      for (; r !== 0; ) {
        let e = n % r;
        ((n = r), (r = e));
      }
      return n;
    }),
      (C = (e, t) => Math.abs(Math.round(e * t)) / S(e, t)),
      (w = (e, t) => {
        let n = Math.max(1, Math.round(e)),
          r = Math.max(0, Math.round(t));
        return Array.from({ length: Math.floor(r / n) + 1 }, (e, t) => t * n);
      }),
      (T = (e) => e.slice(1).map((t, n) => ({ from: e[n] ?? 0, to: t }))));
  }))();
}
var D,
  O,
  k,
  A,
  j,
  M,
  oe,
  N,
  P,
  F,
  I,
  L,
  R,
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
  Y,
  se,
  X,
  Z,
  Q,
  $,
  ce,
  le,
  ue;
function de() {
  return (de = e(() => {
    (c(),
      a(),
      i(),
      l(),
      m(),
      ae(),
      te(),
      _(),
      g(),
      E(),
      x(),
      (D = o()),
      ({ first_number: O, second_number: k } = b.parameters),
      (A = `var(--learning-block-accent)`),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-secondary)`),
      (oe = 260),
      (N = 120),
      (P = 120),
      (F = 8),
      (I = 112),
      (L = 8),
      (R = 94),
      (z = 204),
      (B = 42),
      (V = 84),
      (H = 96),
      (U = 30),
      (W = 10),
      (G = 134),
      (K = 42),
      (q = 20),
      (J = 5),
      (Y = t({ id: `learningBlock.lcm.lcmName`, defaultMessage: `LCM` })),
      (se = (e, t, n) => Math.min(n, Math.max(t, e))),
      (X = (e, t) =>
        se(Math.round(Number.isFinite(e) ? e : t.defaultValue), t.min, t.max)),
      (Z = (e) => ({
        first_number: X(e.first_number, O),
        second_number: X(e.second_number, k),
      })),
      (Q = (e, t) => e * Math.max(1, Math.ceil(t / J))),
      ($ = (e, t, n) =>
        e.slice(1).map((e) => ({
          value: e,
          color: e === n ? A : t,
          kind: e === n ? `filled` : `open`,
        }))),
      (ce = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = ee(),
          i = Z(e),
          a = C(i.first_number, i.second_number),
          o = w(i.first_number, a),
          s = w(i.second_number, a),
          c = o.length - 1,
          l = s.length - 1,
          u = t === `thumbnail`,
          d = u ? B : R,
          f = u ? V : z,
          te = u ? N : v.width,
          m = u ? P : oe,
          h = u ? F : v.axisStartX,
          g = u ? I : v.axisEndX,
          _ = u ? L : v.valueInset,
          ae = u ? (d + f - q) / 2 : G,
          b = r.formatMessage(Y),
          x = (e) => r.formatNumber(e, { useGrouping: !1 }),
          S = re({
            axisEndX: g,
            axisStartX: h,
            max: a,
            min: 0,
            value: a,
            valueInset: _,
          }),
          E = r.formatMessage(
            {
              id: `learningBlock.lcm.visualizationAriaLabel`,
              defaultMessage: `Complete multiple tracks for A equals {first} and B equals {second}. A reaches {lcm} in {firstJumps} jumps, and B reaches it in {secondJumps} jumps. Their first positive shared landing is {lcm}.`,
            },
            {
              first: x(i.first_number),
              second: x(i.second_number),
              firstJumps: x(c),
              secondJumps: x(l),
              lcm: x(a),
            },
          );
        return (0, D.jsxs)(`div`, {
          className: n(
            `text-token-text-primary flex h-full w-full flex-col overflow-hidden`,
            u
              ? `px-1 py-1`
              : `min-h-[308px] px-6 pt-4 pb-4 learning-block-wide-min-height-324 learning-block-wide-safe-spacing`,
          ),
          role: `img`,
          "aria-label": E,
          children: [
            u
              ? null
              : (0, D.jsxs)(`div`, {
                  "aria-hidden": !0,
                  className: `flex justify-center gap-6 text-xs`,
                  children: [
                    (0, D.jsxs)(`span`, {
                      className: `inline-flex items-center gap-2`,
                      children: [
                        (0, D.jsx)(`span`, {
                          className: `h-2 w-5 rounded-full`,
                          style: { backgroundColor: j },
                        }),
                        (0, D.jsx)(p, { latex: `A=${i.first_number}` }),
                      ],
                    }),
                    (0, D.jsxs)(`span`, {
                      className: `inline-flex items-center gap-2`,
                      children: [
                        (0, D.jsx)(`span`, {
                          className: `h-2 w-5 rounded-full`,
                          style: { backgroundColor: M },
                        }),
                        (0, D.jsx)(p, { latex: `B=${i.second_number}` }),
                      ],
                    }),
                  ],
                }),
            (0, D.jsx)(`div`, {
              className: `relative min-h-0 flex-1`,
              children: (0, D.jsxs)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                focusable: `false`,
                preserveAspectRatio: `xMidYMid meet`,
                viewBox: `0 0 ${te} ${m}`,
                children: [
                  (0, D.jsx)(ne, {
                    color: A,
                    from: { x: S, y: d },
                    to: { x: S, y: f },
                    variant: `guideDashed`,
                    opacity: 0.7,
                    strokeWidth: 1.5,
                  }),
                  (0, D.jsx)(ie, {
                    axisEndX: g,
                    axisStartX: h,
                    axisY: d,
                    min: 0,
                    max: a,
                    tickStep: i.first_number,
                    labelStep: Q(i.first_number, c),
                    showTickLabels: !u,
                    formatTick: x,
                    hopColor: j,
                    hops: T(o).map((e) => ({ ...e, color: j })),
                    markers: $(o, j, a),
                    valueInset: _,
                  }),
                  (0, D.jsx)(ie, {
                    axisEndX: g,
                    axisStartX: h,
                    axisY: f,
                    min: 0,
                    max: a,
                    tickStep: i.second_number,
                    labelStep: Q(i.second_number, l),
                    showTickLabels: !u,
                    formatTick: x,
                    hopColor: M,
                    hops: T(s).map((e) => ({ ...e, color: M })),
                    markers: $(s, M, a),
                    valueInset: _,
                  }),
                  u
                    ? (0, D.jsx)(`foreignObject`, {
                        height: q,
                        width: K,
                        x: S - K,
                        y: 4,
                        children: (0, D.jsx)(`div`, {
                          className: `flex h-full w-full items-center justify-center rounded-full text-[10px] font-semibold`,
                          style: {
                            backgroundColor: A,
                            color: `var(--learning-block-tooltip-text, var(--text-inverted-static))`,
                          },
                          children: b,
                        }),
                      })
                    : (0, D.jsx)(`foreignObject`, {
                        "data-lcm-endpoint-label": !0,
                        height: U,
                        width: H,
                        x: S - H - W,
                        y: ae,
                        children: (0, D.jsx)(`div`, {
                          className: `flex h-full w-full items-center justify-center rounded-full px-2 text-xs font-semibold`,
                          style: {
                            backgroundColor: A,
                            color: `var(--learning-block-tooltip-text, var(--text-inverted-static))`,
                          },
                          children: (0, D.jsx)(p, {
                            className: `whitespace-nowrap`,
                            latex: `${y(b)}=${a}`,
                          }),
                        }),
                      }),
                ],
              }),
            }),
          ],
        });
      }),
      (le = ({ values: e }) => {
        "use forget";
        let t = ee(),
          n = Z(e),
          i = C(n.first_number, n.second_number),
          a = i / n.first_number,
          o = i / n.second_number,
          s = t.formatMessage(Y);
        return (0, D.jsxs)(f, {
          children: [
            (0, D.jsx)(u, {
              content: `${y(s)}(${n.first_number},${n.second_number})=${i}`,
              format: `katex`,
            }),
            (0, D.jsx)(u, {
              children: (0, D.jsx)(r, {
                id: `learningBlock.lcm.jumpCountCaption`,
                defaultMessage: `{firstJumps, plural, one {# jump of {first}} other {# jumps of {first}}} and {secondJumps, plural, one {# jump of {second}} other {# jumps of {second}}} meet at {lcm}`,
                values: {
                  first: n.first_number,
                  firstJumps: a,
                  second: n.second_number,
                  secondJumps: o,
                  lcm: i,
                },
              }),
            }),
          ],
        });
      }),
      (ue = ({ values: e, setValues: t }) => {
        "use forget";
        let n = Z(e);
        return (0, D.jsx)(d, {
          screenReaderContent: (0, D.jsx)(r, {
            id: `learningBlock.lcm.controlsDescription`,
            defaultMessage: `Change A or B to redraw both complete multiple tracks through their first positive shared landing.`,
          }),
          children: (0, D.jsx)(h, {
            inputs: [
              {
                variable: `A`,
                min: O.min,
                max: O.max,
                step: 1,
                value: n.first_number,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  t(
                    { ...n, first_number: e },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `B`,
                min: k.min,
                max: k.max,
                step: 1,
                value: n.second_number,
                formatValueForInput: (e) => String(Math.round(e)),
                onChange: (e) =>
                  t(
                    { ...n, second_number: e },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
de();
export { le as LcmCaption, ue as LcmControls, ce as LcmVisualization };
//# sourceMappingURL=visualization-a88972002b81.js.map
