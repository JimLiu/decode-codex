import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as ee, t as te } from "./input-selector-group-55b516b8b3e2.js";
import { i as ne, r as f } from "./learning-block-stroke-9948196f3e51.js";
import {
  o as p,
  s as re,
  u as ie,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as m, t as ae } from "./type-bb80ea70b787.js";
var h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    (ae(),
      (h = m.parameters.first_outcome_count),
      (g = m.parameters.second_outcome_count),
      (_ = (e, t, n) =>
        Number.isFinite(e) ? Math.min(n, Math.max(t, Math.round(e))) : t),
      (v = (e, t) => (t === 0 ? Math.abs(e) : v(t, e % t))),
      (y = (e) => {
        switch (e) {
          case 0:
            return [`AA`];
          case 1:
            return [`AB`, `BA`];
          case 2:
            return [`AA`, `AB`, `BA`];
          case 3:
            return [`BB`];
        }
      }),
      (b = (e) => ({
        first_outcome_count: _(e.first_outcome_count, h.min, h.max),
        second_outcome_count: _(e.second_outcome_count, g.min, g.max),
        with_replacement: e.with_replacement === !0,
        event: _(e.event, 0, 3),
      })),
      (x = (e) => {
        let t = b(e),
          n = t.first_outcome_count,
          r = t.second_outcome_count,
          i = n + r,
          a = t.with_replacement ? i : i - 1,
          o = y(t.event),
          s = [
            [`AA`, n, t.with_replacement ? n : n - 1],
            [`AB`, n, r],
            [`BA`, r, n],
            [`BB`, r, t.with_replacement ? r : r - 1],
          ].map(([e, t, n]) => ({
            outcome: e,
            first: { numerator: t, denominator: i },
            second: { numerator: n, denominator: a },
            product: { numerator: t * n, denominator: i * a },
            selected: o.includes(e),
          })),
          c = s.filter((e) => e.selected),
          l = c.reduce((e, t) => e + t.product.numerator, 0),
          u = i * a,
          d = v(l, u);
        return {
          firstCount: n,
          secondCount: r,
          total: i,
          withReplacement: t.with_replacement,
          event: t.event,
          paths: s,
          selectedPaths: c,
          eventProbability: { numerator: l, denominator: u },
          eventReduced: { numerator: l / d, denominator: u / d },
        };
      }),
      (S = ({ numerator: e, denominator: t }) => `\\frac{${e}}{${t}}`),
      (C = (e, t) => {
        let n = e.selectedPaths
            .map((e) => `${S(e.first)}\\cdot${S(e.second)}`)
            .join(`+`),
          r = S(e.eventReduced),
          i =
            t ??
            (
              (100 * e.eventProbability.numerator) /
              e.eventProbability.denominator
            ).toFixed(1),
          a =
            (1e3 * e.eventProbability.numerator) %
              e.eventProbability.denominator ==
            0
              ? `=`
              : `\\approx`;
        return `P(${e.selectedPaths.map((e) => e.outcome).join(`\\cup `)})=${n}=${r}${a}${i}\\%`;
      }));
  }))();
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = `_diagram_fjefx_1`), (E = { diagram: T }));
  }))();
}
var O,
  k,
  A,
  j,
  M,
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
  X,
  Z,
  Q,
  $;
function oe() {
  return (oe = e(() => {
    (a(),
      t(),
      u(),
      ee(),
      o(),
      ie(),
      ne(),
      w(),
      D(),
      (O = r()),
      (k = d([
        { value: 1, label: `1` },
        { value: 0, label: `0` },
      ])),
      (A = d([
        { value: 0, label: `AA` },
        { value: 1, label: `AB ∪ BA` },
        { value: 2, label: `A ≥ 1` },
        { value: 3, label: `BB` },
      ])),
      (j = { width: 480, height: 210 }),
      (M = { x: 240, y: 20 }),
      (N = { x: 128, y: 99 }),
      (P = { x: 352, y: 99 }),
      (F = [
        { x: 38, y: 189 },
        { x: 186, y: 189 },
        { x: 294, y: 189 },
        { x: 442, y: 189 },
      ]),
      (I = `var(--learning-block-accent)`),
      (L = `var(--learning-block-accent-surface)`),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-secondary)`),
      (B = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (V = `var(--text-primary)`),
      (H = `var(--text-secondary)`),
      (U = (e, t) =>
        t
          ? e.formatMessage({
              id: `learningBlock.probabilityTree.replaceItem`,
              defaultMessage: `Replace`,
            })
          : e.formatMessage({
              id: `learningBlock.probabilityTree.keepItemOut`,
              defaultMessage: `Keep out`,
            })),
      (W = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.probabilityTree.twoA`,
              defaultMessage: `Two A (AA)`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.probabilityTree.oneEach`,
              defaultMessage: `One A and one B`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.probabilityTree.atLeastOneA`,
              defaultMessage: `At least one A`,
            });
          case 3:
            return e.formatMessage({
              id: `learningBlock.probabilityTree.twoB`,
              defaultMessage: `Two B (BB)`,
            });
        }
      }),
      (G = (e, t) => ({
        left: `${(100 * e) / j.width}%`,
        position: `absolute`,
        top: `${(100 * t) / j.height}%`,
        transform: `translate(-50%, -50%)`,
      })),
      (K = ({ denominator: e, numerator: t, selected: n, x: r, y: i }) =>
        (0, O.jsx)(re, {
          "aria-hidden": !0,
          contentClassName: n ? `font-semibold` : ``,
          contentStyle: { color: n ? V : H },
          contentVariant: `compact_math`,
          fill: B,
          latex: S({ numerator: t, denominator: e }),
          pointerHeight: 0,
          pointerSide: `bottom`,
          style: G(r, i),
        })),
      (q = ({ category: e, color: t, x: n, y: r }) =>
        (0, O.jsx)(p, {
          "aria-hidden": !0,
          bodyHeight: 24,
          bodyWidth: 30,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: t },
          fill: B,
          pointerHeight: 0,
          pointerSide: `bottom`,
          stroke: t,
          strokeWidth: 1.5,
          style: G(n, r),
          children: e,
        })),
      (J = ({ outcome: e, selected: t, x: n, y: r }) =>
        (0, O.jsx)(p, {
          "aria-hidden": !0,
          bodyHeight: 24,
          bodyWidth: 38,
          contentClassName: `text-xs font-semibold`,
          contentStyle: { color: t ? V : H },
          fill: t ? L : B,
          pointerHeight: 0,
          pointerSide: `bottom`,
          stroke: t ? I : `var(--border-heavy)`,
          strokeWidth: t ? 1.5 : 1,
          style: G(n, r),
          children: e,
        })),
      (Y = ({ color: e, direction: t, withReplacement: n, x: r, y: i }) => {
        let a = r + t * 34,
          o = i - 19;
        return (0, O.jsxs)(`g`, {
          "aria-hidden": !0,
          children: [
            (0, O.jsx)(`circle`, {
              cx: a,
              cy: o,
              fill: n ? e : B,
              fillOpacity: n ? 0.24 : 1,
              r: 6,
              stroke: e,
              strokeWidth: 1.5,
              vectorEffect: `non-scaling-stroke`,
            }),
            n
              ? (0, O.jsx)(f, {
                  from: { x: a - t * 8, y: o - 11 },
                  to: { x: r + t * 7, y: i - 14 },
                  color: e,
                  strokeWidth: 1.5,
                  variant: `roundedArrowAccent`,
                  vectorEffect: `non-scaling-stroke`,
                })
              : (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(f, {
                      from: { x: a - 4, y: o - 4 },
                      to: { x: a + 4, y: o + 4 },
                      color: e,
                      strokeWidth: 1.4,
                      variant: `solidAccent`,
                      vectorEffect: `non-scaling-stroke`,
                    }),
                    (0, O.jsx)(f, {
                      from: { x: a - 4, y: o + 4 },
                      to: { x: a + 4, y: o - 4 },
                      color: e,
                      strokeWidth: 1.4,
                      variant: `solidAccent`,
                      vectorEffect: `non-scaling-stroke`,
                    }),
                  ],
                }),
          ],
        });
      }),
      (X = ({ analysis: e, thumbnail: t }) => {
        let [n, r, i, a] = e.paths,
          o = n.selected || r.selected,
          s = i.selected || a.selected;
        return (0, O.jsxs)(`div`, {
          className: t
            ? `relative h-full w-full`
            : `${E.diagram} relative mx-auto w-full max-w-[660px]`,
          children: [
            (0, O.jsxs)(`svg`, {
              "aria-hidden": !0,
              className: `absolute inset-0 h-full w-full overflow-visible`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 ${j.width} ${j.height}`,
              children: [
                (0, O.jsx)(f, {
                  from: M,
                  to: N,
                  color: o ? I : R,
                  opacity: o ? 1 : 0.55,
                  strokeWidth: o ? 2.5 : 1.5,
                  variant: o ? `solidAccent` : `solidNeutral`,
                  vectorEffect: `non-scaling-stroke`,
                }),
                (0, O.jsx)(f, {
                  from: M,
                  to: P,
                  color: s ? I : z,
                  opacity: s ? 1 : 0.55,
                  strokeWidth: s ? 2.5 : 1.5,
                  variant: s ? `solidAccent` : `solidNeutral`,
                  vectorEffect: `non-scaling-stroke`,
                }),
                [n, r].map((e, t) =>
                  (0, O.jsx)(
                    f,
                    {
                      from: N,
                      to: F[t],
                      color: e.selected ? I : R,
                      opacity: e.selected ? 1 : 0.5,
                      strokeWidth: e.selected ? 2.5 : 1.5,
                      variant: e.selected ? `solidAccent` : `solidNeutral`,
                      vectorEffect: `non-scaling-stroke`,
                    },
                    e.outcome,
                  ),
                ),
                [i, a].map((e, t) =>
                  (0, O.jsx)(
                    f,
                    {
                      from: P,
                      to: F[t + 2],
                      color: e.selected ? I : z,
                      opacity: e.selected ? 1 : 0.5,
                      strokeWidth: e.selected ? 2.5 : 1.5,
                      variant: e.selected ? `solidAccent` : `solidNeutral`,
                      vectorEffect: `non-scaling-stroke`,
                    },
                    e.outcome,
                  ),
                ),
                (0, O.jsx)(`circle`, { cx: M.x, cy: M.y, fill: V, r: 4 }),
                F.map((n, r) =>
                  (0, O.jsx)(
                    `circle`,
                    {
                      cx: n.x,
                      cy: n.y,
                      fill: e.paths[r].selected ? I : B,
                      r: t ? 4 : 3.5,
                      stroke: e.paths[r].selected ? I : `var(--border-heavy)`,
                      strokeWidth: 1.5,
                      vectorEffect: `non-scaling-stroke`,
                    },
                    e.paths[r].outcome,
                  ),
                ),
                t
                  ? (0, O.jsxs)(O.Fragment, {
                      children: [
                        (0, O.jsx)(`circle`, {
                          cx: N.x,
                          cy: N.y,
                          fill: R,
                          r: 4,
                        }),
                        (0, O.jsx)(`circle`, {
                          cx: P.x,
                          cy: P.y,
                          fill: z,
                          r: 4,
                        }),
                      ],
                    })
                  : (0, O.jsxs)(O.Fragment, {
                      children: [
                        (0, O.jsx)(Y, {
                          color: R,
                          direction: 1,
                          withReplacement: e.withReplacement,
                          x: N.x,
                          y: N.y,
                        }),
                        (0, O.jsx)(Y, {
                          color: z,
                          direction: -1,
                          withReplacement: e.withReplacement,
                          x: P.x,
                          y: P.y,
                        }),
                      ],
                    }),
              ],
            }),
            !t &&
              (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(K, {
                    denominator: n.first.denominator,
                    numerator: n.first.numerator,
                    selected: o,
                    x: 178,
                    y: 48,
                  }),
                  (0, O.jsx)(K, {
                    denominator: a.first.denominator,
                    numerator: a.first.numerator,
                    selected: s,
                    x: 302,
                    y: 48,
                  }),
                  (0, O.jsx)(q, { category: `A`, color: R, x: 128, y: 99 }),
                  (0, O.jsx)(q, { category: `B`, color: z, x: 352, y: 99 }),
                  (0, O.jsx)(K, {
                    denominator: n.second.denominator,
                    numerator: n.second.numerator,
                    selected: n.selected,
                    x: 72,
                    y: 139,
                  }),
                  (0, O.jsx)(K, {
                    denominator: r.second.denominator,
                    numerator: r.second.numerator,
                    selected: r.selected,
                    x: 172,
                    y: 144,
                  }),
                  (0, O.jsx)(K, {
                    denominator: i.second.denominator,
                    numerator: i.second.numerator,
                    selected: i.selected,
                    x: 308,
                    y: 144,
                  }),
                  (0, O.jsx)(K, {
                    denominator: a.second.denominator,
                    numerator: a.second.numerator,
                    selected: a.selected,
                    x: 408,
                    y: 139,
                  }),
                  e.paths.map((e, t) =>
                    (0, O.jsx)(
                      J,
                      {
                        outcome: e.outcome,
                        selected: e.selected,
                        x: F[t].x,
                        y: F[t].y,
                      },
                      e.outcome,
                    ),
                  ),
                ],
              }),
          ],
        });
      }),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = x(e),
          a = t === `thumbnail`,
          o = U(r, i.withReplacement),
          s = W(r, i.event),
          c = r.formatMessage(
            {
              id: `learningBlock.probabilityTree.visualizationAria`,
              defaultMessage: `Probability tree for two draws. Sampling: {mode}. Category A has {firstCount, plural, one {{first} item} other {{first} items}} and category B has {secondCount, plural, one {{second} item} other {{second} items}}. The selected event is {event}. Its contributing ordered outcomes are {outcomes}, with probability {numerator} out of {denominator}.`,
            },
            {
              mode: o,
              first: r.formatNumber(i.firstCount),
              firstCount: i.firstCount,
              second: r.formatNumber(i.secondCount),
              secondCount: i.secondCount,
              event: s,
              outcomes: i.selectedPaths.map((e) => e.outcome).join(`, `),
              numerator: r.formatNumber(i.eventReduced.numerator),
              denominator: r.formatNumber(i.eventReduced.denominator),
            },
          );
        return a
          ? (0, O.jsx)(`div`, {
              "aria-label": c,
              className: `text-token-text-primary flex h-full w-full items-center justify-center px-3 pb-3`,
              role: `img`,
              children: (0, O.jsx)(X, { analysis: i, thumbnail: !0 }),
            })
          : (0, O.jsx)(`div`, {
              "aria-label": c,
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              children: (0, O.jsxs)(`div`, {
                className: `flex min-h-0 w-full max-w-[660px] flex-col gap-3`,
                children: [
                  (0, O.jsxs)(`div`, {
                    className: `text-token-text-secondary flex min-h-5 flex-wrap items-center justify-center gap-x-6 gap-y-1 text-center text-xs font-semibold`,
                    children: [
                      (0, O.jsx)(`span`, {
                        children: r.formatMessage(
                          {
                            id: `learningBlock.probabilityTree.firstDraw`,
                            defaultMessage: `Draw 1 · A: {first} · B: {second}`,
                          },
                          {
                            first: r.formatNumber(i.firstCount),
                            second: r.formatNumber(i.secondCount),
                          },
                        ),
                      }),
                      (0, O.jsx)(`span`, {
                        children: r.formatMessage(
                          {
                            id: `learningBlock.probabilityTree.secondDraw`,
                            defaultMessage: `Draw 2 · {mode}`,
                          },
                          { mode: o },
                        ),
                      }),
                    ],
                  }),
                  (0, O.jsx)(X, { analysis: i, thumbnail: !1 }),
                ],
              }),
            });
      }),
      (Q = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = x(e),
          o = k.map((e) => ({ ...e, label: U(r, e.value === 1) })),
          s = A.map((e) => ({ ...e, ariaLabel: W(r, e.value) }));
        return (0, O.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.probabilityTree.instructions`,
            defaultMessage: `Choose whether the first item is returned or kept out, then choose an event to highlight every contributing path and add their probabilities.`,
          }),
          children: (0, O.jsx)(te, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: +!!a.withReplacement,
                options: o,
                showValueInput: !1,
                variable: r.formatMessage({
                  id: `learningBlock.probabilityTree.replacementControl`,
                  defaultMessage: `Sampling`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.probabilityTree.replacementAria`,
                  defaultMessage: `Choose sampling mode`,
                }),
                onChange: (n) =>
                  t(
                    { ...e, with_replacement: n === 1 },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 3,
                step: 1,
                value: a.event,
                options: s,
                showValueInput: !1,
                variable: r.formatMessage({
                  id: `learningBlock.probabilityTree.eventControl`,
                  defaultMessage: `Event`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.probabilityTree.eventAria`,
                  defaultMessage: `Choose compound event`,
                }),
                onChange: (n) =>
                  t(
                    { ...e, event: Math.round(n) },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      ($ = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = x(e),
          i = t.formatNumber(
            (100 * r.eventProbability.numerator) /
              r.eventProbability.denominator,
            { maximumFractionDigits: 1, minimumFractionDigits: 1 },
          );
        return (0, O.jsx)(l, {
          reserveLines: 2,
          children: (0, O.jsx)(s, { content: C(r, i), format: `katex` }),
        });
      }));
  }))();
}
oe();
export {
  $ as ProbabilityTreeCaption,
  Q as ProbabilityTreeControls,
  Z as ProbabilityTreeVisualization,
};
//# sourceMappingURL=visualization-ca47d4d0c508.js.map
