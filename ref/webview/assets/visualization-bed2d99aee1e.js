import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { a as f, t as p } from "./math-block-coordinate-plane-fb2e16b62849.js";
import {
  n as m,
  t as h,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as g, t as _ } from "./type-111ad055626d.js";
var v, y, b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    (_(),
      (v = g.parameters.initial_selection_pattern),
      (y = [`stabilizing`, `directional`, `disruptive`]),
      (b = (e) => typeof e == `string` && y.some((t) => t === e)),
      (x = (e) => ({
        initial_selection_pattern: b(e.initial_selection_pattern)
          ? e.initial_selection_pattern
          : b(v.defaultValue)
            ? v.defaultValue
            : `stabilizing`,
        stage: Number.isFinite(e.stage)
          ? Math.min(2, Math.max(0, Math.round(e.stage)))
          : 2,
      })),
      (S = (e, t, n) => Math.exp(-0.5 * ((e - t) / n) ** 2)),
      (C = (e) => 0.83 * S(e, 50, 18)),
      (w = (e, t) => {
        switch (e) {
          case `stabilizing`:
            return 1.16 * S(t, 50, 9.5);
          case `directional`:
            return 0.94 * S(t, 68, 15);
          case `disruptive`:
            return 0.92 * S(t, 29, 9) + 0.92 * S(t, 71, 9);
        }
      }),
      (T = (e) => Array.from({ length: 101 }, (t, n) => ({ x: n, y: e(n) }))));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (a(),
      t(),
      h(),
      o(),
      u(),
      f(),
      E(),
      (D = r()),
      (O = `var(--learning-block-color-companion)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-accent)`),
      (j = T(C)),
      (M = Object.fromEntries(y.map((e) => [e, T((t) => w(e, t))]))),
      (N = (e, t) => {
        switch (t) {
          case `stabilizing`:
            return e.formatMessage({
              id: `learningBlock.selectionPatterns.pattern.stabilizing`,
              defaultMessage: `Stabilizing`,
            });
          case `directional`:
            return e.formatMessage({
              id: `learningBlock.selectionPatterns.pattern.directional`,
              defaultMessage: `Directional`,
            });
          case `disruptive`:
            return e.formatMessage({
              id: `learningBlock.selectionPatterns.pattern.disruptive`,
              defaultMessage: `Disruptive`,
            });
        }
      }),
      (P = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.selectionPatterns.stage.initial`,
              defaultMessage: `Initial population`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.selectionPatterns.stage.pressure`,
              defaultMessage: `Selection pressure`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.selectionPatterns.stage.after`,
              defaultMessage: `After selection`,
            });
        }
      }),
      (F = (e) => {
        let t = (e, t) => ({
          from: { x: e, y: 1.28 },
          to: { x: t, y: 1.28 },
          stroke: A,
          strokeWidth: 1.8,
          endMarker: `arrow`,
        });
        switch (e) {
          case `stabilizing`:
            return [t(10, 32), t(90, 68)];
          case `directional`:
            return [t(20, 48), t(48, 76)];
          case `disruptive`:
            return [t(48, 20), t(52, 80)];
        }
      }),
      (I = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = x(e),
          a = t === `thumbnail`,
          { isWideLayout: o, visualizationRef: s } = m({
            disabled: t === `thumbnail`,
            minWidth: 640,
          }),
          c = P(r, i.stage),
          l = N(r, i.initial_selection_pattern),
          u = r.formatMessage({
            id: `learningBlock.selectionPatterns.legend.initial`,
            defaultMessage: `Initial`,
          }),
          d = r.formatMessage({
            id: `learningBlock.selectionPatterns.legend.after`,
            defaultMessage: `After`,
          }),
          f = r.formatMessage({
            id: `learningBlock.selectionPatterns.legend.pressure`,
            defaultMessage: `Pressure`,
          }),
          h = r.formatMessage({
            id: `learningBlock.selectionPatterns.axis.frequency`,
            defaultMessage: `Frequency`,
          }),
          g = r.formatMessage({
            id: `learningBlock.selectionPatterns.axis.trait`,
            defaultMessage: `Trait value: low to high`,
          });
        return (0, D.jsxs)(`div`, {
          ref: s,
          className: a
            ? `text-token-text-primary flex w-full flex-col`
            : `text-token-text-primary flex w-full flex-col gap-1`,
          role: `img`,
          "data-learning-block-wide-width": `44rem`,
          "data-selection-patterns-visualization": ``,
          "aria-label": r.formatMessage(
            {
              id: `learningBlock.selectionPatterns.visualization.aria`,
              defaultMessage: `Phenotype-frequency diagram at the {stage} stage. {pattern} selection is emphasized. Stabilizing favors intermediates and narrows the distribution, directional favors one extreme and shifts it, and disruptive favors both extremes and produces two peaks.`,
            },
            { pattern: l, stage: c },
          ),
          children: [
            a
              ? null
              : (0, D.jsx)(`div`, {
                  className: `text-token-text-secondary text-xs`,
                  children: h,
                }),
            (a ? [i.initial_selection_pattern] : y).map((e) => {
              let n = e === i.initial_selection_pattern,
                s = N(r, e);
              return (0, D.jsxs)(
                `div`,
                {
                  className: `flex flex-col gap-0.5`,
                  children: [
                    a
                      ? null
                      : (0, D.jsxs)(`div`, {
                          className: `flex min-h-4 items-center gap-2`,
                          children: [
                            (0, D.jsx)(`span`, {
                              className: n
                                ? `text-xs font-semibold`
                                : `text-token-text-secondary text-xs`,
                              children: s,
                            }),
                            n
                              ? (0, D.jsx)(`span`, {
                                  className: `h-1.5 w-1.5 rounded-full`,
                                  style: { backgroundColor: A },
                                })
                              : null,
                          ],
                        }),
                    (0, D.jsx)(p, {
                      canvasSize: a
                        ? void 0
                        : {
                            width: o ? 720 : 360,
                            height: o ? 80 : 100,
                            padding: 0,
                          },
                      presentationMode: t,
                      viewport: {
                        mode: `bounds`,
                        bounds: { xMin: 0, xMax: 100, yMin: 0, yMax: 1.46 },
                        equalScale: !1,
                        paddingUnits: 0,
                        refreshOnDataChange: !1,
                      },
                      showAxisLabels: !1,
                      showCoordinateTooltip: !1,
                      segments: i.stage >= 1 ? F(e) : [],
                      series: [
                        {
                          id: `${e}-initial`,
                          kind: `polyline`,
                          points: j,
                          stroke: O,
                          strokeWidth: n ? 2.1 : 1.8,
                          strokeDasharray: `4 3`,
                          opacity: n ? 0.95 : 0.72,
                        },
                        ...(i.stage === 2
                          ? [
                              {
                                id: `${e}-after`,
                                kind: `polyline`,
                                points: M[e],
                                stroke: k,
                                strokeWidth: n ? 2.8 : 2.3,
                                opacity: n ? 1 : 0.8,
                              },
                            ]
                          : []),
                      ],
                      legend:
                        !a && e === y[0]
                          ? [
                              { label: u, stroke: O, strokeDasharray: `4 3` },
                              { label: f, stroke: A, active: i.stage >= 1 },
                              { label: d, stroke: k, active: i.stage === 2 },
                            ]
                          : void 0,
                      ariaLabel: r.formatMessage(
                        {
                          id: `learningBlock.selectionPatterns.panel.aria`,
                          defaultMessage: `{pattern} selection panel at {stage}.`,
                        },
                        { pattern: s, stage: c },
                      ),
                    }),
                  ],
                },
                e,
              );
            }),
            a
              ? null
              : (0, D.jsx)(`div`, {
                  className: `text-token-text-secondary text-center text-xs`,
                  children: g,
                }),
          ],
        });
      }),
      (L = ({ values: e, setValues: t }) => {
        let r = n(),
          a = x(e);
        return (0, D.jsx)(c, {
          children: (0, D.jsx)(d, {
            inputs: [
              {
                min: 0,
                max: 2,
                step: 1,
                value: y.indexOf(a.initial_selection_pattern),
                options: y.map((e, t) => ({ label: N(r, e), value: t })),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.selectionPatterns.controls.pattern`,
                  defaultMessage: `Selection pattern to emphasize`,
                }),
                onChange: (e) => {
                  t(
                    {
                      ...a,
                      initial_selection_pattern:
                        y[Math.min(2, Math.max(0, Math.round(e)))],
                    },
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: a.stage,
                sliderStyle: `stepped`,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.selectionPatterns.controls.stage`,
                  defaultMessage: `Natural-selection progression`,
                }),
                ariaValueText: P(r, a.stage),
                onChange: (e) => {
                  t(
                    x({ ...a, stage: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        let t = n(),
          r = x(e),
          i = P(t, r.stage),
          a;
        return (
          (a =
            r.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.selectionPatterns.caption.initial`,
                  defaultMessage: `The same broad distribution shows existing heritable variation before selection acts.`,
                })
              : r.stage === 1
                ? r.initial_selection_pattern === `stabilizing`
                  ? t.formatMessage({
                      id: `learningBlock.selectionPatterns.caption.pressure.stabilizing`,
                      defaultMessage: `Intermediate phenotypes leave more descendants than either extreme.`,
                    })
                  : r.initial_selection_pattern === `directional`
                    ? t.formatMessage({
                        id: `learningBlock.selectionPatterns.caption.pressure.directional`,
                        defaultMessage: `One extreme leaves more descendants, shifting the population toward that end.`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.selectionPatterns.caption.pressure.disruptive`,
                        defaultMessage: `Both extremes leave more descendants than intermediate phenotypes.`,
                      })
                : r.initial_selection_pattern === `stabilizing`
                  ? t.formatMessage({
                      id: `learningBlock.selectionPatterns.caption.after.stabilizing`,
                      defaultMessage: `The central mean stays similar while the population becomes less variable.`,
                    })
                  : r.initial_selection_pattern === `directional`
                    ? t.formatMessage({
                        id: `learningBlock.selectionPatterns.caption.after.directional`,
                        defaultMessage: `The population mean shifts toward the favored extreme; either end can be favored.`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.selectionPatterns.caption.after.disruptive`,
                        defaultMessage: `Two phenotype peaks can form as intermediates decline; this does not guarantee speciation.`,
                      })),
          (0, D.jsxs)(l, {
            children: [
              (0, D.jsx)(s, { content: i, variant: `title` }),
              (0, D.jsx)(s, { content: a }),
            ],
          })
        );
      }));
  }))();
}
z();
export {
  R as SelectionPatternsCaption,
  L as SelectionPatternsControls,
  I as SelectionPatternsVisualization,
};
//# sourceMappingURL=visualization-bed2d99aee1e.js.map
