import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
var h, g, _, v, y, b, x;
function S() {
  return (S = e(() => {
    ((h = [
      { id: `A`, cpuBursts: [4, 2], ioBursts: [4] },
      { id: `B`, cpuBursts: [10], ioBursts: [] },
      { id: `C`, cpuBursts: [3], ioBursts: [] },
    ]),
      (g = [
        { id: `A`, cpuBursts: [6], ioBursts: [] },
        { id: `B`, cpuBursts: [10], ioBursts: [] },
        { id: `C`, cpuBursts: [3], ioBursts: [] },
      ]),
      (_ = h.reduce((e, t) => e + t.cpuBursts.reduce((e, t) => e + t, 0), 0)),
      (v = (e) =>
        e.reduce((e, t, n) => {
          let r = e.at(-1);
          return r?.state === t
            ? ((r.end = n + 1), e)
            : (e.push({ state: t, start: n, end: n + 1 }), e);
        }, [])),
      (y = ({ workload: e, quantum: t }) => ({
        workload: e === `cpu-bound` ? `cpu-bound` : `mixed-cpu-and-io`,
        quantum: Number.isFinite(t)
          ? Math.min(8, Math.max(1, Math.round(t)))
          : 2,
      })),
      (b = (e, t = `mixed-cpu-and-io`) => {
        let n = t === `cpu-bound` ? g : h,
          r = { A: 0, B: 0, C: 0 },
          i = Object.fromEntries(n.map(({ id: e, cpuBursts: t }) => [e, t[0]])),
          a = [],
          o = [],
          s = [`A`, `B`, `C`],
          c = [],
          l = {},
          u = 0,
          d = () => {
            for (a.sort((e, t) => e.until - t.until); a[0] && a[0].until <= u; )
              s.push(a.shift().job);
          };
        for (; s.length || a.length; ) {
          if (!s.length) {
            ((u = a[0].until), d());
            continue;
          }
          let t = s.shift();
          l[t] ??= u;
          let f = Math.min(i[t], e ?? i[t]),
            p = u;
          if (((u += f), (i[t] -= f), d(), i[t] > 0)) {
            (c.push({ job: t, start: p, end: u, cause: `quantum` }), s.push(t));
            continue;
          }
          let m = n.find(({ id: e }) => e === t),
            h = r[t];
          r[t] += 1;
          let g = m.cpuBursts[r[t]];
          if (g === void 0) {
            c.push({ job: t, start: p, end: u, cause: `complete` });
            continue;
          }
          let _ = u + m.ioBursts[h];
          ((i[t] = g),
            a.push({ job: t, start: u, until: _ }),
            o.push({ job: t, start: u, end: _ }),
            c.push({ job: t, start: p, end: u, cause: `block` }));
        }
        let f = u,
          p = Object.fromEntries(
            n.map(({ id: e }) => [
              e,
              c.findLast(({ job: t, cause: n }) => t === e && n === `complete`)
                .end,
            ]),
          );
        return {
          segments: c,
          states: Object.fromEntries(
            n.map(({ id: e }) => [
              e,
              Array.from({ length: f }, (t, n) =>
                c.some(
                  ({ job: t, start: r, end: i }) => t === e && r <= n && n < i,
                )
                  ? `running`
                  : o.some(
                        ({ job: t, start: r, end: i }) =>
                          t === e && r <= n && n < i,
                      )
                    ? `blocked`
                    : n < p[e]
                      ? `ready`
                      : `complete`,
              ),
            ]),
          ),
          firstService: l,
          finishTime: f,
        };
      }),
      (x = (e) => {
        let t = y(e),
          n = b(void 0, t.workload),
          r = b(t.quantum, t.workload);
        return {
          ...t,
          multiprogramming: n,
          timeSharing: r,
          preemptions: r.segments.filter(({ cause: e }) => e === `quantum`)
            .length,
        };
      }));
  }))();
}
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W;
function G() {
  return (G = e(() => {
    ((C = `_timeline_150j8_1`),
      (w = `_trackRow_150j8_6`),
      (T = `_cpuRow_150j8_14`),
      (E = `_thumbnail_150j8_23`),
      (D = `_thumbnailRow_150j8_33`),
      (O = `_thumbnailSegment_150j8_40`),
      (k = `_segment_150j8_50`),
      (A = `_preempted_150j8_60`),
      (j = `_jobA_150j8_68`),
      (M = `_jobB_150j8_72`),
      (N = `_jobC_150j8_76`),
      (P = `_markers_150j8_80`),
      (F = `_scale_150j8_86`),
      (I = `_tick_150j8_92`),
      (L = `_marker_150j8_80`),
      (R = `_stateTrack_150j8_115`),
      (z = `_stateRun_150j8_122`),
      (B = `_ready_150j8_132`),
      (V = `_blocked_150j8_137`),
      (H = `_preemptionKey_150j8_143`),
      (U = `_blockedKey_150j8_151`),
      (W = {
        timeline: C,
        trackRow: w,
        cpuRow: T,
        thumbnail: E,
        thumbnailRow: D,
        thumbnailSegment: O,
        segment: k,
        preempted: A,
        jobA: j,
        jobB: M,
        jobC: N,
        markers: P,
        scale: F,
        tick: I,
        marker: L,
        stateTrack: R,
        stateRun: z,
        ready: B,
        blocked: V,
        preemptionKey: H,
        blockedKey: U,
      }));
  }))();
}
var K, q, J, Y, X, Z, Q, $;
function ee() {
  return (ee = e(() => {
    (i(),
      n(),
      o(),
      u(),
      p(),
      S(),
      G(),
      (K = a()),
      (q = [`A`, `B`, `C`]),
      (J = d([
        { value: 0, label: `CPU + I/O` },
        { value: 1, label: `CPU-bound` },
      ])),
      (Y = (e) => (e === `A` ? W.jobA : e === `B` ? W.jobB : W.jobC)),
      (X = ({ title: e, schedule: n, blockLabel: r }) =>
        (0, K.jsxs)(`div`, {
          className: W.timeline,
          children: [
            (0, K.jsx)(`div`, {
              className: `mb-1 flex min-w-0 items-center text-xs`,
              children: (0, K.jsx)(`span`, {
                className: `text-token-text-primary font-semibold`,
                children: e,
              }),
            }),
            (0, K.jsxs)(`div`, {
              className: W.trackRow,
              children: [
                (0, K.jsx)(`span`, { "aria-hidden": `true` }),
                (0, K.jsx)(`div`, {
                  className: W.cpuRow,
                  children: n.segments.map((e) =>
                    (0, K.jsx)(
                      `div`,
                      {
                        className: t(
                          W.segment,
                          Y(e.job),
                          e.cause === `quantum` && W.preempted,
                          `text-xs font-semibold`,
                        ),
                        style: { flex: e.end - e.start },
                        children: e.job,
                      },
                      `${e.job}-${e.start}`,
                    ),
                  ),
                }),
              ],
            }),
            (0, K.jsxs)(`div`, {
              className: W.trackRow,
              children: [
                (0, K.jsx)(`span`, { "aria-hidden": `true` }),
                (0, K.jsx)(`div`, {
                  className: W.markers,
                  children: n.segments
                    .filter(({ cause: e }) => e !== `quantum`)
                    .map((e) =>
                      (0, K.jsx)(
                        `span`,
                        {
                          className: t(W.marker, `text-xs`),
                          style: { left: `${(e.end / _) * 100}%` },
                          children: e.cause === `block` ? r : `✓`,
                        },
                        `cause-${e.job}-${e.end}`,
                      ),
                    ),
                }),
              ],
            }),
            q.map((e) =>
              (0, K.jsxs)(
                `div`,
                {
                  className: W.trackRow,
                  children: [
                    (0, K.jsx)(`span`, {
                      className: `text-token-text-secondary text-xs font-semibold`,
                      children: e,
                    }),
                    (0, K.jsx)(`div`, {
                      className: W.stateTrack,
                      children: v(n.states[e]).map((n) =>
                        (0, K.jsx)(
                          `span`,
                          {
                            "aria-hidden": `true`,
                            className: t(
                              W.stateRun,
                              n.state === `running` && Y(e),
                              n.state === `ready` && W.ready,
                              n.state === `blocked` && W.blocked,
                              `text-xs`,
                            ),
                            style: { flex: n.end - n.start },
                            children: n.state === `blocked` ? r : null,
                          },
                          `${e}-${n.start}`,
                        ),
                      ),
                    }),
                  ],
                },
                `state-${e}`,
              ),
            ),
          ],
        })),
      (Z = ({ values: e, presentationMode: n }) => {
        let i = r(),
          {
            workload: a,
            quantum: o,
            multiprogramming: s,
            timeSharing: c,
            preemptions: l,
          } = x(e),
          u = n === `thumbnail`,
          d = i.formatMessage(
            {
              id: `learningBlocks.multiprogrammingTimeSharing.visual.aria`,
              defaultMessage: `Aligned CPU timelines for three jobs. Multiprogramming first serves A, B, and C at times {multiprogrammingA}, {multiprogrammingB}, and {multiprogrammingC}; time-sharing with quantum {quantum} first serves them at {timeSharingA}, {timeSharingB}, and {timeSharingC}, with {preemptions} timer preemptions. {workload, select, mixed {A blocks for four time units in both timelines.} cpu {No job blocks for I/O.} other {}} Only one job runs at a time.`,
            },
            {
              multiprogrammingA: i.formatNumber(s.firstService.A),
              multiprogrammingB: i.formatNumber(s.firstService.B),
              multiprogrammingC: i.formatNumber(s.firstService.C),
              quantum: i.formatNumber(o),
              timeSharingA: i.formatNumber(c.firstService.A),
              timeSharingB: i.formatNumber(c.firstService.B),
              timeSharingC: i.formatNumber(c.firstService.C),
              preemptions: i.formatNumber(l),
              workload: a === `cpu-bound` ? `cpu` : `mixed`,
            },
          );
        if (u)
          return (0, K.jsx)(`div`, {
            "aria-label": d,
            className: W.thumbnail,
            role: `img`,
            children: [s, c].map((e, n) =>
              (0, K.jsx)(
                `div`,
                {
                  className: W.thumbnailRow,
                  children: e.segments.map((e) =>
                    (0, K.jsx)(
                      `span`,
                      {
                        className: t(W.thumbnailSegment, Y(e.job)),
                        style: { flex: e.end - e.start },
                      },
                      `thumbnail-${n}-${e.job}-${e.start}`,
                    ),
                  ),
                },
                `thumbnail-${n}`,
              ),
            ),
          });
        let f = i.formatMessage({
          id: `learningBlocks.multiprogrammingTimeSharing.ioMarker`,
          defaultMessage: `I/O`,
        });
        return (0, K.jsxs)(`div`, {
          "aria-label": d,
          "data-learning-block-wide-width": `full`,
          className: t(`w-full`, `text-token-text-primary min-w-0 px-6 py-6`),
          role: `img`,
          children: [
            (0, K.jsx)(`div`, {
              className: `text-token-text-secondary mb-1 px-2.5 text-xs`,
              children: i.formatMessage({
                id: `learningBlocks.multiprogrammingTimeSharing.cpu`,
                defaultMessage: `one CPU · time →`,
              }),
            }),
            (0, K.jsx)(`div`, {
              className: W.scale,
              children: [0, 5, 10, 15, 19].map((e) =>
                (0, K.jsx)(
                  `span`,
                  {
                    className: t(W.tick, `text-xs`),
                    style: { left: `${(e / _) * 100}%` },
                    children: i.formatNumber(e),
                  },
                  `tick-${e}`,
                ),
              ),
            }),
            (0, K.jsx)(X, {
              blockLabel: f,
              schedule: s,
              title: i.formatMessage({
                id: `learningBlocks.multiprogrammingTimeSharing.multiprogramming`,
                defaultMessage: `Multiprogramming · block or finish`,
              }),
            }),
            (0, K.jsx)(X, {
              blockLabel: f,
              schedule: c,
              title: i.formatMessage(
                {
                  id: `learningBlocks.multiprogrammingTimeSharing.timeSharing`,
                  defaultMessage: `Time-sharing · q = {quantum}`,
                },
                { quantum: i.formatNumber(o) },
              ),
            }),
            (0, K.jsxs)(`div`, {
              className: `text-token-text-secondary mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs`,
              children: [
                (0, K.jsxs)(`span`, {
                  children: [
                    (0, K.jsx)(`span`, {
                      "aria-hidden": `true`,
                      className: W.preemptionKey,
                    }),
                    i.formatMessage(
                      {
                        id: `learningBlocks.multiprogrammingTimeSharing.preemptions`,
                        defaultMessage: `{count, plural, one {# preemption} other {# preemptions}}`,
                      },
                      { count: l },
                    ),
                  ],
                }),
                a === `mixed-cpu-and-io`
                  ? (0, K.jsxs)(`span`, {
                      children: [
                        f,
                        ` `,
                        i.formatMessage({
                          id: `learningBlocks.multiprogrammingTimeSharing.block`,
                          defaultMessage: `block`,
                        }),
                      ],
                    })
                  : null,
                (0, K.jsxs)(`span`, {
                  children: [
                    `✓`,
                    ` `,
                    i.formatMessage({
                      id: `learningBlocks.multiprogrammingTimeSharing.finish`,
                      defaultMessage: `finish`,
                    }),
                  ],
                }),
                (0, K.jsxs)(`span`, {
                  children: [
                    `□`,
                    ` `,
                    i.formatMessage({
                      id: `learningBlocks.multiprogrammingTimeSharing.ready`,
                      defaultMessage: `ready`,
                    }),
                  ],
                }),
                a === `mixed-cpu-and-io`
                  ? (0, K.jsxs)(`span`, {
                      children: [
                        (0, K.jsx)(`span`, {
                          "aria-hidden": `true`,
                          className: W.blockedKey,
                        }),
                        i.formatMessage({
                          id: `learningBlocks.multiprogrammingTimeSharing.blocked`,
                          defaultMessage: `blocked`,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
          ],
        });
      }),
      (Q = ({ values: e, setValues: t }) => {
        let n = r(),
          { workload: i, quantum: a } = x(e);
        return (0, K.jsx)(c, {
          children: (0, K.jsx)(m, {
            inputs: [
              f(`workload`, { min: 0, max: 1, step: 1 }, e, t, {
                value: +(i === `cpu-bound`),
                mapValue: (e) => (e === 1 ? `cpu-bound` : `mixed-cpu-and-io`),
                options: J.map((e) => ({
                  ...e,
                  label:
                    e.value === 0
                      ? n.formatMessage({
                          id: `learningBlocks.multiprogrammingTimeSharing.workload.mixed`,
                          defaultMessage: `CPU + I/O`,
                        })
                      : n.formatMessage({
                          id: `learningBlocks.multiprogrammingTimeSharing.workload.cpuBound`,
                          defaultMessage: `CPU-bound`,
                        }),
                })),
                variable: ``,
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.multiprogrammingTimeSharing.workload.aria`,
                  defaultMessage: `Workload to schedule`,
                }),
              }),
              f(`quantum`, { min: 1, max: 8, step: 1 }, e, t, {
                value: a,
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: n.formatMessage(
                  {
                    id: `learningBlocks.multiprogrammingTimeSharing.quantumControl`,
                    defaultMessage: `Quantum · {quantum}`,
                  },
                  { quantum: n.formatNumber(a) },
                ),
                variableFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.multiprogrammingTimeSharing.quantumControl.aria`,
                  defaultMessage: `Time-sharing quantum`,
                }),
                ariaValueText: n.formatMessage(
                  {
                    id: `learningBlocks.multiprogrammingTimeSharing.quantumControl.value`,
                    defaultMessage: `{quantum} time units`,
                  },
                  { quantum: n.formatNumber(a) },
                ),
              }),
            ],
          }),
        });
      }),
      ($ = ({ values: e }) => {
        let t = r(),
          {
            workload: n,
            quantum: i,
            multiprogramming: a,
            timeSharing: o,
            preemptions: c,
          } = x(e);
        return (0, K.jsx)(l, {
          reserveLines: 1,
          children: (0, K.jsx)(s, {
            content:
              n === `mixed-cpu-and-io`
                ? t.formatMessage(
                    {
                      id: `learningBlocks.multiprogrammingTimeSharing.caption.mixed`,
                      defaultMessage: `A blocks at 4; B runs. q = {quantum}: C runs at {timeSharingC} vs {multiprogrammingC} · {preemptions, plural, one {# preemption} other {# preemptions}}`,
                    },
                    {
                      quantum: t.formatNumber(i),
                      timeSharingC: t.formatNumber(o.firstService.C),
                      multiprogrammingC: t.formatNumber(a.firstService.C),
                      preemptions: c,
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlocks.multiprogrammingTimeSharing.caption.cpuBound`,
                      defaultMessage: `No I/O. q = {quantum}: C runs at {timeSharingC} vs {multiprogrammingC} · {preemptions, plural, one {# preemption} other {# preemptions}}`,
                    },
                    {
                      quantum: t.formatNumber(i),
                      timeSharingC: t.formatNumber(o.firstService.C),
                      multiprogrammingC: t.formatNumber(a.firstService.C),
                      preemptions: c,
                    },
                  ),
          }),
        });
      }));
  }))();
}
ee();
export { $ as Caption, Q as Controls, Z as Visualization };
//# sourceMappingURL=visualization-f1ed6a54e600.js.map
