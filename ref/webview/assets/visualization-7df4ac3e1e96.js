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
import { o as g, u as _ } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as v, t as y } from "./learning-block-path-6cee608f096f.js";
import { i as b, n as x, r as S } from "./model-362f6f6503f1.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    (a(),
      t(),
      o(),
      u(),
      f(),
      _(),
      v(),
      m(),
      S(),
      (C = r()),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-secondary)`),
      (E = `var(--learning-block-color-companion)`),
      (D = `var(--learning-block-color-third)`),
      (O = `var(--learning-block-color-fourth)`),
      (k = `color-mix(in srgb, var(--learning-block-color-secondary) 8%, var(--bg-primary))`),
      (A = `color-mix(in srgb, var(--learning-block-color-companion) 24%, var(--bg-primary))`),
      (j = `color-mix(in srgb, var(--learning-block-color-companion) 48%, var(--bg-primary))`),
      (M = `color-mix(in srgb, var(--learning-block-color-secondary) 28%, var(--bg-primary))`),
      (N = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (P = (e, t, n) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.wetland.stage.arrives`,
              defaultMessage: `Runoff arrives`,
            })
          : t === 1 && n === `intact`
            ? e.formatMessage({
                id: `learningBlock.wetland.stage.fills`,
                defaultMessage: `Wetland fills and filters`,
              })
            : t === 1
              ? e.formatMessage({
                  id: `learningBlock.wetland.stage.overwhelmed`,
                  defaultMessage: `Basin overwhelmed`,
                })
              : n === `intact`
                ? e.formatMessage({
                    id: `learningBlock.wetland.stage.releases`,
                    defaultMessage: `Water releases slowly`,
                  })
                : e.formatMessage({
                    id: `learningBlock.wetland.stage.continues`,
                    defaultMessage: `Runoff continues downstream`,
                  })),
      (F = (e, t) =>
        t === `intact`
          ? e.formatMessage({
              id: `learningBlock.wetland.condition.intact`,
              defaultMessage: `Intact wetland`,
            })
          : e.formatMessage({
              id: `learningBlock.wetland.condition.degraded`,
              defaultMessage: `Drained or degraded wetland`,
            })),
      (I = ({ x: e, y: t, nutrient: n = !1, size: r = 3.4, opacity: i = 1 }) =>
        n
          ? (0, C.jsx)(`path`, {
              d: `M ${e} ${t - r} L ${e + r} ${t} L ${e} ${t + r} L ${e - r} ${t} Z`,
              fill: D,
              opacity: i,
            })
          : (0, C.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: r * 0.8,
              fill: E,
              opacity: i,
            })),
      (L = ({ x: e, base: t, height: n, sparse: r }) =>
        (0, C.jsxs)(`g`, {
          opacity: r ? 0.72 : 0.98,
          children: [
            (0, C.jsx)(h, {
              from: { x: e, y: t },
              to: { x: e - 2, y: t - n },
              color: T,
              strokeWidth: r ? 2.4 : 2.8,
            }),
            (0, C.jsx)(`path`, {
              d: `M ${e - 2} ${t - n + 14} Q ${e - 16} ${t - n + 7} ${e - 15} ${t - n - 4} Q ${e - 5} ${t - n - 2} ${e - 2} ${t - n + 14} Z`,
              fill: T,
            }),
            r
              ? null
              : (0, C.jsx)(`path`, {
                  d: `M ${e - 1} ${t - n + 26} Q ${e + 12} ${t - n + 16} ${e + 16} ${t - n + 6} Q ${e + 4} ${t - n + 7} ${e - 1} ${t - n + 26} Z`,
                  fill: T,
                }),
          ],
        })),
      (R = ({ scene: e, ariaLabel: t }) => {
        let n = e.condition === `degraded`,
          r = n ? 194 : 218,
          i = r - e.waterLevel * (r - 82),
          a = r - e.capacityLevel * (r - 82);
        return (0, C.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-1`,
          children: (0, C.jsxs)(`svg`, {
            viewBox: `0 0 320 250`,
            role: `img`,
            "aria-label": t,
            className: `h-full max-h-[250px] w-full`,
            children: [
              (0, C.jsx)(`path`, { d: `M0 14 H320 V238 H0 Z`, fill: k }),
              (0, C.jsx)(`path`, {
                d: `M0 170 Q38 73 94 132 Q118 155 128 177 Q150 ${r} 190 ${r} Q232 ${r} 255 169 Q287 172 320 188 V238 H0 Z`,
                fill: A,
              }),
              (0, C.jsx)(`path`, {
                d: `M0 171 Q37 82 95 133 Q116 154 128 177 L120 183 Q70 151 0 195 Z`,
                fill: M,
              }),
              (0, C.jsx)(`path`, {
                d: `M125 ${i + 10} Q159 ${i} 191 ${i} Q223 ${i} 256 ${i + 10} L256 169 Q228 ${r} 190 ${r} Q149 ${r} 125 177 Z`,
                fill: w,
                fillOpacity: n ? 0.28 : 0.38,
              }),
              (0, C.jsx)(y, {
                path: `M126 ${i + 9} Q159 ${i} 190 ${i} Q222 ${i} 255 ${i + 9}`,
                color: w,
                strokeWidth: 4,
              }),
              (0, C.jsx)(h, {
                from: { x: 132, y: a },
                to: { x: 251, y: a },
                color: O,
                strokeWidth: 3,
                dashArray: `7 5`,
                opacity: 0.95,
              }),
              (0, C.jsx)(y, {
                path: `M22 117 Q60 133 90 151 Q112 166 137 180`,
                variant: `roundedArrowAccent`,
                color: w,
                strokeWidth: 4 + e.inflow * 6,
                endTangent: {
                  from: { x: 112, y: 166 },
                  to: { x: 137, y: 180 },
                },
                arrowHeadLength: 16,
                arrowHeadHalfWidth: 8,
              }),
              (0, C.jsx)(y, {
                path: `M241 176 Q270 182 299 183`,
                variant: `roundedArrowAccent`,
                color: e.outgoingLoad > 0.55 ? E : w,
                strokeWidth: 4 + e.outflow * 8,
                endTangent: {
                  from: { x: 270, y: 182 },
                  to: { x: 299, y: 183 },
                },
                arrowHeadLength: 16,
                arrowHeadHalfWidth: 8,
              }),
              e.overtopping
                ? (0, C.jsx)(y, {
                    path: `M235 ${i + 2} Q270 ${i - 5} 303 ${i + 8}`,
                    variant: `roundedArrowAccent`,
                    color: O,
                    strokeWidth: 6,
                    endTangent: {
                      from: { x: 270, y: i - 5 },
                      to: { x: 303, y: i + 8 },
                    },
                    arrowHeadLength: 15,
                    arrowHeadHalfWidth: 7,
                  })
                : null,
              (n ? [161, 219] : [146, 177, 207, 237]).map((e, t) =>
                (0, C.jsx)(
                  L,
                  {
                    x: e,
                    base: r - 8,
                    height: (n ? 57 : 76) + (t % 2) * 9,
                    sparse: n,
                  },
                  e,
                ),
              ),
              [0, 1, 2, 3].map((e) =>
                (0, C.jsx)(
                  I,
                  {
                    x: 52 + e * 18,
                    y: 143 + e * 7,
                    nutrient: e % 2 == 0,
                    size: 4.6,
                  },
                  `thumbnail-in-${e}`,
                ),
              ),
              Array.from(
                { length: Math.max(2, Math.round(e.retainedLoad * 5)) },
                (e, t) =>
                  (0, C.jsx)(
                    I,
                    {
                      x: 143 + t * 22,
                      y: r - 8 - (t % 2) * 10,
                      nutrient: t % 2 == 0,
                      size: 4.2,
                    },
                    `thumbnail-retained-${t}`,
                  ),
              ),
            ],
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        let r = n(),
          i = x(e),
          a = i.condition === `degraded`,
          o = a ? 232 : 268,
          s = o - i.waterLevel * (o - 104),
          c = o - i.capacityLevel * (o - 104),
          l = Math.max(2, Math.round(i.incomingLoad * 10)),
          u = Math.max(1, Math.round(i.outgoingLoad * 9)),
          d = Math.max(1, Math.round(i.retainedLoad * 10)),
          f = r.formatMessage(
            {
              id: `learningBlock.wetland.visual.aria`,
              defaultMessage: `{condition}, {stage}. Runoff carrying sediment and excess nutrients enters from higher ground. Water is {storage}; the downstream flow is {flow} and {quality}.{overflow}`,
            },
            {
              condition: F(r, i.condition),
              stage: P(r, i.stormStage, i.condition),
              storage:
                i.waterLevel > i.capacityLevel
                  ? r.formatMessage({
                      id: `learningBlock.wetland.storage.over`,
                      defaultMessage: `above the shallow basin's storage limit`,
                    })
                  : i.waterLevel > 0.7
                    ? r.formatMessage({
                        id: `learningBlock.wetland.storage.high`,
                        defaultMessage: `high in the basin`,
                      })
                    : r.formatMessage({
                        id: `learningBlock.wetland.storage.low`,
                        defaultMessage: `below the storage limit`,
                      }),
              flow:
                i.outflow > 0.55
                  ? r.formatMessage({
                      id: `learningBlock.wetland.flow.large`,
                      defaultMessage: `a larger, faster pulse`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.wetland.flow.small`,
                      defaultMessage: `smaller and slower`,
                    }),
              quality:
                i.outgoingLoad > 0.55
                  ? r.formatMessage({
                      id: `learningBlock.wetland.quality.dirty`,
                      defaultMessage: `still carries much of the incoming load`,
                    })
                  : r.formatMessage({
                      id: `learningBlock.wetland.quality.cleaner`,
                      defaultMessage: `cleaner after sediment and nutrients are retained`,
                    }),
              overflow: i.overtopping
                ? r.formatMessage({
                    id: `learningBlock.wetland.overflow.aria`,
                    defaultMessage: `The shallow degraded basin is overtopped.`,
                  })
                : ``,
            },
          );
        if (t === `thumbnail`) return (0, C.jsx)(R, { scene: i, ariaLabel: f });
        let p = a
            ? r.formatMessage({
                id: `learningBlock.wetland.label.basinDegraded`,
                defaultMessage: `Degraded basin`,
              })
            : r.formatMessage({
                id: `learningBlock.wetland.label.basin`,
                defaultMessage: `Vegetated wetland`,
              }),
          m = i.overtopping
            ? r.formatMessage({
                id: `learningBlock.wetland.label.overCapacity`,
                defaultMessage: `Over capacity`,
              })
            : r.formatMessage({
                id: `learningBlock.wetland.label.capacity`,
                defaultMessage: `Storage limit`,
              }),
          _ = a
            ? r.formatMessage({
                id: `learningBlock.wetland.label.lowRetention`,
                defaultMessage: `Little retention`,
              })
            : r.formatMessage({
                id: `learningBlock.wetland.label.retention`,
                defaultMessage: `Retains load`,
              }),
          v = [
            r.formatMessage({
              id: `learningBlock.wetland.phase.runoff`,
              defaultMessage: `Runoff`,
            }),
            r.formatMessage({
              id: `learningBlock.wetland.phase.peak`,
              defaultMessage: `Peak`,
            }),
            r.formatMessage({
              id: `learningBlock.wetland.phase.release`,
              defaultMessage: `Release`,
            }),
          ];
        return (0, C.jsx)(`div`, {
          "data-learning-block-wide-width": `36rem`,
          className: `text-token-text-primary flex h-full w-full items-center justify-center px-6 pb-6`,
          children: (0, C.jsxs)(`div`, {
            className: `w-full max-w-[704px]`,
            children: [
              (0, C.jsxs)(`div`, {
                className: `grid grid-cols-3 items-end gap-2 pb-2 text-center`,
                children: [
                  (0, C.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    children: r.formatMessage({
                      id: `learningBlock.wetland.label.inflow`,
                      defaultMessage: `Runoff + load`,
                    }),
                  }),
                  (0, C.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    children: p,
                  }),
                  (0, C.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    children: r.formatMessage({
                      id: `learningBlock.wetland.label.outflow`,
                      defaultMessage: `Stream outflow`,
                    }),
                  }),
                ],
              }),
              (0, C.jsxs)(`div`, {
                className: `relative w-full`,
                children: [
                  (0, C.jsxs)(`svg`, {
                    viewBox: `0 40 680 254`,
                    role: `img`,
                    "aria-label": f,
                    className: `h-auto max-h-[284px] w-full`,
                    children: [
                      (0, C.jsx)(`path`, {
                        d: `M0 10 H680 V288 H0 Z`,
                        fill: k,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M0 204 Q55 96 137 142 Q181 168 222 200 Q270 ${o} 348 ${o} Q431 ${o} 479 194 Q551 184 598 214 Q643 229 680 222 V288 H0 Z`,
                        fill: A,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M0 203 Q57 100 137 142 Q181 167 222 200 L217 213 Q171 187 135 177 Q60 159 0 225 Z`,
                        fill: M,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M0 262 Q86 236 171 254 Q279 ${o + 16} 363 ${o + 15} Q445 ${o + 16} 520 261 Q594 246 680 259 V288 H0 Z`,
                        fill: j,
                        opacity: 0.67,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M220 ${s + 12} Q284 ${s} 348 ${s} Q411 ${s} 476 ${s + 11} L476 194 Q432 ${o} 348 ${o} Q269 ${o} 220 200 Z`,
                        fill: w,
                        fillOpacity: a ? 0.3 : 0.4,
                      }),
                      (0, C.jsx)(y, {
                        path: `M220 ${s + 12} Q284 ${s} 348 ${s} Q412 ${s} 476 ${s + 11}`,
                        color: w,
                        strokeWidth: 3.2,
                        opacity: 0.98,
                      }),
                      (0, C.jsx)(h, {
                        from: { x: 232, y: c },
                        to: { x: 472, y: c },
                        color: O,
                        strokeWidth: 2.4,
                        dashArray: `7 5`,
                        opacity: 0.96,
                      }),
                      (0, C.jsx)(`path`, {
                        d: `M475 199 Q535 198 570 213 Q615 230 680 224 L680 246 Q607 249 556 229 Q520 215 477 216 Z`,
                        fill: w,
                        fillOpacity: 0.16 + i.outflow * 0.17,
                      }),
                      (0, C.jsx)(y, {
                        path: `M35 135 Q100 145 151 169 Q191 187 235 212`,
                        variant: `roundedArrowAccent`,
                        color: w,
                        strokeWidth: 3 + i.inflow * 5.8,
                        opacity: 0.96,
                        endTangent: {
                          from: { x: 191, y: 187 },
                          to: { x: 235, y: 212 },
                        },
                        arrowHeadLength: 13,
                        arrowHeadHalfWidth: 6.5,
                      }),
                      (0, C.jsx)(y, {
                        path: `M466 202 Q527 204 567 219 Q617 238 659 229`,
                        variant: `roundedArrowAccent`,
                        color: i.outgoingLoad > 0.55 ? E : w,
                        strokeWidth: 3 + i.outflow * 7,
                        opacity: 0.98,
                        endTangent: {
                          from: { x: 617, y: 238 },
                          to: { x: 659, y: 229 },
                        },
                        arrowHeadLength: 13,
                        arrowHeadHalfWidth: 7,
                      }),
                      i.overtopping
                        ? (0, C.jsx)(y, {
                            path: `M436 ${s + 5} Q502 ${s - 9} 564 ${s - 2} Q616 ${s + 4} 662 ${s + 8}`,
                            variant: `roundedArrowAccent`,
                            color: O,
                            strokeWidth: 5,
                            opacity: 0.98,
                            endTangent: {
                              from: { x: 616, y: s + 4 },
                              to: { x: 662, y: s + 8 },
                            },
                            arrowHeadLength: 13,
                            arrowHeadHalfWidth: 6.5,
                          })
                        : null,
                      (a ? [285, 398] : [254, 293, 334, 376, 419, 452]).map(
                        (e, t) =>
                          (0, C.jsx)(
                            L,
                            {
                              x: e,
                              base: o - 9,
                              height: (a ? 66 : 98) + (t % 2) * 13,
                              sparse: a,
                            },
                            e,
                          ),
                      ),
                      a
                        ? null
                        : [260, 299, 340, 382, 426].map((e) =>
                            (0, C.jsxs)(
                              `g`,
                              {
                                opacity: 0.78,
                                children: [
                                  (0, C.jsx)(h, {
                                    from: { x: e, y: o - 8 },
                                    to: { x: e - 13, y: o + 13 },
                                    color: T,
                                    strokeWidth: 2,
                                  }),
                                  (0, C.jsx)(h, {
                                    from: { x: e, y: o - 8 },
                                    to: { x: e + 11, y: o + 15 },
                                    color: T,
                                    strokeWidth: 2,
                                  }),
                                ],
                              },
                              `root-${e}`,
                            ),
                          ),
                      Array.from({ length: l }, (e, t) =>
                        (0, C.jsx)(
                          I,
                          {
                            x: 69 + t * 17,
                            y: 161 + t * 4.2 + (t % 2) * 8,
                            nutrient: t % 3 == 0,
                            size: 3.9,
                          },
                          `incoming-${t}`,
                        ),
                      ),
                      Array.from({ length: u }, (e, t) =>
                        (0, C.jsx)(
                          I,
                          {
                            x: 502 + t * 17,
                            y: 211 + (t % 2) * 12,
                            nutrient: t % 3 == 1,
                            size: 3.8,
                          },
                          `outgoing-${t}`,
                        ),
                      ),
                      Array.from({ length: d }, (e, t) =>
                        (0, C.jsx)(
                          I,
                          {
                            x: 258 + t * 21,
                            y: o - 2 - (t % 3) * 8,
                            nutrient: t % 3 == 2,
                            size: 3.8,
                            opacity: 0.95,
                          },
                          `retained-${t}`,
                        ),
                      ),
                    ],
                  }),
                  (0, C.jsx)(g, {
                    "aria-hidden": !0,
                    className: `pointer-events-none absolute right-[2%] -translate-y-1/2`,
                    contentClassName: `text-token-text-primary text-xs font-semibold`,
                    fill: N,
                    pointerSide: `left`,
                    stroke: O,
                    strokeWidth: 1.5,
                    style: { top: `${((c - 40) / 254) * 100}%` },
                    children: m,
                  }),
                ],
              }),
              (0, C.jsxs)(`div`, {
                className: `text-token-text-secondary grid grid-cols-[1fr_auto] items-start gap-x-3 gap-y-1 pt-2 text-xs`,
                children: [
                  (0, C.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    children: _,
                  }),
                  (0, C.jsxs)(`span`, {
                    className: `flex flex-wrap items-center justify-end gap-x-2 gap-y-1 text-xs`,
                    children: [
                      (0, C.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, C.jsx)(`span`, {
                            className: `inline-block h-2 w-2 rounded-full`,
                            style: { backgroundColor: E },
                          }),
                          r.formatMessage({
                            id: `learningBlock.wetland.legend.sediment`,
                            defaultMessage: `Sediment`,
                          }),
                        ],
                      }),
                      (0, C.jsxs)(`span`, {
                        className: `inline-flex items-center gap-1`,
                        children: [
                          (0, C.jsx)(`span`, {
                            className: `inline-block h-2 w-2 rotate-45`,
                            style: { backgroundColor: D },
                          }),
                          r.formatMessage({
                            id: `learningBlock.wetland.legend.nutrients`,
                            defaultMessage: `Nutrients`,
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              (0, C.jsxs)(`div`, {
                className: `pt-3`,
                children: [
                  (0, C.jsx)(`div`, {
                    className: `grid grid-cols-3 gap-2 text-center`,
                    children: v.map((e, t) =>
                      (0, C.jsx)(
                        `span`,
                        {
                          className:
                            t === i.stormStage
                              ? `text-token-text-primary text-xs font-semibold`
                              : `text-token-text-tertiary text-xs`,
                          children: e,
                        },
                        e,
                      ),
                    ),
                  }),
                  (0, C.jsxs)(`div`, {
                    className: `relative mx-[16.66%] mt-1 h-2`,
                    children: [
                      (0, C.jsx)(`span`, {
                        className: `bg-token-border-light absolute top-1/2 right-0 left-0 h-px -translate-y-1/2`,
                      }),
                      [0, 1, 2].map((e) =>
                        (0, C.jsx)(
                          `span`,
                          {
                            className: `absolute top-1/2 block -translate-x-1/2 -translate-y-1/2 rounded-full`,
                            style: {
                              left: `${e * 50}%`,
                              width: e === i.stormStage ? 10 : 6,
                              height: e === i.stormStage ? 10 : 6,
                              backgroundColor:
                                e === i.stormStage
                                  ? `var(--learning-block-accent)`
                                  : `var(--border-heavy)`,
                            },
                          },
                          e,
                        ),
                      ),
                    ],
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (B = ({ values: e, setValues: t }) => {
        let r = n(),
          a = x(e),
          o = d([
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.wetland.condition.intactShort`,
                defaultMessage: `Intact`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.wetland.condition.degradedShort`,
                defaultMessage: `Degraded`,
              }),
            },
          ]);
        return (0, C.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.wetland.controls.instructions`,
            defaultMessage: `Choose a wetland condition and move through runoff, peak, and release to compare storage, filtration, and downstream flow.`,
          }),
          children: (0, C.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: a.condition === `intact` ? 0 : 1,
                options: o,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.wetland.controls.condition`,
                  defaultMessage: `Wetland condition`,
                }),
                ariaValueText: F(r, a.condition),
                onChange: (e) =>
                  t(
                    (t) =>
                      b({ ...t, condition: e < 0.5 ? `intact` : `degraded` }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: a.stormStage,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.wetland.controls.stage`,
                  defaultMessage: `Storm stage`,
                }),
                ariaValueText: P(r, a.stormStage, a.condition),
                onChange: (e) =>
                  t(
                    (t) => b({ ...t, stormStage: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (V = ({ values: e }) => {
        let t = n(),
          r = x(e),
          i =
            r.condition === `degraded`
              ? [
                  t.formatMessage({
                    id: `learningBlock.wetland.caption.degraded.arrives`,
                    defaultMessage: `Sparse plants and shallow storage let runoff and its load move quickly downstream.`,
                  }),
                  t.formatMessage({
                    id: `learningBlock.wetland.caption.degraded.fills`,
                    defaultMessage: `The shallow basin overtops, sending a larger, dirtier pulse downstream.`,
                  }),
                  t.formatMessage({
                    id: `learningBlock.wetland.caption.degraded.releases`,
                    defaultMessage: `Little water remains stored; sediment and nutrients continue downstream.`,
                  }),
                ][r.stormStage]
              : [
                  t.formatMessage({
                    id: `learningBlock.wetland.caption.intact.arrives`,
                    defaultMessage: `Plants slow runoff; sediment settles and nutrients stay in the wetland.`,
                  }),
                  t.formatMessage({
                    id: `learningBlock.wetland.caption.intact.fills`,
                    defaultMessage: `Water rises; roots and soil retain the load, keeping outflow smaller and cleaner.`,
                  }),
                  t.formatMessage({
                    id: `learningBlock.wetland.caption.intact.releases`,
                    defaultMessage: `Stored water leaves gradually while sediment and nutrients remain in the wetland.`,
                  }),
                ][r.stormStage];
        return (0, C.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, C.jsx)(s, {
              variant: `title`,
              children: P(t, r.stormStage, r.condition),
            }),
            (0, C.jsx)(s, { children: i }),
          ],
        });
      }));
  }))();
}
H();
export { V as Caption, B as Controls, z as Visualization };
//# sourceMappingURL=visualization-7df4ac3e1e96.js.map
