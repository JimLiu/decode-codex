import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Ein as n,
  Nin as r,
  Oin as i,
  Rin as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { o as p, r as m } from "./input-selector-0899bf1ff342.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
import { a as y, t as b } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as x, r as S, t as C } from "./button-a9047f567576.js";
import {
  n as w,
  t as T,
} from "./use-learning-block-wide-layout-e19667543b03.js";
import { n as E, t as D } from "./type-178545bdd851.js";
var O, k, A, j, M;
function N() {
  return (N = e(() => {
    (D(),
      (O = E.parameters.workload.allowedValues),
      (k = E.parameters.workload.defaultValue),
      (A = {
        spaced: [
          { id: 1, arrival: 0, service: 3 },
          { id: 2, arrival: 4, service: 2 },
          { id: 3, arrival: 8, service: 3 },
          { id: 4, arrival: 12, service: 2 },
          { id: 5, arrival: 16, service: 3 },
        ],
        bursty: [
          { id: 1, arrival: 0, service: 4 },
          { id: 2, arrival: 1, service: 3 },
          { id: 3, arrival: 2, service: 2 },
          { id: 4, arrival: 4, service: 3 },
          { id: 5, arrival: 9, service: 2 },
        ],
      }),
      (j = (e) => {
        let t = O.includes(e.workload) ? e.workload : k,
          n = A[t].length * 2;
        return {
          workload: t,
          eventStep: Number.isFinite(e.event_step)
            ? Math.max(0, Math.min(n, Math.round(e.event_step)))
            : 0,
        };
      }),
      (M = (e, t) => {
        let n = A[e],
          r = n.length * 2,
          i = Math.max(0, Math.min(r, Math.round(t))),
          a = [],
          o = [],
          s = [],
          c = [],
          l = [{ x: 0, y: 0 }],
          u = 0,
          d = 0,
          f = null,
          p = null,
          m = null;
        for (let e = 1; e <= i; e += 1) {
          let e = n[u] ?? null,
            t = f !== null && (e === null || f <= e.arrival),
            r = t ? f : (e?.arrival ?? d),
            i = a.length;
          if (((d = r), l.push({ x: d, y: i }), t && p !== null)) {
            let e = p;
            o.push(e.id);
            let t = a.shift() ?? null;
            ((p = t), (f = t ? d + t.service : null));
            let n = t
              ? {
                  id: t.id,
                  arrival: t.arrival,
                  serviceStart: d,
                  wait: d - t.arrival,
                }
              : void 0;
            (n && s.push(n),
              (m = {
                kind: `completion`,
                time: d,
                customer: e.id,
                waitStarted: n,
              }));
          } else if (e !== null) {
            if (((u += 1), p === null)) {
              ((p = e), (f = d + e.service));
              let t = {
                id: e.id,
                arrival: e.arrival,
                serviceStart: d,
                wait: 0,
              };
              (s.push(t),
                (m = {
                  kind: `arrival`,
                  time: d,
                  customer: e.id,
                  waitStarted: t,
                }));
            } else
              (a.push(e), (m = { kind: `arrival`, time: d, customer: e.id }));
          }
          (l.push({ x: d, y: a.length }), m && c.push(m));
        }
        let h = n[u] ?? null,
          g =
            f !== null && (h === null || f <= h.arrival)
              ? `completion`
              : h
                ? `arrival`
                : null;
        return {
          clock: d,
          event: m,
          eventStep: i,
          eventCount: r,
          waiting: a,
          inService: p,
          departed: o,
          waits: s,
          nextArrival: h,
          nextCompletion: f,
          nextEventKind: g,
          processedEvents: c,
          trace: l,
          endTime: 20,
          maxWaiting: Math.max(...l.map(({ y: e }) => e)),
        };
      }));
  }))();
}
var P, F;
function I() {
  return (I = e(() => {
    ((P = `_visualization_aiddy_2`), (F = { visualization: P }));
  }))();
}
var L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (c(),
      i(),
      T(),
      l(),
      p(),
      h(),
      S(),
      y(),
      _(),
      N(),
      I(),
      (L = o()),
      (R = t({
        restart: {
          id: `learningBlock.discreteEventQueueSimulation.restart`,
          defaultMessage: `Restart`,
        },
        advance: {
          id: `learningBlock.discreteEventQueueSimulation.advance`,
          defaultMessage: `Next event`,
        },
      })),
      (z = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.discreteEventQueueSimulation.customer`,
            defaultMessage: `C{customer}`,
          },
          { customer: e.formatNumber(t, { useGrouping: !1 }) },
        )),
      (B = ({ children: e, tone: t = `muted` }) => {
        let n =
          t === `primary`
            ? `var(--learning-block-color-primary)`
            : t === `secondary`
              ? `var(--learning-block-color-secondary)`
              : `var(--text-secondary)`;
        return (0, L.jsx)(`span`, {
          className: `inline-flex h-6 min-w-6 items-center justify-center rounded-full border px-1.5 text-xs font-semibold`,
          style: {
            borderColor: n,
            color: n,
            background: t === `muted` ? `var(--bg-secondary)` : `transparent`,
          },
          children: e,
        });
      }),
      (V = ({ color: e }) =>
        (0, L.jsx)(`svg`, {
          "aria-hidden": !0,
          className: `h-4 w-full min-w-0`,
          viewBox: `0 0 18 16`,
          children: (0, L.jsx)(v, {
            from: { x: 1, y: 8 },
            to: { x: 17, y: 8 },
            variant: `roundedArrowAccent`,
            color: e,
            strokeWidth: 1.5,
            arrowHeadLength: 4,
            arrowHeadHalfWidth: 3,
          }),
        })),
      (H = ({ snapshot: e }) => {
        let t = a(),
          n = e.nextEventKind === `arrival`,
          i = e.nextEventKind === `completion`,
          o = e.eventCount / 2,
          s = [...e.waiting].reverse();
        return (0, L.jsxs)(`div`, {
          className: `flex w-full min-w-0 flex-col gap-1`,
          children: [
            (0, L.jsxs)(`div`, {
              className: `flex min-w-0 flex-wrap items-baseline justify-between gap-x-3 gap-y-1`,
              children: [
                (0, L.jsx)(`span`, {
                  className: `text-token-text-primary text-lg font-semibold tabular-nums`,
                  children: (0, L.jsx)(r, {
                    id: `learningBlock.discreteEventQueueSimulation.clock`,
                    defaultMessage: `Clock t = {time}`,
                    values: { time: t.formatNumber(e.clock) },
                  }),
                }),
                (0, L.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs tabular-nums`,
                  children: (0, L.jsx)(r, {
                    id: `learningBlock.discreteEventQueueSimulation.eventCount`,
                    defaultMessage: `Event {step} of {total}`,
                    values: {
                      step: t.formatNumber(e.eventStep),
                      total: t.formatNumber(e.eventCount),
                    },
                  }),
                }),
              ],
            }),
            (0, L.jsxs)(`div`, {
              className: `grid min-w-0 grid-cols-2 gap-2`,
              children: [
                (0, L.jsxs)(`div`, {
                  className: `flex min-h-11 min-w-0 flex-col justify-center rounded-xl border px-2 py-1`,
                  style: {
                    borderColor: n
                      ? `var(--learning-block-accent)`
                      : `var(--border-light)`,
                    background: n
                      ? `var(--learning-block-accent-surface)`
                      : `transparent`,
                  },
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs leading-4 break-words`,
                      children: (0, L.jsx)(r, {
                        id: `learningBlock.discreteEventQueueSimulation.nextArrival`,
                        defaultMessage: `Next arrival`,
                      }),
                    }),
                    (0, L.jsxs)(`span`, {
                      className: `text-token-text-primary text-xs leading-4 font-semibold tabular-nums`,
                      children: [
                        e.nextArrival
                          ? t.formatMessage(
                              {
                                id: `learningBlock.discreteEventQueueSimulation.arrivalValue`,
                                defaultMessage: `{customer} at t = {time}`,
                              },
                              {
                                customer: z(t, e.nextArrival.id),
                                time: t.formatNumber(e.nextArrival.arrival),
                              },
                            )
                          : t.formatMessage({
                              id: `learningBlock.discreteEventQueueSimulation.none`,
                              defaultMessage: `none`,
                            }),
                        n ? ` •` : null,
                      ],
                    }),
                  ],
                }),
                (0, L.jsxs)(`div`, {
                  className: `flex min-h-11 min-w-0 flex-col justify-center rounded-xl border px-2 py-1`,
                  style: {
                    borderColor: i
                      ? `var(--learning-block-accent)`
                      : `var(--border-light)`,
                    background: i
                      ? `var(--learning-block-accent-surface)`
                      : `transparent`,
                  },
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs leading-4 break-words`,
                      children: (0, L.jsx)(r, {
                        id: `learningBlock.discreteEventQueueSimulation.nextCompletion`,
                        defaultMessage: `Completion`,
                      }),
                    }),
                    (0, L.jsxs)(`span`, {
                      className: `text-token-text-primary text-xs leading-4 font-semibold tabular-nums`,
                      children: [
                        e.nextCompletion !== null && e.inService
                          ? t.formatMessage(
                              {
                                id: `learningBlock.discreteEventQueueSimulation.completionValue`,
                                defaultMessage: `{customer} · {start} + {service} → {time}`,
                              },
                              {
                                customer: z(t, e.inService.id),
                                start: t.formatNumber(
                                  e.nextCompletion - e.inService.service,
                                ),
                                service: t.formatNumber(e.inService.service),
                                time: t.formatNumber(e.nextCompletion),
                              },
                            )
                          : t.formatMessage({
                              id: `learningBlock.discreteEventQueueSimulation.none`,
                              defaultMessage: `none`,
                            }),
                        i ? ` •` : null,
                      ],
                    }),
                  ],
                }),
              ],
            }),
            (0, L.jsxs)(`div`, {
              className: `grid min-w-0 items-center gap-x-1`,
              style: {
                gridTemplateColumns: `minmax(0, 1fr) 14px minmax(0, 2fr) 14px minmax(0, 1fr) 14px minmax(0, 1fr)`,
              },
              children: [
                (0, L.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center gap-1`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-tertiary text-center text-xs leading-4 break-words`,
                      children: (0, L.jsx)(r, {
                        id: `learningBlock.discreteEventQueueSimulation.arrivals`,
                        defaultMessage: `Arrival`,
                      }),
                    }),
                    (0, L.jsx)(B, {
                      tone: `secondary`,
                      children: e.nextArrival ? z(t, e.nextArrival.id) : `–`,
                    }),
                  ],
                }),
                (0, L.jsx)(V, {
                  color: `var(--learning-block-color-secondary)`,
                }),
                (0, L.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center gap-1`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-tertiary text-center text-xs leading-4 break-words`,
                      children: (0, L.jsx)(r, {
                        id: `learningBlock.discreteEventQueueSimulation.waiting`,
                        defaultMessage: `FIFO · back → front`,
                      }),
                    }),
                    (0, L.jsx)(`div`, {
                      className: `flex h-7 w-full min-w-0 items-center justify-center gap-1 rounded-full border px-1`,
                      style: { borderColor: `var(--border-light)` },
                      children:
                        s.length === 0
                          ? (0, L.jsx)(`span`, {
                              className: `text-token-text-tertiary text-xs`,
                              children: `–`,
                            })
                          : s.map((e) =>
                              (0, L.jsx)(
                                B,
                                { tone: `primary`, children: z(t, e.id) },
                                e.id,
                              ),
                            ),
                    }),
                  ],
                }),
                (0, L.jsx)(V, { color: `var(--learning-block-color-primary)` }),
                (0, L.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center gap-1 rounded-xl border px-1 py-1`,
                  style: { borderColor: `var(--border-light)` },
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-tertiary text-center text-xs leading-4 break-words`,
                      children: (0, L.jsx)(r, {
                        id: `learningBlock.discreteEventQueueSimulation.server`,
                        defaultMessage: `Server`,
                      }),
                    }),
                    e.inService
                      ? (0, L.jsx)(B, {
                          tone: `primary`,
                          children: z(t, e.inService.id),
                        })
                      : (0, L.jsx)(`span`, {
                          className: `text-token-text-secondary text-xs font-semibold`,
                          children: (0, L.jsx)(r, {
                            id: `learningBlock.discreteEventQueueSimulation.idle`,
                            defaultMessage: `idle`,
                          }),
                        }),
                  ],
                }),
                (0, L.jsx)(V, { color: `var(--learning-block-color-primary)` }),
                (0, L.jsxs)(`div`, {
                  className: `flex min-w-0 flex-col items-center gap-1`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-tertiary text-center text-xs leading-4 break-words`,
                      children: (0, L.jsx)(r, {
                        id: `learningBlock.discreteEventQueueSimulation.departed`,
                        defaultMessage: `Done`,
                      }),
                    }),
                    (0, L.jsx)(B, {
                      children: t.formatNumber(e.departed.length),
                    }),
                  ],
                }),
              ],
            }),
            (0, L.jsxs)(`div`, {
              className: `flex min-w-0 flex-col gap-1`,
              children: [
                (0, L.jsx)(`span`, {
                  className: `text-token-text-secondary text-xs font-semibold`,
                  children: (0, L.jsx)(r, {
                    id: `learningBlock.discreteEventQueueSimulation.waits`,
                    defaultMessage: `Waits · arrival → service start`,
                  }),
                }),
                (0, L.jsx)(`div`, {
                  className: `grid min-h-8 min-w-0 gap-1`,
                  style: {
                    gridTemplateColumns: `repeat(${o}, minmax(0, 1fr))`,
                  },
                  children: Array.from({ length: o }, (n, r) => {
                    let i = e.waits[r];
                    return (0, L.jsx)(
                      `div`,
                      {
                        className: `flex min-w-0 flex-col items-center justify-center rounded-lg px-0.5 text-center text-xs leading-4 tabular-nums`,
                        style: { background: `var(--bg-secondary)` },
                        children: i
                          ? (0, L.jsxs)(L.Fragment, {
                              children: [
                                (0, L.jsx)(`span`, {
                                  className: `text-token-text-primary font-semibold`,
                                  children: z(t, i.id),
                                }),
                                (0, L.jsx)(`span`, {
                                  className: `text-token-text-secondary whitespace-nowrap`,
                                  children: t.formatMessage(
                                    {
                                      id: `learningBlock.discreteEventQueueSimulation.waitValue`,
                                      defaultMessage: `{arrival}→{start}·{wait}`,
                                    },
                                    {
                                      arrival: t.formatNumber(i.arrival),
                                      start: t.formatNumber(i.serviceStart),
                                      wait: t.formatNumber(i.wait),
                                    },
                                  ),
                                }),
                              ],
                            })
                          : (0, L.jsx)(`span`, {
                              className: `text-token-text-tertiary`,
                              children: `–`,
                            }),
                      },
                      r,
                    );
                  }),
                }),
              ],
            }),
          ],
        });
      }),
      (U = (e, t) => {
        let r = t.waiting.length
            ? t.waiting.map((t) => z(e, t.id)).join(`, `)
            : e.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.emptyQueueAria`,
                defaultMessage: `none`,
              }),
          i = t.waits.length
            ? t.waits
                .map((t) =>
                  e.formatMessage(
                    {
                      id: `learningBlock.discreteEventQueueSimulation.waitAria`,
                      defaultMessage: `{customer}: arrived {arrival}, started {start}, waited {wait}`,
                    },
                    {
                      customer: z(e, t.id),
                      arrival: e.formatNumber(t.arrival),
                      start: e.formatNumber(t.serviceStart),
                      wait: e.formatNumber(t.wait),
                    },
                  ),
                )
                .join(`; `)
            : e.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.noWaitsAria`,
                defaultMessage: `none revealed`,
              }),
          a = t.processedEvents.length
            ? t.processedEvents
                .map((t) =>
                  e.formatMessage(
                    t.kind === `arrival`
                      ? n({
                          id: `learningBlock.discreteEventQueueSimulation.arrivalHistoryAria`,
                          defaultMessage: `arrival of {customer} at {time}`,
                        })
                      : n({
                          id: `learningBlock.discreteEventQueueSimulation.completionHistoryAria`,
                          defaultMessage: `completion of {customer} at {time}`,
                        }),
                    {
                      customer: z(e, t.customer),
                      time: e.formatNumber(t.time),
                    },
                  ),
                )
                .join(`; `)
            : e.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.noHistoryAria`,
                defaultMessage: `none processed`,
              }),
          o =
            t.nextEventKind === `arrival` && t.nextArrival
              ? e.formatMessage(
                  {
                    id: `learningBlock.discreteEventQueueSimulation.nextArrivalAria`,
                    defaultMessage: `arrival of {customer} at {time}`,
                  },
                  {
                    customer: z(e, t.nextArrival.id),
                    time: e.formatNumber(t.nextArrival.arrival),
                  },
                )
              : t.nextEventKind === `completion` &&
                  t.nextCompletion !== null &&
                  t.inService
                ? e.formatMessage(
                    {
                      id: `learningBlock.discreteEventQueueSimulation.nextCompletionAria`,
                      defaultMessage: `completion of {customer}: start {start} plus service {service}, at {time}`,
                    },
                    {
                      customer: z(e, t.inService.id),
                      start: e.formatNumber(
                        t.nextCompletion - t.inService.service,
                      ),
                      service: e.formatNumber(t.inService.service),
                      time: e.formatNumber(t.nextCompletion),
                    },
                  )
                : e.formatMessage({
                    id: `learningBlock.discreteEventQueueSimulation.finishedAria`,
                    defaultMessage: `none`,
                  });
        return e.formatMessage(
          {
            id: `learningBlock.discreteEventQueueSimulation.aria`,
            defaultMessage: `Single-server FIFO queue at time {time}. Waiting from front to back: {queue}. {server}. Next event: {next}. {departed} departed. Peak queue length: {peak}. Waits: {waits}. Processed events: {history}.`,
          },
          {
            time: e.formatNumber(t.clock),
            queue: r,
            server: t.inService
              ? e.formatMessage(
                  {
                    id: `learningBlock.discreteEventQueueSimulation.serverBusyAria`,
                    defaultMessage: `{customer} in service`,
                  },
                  { customer: z(e, t.inService.id) },
                )
              : e.formatMessage({
                  id: `learningBlock.discreteEventQueueSimulation.serverIdleAria`,
                  defaultMessage: `server idle`,
                }),
            next: o,
            departed: e.formatNumber(t.departed.length),
            peak: e.formatNumber(t.maxWaiting),
            waits: i,
            history: a,
          },
        );
      }),
      (W = ({ ariaLabel: e, isWideLayout: t, snapshot: n }) => {
        let r = a(),
          i = n.processedEvents
            .filter(({ kind: e }) => e === `arrival`)
            .map(({ time: e }) => ({ x: e, y: 2.95 })),
          o = n.processedEvents
            .filter(({ kind: e }) => e === `completion`)
            .map(({ time: e }) => ({ x: e, y: 2.6 }));
        return (0, L.jsx)(b, {
          ariaLabel: e,
          canvasSize: {
            width: t ? 720 : 360,
            height: t ? 140 : 164,
            padding: 0,
          },
          presentationMode: `standard`,
          viewport: {
            mode: `bounds`,
            bounds: { xMin: 0, xMax: 21, yMin: 0, yMax: 3.7 },
            equalScale: !1,
            paddingUnits: 0,
          },
          xAxisLabel: r.formatMessage({
            id: `learningBlock.discreteEventQueueSimulation.timeAxis`,
            defaultMessage: `simulated time`,
          }),
          yAxisLabel: r.formatMessage({
            id: `learningBlock.discreteEventQueueSimulation.waitingAxis`,
            defaultMessage: `Waiting`,
          }),
          legend: [
            {
              label: r.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.arrivalLegend`,
                defaultMessage: `Arr.`,
              }),
              stroke: `var(--learning-block-color-secondary)`,
            },
            {
              label: r.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.completionLegend`,
                defaultMessage: `Comp.`,
              }),
              stroke: `var(--learning-block-color-companion)`,
            },
          ],
          series: [
            {
              kind: `polyline`,
              points: n.trace,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 2.5,
            },
            {
              kind: `point-collection`,
              points: [{ x: n.clock, y: n.waiting.length }],
              fill: `var(--learning-block-color-primary)`,
              radius: 4,
            },
            {
              kind: `line-segment`,
              from: { x: n.clock, y: 0 },
              to: { x: n.clock, y: 3.5 },
              stroke: `var(--learning-block-accent)`,
              strokeDasharray: `4 4`,
              strokeWidth: 1.5,
            },
            {
              kind: `point-collection`,
              points: i,
              radius: 3,
              fill: `var(--learning-block-color-secondary)`,
            },
            {
              kind: `point-collection`,
              points: o,
              radius: 3,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: 1.5,
            },
          ],
          showCoordinateTooltip: !1,
        });
      }),
      (G = ({ presentationMode: e = `standard`, values: t }) => {
        let n = a(),
          r = j(t),
          i = M(r.workload, r.eventStep),
          o = U(n, i),
          { isWideLayout: s, visualizationRef: c } = w({
            disabled: e === `thumbnail`,
            minWidth: 640,
          });
        return e === `thumbnail`
          ? (0, L.jsxs)(`div`, {
              "aria-label": o,
              className: `flex h-20 w-full min-w-0 flex-col items-center justify-center gap-2`,
              role: `img`,
              children: [
                (0, L.jsxs)(`div`, {
                  className: `grid w-full grid-cols-[1fr_12px_2fr_12px_1fr] items-center gap-0.5`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `mx-auto h-3 w-3 rounded-full border`,
                      style: {
                        borderColor: `var(--learning-block-color-secondary)`,
                        background: i.nextArrival
                          ? `var(--learning-block-color-secondary)`
                          : `transparent`,
                      },
                    }),
                    (0, L.jsx)(V, {
                      color: `var(--learning-block-color-secondary)`,
                    }),
                    (0, L.jsx)(`span`, {
                      className: `flex h-4 min-w-0 items-center justify-end gap-px rounded-full border px-1`,
                      style: {
                        borderColor: `var(--learning-block-color-primary)`,
                      },
                      children: i.waiting.map((e) =>
                        (0, L.jsx)(
                          `span`,
                          {
                            className: `h-2 w-2 rounded-full`,
                            style: {
                              background: `var(--learning-block-color-primary)`,
                            },
                          },
                          e.id,
                        ),
                      ),
                    }),
                    (0, L.jsx)(V, {
                      color: `var(--learning-block-color-primary)`,
                    }),
                    (0, L.jsx)(`span`, {
                      className: `mx-auto h-4 w-4 rounded border`,
                      style: {
                        borderColor: `var(--learning-block-color-primary)`,
                        background: i.inService
                          ? `var(--learning-block-color-primary)`
                          : `transparent`,
                      },
                    }),
                  ],
                }),
                (0, L.jsx)(`div`, {
                  className: `h-1 w-full overflow-hidden rounded-full`,
                  style: { background: `var(--bg-secondary)` },
                  children: (0, L.jsx)(`div`, {
                    className: `h-full rounded-full`,
                    style: {
                      background: `var(--learning-block-accent)`,
                      width: `${Math.max(5, (i.clock / i.endTime) * 100)}%`,
                    },
                  }),
                }),
              ],
            })
          : (0, L.jsxs)(`div`, {
              ref: c,
              "aria-label": o,
              className: `${F.visualization} text-token-text-primary w-full min-w-0`,
              role: `img`,
              children: [
                (0, L.jsx)(H, { snapshot: i }),
                (0, L.jsx)(W, { ariaLabel: o, isWideLayout: s, snapshot: i }),
              ],
            });
      }),
      (K = (e) => {
        let t = j(e);
        return { safe: t, snapshot: M(t.workload, t.eventStep) };
      }),
      (q = ({ setValues: e, values: t }) => {
        let n = a(),
          { safe: i, snapshot: o } = K(t),
          c = m([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.spaced`,
                defaultMessage: `Spaced`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.discreteEventQueueSimulation.burst`,
                defaultMessage: `Bursty`,
              }),
            },
          ]),
          l = o.eventStep >= o.eventCount;
        return (0, L.jsxs)(d, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.discreteEventQueueSimulation.controlsHelp`,
            defaultMessage: `Choose spaced or bursty arrivals, then advance to the earliest scheduled event. Restart when the trace is complete.`,
          }),
          children: [
            (0, L.jsx)(g, {
              inputs: [
                {
                  min: 0,
                  max: O.length - 1,
                  step: 1,
                  value: O.indexOf(i.workload),
                  options: c,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.discreteEventQueueSimulation.patternAria`,
                    defaultMessage: `Arrival pattern`,
                  }),
                  onChange: (t) =>
                    e(
                      { workload: O[Math.round(t)] ?? `bursty`, event_step: 0 },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, L.jsxs)(x, {
              columns: 2,
              children: [
                (0, L.jsx)(C, {
                  disabled: o.eventStep === 0,
                  onClick: () =>
                    e(
                      { ...t, event_step: 0 },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                    ),
                  children: (0, L.jsx)(r, {
                    id: `learningBlock.discreteEventQueueSimulation.reset`,
                    defaultMessage: `Reset`,
                  }),
                }),
                (0, L.jsx)(C, {
                  onClick: () =>
                    e(
                      { ...t, event_step: l ? 0 : o.eventStep + 1 },
                      s.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT,
                    ),
                  children: (0, L.jsx)(r, { ...R[l ? `restart` : `advance`] }),
                }),
              ],
            }),
          ],
        });
      }),
      (J = ({ values: e }) => {
        let t = a(),
          { snapshot: n } = K(e);
        if (n.event === null) return null;
        let r, i;
        return (
          n.event.kind === `arrival`
            ? ((r = t.formatMessage(
                {
                  id: `learningBlock.discreteEventQueueSimulation.arrivalTitle`,
                  defaultMessage: `Arrival at t = {time}`,
                },
                { time: t.formatNumber(n.event.time) },
              )),
              (i = n.event.waitStarted
                ? t.formatMessage(
                    {
                      id: `learningBlock.discreteEventQueueSimulation.arrivalStarts`,
                      defaultMessage: `{customer} starts immediately; wait = 0.`,
                    },
                    { customer: z(t, n.event.customer) },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.discreteEventQueueSimulation.arrivalWaits`,
                      defaultMessage: `{customer} finds the server busy and joins the back.`,
                    },
                    { customer: z(t, n.event.customer) },
                  )))
            : ((r = t.formatMessage(
                {
                  id: `learningBlock.discreteEventQueueSimulation.completionTitle`,
                  defaultMessage: `Completion at t = {time}`,
                },
                { time: t.formatNumber(n.event.time) },
              )),
              (i = n.event.waitStarted
                ? t.formatMessage(
                    {
                      id: `learningBlock.discreteEventQueueSimulation.completionStarts`,
                      defaultMessage: `{completed} departs; {started} starts after waiting {wait}.`,
                    },
                    {
                      completed: z(t, n.event.customer),
                      started: z(t, n.event.waitStarted.id),
                      wait: t.formatNumber(n.event.waitStarted.wait),
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.discreteEventQueueSimulation.completionIdle`,
                      defaultMessage: `{customer} departs; the server is idle.`,
                    },
                    { customer: z(t, n.event.customer) },
                  ))),
          (0, L.jsxs)(f, {
            reserveLines: 2,
            children: [
              (0, L.jsx)(u, { content: r, variant: `title` }),
              (0, L.jsx)(u, { content: i }),
            ],
          })
        );
      }));
  }))();
}
Y();
export {
  J as DiscreteEventQueueSimulationCaption,
  q as DiscreteEventQueueSimulationControls,
  G as DiscreteEventQueueSimulationVisualization,
};
//# sourceMappingURL=visualization-8519734969bd.js.map
