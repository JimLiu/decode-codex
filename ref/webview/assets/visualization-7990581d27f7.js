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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
} from "./model-8a2addb2a518.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      (C = i()),
      n(),
      c(),
      m(),
      f(),
      g(),
      v(),
      (w = a()),
      (T = { width: 640, height: 400 }),
      (E = { width: 112, height: 80 }),
      (D = 112),
      (O = 240),
      (k = { A: 112, B: 112, C: 264, D: 264, E: 416, F: 416 }),
      (A = { A: D, B: O, C: D, D: O, E: D, F: O }),
      (j = `var(--text-primary)`),
      (M = `var(--text-secondary)`),
      (N = `var(--learning-block-accent)`),
      (P = `var(--bg-secondary)`),
      (F = `color-mix(in srgb, var(--learning-block-accent) 11%, var(--learning-block-visualization-surface, var(--bg-primary)))`),
      (I = `color-mix(in srgb, var(--text-secondary) 58%, transparent)`),
      (L = ({ children: e, className: t = `text-xs`, ...n }) =>
        (0, w.jsx)(`text`, { ...n, className: t, children: e })),
      (R = (e) => e.join(` → `)),
      (z = (e) => e.criticalPaths.map(R).join(`  /  `)),
      (B = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlock.criticalPathNetwork.days`,
            defaultMessage: `{days, plural, one {# day} other {# days}}`,
          },
          { days: t },
        )),
      (V = [
        {
          id: `start-A`,
          toTask: `A`,
          from: { x: 78.4, y: 196.8 },
          to: { x: 112, y: 152 },
          critical: (e) => e.tasks.A.critical && e.tasks.A.earlyStart === 0,
        },
        {
          id: `start-B`,
          toTask: `B`,
          from: { x: 78.4, y: 235.2 },
          to: { x: 112, y: 280 },
          critical: (e) => e.tasks.B.critical && e.tasks.B.earlyStart === 0,
        },
        {
          id: `A-C`,
          fromTask: `A`,
          toTask: `C`,
          from: { x: 224, y: 152 },
          to: { x: 264, y: 152 },
          critical: (e) => e.criticalEdges.has(`A-C`),
        },
        {
          id: `A-D`,
          fromTask: `A`,
          toTask: `D`,
          from: { x: 224, y: 176 },
          to: { x: 264, y: 256 },
          critical: (e) => e.criticalEdges.has(`A-D`),
        },
        {
          id: `B-D`,
          fromTask: `B`,
          toTask: `D`,
          from: { x: 224, y: 280 },
          to: { x: 264, y: 280 },
          critical: (e) => e.criticalEdges.has(`B-D`),
        },
        {
          id: `C-E`,
          fromTask: `C`,
          toTask: `E`,
          from: { x: 376, y: 152 },
          to: { x: 416, y: 152 },
          critical: (e) => e.criticalEdges.has(`C-E`),
        },
        {
          id: `D-F`,
          fromTask: `D`,
          toTask: `F`,
          from: { x: 376, y: 280 },
          to: { x: 416, y: 280 },
          critical: (e) => e.criticalEdges.has(`D-F`),
        },
        {
          id: `E-finish`,
          fromTask: `E`,
          from: { x: 528, y: 152 },
          to: { x: 561.6, y: 196.8 },
          critical: (e) =>
            e.tasks.E.critical && e.tasks.E.earlyFinish === e.projectDuration,
        },
        {
          id: `F-finish`,
          fromTask: `F`,
          from: { x: 528, y: 280 },
          to: { x: 561.6, y: 235.2 },
          critical: (e) =>
            e.tasks.F.critical && e.tasks.F.earlyFinish === e.projectDuration,
        },
      ]),
      (H = ({ analysis: e, intl: t, taskId: n, thumbnail: r }) => {
        let i = e.tasks[n],
          a = k[n],
          o = A[n];
        return (0, w.jsxs)(`g`, {
          "data-task-id": n,
          "data-critical": i.critical ? `true` : `false`,
          children: [
            (0, w.jsx)(`rect`, {
              x: a,
              y: o,
              width: E.width,
              height: E.height,
              rx: `8`,
              fill: i.critical ? F : P,
            }),
            (0, w.jsx)(`text`, {
              x: a + 12,
              y: o + 16,
              fill: i.critical ? N : j,
              className: `text-xs font-semibold`,
              textAnchor: `middle`,
              dominantBaseline: `middle`,
              children: n,
            }),
            (0, w.jsx)(L, {
              x: a + E.width - 12,
              y: o + 16,
              fill: j,
              className: `text-xs font-semibold`,
              textAnchor: `end`,
              dominantBaseline: `middle`,
              children: B(t, i.duration),
            }),
            r
              ? null
              : (0, w.jsxs)(w.Fragment, {
                  children: [
                    (0, w.jsx)(L, {
                      x: a + 12,
                      y: o + 52,
                      fill: M,
                      dominantBaseline: `middle`,
                      children: t.formatMessage(
                        {
                          id: `learningBlock.criticalPathNetwork.earlyStartValue`,
                          defaultMessage: `Start {time, number}`,
                        },
                        { time: i.earlyStart },
                      ),
                    }),
                    (0, w.jsx)(L, {
                      x: a + E.width - 12,
                      y: o + 52,
                      fill: M,
                      textAnchor: `end`,
                      dominantBaseline: `middle`,
                      children: t.formatMessage(
                        {
                          id: `learningBlock.criticalPathNetwork.earlyFinishValue`,
                          defaultMessage: `End {time, number}`,
                        },
                        { time: i.earlyFinish },
                      ),
                    }),
                    (0, w.jsx)(L, {
                      x: a + E.width / 2,
                      y: o + 68,
                      fill: i.critical ? N : M,
                      className: i.critical
                        ? `text-xs font-semibold`
                        : `text-xs`,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      children: t.formatMessage(
                        {
                          id: `learningBlock.criticalPathNetwork.totalFloatValue`,
                          defaultMessage: `Total float {float} d`,
                        },
                        { float: i.slack },
                      ),
                    }),
                  ],
                }),
          ],
        });
      }),
      (U = ({ values: e, setValues: t }) => {
        "use forget";
        let n = r(),
          i = y(e).values,
          a = p(n),
          s = (e, n) => {
            (0, C.startTransition)(() => {
              t(
                (t) => x({ ...t, [e]: n }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          c = S.map((e) => {
            let t = `duration${e}Days`,
              r = b[e];
            return {
              variable: n.formatMessage(
                {
                  id: `learningBlock.criticalPathNetwork.taskLabel`,
                  defaultMessage: `Activity {task}`,
                },
                { task: e },
              ),
              unit: n.formatMessage({
                id: `learningBlock.criticalPathNetwork.daysUnit`,
                defaultMessage: `days`,
              }),
              min: r.min,
              max: r.max,
              step: r.step,
              value: i[t],
              ...a,
              ariaLabel: n.formatMessage(
                {
                  id: `learningBlock.criticalPathNetwork.durationAriaLabel`,
                  defaultMessage: `Activity {task} duration in days`,
                },
                { task: e },
              ),
              onChange: (e) => s(t, e),
            };
          });
        return (0, w.jsx)(u, { children: (0, w.jsx)(h, { inputs: c }) });
      }),
      (W = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = y(e),
          a = n.formatList(i.criticalPaths.map(R), { type: `conjunction` });
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(l, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.criticalPathNetwork.caption`,
              defaultMessage: `{duration, plural, one {# day} other {# days}}; {pathCount, plural, one {critical path} other {critical paths}}: {paths}.`,
              values: {
                duration: i.projectDuration,
                pathCount: i.criticalPaths.length,
                paths: a,
              },
            }),
          }),
        });
      }),
      (G = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, C.useDeferredValue)(e),
          a = y(i),
          o = t === `thumbnail`,
          s = z(a),
          c = n.formatList(a.criticalPaths.map(R), { type: `conjunction` }),
          l =
            a.criticalPaths.length > 2
              ? n.formatMessage(
                  {
                    id: `learningBlock.criticalPathNetwork.criticalPathCount`,
                    defaultMessage: `{count} total`,
                  },
                  { count: a.criticalPaths.length },
                )
              : s,
          u = S.map((e) => {
            let t = a.tasks[e];
            return n.formatMessage(
              {
                id: `learningBlock.criticalPathNetwork.taskAriaSummary`,
                defaultMessage: `Activity {task}: duration {duration, plural, one {# day} other {# days}}, earliest start {earlyStart}, earliest finish {earlyFinish}, total float {slack, plural, one {# day} other {# days}}.`,
              },
              {
                task: e,
                duration: t.duration,
                earlyStart: t.earlyStart,
                earlyFinish: t.earlyFinish,
                slack: t.slack,
              },
            );
          }).join(` `),
          d = n.formatMessage(
            {
              id: `learningBlock.criticalPathNetwork.visualizationAriaLabel`,
              defaultMessage: `Project activity network. Project duration is {duration, plural, one {# day} other {# days}}. {pathCount, plural, one {Critical path} other {Critical paths}}: {paths}. {taskSummary}`,
            },
            {
              duration: a.projectDuration,
              pathCount: a.criticalPaths.length,
              paths: c,
              taskSummary: u,
            },
          );
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, w.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${T.width} ${T.height}`,
            role: `img`,
            "aria-label": d,
            className: `h-full w-full max-w-[720px]`,
            "data-critical-path-network": o ? `thumbnail` : `standard`,
            "data-project-duration": a.projectDuration,
            children: [
              (0, w.jsxs)(`g`, {
                "data-layout-region": `summary`,
                children: [
                  (0, w.jsx)(L, {
                    x: `240`,
                    y: `24`,
                    fill: M,
                    textAnchor: `middle`,
                    children: n.formatMessage({
                      id: `learningBlock.criticalPathNetwork.minimumProjectTime`,
                      defaultMessage: `Project duration`,
                    }),
                  }),
                  (0, w.jsx)(L, {
                    x: `240`,
                    y: `48`,
                    fill: j,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    children: B(n, a.projectDuration),
                  }),
                  (0, w.jsx)(L, {
                    x: `400`,
                    y: `24`,
                    fill: N,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    children:
                      a.criticalPaths.length > 1
                        ? n.formatMessage({
                            id: `learningBlock.criticalPathNetwork.criticalPathsPlural`,
                            defaultMessage: `Critical paths`,
                          })
                        : n.formatMessage({
                            id: `learningBlock.criticalPathNetwork.criticalPathSingular`,
                            defaultMessage: `Critical path`,
                          }),
                  }),
                  (0, w.jsx)(L, {
                    x: `400`,
                    y: `48`,
                    fill: j,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    children: l,
                  }),
                ],
              }),
              V.map((e) => {
                let t = e.critical(a);
                return (0, w.jsx)(
                  _,
                  {
                    "data-edge-id": e.id,
                    "data-critical": t ? `true` : `false`,
                    "data-from": e.fromTask ?? `start`,
                    "data-to": e.toTask ?? `finish`,
                    from: e.from,
                    to: e.to,
                    variant: `roundedArrowAccent`,
                    color: t ? N : I,
                    style: { transition: `stroke 180ms ease` },
                  },
                  e.id,
                );
              }),
              (0, w.jsxs)(`g`, {
                "data-layout-region": `start`,
                children: [
                  (0, w.jsx)(`circle`, {
                    cx: `64`,
                    cy: `216`,
                    r: `24`,
                    fill: P,
                  }),
                  (0, w.jsx)(L, {
                    x: `64`,
                    y: `216`,
                    fill: j,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    children: n.formatMessage({
                      id: `learningBlock.criticalPathNetwork.start`,
                      defaultMessage: `Start`,
                    }),
                  }),
                ],
              }),
              S.map((e) =>
                (0, w.jsx)(
                  H,
                  { analysis: a, intl: n, taskId: e, thumbnail: o },
                  e,
                ),
              ),
              (0, w.jsxs)(`g`, {
                "data-layout-region": `finish`,
                children: [
                  (0, w.jsx)(`circle`, {
                    cx: `576`,
                    cy: `216`,
                    r: `24`,
                    fill: P,
                  }),
                  (0, w.jsx)(L, {
                    x: `576`,
                    y: `216`,
                    fill: j,
                    className: `text-xs font-semibold`,
                    textAnchor: `middle`,
                    dominantBaseline: `middle`,
                    children: n.formatMessage({
                      id: `learningBlock.criticalPathNetwork.finish`,
                      defaultMessage: `Finish`,
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }));
  }))();
}
K();
export {
  W as CriticalPathNetworkCaption,
  U as CriticalPathNetworkControls,
  G as CriticalPathNetworkVisualization,
};
//# sourceMappingURL=visualization-7990581d27f7.js.map
