import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
import { n as g, r as _, t as v } from "./button-a9047f567576.js";
import { i as y, n as b, t as x } from "./model-5fdbc0dfab74.js";
var S, C;
function w() {
  return (w = e(() => {
    ((S = `_wideOnlyTickLabel_qndg0_2`), (C = { wideOnlyTickLabel: S }));
  }))();
}
var T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (s(),
      (T = i()),
      n(),
      _(),
      c(),
      f(),
      m(),
      y(),
      w(),
      (E = a()),
      (D = {
        P1: `var(--learning-block-color-primary)`,
        P2: `var(--learning-block-color-secondary)`,
        P3: `var(--learning-block-color-companion)`,
        P4: `var(--learning-block-color-fourth)`,
      }),
      (O = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (k = ({ values: e, setValues: n }) => {
        let i = r(),
          a = b(e),
          s = a.values.step >= a.maxStep;
        return (0, E.jsxs)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.roundRobin.controlsDescription`,
            defaultMessage: `Choose a time quantum, then advance one CPU dispatch at a time. Changing the quantum restarts the same workload.`,
          }),
          children: [
            (0, E.jsx)(p, {
              inputs: [
                {
                  ariaLabel: i.formatMessage({
                    id: `learningBlock.roundRobin.quantum.ariaLabel`,
                    defaultMessage: `Time quantum`,
                  }),
                  ariaValueText: i.formatMessage(
                    {
                      id: `learningBlock.roundRobin.quantum.ariaValue`,
                      defaultMessage: `{quantum, plural, one {# time unit} other {# time units}}`,
                    },
                    { quantum: a.values.time_quantum },
                  ),
                  min: x.min,
                  max: x.max,
                  step: 1,
                  sliderStyle: `stepped`,
                  variable: i.formatMessage({
                    id: `learningBlock.roundRobin.quantum.label`,
                    defaultMessage: `Quantum`,
                  }),
                  unit: i.formatMessage({
                    id: `learningBlock.roundRobin.quantum.unit`,
                    defaultMessage: `u`,
                  }),
                  value: a.values.time_quantum,
                  onChange: (e) =>
                    (0, T.startTransition)(() => {
                      n(
                        { ...a.values, time_quantum: e, step: 0 },
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                      );
                    }),
                },
              ],
            }),
            (0, E.jsxs)(g, {
              columns: 2,
              children: [
                (0, E.jsx)(v, {
                  "aria-label": i.formatMessage({
                    id: `learningBlock.roundRobin.advanceAria`,
                    defaultMessage: `Advance one dispatch`,
                  }),
                  disabled: s,
                  onClick: () =>
                    (0, T.startTransition)(() => {
                      n((e) => {
                        let t = b(e);
                        return {
                          ...t.values,
                          step: Math.min(t.values.step + 1, t.maxStep),
                        };
                      }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT);
                    }),
                  children: (0, E.jsx)(t, {
                    id: `learningBlock.roundRobin.advance`,
                    defaultMessage: `Next dispatch`,
                  }),
                }),
                (0, E.jsx)(v, {
                  "aria-label": i.formatMessage({
                    id: `learningBlock.roundRobin.restartAria`,
                    defaultMessage: `Restart trace`,
                  }),
                  disabled: a.values.step === 0,
                  onClick: () =>
                    (0, T.startTransition)(() => {
                      n(
                        { ...a.values, step: 0 },
                        o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                      );
                    }),
                  children: (0, E.jsx)(t, {
                    id: `learningBlock.roundRobin.restart`,
                    defaultMessage: `Restart`,
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (A = ({ values: e }) => {
        let t = r(),
          n = b(e),
          i = n.latest,
          a,
          o;
        if (i)
          i.outcome === `completed`
            ? ((a = t.formatMessage(
                {
                  id: `learningBlock.roundRobin.caption.completeTitle`,
                  defaultMessage: `{process} completes`,
                },
                { process: i.processId },
              )),
              (o = t.formatMessage(
                {
                  id: `learningBlock.roundRobin.caption.completeSentence`,
                  defaultMessage: `Its final {duration, plural, one {# unit} other {# units}} end at {end, number}; it leaves the queue.`,
                },
                { duration: i.duration, end: i.end },
              )))
            : ((a = t.formatMessage(
                {
                  id: `learningBlock.roundRobin.caption.preemptedTitle`,
                  defaultMessage: `{process} is preempted`,
                },
                { process: i.processId },
              )),
              (o = t.formatMessage(
                {
                  id: `learningBlock.roundRobin.caption.preemptedSentence`,
                  defaultMessage: `{duration, plural, one {# unit runs} other {# units run}}; {remaining, number} remain and {process} joins the tail.`,
                },
                {
                  duration: i.duration,
                  process: i.processId,
                  remaining: i.remainingAfter,
                },
              )));
        else {
          let e = n.queue[0],
            r = e ? Math.min(n.values.time_quantum, n.remaining[e]) : 0;
          ((a = t.formatMessage({
            id: `learningBlock.roundRobin.caption.readyTitle`,
            defaultMessage: `Ready to dispatch`,
          })),
            (o = t.formatMessage(
              {
                id: `learningBlock.roundRobin.caption.readySentence`,
                defaultMessage: `{process} runs first for {duration, plural, one {# time unit} other {# time units}}.`,
              },
              { process: e ?? `P1`, duration: r },
            )));
        }
        return (0, E.jsxs)(d, {
          reserveLines: 2,
          children: [
            (0, E.jsx)(l, { variant: `title`, children: a }),
            (0, E.jsx)(l, { children: o }),
          ],
        });
      }),
      (j = ({ analysis: e, ariaLabel: t }) => {
        let n = e.allSlices.slice(0, 6),
          r = n.at(-1)?.end ?? e.totalBurst;
        return (0, E.jsxs)(`svg`, {
          className: `h-full w-full`,
          viewBox: `0 0 80 80`,
          role: `img`,
          "aria-label": t,
          children: [
            (0, E.jsx)(`rect`, {
              x: `26`,
              y: `8`,
              width: `28`,
              height: `16`,
              rx: `4`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: `1.5`,
            }),
            [30, 36, 42, 48].map((e) =>
              (0, E.jsxs)(
                `g`,
                {
                  children: [
                    (0, E.jsx)(h, {
                      from: { x: e, y: 5 },
                      to: { x: e, y: 8 },
                      variant: `solidNeutral`,
                      color: `var(--text-tertiary)`,
                      strokeWidth: 1,
                    }),
                    (0, E.jsx)(h, {
                      from: { x: e, y: 24 },
                      to: { x: e, y: 27 },
                      variant: `solidNeutral`,
                      color: `var(--text-tertiary)`,
                      strokeWidth: 1,
                    }),
                  ],
                },
                e,
              ),
            ),
            (0, E.jsx)(h, {
              from: { x: 40, y: 28 },
              to: { x: 40, y: 35 },
              variant: `roundedArrowAccent`,
              color: `var(--learning-block-accent)`,
              strokeWidth: 1.5,
              arrowHeadLength: 4,
              arrowHeadHalfWidth: 2.5,
            }),
            n.map((e) => {
              let t = 8 + (e.start / r) * 64,
                n = (e.duration / r) * 64,
                i = t + n / 2;
              return (0, E.jsxs)(
                `g`,
                {
                  children: [
                    (0, E.jsx)(`rect`, {
                      x: t,
                      y: `39`,
                      width: n,
                      height: `26`,
                      fill: `color-mix(in srgb, ${D[e.processId]} 54%, ${O})`,
                      stroke: O,
                      strokeWidth: `1`,
                    }),
                    e.processId === `P1`
                      ? (0, E.jsx)(`circle`, {
                          cx: i,
                          cy: `52`,
                          r: `2.5`,
                          fill: `var(--text-primary)`,
                        })
                      : e.processId === `P2`
                        ? (0, E.jsx)(`rect`, {
                            x: i - 2.5,
                            y: `49.5`,
                            width: `5`,
                            height: `5`,
                            rx: `0.5`,
                            fill: `var(--text-primary)`,
                          })
                        : e.processId === `P3`
                          ? (0, E.jsx)(`path`, {
                              d: `M${i} 49 L${i + 3} 54.5 H${i - 3} Z`,
                              fill: `var(--text-primary)`,
                            })
                          : (0, E.jsx)(`path`, {
                              d: `M${i} 48.5 L${i + 3} 52 L${i} 55.5 L${i - 3} 52 Z`,
                              fill: `var(--text-primary)`,
                            }),
                  ],
                },
                `${e.processId}-${e.start}`,
              );
            }),
            (0, E.jsx)(h, {
              from: { x: 8, y: 70 },
              to: { x: 72, y: 70 },
              variant: `solidNeutral`,
              color: `var(--text-tertiary)`,
              strokeWidth: 1,
            }),
            (0, E.jsx)(h, {
              from: { x: 8, y: 68 },
              to: { x: 8, y: 72 },
              variant: `solidNeutral`,
              color: `var(--text-tertiary)`,
              strokeWidth: 1,
            }),
            (0, E.jsx)(h, {
              from: { x: 72, y: 68 },
              to: { x: 72, y: 72 },
              variant: `solidNeutral`,
              color: `var(--text-tertiary)`,
              strokeWidth: 1,
            }),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: n = `standard` }) => {
        let i = r(),
          a = b(e),
          o = n === `thumbnail`,
          s = o ? b({ ...a.values, step: a.maxStep }) : a,
          c = s.allSlices,
          l = [0, ...c.map((e) => e.end)],
          u = c.length > 13,
          d = Math.max(1, Math.ceil(s.totalBurst / 12)),
          f = l.reduce((e, t, n) => {
            let r = e.at(-1),
              i = n === l.length - 1;
            return (
              r == null || t - r >= d ? e.push(t) : i && (e[e.length - 1] = t),
              e
            );
          }, []),
          p = Math.max(1, Math.ceil(s.totalBurst / 6)),
          m = l.reduce((e, t, n) => {
            let r = e.at(-1),
              i = n === l.length - 1;
            return (
              r == null || t - r >= p ? e.push(t) : i && (e[e.length - 1] = t),
              e
            );
          }, []),
          h = i.formatMessage({
            id: `learningBlock.roundRobin.quantum.unit`,
            defaultMessage: `u`,
          }),
          g = s.queue.length
            ? i.formatList(
                s.queue.map((e) =>
                  i.formatMessage(
                    {
                      id: `learningBlock.roundRobin.queueItemAria`,
                      defaultMessage: `{process} with {remaining, plural, one {# unit} other {# units}} remaining`,
                    },
                    { process: e, remaining: s.remaining[e] },
                  ),
                ),
                { type: `conjunction` },
              )
            : i.formatMessage({
                id: `learningBlock.roundRobin.queueEmptyAria`,
                defaultMessage: `empty`,
              }),
          _ = i.formatMessage(
            {
              id: `learningBlock.roundRobin.visualizationAria`,
              defaultMessage: `Round-robin CPU schedule with quantum {quantum, number}. {shown, number} of {total, number} dispatches shown, elapsed time {elapsed, number}. Ready queue from head to tail: {queue}. The full trace gives every process a first turn by time {response, number}, with {preemptions, number} preemptions and {switches, number} context switches.`,
            },
            {
              quantum: s.values.time_quantum,
              shown: s.visibleSlices.length,
              total: s.maxStep,
              elapsed: s.elapsed,
              queue: g,
              response: s.lastFirstRun,
              preemptions: s.totalPreemptions,
              switches: s.totalContextSwitches,
            },
          );
        return o
          ? (0, E.jsx)(j, { analysis: s, ariaLabel: _ })
          : (0, E.jsxs)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-full w-full flex-col justify-center gap-2 px-6 pb-6`,
              role: `img`,
              "aria-label": _,
              children: [
                (0, E.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-2 text-xs`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, E.jsx)(t, {
                        id: `learningBlock.roundRobin.timelineHeading`,
                        defaultMessage: `CPU · Gantt timeline`,
                      }),
                    }),
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-secondary whitespace-nowrap`,
                      children: i.formatMessage(
                        {
                          id: `learningBlock.roundRobin.timelineTime`,
                          defaultMessage: `{elapsed, number} / {total, number} {unit}`,
                        },
                        { elapsed: s.elapsed, total: s.totalBurst, unit: h },
                      ),
                    }),
                  ],
                }),
                (0, E.jsxs)(`div`, {
                  className: `relative`,
                  children: [
                    (0, E.jsx)(`div`, {
                      className: `border-token-border-default flex h-12 w-full overflow-hidden rounded-lg border`,
                      children: c.map((e, t) => {
                        let n = t === s.visibleSlices.length - 1,
                          r = t < s.visibleSlices.length,
                          a = n ? 72 : r ? 54 : 28;
                        return (0, E.jsx)(
                          `div`,
                          {
                            className: `flex min-w-0 items-center justify-center overflow-hidden border-r text-xs font-semibold last:border-r-0`,
                            style: {
                              width: `${(e.duration / s.totalBurst) * 100}%`,
                              borderColor: O,
                              backgroundColor: `color-mix(in srgb, ${D[e.processId]} ${a}%, ${O})`,
                            },
                            title: i.formatMessage(
                              {
                                id: `learningBlock.roundRobin.sliceTitle`,
                                defaultMessage: `{process}: time {start, number} to {end, number}`,
                              },
                              {
                                process: e.processId,
                                start: e.start,
                                end: e.end,
                              },
                            ),
                            children:
                              u || e.duration === 1
                                ? (0, E.jsxs)(`span`, {
                                    className: `flex flex-col items-center text-xs leading-3 font-semibold`,
                                    children: [
                                      (0, E.jsx)(`span`, { children: `P` }),
                                      (0, E.jsx)(`span`, {
                                        children: e.processId.slice(1),
                                      }),
                                    ],
                                  })
                                : e.processId,
                          },
                          `${e.processId}-${e.start}`,
                        );
                      }),
                    }),
                    (0, E.jsx)(`div`, {
                      className: `text-token-text-secondary relative mt-1 h-5 text-xs`,
                      children: l.map((e, t) => {
                        let n = t === 0,
                          r = t === l.length - 1,
                          a = f.includes(e),
                          o = m.includes(e);
                        return (0, E.jsxs)(
                          `span`,
                          {
                            className: `absolute top-0 flex flex-col items-center`,
                            style: {
                              left: `${(e / s.totalBurst) * 100}%`,
                              transform: n
                                ? `translateX(0)`
                                : r
                                  ? `translateX(-100%)`
                                  : `translateX(-50%)`,
                            },
                            children: [
                              (0, E.jsx)(`span`, {
                                className: `bg-token-border-heavy h-1.5 w-px`,
                              }),
                              a
                                ? (0, E.jsx)(`span`, {
                                    className: o ? void 0 : C.wideOnlyTickLabel,
                                    children: i.formatNumber(e),
                                  })
                                : null,
                            ],
                          },
                          `${e}-${t}`,
                        );
                      }),
                    }),
                  ],
                }),
                (0, E.jsxs)(`div`, {
                  className: `flex flex-col gap-1 text-xs`,
                  children: [
                    (0, E.jsx)(`div`, {
                      className: `flex flex-wrap items-center gap-x-4 gap-y-1`,
                      children: s.workload.map((e) =>
                        (0, E.jsxs)(
                          `span`,
                          {
                            className: `flex items-center gap-1.5`,
                            children: [
                              (0, E.jsx)(`span`, {
                                className: `h-2.5 w-2.5 rounded-full`,
                                style: { backgroundColor: D[e.id] },
                              }),
                              (0, E.jsx)(`span`, {
                                className: `font-semibold`,
                                children: e.id,
                              }),
                              (0, E.jsx)(`span`, {
                                className: `text-token-text-secondary`,
                                children: i.formatMessage(
                                  {
                                    id: `learningBlock.roundRobin.durationValue`,
                                    defaultMessage: `{value, number}{unit}`,
                                  },
                                  { value: e.burst, unit: h },
                                ),
                              }),
                            ],
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, E.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: i.formatMessage(
                        {
                          id: `learningBlock.roundRobin.metrics`,
                          defaultMessage: `First turns by {response, number}{unit} · {preemptions, number} preemptions · {switches, number} switches`,
                        },
                        {
                          response: s.lastFirstRun,
                          unit: h,
                          preemptions: s.totalPreemptions,
                          switches: s.totalContextSwitches,
                        },
                      ),
                    }),
                  ],
                }),
                (0, E.jsxs)(`div`, {
                  className: `flex flex-col gap-1.5 text-xs`,
                  children: [
                    (0, E.jsx)(`span`, {
                      className: `font-semibold`,
                      children: (0, E.jsx)(t, {
                        id: `learningBlock.roundRobin.queueHeading`,
                        defaultMessage: `Ready queue · head → tail`,
                      }),
                    }),
                    (0, E.jsx)(`div`, {
                      className: `flex min-h-9 items-stretch gap-1.5`,
                      children:
                        s.queue.length > 0
                          ? s.queue.map((e, t) =>
                              (0, E.jsxs)(
                                `div`,
                                {
                                  className: `flex min-w-0 flex-1 items-center justify-center gap-1 rounded-lg border px-1 text-xs`,
                                  style: {
                                    borderColor: D[e],
                                    backgroundColor:
                                      t === 0
                                        ? `var(--learning-block-accent-surface)`
                                        : O,
                                  },
                                  children: [
                                    (0, E.jsx)(`span`, {
                                      className: `font-semibold`,
                                      children: e,
                                    }),
                                    (0, E.jsx)(`span`, {
                                      className: `text-token-text-secondary`,
                                      children: i.formatMessage(
                                        {
                                          id: `learningBlock.roundRobin.durationValue`,
                                          defaultMessage: `{value, number}{unit}`,
                                        },
                                        { value: s.remaining[e], unit: h },
                                      ),
                                    }),
                                  ],
                                },
                                e,
                              ),
                            )
                          : (0, E.jsx)(`span`, {
                              className: `text-token-text-secondary flex items-center`,
                              children: (0, E.jsx)(t, {
                                id: `learningBlock.roundRobin.queueEmpty`,
                                defaultMessage: `All processes completed`,
                              }),
                            }),
                    }),
                    (0, E.jsx)(`div`, {
                      className: `text-token-text-secondary min-h-4`,
                      children:
                        s.completed.length > 0
                          ? i.formatMessage(
                              {
                                id: `learningBlock.roundRobin.completedProcesses`,
                                defaultMessage: `Completed · {processes}`,
                              },
                              {
                                processes: i.formatList(s.completed, {
                                  type: `conjunction`,
                                }),
                              },
                            )
                          : null,
                    }),
                  ],
                }),
              ],
            });
      }));
  }))();
}
N();
export {
  A as RoundRobinCpuSchedulingCaption,
  k as RoundRobinCpuSchedulingControls,
  M as RoundRobinCpuSchedulingVisualization,
};
//# sourceMappingURL=visualization-c390cc9a2c16.js.map
