import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
import { n as p, t as m } from "./svg-arrow-110061980a04.js";
var h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      (h = i()),
      (g = `var(--learning-block-color-primary)`),
      (_ = `var(--learning-block-color-secondary)`),
      (v = `var(--learning-block-color-fourth)`),
      (y = `var(--learning-block-accent)`),
      (b = (e) =>
        Math.min(2, Math.max(0, Math.round(Number.isFinite(e) ? e : 0)))),
      (x = (e, t) => {
        switch (t) {
          case 1:
            return {
              title: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.phase.geneticChange`,
                defaultMessage: `Genetic change`,
              }),
              body: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.caption.geneticChange`,
                defaultMessage: `Drift accumulates HA/NA mutations; two influenza A parents co-infect one cell with eight RNA segments each.`,
              }),
              driftLabel: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.drift.geneticChange`,
                defaultMessage: `one lineage → HA/NA mutations`,
              }),
              shiftLabel: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.shift.geneticChange`,
                defaultMessage: `8 + 8 RNA segments → co-infection + mixing`,
              }),
            };
          case 2:
            return {
              title: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.phase.result`,
                defaultMessage: `Resulting virus`,
              }),
              body: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.caption.result`,
                defaultMessage: `Drift can prompt seasonal vaccine updates; shift has pandemic potential only with sustained human spread.`,
              }),
              driftLabel: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.drift.result`,
                defaultMessage: `HA₁/NA₁ → HA₁′/NA₁′ · some recognition`,
              }),
              shiftLabel: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.shift.result`,
                defaultMessage: `HA₂/NA₁ reassortant · little prior immunity`,
              }),
            };
          default:
            return {
              title: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.phase.initial`,
                defaultMessage: `Initial viruses`,
              }),
              body: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.caption.initial`,
                defaultMessage: `Familiar antibodies recognize HA/NA; drift starts in one lineage, while shift starts with two influenza A parents.`,
              }),
              driftLabel: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.drift.initial`,
                defaultMessage: `circulating · HA₁/NA₁`,
              }),
              shiftLabel: e.formatMessage({
                id: `learningBlock.influenzaDriftShift.shift.initial`,
                defaultMessage: `human HA₁/NA₁ + animal HA₂/NA₂`,
              }),
            };
        }
      }),
      (S = ({
        x: e,
        y: t,
        radius: n,
        ha: r,
        na: i,
        mutated: a = !1,
        mixed: o = !1,
      }) => {
        let s = r === `human` ? g : _,
          c = i === `human` ? g : _;
        return (0, h.jsxs)(`g`, {
          children: [
            (0, h.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: n,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 1.5,
            }),
            Array.from({ length: 12 }, (r, i) => {
              let o = -Math.PI / 2 + (i * Math.PI) / 6,
                l = e + Math.cos(o) * (n - 1),
                u = t + Math.sin(o) * (n - 1),
                d = e + Math.cos(o) * (n + 7),
                f = t + Math.sin(o) * (n + 7),
                p = i % 2 == 0,
                m = a && (i === 0 || i === 4 || i === 7),
                g = m ? v : p ? s : c;
              return (0, h.jsxs)(
                `g`,
                {
                  children: [
                    (0, h.jsx)(`line`, {
                      x1: l,
                      y1: u,
                      x2: d,
                      y2: f,
                      stroke: g,
                      strokeWidth: 1.7,
                    }),
                    p
                      ? m
                        ? (0, h.jsx)(`path`, {
                            d: `M ${d} ${f - 3.8} L ${d - 3.5} ${f + 2.6} L ${d + 3.5} ${f + 2.6} Z`,
                            fill: g,
                            stroke: `var(--text-primary)`,
                            strokeWidth: 1,
                          })
                        : (0, h.jsx)(`circle`, {
                            cx: d,
                            cy: f,
                            r: 2.8,
                            fill: g,
                          })
                      : (0, h.jsx)(`rect`, {
                          x: d - 2.6,
                          y: f - 2.6,
                          width: 5.2,
                          height: 5.2,
                          rx: m ? 0 : 0.7,
                          fill: g,
                          stroke: m ? `var(--text-primary)` : void 0,
                          strokeWidth: m ? 1 : void 0,
                          transform: m
                            ? void 0
                            : `rotate(${(o * 180) / Math.PI + 45} ${d} ${f})`,
                        }),
                  ],
                },
                i,
              );
            }),
            Array.from({ length: 8 }, (i, a) => {
              let s = o ? (a < 4 ? _ : g) : r === `human` ? g : _,
                c = n * (1.04 - a * 0.065),
                l = t - n * 0.52 + n * 0.145 * a;
              return (0, h.jsx)(
                `line`,
                {
                  x1: e - c / 2,
                  y1: l,
                  x2: e + c / 2,
                  y2: l,
                  stroke: s,
                  strokeWidth: 2.2,
                  strokeLinecap: `round`,
                },
                a,
              );
            }),
          ],
        });
      }),
      (C = ({ from: e, to: t, color: n }) =>
        (0, h.jsx)(m, {
          anchor: e,
          toward: t,
          size: 1,
          maxLength: Math.hypot(t.x - e.x, t.y - e.y),
          color: n,
          strokeWidth: 2,
        })),
      (w = ({ x: e, y: t }) =>
        (0, h.jsxs)(`g`, {
          children: [
            (0, h.jsx)(`circle`, { cx: e - 7, cy: t - 7, r: 2.8, fill: g }),
            (0, h.jsx)(`path`, {
              d: `M ${e + 7} ${t - 11} L ${e + 3.5} ${t - 4.5} L ${e + 10.5} ${t - 4.5} Z`,
              fill: v,
              stroke: `var(--text-primary)`,
              strokeWidth: 0.8,
            }),
            (0, h.jsx)(`line`, {
              x1: e - 3,
              y1: t - 7,
              x2: e + 1,
              y2: t - 7,
              stroke: `var(--text-tertiary)`,
              strokeWidth: 1.2,
              strokeLinecap: `round`,
            }),
          ],
        })),
      (T = ({ x: e, y: t, angle: n, bound: r }) =>
        (0, h.jsx)(`path`, {
          d: `M ${e} ${t + 7} L ${e} ${t} M ${e} ${t} L ${e - 4} ${t - 5} M ${e} ${t} L ${e + 4} ${t - 5}`,
          fill: `none`,
          stroke: r ? `var(--text-secondary)` : `var(--text-tertiary)`,
          strokeWidth: r ? 1.8 : 1.6,
          strokeLinecap: `round`,
          strokeDasharray: r ? void 0 : `2 2`,
          transform: `rotate(${n} ${e} ${t})`,
        })),
      (E = ({ x: e, y: t, radiusX: n, radiusY: r }) =>
        (0, h.jsxs)(`g`, {
          children: [
            (0, h.jsx)(`ellipse`, {
              cx: e,
              cy: t,
              rx: n,
              ry: r,
              fill: `var(--learning-block-accent-surface)`,
              stroke: y,
              strokeWidth: 1.5,
              strokeDasharray: `4 3`,
            }),
            Array.from({ length: 16 }, (i, a) => {
              let o = a < 8,
                s = a % 8,
                c = Math.floor(s / 4),
                l = s % 4,
                u = o
                  ? e - n * 0.78 + l * n * 0.18
                  : e + n * 0.12 + l * n * 0.18,
                d = t + (c === 0 ? -r * 0.25 : r * 0.24);
              return (0, h.jsx)(
                `line`,
                {
                  x1: u,
                  y1: d - (l % 2 == 0 ? 1.8 : -1.8),
                  x2: u + n * 0.12,
                  y2: d + (l % 2 == 0 ? 1.8 : -1.8),
                  stroke: o ? g : _,
                  strokeWidth: 2.5,
                  strokeLinecap: `round`,
                },
                a,
              );
            }),
          ],
        })),
      (D = ({ phase: e }) =>
        (0, h.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `block h-full w-full`,
          viewBox: `0 0 360 64`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, h.jsx)(S, {
              x: 42,
              y: 32,
              radius: 22,
              ha: `human`,
              na: `human`,
            }),
            e >= 1
              ? (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(C, {
                      from: { x: 76, y: 32 },
                      to: { x: 165, y: 32 },
                      color: g,
                    }),
                    (0, h.jsx)(w, { x: 180, y: 32 }),
                  ],
                })
              : null,
            e === 2
              ? (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(C, {
                      from: { x: 195, y: 32 },
                      to: { x: 284, y: 32 },
                      color: v,
                    }),
                    (0, h.jsx)(S, {
                      x: 318,
                      y: 32,
                      radius: 22,
                      ha: `human`,
                      na: `human`,
                      mutated: !0,
                    }),
                    (0, h.jsx)(T, { x: 334, y: 4, angle: 35, bound: !0 }),
                    (0, h.jsx)(T, { x: 352, y: 37, angle: 90, bound: !0 }),
                  ],
                })
              : null,
          ],
        })),
      (O = ({ phase: e }) =>
        (0, h.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `block h-full w-full`,
          viewBox: `0 0 360 94`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, h.jsx)(S, {
              x: 42,
              y: 24,
              radius: 17,
              ha: `human`,
              na: `human`,
            }),
            (0, h.jsx)(S, {
              x: 42,
              y: 70,
              radius: 17,
              ha: `animal`,
              na: `animal`,
            }),
            e >= 1
              ? (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(C, {
                      from: { x: 70, y: 24 },
                      to: { x: 151, y: 36.74 },
                      color: g,
                    }),
                    (0, h.jsx)(C, {
                      from: { x: 70, y: 70 },
                      to: { x: 151, y: 57.26 },
                      color: _,
                    }),
                    (0, h.jsx)(E, { x: 194, y: 47, radiusX: 38, radiusY: 27 }),
                  ],
                })
              : null,
            e === 2
              ? (0, h.jsxs)(h.Fragment, {
                  children: [
                    (0, h.jsx)(C, {
                      from: { x: 241, y: 47 },
                      to: { x: 284, y: 47 },
                      color: y,
                    }),
                    (0, h.jsx)(S, {
                      x: 318,
                      y: 47,
                      radius: 22,
                      ha: `animal`,
                      na: `human`,
                      mixed: !0,
                    }),
                    (0, h.jsx)(T, { x: 351, y: 37, angle: 75, bound: !1 }),
                    (0, h.jsx)(T, { x: 353, y: 61, angle: 105, bound: !1 }),
                  ],
                })
              : null,
          ],
        })),
      (k = ({ phase: e }) =>
        e === 0
          ? (0, h.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `block h-full w-full`,
              viewBox: `0 0 144 108`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, h.jsx)(S, {
                  x: 72,
                  y: 26,
                  radius: 15,
                  ha: `human`,
                  na: `human`,
                }),
                (0, h.jsx)(`line`, {
                  x1: 28,
                  y1: 53,
                  x2: 116,
                  y2: 53,
                  stroke: `var(--border-light)`,
                  strokeWidth: 1,
                }),
                (0, h.jsx)(S, {
                  x: 46,
                  y: 82,
                  radius: 14,
                  ha: `human`,
                  na: `human`,
                }),
                (0, h.jsx)(S, {
                  x: 98,
                  y: 82,
                  radius: 14,
                  ha: `animal`,
                  na: `animal`,
                }),
              ],
            })
          : (0, h.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `block h-full w-full`,
              viewBox: `0 0 144 108`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, h.jsx)(S, {
                  x: 25,
                  y: 27,
                  radius: 13,
                  ha: `human`,
                  na: `human`,
                }),
                e >= 1
                  ? (0, h.jsx)(C, {
                      from: { x: 46, y: 27 },
                      to: { x: e === 2 ? 96 : 114, y: 27 },
                      color: v,
                    })
                  : null,
                e === 2
                  ? (0, h.jsx)(S, {
                      x: 119,
                      y: 27,
                      radius: 13,
                      ha: `human`,
                      na: `human`,
                      mutated: !0,
                    })
                  : null,
                (0, h.jsx)(S, {
                  x: 23,
                  y: 68,
                  radius: 10,
                  ha: `human`,
                  na: `human`,
                }),
                (0, h.jsx)(S, {
                  x: 23,
                  y: 96,
                  radius: 10,
                  ha: `animal`,
                  na: `animal`,
                }),
                e >= 1
                  ? (0, h.jsxs)(h.Fragment, {
                      children: [
                        (0, h.jsx)(C, {
                          from: { x: 40, y: 68 },
                          to: { x: 67, y: 77 },
                          color: g,
                        }),
                        (0, h.jsx)(C, {
                          from: { x: 40, y: 96 },
                          to: { x: 67, y: 87 },
                          color: _,
                        }),
                        (0, h.jsx)(E, {
                          x: 82,
                          y: 82,
                          radiusX: 13,
                          radiusY: 16,
                        }),
                      ],
                    })
                  : null,
                e === 2
                  ? (0, h.jsxs)(h.Fragment, {
                      children: [
                        (0, h.jsx)(C, {
                          from: { x: 101, y: 82 },
                          to: { x: 105, y: 82 },
                          color: y,
                        }),
                        (0, h.jsx)(S, {
                          x: 124,
                          y: 82,
                          radius: 12,
                          ha: `animal`,
                          na: `human`,
                          mixed: !0,
                        }),
                      ],
                    })
                  : null,
              ],
            })),
      (A = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = b(e.phaseIndex),
          o = x(i, a),
          s = n === `thumbnail`,
          c = i.formatMessage(
            {
              id: `learningBlock.influenzaDriftShift.visualizationAria`,
              defaultMessage: `Influenza antigenic drift and shift comparison, {stage}. {summary}`,
            },
            { stage: o.title, summary: o.body },
          );
        return s
          ? (0, h.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary mx-auto h-[108px] w-full max-w-[144px]`,
              children: (0, h.jsx)(k, { phase: a }),
            })
          : (0, h.jsx)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex h-[340px] min-h-0 w-full items-center justify-center px-6 py-6`,
              children: (0, h.jsxs)(`div`, {
                className: `flex min-h-0 w-full max-w-[720px] flex-col gap-2`,
                children: [
                  (0, h.jsxs)(`div`, {
                    className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs`,
                    children: [
                      (0, h.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, h.jsx)(`span`, {
                            style: { color: g },
                            children: `●`,
                          }),
                          (0, h.jsx)(t, {
                            id: `learningBlock.influenzaDriftShift.legend.human`,
                            defaultMessage: `human parent`,
                          }),
                        ],
                      }),
                      (0, h.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, h.jsx)(`span`, {
                            style: { color: _ },
                            children: `●`,
                          }),
                          (0, h.jsx)(t, {
                            id: `learningBlock.influenzaDriftShift.legend.animal`,
                            defaultMessage: `animal parent`,
                          }),
                        ],
                      }),
                      (0, h.jsx)(`span`, { children: `● HA` }),
                      (0, h.jsx)(`span`, { children: `◆ NA` }),
                    ],
                  }),
                  (0, h.jsxs)(`div`, {
                    className: `flex min-h-0 flex-col gap-2`,
                    children: [
                      (0, h.jsxs)(`div`, {
                        className: `flex min-w-0 flex-col gap-1`,
                        children: [
                          (0, h.jsx)(`div`, {
                            className: `text-xs font-semibold`,
                            children: (0, h.jsx)(t, {
                              id: `learningBlock.influenzaDriftShift.driftTitle`,
                              defaultMessage: `ANTIGENIC DRIFT · frequent + gradual`,
                            }),
                          }),
                          (0, h.jsx)(`div`, {
                            className: `h-[52px]`,
                            children: (0, h.jsx)(D, { phase: a }),
                          }),
                          (0, h.jsx)(`div`, {
                            className: `text-token-text-secondary min-h-4 text-center text-xs leading-4`,
                            children: o.driftLabel,
                          }),
                        ],
                      }),
                      (0, h.jsxs)(`div`, {
                        className: `border-token-border-light flex min-w-0 flex-col gap-1 border-t pt-2`,
                        children: [
                          (0, h.jsx)(`div`, {
                            className: `text-xs font-semibold`,
                            children: (0, h.jsx)(t, {
                              id: `learningBlock.influenzaDriftShift.shiftTitle`,
                              defaultMessage: `ANTIGENIC SHIFT · rare + abrupt · influenza A`,
                            }),
                          }),
                          (0, h.jsx)(`div`, {
                            className: `h-[74px]`,
                            children: (0, h.jsx)(O, { phase: a }),
                          }),
                          (0, h.jsx)(`div`, {
                            className: `text-token-text-secondary min-h-4 text-center text-xs leading-4`,
                            children: o.shiftLabel,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (j = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(t, b(e.phaseIndex));
        return (0, h.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, h.jsx)(c, { content: n.title, variant: `title` }),
            (0, h.jsx)(c, { content: n.body }),
          ],
        });
      }),
      (M = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = b(e.phaseIndex),
          s = x(i, o);
        return (0, h.jsx)(l, {
          screenReaderContent: (0, h.jsx)(t, {
            id: `learningBlock.influenzaDriftShift.controlsDescription`,
            defaultMessage: `Move the stage slider to compare the initial viruses, their genetic change, and the resulting influenza viruses.`,
          }),
          children: (0, h.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.influenzaDriftShift.stageSelector`,
                  defaultMessage: `Influenza comparison stage`,
                }),
                ariaValueText: s.title,
                min: 0,
                max: 2,
                step: 1,
                value: o,
                sliderStyle: `stepped`,
                onChange: (e) =>
                  n(
                    { phaseIndex: b(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
N();
export {
  j as InfluenzaCaption,
  M as InfluenzaControls,
  A as InfluenzaVisualization,
};
//# sourceMappingURL=visualization-3776ad9327e9.js.map
