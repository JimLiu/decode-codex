import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { r as f, t as p } from "./input-selector-group-55b516b8b3e2.js";
import { i as m, r as h } from "./learning-block-stroke-9948196f3e51.js";
var g, _;
function v() {
  return (v = e(() => {
    ((g = (e, t, n) =>
      Number.isFinite(e) ? Math.min(n, Math.max(t, Math.round(e))) : t),
      (_ = (e) => {
        let t = g(e.stage, 0, 3),
          n = g(e.interruption, 0, 2),
          r = t >= 1,
          i = r && n !== 1,
          a = t >= 2 && i,
          o = a && n !== 2;
        return {
          stage: t,
          interruption: n,
          ligandBound: r,
          receptorActive: i,
          firstRelayActive: a,
          amplifiedRelaysActive: o,
          responseActive: t >= 3 && o,
        };
      }));
  }))();
}
var y, b, x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      m(),
      v(),
      (y = r()),
      (b = {
        accent: `var(--learning-block-accent)`,
        primary: `var(--learning-block-color-primary)`,
        companion: `var(--learning-block-color-companion)`,
        secondary: `var(--learning-block-color-secondary)`,
        text: `var(--text-primary)`,
        tertiary: `var(--text-tertiary)`,
        surface: `var(--learning-block-visualization-surface, var(--bg-primary))`,
      }),
      (x = [
        { x: 337, y: 82 },
        { x: 337, y: 118 },
        { x: 405, y: 70 },
        { x: 405, y: 90 },
        { x: 405, y: 110 },
        { x: 405, y: 130 },
      ]),
      (S = ({ active: e, children: t, number: n }) =>
        (0, y.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center justify-start gap-1 text-center text-xs font-semibold transition-opacity duration-150`,
          style: { color: e ? b.accent : b.tertiary, opacity: e ? 1 : 0.84 },
          children: [
            (0, y.jsx)(`span`, {
              className: `flex h-4 w-4 shrink-0 items-center justify-center rounded-full`,
              style: {
                background: e ? b.accent : b.tertiary,
                color: b.surface,
              },
              children: n,
            }),
            (0, y.jsx)(`span`, {
              className: `w-full min-w-0 leading-4 break-words`,
              children: t,
            }),
          ],
        })),
      (C = ({ active: e, fromX: t, toX: n, y: r }) =>
        (0, y.jsx)(h, {
          from: { x: t, y: r },
          to: { x: n, y: r },
          variant: `roundedArrowAccent`,
          color: e ? b.primary : b.tertiary,
          dashArray: e ? void 0 : `4 3`,
          opacity: e ? 1 : 0.72,
          strokeWidth: e ? 2.8 : 2,
        })),
      (w = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          i = _(e),
          a = t === `thumbnail`,
          o = i.interruption === 1 && i.ligandBound,
          s = i.interruption === 2 && i.firstRelayActive,
          c = [
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.noSignal`,
              defaultMessage: `No signal`,
            }),
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.reception`,
              defaultMessage: `Reception`,
            }),
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.transduction`,
              defaultMessage: `Transduction`,
            }),
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.response`,
              defaultMessage: `Response`,
            }),
          ],
          l =
            i.interruption === 0
              ? r.formatMessage({
                  id: `learningBlock.cellSignalingPathway.path.intact`,
                  defaultMessage: `Intact pathway`,
                })
              : i.interruption === 1
                ? r.formatMessage({
                    id: `learningBlock.cellSignalingPathway.path.receptorBlocked`,
                    defaultMessage: `Receptor blocked`,
                  })
                : r.formatMessage({
                    id: `learningBlock.cellSignalingPathway.path.relayBlocked`,
                    defaultMessage: `Relay blocked`,
                  }),
          u = i.ligandBound
            ? i.receptorActive
              ? i.firstRelayActive
                ? i.amplifiedRelaysActive
                  ? i.responseActive
                    ? r.formatMessage({
                        id: `learningBlock.cellSignalingPathway.aria.response`,
                        defaultMessage: `The extracellular ligand activates its receptor and relay cascade, producing a cellular response.`,
                      })
                    : r.formatMessage({
                        id: `learningBlock.cellSignalingPathway.aria.transduction`,
                        defaultMessage: `The receptor activates an amplified intracellular relay cascade; the cellular response is not yet active.`,
                      })
                  : r.formatMessage({
                      id: `learningBlock.cellSignalingPathway.aria.relayBlocked`,
                      defaultMessage: `The receptor and first relay are active, but the blocked relay prevents amplification and response.`,
                    })
                : r.formatMessage({
                    id: `learningBlock.cellSignalingPathway.aria.reception`,
                    defaultMessage: `The extracellular ligand activates its membrane receptor; the intracellular relays and response are not yet active.`,
                  })
              : r.formatMessage({
                  id: `learningBlock.cellSignalingPathway.aria.receptorBlocked`,
                  defaultMessage: `The ligand is outside the membrane, but the blocked receptor stops all downstream activation.`,
                })
            : r.formatMessage({
                id: `learningBlock.cellSignalingPathway.aria.noSignal`,
                defaultMessage: `No ligand is bound, so the receptor, relays, and response are inactive.`,
              }),
          d = r.formatMessage(
            {
              id: `learningBlock.cellSignalingPathway.visual.aria`,
              defaultMessage: `Cell signaling pathway. {stage}. {path}. {activity}`,
            },
            { stage: c[i.stage], path: l, activity: u },
          ),
          f = i.responseActive
            ? 3
            : i.firstRelayActive
              ? 2
              : +!!i.receptorActive;
        return a
          ? (0, y.jsx)(`div`, {
              "aria-label": d,
              role: `img`,
              className: `text-token-text-primary mx-auto flex h-full w-full max-w-[132px] items-center justify-center p-1`,
              children: (0, y.jsxs)(`svg`, {
                "aria-hidden": !0,
                viewBox: `0 0 132 84`,
                className: `h-full w-full`,
                children: [
                  (0, y.jsx)(`rect`, {
                    x: 24,
                    y: 6,
                    width: 8,
                    height: 72,
                    rx: 4,
                    fill: b.secondary,
                    opacity: 0.22,
                  }),
                  (0, y.jsx)(`ellipse`, {
                    cx: 28,
                    cy: 42,
                    rx: 15,
                    ry: 21,
                    fill: i.receptorActive ? b.primary : b.tertiary,
                    opacity: i.receptorActive ? 0.92 : 0.35,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: i.ligandBound ? 11 : 10,
                    cy: i.ligandBound ? 42 : 61,
                    r: 7,
                    fill: b.accent,
                    opacity: i.ligandBound ? 1 : 0.42,
                  }),
                  (0, y.jsx)(C, {
                    active: i.firstRelayActive,
                    fromX: 47,
                    toX: 60,
                    y: 42,
                  }),
                  [27, 42, 57].map((e, t) =>
                    (0, y.jsx)(
                      `circle`,
                      {
                        cx: 70,
                        cy: e,
                        r: 6,
                        fill: (
                          t === 1 ? i.firstRelayActive : i.amplifiedRelaysActive
                        )
                          ? b.primary
                          : b.tertiary,
                        opacity: (
                          t === 1 ? i.firstRelayActive : i.amplifiedRelaysActive
                        )
                          ? 0.94
                          : 0.56,
                      },
                      e,
                    ),
                  ),
                  (0, y.jsx)(C, {
                    active: i.responseActive,
                    fromX: 82,
                    toX: 97,
                    y: 42,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: 113,
                    cy: 42,
                    r: 16,
                    fill: i.responseActive ? b.companion : b.tertiary,
                    opacity: i.responseActive ? 0.92 : 0.44,
                  }),
                  (0, y.jsx)(`path`, {
                    d: `M103 45 C106 37 110 49 113 42 S120 47 123 39`,
                    fill: `none`,
                    stroke: b.surface,
                    strokeWidth: 2.5,
                    strokeLinecap: `round`,
                  }),
                ],
              }),
            })
          : (0, y.jsxs)(`div`, {
              "aria-label": d,
              "data-learning-block-wide-width": `full`,
              "data-cell-signaling-pathway-visualization": !0,
              role: `img`,
              className: `text-token-text-primary mx-auto w-full max-w-[720px] px-6 pb-6 sm:pb-4`,
              children: [
                (0, y.jsxs)(`div`, {
                  className: `mb-3 grid items-start gap-1`,
                  style: { gridTemplateColumns: `1.1fr 1.2fr 1.1fr` },
                  children: [
                    (0, y.jsx)(S, {
                      active: f === 1,
                      number: r.formatNumber(1),
                      children: c[1],
                    }),
                    (0, y.jsx)(S, {
                      active: f === 2,
                      number: r.formatNumber(2),
                      children: c[2],
                    }),
                    (0, y.jsx)(S, {
                      active: f === 3,
                      number: r.formatNumber(3),
                      children: c[3],
                    }),
                  ],
                }),
                (0, y.jsx)(`div`, {
                  "aria-hidden": !0,
                  className: `mb-2 text-center text-xs font-semibold break-words`,
                  style: { color: b.secondary },
                  children: r.formatMessage({
                    id: `learningBlock.cellSignalingPathway.label.compartments`,
                    defaultMessage: `Outside · membrane · cytoplasm`,
                  }),
                }),
                (0, y.jsx)(`div`, {
                  className: `relative mx-auto w-full`,
                  style: { aspectRatio: `660 / 196`, maxHeight: 196 },
                  children: (0, y.jsxs)(`svg`, {
                    "aria-hidden": !0,
                    viewBox: `0 0 660 196`,
                    preserveAspectRatio: `xMidYMid meet`,
                    className: `absolute inset-0 h-full w-full`,
                    children: [
                      (0, y.jsx)(`rect`, {
                        x: 0,
                        y: 22,
                        width: 158,
                        height: 152,
                        rx: 18,
                        fill: b.secondary,
                        opacity: 0.08,
                      }),
                      (0, y.jsx)(`rect`, {
                        x: 184,
                        y: 22,
                        width: 476,
                        height: 152,
                        rx: 18,
                        fill: b.companion,
                        opacity: 0.07,
                      }),
                      (0, y.jsx)(`rect`, {
                        x: 158,
                        y: 12,
                        width: 26,
                        height: 172,
                        rx: 13,
                        fill: b.secondary,
                        opacity: 0.2,
                      }),
                      Array.from({ length: 8 }, (e, t) => 25 + t * 21).map(
                        (e) =>
                          (0, y.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, y.jsx)(`circle`, {
                                  cx: 164,
                                  cy: e,
                                  r: 3.2,
                                  fill: b.secondary,
                                  opacity: 0.52,
                                }),
                                (0, y.jsx)(`circle`, {
                                  cx: 178,
                                  cy: e,
                                  r: 3.2,
                                  fill: b.secondary,
                                  opacity: 0.52,
                                }),
                              ],
                            },
                            e,
                          ),
                      ),
                      (0, y.jsx)(`ellipse`, {
                        cx: 171,
                        cy: 100,
                        rx: 34,
                        ry: 40,
                        fill: i.receptorActive ? b.primary : b.tertiary,
                        opacity: i.receptorActive ? 0.94 : 0.38,
                      }),
                      (0, y.jsx)(`path`, {
                        d: `M147 87 Q160 100 147 113`,
                        fill: `none`,
                        stroke: b.surface,
                        strokeWidth: 5,
                        strokeLinecap: `round`,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: i.ligandBound ? 132 : 68,
                        cy: i.ligandBound ? 100 : 134,
                        r: 17,
                        fill: b.accent,
                        opacity: i.ligandBound ? 1 : 0.58,
                      }),
                      i.ligandBound
                        ? null
                        : (0, y.jsx)(C, {
                            active: !1,
                            fromX: 86,
                            toX: 118,
                            y: 126,
                          }),
                      (0, y.jsx)(C, {
                        active: i.firstRelayActive,
                        fromX: 216,
                        toX: 260,
                        y: 100,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: 286,
                        cy: 100,
                        r: 22,
                        fill: i.firstRelayActive ? b.primary : b.tertiary,
                        opacity: i.firstRelayActive ? 0.96 : 0.56,
                      }),
                      (0, y.jsx)(C, {
                        active: i.amplifiedRelaysActive,
                        fromX: 316,
                        toX: 352,
                        y: 100,
                      }),
                      x.map(({ x: e, y: t }, n) =>
                        (0, y.jsx)(
                          `circle`,
                          {
                            cx: e,
                            cy: t,
                            r: n < 2 ? 12 : 8.5,
                            fill: i.amplifiedRelaysActive
                              ? b.primary
                              : b.tertiary,
                            opacity: i.amplifiedRelaysActive ? 0.88 : 0.56,
                          },
                          `${e}-${t}`,
                        ),
                      ),
                      (0, y.jsx)(C, {
                        active: i.responseActive,
                        fromX: 435,
                        toX: 484,
                        y: 100,
                      }),
                      (0, y.jsx)(`circle`, {
                        cx: 545,
                        cy: 100,
                        r: 43,
                        fill: i.responseActive ? b.companion : b.tertiary,
                        opacity: i.responseActive ? 0.2 : 0.22,
                        stroke: i.responseActive ? b.companion : b.tertiary,
                        strokeWidth: 2,
                      }),
                      (0, y.jsx)(`path`, {
                        d: `M518 108 C527 84 540 121 549 97 S568 115 575 91`,
                        fill: `none`,
                        stroke: i.responseActive ? b.companion : b.tertiary,
                        strokeWidth: 4,
                        strokeLinecap: `round`,
                        opacity: i.responseActive ? 1 : 0.74,
                      }),
                      o
                        ? (0, y.jsxs)(`g`, {
                            children: [
                              (0, y.jsx)(`circle`, {
                                cx: 214,
                                cy: 100,
                                r: 13,
                                fill: b.surface,
                                stroke: b.accent,
                                strokeWidth: 2.5,
                              }),
                              (0, y.jsx)(`path`, {
                                d: `M207 93 L221 107 M221 93 L207 107`,
                                stroke: b.accent,
                                strokeWidth: 2.5,
                                strokeLinecap: `round`,
                              }),
                            ],
                          })
                        : null,
                      s
                        ? (0, y.jsxs)(`g`, {
                            children: [
                              (0, y.jsx)(`circle`, {
                                cx: 335,
                                cy: 100,
                                r: 13,
                                fill: b.surface,
                                stroke: b.accent,
                                strokeWidth: 2.5,
                              }),
                              (0, y.jsx)(`path`, {
                                d: `M328 93 L342 107 M342 93 L328 107`,
                                stroke: b.accent,
                                strokeWidth: 2.5,
                                strokeLinecap: `round`,
                              }),
                            ],
                          })
                        : null,
                    ],
                  }),
                }),
                (0, y.jsxs)(`div`, {
                  "aria-hidden": !0,
                  className: `mt-2 grid items-start gap-1 text-center text-xs leading-4 break-words`,
                  style: { gridTemplateColumns: `17% 27% 26% 30%` },
                  children: [
                    (0, y.jsx)(`span`, {
                      style: { color: i.ligandBound ? b.accent : b.tertiary },
                      children: r.formatMessage({
                        id: `learningBlock.cellSignalingPathway.label.ligand`,
                        defaultMessage: `Ligand`,
                      }),
                    }),
                    (0, y.jsx)(`span`, {
                      style: {
                        color: i.receptorActive ? b.primary : b.tertiary,
                      },
                      children: r.formatMessage({
                        id: `learningBlock.cellSignalingPathway.label.receptor`,
                        defaultMessage: `Receptor`,
                      }),
                    }),
                    (0, y.jsx)(`span`, {
                      style: {
                        color: i.amplifiedRelaysActive ? b.primary : b.tertiary,
                      },
                      children: r.formatMessage({
                        id: `learningBlock.cellSignalingPathway.label.relays`,
                        defaultMessage: `Relay cascade`,
                      }),
                    }),
                    (0, y.jsx)(`span`, {
                      style: {
                        color: i.responseActive ? b.companion : b.tertiary,
                      },
                      children: r.formatMessage({
                        id: `learningBlock.cellSignalingPathway.label.response`,
                        defaultMessage: `Gene response`,
                      }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (T = ({ values: e, setValues: t }) => {
        let r = n(),
          a = _(e),
          o = [
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.noSignal`,
              defaultMessage: `No signal`,
            }),
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.reception`,
              defaultMessage: `Reception`,
            }),
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.transduction`,
              defaultMessage: `Transduction`,
            }),
            r.formatMessage({
              id: `learningBlock.cellSignalingPathway.stage.response`,
              defaultMessage: `Response`,
            }),
          ],
          s = d([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.cellSignalingPathway.path.intact`,
                defaultMessage: `Intact pathway`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.cellSignalingPathway.path.receptorBlocked`,
                defaultMessage: `Receptor blocked`,
              }),
            },
            {
              value: 2,
              label: r.formatMessage({
                id: `learningBlock.cellSignalingPathway.path.relayBlocked`,
                defaultMessage: `Relay blocked`,
              }),
            },
          ]);
        return (0, y.jsx)(c, {
          children: (0, y.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cellSignalingPathway.control.stage`,
                  defaultMessage: `Cell signaling stage`,
                }),
                ariaValueText: o[a.stage],
                min: 0,
                max: 3,
                step: 1,
                sliderStyle: `stepped`,
                value: a.stage,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, stage: Math.round(e) }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.cellSignalingPathway.control.path`,
                  defaultMessage: `Pathway condition`,
                }),
                min: 0,
                max: 2,
                step: 1,
                options: s,
                value: a.interruption,
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, interruption: Math.round(e) }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (E = ({ values: e }) => {
        let t = n(),
          r = _(e),
          i =
            r.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.cellSignalingPathway.caption.noSignal.title`,
                  defaultMessage: `No signal`,
                })
              : r.interruption === 1
                ? t.formatMessage({
                    id: `learningBlock.cellSignalingPathway.caption.receptorBlocked.title`,
                    defaultMessage: `Reception blocked`,
                  })
                : r.interruption === 2 && r.stage >= 2
                  ? t.formatMessage({
                      id: `learningBlock.cellSignalingPathway.caption.relayBlocked.title`,
                      defaultMessage: `Transduction blocked`,
                    })
                  : r.stage === 1
                    ? t.formatMessage({
                        id: `learningBlock.cellSignalingPathway.caption.reception.title`,
                        defaultMessage: `Reception`,
                      })
                    : r.stage === 2
                      ? t.formatMessage({
                          id: `learningBlock.cellSignalingPathway.caption.transduction.title`,
                          defaultMessage: `Transduction`,
                        })
                      : t.formatMessage({
                          id: `learningBlock.cellSignalingPathway.caption.response.title`,
                          defaultMessage: `Response`,
                        }),
          a =
            r.stage === 0
              ? t.formatMessage({
                  id: `learningBlock.cellSignalingPathway.caption.noSignal`,
                  defaultMessage: `No ligand is bound; the pathway remains inactive.`,
                })
              : r.interruption === 1
                ? t.formatMessage({
                    id: `learningBlock.cellSignalingPathway.caption.receptorBlocked`,
                    defaultMessage: `The blocked receptor stops the extracellular signal.`,
                  })
                : r.interruption === 2 && r.stage >= 2
                  ? t.formatMessage({
                      id: `learningBlock.cellSignalingPathway.caption.relayBlocked`,
                      defaultMessage: `The first relay activates, but the response cannot.`,
                    })
                  : r.stage === 1
                    ? t.formatMessage({
                        id: `learningBlock.cellSignalingPathway.caption.reception`,
                        defaultMessage: `A ligand binds and activates its membrane receptor.`,
                      })
                    : r.stage === 2
                      ? t.formatMessage({
                          id: `learningBlock.cellSignalingPathway.caption.transduction`,
                          defaultMessage: `A relay cascade amplifies the receptor signal.`,
                        })
                      : t.formatMessage({
                          id: `learningBlock.cellSignalingPathway.caption.response`,
                          defaultMessage: `The amplified cascade changes gene expression.`,
                        });
        return (0, y.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, y.jsx)(s, { variant: `title`, children: i }),
            (0, y.jsx)(s, { children: a }),
          ],
        });
      }));
  }))();
}
D();
export {
  E as CellSignalingPathwayCaption,
  T as CellSignalingPathwayControls,
  w as CellSignalingPathwayVisualization,
};
//# sourceMappingURL=visualization-22d308a5a6d5.js.map
