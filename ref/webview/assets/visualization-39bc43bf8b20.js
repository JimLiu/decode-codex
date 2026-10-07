import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import { n as b, r as x, t as S } from "./button-a9047f567576.js";
import { n as C, t as w } from "./type-b7a8fbf7a420.js";
var T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (w(),
      (T = C.parameters.break_value),
      (E = C.parameters.loop_kind),
      (D = C.parameters.loop_limit),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e) => {
        let t =
            typeof e.break_value == `number` && Number.isFinite(e.break_value)
              ? Math.round(e.break_value)
              : T.defaultValue,
          n =
            typeof e.loop_limit == `number` && Number.isFinite(e.loop_limit)
              ? Math.round(e.loop_limit)
              : D.defaultValue,
          r =
            typeof e.step == `number` && Number.isFinite(e.step)
              ? Math.max(0, Math.round(e.step))
              : 0;
        return {
          loop_kind:
            e.loop_kind === `for` || e.loop_kind === `while`
              ? e.loop_kind
              : E.defaultValue,
          loop_limit: O(n, D.min, D.max),
          break_value: O(t, T.min, T.max),
          step: r,
        };
      }),
      (A = (e) => Array.from({ length: e }, (e, t) => t + 1)),
      (j = (e, t = D.defaultValue) => {
        let n = [{ phase: `entry` }];
        for (let r of A(t)) {
          (n.push({ phase: `test`, value: r, outcome: !0 }),
            n.push({ phase: `body`, value: r }));
          let t = r === e;
          if ((n.push({ phase: `break-test`, value: r, outcome: t }), t))
            return (n.push({ phase: `after`, value: r, exit: `break` }), n);
          (n.push({ phase: `remaining`, value: r }),
            n.push({ phase: `loop-back`, value: r }));
        }
        return (
          n.push({ phase: `test`, outcome: !1 }),
          n.push({ phase: `after`, exit: `normal` }),
          n
        );
      }),
      (M = (e) => {
        let t = k(e),
          n = A(t.loop_limit),
          r = j(t.break_value, t.loop_limit),
          i = Math.min(t.step, r.length - 1),
          a = r[i],
          o = r
            .slice(0, i + 1)
            .filter((e) => e.phase === `remaining`)
            .map((e) => e.value)
            .filter((e) => e !== void 0),
          s = a.phase === `after` && a.exit === `break`,
          c = s ? n.filter((e) => e > t.break_value) : [],
          l = [
            0,
            ...r.flatMap((e, t) => (e.phase === `break-test` ? [t] : [])),
            r.length - 1,
          ],
          u = l.findLastIndex((e) => e <= i);
        return {
          ...t,
          step: i,
          current: a,
          steps: r,
          loopValues: n,
          checkpoints: l,
          checkpoint: u,
          completedValues: o,
          skippedValues: c,
          hasBroken: s,
          finished: a.phase === `after`,
        };
      }),
      (N = (e, t) => (e > t ? 2 : +(e === t))));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (s(),
      i(),
      n(),
      x(),
      c(),
      f(),
      m(),
      _(),
      v(),
      P(),
      (F = a()),
      (I = `var(--learning-block-accent)`),
      (L = `var(--learning-block-accent-surface)`),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = (e, t) => e.formatNumber(t, { maximumFractionDigits: 0 })),
      (V = (e, t) =>
        t.length > 0
          ? e.formatList(
              t.map((t) => B(e, t)),
              { type: `conjunction` },
            )
          : e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.values.none`,
              defaultMessage: `none`,
            })),
      (H = (e, t, n) => {
        switch (t) {
          case `entry`:
            return e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.phase.entry`,
              defaultMessage: `Enter the loop`,
            });
          case `test`:
            return n === void 0
              ? e.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.phase.test.false`,
                  defaultMessage: `Loop test is false`,
                })
              : e.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.phase.test.true`,
                  defaultMessage: `Loop test is true`,
                });
          case `body`:
            return e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.phase.body`,
              defaultMessage: `Start the loop body`,
            });
          case `break-test`:
            return e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.phase.breakTest`,
              defaultMessage: `Check the break condition`,
            });
          case `remaining`:
            return e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.phase.remaining`,
              defaultMessage: `Run the rest of the body`,
            });
          case `loop-back`:
            return e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.phase.loopBack`,
              defaultMessage: `Return to the loop test`,
            });
          case `after`:
            return e.formatMessage({
              id: `learningBlock.loopBreakControlFlow.phase.after`,
              defaultMessage: `Continue after the loop`,
            });
        }
      }),
      (U = ({
        active: e,
        kind: n = `process`,
        label: r,
        skipped: i = !1,
        x: a,
        y: o,
        width: s,
        height: c,
      }) => {
        let l = e ? I : `var(--border-default)`,
          u = e ? L : z;
        return (0, F.jsxs)(`div`, {
          className: `absolute z-10`,
          style: {
            height: c,
            left: `${(a / 600) * 100}%`,
            top: o,
            width: `${(s / 600) * 100}%`,
          },
          children: [
            (0, F.jsx)(`svg`, {
              "aria-hidden": `true`,
              className: `pointer-events-none absolute inset-0 h-full w-full overflow-visible`,
              preserveAspectRatio: `none`,
              viewBox: `0 0 ${s} ${c}`,
              children:
                n === `decision`
                  ? (0, F.jsx)(`polygon`, {
                      fill: u,
                      points: `${s / 2},1 ${s - 1},${c / 2} ${s / 2},${c - 1} 1,${c / 2}`,
                      stroke: l,
                      strokeDasharray: i ? `4 3` : void 0,
                      strokeWidth: e ? 2 : 1.5,
                      vectorEffect: `non-scaling-stroke`,
                    })
                  : (0, F.jsx)(`rect`, {
                      fill: u,
                      height: c - 2,
                      rx: n === `terminal` ? (c - 2) / 2 : 7,
                      stroke: l,
                      strokeDasharray: i ? `4 3` : void 0,
                      strokeWidth: e ? 2 : 1.5,
                      vectorEffect: `non-scaling-stroke`,
                      width: s - 2,
                      x: 1,
                      y: 1,
                    }),
            }),
            (0, F.jsx)(`div`, {
              className: t(
                `relative flex h-full w-full items-center justify-center text-center text-xs leading-4`,
                e
                  ? `text-token-text-primary font-semibold`
                  : i
                    ? `text-token-text-tertiary line-through decoration-1`
                    : `text-token-text-secondary`,
                n === `decision` ? `px-2.5` : `px-1.5`,
              ),
              children: r,
            }),
          ],
        });
      }),
      (W = ({ active: e, points: t }) =>
        (0, F.jsx)(y, {
          color: e ? I : `var(--text-secondary)`,
          opacity: e ? 1 : 0.72,
          points: t,
          strokeWidth: e ? 2.25 : 1.5,
          variant: `roundedArrowAccent`,
          vectorEffect: `non-scaling-stroke`,
        })),
      (G = ({ active: e, label: n, x: r, y: i }) =>
        (0, F.jsx)(g, {
          className: `absolute z-20 -translate-x-1/2 -translate-y-1/2`,
          contentClassName: t(
            `text-xs`,
            e
              ? `text-token-text-primary font-semibold`
              : `text-token-text-secondary`,
          ),
          bodyHeight: 18,
          fill: z,
          paddingX: 4,
          pointerHeight: 0,
          pointerSide: `bottom`,
          style: { left: `${(r / 600) * 100}%`, top: i },
          children: n,
        })),
      (K = ({ values: e, setValues: t }) => {
        let n = r(),
          i = M(e),
          a = p([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlock.loopBreakControlFlow.option.early`,
                defaultMessage: `Early match`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlock.loopBreakControlFlow.option.final`,
                defaultMessage: `Later match`,
              }),
            },
            {
              value: 2,
              label: n.formatMessage({
                id: `learningBlock.loopBreakControlFlow.option.never`,
                defaultMessage: `No match`,
              }),
            },
          ]),
          s = (e) =>
            t((t) => {
              let n = M(t);
              return {
                loop_kind: n.loop_kind,
                loop_limit: n.loop_limit,
                break_value: n.break_value,
                step: Math.min(Math.max(Math.round(e), 0), n.steps.length - 1),
              };
            }, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT);
        return (0, F.jsxs)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlock.loopBreakControlFlow.controls.help`,
            defaultMessage: `Choose a break condition, jump between iteration checkpoints, or move one execution step forward and backward.`,
          }),
          children: [
            (0, F.jsx)(h, {
              inputs: [
                {
                  min: 0,
                  max: 2,
                  step: 1,
                  value: N(i.break_value, i.loop_limit),
                  options: a,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.loopBreakControlFlow.controls.scenario`,
                    defaultMessage: `Break condition outcome`,
                  }),
                  onChange: (e) => {
                    let n =
                      e === 0 ? 2 : e === 1 ? i.loop_limit : i.loop_limit + 1;
                    t(
                      {
                        loop_kind: i.loop_kind,
                        loop_limit: i.loop_limit,
                        break_value: n,
                        step: 0,
                      },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
                {
                  min: 0,
                  max: i.checkpoints.length - 1,
                  step: 1,
                  value: i.checkpoint,
                  sliderStyle: `stepped`,
                  showValueInput: !1,
                  ariaLabel: n.formatMessage({
                    id: `learningBlock.loopBreakControlFlow.controls.checkpoint`,
                    defaultMessage: `Iteration checkpoint`,
                  }),
                  ariaValueText: n.formatMessage(
                    {
                      id: `learningBlock.loopBreakControlFlow.controls.checkpoint.value`,
                      defaultMessage: `Checkpoint {checkpoint} of {total}: {phase}`,
                    },
                    {
                      checkpoint: B(n, i.checkpoint + 1),
                      total: B(n, i.checkpoints.length),
                      phase: H(n, i.current.phase, i.current.value),
                    },
                  ),
                  onChange: (e) => {
                    let t = i.checkpoints[Math.round(e)] ?? 0;
                    s(t);
                  },
                },
              ],
            }),
            (0, F.jsxs)(b, {
              columns: 2,
              children: [
                (0, F.jsx)(S, {
                  disabled: i.step === 0,
                  onClick: () => s(i.step - 1),
                  children: n.formatMessage({
                    id: `learningBlock.loopBreakControlFlow.controls.previous`,
                    defaultMessage: `Back`,
                  }),
                }),
                (0, F.jsx)(S, {
                  onClick: () => s(i.finished ? 0 : i.step + 1),
                  children: i.finished
                    ? n.formatMessage({
                        id: `learningBlock.loopBreakControlFlow.controls.restart`,
                        defaultMessage: `Restart`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.loopBreakControlFlow.controls.next`,
                        defaultMessage: `Next`,
                      }),
                }),
              ],
            }),
          ],
        });
      }),
      (q = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = M(e),
          { current: o } = a,
          s = o.phase === `test`,
          c = o.phase === `body`,
          l = o.phase === `break-test`,
          u = o.phase === `remaining`,
          d = o.phase === `after`,
          f = o.phase === `loop-back`,
          p = c || (s && o.outcome === !0),
          m = u || (l && o.outcome === !1),
          h = (d && o.exit === `break`) || (l && o.outcome === !0),
          g = (d && o.exit === `normal`) || (s && o.outcome === !1),
          _ = a.break_value <= a.loop_limit,
          v = {
            entry: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.node.entry`,
              defaultMessage: `Enter loop`,
            }),
            test: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.node.test`,
              defaultMessage: `More values?`,
            }),
            body: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.node.body`,
              defaultMessage: `Start body`,
            }),
            breakTest: i.formatMessage(
              {
                id: `learningBlock.loopBreakControlFlow.node.breakTest`,
                defaultMessage: `value = {breakValue}?`,
              },
              { breakValue: B(i, a.break_value) },
            ),
            remaining: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.node.remaining`,
              defaultMessage: `Rest of body`,
            }),
            after: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.node.after`,
              defaultMessage: `After loop`,
            }),
            yes: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.branch.yes`,
              defaultMessage: `Yes`,
            }),
            no: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.branch.no`,
              defaultMessage: `No`,
            }),
            break: i.formatMessage({
              id: `learningBlock.loopBreakControlFlow.branch.break`,
              defaultMessage: `Yes · break`,
            }),
          },
          y =
            a.loop_kind === `for`
              ? i.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.valuesHeading.for`,
                  defaultMessage: `For · values`,
                })
              : i.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.valuesHeading.while`,
                  defaultMessage: `While · values`,
                }),
          b =
            o.value === void 0
              ? i.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.currentValue.none`,
                  defaultMessage: `none`,
                })
              : B(i, o.value),
          x = i.formatMessage(
            {
              id: `learningBlock.loopBreakControlFlow.visualizationAria`,
              defaultMessage: `{heading}. Current value: {value}. Current step: {step}. Break value: {breakValue}. Completed body work for: {completed}. Skipped later values: {skipped}.`,
            },
            {
              heading: y,
              value: b,
              step: H(i, o.phase, o.value),
              breakValue: B(i, a.break_value),
              completed: V(i, a.completedValues),
              skipped: V(i, a.skippedValues),
            },
          );
        if (n === `thumbnail`) {
          let e = _
            ? i.formatMessage(
                {
                  id: `learningBlock.loopBreakControlFlow.thumbnail.break`,
                  defaultMessage: `The break condition matches value {value}; the highlighted route exits the loop and continues after it.`,
                },
                { value: B(i, a.break_value) },
              )
            : i.formatMessage({
                id: `learningBlock.loopBreakControlFlow.thumbnail.normal`,
                defaultMessage: `The break condition does not match; the highlighted route returns through the loop until it completes normally.`,
              });
          return (0, F.jsx)(`div`, {
            "aria-label": e,
            className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
            role: `img`,
            children: (0, F.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              viewBox: `0 0 180 120`,
              children: [
                (0, F.jsx)(W, {
                  active: !_,
                  points: [
                    { x: 42, y: 70 },
                    { x: 18, y: 70 },
                    { x: 18, y: 28 },
                    { x: 42, y: 28 },
                  ],
                }),
                (0, F.jsx)(W, {
                  active: _,
                  points: [
                    { x: 138, y: 49 },
                    { x: 164, y: 49 },
                    { x: 164, y: 96 },
                    { x: 148, y: 96 },
                  ],
                }),
                (0, F.jsx)(`polygon`, {
                  fill: L,
                  points: `90,24 138,49 90,74 42,49`,
                  stroke: I,
                  strokeWidth: 2,
                  vectorEffect: `non-scaling-stroke`,
                }),
                (0, F.jsx)(`rect`, {
                  fill: _ ? L : z,
                  height: 26,
                  rx: 13,
                  stroke: _ ? I : `var(--border-default)`,
                  strokeWidth: _ ? 2 : 1.5,
                  vectorEffect: `non-scaling-stroke`,
                  width: 96,
                  x: 52,
                  y: 83,
                }),
              ],
            }),
          });
        }
        return (0, F.jsx)(`div`, {
          "aria-label": x,
          "data-learning-block-wide-width": `42rem`,
          className: `text-token-text-primary flex h-[256px] w-full items-center justify-center px-6 pb-6`,
          role: `img`,
          children: (0, F.jsxs)(`div`, {
            className: `flex h-full w-full max-w-[680px] min-w-0 flex-col gap-2`,
            children: [
              (0, F.jsxs)(`div`, {
                className: `flex min-h-6 min-w-0 flex-wrap items-center justify-center gap-x-2 gap-y-1`,
                children: [
                  (0, F.jsx)(`span`, {
                    className: `text-token-text-secondary text-xs font-semibold`,
                    children: y,
                  }),
                  (0, F.jsx)(`div`, {
                    className: `flex items-center gap-1`,
                    children: a.loopValues.map((e) => {
                      let n = a.completedValues.includes(e),
                        r = a.skippedValues.includes(e),
                        s = o.value === e && !a.finished,
                        c = a.hasBroken && e === a.break_value;
                      return (0, F.jsx)(
                        `span`,
                        {
                          className: t(
                            `flex h-6 min-w-6 items-center justify-center rounded-full border px-1.5 text-xs`,
                            s || c
                              ? `text-token-text-primary font-semibold`
                              : n
                                ? `text-token-text-primary`
                                : `text-token-text-secondary`,
                          ),
                          style: {
                            background: s || c ? L : z,
                            borderColor:
                              s || c ? I : n ? R : `var(--border-default)`,
                            borderStyle: r ? `dashed` : `solid`,
                            borderWidth: s || c ? 2 : 1,
                          },
                          children: B(i, e),
                        },
                        e,
                      );
                    }),
                  }),
                ],
              }),
              (0, F.jsxs)(`div`, {
                className: `relative mx-auto h-[200px] w-full min-w-0 shrink-0`,
                children: [
                  (0, F.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    className: `pointer-events-none absolute inset-0 h-full w-full overflow-visible`,
                    preserveAspectRatio: `none`,
                    viewBox: `0 0 600 200`,
                    children: [
                      (0, F.jsx)(W, {
                        active: s,
                        points: [
                          { x: 250, y: 24 },
                          { x: 250, y: 30 },
                        ],
                      }),
                      (0, F.jsx)(W, {
                        active: p,
                        points: [
                          { x: 250, y: 70 },
                          { x: 250, y: 76 },
                        ],
                      }),
                      (0, F.jsx)(W, {
                        active: l || c,
                        points: [
                          { x: 250, y: 106 },
                          { x: 250, y: 112 },
                        ],
                      }),
                      (0, F.jsx)(W, {
                        active: m,
                        points: [
                          { x: 250, y: 152 },
                          { x: 250, y: 158 },
                        ],
                      }),
                      (0, F.jsx)(W, {
                        active: f,
                        points: [
                          { x: 148, y: 190 },
                          { x: 42, y: 190 },
                          { x: 42, y: 50 },
                          { x: 124, y: 50 },
                        ],
                      }),
                      (0, F.jsx)(W, {
                        active: h,
                        points: [
                          { x: 376, y: 132 },
                          { x: 392, y: 132 },
                          { x: 392, y: 183 },
                          { x: 406, y: 183 },
                        ],
                      }),
                      (0, F.jsx)(W, {
                        active: g,
                        points: [
                          { x: 376, y: 50 },
                          { x: 596, y: 50 },
                          { x: 596, y: 183 },
                          { x: 586, y: 183 },
                        ],
                      }),
                    ],
                  }),
                  (0, F.jsx)(U, {
                    active: o.phase === `entry`,
                    height: 24,
                    kind: `terminal`,
                    label: v.entry,
                    width: 186,
                    x: 157,
                    y: 0,
                  }),
                  (0, F.jsx)(U, {
                    active: s,
                    height: 40,
                    kind: `decision`,
                    label: v.test,
                    width: 252,
                    x: 124,
                    y: 30,
                  }),
                  (0, F.jsx)(U, {
                    active: c,
                    height: 30,
                    label: v.body,
                    width: 204,
                    x: 148,
                    y: 76,
                  }),
                  (0, F.jsx)(U, {
                    active: l,
                    height: 40,
                    kind: `decision`,
                    label: v.breakTest,
                    width: 252,
                    x: 124,
                    y: 112,
                  }),
                  (0, F.jsx)(U, {
                    active: u,
                    height: 32,
                    label: v.remaining,
                    skipped: h,
                    width: 204,
                    x: 148,
                    y: 158,
                  }),
                  (0, F.jsx)(U, {
                    active: d,
                    height: 30,
                    kind: `terminal`,
                    label: v.after,
                    width: 180,
                    x: 406,
                    y: 168,
                  }),
                  (0, F.jsx)(G, { active: p, label: v.yes, x: 292, y: 73 }),
                  (0, F.jsx)(G, { active: g, label: v.no, x: 422, y: 50 }),
                  (0, F.jsx)(G, { active: m, label: v.no, x: 292, y: 155 }),
                  (0, F.jsx)(G, { active: h, label: v.break, x: 446, y: 132 }),
                ],
              }),
            ],
          }),
        });
      }),
      (J = ({ values: e }) => {
        let t = r(),
          n = M(e),
          { current: i } = n,
          a,
          o;
        if (i.phase === `after` && i.exit === `break`)
          ((a = t.formatMessage({
            id: `learningBlock.loopBreakControlFlow.caption.break.title`,
            defaultMessage: `Break exits the loop`,
          })),
            (o =
              n.skippedValues.length > 0
                ? t.formatMessage(
                    {
                      id: `learningBlock.loopBreakControlFlow.caption.break.early`,
                      defaultMessage: `At value {value}, break skips the rest of the body and values {skipped}, then continues after the loop.`,
                    },
                    {
                      value: B(t, i.value ?? n.break_value),
                      skipped: V(t, n.skippedValues),
                    },
                  )
                : t.formatMessage(
                    {
                      id: `learningBlock.loopBreakControlFlow.caption.break.final`,
                      defaultMessage: `At value {value}, break skips the rest of the body and continues after the loop; no later values remain.`,
                    },
                    { value: B(t, i.value ?? n.break_value) },
                  )));
        else if (i.phase === `after`)
          ((a = t.formatMessage({
            id: `learningBlock.loopBreakControlFlow.caption.normal.title`,
            defaultMessage: `The loop completes normally`,
          })),
            (o = t.formatMessage(
              {
                id: `learningBlock.loopBreakControlFlow.caption.normal.body`,
                defaultMessage: `All {count} values finish the body; the false loop test continues after the loop.`,
              },
              { count: B(t, n.loop_limit) },
            )));
        else if (i.phase === `break-test`)
          ((a = t.formatMessage(
            {
              id: `learningBlock.loopBreakControlFlow.caption.test.title`,
              defaultMessage: `Check value {value}`,
            },
            { value: B(t, i.value ?? n.break_value) },
          )),
            (o = i.outcome
              ? t.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.caption.test.true.body`,
                  defaultMessage: `The condition is true; the next step exits the loop.`,
                })
              : t.formatMessage({
                  id: `learningBlock.loopBreakControlFlow.caption.test.false.body`,
                  defaultMessage: `The condition is false; the rest of the body runs next.`,
                })));
        else
          switch (((a = H(t, i.phase, i.value)), i.phase)) {
            case `entry`:
              o = t.formatMessage({
                id: `learningBlock.loopBreakControlFlow.caption.progress.entry`,
                defaultMessage: `The loop test runs next.`,
              });
              break;
            case `test`:
              o =
                i.value === void 0
                  ? t.formatMessage({
                      id: `learningBlock.loopBreakControlFlow.caption.progress.testFalse`,
                      defaultMessage: `No values remain; execution continues after the loop.`,
                    })
                  : t.formatMessage(
                      {
                        id: `learningBlock.loopBreakControlFlow.caption.progress.testTrue`,
                        defaultMessage: `Value {value} is available; the first body statement runs next.`,
                      },
                      { value: B(t, i.value) },
                    );
              break;
            case `body`:
              o = t.formatMessage(
                {
                  id: `learningBlock.loopBreakControlFlow.caption.progress.body`,
                  defaultMessage: `Value {value} reaches the break-condition test next.`,
                },
                { value: B(t, i.value ?? n.break_value) },
              );
              break;
            case `remaining`:
              o = t.formatMessage(
                {
                  id: `learningBlock.loopBreakControlFlow.caption.progress.remaining`,
                  defaultMessage: `Value {value} did not break; the rest of the body runs.`,
                },
                { value: B(t, i.value ?? n.break_value) },
              );
              break;
            case `loop-back`:
              o = t.formatMessage(
                {
                  id: `learningBlock.loopBreakControlFlow.caption.progress.loopBack`,
                  defaultMessage: `Value {value} finished the body; control returns to the loop test.`,
                },
                { value: B(t, i.value ?? n.break_value) },
              );
              break;
            default:
              o = t.formatMessage({
                id: `learningBlock.loopBreakControlFlow.caption.progress.after`,
                defaultMessage: `Execution continues after the loop.`,
              });
          }
        return (0, F.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, F.jsx)(l, { variant: `title`, children: a }),
            (0, F.jsx)(l, { children: o }),
          ],
        });
      }));
  }))();
}
Y();
export {
  J as LoopBreakControlFlowCaption,
  K as LoopBreakControlFlowControls,
  q as LoopBreakControlFlowVisualization,
};
//# sourceMappingURL=visualization-39bc43bf8b20.js.map
