import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as b,
  t as x,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as S, t as C } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as w,
  c as T,
  d as E,
  i as D,
  l as O,
  n as k,
  o as A,
  r as j,
  s as M,
  t as N,
  u as P,
} from "./model-761532c576d5.js";
var F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (s(),
      r(),
      x(),
      c(),
      m(),
      g(),
      f(),
      v(),
      S(),
      A(),
      (F = a()),
      (I = h([
        { value: 0, label: `Symmetric` },
        { value: 1, label: `Unequal sides` },
        { value: 2, label: `Fractional mean` },
        { value: 3, label: `Distant value` },
      ])),
      (L = {
        left: `var(--learning-block-color-primary)`,
        right: `var(--learning-block-color-companion)`,
        mean: `var(--text-secondary)`,
        center: `var(--text-tertiary)`,
        ruler: `var(--text-secondary)`,
      }),
      (R = (e, t) =>
        p(e, Math.abs(t) < 1e-7 ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (z = (e) => Math.abs(e - Math.round(e * 100) / 100) > 1e-7),
      (B = (e, t) => `${z(t) ? `≈ ` : ``}${R(e, t)}`),
      (V = ({ values: e, setValues: r }) => {
        "use forget";
        let a = i(),
          s = O(e),
          c = I.map((e) => ({
            ...e,
            label: a.formatMessage(
              [
                t({
                  id: `learningBlock.meanAsBalancePoint.symmetric`,
                  defaultMessage: `Symmetric`,
                }),
                t({
                  id: `learningBlock.meanAsBalancePoint.unequalSides`,
                  defaultMessage: `Unequal sides`,
                }),
                t({
                  id: `learningBlock.meanAsBalancePoint.fractionalMean`,
                  defaultMessage: `Fractional mean`,
                }),
                t({
                  id: `learningBlock.meanAsBalancePoint.distantValue`,
                  defaultMessage: `Distant value`,
                }),
              ][e.value],
            ),
          }));
        return (0, F.jsx)(u, {
          screenReaderContent: (0, F.jsx)(n, {
            id: `learningBlock.meanAsBalancePoint.controlsHelp`,
            defaultMessage: `Choose a data set, then drag a dot or use its arrow keys to move an observation. Drag the trial balance point to compare unequal distance totals.`,
          }),
          children: (0, F.jsx)(_, {
            inputs: [
              {
                min: 0,
                max: N.length - 1,
                step: 1,
                value: s.example,
                options: c,
                ariaLabel: a.formatMessage({
                  id: `learningBlock.meanAsBalancePoint.dataSet`,
                  defaultMessage: `Data set`,
                }),
                onChange: (e) =>
                  r(T(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = O(e),
          r = w(n),
          a = k(r),
          o = D(r, a),
          s = D(r, n.candidate),
          c = M(r, n.candidate)
            ? t.formatMessage(
                {
                  id: `learningBlock.meanAsBalancePoint.balancedCaption`,
                  defaultMessage: `Mean {mean} · {total} distance units on each side`,
                },
                { mean: B(t, a), total: B(t, o.left) },
              )
            : t.formatMessage(
                {
                  id: `learningBlock.meanAsBalancePoint.trialCaption`,
                  defaultMessage: `Trial {trial}: left {left} ≠ right {right} · mean {mean}`,
                },
                {
                  trial: R(t, n.candidate),
                  left: B(t, s.left),
                  right: B(t, s.right),
                  mean: B(t, a),
                },
              );
        return (0, F.jsx)(d, {
          reserveLines: 2,
          children: (0, F.jsx)(l, { content: c }),
        });
      }),
      (U = ({ values: e, setValues: t, presentationMode: n = `standard` }) => {
        "use forget";
        let r = i(),
          a = O(e),
          o = w(a),
          s = k(o),
          c = D(o, s),
          l = D(o, a.candidate),
          u = M(o, a.candidate),
          d = n === `thumbnail`,
          { isWideLayout: f, visualizationRef: p } = b({
            disabled: n === `thumbnail`,
            minWidth: 448,
          }),
          m = d ? s : a.candidate,
          h = (e, t) => L[j(e, t)],
          g = new Map(),
          _ = o.map((e, t) => {
            let n = g.get(e) ?? 0;
            return (
              g.set(e, n + 1),
              {
                x: e,
                y: 0.54 + n * 0.42,
                style: `handle`,
                draggable: !d,
                keyboardStep: 0.1,
                appearance: {
                  fill: h(e, m),
                  stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                  strokeWidth: d ? 2.2 : 2,
                  radius: d ? 7.5 : 6.5,
                },
                ...(d
                  ? {}
                  : {
                      ariaLabel: r.formatMessage(
                        {
                          id: `learningBlock.meanAsBalancePoint.observationAria`,
                          defaultMessage: `Observation {index}, value {value}. Use left and right arrow keys to move it.`,
                        },
                        { index: t + 1, value: R(r, e) },
                      ),
                    }),
              }
            );
          }),
          v = {
            x: s,
            y: -0.95,
            label: d
              ? void 0
              : r.formatMessage(
                  {
                    id: `learningBlock.meanAsBalancePoint.meanLabel`,
                    defaultMessage: `mean {value}`,
                  },
                  { value: B(r, s) },
                ),
            labelPosition: `below`,
            labelStyle: `derived_pill`,
            labelPillColorOverride: {
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: `var(--border-heavy)`,
              text: `var(--text-primary)`,
            },
            appearance: {
              fill: L.mean,
              stroke: L.mean,
              strokeWidth: 1,
              radius: d ? 6 : 5,
            },
          },
          x = {
            x: a.candidate,
            y: -2.48,
            style: `handle`,
            draggable: !0,
            keyboardStep: 0.1,
            appearance: {
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: u ? `var(--learning-block-accent)` : L.ruler,
              strokeWidth: 2,
              radius: 5,
            },
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.meanAsBalancePoint.trialAria`,
                defaultMessage: `Trial balance point {value}. Use left and right arrow keys to compare its distance totals.`,
              },
              { value: B(r, a.candidate) },
            ),
          },
          S = [
            {
              id: `mean-guide`,
              kind: `guide`,
              from: { x: s, y: d ? -0.78 : -0.86 },
              to: { x: s, y: d ? 2.25 : 3.3 },
              stroke: L.mean,
              strokeWidth: d ? 2.1 : 1.65,
              opacity: 0.92,
              strokeDasharray: `4 3`,
            },
            ...o.flatMap((e, t) => {
              let n = d
                  ? 1.42 + t * 0.16
                  : f
                    ? 1.45 + t * 0.32
                    : 1.12 + t * 0.35,
                r = h(e, m);
              return [
                ...(j(e, m) === `center`
                  ? []
                  : [
                      {
                        id: `distance-${t}`,
                        kind: `measurement`,
                        from: { x: e, y: n },
                        to: { x: m, y: n },
                        endMarker: `arrow`,
                        stroke: r,
                        strokeWidth: d ? 1.9 : 1.75,
                        opacity: 0.96,
                      },
                    ]),
                {
                  id: `link-${t}`,
                  kind: `guide`,
                  from: { x: e, y: _[t].y + 0.13 },
                  to: { x: e, y: n },
                  stroke: r,
                  strokeWidth: d ? 1.1 : 1,
                  opacity: 0.52,
                  strokeDasharray: d ? `2 2` : `3 2`,
                },
              ];
            }),
          ],
          T = d
            ? r.formatMessage(
                {
                  id: `learningBlock.meanAsBalancePoint.thumbnailAria`,
                  defaultMessage: `Dot plot with {count, plural, one {# observation} other {# observations}} balanced at mean {mean}; each side contributes {total} distance units.`,
                },
                { count: o.length, mean: B(r, s), total: B(r, c.left) },
              )
            : u
              ? r.formatMessage(
                  {
                    id: `learningBlock.meanAsBalancePoint.visualizationBalancedAria`,
                    defaultMessage: `Dot plot with {count, plural, one {# observation} other {# observations}} balanced at mean {mean}. The {leftCount, plural, one {# observation} other {# observations}} below contribute {left} distance units and the {rightCount} above contribute {right}.`,
                  },
                  {
                    count: o.length,
                    mean: B(r, s),
                    leftCount: c.leftCount,
                    rightCount: c.rightCount,
                    left: B(r, c.left),
                    right: B(r, c.right),
                  },
                )
              : r.formatMessage(
                  {
                    id: `learningBlock.meanAsBalancePoint.visualizationTrialAria`,
                    defaultMessage: `Dot plot with {count, plural, one {# observation} other {# observations}} and mean {mean}. Trial balance point {trial} has {leftCount, plural, one {# observation} other {# observations}} to its left contributing {left} distance units and {rightCount} to its right contributing {right}; the totals do not balance.`,
                  },
                  {
                    count: o.length,
                    mean: B(r, s),
                    trial: B(r, a.candidate),
                    leftCount: l.leftCount,
                    rightCount: l.rightCount,
                    left: B(r, l.left),
                    right: B(r, l.right),
                  },
                );
        return (0, F.jsx)(y, {
          containerRef: p,
          viewport: {
            mode: `bounds`,
            bounds: {
              xMin: 1,
              xMax: 12,
              yMin: d ? -1.08 : -3.08,
              yMax: d ? 2.82 : f ? 3.75 : 3.78,
            },
            paddingUnits: 0,
            equalScale: !1,
          },
          segments: S,
          points: d ? [..._, v] : [..._, v, x],
          showCoordinateTooltip: !1,
          annotations: d
            ? []
            : [
                {
                  kind: `frameLabel`,
                  anchor: `top-center`,
                  label: r.formatMessage({
                    id: `learningBlock.meanAsBalancePoint.dragInstruction`,
                    defaultMessage: `Drag a dot or the trial point`,
                  }),
                  labelStyle: `foreground_text`,
                  offsetPx: 10,
                },
              ],
          onDragPoint: d
            ? void 0
            : C(t, (e, t, n) =>
                e < o.length
                  ? E(a, e, n.x)
                  : e === o.length + 1
                    ? P(a, n.x)
                    : null,
              ),
          presentationMode: n,
          wideLayoutWidth: d ? void 0 : `full`,
          ariaLabel: T,
        });
      }));
  }))();
}
W();
export {
  H as MeanAsBalancePointCaption,
  V as MeanAsBalancePointControls,
  U as MeanAsBalancePointVisualization,
};
//# sourceMappingURL=visualization-5f47515c9486.js.map
