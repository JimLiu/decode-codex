import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import { n as i, s as a } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { r as u, t as d } from "./input-selector-group-55b516b8b3e2.js";
import { i as f, r as p } from "./learning-block-stroke-9948196f3e51.js";
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-healthy-crop-v1@3x-73cd459700b8.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    (y(), (b = { healthyCrop: { colorMode: `semantic`, source: v } }));
  }))();
}
var S, C, w, T, E;
function D() {
  return (D = e(() => {
    ((S = [5, 10, 16, 23, 31]),
      (C = [5, 5, 4, 3, 2]),
      (w = [0, 5, 10, 15, 20]),
      (T = (e, t) =>
        Number.isFinite(e) ? Math.min(t, Math.max(0, Math.round(e))) : 0),
      (E = (e) => {
        let t = T(e.cycle, 4),
          n = T(e.drainage, 1) === 1;
        return {
          cycle: t,
          hasDrainage: n,
          rootSaltCount: n ? C[t] : S[t],
          deepSaltCount: n ? w[t] : 0,
          stress: n ? 0 : t / 4,
        };
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L;
function R() {
  return (R = e(() => {
    (a(),
      t(),
      o(),
      u(),
      m(),
      f(),
      g(),
      x(),
      D(),
      (O = r()),
      (k = [
        [238, 149],
        [411, 157],
        [276, 186],
        [366, 191],
        [320, 208],
        [207, 173],
        [439, 180],
        [257, 219],
        [386, 221],
        [293, 154],
        [354, 160],
        [222, 209],
        [422, 215],
        [246, 244],
        [398, 245],
        [304, 238],
        [341, 243],
        [185, 145],
        [455, 145],
        [193, 236],
        [452, 237],
        [269, 263],
        [373, 264],
        [215, 265],
        [430, 263],
        [282, 137],
        [362, 136],
        [175, 192],
        [465, 192],
        [315, 264],
        [338, 181],
      ]),
      (A = [
        [131, 119],
        [509, 124],
        [133, 145],
        [507, 151],
        [136, 172],
        [503, 177],
        [140, 197],
        [500, 202],
        [145, 222],
        [496, 222],
        [183, 236],
        [223, 236],
        [263, 236],
        [303, 236],
        [343, 236],
        [383, 236],
        [423, 236],
        [463, 236],
        [525, 236],
        [568, 236],
      ]),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-secondary)`),
      (N = `var(--learning-block-color-fourth)`),
      (P = ({ x: e, y: t, thumbnail: n = !1 }) => {
        let r = n ? 2.6 : 4.2,
          i = n ? 1.15 : 2;
        return (0, O.jsxs)(`g`, {
          transform: `translate(${e} ${t})`,
          children: [
            (0, O.jsx)(`circle`, {
              cx: 0,
              cy: 0,
              fill: N,
              fillOpacity: 0.9,
              r,
              stroke: `var(--text-secondary)`,
              strokeWidth: n ? 0.8 : 1.2,
            }),
            (0, O.jsx)(`path`, {
              d: `M-${i} 0h${i * 2}M0-${i}v${i * 2}`,
              stroke: `var(--text-primary)`,
              strokeLinecap: `round`,
              strokeWidth: n ? 0.7 : 0.95,
            }),
          ],
        });
      }),
      (F = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = E(e),
          a = t === `thumbnail`,
          o = k.slice(0, i.rootSaltCount),
          s = A.slice(0, i.deepSaltCount),
          c = i.stress,
          l = i.hasDrainage
            ? r.formatMessage({
                id: `learningBlock.irrigationAndSalinization.alt.drained`,
                defaultMessage: `Leaching water drains below the roots`,
              })
            : r.formatMessage({
                id: `learningBlock.irrigationAndSalinization.alt.poor`,
                defaultMessage: `Poor drainage and a shallow saline water table can return salt`,
              }),
          u =
            i.hasDrainage || i.cycle === 0
              ? r.formatMessage({
                  id: `learningBlock.irrigationAndSalinization.alt.healthy`,
                  defaultMessage: `The crop is healthy in moist soil.`,
                })
              : i.cycle < 3
                ? r.formatMessage({
                    id: `learningBlock.irrigationAndSalinization.alt.earlyStress`,
                    defaultMessage: `The crop begins to lose vigor as salt builds up.`,
                  })
                : r.formatMessage({
                    id: `learningBlock.irrigationAndSalinization.alt.stressed`,
                    defaultMessage: `Salt buildup makes water harder to take up, so the crop wilts despite moist soil.`,
                  }),
          d = r.formatMessage(
            {
              id: `learningBlock.irrigationAndSalinization.visualAlt`,
              defaultMessage: `Soil profile, irrigation cycle {cycle}. {condition}. The diagram shows {rootSalt} salt markers in the root zone and {drainSalt} moving below it. {crop}`,
            },
            {
              cycle: r.formatNumber(i.cycle),
              condition: l,
              rootSalt: r.formatNumber(i.rootSaltCount),
              drainSalt: r.formatNumber(i.deepSaltCount),
              crop: u,
            },
          );
        return a
          ? (0, O.jsx)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary h-full w-full`,
              role: `img`,
              children: (0, O.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                viewBox: `0 0 120 96`,
                children: [
                  (0, O.jsx)(`rect`, {
                    fill: `var(--learning-block-color-secondary)`,
                    fillOpacity: 0.1,
                    height: 62,
                    width: 120,
                    y: 34,
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M0 34c16-2 26 2 41 0 15-2 25 2 40 0 13-2 25 2 39 0`,
                    fill: `none`,
                    stroke: `var(--text-secondary)`,
                    strokeWidth: 1.25,
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M27 39c11 3 16 8 23 11 7 3 13 3 20 0 7-3 12-8 23-11v39H27Z`,
                    fill: `var(--learning-block-accent-surface)`,
                    fillOpacity: i.hasDrainage ? 0.42 : 0.5 + c * 0.45,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: 1.25,
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M60 35V12m0 21c-11-2-16-8-18-13 10 0 15 4 18 10m0-3c10-1 16-6 18-11-10 0-15 4-18 10`,
                    fill: `none`,
                    stroke: M,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 3.2,
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M60 35c-2 12-8 20-10 37m10-37c4 13 9 22 11 37m-11-34v42m-3-25c-9 3-13 8-16 15m23-15c9 3 13 8 16 15`,
                    fill: `none`,
                    stroke: `var(--text-secondary)`,
                    strokeLinecap: `round`,
                    strokeWidth: 1.4,
                  }),
                  (0, O.jsx)(`path`, {
                    d: `M116 11h-15c-6 0-10 4-10 9v4h-8`,
                    fill: `none`,
                    stroke: j,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                    strokeWidth: 3.7,
                  }),
                  (0, O.jsx)(_, {
                    anchor: { x: 84, y: 24 },
                    color: j,
                    size: 1,
                    strokeWidth: 1.5,
                    toward: { x: 78, y: 40 },
                  }),
                  o.map(([e, t], n) =>
                    (0, O.jsx)(
                      P,
                      {
                        thumbnail: !0,
                        x: 60 + (e - 320) * 0.18,
                        y: 36 + (t - 120) * 0.29,
                      },
                      `thumb-root-${n}`,
                    ),
                  ),
                  s.map(([e, t], n) =>
                    (0, O.jsx)(
                      P,
                      {
                        thumbnail: !0,
                        x: 60 + (e - 320) * 0.16,
                        y: 36 + (t - 72) * 0.28,
                      },
                      `thumb-drain-${n}`,
                    ),
                  ),
                  i.hasDrainage
                    ? (0, O.jsxs)(O.Fragment, {
                        children: [
                          (0, O.jsx)(_, {
                            anchor: { x: 20, y: 42 },
                            color: j,
                            size: 1,
                            strokeWidth: 1.8,
                            toward: { x: 20, y: 82 },
                          }),
                          (0, O.jsx)(_, {
                            anchor: { x: 100, y: 42 },
                            color: j,
                            size: 1,
                            strokeWidth: 1.8,
                            toward: { x: 100, y: 82 },
                          }),
                          (0, O.jsx)(p, {
                            color: j,
                            from: { x: 17, y: 87 },
                            opacity: 0.8,
                            to: { x: 106, y: 87 },
                            variant: `guideDashed`,
                          }),
                          (0, O.jsx)(_, {
                            anchor: { x: 94, y: 87 },
                            color: j,
                            size: 1,
                            strokeWidth: 1.8,
                            toward: { x: 118, y: 87 },
                          }),
                        ],
                      })
                    : (0, O.jsxs)(O.Fragment, {
                        children: [
                          (0, O.jsx)(`rect`, {
                            fill: `var(--learning-block-color-secondary)`,
                            fillOpacity: 0.25,
                            height: 12,
                            width: 120,
                            y: 84,
                          }),
                          (0, O.jsx)(p, {
                            color: j,
                            from: { x: 0, y: 84 },
                            opacity: 0.8,
                            to: { x: 120, y: 84 },
                            variant: `guideDashed`,
                          }),
                          (0, O.jsx)(_, {
                            anchor: { x: 19, y: 80 },
                            color: j,
                            size: 1,
                            strokeWidth: 1.8,
                            toward: { x: 26, y: 52 },
                          }),
                          (0, O.jsx)(_, {
                            anchor: { x: 101, y: 80 },
                            color: j,
                            size: 1,
                            strokeWidth: 1.8,
                            toward: { x: 94, y: 52 },
                          }),
                        ],
                      }),
                ],
              }),
            })
          : (0, O.jsxs)(`div`, {
              "aria-label": d,
              className: `text-token-text-primary mx-auto w-full max-w-[744px] px-6 pb-3`,
              role: `img`,
              children: [
                (0, O.jsxs)(`div`, {
                  className: `mb-1 grid min-h-12 grid-cols-2 items-end gap-x-3 gap-y-1 text-xs`,
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary self-end`,
                      children: r.formatMessage({
                        id: `learningBlock.irrigationAndSalinization.label.evaporation`,
                        defaultMessage: `Evaporation`,
                      }),
                    }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary self-end text-right font-semibold`,
                      children: r.formatMessage({
                        id: `learningBlock.irrigationAndSalinization.label.irrigation`,
                        defaultMessage: `Irrigation + salts`,
                      }),
                    }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary col-span-2 text-center`,
                      children: r.formatMessage({
                        id: `learningBlock.irrigationAndSalinization.label.transpiration`,
                        defaultMessage: `Transpiration`,
                      }),
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `relative w-full`,
                  children: [
                    (0, O.jsxs)(`svg`, {
                      "aria-hidden": !0,
                      className: `block aspect-[32/13] w-full`,
                      preserveAspectRatio: `xMidYMid meet`,
                      viewBox: `0 0 640 260`,
                      children: [
                        (0, O.jsx)(`rect`, {
                          fill: `var(--learning-block-color-secondary)`,
                          fillOpacity: 0.08,
                          height: 186,
                          width: 640,
                          y: 74,
                        }),
                        (0, O.jsx)(`path`, {
                          d: `M0 75c70-5 118 6 179 0 56-5 99 4 155 0 57-4 101 5 158 0 50-4 92 4 148 0`,
                          fill: `none`,
                          stroke: `var(--text-secondary)`,
                          strokeLinecap: `round`,
                          strokeWidth: 2.2,
                        }),
                        (0, O.jsx)(`path`, {
                          d: `M169 84c29 17 62 12 83 31 16 15 40 15 68 15s52 0 68-15c21-19 54-14 83-31v127H169Z`,
                          fill: `var(--learning-block-accent-surface)`,
                          fillOpacity: i.hasDrainage ? 0.4 : 0.45 + c * 0.45,
                          stroke: `var(--learning-block-accent)`,
                          strokeDasharray: `5 5`,
                          strokeOpacity: 0.72,
                          strokeWidth: 1.6,
                        }),
                        c < 0.18
                          ? (0, O.jsx)(h, {
                              asset: b.healthyCrop,
                              height: 72,
                              width: 76,
                              x: 282,
                              y: 3,
                            })
                          : (0, O.jsxs)(O.Fragment, {
                              children: [
                                (0, O.jsx)(`path`, {
                                  d: `M319 75C319 54 319 30 320 12`,
                                  fill: `none`,
                                  stroke: M,
                                  strokeLinecap: `round`,
                                  strokeWidth: 4.5,
                                }),
                                (0, O.jsx)(`path`, {
                                  d: `M320 51C291 ${31 + c * 18} 277 ${34 + c * 25} 273 ${48 + c * 29}c18-2 32-7 47-17`,
                                  fill: M,
                                  fillOpacity: 0.9 - c * 0.38,
                                }),
                                (0, O.jsx)(`path`, {
                                  d: `M319 38c27 ${-18 + c * 16} 42 ${-12 + c * 23} 52 ${2 + c * 24}-20 1-36-6-52-14`,
                                  fill: M,
                                  fillOpacity: 0.9 - c * 0.38,
                                }),
                                (0, O.jsx)(`path`, {
                                  d: `M320 25c-15 ${-10 + c * 12}-17 ${-21 + c * 15}-12 ${-28 + c * 18} 14 8 19 17 12 28`,
                                  fill: M,
                                  fillOpacity: 0.95 - c * 0.35,
                                }),
                              ],
                            }),
                        (0, O.jsx)(`path`, {
                          d: `M319 77c-2 23-13 36-16 58-3 21-21 35-22 73m38-131c6 25 17 42 18 63 1 21 21 35 27 67m-51-97c-22 4-34 15-45 31m45-11c-25 8-30 27-41 42m84-52c23 7 31 21 42 36m-40-16c23 11 29 24 38 39m-67-78c1 38 3 69 1 106`,
                          fill: `none`,
                          stroke: `var(--text-secondary)`,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                          strokeWidth: 2.2,
                        }),
                        [74, 112].map((e) =>
                          (0, O.jsx)(
                            _,
                            {
                              anchor: { x: e, y: 68 },
                              color: j,
                              size: 1,
                              strokeWidth: 2.3,
                              toward: { x: e - 5, y: 10 },
                            },
                            e,
                          ),
                        ),
                        (0, O.jsx)(_, {
                          anchor: { x: 368, y: 57 },
                          color: j,
                          size: 1,
                          strokeWidth: 2.3,
                          toward: { x: 380, y: 5 },
                        }),
                        (0, O.jsx)(`path`, {
                          d: `M628 22h-61c-18 0-31 12-31 29v8h-31`,
                          fill: `none`,
                          stroke: j,
                          strokeLinecap: `round`,
                          strokeLinejoin: `round`,
                          strokeWidth: 9,
                        }),
                        (0, O.jsx)(_, {
                          anchor: { x: 509, y: 62 },
                          color: j,
                          size: 1,
                          strokeWidth: 3,
                          toward: { x: 478, y: 110 },
                        }),
                        [0, 1, 2].map((e) =>
                          (0, O.jsxs)(
                            `g`,
                            {
                              children: [
                                (0, O.jsx)(`circle`, {
                                  cx: 496 - e * 9,
                                  cy: 76 + e * 10,
                                  fill: j,
                                  r: 3.1,
                                }),
                                (0, O.jsx)(`circle`, {
                                  cx: 491 - e * 9,
                                  cy: 81 + e * 10,
                                  fill: N,
                                  r: 2,
                                  stroke: `var(--text-secondary)`,
                                  strokeWidth: 0.7,
                                }),
                              ],
                            },
                            e,
                          ),
                        ),
                        o.map(([e, t], n) =>
                          (0, O.jsx)(
                            P,
                            { x: e, y: 72 + (t - 120) * 0.86 },
                            `root-${n}`,
                          ),
                        ),
                        s.map(([e, t], n) =>
                          (0, O.jsx)(P, { x: e, y: t }, `drain-${n}`),
                        ),
                        i.hasDrainage
                          ? (0, O.jsxs)(O.Fragment, {
                              children: [
                                [126, 514].map((e) =>
                                  (0, O.jsx)(
                                    _,
                                    {
                                      anchor: { x: e, y: 93 },
                                      color: j,
                                      size: 1,
                                      strokeWidth: 2.6,
                                      toward: { x: e, y: 233 },
                                    },
                                    e,
                                  ),
                                ),
                                (0, O.jsx)(p, {
                                  color: j,
                                  from: { x: 112, y: 246 },
                                  opacity: 0.85,
                                  strokeWidth: 2,
                                  to: { x: 594, y: 246 },
                                  variant: `guideDashed`,
                                }),
                                (0, O.jsx)(_, {
                                  anchor: { x: 567, y: 246 },
                                  color: j,
                                  size: 1,
                                  strokeWidth: 2.8,
                                  toward: { x: 636, y: 246 },
                                }),
                              ],
                            })
                          : (0, O.jsxs)(O.Fragment, {
                              children: [
                                (0, O.jsx)(`rect`, {
                                  fill: `var(--learning-block-color-secondary)`,
                                  fillOpacity: 0.18,
                                  height: 28,
                                  width: 640,
                                  y: 232,
                                }),
                                (0, O.jsx)(p, {
                                  color: j,
                                  from: { x: 0, y: 232 },
                                  opacity: 0.9,
                                  strokeWidth: 2,
                                  to: { x: 640, y: 232 },
                                  variant: `guideDashed`,
                                }),
                                [125, 515].map((e) =>
                                  (0, O.jsx)(
                                    _,
                                    {
                                      anchor: { x: e, y: 226 },
                                      color: j,
                                      size: 1,
                                      strokeWidth: 2.4,
                                      toward: {
                                        x: e + (e < 320 ? 13 : -13),
                                        y: 151,
                                      },
                                    },
                                    e,
                                  ),
                                ),
                              ],
                            }),
                      ],
                    }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-primary absolute text-xs font-semibold`,
                      style: { left: `1%`, maxWidth: `24%`, top: `39%` },
                      children: r.formatMessage({
                        id: `learningBlock.irrigationAndSalinization.label.rootZone`,
                        defaultMessage: `Root zone`,
                      }),
                    }),
                  ],
                }),
                (0, O.jsxs)(`div`, {
                  className: `mt-1 grid min-h-8 grid-cols-2 items-start gap-4 text-xs`,
                  children: [
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary`,
                      children: i.hasDrainage
                        ? r.formatMessage({
                            id: `learningBlock.irrigationAndSalinization.label.leaching`,
                            defaultMessage: `Salts move below roots`,
                          })
                        : r.formatMessage({
                            id: `learningBlock.irrigationAndSalinization.label.capillary`,
                            defaultMessage: `Capillary rise returns salts`,
                          }),
                    }),
                    (0, O.jsx)(`span`, {
                      className: `text-token-text-secondary text-right`,
                      children: i.hasDrainage
                        ? r.formatMessage({
                            id: `learningBlock.irrigationAndSalinization.label.drain`,
                            defaultMessage: `Drain carries salts out`,
                          })
                        : r.formatMessage({
                            id: `learningBlock.irrigationAndSalinization.label.waterTable`,
                            defaultMessage: `Saline water table`,
                          }),
                    }),
                  ],
                }),
              ],
            });
      }),
      (I = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          a = E(e),
          o = [
            {
              value: 0,
              label: r.formatMessage({
                id: `learningBlock.irrigationAndSalinization.control.poorDrainage`,
                defaultMessage: `Poor drainage`,
              }),
            },
            {
              value: 1,
              label: r.formatMessage({
                id: `learningBlock.irrigationAndSalinization.control.leaching`,
                defaultMessage: `Leach + drain`,
              }),
            },
          ];
        return (0, O.jsx)(c, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.irrigationAndSalinization.control.help`,
            defaultMessage: `Choose a drainage condition and advance irrigation cycles to compare salt buildup with leaching.`,
          }),
          children: (0, O.jsx)(d, {
            inputs: [
              {
                min: 0,
                max: 1,
                step: 1,
                value: +!!a.hasDrainage,
                options: o,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.irrigationAndSalinization.control.drainageAria`,
                  defaultMessage: `Drainage condition`,
                }),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, drainage: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 4,
                step: 1,
                value: a.cycle,
                sliderStyle: `stepped`,
                showValueInput: !1,
                ariaLabel: r.formatMessage({
                  id: `learningBlock.irrigationAndSalinization.control.cycleAria`,
                  defaultMessage: `Irrigation cycle`,
                }),
                ariaValueText: r.formatMessage(
                  {
                    id: `learningBlock.irrigationAndSalinization.control.cycleValue`,
                    defaultMessage: `Irrigation cycle {cycle} of 4`,
                  },
                  { cycle: r.formatNumber(a.cycle) },
                ),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, cycle: e }),
                    i.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (L = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = E(e),
          i = t.formatMessage(
            {
              id: `learningBlock.irrigationAndSalinization.caption.cycleTitle`,
              defaultMessage: `Irrigation cycle {cycle}`,
            },
            { cycle: t.formatNumber(r.cycle) },
          ),
          a = r.hasDrainage
            ? r.cycle === 0
              ? t.formatMessage({
                  id: `learningBlock.irrigationAndSalinization.caption.leachingStart`,
                  defaultMessage: `Leaching begins with salts still in the root zone.`,
                })
              : t.formatMessage({
                  id: `learningBlock.irrigationAndSalinization.caption.leachingDetail`,
                  defaultMessage: `Salts leach past the roots and drain out.`,
                })
            : r.cycle === 0
              ? t.formatMessage({
                  id: `learningBlock.irrigationAndSalinization.caption.poorStart`,
                  defaultMessage: `Salt-bearing irrigation enters the moist root zone.`,
                })
              : r.cycle < 3
                ? t.formatMessage({
                    id: `learningBlock.irrigationAndSalinization.caption.poorDetail`,
                    defaultMessage: `Water leaves; salts stay in the moist root zone.`,
                  })
                : t.formatMessage({
                    id: `learningBlock.irrigationAndSalinization.caption.stressedDetail`,
                    defaultMessage: `Salt buildup stresses the crop in moist soil.`,
                  });
        return (0, O.jsxs)(l, {
          reserveLines: 3,
          children: [
            (0, O.jsx)(s, { content: i, variant: `title` }),
            (0, O.jsx)(s, { content: a }),
          ],
        });
      }));
  }))();
}
R();
export {
  L as IrrigationCaption,
  I as IrrigationControls,
  F as IrrigationVisualization,
};
//# sourceMappingURL=visualization-878bbd7da9d2.js.map
