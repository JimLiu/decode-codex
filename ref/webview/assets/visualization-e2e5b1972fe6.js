import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { a as m, i as h, t as g } from "./format-number-input-b026fe0339b2.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, r as S, t as C } from "./button-a9047f567576.js";
import {
  i as w,
  n as T,
  r as E,
  t as D,
} from "./learning-block-number-line-64155ee3d041.js";
import { a as ee, n as te, r as O, t as k } from "./model-5a0d6a0ec95c.js";
var A, j, M, N;
function P() {
  return (P = e(() => {
    ((A = `_visualization_1hzp8_1`),
      (j = `_wideNumberLine_1hzp8_5`),
      (M = `_compactNumberLine_1hzp8_10`),
      (N = { visualization: A, wideNumberLine: j, compactNumberLine: M }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      o(),
      i(),
      S(),
      u(),
      _(),
      h(),
      E(),
      y(),
      ee(),
      P(),
      (F = s()),
      (I = k.start.min + k.step.min),
      (L = k.stop.max + k.step.max),
      ({ axisY: R, hopBaselineOffset: z, hopHeight: B, valueInset: V } = D),
      (H = `var(--learning-block-color-primary)`),
      (U = `var(--learning-block-accent)`),
      (W = `var(--learning-block-color-companion)`),
      (G = (e, t) => g(e, t, { maximumFractionDigits: 0, useGrouping: !1 })),
      (K = {
        start: t({
          id: `learningBlock.pythonRangeForLoop.control.start`,
          defaultMessage: `start`,
        }),
        stop: t({
          id: `learningBlock.pythonRangeForLoop.control.stop`,
          defaultMessage: `stop`,
        }),
        step: t({
          id: `learningBlock.pythonRangeForLoop.control.step`,
          defaultMessage: `step`,
        }),
      }),
      (q = {
        start: t({
          id: `learningBlock.pythonRangeForLoop.control.start.aria`,
          defaultMessage: `Range start`,
        }),
        stop: t({
          id: `learningBlock.pythonRangeForLoop.control.stop.aria`,
          defaultMessage: `Range stop`,
        }),
        step: t({
          id: `learningBlock.pythonRangeForLoop.control.step.aria`,
          defaultMessage: `Range step`,
        }),
      }),
      (J = ({ values: e, setValues: t }) => {
        let n = a(),
          i = O(e),
          o = (e, n) =>
            t(
              (t) => ({ ...t, [e]: n, trace: 0 }),
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            ),
          s = [`start`, `stop`, `step`].map((e) => ({
            min: k[e].min,
            max: k[e].max,
            step: 1,
            value: i.values[e],
            variable: n.formatMessage(K[e]),
            ariaLabel: n.formatMessage(q[e]),
            ariaValueText: G(n, i.values[e]),
            formatValueForInput: (e) => G(n, e),
            parseInputValue: (e) => m(n, e),
            onChange: (t) => o(e, t),
          })),
          l = i.sequence.length > 0,
          u = l && i.values.trace === i.sequence.length;
        return (0, F.jsxs)(f, {
          screenReaderContent: (0, F.jsx)(r, {
            id: `learningBlock.pythonRangeForLoop.controlsDescription`,
            defaultMessage: `Change start, stop, or step, then advance one loop iteration at a time.`,
          }),
          children: [
            (0, F.jsx)(v, { inputs: s }),
            (0, F.jsx)(x, {
              children: (0, F.jsx)(C, {
                disabled: !l,
                onClick: () =>
                  t(te, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED),
                children: u
                  ? (0, F.jsx)(r, {
                      id: `learningBlock.pythonRangeForLoop.restart`,
                      defaultMessage: `Restart trace`,
                    })
                  : (0, F.jsx)(r, {
                      id: `learningBlock.pythonRangeForLoop.advance`,
                      defaultMessage: `Run next iteration`,
                    }),
              }),
            }),
          ],
        });
      }),
      (Y = ({ values: e }) => {
        let t = O(e),
          { stop: n, trace: i } = t.values,
          a = t.sequence.length,
          o;
        return (
          (o = t.invalid
            ? (0, F.jsx)(r, {
                id: `learningBlock.pythonRangeForLoop.caption.invalid`,
                defaultMessage: `Step 0 raises ValueError; the loop never starts`,
              })
            : t.emptyReason === `equal`
              ? (0, F.jsx)(r, {
                  id: `learningBlock.pythonRangeForLoop.caption.equal`,
                  defaultMessage: `Start equals the excluded stop; 0 body runs`,
                })
              : t.emptyReason === `direction`
                ? (0, F.jsx)(r, {
                    id: `learningBlock.pythonRangeForLoop.caption.empty`,
                    defaultMessage: `Step points away from stop; 0 body runs`,
                  })
                : i > 0 && t.current !== null
                  ? (0, F.jsx)(r, {
                      id: `learningBlock.pythonRangeForLoop.caption.active`,
                      defaultMessage: `Iteration {iteration}: i = {value}`,
                      values: { iteration: i, value: t.current },
                    })
                  : t.nextCandidate === n
                    ? (0, F.jsx)(r, {
                        id: `learningBlock.pythonRangeForLoop.caption.readyExact`,
                        defaultMessage: `{count, plural, one {# body run} other {# body runs}}; stop {stop} is excluded`,
                        values: { count: a, stop: n },
                      })
                    : (0, F.jsx)(r, {
                        id: `learningBlock.pythonRangeForLoop.caption.readyPast`,
                        defaultMessage: `{count, plural, one {# body run} other {# body runs}}; next {next} passes stop {stop}`,
                        values: { count: a, next: t.nextCandidate, stop: n },
                      })),
          (0, F.jsx)(p, {
            reserveLines: 2,
            children: (0, F.jsx)(d, { children: o }),
          })
        );
      }),
      (X = ({ ariaLabel: e, sequence: t, start: n, step: r, stop: i }) => {
        let a = Math.min(4, t.length),
          o = Math.max(2, a + 1),
          s = r < 0 || (r === 0 && n > i),
          c = n === i,
          l = (e) => (s ? 88 - (e / (o - 1)) * 76 : 12 + (e / (o - 1)) * 76),
          u = l(0),
          d = c ? u : l(o - 1),
          f = l(Math.max(0, a - 1));
        return (0, F.jsx)(`div`, {
          "aria-label": e,
          className: `flex h-full w-full items-center justify-center`,
          role: `img`,
          children: (0, F.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            preserveAspectRatio: `xMidYMid meet`,
            viewBox: `0 0 100 80`,
            children: [
              (0, F.jsx)(b, {
                color: `var(--text-secondary)`,
                path: `M 8 51 L 92 51`,
                strokeWidth: 2,
                variant: `solidNeutral`,
              }),
              Array.from({ length: Math.max(0, a - 1) }, (e, t) => {
                let n = l(t),
                  r = l(t + 1),
                  i = (n + r) / 2;
                return (0, F.jsx)(
                  b,
                  {
                    color: H,
                    path: `M ${n} 43 Q ${i} 19 ${r} 43`,
                    strokeWidth: 2.5,
                    variant: `solidNeutral`,
                  },
                  `thumbnail-hop-${t}`,
                );
              }),
              a > 0
                ? (0, F.jsx)(b, {
                    color: W,
                    dashArray: `3 3`,
                    endTangent: {
                      from: { x: (f + d) / 2, y: 24 },
                      to: { x: d, y: 43 },
                    },
                    path: `M ${f} 43 Q ${(f + d) / 2} 19 ${d} 43`,
                    strokeWidth: 2.5,
                    variant: `roundedArrowAccent`,
                  })
                : null,
              Array.from({ length: a }, (e, t) =>
                (0, F.jsx)(
                  `circle`,
                  {
                    cx: l(t),
                    cy: 51,
                    fill: H,
                    r: 4.5,
                    stroke: `var(--bg-primary)`,
                    strokeWidth: 1.5,
                  },
                  `thumbnail-value-${t}`,
                ),
              ),
              a === 0 && !c
                ? (0, F.jsx)(`circle`, {
                    cx: u,
                    cy: 51,
                    fill: `var(--bg-primary)`,
                    r: 4.5,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: 1.5,
                  })
                : null,
              (0, F.jsx)(`circle`, {
                cx: d,
                cy: 51,
                fill: `var(--bg-primary)`,
                r: 5.5,
                stroke: W,
                strokeWidth: 2,
              }),
              (0, F.jsx)(b, {
                color: W,
                path: `M ${d - 3} 48 L ${d + 3} 54 M ${d + 3} 48 L ${d - 3} 54`,
                strokeWidth: 1.5,
                variant: `solidNeutral`,
              }),
            ],
          }),
        });
      }),
      (Z = ({
        className: e,
        formatTick: t,
        markers: r,
        nextCandidate: i,
        sequence: a,
        stop: o,
        wide: s,
      }) => {
        let c = s ? 704 : D.width,
          l = D.axisStartX,
          u = c - l,
          d = (e) =>
            w({
              axisEndX: u,
              axisStartX: l,
              max: L,
              min: I,
              value: e,
              valueInset: V,
            }),
          f = a.at(-1) ?? null,
          p = f === null ? null : d(f),
          m = i === null ? null : d(i),
          h = R - z,
          g = d(o);
        return (0, F.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: n(`mt-1 h-auto w-full shrink-0`, e),
          preserveAspectRatio: `xMidYMid meet`,
          viewBox: `0 112 ${c} 112`,
          children: [
            (0, F.jsx)(T, {
              axisEndX: u,
              axisStartX: l,
              formatTick: t,
              hops: a
                .slice(1)
                .map((e, t) => ({ from: a[t] ?? e, to: e, color: H })),
              labelEndX: c,
              labelStep: s ? 2 : 4,
              markers: r,
              max: L,
              min: I,
              tickStep: s ? 1 : 2,
              valueInset: V,
            }),
            p !== null && m !== null
              ? (0, F.jsx)(b, {
                  color: W,
                  dashArray: `4 4`,
                  endTangent: {
                    from: { x: (p + m) / 2, y: h - B },
                    to: { x: m, y: h },
                  },
                  path: `M ${p} ${h} Q ${(p + m) / 2} ${h - B} ${m} ${h}`,
                  strokeWidth: 2,
                  variant: `roundedArrowAccent`,
                })
              : null,
            (0, F.jsx)(b, {
              color: W,
              path: `M ${g - 3} ${R - 3} L ${g + 3} ${R + 3} M ${g + 3} ${R - 3} L ${g - 3} ${R + 3}`,
              strokeWidth: 1.5,
              variant: `solidNeutral`,
            }),
          ],
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        let i = a(),
          o = O(e),
          { start: s, step: c, stop: l, trace: u } = o.values,
          { nextCandidate: d, sequence: f } = o,
          p = c < 0 || (c === 0 && s > l),
          m = p ? `after` : `before`,
          h = p ? `before` : `after`,
          g = i.formatMessage({
            id: `learningBlock.pythonRangeForLoop.start`,
            defaultMessage: `start`,
          }),
          _ = i.formatMessage({
            id: `learningBlock.pythonRangeForLoop.stopExcluded`,
            defaultMessage: `stop ×`,
          }),
          v = i.formatMessage({
            id: `learningBlock.pythonRangeForLoop.startEqualsStop`,
            defaultMessage: `start = stop ×`,
          }),
          y =
            f.length > 0
              ? i.formatList(
                  f.map((e) => G(i, e)),
                  { type: `conjunction` },
                )
              : i.formatMessage({
                  id: `learningBlock.pythonRangeForLoop.sequence.empty`,
                  defaultMessage: `none`,
                }),
          b = o.invalid
            ? i.formatMessage(
                {
                  id: `learningBlock.pythonRangeForLoop.visual.invalid.aria`,
                  defaultMessage: `Python range({start}, {stop}, {step}). Step 0 is invalid and the loop does not run.`,
                },
                { start: s, stop: l, step: c },
              )
            : f.length === 0
              ? i.formatMessage(
                  {
                    id: `learningBlock.pythonRangeForLoop.visual.empty.aria`,
                    defaultMessage: `Python range({start}, {stop}, {step}) is empty. The loop runs 0 times.`,
                  },
                  { start: s, stop: l, step: c },
                )
              : i.formatMessage(
                  {
                    id: `learningBlock.pythonRangeForLoop.visual.aria`,
                    defaultMessage: `Python range({start}, {stop}, {step}). Values in order: {sequence}. Next value {next} reaches or passes excluded stop {stop}. {count, plural, one {# loop iteration} other {# loop iterations}}.`,
                  },
                  {
                    count: f.length,
                    next: d,
                    sequence: y,
                    start: s,
                    step: c,
                    stop: l,
                  },
                );
        if (t === `thumbnail`)
          return (0, F.jsx)(X, {
            ariaLabel: b,
            sequence: f,
            start: s,
            step: c,
            stop: l,
          });
        let x =
            o.emptyReason === `equal`
              ? [
                  {
                    value: s,
                    color: W,
                    kind: `open`,
                    label: v,
                    labelPlacement: `center`,
                  },
                ]
              : [
                  ...f.map((e, t) => ({
                    value: e,
                    color: t === u - 1 ? U : H,
                    ...(t === 0 ? { label: g, labelPlacement: m } : {}),
                  })),
                  ...(f.length === 0
                    ? [
                        {
                          value: s,
                          color: `var(--text-secondary)`,
                          kind: `open`,
                          label: g,
                          labelPlacement: m,
                        },
                      ]
                    : []),
                  {
                    value: l,
                    color: W,
                    kind: `open`,
                    label: _,
                    labelPlacement: h,
                  },
                  ...(d !== null && d !== l
                    ? [{ value: d, color: W, kind: `open` }]
                    : []),
                ],
          S = Math.min(f.length, 7);
        return (0, F.jsxs)(`div`, {
          "aria-label": b,
          "data-learning-block-wide-width": `full`,
          className: n(
            N.visualization,
            `text-token-text-primary mx-auto flex h-full min-h-0 w-full flex-col items-center justify-center px-6 pb-4`,
          ),
          role: `img`,
          children: [
            (0, F.jsxs)(`div`, {
              className: `flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-center text-xs font-semibold`,
              children: [
                (0, F.jsxs)(`span`, {
                  children: [
                    `for i in range(`,
                    G(i, s),
                    `,`,
                    ` `,
                    G(i, l),
                    `, `,
                    G(i, c),
                    `):`,
                  ],
                }),
                (0, F.jsx)(`span`, {
                  className: `text-token-text-secondary`,
                  children: `print(i)`,
                }),
              ],
            }),
            (0, F.jsx)(Z, {
              className: N.compactNumberLine,
              formatTick: (e) => G(i, e),
              markers: x,
              nextCandidate: d,
              sequence: f,
              stop: l,
              wide: !1,
            }),
            (0, F.jsx)(Z, {
              className: N.wideNumberLine,
              formatTick: (e) => G(i, e),
              markers: x,
              nextCandidate: d,
              sequence: f,
              stop: l,
              wide: !0,
            }),
            f.length > 0
              ? (0, F.jsxs)(`div`, {
                  className: `mt-1 flex min-h-[56px] w-full max-w-2xl flex-col items-center gap-1`,
                  children: [
                    (0, F.jsx)(`span`, {
                      className: `text-token-text-secondary text-center text-xs`,
                      children: (0, F.jsx)(r, {
                        id: `learningBlock.pythonRangeForLoop.traceHeading`,
                        defaultMessage: `iteration → print(i)`,
                      }),
                    }),
                    (0, F.jsx)(`div`, {
                      className: `grid w-full items-center gap-x-1 gap-y-1 text-center text-xs`,
                      style: {
                        gridTemplateColumns: `repeat(${S}, minmax(0, 1fr))`,
                      },
                      children: f.map((e, t) => {
                        let r = t === u - 1,
                          a = t < u;
                        return (0, F.jsxs)(
                          `span`,
                          {
                            className: n(
                              `flex min-w-0 items-center justify-center gap-0.5 rounded-full px-1 py-0.5 whitespace-nowrap`,
                              r &&
                                `bg-[var(--learning-block-accent-surface)] font-semibold ring-1 ring-[var(--learning-block-accent)]`,
                              a && `text-token-text-primary`,
                              !a && `text-token-text-secondary`,
                            ),
                            children: [
                              (0, F.jsx)(`span`, { children: G(i, t + 1) }),
                              (0, F.jsx)(`span`, {
                                "aria-hidden": `true`,
                                className: `text-token-text-tertiary`,
                                children: `→`,
                              }),
                              (0, F.jsx)(`span`, {
                                className: n(
                                  a &&
                                    `text-[var(--learning-block-color-primary)]`,
                                ),
                                children: G(i, e),
                              }),
                            ],
                          },
                          `trace-${t}-${e}`,
                        );
                      }),
                    }),
                  ],
                })
              : null,
          ],
        });
      }));
  }))();
}
$();
export {
  Y as PythonRangeForLoopCaption,
  J as PythonRangeForLoopControls,
  Q as PythonRangeForLoopVisualization,
};
//# sourceMappingURL=visualization-e2e5b1972fe6.js.map
