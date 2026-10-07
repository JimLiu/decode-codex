import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _;
function v() {
  return (v = e(() => {
    ((g = (e) => ({
      stage: Number.isFinite(e.stage)
        ? Math.min(4, Math.max(0, Math.round(e.stage ?? 0)))
        : 0,
      trace: Number.isFinite(e.trace)
        ? Math.min(1, Math.max(0, Math.round(e.trace ?? 0)))
        : 0,
    })),
      (_ = (e, t) => e === 0 || e === t));
  }))();
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (a(),
      r(),
      s(),
      f(),
      m(),
      v(),
      (y = o()),
      (b = `var(--learning-block-color-secondary)`),
      (x = `var(--learning-block-accent)`),
      (S = `var(--learning-block-color-companion)`),
      (C = `var(--learning-block-color-third)`),
      (w = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (T = (e, t) =>
        [
          e.formatMessage({
            id: `learningBlock.cellularRespirationOverview.control.overview`,
            defaultMessage: `Overview`,
          }),
          e.formatMessage({
            id: `learningBlock.cellularRespirationOverview.control.glycolysis`,
            defaultMessage: `Glycolysis`,
          }),
          e.formatMessage({
            id: `learningBlock.cellularRespirationOverview.control.oxidation`,
            defaultMessage: `Pyruvate oxidation`,
          }),
          e.formatMessage({
            id: `learningBlock.cellularRespirationOverview.control.cycle`,
            defaultMessage: `Citric acid cycle`,
          }),
          e.formatMessage({
            id: `learningBlock.cellularRespirationOverview.control.oxidative`,
            defaultMessage: `Oxidative phosphorylation`,
          }),
        ][t] ?? ``),
      (E = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.cellularRespirationOverview.control.carbon`,
              defaultMessage: `Carbon flow`,
            })
          : e.formatMessage({
              id: `learningBlock.cellularRespirationOverview.control.energy`,
              defaultMessage: `Electron flow`,
            })),
      (D = ({ path: e, end: t, active: n, color: r, dashed: i }) =>
        (0, y.jsx)(h, {
          path: e,
          endTangent: t,
          variant: `roundedArrowAccent`,
          color: r,
          strokeWidth: n ? 3.25 : 2,
          opacity: n ? 1 : 0.2,
          dashArray: i ? `6 5` : void 0,
        })),
      (O = ({ title: e, detail: n, active: r, cycle: i }) =>
        (0, y.jsxs)(`div`, {
          className: t(
            `text-token-text-primary flex min-h-11 min-w-0 flex-col items-center justify-center border px-1.5 py-1 text-center text-xs transition-opacity`,
            i ? `rounded-full` : `rounded-xl`,
          ),
          style: {
            borderColor: r ? C : `var(--border-light)`,
            backgroundColor: w,
            opacity: r ? 1 : 0.64,
          },
          children: [
            (0, y.jsxs)(`span`, {
              className: `flex min-w-0 items-center justify-center gap-1 leading-4 font-semibold`,
              children: [
                i
                  ? (0, y.jsx)(`svg`, {
                      "aria-hidden": `true`,
                      viewBox: `0 0 18 18`,
                      className: `h-4 w-4 shrink-0`,
                      children: (0, y.jsx)(D, {
                        path: `M15 10 C15 14 12 16 9 16 C5 16 2 13 2 9 C2 5 5 2 9 2 C12 2 14 4 15 6`,
                        end: { from: { x: 13, y: 3 }, to: { x: 15, y: 6 } },
                        active: r,
                        color: b,
                      }),
                    })
                  : null,
                e,
              ],
            }),
            n
              ? (0, y.jsx)(`span`, {
                  className: `text-token-text-secondary leading-4`,
                  children: n,
                })
              : null,
          ],
        })),
      (k = ({ children: e, active: t }) =>
        (0, y.jsx)(`span`, {
          className: `text-token-text-primary min-w-0 text-center text-xs leading-4 font-semibold transition-opacity`,
          style: { opacity: t ? 1 : 0.7 },
          children: e,
        })),
      (A = ({ active: e, color: t }) =>
        (0, y.jsx)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 26 14`,
          className: `h-4 w-full`,
          children: (0, y.jsx)(D, {
            path: `M2 7 L22 7`,
            end: { from: { x: 14, y: 7 }, to: { x: 22, y: 7 } },
            active: e,
            color: t,
          }),
        })),
      (j = ({ values: e, presentationMode: r = `standard` }) => {
        "use forget";
        let a = i(),
          { stage: o, trace: s } = g(e),
          c = s === 0,
          l = s === 1,
          u = o === 0,
          d = _(o, 1),
          f = _(o, 2),
          p = _(o, 3),
          m = _(o, 4),
          v = r === `thumbnail`,
          j = a.formatMessage(
            {
              id: `learningBlock.cellularRespirationOverview.visualizationAria`,
              defaultMessage: `Cellular respiration pathway with {trace} highlighted and {stage} in focus. Glycolysis is in the cytosol. Pyruvate enters the mitochondrial matrix for oxidation and two turns of the citric acid cycle. Six carbon dioxide are released per glucose across those stages. NADH and FADH2 deliver electrons to the inner-membrane electron transport chain, which pumps protons into the intermembrane space; protons return through ATP synthase, and oxygen accepts electrons to form water.`,
            },
            { trace: E(a, s), stage: T(a, o) },
          );
        return v
          ? (0, y.jsx)(`div`, {
              role: `img`,
              "aria-label": j,
              className: `flex h-full w-full items-center justify-center p-1`,
              children: (0, y.jsxs)(`svg`, {
                "aria-hidden": `true`,
                viewBox: `0 0 120 100`,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                children: [
                  (0, y.jsx)(`path`, {
                    d: `M14 34 C14 20 28 14 45 14 H84 C102 14 112 26 112 49 C112 73 101 86 83 86 H42 C23 86 14 77 14 63 Z`,
                    fill: w,
                    stroke: `var(--border-light)`,
                    strokeWidth: `2`,
                  }),
                  (0, y.jsx)(D, {
                    path: `M4 25 L36 25 L48 40 L66 40`,
                    end: { from: { x: 56, y: 40 }, to: { x: 66, y: 40 } },
                    active: c,
                    color: b,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `68`,
                    cy: `40`,
                    r: `11`,
                    fill: `none`,
                    stroke: b,
                    strokeWidth: p ? 3 : 2,
                    opacity: p ? 1 : 0.68,
                  }),
                  (0, y.jsx)(D, {
                    path: `M38 28 C45 45 50 51 58 58 M70 40 C77 44 83 49 88 57`,
                    end: { from: { x: 81, y: 49 }, to: { x: 88, y: 57 } },
                    active: l,
                    color: x,
                    dashed: !0,
                  }),
                  (0, y.jsx)(h, {
                    path: `M20 64 C27 57 33 71 41 64 C49 57 55 71 63 64 C71 57 77 71 85 64 C93 57 99 69 106 64`,
                    color: S,
                    strokeWidth: m ? 4 : 3,
                    opacity: m ? 1 : 0.74,
                  }),
                  (0, y.jsx)(D, {
                    path: `M31 56 L31 78`,
                    end: { from: { x: 31, y: 69 }, to: { x: 31, y: 78 } },
                    active: l,
                    color: x,
                  }),
                  (0, y.jsx)(D, {
                    path: `M92 80 L92 61`,
                    end: { from: { x: 92, y: 70 }, to: { x: 92, y: 61 } },
                    active: l,
                    color: x,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `29`,
                    cy: `25`,
                    r: d ? 4.5 : 3.5,
                    fill: c ? b : x,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `48`,
                    cy: `40`,
                    r: f ? 4.5 : 3.5,
                    fill: c ? b : x,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: `102`,
                    cy: `64`,
                    r: m ? 4.5 : 3.5,
                    fill: l ? x : S,
                  }),
                ],
              }),
            })
          : (0, y.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 py-4`,
              children: (0, y.jsxs)(`div`, {
                role: `img`,
                "aria-label": j,
                className: `flex w-full max-w-[680px] flex-col gap-1`,
                children: [
                  (0, y.jsxs)(`div`, {
                    className: `text-token-text-secondary flex items-center justify-between gap-2 text-xs`,
                    children: [
                      (0, y.jsx)(n, {
                        id: `learningBlock.cellularRespirationOverview.location.cytosol`,
                        defaultMessage: `Cytosol`,
                      }),
                      (0, y.jsxs)(`span`, {
                        className: `flex min-w-0 items-center gap-1 font-semibold`,
                        children: [
                          (0, y.jsx)(`span`, {
                            className: t(
                              `h-0.5 w-5 shrink-0 rounded-full`,
                              l && `border-t-2 border-dashed bg-transparent`,
                            ),
                            style: l
                              ? { borderColor: x }
                              : { backgroundColor: b },
                          }),
                          E(a, s),
                        ],
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `grid items-center gap-1.5`,
                    style: {
                      gridTemplateColumns: `minmax(0,0.82fr) 18px minmax(0,1.15fr) 18px minmax(0,1fr)`,
                    },
                    children: [
                      (0, y.jsx)(k, {
                        active: c && d,
                        children: (0, y.jsx)(n, {
                          id: `learningBlock.cellularRespirationOverview.glucose`,
                          defaultMessage: `Glucose`,
                        }),
                      }),
                      (0, y.jsx)(A, { active: c && d, color: b }),
                      (0, y.jsx)(O, {
                        active: d,
                        title: T(a, 1),
                        detail:
                          u || d
                            ? (0, y.jsx)(n, {
                                id: `learningBlock.cellularRespirationOverview.glycolysisYield`,
                                defaultMessage: `2 ATP · 2 NADH`,
                              })
                            : null,
                      }),
                      (0, y.jsx)(A, { active: c && d, color: b }),
                      (0, y.jsx)(k, {
                        active: c && d,
                        children: (0, y.jsx)(n, {
                          id: `learningBlock.cellularRespirationOverview.pyruvate`,
                          defaultMessage: `2 pyruvate`,
                        }),
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`svg`, {
                    "aria-hidden": `true`,
                    viewBox: `0 0 320 24`,
                    preserveAspectRatio: `none`,
                    className: `h-4 w-full`,
                    children: [
                      (0, y.jsx)(D, {
                        path: `M281 2 C281 18 55 6 55 22`,
                        end: { from: { x: 55, y: 13 }, to: { x: 55, y: 22 } },
                        active: c && (d || f),
                        color: b,
                      }),
                      (0, y.jsx)(D, {
                        path: `M160 1 C168 10 250 7 297 22`,
                        end: { from: { x: 280, y: 17 }, to: { x: 297, y: 22 } },
                        active: l && d,
                        color: x,
                        dashed: !0,
                      }),
                    ],
                  }),
                  (0, y.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1 rounded-[2rem] border px-2.5 py-1.5`,
                    style: {
                      borderColor: `var(--border-light)`,
                      backgroundColor: w,
                    },
                    children: [
                      (0, y.jsx)(`div`, {
                        className: `text-token-text-secondary text-xs`,
                        children: (0, y.jsx)(n, {
                          id: `learningBlock.cellularRespirationOverview.location.matrix`,
                          defaultMessage: `Mitochondrial matrix`,
                        }),
                      }),
                      (0, y.jsxs)(`div`, {
                        className: `grid grid-cols-2 items-center gap-3`,
                        children: [
                          (0, y.jsxs)(`div`, {
                            className: `flex min-w-0 items-center justify-center gap-1`,
                            children: [
                              (0, y.jsx)(`svg`, {
                                "aria-hidden": `true`,
                                viewBox: `0 0 14 20`,
                                className: `h-4 w-3`,
                                children: (0, y.jsx)(D, {
                                  path: `M7 18 L7 3`,
                                  end: {
                                    from: { x: 7, y: 10 },
                                    to: { x: 7, y: 3 },
                                  },
                                  active: c && f,
                                  color: b,
                                }),
                              }),
                              (0, y.jsx)(k, {
                                active: c && f,
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.oxidationCarbon`,
                                  defaultMessage: `2 CO2`,
                                }),
                              }),
                            ],
                          }),
                          (0, y.jsxs)(`div`, {
                            className: `flex min-w-0 items-center justify-center gap-1`,
                            children: [
                              (0, y.jsx)(`svg`, {
                                "aria-hidden": `true`,
                                viewBox: `0 0 14 20`,
                                className: `h-4 w-3`,
                                children: (0, y.jsx)(D, {
                                  path: `M7 18 L7 3`,
                                  end: {
                                    from: { x: 7, y: 10 },
                                    to: { x: 7, y: 3 },
                                  },
                                  active: c && p,
                                  color: b,
                                }),
                              }),
                              (0, y.jsx)(k, {
                                active: c && p,
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.cycleCarbon`,
                                  defaultMessage: `4 CO2`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, y.jsxs)(`div`, {
                        className: `grid items-center gap-1.5`,
                        style: {
                          gridTemplateColumns: `minmax(0,0.9fr) minmax(72px,0.8fr) minmax(0,1.45fr)`,
                        },
                        children: [
                          (0, y.jsx)(O, {
                            active: f,
                            title: (0, y.jsx)(n, {
                              id: `learningBlock.cellularRespirationOverview.oxidation`,
                              defaultMessage: `Pyruvate ox.`,
                            }),
                            detail:
                              u || f
                                ? (0, y.jsx)(n, {
                                    id: `learningBlock.cellularRespirationOverview.oxidationYield`,
                                    defaultMessage: `2 NADH`,
                                  })
                                : null,
                          }),
                          (0, y.jsxs)(`div`, {
                            className: `flex min-w-0 flex-col items-center gap-0.5`,
                            children: [
                              (0, y.jsx)(k, {
                                active: c && (f || p),
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.acetyl`,
                                  defaultMessage: `2 acetyl-CoA`,
                                }),
                              }),
                              (0, y.jsx)(A, {
                                active: c && (f || p),
                                color: b,
                              }),
                            ],
                          }),
                          (0, y.jsx)(O, {
                            active: p,
                            cycle: !0,
                            title: T(a, 3),
                            detail:
                              u || p
                                ? (0, y.jsx)(n, {
                                    id: `learningBlock.cellularRespirationOverview.cycleYield`,
                                    defaultMessage: `2 turns: 2 ATP · 6 NADH · 2 FADH2`,
                                  })
                                : null,
                          }),
                        ],
                      }),
                      (0, y.jsxs)(`svg`, {
                        "aria-hidden": `true`,
                        viewBox: `0 0 320 30`,
                        preserveAspectRatio: `none`,
                        className: `h-5 w-full`,
                        children: [
                          (0, y.jsx)(D, {
                            path: `M301 1 C301 15 256 20 203 27`,
                            end: {
                              from: { x: 221, y: 24 },
                              to: { x: 203, y: 27 },
                            },
                            active: l && d,
                            color: x,
                            dashed: !0,
                          }),
                          (0, y.jsx)(D, {
                            path: `M51 2 C53 16 67 22 90 27`,
                            end: {
                              from: { x: 75, y: 24 },
                              to: { x: 90, y: 27 },
                            },
                            active: l && f,
                            color: x,
                            dashed: !0,
                          }),
                          (0, y.jsx)(D, {
                            path: `M266 2 C252 16 222 21 178 27`,
                            end: {
                              from: { x: 194, y: 25 },
                              to: { x: 178, y: 27 },
                            },
                            active: l && p,
                            color: x,
                            dashed: !0,
                          }),
                        ],
                      }),
                      (0, y.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col gap-0.5 rounded-xl border px-1.5 py-1`,
                        style: {
                          borderColor: m ? C : `var(--border-light)`,
                          backgroundColor: w,
                          opacity: m || l ? 1 : 0.68,
                        },
                        children: [
                          (0, y.jsxs)(`div`, {
                            className: `text-token-text-secondary flex items-start justify-between gap-2 text-xs leading-4`,
                            children: [
                              (0, y.jsx)(`span`, {
                                className: `min-w-0 font-semibold`,
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.carriers`,
                                  defaultMessage: `NADH + FADH2 → inner-membrane ETC`,
                                }),
                              }),
                              (0, y.jsx)(`span`, {
                                className: `min-w-0 text-right font-semibold`,
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.oxygen`,
                                  defaultMessage: `O2 → H2O`,
                                }),
                              }),
                            ],
                          }),
                          (0, y.jsxs)(`svg`, {
                            "aria-hidden": `true`,
                            viewBox: `0 0 320 52`,
                            preserveAspectRatio: `none`,
                            className: `h-10 w-full`,
                            children: [
                              (0, y.jsx)(D, {
                                path: `M8 6 L308 6`,
                                end: {
                                  from: { x: 296, y: 6 },
                                  to: { x: 308, y: 6 },
                                },
                                active: l,
                                color: x,
                              }),
                              (0, y.jsx)(h, {
                                path: `M6 25 C18 17 24 33 36 25 C48 17 54 33 66 25 C78 17 84 33 96 25 C108 17 114 33 126 25 C138 17 144 33 156 25 C168 17 174 33 186 25 C198 17 204 33 216 25 C228 17 234 33 246 25 C258 17 264 33 276 25 C288 17 296 31 314 24`,
                                color: S,
                                strokeWidth: 4,
                                opacity: m || l ? 0.95 : 0.72,
                              }),
                              [42, 80, 118].map((e) =>
                                (0, y.jsx)(
                                  `rect`,
                                  {
                                    x: e,
                                    y: `17`,
                                    width: `14`,
                                    height: `16`,
                                    rx: `7`,
                                    fill: l ? x : S,
                                    opacity: m || l ? 0.9 : 0.64,
                                  },
                                  e,
                                ),
                              ),
                              [49, 87, 125].map((e) =>
                                (0, y.jsx)(
                                  D,
                                  {
                                    path: `M${e} 14 L${e} 44`,
                                    end: {
                                      from: { x: e, y: 35 },
                                      to: { x: e, y: 44 },
                                    },
                                    active: l,
                                    color: x,
                                  },
                                  e,
                                ),
                              ),
                              [58, 70, 95, 108, 134, 148, 163, 177, 191].map(
                                (e, t) =>
                                  (0, y.jsx)(
                                    `circle`,
                                    {
                                      cx: e,
                                      cy: t % 2 == 0 ? 45 : 49,
                                      r: `2.4`,
                                      fill: x,
                                      opacity: l ? 0.86 : 0.3,
                                    },
                                    e,
                                  ),
                              ),
                              (0, y.jsx)(`path`, {
                                d: `M221 16 H252 L247 25 H241 V39 H232 V25 H226 Z`,
                                fill: w,
                                stroke: l ? x : S,
                                strokeWidth: `2.5`,
                                strokeLinejoin: `round`,
                              }),
                              (0, y.jsx)(D, {
                                path: `M237 49 L237 18`,
                                end: {
                                  from: { x: 237, y: 28 },
                                  to: { x: 237, y: 18 },
                                },
                                active: l,
                                color: x,
                              }),
                            ],
                          }),
                          (0, y.jsxs)(`div`, {
                            className: `text-token-text-secondary flex items-start justify-between gap-2 text-xs leading-4`,
                            children: [
                              (0, y.jsx)(`span`, {
                                className: `min-w-0`,
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.gradient`,
                                  defaultMessage: `Intermembrane space · high H+`,
                                }),
                              }),
                              (0, y.jsx)(`span`, {
                                className: `min-w-0 text-right font-semibold`,
                                children: (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.atp`,
                                  defaultMessage: `ATP synthase · ~26-28 ATP`,
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = g(e);
        return (0, y.jsx)(l, {
          screenReaderContent: (0, y.jsx)(n, {
            id: `learningBlock.cellularRespirationOverview.controlsDescription`,
            defaultMessage: `Choose a respiration stage and then trace carbon or electron flow.`,
          }),
          children: (0, y.jsx)(p, {
            inputs: [
              d(`stage`, { min: 0, max: 4, step: 1 }, a, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cellularRespirationOverview.control.stageAria`,
                  defaultMessage: `Respiration stage focus`,
                }),
                ariaValueText: T(r, a.stage),
                options: [0, 1, 2, 3, 4].map((e) => ({
                  value: e,
                  label: T(r, e),
                })),
                mapValue: (e) => Math.round(e),
                variable: ``,
              }),
              d(`trace`, { min: 0, max: 1, step: 1 }, a, t, {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cellularRespirationOverview.control.traceAria`,
                  defaultMessage: `Respiration trace`,
                }),
                ariaValueText: E(r, a.trace),
                options: [0, 1].map((e) => ({ value: e, label: E(r, e) })),
                mapValue: (e) => Math.round(e),
                variable: ``,
              }),
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        "use forget";
        let { stage: t, trace: r } = g(e),
          i;
        return (
          (i =
            t === 0 && r === 0
              ? (0, y.jsx)(n, {
                  id: `learningBlock.cellularRespirationOverview.caption.overviewCarbon`,
                  defaultMessage: `Glucose → 2 pyruvate → 2 acetyl-CoA; 6 CO2 are released per glucose.`,
                })
              : t === 0
                ? (0, y.jsx)(n, {
                    id: `learningBlock.cellularRespirationOverview.caption.overviewEnergy`,
                    defaultMessage: `NADH and FADH2 feed the ETC; O2 becomes H2O and ATP synthase makes most ATP.`,
                  })
                : t === 1 && r === 0
                  ? (0, y.jsx)(n, {
                      id: `learningBlock.cellularRespirationOverview.caption.glycolysisCarbon`,
                      defaultMessage: `In the cytosol, glucose becomes 2 pyruvate and yields net 2 ATP.`,
                    })
                  : t === 1
                    ? (0, y.jsx)(n, {
                        id: `learningBlock.cellularRespirationOverview.caption.glycolysis`,
                        defaultMessage: `Glycolysis yields 2 NADH and net 2 ATP; its electrons continue to the ETC.`,
                      })
                    : t === 2 && r === 0
                      ? (0, y.jsx)(n, {
                          id: `learningBlock.cellularRespirationOverview.caption.oxidation`,
                          defaultMessage: `In the matrix, 2 pyruvate become 2 acetyl-CoA and release 2 CO2.`,
                        })
                      : t === 2
                        ? (0, y.jsx)(n, {
                            id: `learningBlock.cellularRespirationOverview.caption.oxidationEnergy`,
                            defaultMessage: `Pyruvate oxidation yields 2 NADH; their electrons continue to the ETC.`,
                          })
                        : t === 3 && r === 0
                          ? (0, y.jsx)(n, {
                              id: `learningBlock.cellularRespirationOverview.caption.cycleCarbon`,
                              defaultMessage: `Two cycle turns release 4 CO2 and yield 2 ATP (or GTP).`,
                            })
                          : t === 3
                            ? (0, y.jsx)(n, {
                                id: `learningBlock.cellularRespirationOverview.caption.cycle`,
                                defaultMessage: `Two turns yield 6 NADH, 2 FADH2, and 2 ATP (or GTP); carriers feed the ETC.`,
                              })
                            : r === 0
                              ? (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.caption.oxidativeCarbon`,
                                  defaultMessage: `Six CO2 have been released per glucose; no glucose carbon enters the ETC.`,
                                })
                              : (0, y.jsx)(n, {
                                  id: `learningBlock.cellularRespirationOverview.caption.oxidative`,
                                  defaultMessage: `H+ returns through ATP synthase (~26-28 ATP); O2 accepts electrons and becomes H2O.`,
                                })),
          (0, y.jsx)(u, {
            reserveLines: 3,
            children: (0, y.jsx)(c, { children: i }),
          })
        );
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-101939d38e60.js.map
