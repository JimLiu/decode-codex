import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  n as o,
  t as s,
} from "./use-learning-block-time-state-f74d8abc1740.js";
import { a as c, n as l } from "./visualization-animations-af8398eaaec2.js";
import { n as u, s as d } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as f,
  n as p,
  r as m,
  t as h,
} from "./control-panel-8a714d48e044.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, r as y, t as b } from "./button-a9047f567576.js";
import { n as x, t as S } from "./sort-bar-visualization-b28df80c0a0c.js";
import { n as C, t as w } from "./type-979c1644f178.js";
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (w(),
      (T = C.parameters.order),
      (E = new Set(T.allowedValues)),
      (D = (e) => e.split(`,`).map(Number)),
      (O = (e) => {
        let t = [...e],
          n = [];
        for (let e = 0; e < t.length - 1; e += 1) {
          let r = e;
          for (let i = e + 1; i < t.length; i += 1)
            (n.push({
              array: [...t],
              comparisonIndex: i,
              minimumIndex: r,
              pass: e + 1,
              phase: `comparison`,
              sortedBoundary: e,
            }),
              t[i] < t[r] && (r = i));
          let i = r,
            a = e,
            o = t[i],
            s = t[a],
            c = i !== a;
          (c && ((t[a] = o), (t[i] = s)),
            n.push({
              array: [...t],
              displacedValue: s,
              pass: e + 1,
              phase: `pass-complete`,
              placedValue: o,
              sourceIndex: i,
              targetIndex: a,
              sortedBoundary: e === t.length - 2 ? t.length : e + 1,
              swapped: c,
            }));
        }
        return n;
      }),
      (k = (e) => {
        let t = E.has(e.order) ? e.order : T.defaultValue,
          n = O(D(t)),
          r = Math.max(0, n.length - 1),
          i = Number.isFinite(e.step) ? Math.round(e.step) : 0;
        return { order: t, step: Math.min(r, Math.max(0, i)) };
      }),
      (A = (e) => {
        let t = k(e),
          n = O(D(t.order)),
          r = n[t.step];
        if (!r) throw Error(`Selection sort must produce at least one state.`);
        return { safeValues: t, state: r, states: n };
      }),
      (j = (e, t) => {
        if (t < e.sortedBoundary) return `sorted`;
        if (e.phase === `comparison`) {
          if (t === e.minimumIndex) return `candidate`;
          if (t === e.comparisonIndex) return `comparison`;
        }
        return `remaining`;
      }),
      (M = (e, t) => {
        let n = Math.min(Math.max(Math.round(t), 0), e.length - 1),
          r = e[n];
        if (!r) return 0;
        let i = r.phase === `pass-complete` ? r.pass + 1 : r.pass;
        for (let t = n + 1; t < e.length; t += 1) {
          let n = e[t];
          if (n?.phase === `pass-complete` && n.pass === i) return t;
        }
        return n;
      }),
      (N = (e, t) => {
        let n = T.allowedValues.filter((t) => t !== e);
        return (
          n[
            Math.floor(
              (Number.isFinite(t)
                ? Math.min(1 - 2 ** -52, Math.max(0, t))
                : 0) * n.length,
            )
          ] ?? T.defaultValue
        );
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    (d(),
      (F = i()),
      n(),
      f(),
      y(),
      g(),
      x(),
      s(),
      l(),
      P(),
      (I = a()),
      (L = (e, t) =>
        t.phase === `comparison`
          ? e.formatMessage(
              {
                id: `learningBlock.selectionSort.heading.comparison`,
                defaultMessage: `Pass {pass, number}: scan the unsorted suffix`,
              },
              { pass: t.pass },
            )
          : e.formatMessage(
              {
                id: `learningBlock.selectionSort.heading.complete`,
                defaultMessage: `Pass {pass, number} complete: boundary moves right`,
              },
              { pass: t.pass },
            )),
      (R = (e, t) => {
        let n = e.formatList(
          t.array.map((t) => e.formatNumber(t)),
          { type: `conjunction` },
        );
        return t.phase === `comparison`
          ? e.formatMessage(
              {
                id: `learningBlock.selectionSort.visualizationAria.comparison`,
                defaultMessage: `Selection sort pass {pass, number}. The sorted prefix covers {sortedCount, plural, =0 {no positions} one {position 1} other {positions 1 through #}}. The remembered minimum is {minimum, number} at position {minimumPosition, number}. The current comparison is {comparison, number} at position {comparisonPosition, number}. The array order is {order}.`,
              },
              {
                comparison: t.array[t.comparisonIndex],
                comparisonPosition: t.comparisonIndex + 1,
                minimum: t.array[t.minimumIndex],
                minimumPosition: t.minimumIndex + 1,
                order: n,
                pass: t.pass,
                sortedCount: t.sortedBoundary,
              },
            )
          : e.formatMessage(
              {
                id: `learningBlock.selectionSort.visualizationAria.complete`,
                defaultMessage: `Selection sort pass {pass, number} is complete. {swapDescription} The sorted prefix now covers {sortedCount, plural, one {position 1} other {positions 1 through #}}. The array order is {order}.`,
              },
              {
                order: n,
                pass: t.pass,
                sortedCount: t.sortedBoundary,
                swapDescription: t.swapped
                  ? e.formatMessage(
                      {
                        id: `learningBlock.selectionSort.visualizationAria.swap`,
                        defaultMessage: `The minimum {placed, number} swapped from position {source, number} into position {target, number}.`,
                      },
                      {
                        placed: t.placedValue,
                        source: t.sourceIndex + 1,
                        target: t.targetIndex + 1,
                      },
                    )
                  : e.formatMessage(
                      {
                        id: `learningBlock.selectionSort.visualizationAria.noSwap`,
                        defaultMessage: `The minimum {placed, number} was already at position {position, number}, so no swap was needed.`,
                      },
                      { placed: t.placedValue, position: t.targetIndex + 1 },
                    ),
              },
            );
      }),
      (z = (e, t) =>
        t.phase === `comparison`
          ? e.formatMessage(
              {
                id: `learningBlock.selectionSort.controlValue.comparison`,
                defaultMessage: `Pass {pass, number}: compare {comparison, number} with remembered minimum {minimum, number}`,
              },
              {
                comparison: t.array[t.comparisonIndex],
                minimum: t.array[t.minimumIndex],
                pass: t.pass,
              },
            )
          : e.formatMessage(
              {
                id: `learningBlock.selectionSort.controlValue.complete`,
                defaultMessage: `Pass {pass, number} complete: {sortedCount, plural, one {# value sorted} other {# values sorted}}`,
              },
              { pass: t.pass, sortedCount: t.sortedBoundary },
            )),
      (B = ({ state: e, states: n, step: r }) => {
        let i = n
            .slice(0, r + 1)
            .filter(
              (t) => t.phase === `comparison` && t.pass === e.pass,
            ).length,
          a = e.array.length - e.pass;
        return (0, I.jsxs)(`div`, {
          className: `flex flex-wrap items-center justify-center gap-x-2 gap-y-1`,
          "data-selection-sort-details": ``,
          children: [
            (0, I.jsx)(t, {
              id: `learningBlock.selectionSort.progress.comparison`,
              defaultMessage: `{current, plural, one {Comparison #} other {Comparison #}} of {total, plural, one {# comparison} other {# comparisons}}`,
              values: { current: i, total: a },
            }),
            (0, I.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
            (0, I.jsx)(t, {
              id: `learningBlock.selectionSort.progress.sorted`,
              defaultMessage: `{count, plural, =0 {0 sorted} one {# sorted} other {# sorted}}`,
              values: { count: e.sortedBoundary },
            }),
            (0, I.jsx)(`span`, { "aria-hidden": `true`, children: `·` }),
            e.phase === `comparison`
              ? (0, I.jsxs)(I.Fragment, {
                  children: [
                    (0, I.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `size-2 rounded-sm border-2 border-[var(--learning-block-color-primary)] bg-[var(--learning-block-accent-surface)]`,
                        }),
                        (0, I.jsx)(t, {
                          id: `learningBlock.selectionSort.legend.minimum`,
                          defaultMessage: `Minimum {value, number}`,
                          values: { value: e.array[e.minimumIndex] },
                        }),
                      ],
                    }),
                    (0, I.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1`,
                      children: [
                        (0, I.jsx)(`span`, {
                          className: `size-2 rounded-sm border-2 border-[var(--learning-block-color-primary)]`,
                        }),
                        (0, I.jsx)(t, {
                          id: `learningBlock.selectionSort.legend.comparison`,
                          defaultMessage: `Comparing {value, number}`,
                          values: { value: e.array[e.comparisonIndex] },
                        }),
                      ],
                    }),
                  ],
                })
              : (0, I.jsxs)(`span`, {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    (0, I.jsx)(`span`, {
                      className: `size-2 rounded-sm border border-[var(--learning-block-color-companion)]`,
                    }),
                    (0, I.jsx)(t, {
                      id: `learningBlock.selectionSort.legend.placed`,
                      defaultMessage: `Placed {value, number}`,
                      values: { value: e.placedValue },
                    }),
                  ],
                }),
          ],
        });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let t = r(),
          { state: n } = A(e);
        return (0, I.jsx)(h, {
          children: (0, I.jsx)(p, {
            children:
              n.phase === `comparison`
                ? t.formatMessage(
                    {
                      id: `learningBlock.selectionSort.caption.comparison`,
                      defaultMessage: `Compare {comparison, number} with {minimum, number}; the bars stay fixed while this pass scans`,
                    },
                    {
                      comparison: n.array[n.comparisonIndex],
                      minimum: n.array[n.minimumIndex],
                    },
                  )
                : n.swapped
                  ? t.formatMessage(
                      {
                        id: `learningBlock.selectionSort.caption.swapped`,
                        defaultMessage: `Pass {pass, number} swaps {placed, number} into position {position, number}, extending the sorted prefix to {sortedCount, plural, one {# value} other {# values}}`,
                      },
                      {
                        pass: n.pass,
                        placed: n.placedValue,
                        position: n.targetIndex + 1,
                        sortedCount: n.sortedBoundary,
                      },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.selectionSort.caption.noSwap`,
                        defaultMessage: `Pass {pass, number} needs no swap because {placed, number} is already the smallest remaining value, so the sorted prefix grows to {sortedCount, plural, one {# value} other {# values}}`,
                      },
                      {
                        pass: n.pass,
                        placed: n.placedValue,
                        sortedCount: n.sortedBoundary,
                      },
                    ),
          }),
        });
      }),
      (H = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = c(`selection-sort-shuffle`),
          { safeValues: s, state: l, states: d } = A(e),
          f = s.step === d.length - 1,
          p = o({
            durationSeconds: (d.length - 1) * 0.75,
            timeStepSeconds: 0.75,
            enabled: !f,
            autoplay: !1,
            loop: !1,
          }),
          h = p.isPlaying,
          g = i.formatMessage({
            id: `learningBlock.selectionSort.progressLabel`,
            defaultMessage: `Drag to inspect`,
          }),
          y = (e, t = u.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED) => {
            n((t) => {
              let n = A(t);
              return {
                ...n.safeValues,
                step: Math.min(Math.max(Math.round(e), 0), n.states.length - 1),
              };
            }, t);
          };
        return (
          (0, F.useEffect)(() => {
            h && y(Math.round(p.time / 0.75));
          }, [h, p.time]),
          (0, I.jsx)(`div`, {
            ref: p.containerRef,
            children: (0, I.jsxs)(m, {
              screenReaderContent: (0, I.jsx)(t, {
                id: `learningBlock.selectionSort.controlsDescription`,
                defaultMessage: `Move through comparisons and pass completions, play the trace, finish the current pass, or shuffle and restart selection sort.`,
              }),
              children: [
                (0, I.jsx)(_, {
                  inputs: [
                    {
                      ariaLabel: g,
                      ariaValueText: z(i, l),
                      min: 1,
                      max: d.length,
                      step: 1,
                      sliderStyle: `stepped`,
                      showValueInput: !1,
                      value: s.step + 1,
                      variable: g,
                      variableFormat: `text`,
                      onChange: (e) => {
                        (p.pause(),
                          p.scrub((e - 1) * 0.75),
                          y(
                            e - 1,
                            u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                          ));
                      },
                    },
                  ],
                }),
                (0, I.jsxs)(v, {
                  columns: 2,
                  role: `group`,
                  "aria-label": i.formatMessage({
                    id: `learningBlock.selectionSort.actionGroupLabel`,
                    defaultMessage: `Selection sort actions`,
                  }),
                  children: [
                    (0, I.jsx)(b, {
                      onClick: () => {
                        (p.pause(),
                          p.scrub(0),
                          n(
                            { order: N(s.order, a()), step: 0 },
                            u.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                          ));
                      },
                      children: (0, I.jsx)(t, {
                        id: `learningBlock.selectionSort.shuffleRestart`,
                        defaultMessage: `Shuffle + restart`,
                      }),
                    }),
                    (0, I.jsx)(b, {
                      onClick: () => {
                        if (h) {
                          p.pause();
                          return;
                        }
                        (p.scrub(s.step * 0.75), p.play());
                      },
                      disabled: f,
                      "aria-pressed": h,
                      children: h
                        ? (0, I.jsx)(t, {
                            id: `learningBlock.selectionSort.pauseTrace`,
                            defaultMessage: `Pause trace`,
                          })
                        : (0, I.jsx)(t, {
                            id: `learningBlock.selectionSort.playThrough`,
                            defaultMessage: `Play through`,
                          }),
                    }),
                    (0, I.jsx)(b, {
                      onClick: () => {
                        (p.pause(),
                          p.scrub((s.step + 1) * 0.75),
                          y(s.step + 1));
                      },
                      disabled: f,
                      children: (0, I.jsx)(t, {
                        id: `learningBlock.selectionSort.stepOnce`,
                        defaultMessage: `Step once`,
                      }),
                    }),
                    (0, I.jsx)(b, {
                      onClick: () => {
                        p.pause();
                        let e = M(d, s.step);
                        (p.scrub(e * 0.75), y(e));
                      },
                      disabled: f,
                      children: (0, I.jsx)(t, {
                        id: `learningBlock.selectionSort.finishThisPass`,
                        defaultMessage: `Finish this pass`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
          })
        );
      }),
      (U = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { safeValues: i, state: a, states: o } = A(e),
          s = a.array.map((e, t) => ({
            id: e,
            label: n.formatNumber(e),
            positionLabel: n.formatNumber(t + 1),
            role: j(a, t),
            value: e,
          }));
        return (0, I.jsx)(S, {
          ariaLabel: R(n, a),
          details: (0, I.jsx)(B, { state: a, states: o, step: i.step }),
          heading: L(n, a),
          items: s,
          maxValue: 8,
          presentationMode: t,
        });
      }));
  }))();
}
W();
export {
  V as SelectionSortCaption,
  H as SelectionSortControls,
  U as SelectionSortVisualization,
};
//# sourceMappingURL=visualization-27cf7218aee3.js.map
