import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { n as f, t as p } from "./learning-block-path-6cee608f096f.js";
import {
  a as m,
  c as h,
  i as g,
  n as _,
  o as v,
  r as y,
  s as b,
} from "./model-8e907fa97b63.js";
var x, S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((x = `_topLabels_1da2m_1`),
      (S = `_monitoringLabel_1da2m_11`),
      (C = `_treatmentLabel_1da2m_16`),
      (w = `_gasLabel_1da2m_21`),
      (T = `_layerLabels_1da2m_26`),
      (E = {
        topLabels: x,
        monitoringLabel: S,
        treatmentLabel: C,
        gasLabel: w,
        layerLabels: T,
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (n(),
      a(),
      u(),
      f(),
      b(),
      D(),
      (O = i()),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-accent)`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = [
        [191, 104],
        [272, 91],
        [353, 88],
        [434, 104],
        [168, 144],
        [246, 137],
        [323, 133],
        [399, 137],
        [471, 147],
      ]),
      (F = ({ children: e, color: t, align: n = `left`, muted: r = !1 }) =>
        (0, O.jsxs)(`span`, {
          className:
            n === `right`
              ? `flex min-w-0 items-start justify-end gap-1.5 text-right text-xs leading-4 font-semibold`
              : n === `center`
                ? `flex min-w-0 items-start justify-center gap-1.5 text-center text-xs leading-4 font-semibold`
                : `flex min-w-0 items-start gap-1.5 text-left text-xs leading-4 font-semibold`,
          style: { color: r ? `var(--text-secondary)` : `var(--text-primary)` },
          children: [
            (0, O.jsx)(`span`, {
              "aria-hidden": `true`,
              className: `mt-1.5 h-0.5 w-4 shrink-0 rounded-full`,
              style: { backgroundColor: t, opacity: r ? 0.55 : 1 },
            }),
            (0, O.jsx)(`span`, { className: `min-w-0`, children: e }),
          ],
        })),
      (I = ({ isLeachate: e, waterEntry: t, ariaLabel: n }) => {
        let r = e ? 1 : 0.66,
          i = e ? 0.32 : 1,
          a = Math.round((t / 100) * 5);
        return (0, O.jsxs)(`svg`, {
          className: `h-full w-full`,
          viewBox: `0 0 160 112`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          "aria-label": n,
          children: [
            (0, O.jsx)(`path`, {
              d: `M8 92 Q23 88 37 92 T66 91 T96 92 T127 91 T152 92 L152 106 L8 106 Z`,
              fill: `var(--learning-block-accent-surface)`,
            }),
            (0, O.jsx)(`path`, {
              d: `M8 92 Q23 88 37 92 T66 91 T96 92 T127 91 T152 92`,
              fill: `none`,
              stroke: k,
              strokeWidth: `2.5`,
              opacity: `0.8`,
            }),
            (0, O.jsx)(`path`, {
              d: `M35 35 L46 78 Q48 84 55 84 L111 84 Q118 84 120 78 L131 35`,
              fill: `none`,
              stroke: j,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `7`,
            }),
            (0, O.jsx)(`path`, {
              d: `M39 35 L49 76 Q51 80 56 80 L110 80 Q115 80 117 76 L127 35`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: M,
              strokeLinecap: `round`,
              strokeLinejoin: `round`,
              strokeWidth: `3.5`,
            }),
            (0, O.jsx)(`path`, {
              d: `M43 34 Q64 17 84 20 Q105 22 124 34`,
              fill: `none`,
              stroke: j,
              strokeLinecap: `round`,
              strokeWidth: `6`,
            }),
            [
              [58, 43],
              [82, 36],
              [107, 44],
              [70, 60],
              [97, 61],
            ].map(([e, t]) =>
              (0, O.jsx)(
                `path`,
                {
                  d: `M${e - 8} ${t + 6} l4 -12 8 -2 6 8 -4 7 -11 1 Z`,
                  fill: A,
                  opacity: `0.62`,
                },
                `${e}-${t}`,
              ),
            ),
            Array.from({ length: a }, (e, t) =>
              (0, O.jsx)(
                `path`,
                {
                  d: `M${49 + t * 18} ${14 + (t % 2) * 4} l-2 5`,
                  stroke: k,
                  strokeLinecap: `round`,
                  strokeWidth: `2`,
                },
                t,
              ),
            ),
            (0, O.jsx)(p, {
              points: [
                { x: 55, y: 75 },
                { x: 117, y: 75 },
                { x: 134, y: 64 },
                { x: 150, y: 64 },
              ],
              variant: `roundedArrowAccent`,
              color: k,
              strokeWidth: 3 + t / 30,
              opacity: r,
            }),
            t > 3
              ? (0, O.jsx)(p, {
                  points: [
                    { x: 62, y: 42 },
                    { x: 64, y: 67 },
                  ],
                  variant: `roundedArrowAccent`,
                  color: k,
                  strokeWidth: 3,
                  opacity: r,
                })
              : null,
            (0, O.jsx)(p, {
              points: [
                { x: 84, y: 68 },
                { x: 84, y: 14 },
                { x: 110, y: 14 },
              ],
              variant: `roundedArrowAccent`,
              color: A,
              strokeWidth: e ? 2.5 : 4.5,
              opacity: i,
            }),
            (0, O.jsx)(`path`, {
              d: `M20 35 L20 101 M17 87 h6 M17 94 h6`,
              stroke: k,
              strokeLinecap: `round`,
              strokeWidth: `3`,
              opacity: `0.9`,
            }),
          ],
        });
      }),
      (L = ({ values: e, presentationMode: n = `standard` }) => {
        "use forget";
        let i = r(),
          { waterEntry: a, pathway: o } = h(e),
          s = o === `leachate`,
          c = v(a),
          l = Math.round((a / 100) * 12),
          u = Math.ceil((a / 100) * 5),
          d = s ? 1 : 0.62,
          f = s ? 0.3 : 1,
          m = 2.5 + a / 20,
          g = i.formatMessage(
            {
              id: `learningBlock.landfillDesign.visualizationAria`,
              defaultMessage: `Sanitary landfill cross-section with {rain} water entry. {path} Drainage and the leachate pipe sit above a continuous plastic-and-clay liner on the bottom and sides. The outside monitoring well samples groundwater.`,
            },
            {
              rain:
                c === `dry`
                  ? i.formatMessage({
                      id: `learningBlock.landfillDesign.rainDry`,
                      defaultMessage: `dry`,
                    })
                  : c === `moderate`
                    ? i.formatMessage({
                        id: `learningBlock.landfillDesign.rainModerate`,
                        defaultMessage: `moderate`,
                      })
                    : i.formatMessage({
                        id: `learningBlock.landfillDesign.rainHeavy`,
                        defaultMessage: `heavy rainfall`,
                      }),
              path: s
                ? i.formatMessage({
                    id: `learningBlock.landfillDesign.ariaLeachate`,
                    defaultMessage: `Water moves downward through waste, becomes leachate, and is collected for treatment.`,
                  })
                : i.formatMessage({
                    id: `learningBlock.landfillDesign.ariaGas`,
                    defaultMessage: `Landfill gas moves upward from decomposing waste into a separate recovery well while water changes the leachate route below.`,
                  }),
            },
          );
        return n === `thumbnail`
          ? (0, O.jsx)(I, { ariaLabel: g, isLeachate: s, waterEntry: a })
          : (0, O.jsx)(`div`, {
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary mx-auto flex w-full max-w-[760px] items-center justify-center px-6 pb-6`,
              role: `img`,
              "aria-label": g,
              style: { height: `280px` },
              children: (0, O.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col gap-1.5`,
                children: [
                  (0, O.jsxs)(`div`, {
                    className: E.topLabels,
                    children: [
                      (0, O.jsx)(`div`, {
                        className: E.monitoringLabel,
                        children: (0, O.jsx)(F, {
                          color: k,
                          children: (0, O.jsx)(t, {
                            id: `learningBlock.landfillDesign.monitoringWell`,
                            defaultMessage: `Monitoring well`,
                          }),
                        }),
                      }),
                      (0, O.jsx)(`div`, {
                        className: E.gasLabel,
                        children: (0, O.jsx)(F, {
                          align: `center`,
                          color: A,
                          muted: s,
                          children: (0, O.jsx)(t, {
                            id: `learningBlock.landfillDesign.gasRecovery`,
                            defaultMessage: `Gas recovery`,
                          }),
                        }),
                      }),
                      (0, O.jsx)(`div`, {
                        className: E.treatmentLabel,
                        children: (0, O.jsx)(F, {
                          align: `right`,
                          color: k,
                          muted: !s,
                          children: (0, O.jsx)(t, {
                            id: `learningBlock.landfillDesign.leachateTreatment`,
                            defaultMessage: `Treatment`,
                          }),
                        }),
                      }),
                    ],
                  }),
                  (0, O.jsxs)(`div`, {
                    className: `relative min-h-0 w-full flex-1`,
                    children: [
                      (0, O.jsxs)(`svg`, {
                        "aria-hidden": `true`,
                        className: `absolute inset-0 h-full w-full`,
                        viewBox: `0 0 640 260`,
                        preserveAspectRatio: `none`,
                        children: [
                          (0, O.jsx)(`path`, {
                            d: `M10 220 Q38 214 66 220 T122 219 T180 220 T239 219 T298 221 T357 219 T416 220 T475 219 T533 220 T591 218 T630 220 L630 258 L10 258 Z`,
                            fill: `var(--learning-block-accent-surface)`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M10 220 Q38 214 66 220 T122 219 T180 220 T239 219 T298 221 T357 219 T416 220 T475 219 T533 220 T591 218 T630 220`,
                            fill: `none`,
                            stroke: k,
                            strokeWidth: `2.5`,
                            opacity: `0.82`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M111 46 L140 195 Q144 214 163 214 L481 214 Q500 214 504 195 L533 46`,
                            fill: `none`,
                            stroke: j,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                            strokeWidth: `13`,
                            opacity: `0.94`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M118 46 L147 193 Q150 205 164 205 L480 205 Q494 205 497 193 L526 46`,
                            fill: `var(--learning-block-accent-surface)`,
                            stroke: M,
                            strokeLinecap: `round`,
                            strokeLinejoin: `round`,
                            strokeWidth: `5`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M126 52 Q179 41 230 22 Q292 1 352 9 Q423 17 518 52 L491 180 Q489 188 480 190 L165 190 Q155 188 153 179 Z`,
                            fill: A,
                            opacity: `0.16`,
                            stroke: `var(--border-heavy)`,
                            strokeWidth: `1.5`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M128 51 Q181 39 233 20 Q292 0 352 8 Q427 17 515 51`,
                            fill: `none`,
                            stroke: j,
                            strokeLinecap: `round`,
                            strokeWidth: `10`,
                          }),
                          [178, 222, 267, 313, 362, 409, 455, 492].map((e, t) =>
                            (0, O.jsx)(
                              `path`,
                              {
                                d: `M${e} ${[42, 27, 15, 9, 14, 22, 34, 45][t]} l-3 -6 M${e} ${[42, 27, 15, 9, 14, 22, 34, 45][t]} l2 -7`,
                                fill: `none`,
                                stroke: j,
                                strokeLinecap: `round`,
                                strokeWidth: `2`,
                              },
                              e,
                            ),
                          ),
                          P.map(([e, t], n) =>
                            (0, O.jsxs)(
                              `g`,
                              {
                                opacity: `0.9`,
                                children: [
                                  (0, O.jsx)(`path`, {
                                    d: `M${e - 27} ${t + 13} l8 -23 18 -7 22 12 5 17 -18 8 -26 -3 Z`,
                                    fill: A,
                                    opacity: `0.62`,
                                  }),
                                  (0, O.jsx)(`path`, {
                                    d: `M${e - 14} ${t + 3} l8 -9 10 7 m4 -11 l10 8 m-28 11 l8 6`,
                                    fill: `none`,
                                    stroke: N,
                                    strokeLinecap: `round`,
                                    strokeWidth: `2`,
                                  }),
                                  n === 1 || n === 5 || n === 7
                                    ? (0, O.jsx)(`path`, {
                                        d: `M${e - 25} ${t + 19} l44 4`,
                                        fill: `none`,
                                        stroke: j,
                                        strokeLinecap: `round`,
                                        strokeWidth: `3`,
                                        opacity: `0.82`,
                                      })
                                    : null,
                                ],
                              },
                              `${e}-${t}`,
                            ),
                          ),
                          (0, O.jsx)(`path`, {
                            d: `M157 181 Q322 175 487 181 L484 193 Q323 189 160 193 Z`,
                            fill: `var(--learning-block-accent-surface)`,
                          }),
                          (0, O.jsx)(p, {
                            points: [
                              { x: 167, y: 188 },
                              { x: 495, y: 188 },
                              { x: 534, y: 163 },
                              { x: 611, y: 163 },
                            ],
                            variant: `roundedArrowAccent`,
                            color: k,
                            strokeWidth: m,
                            opacity: d,
                          }),
                          (0, O.jsx)(`rect`, {
                            x: `607`,
                            y: `146`,
                            width: `23`,
                            height: `33`,
                            rx: `4`,
                            fill: `var(--learning-block-accent-surface)`,
                            stroke: k,
                            strokeWidth: `2`,
                            opacity: d,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M613 156 h12 M613 163 h12 M613 170 h9`,
                            fill: `none`,
                            stroke: k,
                            strokeLinecap: `round`,
                            strokeWidth: `2`,
                            opacity: d,
                          }),
                          Array.from({ length: l }, (e, t) =>
                            (0, O.jsx)(
                              `path`,
                              {
                                d: `M${153 + t * 29} ${15 + (t % 3) * 7} l-4 9`,
                                fill: `none`,
                                stroke: k,
                                strokeLinecap: `round`,
                                strokeWidth: 1.8 + a / 100,
                                opacity: `0.75`,
                              },
                              t,
                            ),
                          ),
                          [177, 245, 308, 393, 464].slice(0, u).map((e, t) =>
                            (0, O.jsx)(
                              p,
                              {
                                path: `M${e} ${68 + (t % 2) * 12} Q${e + 6} ${111 + t * 2} ${e + 4} 173`,
                                endTangent: {
                                  from: { x: e + 5, y: 159 },
                                  to: { x: e + 4, y: 173 },
                                },
                                variant: `roundedArrowAccent`,
                                color: k,
                                strokeWidth: 2 + a / 30,
                                opacity: d,
                              },
                              e,
                            ),
                          ),
                          [276, 359, 431].map((e, t) =>
                            (0, O.jsx)(
                              p,
                              {
                                path: `M${e} ${156 - t * 6} Q${322 + t * 6} ${131 - t * 7} 338 ${104 - t * 9}`,
                                endTangent: {
                                  from: { x: 336, y: 118 - t * 9 },
                                  to: { x: 338, y: 104 - t * 9 },
                                },
                                variant: `roundedArrowAccent`,
                                color: A,
                                strokeWidth: s ? 2.5 : 4,
                                opacity: f,
                              },
                              e,
                            ),
                          ),
                          (0, O.jsx)(p, {
                            points: [
                              { x: 338, y: 103 },
                              { x: 338, y: 4 },
                              { x: 426, y: 4 },
                            ],
                            variant: `roundedArrowAccent`,
                            color: A,
                            strokeWidth: s ? 3 : 5.5,
                            opacity: f,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M55 43 L55 248`,
                            fill: `none`,
                            stroke: `var(--border-heavy)`,
                            strokeLinecap: `round`,
                            strokeWidth: `9`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M55 43 L55 248`,
                            fill: `none`,
                            stroke: N,
                            strokeLinecap: `round`,
                            strokeWidth: `4`,
                          }),
                          (0, O.jsx)(`path`, {
                            d: `M55 218 L55 248 M51 225 h8 M51 236 h8 M51 247 h8`,
                            fill: `none`,
                            stroke: k,
                            strokeLinecap: `round`,
                            strokeWidth: `2`,
                          }),
                          (0, O.jsx)(`rect`, {
                            x: `45`,
                            y: `35`,
                            width: `20`,
                            height: `16`,
                            rx: `3`,
                            fill: `var(--learning-block-accent-surface)`,
                            stroke: `var(--border-heavy)`,
                            strokeWidth: `2`,
                          }),
                        ],
                      }),
                      (0, O.jsxs)(`div`, {
                        className: `pointer-events-none absolute inset-x-1 top-1 flex items-start justify-center gap-1.5`,
                        children: [
                          (0, O.jsx)(`span`, {
                            className: `text-token-text-secondary max-w-[42%] rounded-sm px-1 text-center text-xs leading-4 font-semibold`,
                            style: { backgroundColor: N },
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.landfillDesign.finalCover`,
                              defaultMessage: `Final cover`,
                            }),
                          }),
                          (0, O.jsx)(`span`, {
                            className: `text-token-text-primary max-w-[54%] rounded-sm px-1 text-center text-xs leading-4 font-semibold`,
                            style: { backgroundColor: N },
                            children: (0, O.jsx)(t, {
                              id: `learningBlock.landfillDesign.wasteCells`,
                              defaultMessage: `Compacted waste`,
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, O.jsxs)(`div`, {
                    className: E.layerLabels,
                    children: [
                      (0, O.jsx)(F, {
                        color: k,
                        muted: !s,
                        children: (0, O.jsx)(t, {
                          id: `learningBlock.landfillDesign.drainage`,
                          defaultMessage: `Drainage + leachate pipe`,
                        }),
                      }),
                      (0, O.jsx)(F, {
                        color: M,
                        children: (0, O.jsx)(t, {
                          id: `learningBlock.landfillDesign.liner`,
                          defaultMessage: `Plastic + compacted-clay liner`,
                        }),
                      }),
                      (0, O.jsx)(F, {
                        color: k,
                        muted: !0,
                        children: (0, O.jsx)(t, {
                          id: `learningBlock.landfillDesign.aquifer`,
                          defaultMessage: `Groundwater`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (R = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = h(e);
        return (0, O.jsx)(s, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.landfillDesign.controlsDescription`,
            defaultMessage: `Adjust water entry from dry to heavy rain, then choose the leachate or landfill-gas pathway to trace.`,
          }),
          children: (0, O.jsx)(d, {
            inputs: [
              l(`waterEntry`, y, a, n, {
                variable: i.formatMessage({
                  id: `learningBlock.landfillDesign.waterEntry`,
                  defaultMessage: `Water · dry → heavy`,
                }),
                variableFormat: `text`,
                showValueInput: !1,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.landfillDesign.waterEntryAria`,
                  defaultMessage: `Water entry, from dry to heavy rainfall`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.landfillDesign.waterEntryValue`,
                    defaultMessage: `{value}% water entry, {condition}`,
                  },
                  {
                    value: i.formatNumber(a.waterEntry, {
                      maximumFractionDigits: 0,
                    }),
                    condition:
                      v(a.waterEntry) === `dry`
                        ? i.formatMessage({
                            id: `learningBlock.landfillDesign.rainDry`,
                            defaultMessage: `dry`,
                          })
                        : v(a.waterEntry) === `moderate`
                          ? i.formatMessage({
                              id: `learningBlock.landfillDesign.rainModerate`,
                              defaultMessage: `moderate`,
                            })
                          : i.formatMessage({
                              id: `learningBlock.landfillDesign.rainHeavy`,
                              defaultMessage: `heavy rainfall`,
                            }),
                  },
                ),
              }),
              l(`pathway`, _, a, n, {
                value: m(a.pathway),
                mapValue: g,
                variable: ``,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.landfillDesign.pathwayAria`,
                  defaultMessage: `Landfill pathway to trace`,
                }),
                options: [
                  {
                    value: 0,
                    label: i.formatMessage({
                      id: `learningBlock.landfillDesign.pathwayLeachate`,
                      defaultMessage: `Leachate`,
                    }),
                  },
                  {
                    value: 1,
                    label: i.formatMessage({
                      id: `learningBlock.landfillDesign.pathwayGas`,
                      defaultMessage: `Landfill gas`,
                    }),
                  },
                ],
              }),
            ],
          }),
        });
      }),
      (z = ({ values: e }) => {
        "use forget";
        let t = r(),
          { waterEntry: n, pathway: i } = h(e),
          a = v(n);
        return (0, O.jsx)(c, {
          reserveLines: 3,
          children: (0, O.jsx)(o, {
            children:
              i === `leachate`
                ? a === `dry`
                  ? t.formatMessage({
                      id: `learningBlock.landfillDesign.captionLeachateDry`,
                      defaultMessage: `Dry: little leachate reaches the pipe above the liner`,
                    })
                  : a === `moderate`
                    ? t.formatMessage({
                        id: `learningBlock.landfillDesign.captionLeachateModerate`,
                        defaultMessage: `Water becomes leachate and drains above the liner to treatment`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.landfillDesign.captionLeachateHeavy`,
                        defaultMessage: `Heavy rain: more leachate drains out before it builds up on the liner`,
                      })
                : a === `dry`
                  ? t.formatMessage({
                      id: `learningBlock.landfillDesign.captionGasDry`,
                      defaultMessage: `Dry: little leachate forms; gas still travels up its separate well`,
                    })
                  : a === `moderate`
                    ? t.formatMessage({
                        id: `learningBlock.landfillDesign.captionGasModerate`,
                        defaultMessage: `Water drains below; gas still travels up its separate recovery well`,
                      })
                    : t.formatMessage({
                        id: `learningBlock.landfillDesign.captionGasHeavy`,
                        defaultMessage: `Heavy rain increases leachate below; gas keeps its separate route`,
                      }),
          }),
        });
      }));
  }))();
}
B();
export { z as Caption, R as Controls, L as Visualization };
//# sourceMappingURL=visualization-c7964d461806.js.map
