import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { o as c, r as l } from "./input-selector-0899bf1ff342.js";
import { n as u, r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { a as p, t as m } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as h,
  t as g,
} from "./math-block-coordinate-plane-thumbnail-ec6247d2f0cf.js";
import { a as _, i as v, r as y } from "./model-8bc3f47e8528.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (t(),
      i(),
      c(),
      d(),
      p(),
      h(),
      v(),
      (b = r()),
      (x = l([
        { value: 1, label: `±1σ` },
        { value: 2, label: `±2σ` },
        { value: 3, label: `±3σ` },
      ])),
      (S = 3.65),
      (C = 180),
      (w = 80),
      (T = [1.13, 1.37, 1.61]),
      (E = [68, 95, 99.7]),
      (D = [`μ−3σ`, `μ−2σ`, `μ−σ`, `μ`, `μ+σ`, `μ+2σ`, `μ+3σ`]),
      (O = (e) => Math.exp(-0.5 * e * e)),
      (k = Array.from({ length: 181 }, (e, t) => {
        let n = -3.65 + (2 * S * t) / C;
        return { x: n, y: O(n) };
      })),
      (A = (e, t) => ({
        points: [
          { x: e, y: 0 },
          ...Array.from({ length: 81 }, (n, r) => {
            let i = e + ((t - e) * r) / w;
            return { x: i, y: O(i) };
          }),
          { x: t, y: 0 },
        ],
      })),
      (j = (e, t) =>
        e.formatNumber(t, { maximumFractionDigits: 3, useGrouping: !0 })),
      (M = (e, t) =>
        e.formatNumber(t / 100, {
          style: `percent`,
          maximumFractionDigits: t % 1 == 0 ? 0 : 2,
        })),
      (N = (e, t, n, r = !1) => ({
        from: { x: e - 0.015, y: t },
        to: { x: e + 0.015, y: t },
        label: n,
        labelPlacement: `below`,
        labelOffsetPx: 0,
        labelStyle: r ? `foreground_text` : `background_text`,
        stroke: `transparent`,
        opacity: 0,
      })),
      (P = ({ presentationMode: e, values: t }) => {
        let r = n(),
          i = y(t),
          a = e === `thumbnail`,
          o = M(r, i.central),
          s = M(r, i.tail),
          c = i.boundaries.map((e) => j(r, e.value)),
          l = c.some((e) => e.length > 5),
          u = i.boundaries.map((e) => j(r, e.value)).join(`, `),
          d = r.formatMessage(
            {
              id: `learningBlock.empiricalRule.visualizationDescription`,
              defaultMessage: `Bell-shaped normal distribution centered at {mean}. About {central} of values are between {lower} and {upper}, within {interval, plural, one {# standard deviation} other {# standard deviations}}. About {tail} is in each outside tail. The seven boundaries from left to right are {boundaries}.`,
            },
            {
              boundaries: u,
              central: o,
              interval: i.interval,
              lower: j(r, i.lower),
              mean: j(r, i.mean),
              tail: s,
              upper: j(r, i.upper),
            },
          ),
          f = [
            {
              ...A(-i.interval, i.interval),
              fill: `var(--learning-block-accent-surface)`,
              opacity: 1,
            },
            {
              ...A(-3.65, -i.interval),
              fill: `var(--learning-block-color-secondary)`,
              opacity: a ? 0.2 : 0.14,
            },
            {
              ...A(i.interval, S),
              fill: `var(--learning-block-color-secondary)`,
              opacity: a ? 0.2 : 0.14,
            },
            ...(a
              ? [
                  {
                    ...A(-1, 1),
                    fill: `var(--learning-block-accent-surface)`,
                    opacity: 0.85,
                  },
                ]
              : []),
          ],
          p = [
            {
              id: `empirical-rule-curve`,
              kind: `polyline`,
              points: k,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: a ? 3.2 : 2.75,
            },
          ],
          h = [
            ...[-3, -2, -1, 0, 1, 2, 3]
              .filter((e) => !a || Math.abs(e) === i.interval)
              .map((e) => {
                let t = Math.abs(e) === i.interval;
                return {
                  from: { x: e, y: 0 },
                  to: { x: e, y: O(e) },
                  kind: t ? void 0 : `guide`,
                  stroke:
                    e === 0
                      ? `var(--text-secondary)`
                      : t
                        ? `var(--learning-block-accent)`
                        : `var(--text-tertiary)`,
                  strokeWidth: t ? (a ? 2.2 : 1.8) : 1,
                  strokeDasharray: t ? void 0 : `3 3`,
                  opacity: t ? 1 : 0.7,
                };
              }),
          ];
        if (!a) {
          for (let [e, t] of [1, 2, 3].entries()) {
            let n = T[e] ?? T[0],
              a = i.interval === t,
              o = a ? `var(--learning-block-accent)` : `var(--text-tertiary)`,
              s = a ? 1 : 0.72;
            h.push(
              {
                from: { x: -t, y: O(t) + 0.05 },
                to: { x: -t, y: n },
                stroke: o,
                strokeWidth: a ? 1.7 : 1,
                opacity: s,
              },
              {
                from: { x: -t, y: n },
                to: { x: t, y: n },
                label: M(r, E[e] ?? 95),
                labelPlacement: `above`,
                labelOffsetPx: 1,
                labelStyle: a ? `foreground_text` : `background_text`,
                stroke: o,
                strokeWidth: a ? 1.7 : 1,
                opacity: s,
              },
              {
                from: { x: t, y: n },
                to: { x: t, y: O(t) + 0.05 },
                stroke: o,
                strokeWidth: a ? 1.7 : 1,
                opacity: s,
              },
            );
          }
          for (let [e, t] of i.boundaries.entries()) {
            let n = Math.abs(t.distance) === i.interval;
            h.push(
              N(t.distance, -0.04, D[e] ?? `μ`, n),
              N(
                t.distance,
                l && e % 2 == 1 ? -0.34 : -0.2,
                c[e] ?? j(r, t.value),
                n,
              ),
            );
          }
        }
        let _ = () =>
          (0, b.jsx)(m, {
            ...g(e),
            wideLayoutWidth: a ? void 0 : `42rem`,
            viewport: {
              mode: `bounds`,
              bounds: {
                xMin: -3.65,
                xMax: S,
                yMin: a ? 0 : l ? -0.54 : -0.43,
                yMax: a ? 1.08 : 1.78,
              },
              equalScale: !1,
              paddingUnits: 0,
              refreshOnDataChange: !1,
            },
            series: p,
            polygons: f,
            segments: h,
            ariaLabel: d,
            showAxisLabels: !1,
            showCoordinateTooltip: !1,
          });
        return a
          ? (0, b.jsxs)(`div`, {
              className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-0.5`,
              children: [
                (0, b.jsx)(`span`, {
                  "aria-hidden": !0,
                  className: `text-center text-xs font-semibold`,
                  children: o,
                }),
                (0, b.jsx)(`div`, {
                  className: `min-h-0 w-full flex-1`,
                  children: _(),
                }),
              ],
            })
          : _();
      }),
      (F = ({ setValues: e, values: t }) => {
        let r = n(),
          i = _(t),
          a = x.map((e) => ({
            ...e,
            ariaLabel: r.formatMessage(
              {
                id: `learningBlock.empiricalRule.intervalOption`,
                defaultMessage: `Within {count, plural, one {# standard deviation} other {# standard deviations}}`,
              },
              { count: e.value },
            ),
            label: r.formatMessage(
              {
                id: `learningBlock.empiricalRule.intervalOptionShort`,
                defaultMessage: `±{count}σ`,
              },
              { count: e.value },
            ),
          }));
        return (0, b.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.empiricalRule.controlHelp`,
            defaultMessage: `Choose a symmetric interval to compare its central share with the two equal tails.`,
          }),
          children: (0, b.jsx)(f, {
            inputs: [
              u(`interval`, { min: 1, max: 3, step: 1, variable: `` }, i, e, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.empiricalRule.intervalControlLabel`,
                  defaultMessage: `Central standard-deviation interval`,
                }),
                options: a,
                showValueInput: !1,
                value: i.interval,
              }),
            ],
          }),
        });
      }),
      (I = ({ values: e }) => {
        let t = n(),
          r = y(e);
        return (0, b.jsx)(s, {
          reserveLines: 2,
          children: (0, b.jsx)(a, {
            content: t.formatMessage(
              {
                id: `learningBlock.empiricalRule.caption`,
                defaultMessage: `About {central} lie between {lower} and {upper}; {tail} lie in each tail ({outside} outside)`,
              },
              {
                central: M(t, r.central),
                lower: j(t, r.lower),
                outside: M(t, r.outside),
                tail: M(t, r.tail),
                upper: j(t, r.upper),
              },
            ),
          }),
        });
      }));
  }))();
}
L();
export {
  I as EmpiricalRuleCaption,
  F as EmpiricalRuleControls,
  P as EmpiricalRuleVisualization,
};
//# sourceMappingURL=visualization-dde46484121e.js.map
