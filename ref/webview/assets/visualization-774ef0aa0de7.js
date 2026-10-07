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
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { n as h, t as g } from "./learning-block-image-icon-22e99e57012f.js";
import { n as _, t as v } from "./svg-arrow-110061980a04.js";
var y;
function b() {
  return (b = e(() => {
    y =
      `` +
      new URL(
        `image-icon-alveolus-v1@3x-f75ff3e69b57.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var x;
function S() {
  return (S = e(() => {
    (b(), (x = { alveolus: { colorMode: `semantic`, source: y } }));
  }))();
}
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((C = [`oxygen`, `carbon-dioxide`, `both`]),
      (w = [40, 80, 104]),
      (T = [45, 42, 40]),
      (E = { min: 0, max: 2, step: 1 }),
      (D = (e) => {
        let t =
          typeof e.stage == `number` && Number.isFinite(e.stage)
            ? e.stage
            : E.min;
        return {
          gas: C.includes(e.gas ?? `both`) ? (e.gas ?? `both`) : `both`,
          stage: Math.min(E.max, Math.max(E.min, Math.round(t))),
        };
      }),
      (O = (e) => {
        let { gas: t, stage: n } = D(e),
          r = w[n],
          i = T[n];
        return {
          gas: t,
          stage: n,
          bloodOxygen: r,
          bloodCarbonDioxide: i,
          oxygenGradient: 104 - r,
          carbonDioxideGradient: i - 40,
        };
      }));
  }))();
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = `_wideDiagram_1s9lb_1`),
      (j = `_narrowDiagram_1s9lb_6`),
      (M = { wideDiagram: A, narrowDiagram: j }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      _(),
      S(),
      k(),
      N(),
      (P = i()),
      (F = `var(--learning-block-color-primary)`),
      (I = `var(--learning-block-color-secondary)`),
      (L = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (R = [
        `color-mix(in srgb, var(--red-400) 42%, ${L})`,
        `color-mix(in srgb, var(--red-400) 70%, ${L})`,
        `var(--red-400)`,
      ]),
      (z = [`oxygen`, `carbon-dioxide`, `both`]),
      (B = [76, 180, 284]),
      (V = [136, 360, 584]),
      (H = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.alveolarGasExchange.stage.arriving`,
              defaultMessage: `Arriving blood`,
            })
          : t === 1
            ? e.formatMessage({
                id: `learningBlock.alveolarGasExchange.stage.exchanging`,
                defaultMessage: `Exchanging blood`,
              })
            : e.formatMessage({
                id: `learningBlock.alveolarGasExchange.stage.leaving`,
                defaultMessage: `Leaving blood`,
              })),
      (U = (e, t) =>
        t === `oxygen`
          ? e.formatMessage({
              id: `learningBlock.alveolarGasExchange.gas.oxygen`,
              defaultMessage: `Oxygen`,
            })
          : t === `carbon-dioxide`
            ? e.formatMessage({
                id: `learningBlock.alveolarGasExchange.gas.carbonDioxide`,
                defaultMessage: `Carbon dioxide`,
              })
            : e.formatMessage({
                id: `learningBlock.alveolarGasExchange.gas.both`,
                defaultMessage: `Both gases`,
              })),
      (W = ({ gas: e, value: t }) => {
        let n = r();
        return (0, P.jsxs)(`span`, {
          className: `text-xs font-semibold whitespace-nowrap`,
          style: { color: e === `O₂` ? F : I },
          children: [e, ` `, n.formatNumber(t)],
        });
      }),
      (G = ({
        showOxygen: e,
        showCarbonDioxide: t,
        oxygen: n,
        carbonDioxide: r,
      }) =>
        (0, P.jsxs)(`div`, {
          className: `flex flex-wrap items-center gap-x-3 gap-y-0.5`,
          children: [
            e ? (0, P.jsx)(W, { gas: `O₂`, value: n }) : null,
            t ? (0, P.jsx)(W, { gas: `CO₂`, value: r }) : null,
            (0, P.jsx)(`span`, {
              className: `text-token-text-secondary text-xs whitespace-nowrap`,
              children: `mm Hg`,
            }),
          ],
        })),
      (K = ({ state: e, showOxygen: t, showCarbonDioxide: n, wide: r }) => {
        let i = r ? V : B,
          a = i[e.stage],
          o = e.stage === 0 ? 72 : 56,
          s = e.stage === 0 ? 29 : 47,
          c = e.stage === 0 ? 29 : 47;
        return (0, P.jsxs)(`svg`, {
          viewBox: r ? `0 0 720 150` : `0 0 360 150`,
          className: `absolute inset-0 h-full w-full ${r ? M.wideDiagram : M.narrowDiagram}`,
          preserveAspectRatio: `none`,
          "aria-hidden": `true`,
          children: [
            (0, P.jsx)(g, {
              asset: x.alveolus,
              x: r ? 296 : 120,
              y: 2,
              width: r ? 128 : 120,
              height: 64,
            }),
            (0, P.jsx)(`path`, {
              d: r
                ? `M8 60 C18 19 68 9 114 17 C139 4 169 4 190 16 C216 5 247 4 270 16 C294 5 326 5 360 16 C394 5 426 5 450 16 C473 4 504 5 530 16 C551 4 581 4 606 17 C652 9 702 19 712 60 L712 72 L8 72 Z`
                : `M8 60 C12 20 45 8 75 17 C91 3 112 4 126 16 C143 4 164 4 180 16 C196 4 217 4 234 16 C249 4 271 3 286 17 C316 9 349 21 352 60 L352 72 L8 72 Z`,
              fill: `color-mix(in srgb, var(--learning-block-color-companion) 10%, transparent)`,
              stroke: `var(--learning-block-color-companion)`,
              strokeWidth: `1.5`,
            }),
            (0, P.jsx)(`rect`, {
              x: `7`,
              y: `69`,
              width: r ? 706 : 346,
              height: `8`,
              rx: `4`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-accent)`,
              strokeWidth: `1.25`,
            }),
            (0, P.jsx)(`path`, {
              d: r
                ? `M12 88 C52 78 668 78 708 88 L708 132 C660 142 60 142 12 132 Z`
                : `M12 88 C37 78 323 78 348 88 L348 132 C320 142 40 142 12 132 Z`,
              fill: `color-mix(in srgb, var(--red-400) 8%, ${L})`,
              stroke: `var(--red-400)`,
              strokeWidth: `1.5`,
            }),
            i.map((t, n) => {
              let r = n === e.stage;
              return (0, P.jsxs)(
                `g`,
                {
                  opacity: r ? 1 : 0.78,
                  children: [
                    (0, P.jsx)(`ellipse`, {
                      cx: t,
                      cy: 112,
                      rx: 26,
                      ry: 13,
                      fill: R[n],
                      stroke: r ? `var(--learning-block-accent)` : L,
                      strokeWidth: r ? 2.5 : 1.75,
                    }),
                    (0, P.jsx)(`ellipse`, {
                      cx: t,
                      cy: 112,
                      rx: 14,
                      ry: 5,
                      fill: `none`,
                      stroke: L,
                      strokeWidth: `1.75`,
                      opacity: `0.76`,
                    }),
                  ],
                },
                t,
              );
            }),
            t && e.oxygenGradient > 0
              ? (0, P.jsx)(v, {
                  anchor: { x: a - 17, y: s },
                  toward: { x: a - 17, y: 105 },
                  size: 1,
                  minLength: o,
                  maxLength: o,
                  strokeWidth: 3.5,
                  color: F,
                })
              : null,
            n && e.carbonDioxideGradient > 0
              ? (0, P.jsx)(v, {
                  anchor: { x: a + 17, y: 105 },
                  toward: { x: a + 17, y: c },
                  size: 1,
                  minLength: o,
                  maxLength: o,
                  strokeWidth: 3.5,
                  color: I,
                })
              : null,
          ],
        });
      }),
      (q = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = O(e),
          o = n === `thumbnail`,
          s = a.gas !== `carbon-dioxide`,
          c = a.gas !== `oxygen`,
          l = H(i, a.stage),
          u = U(i, a.gas),
          d =
            a.stage === 2
              ? i.formatMessage(
                  {
                    id: `learningBlock.alveolarGasExchange.visualization.aria.leaving`,
                    defaultMessage: `Alveolar air is separated from a pulmonary capillary by a thin respiratory membrane. Blood flows from oxygen-poor arriving blood to oxygen-rich leaving blood. {stage}: blood has reached the alveolar gas tensions, oxygen {bloodOxygen} and carbon dioxide {bloodCarbonDioxideCount, plural, one {{bloodCarbonDioxide} millimeter of mercury} other {{bloodCarbonDioxide} millimeters of mercury}}. Both gradients are zero, so net diffusion has stopped. {focus} is emphasized.`,
                  },
                  {
                    stage: l,
                    bloodOxygen: i.formatNumber(a.bloodOxygen),
                    bloodCarbonDioxide: i.formatNumber(a.bloodCarbonDioxide),
                    bloodCarbonDioxideCount: a.bloodCarbonDioxide,
                    focus: u,
                  },
                )
              : i.formatMessage(
                  {
                    id: `learningBlock.alveolarGasExchange.visualization.aria.active`,
                    defaultMessage: `Alveolar air is separated from a pulmonary capillary by a thin respiratory membrane. Blood flows from oxygen-poor arriving blood to oxygen-rich leaving blood. {stage}: alveolar oxygen is {alveolarOxygen} and blood oxygen is {bloodOxygenCount, plural, one {{bloodOxygen} millimeter of mercury} other {{bloodOxygen} millimeters of mercury}}, so oxygen diffuses into blood down a gradient of {oxygenGradientCount, plural, one {{oxygenGradient} millimeter of mercury} other {{oxygenGradient} millimeters of mercury}}. Blood carbon dioxide is {bloodCarbonDioxide} and alveolar carbon dioxide is {alveolarCarbonDioxide}, so carbon dioxide diffuses into the alveolus down a gradient of {carbonDioxideGradientCount, plural, one {{carbonDioxideGradient} millimeter of mercury} other {{carbonDioxideGradient} millimeters of mercury}}. {focus} is emphasized.`,
                  },
                  {
                    stage: l,
                    alveolarOxygen: i.formatNumber(104),
                    bloodOxygen: i.formatNumber(a.bloodOxygen),
                    bloodOxygenCount: a.bloodOxygen,
                    oxygenGradient: i.formatNumber(a.oxygenGradient),
                    oxygenGradientCount: a.oxygenGradient,
                    bloodCarbonDioxide: i.formatNumber(a.bloodCarbonDioxide),
                    alveolarCarbonDioxide: i.formatNumber(40),
                    carbonDioxideGradient: i.formatNumber(
                      a.carbonDioxideGradient,
                    ),
                    carbonDioxideGradientCount: a.carbonDioxideGradient,
                    focus: u,
                  },
                );
        return o
          ? (0, P.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center`,
              role: `img`,
              "aria-label": d,
              children: (0, P.jsxs)(`svg`, {
                viewBox: `0 0 96 72`,
                className: `h-full w-full`,
                preserveAspectRatio: `xMidYMid meet`,
                "aria-hidden": `true`,
                children: [
                  (0, P.jsx)(`path`, {
                    d: `M8 28 C10 12 23 6 36 11 C43 6 52 6 59 11 C73 7 86 13 88 28 L88 33 L8 33 Z`,
                    fill: `color-mix(in srgb, var(--learning-block-color-companion) 16%, ${L})`,
                    stroke: `var(--learning-block-color-companion)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, P.jsx)(`rect`, {
                    x: `7`,
                    y: `32`,
                    width: `82`,
                    height: `5`,
                    rx: `2.5`,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--learning-block-accent)`,
                    strokeWidth: `1`,
                  }),
                  (0, P.jsx)(`path`, {
                    d: `M9 40 C19 35 77 35 87 40 L87 63 C77 67 19 67 9 63 Z`,
                    fill: `color-mix(in srgb, var(--red-400) 9%, ${L})`,
                    stroke: `var(--red-400)`,
                    strokeWidth: `1.5`,
                  }),
                  (0, P.jsx)(`ellipse`, {
                    cx: `49`,
                    cy: `54`,
                    rx: `16`,
                    ry: `7`,
                    fill: R[a.stage],
                    stroke: L,
                    strokeWidth: `1.5`,
                  }),
                  s && a.oxygenGradient > 0
                    ? (0, P.jsx)(v, {
                        anchor: { x: 34, y: 17 },
                        toward: { x: 34, y: 50 },
                        size: 1,
                        minLength: 30,
                        maxLength: 30,
                        strokeWidth: 3,
                        color: F,
                      })
                    : null,
                  c && a.carbonDioxideGradient > 0
                    ? (0, P.jsx)(v, {
                        anchor: { x: 65, y: 50 },
                        toward: { x: 65, y: 17 },
                        size: 1,
                        minLength: 30,
                        maxLength: 30,
                        strokeWidth: 3,
                        color: I,
                      })
                    : null,
                ],
              }),
            })
          : (0, P.jsx)(`div`, {
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full min-w-0 items-center justify-center px-6 pb-6`,
              role: `img`,
              "aria-label": d,
              style: { height: 276 },
              children: (0, P.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full max-w-[720px] flex-col gap-1.5`,
                children: [
                  (0, P.jsxs)(`div`, {
                    className: `flex flex-col items-start gap-y-0.5`,
                    children: [
                      (0, P.jsx)(`span`, {
                        className: `text-xs font-semibold`,
                        children: (0, P.jsx)(t, {
                          id: `learningBlock.alveolarGasExchange.label.alveolarAir`,
                          defaultMessage: `Alveolar air`,
                        }),
                      }),
                      (0, P.jsx)(G, {
                        showOxygen: s,
                        showCarbonDioxide: c,
                        oxygen: 104,
                        carbonDioxide: 40,
                      }),
                    ],
                  }),
                  (0, P.jsxs)(`div`, {
                    className: `relative min-h-0 w-full flex-1`,
                    children: [
                      (0, P.jsx)(K, {
                        state: a,
                        showOxygen: s,
                        showCarbonDioxide: c,
                        wide: !1,
                      }),
                      (0, P.jsx)(K, {
                        state: a,
                        showOxygen: s,
                        showCarbonDioxide: c,
                        wide: !0,
                      }),
                    ],
                  }),
                  (0, P.jsxs)(`div`, {
                    className: `flex flex-col gap-y-0.5`,
                    children: [
                      (0, P.jsxs)(`div`, {
                        className: `text-token-text-secondary flex min-w-0 items-center gap-1.5 text-xs`,
                        children: [
                          (0, P.jsx)(`span`, {
                            className: `h-1.5 w-6 shrink-0 rounded-full`,
                            style: {
                              backgroundColor: `var(--learning-block-accent)`,
                            },
                          }),
                          (0, P.jsx)(`span`, {
                            className: `min-w-0`,
                            children: (0, P.jsx)(t, {
                              id: `learningBlock.alveolarGasExchange.label.membrane`,
                              defaultMessage: `Thin respiratory membrane`,
                            }),
                          }),
                        ],
                      }),
                      (0, P.jsxs)(`div`, {
                        className: `flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs font-semibold`,
                        children: [
                          s
                            ? (0, P.jsxs)(`span`, {
                                style: { color: F },
                                children: [
                                  `O₂ `,
                                  a.oxygenGradient > 0 ? `↓ ` : ``,
                                  `Δ`,
                                  i.formatNumber(a.oxygenGradient),
                                ],
                              })
                            : null,
                          c
                            ? (0, P.jsxs)(`span`, {
                                style: { color: I },
                                children: [
                                  `CO₂ `,
                                  a.carbonDioxideGradient > 0 ? `↑ ` : ``,
                                  `Δ`,
                                  i.formatNumber(a.carbonDioxideGradient),
                                ],
                              })
                            : null,
                          (0, P.jsx)(`span`, {
                            className: `text-token-text-secondary font-normal whitespace-nowrap`,
                            children: `mm Hg`,
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, P.jsxs)(`div`, {
                    className: `flex flex-col items-start gap-y-0.5`,
                    children: [
                      (0, P.jsx)(`span`, {
                        className: `text-xs font-semibold`,
                        children: (0, P.jsx)(t, {
                          id: `learningBlock.alveolarGasExchange.label.capillary`,
                          defaultMessage: `Pulmonary capillary`,
                        }),
                      }),
                      (0, P.jsx)(G, {
                        showOxygen: s,
                        showCarbonDioxide: c,
                        oxygen: a.bloodOxygen,
                        carbonDioxide: a.bloodCarbonDioxide,
                      }),
                    ],
                  }),
                  (0, P.jsxs)(`div`, {
                    className: `text-token-text-secondary flex items-center gap-2 text-xs`,
                    children: [
                      (0, P.jsx)(`span`, {
                        className: `shrink-0`,
                        children: (0, P.jsx)(t, {
                          id: `learningBlock.alveolarGasExchange.label.arriving`,
                          defaultMessage: `O₂-poor in`,
                        }),
                      }),
                      (0, P.jsx)(`span`, {
                        className: `h-px min-w-6 flex-1`,
                        style: { backgroundColor: `var(--text-tertiary)` },
                      }),
                      (0, P.jsx)(`span`, {
                        className: `shrink-0`,
                        children: `→`,
                      }),
                      (0, P.jsx)(`span`, {
                        className: `shrink-0`,
                        children: (0, P.jsx)(t, {
                          id: `learningBlock.alveolarGasExchange.label.leaving`,
                          defaultMessage: `O₂-rich out`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (J = ({ values: e, setValues: n }) => {
        let i = r(),
          o = O(e),
          s = z.indexOf(o.gas),
          c = f([
            { value: 0, label: `O₂`, ariaLabel: U(i, `oxygen`) },
            { value: 1, label: `CO₂`, ariaLabel: U(i, `carbon-dioxide`) },
            {
              value: 2,
              label: i.formatMessage({
                id: `learningBlock.alveolarGasExchange.gas.bothOption`,
                defaultMessage: `Both`,
              }),
              ariaLabel: U(i, `both`),
            },
          ]);
        return (0, P.jsx)(l, {
          screenReaderContent: (0, P.jsx)(t, {
            id: `learningBlock.alveolarGasExchange.controls.description`,
            defaultMessage: `Select oxygen, carbon dioxide, or both gases, then step through arriving, exchanging, and leaving capillary blood to compare the changing diffusion gradients.`,
          }),
          children: (0, P.jsx)(m, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.alveolarGasExchange.controls.gas`,
                  defaultMessage: `Gas to emphasize`,
                }),
                min: 0,
                max: 2,
                step: 1,
                value: s,
                options: c,
                onChange: (e) =>
                  n(
                    D({ ...o, gas: z[Math.round(e)] ?? `both` }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.alveolarGasExchange.controls.stage`,
                  defaultMessage: `Capillary blood transit`,
                }),
                ariaValueText: H(i, o.stage),
                min: E.min,
                max: E.max,
                step: E.step,
                value: o.stage,
                sliderStyle: `stepped`,
                onChange: (e) =>
                  n(
                    D({ ...o, stage: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (Y = ({ values: e }) => {
        let n = r(),
          i = O(e),
          a = H(n, i.stage);
        return (0, P.jsxs)(u, {
          children: [
            (0, P.jsx)(c, { variant: `title`, children: a }),
            (0, P.jsx)(c, {
              children:
                i.stage === 2
                  ? (0, P.jsx)(t, {
                      id: `learningBlock.alveolarGasExchange.caption.leaving`,
                      defaultMessage: `Both gradients are zero; net diffusion stops.`,
                    })
                  : i.gas === `oxygen`
                    ? (0, P.jsx)(t, {
                        id: `learningBlock.alveolarGasExchange.caption.oxygen`,
                        defaultMessage: `O₂ enters blood down a {gradient} mm Hg gradient.`,
                        values: { gradient: n.formatNumber(i.oxygenGradient) },
                      })
                    : i.gas === `carbon-dioxide`
                      ? (0, P.jsx)(t, {
                          id: `learningBlock.alveolarGasExchange.caption.carbonDioxide`,
                          defaultMessage: `CO₂ enters the alveolus down a {gradient} mm Hg gradient; its high solubility keeps exchange effective.`,
                          values: {
                            gradient: n.formatNumber(i.carbonDioxideGradient),
                          },
                        })
                      : (0, P.jsx)(t, {
                          id: `learningBlock.alveolarGasExchange.caption.both`,
                          defaultMessage: `O₂ enters blood (Δ {oxygenGradient} mm Hg); CO₂ enters the alveolus (Δ {carbonDioxideGradient} mm Hg).`,
                          values: {
                            oxygenGradient: n.formatNumber(i.oxygenGradient),
                            carbonDioxideGradient: n.formatNumber(
                              i.carbonDioxideGradient,
                            ),
                          },
                        }),
            }),
          ],
        });
      }));
  }))();
}
X();
export {
  Y as AlveolarGasExchangeCaption,
  J as AlveolarGasExchangeControls,
  q as AlveolarGasExchangeVisualization,
};
//# sourceMappingURL=visualization-774ef0aa0de7.js.map
