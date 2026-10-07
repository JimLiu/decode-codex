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
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _;
function v() {
  return (v = e(() => {
    ((g = [
      {
        checkpoint: `g1`,
        controlledEvent: `S phase`,
        nextPhase: `s`,
        gateAngle: 178,
        progressStart: 184,
        progressEnd: 254,
      },
      {
        checkpoint: `g2m`,
        controlledEvent: `mitosis`,
        nextPhase: `m`,
        gateAngle: 0,
        progressStart: 7,
        progressEnd: 36,
      },
      {
        checkpoint: `spindle`,
        controlledEvent: `anaphase`,
        nextPhase: `m`,
        gateAngle: 21,
        progressStart: 27,
        progressEnd: 42,
      },
    ]),
      (_ = (e) => {
        let t = Number.isFinite(e.checkpoint)
            ? Math.max(0, Math.min(2, Math.round(e.checkpoint)))
            : 0,
          n = g[t] ?? g[0],
          r = e.requirementMet !== 1;
        return {
          checkpoint: n.checkpoint,
          checkpointIndex: t,
          requirementMet: r,
          controlledEvent: n.controlledEvent,
          nextPhase: r ? n.nextPhase : null,
          gateAngle: n.gateAngle,
          progressStart: n.progressStart,
          progressEnd: n.progressEnd,
          outcome: `${n.checkpoint}-${r ? `pass` : `arrest`}`,
        };
      }));
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    (s(),
      (y = i()),
      n(),
      c(),
      f(),
      m(),
      v(),
      (b = a()),
      (x = 210),
      (S = 150),
      (C = 128),
      (w = 48),
      (T = 111),
      (E = `var(--learning-block-accent)`),
      (D = `var(--learning-block-color-primary)`),
      (O = `var(--learning-block-color-secondary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (j = [
        [42, 166],
        [184, 266],
        [278, 350],
        [8, 34],
      ]),
      (M = (e, t) => {
        let n = (e * Math.PI) / 180;
        return { x: x + Math.sin(n) * t, y: S - Math.cos(n) * t };
      }),
      (N = (e, t) => {
        let n = M(e, C),
          r = M(t, C),
          i = M(e, w),
          a = M(t, w),
          o = +(t - e > 180);
        return `M ${n.x} ${n.y} A ${C} ${C} 0 ${o} 1 ${r.x} ${r.y} L ${a.x} ${a.y} A ${w} ${w} 0 ${o} 0 ${i.x} ${i.y} Z`;
      }),
      (P = (e, t, n = T) => {
        let r = M(e, n),
          i = M(t, n);
        return {
          path: `M ${r.x} ${r.y} A ${n} ${n} 0 0 1 ${i.x} ${i.y}`,
          from: r,
          to: i,
        };
      }),
      (F = (e, t, n) =>
        `color-mix(in srgb, ${e} ${t ? (n ? 42 : 28) : n ? 24 : 14}%, ${A})`),
      (I = ({ angle: e, active: t, requirementMet: n, thumbnail: r }) => {
        let i = M(e, T),
          a = (e * Math.PI) / 180,
          o = Math.cos(a),
          s = Math.sin(a),
          c = Math.sin(a),
          l = -Math.cos(a),
          u = t ? (r ? 14 : 10) : r ? 8 : 7,
          d = [
            `${i.x + o * u},${i.y + s * u}`,
            `${i.x + c * u},${i.y + l * u}`,
            `${i.x - o * u},${i.y - s * u}`,
            `${i.x - c * u},${i.y - l * u}`,
          ].join(` `),
          f = t ? (n ? E : k) : D;
        return (0, b.jsxs)(`g`, {
          opacity: t ? 1 : r ? 0.86 : 0.62,
          children: [
            (0, b.jsx)(`polygon`, {
              points: d,
              fill: A,
              stroke: f,
              strokeLinejoin: `round`,
              strokeWidth: t ? (r ? 3.4 : 2.5) : r ? 2.2 : 1.5,
            }),
            t
              ? n
                ? (0, b.jsx)(`path`, {
                    d: `M ${i.x - 3.4} ${i.y} L ${i.x - 0.7} ${i.y + 2.8} L ${i.x + 4.2} ${i.y - 3}`,
                    fill: `none`,
                    stroke: f,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: r ? 2.8 : 2,
                  })
                : (0, b.jsx)(`path`, {
                    d: `M ${i.x - o * 5} ${i.y - s * 5} L ${i.x + o * 5} ${i.y + s * 5}`,
                    fill: `none`,
                    stroke: f,
                    strokeLinecap: `round`,
                    strokeWidth: r ? 3.2 : 2.3,
                  })
              : null,
          ],
        });
      }),
      (L = ({ state: e, thumbnail: t }) => {
        let {
            checkpoint: n,
            nextPhase: r,
            progressEnd: i,
            progressStart: a,
            requirementMet: o,
          } = e,
          s = P(a, i, 112),
          c = M(110, 126),
          l = { x: 391, y: 225 };
        return (0, b.jsxs)(b.Fragment, {
          children: [
            (0, b.jsx)(`path`, {
              d: N(0, 38),
              fill: F(O, r === `m`, t),
              stroke: A,
              strokeWidth: t ? 3 : 2,
            }),
            (0, b.jsx)(`path`, {
              d: N(38, 178),
              fill: F(k, !1, t),
              stroke: A,
              strokeWidth: t ? 3 : 2,
            }),
            (0, b.jsx)(`path`, {
              d: N(178, 275),
              fill: F(O, r === `s`, t),
              stroke: A,
              strokeWidth: t ? 3 : 2,
            }),
            (0, b.jsx)(`path`, {
              d: N(275, 360),
              fill: F(k, !1, t),
              stroke: A,
              strokeWidth: t ? 3 : 2,
            }),
            j.map(([e, n]) => {
              let r = P(e, n);
              return (0, b.jsx)(
                h,
                {
                  path: r.path,
                  endTangent: { from: M(n - 5, T), to: r.to },
                  variant: `roundedArrowAccent`,
                  color: D,
                  strokeWidth: t ? 3.1 : 1.8,
                  opacity: t ? 0.95 : 0.74,
                  arrowHeadLength: t ? 8 : 6,
                  arrowHeadHalfWidth: t ? 4 : 3.2,
                },
                e,
              );
            }),
            t
              ? null
              : (0, b.jsx)(h, {
                  path: `M ${c.x} ${c.y} Q 367 210 ${l.x} ${l.y}`,
                  endTangent: { from: { x: 373, y: 216 }, to: l },
                  variant: `roundedArrowAccent`,
                  color: n === `g1` ? k : D,
                  strokeWidth: n === `g1` ? 1.8 : 1.5,
                  opacity: n === `g1` ? 0.72 : 0.45,
                  dashArray: `3 4`,
                  arrowHeadLength: 7,
                  arrowHeadHalfWidth: 3.5,
                }),
            o
              ? (0, b.jsx)(h, {
                  path: s.path,
                  endTangent: { from: M(i - 6, 112), to: s.to },
                  variant: `roundedArrowAccent`,
                  color: E,
                  strokeWidth: t ? 5 : 3.2,
                  arrowHeadLength: t ? 10 : 8,
                  arrowHeadHalfWidth: t ? 5 : 4,
                })
              : null,
            (0, b.jsx)(I, {
              angle: 178,
              active: n === `g1`,
              requirementMet: o,
              thumbnail: t,
            }),
            (0, b.jsx)(I, {
              angle: 0,
              active: n === `g2m`,
              requirementMet: o,
              thumbnail: t,
            }),
            (0, b.jsx)(I, {
              angle: 21,
              active: n === `spindle`,
              requirementMet: o,
              thumbnail: t,
            }),
          ],
        });
      }),
      (R = ({ active: e, children: t, style: n }) =>
        (0, b.jsx)(`span`, {
          className: `absolute text-xs ${e ? `text-token-text-primary font-semibold` : `text-token-text-tertiary`}`,
          style: n,
          children: t,
        })),
      (z = ({ children: e, style: t }) =>
        (0, b.jsx)(`span`, {
          className: `text-token-text-primary absolute text-center text-xs font-semibold`,
          style: t,
          children: e,
        })),
      (B = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          i = _(e),
          { checkpoint: a, controlledEvent: o, requirementMet: s } = i,
          c = t === `thumbnail`,
          l =
            a === `g1`
              ? n.formatMessage({
                  id: `learningBlock.cellCycleCheckpoints.g1Name`,
                  defaultMessage: `the G1 restriction checkpoint`,
                })
              : a === `g2m`
                ? n.formatMessage({
                    id: `learningBlock.cellCycleCheckpoints.g2Name`,
                    defaultMessage: `the G2/M checkpoint`,
                  })
                : n.formatMessage({
                    id: `learningBlock.cellCycleCheckpoints.spindleName`,
                    defaultMessage: `the spindle checkpoint`,
                  }),
          u =
            o === `S phase`
              ? n.formatMessage({
                  id: `learningBlock.cellCycleCheckpoints.ariaEventS`,
                  defaultMessage: `S phase`,
                })
              : o === `mitosis`
                ? n.formatMessage({
                    id: `learningBlock.cellCycleCheckpoints.ariaEventM`,
                    defaultMessage: `mitosis`,
                  })
                : n.formatMessage({
                    id: `learningBlock.cellCycleCheckpoints.ariaEventAnaphase`,
                    defaultMessage: `anaphase`,
                  }),
          d = n.formatMessage(
            {
              id: `learningBlock.cellCycleCheckpoints.visualizationAria`,
              defaultMessage: `Cell-cycle diagram in the order G1, S, G2, and M, with an optional G0 exit from G1. {checkpoint} is selected; {outcome}.`,
            },
            {
              checkpoint: l,
              outcome: s
                ? n.formatMessage(
                    {
                      id: `learningBlock.cellCycleCheckpoints.ariaPass`,
                      defaultMessage: `requirements are met and {event} can begin`,
                    },
                    { event: u },
                  )
                : n.formatMessage(
                    {
                      id: `learningBlock.cellCycleCheckpoints.ariaArrest`,
                      defaultMessage: `a requirement is not met and progression to {event} arrests here`,
                    },
                    { event: u },
                  ),
            },
          );
        return c
          ? (0, b.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center`,
              children: (0, b.jsx)(`svg`, {
                viewBox: `60 0 300 300`,
                className: `h-full w-full`,
                role: `img`,
                "aria-label": d,
                children: (0, b.jsx)(L, { state: i, thumbnail: !0 }),
              }),
            })
          : (0, b.jsx)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-6`,
              children: (0, b.jsxs)(`div`, {
                className: `relative mx-auto w-full max-w-[460px]`,
                style: { aspectRatio: `7 / 5` },
                role: `img`,
                "aria-label": d,
                children: [
                  (0, b.jsx)(`svg`, {
                    viewBox: `0 0 420 300`,
                    className: `absolute inset-0 h-full w-full`,
                    "aria-hidden": `true`,
                    children: (0, b.jsx)(L, { state: i, thumbnail: !1 }),
                  }),
                  (0, b.jsx)(z, {
                    style: { left: `65%`, top: `43%`, width: `19%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.phaseG1`,
                      defaultMessage: `G1`,
                    }),
                  }),
                  (0, b.jsx)(z, {
                    style: { left: `22%`, top: `61%`, width: `36%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.phaseS`,
                      defaultMessage: `S · DNA synthesis`,
                    }),
                  }),
                  (0, b.jsx)(z, {
                    style: { left: `24%`, top: `29%`, width: `23%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.phaseG2`,
                      defaultMessage: `G2`,
                    }),
                  }),
                  (0, b.jsx)(z, {
                    style: { left: `49%`, top: `19%`, width: `14%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.phaseM`,
                      defaultMessage: `M`,
                    }),
                  }),
                  (0, b.jsx)(`span`, {
                    className: `text-token-text-secondary absolute text-xs font-semibold`,
                    style: { right: `1%`, top: `73%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.phaseG0`,
                      defaultMessage: `G0`,
                    }),
                  }),
                  (0, b.jsx)(R, {
                    active: a === `g2m`,
                    style: {
                      left: `44%`,
                      top: `1%`,
                      transform: `translateX(-100%)`,
                    },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.g2Short`,
                      defaultMessage: `G2/M`,
                    }),
                  }),
                  (0, b.jsx)(R, {
                    active: a === `spindle`,
                    style: { left: `60%`, top: `4%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.spindleShort`,
                      defaultMessage: `Spindle`,
                    }),
                  }),
                  (0, b.jsx)(R, {
                    active: a === `g1`,
                    style: { left: `57%`, top: `91%` },
                    children: n.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.g1Short`,
                      defaultMessage: `G1 restriction`,
                    }),
                  }),
                  (0, b.jsx)(`div`, {
                    className: `absolute top-1/2 left-1/2 flex w-[28%] -translate-x-1/2 -translate-y-1/2 items-center justify-center text-center`,
                    children: (0, b.jsx)(`span`, {
                      className: `text-xs font-semibold`,
                      style: { color: s ? E : k },
                      children: s
                        ? n.formatMessage({
                            id: `learningBlock.cellCycleCheckpoints.pass`,
                            defaultMessage: `PASS`,
                          })
                        : n.formatMessage({
                            id: `learningBlock.cellCycleCheckpoints.arrest`,
                            defaultMessage: `ARREST`,
                          }),
                    }),
                  }),
                ],
              }),
            });
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = _(e);
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.cellCycleCheckpoints.controlsDescription`,
            defaultMessage: `Choose a checkpoint, then compare whether its requirement is met or not met.`,
          }),
          children: (0, b.jsx)(p, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cellCycleCheckpoints.checkpointSelector`,
                  defaultMessage: `Checkpoint`,
                }),
                min: 0,
                max: 2,
                step: 1,
                value: a.checkpointIndex,
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.optionG1`,
                      defaultMessage: `G1 restriction`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.optionG2`,
                      defaultMessage: `G2/M checkpoint`,
                    }),
                  },
                  {
                    value: 2,
                    label: i.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.optionSpindle`,
                      defaultMessage: `Spindle checkpoint`,
                    }),
                  },
                ],
                onChange: (e) => {
                  (0, y.startTransition)(() => {
                    n(
                      (t) => ({ ...t, checkpoint: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.cellCycleCheckpoints.requirementSelector`,
                  defaultMessage: `Checkpoint requirement`,
                }),
                min: 0,
                max: 1,
                step: 1,
                value: +!a.requirementMet,
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.optionMet`,
                      defaultMessage: `Requirements met`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.optionNotMet`,
                      defaultMessage: `Requirement not met`,
                    }),
                  },
                ],
                onChange: (e) => {
                  (0, y.startTransition)(() => {
                    n(
                      (t) => ({ ...t, requirementMet: e }),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (H = ({ values: e }) => {
        "use forget";
        let t = r(),
          { outcome: n } = _(e),
          i =
            n === `g1-pass`
              ? t.formatMessage({
                  id: `learningBlock.cellCycleCheckpoints.captionG1Pass`,
                  defaultMessage: `Growth signals, resources, and DNA integrity are adequate; S phase can begin`,
                })
              : n === `g1-arrest`
                ? t.formatMessage({
                    id: `learningBlock.cellCycleCheckpoints.captionG1Arrest`,
                    defaultMessage: `Poor growth conditions or DNA damage delay S phase; the cell may exit to G0`,
                  })
                : n === `g2m-pass`
                  ? t.formatMessage({
                      id: `learningBlock.cellCycleCheckpoints.captionG2Pass`,
                      defaultMessage: `DNA replication is complete and intact; mitosis can begin`,
                    })
                  : n === `g2m-arrest`
                    ? t.formatMessage({
                        id: `learningBlock.cellCycleCheckpoints.captionG2Arrest`,
                        defaultMessage: `Replication is incomplete or DNA is damaged; mitosis is delayed`,
                      })
                    : n === `spindle-pass`
                      ? t.formatMessage({
                          id: `learningBlock.cellCycleCheckpoints.captionSpindlePass`,
                          defaultMessage: `All chromosomes attach to the spindle; anaphase can begin`,
                        })
                      : t.formatMessage({
                          id: `learningBlock.cellCycleCheckpoints.captionSpindleArrest`,
                          defaultMessage: `An unattached chromosome delays anaphase and chromatid separation`,
                        });
        return (0, b.jsx)(d, {
          reserveLines: 3,
          children: (0, b.jsx)(l, { children: i }),
        });
      }));
  }))();
}
U();
export {
  H as CellCycleCheckpointsCaption,
  V as CellCycleCheckpointsControls,
  B as CellCycleCheckpointsVisualization,
};
//# sourceMappingURL=visualization-9086dfc74da8.js.map
