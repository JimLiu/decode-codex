import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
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
import { n as m, t as h } from "./learning-block-image-icon-22e99e57012f.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v;
function y() {
  return (y = e(() => {
    v =
      `` +
      new URL(
        `image-icon-bleached-coral-v1@3x-8b78e9e0cf7c.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var b;
function x() {
  return (x = e(() => {
    b =
      `` +
      new URL(
        `image-icon-healthy-coral-v1@3x-7f9ca773eafd.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var S;
function C() {
  return (C = e(() => {
    (y(),
      x(),
      (S = {
        bleached: { colorMode: `semantic`, source: v },
        healthy: { colorMode: `semantic`, source: b },
      }));
  }))();
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = ({ stageIndex: e }) => {
      let t = Number.isFinite(e) ? Math.round(e) : 0;
      return t <= 0
        ? { stageIndex: 0 }
        : t === 1
          ? { stageIndex: 1 }
          : t === 2
            ? { stageIndex: 2 }
            : { stageIndex: 3 };
    }),
      (T = (e) => {
        let { stageIndex: t } = w(e);
        return {
          stageIndex: t,
          views:
            t === 3
              ? [`healthy`, `bleached`, `recovering`]
              : [`healthy`, `stressed`, `bleached`],
          activeColumn: t === 3 ? 2 : t,
        };
      }),
      (E = (e, t) => {
        switch (e) {
          case `healthy`:
            return { algaeCount: 18, algaeDirection: null };
          case `stressed`:
            return {
              algaeCount: t ? 8 : 10,
              algaeDirection: t ? `outward` : null,
            };
          case `bleached`:
            return { algaeCount: t ? 0 : 2, algaeDirection: null };
          case `recovering`:
            return { algaeCount: 15, algaeDirection: t ? `inward` : null };
        }
      }));
  }))();
}
var O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    ((O = `_visualization_ikf2p_2`),
      (k = `_diagram_ikf2p_6`),
      (A = `_stageLabel_ikf2p_11`),
      (j = `_stressedOutline_ikf2p_16`),
      (M = `_stressedFill_ikf2p_24`),
      (N = {
        visualization: O,
        diagram: k,
        stageLabel: A,
        stressedOutline: j,
        stressedFill: M,
      }));
  }))();
}
var F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      g(),
      C(),
      D(),
      P(),
      (F = a()),
      (I = [
        [52, 29],
        [60, 26],
        [68, 29],
        [45, 38],
        [76, 38],
        [42, 48],
        [79, 48],
        [40, 59],
        [81, 59],
        [41, 70],
        [80, 70],
        [45, 80],
        [76, 80],
        [51, 84],
        [70, 84],
        [48, 48],
        [73, 60],
        [47, 68],
      ]),
      (L = [
        {
          alga: { x: 15, y: 31 },
          inner: { x: 36, y: 40 },
          outer: { x: 12, y: 40 },
        },
        {
          alga: { x: 105, y: 36 },
          inner: { x: 84, y: 45 },
          outer: { x: 108, y: 45 },
        },
        {
          alga: { x: 15, y: 73 },
          inner: { x: 37, y: 72 },
          outer: { x: 13, y: 80 },
        },
        {
          alga: { x: 105, y: 77 },
          inner: { x: 83, y: 76 },
          outer: { x: 107, y: 84 },
        },
      ]),
      (R = `M60 176 L60 152 M60 160 L42 150 L31 137 M42 150 L35 157 L24 155 M60 152 L77 142 L87 128 M77 142 L90 145 L99 137 M60 148 L53 132 L44 122 M53 132 L57 116 M60 147 L68 129 L79 118 M68 129 L65 114 M31 137 L21 129 M31 137 L33 124 M87 128 L97 119 M87 128 L84 116 M44 122 L36 112 M44 122 L46 108 M79 118 L88 109 M79 118 L75 106 M24 155 L15 146 M99 137 L107 127 M60 152 L59 139`),
      (z = (e) =>
        e === `healthy` || e === `recovering`
          ? `var(--learning-block-color-companion)`
          : e === `stressed`
            ? `color-mix(in srgb, var(--learning-block-color-companion) 40%, var(--learning-block-visualization-surface, var(--bg-primary)))`
            : `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (B = (e) =>
        e === `bleached`
          ? `var(--text-tertiary)`
          : e === `stressed`
            ? `color-mix(in srgb, var(--learning-block-color-companion) 66%, var(--learning-block-visualization-surface, var(--bg-primary)))`
            : `var(--learning-block-color-companion)`),
      (V = ({ view: e, active: t, thumbnail: n = !1 }) => {
        let { algaeCount: r, algaeDirection: i } = E(e, t);
        return (0, F.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: n
            ? `h-[76px] w-[54px]`
            : `${N.diagram} h-[176px] w-full max-w-[154px]`,
          viewBox: `0 0 120 185`,
          fill: `none`,
          children: [
            (0, F.jsx)(`circle`, {
              cx: `60`,
              cy: `53`,
              r: `43`,
              fill: `var(--bg-primary)`,
              stroke: t
                ? `var(--learning-block-accent)`
                : `var(--border-light)`,
              strokeWidth: t ? 2.5 : 1.5,
            }),
            (0, F.jsx)(`path`, {
              d: `M37 76 C37 57 42 26 60 22 C78 26 83 57 83 76 L76 86 L44 86 Z`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-color-secondary)`,
              strokeWidth: `1.5`,
            }),
            (0, F.jsx)(`path`, {
              d: `M47 82 L47 55 C47 38 52 31 60 30 C68 31 73 38 73 55 L73 82 Z`,
              fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
              stroke: `var(--text-tertiary)`,
              strokeWidth: `1.4`,
            }),
            I.slice(0, r).map(([t, n], r) =>
              (0, F.jsxs)(
                `g`,
                {
                  children: [
                    (0, F.jsx)(`ellipse`, {
                      cx: t,
                      cy: n,
                      rx: `4`,
                      ry: `3.3`,
                      fill: `var(--learning-block-color-primary)`,
                      transform: `rotate(${r % 2 == 0 ? -18 : 18} ${t} ${n})`,
                    }),
                    (0, F.jsx)(`circle`, {
                      cx: t - 0.75,
                      cy: n - 0.45,
                      r: `0.8`,
                      fill: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                    }),
                  ],
                },
                `${e}-${t}-${n}`,
              ),
            ),
            i
              ? L.map(({ alga: t, inner: n, outer: r }) =>
                  (0, F.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, F.jsx)(`circle`, {
                          cx: t.x,
                          cy: t.y,
                          r: `2.8`,
                          fill: `var(--learning-block-color-primary)`,
                        }),
                        (0, F.jsx)(_, {
                          anchor: i === `outward` ? n : r,
                          toward: i === `outward` ? r : n,
                          minLength: 12,
                          maxLength: 16,
                          size: 1,
                          strokeWidth: 1.5,
                          color: `var(--learning-block-accent)`,
                        }),
                      ],
                    },
                    `${e}-${t.x}-${t.y}`,
                  ),
                )
              : null,
            (0, F.jsx)(`path`, {
              d: `M52 97 L60 112 L68 97`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--border-light)`,
              strokeLinejoin: `round`,
              strokeWidth: `1.4`,
            }),
            n
              ? (0, F.jsxs)(F.Fragment, {
                  children: [
                    (0, F.jsx)(`path`, {
                      d: R,
                      className: e === `stressed` ? N.stressedOutline : void 0,
                      stroke: B(e),
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: `9.5`,
                    }),
                    (0, F.jsx)(`path`, {
                      d: R,
                      className: e === `stressed` ? N.stressedFill : void 0,
                      stroke: z(e),
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                      strokeWidth: `6.5`,
                    }),
                  ],
                })
              : (0, F.jsx)(`g`, {
                  opacity: e === `stressed` ? 0.68 : 1,
                  children: (0, F.jsx)(h, {
                    asset: e === `bleached` ? S.bleached : S.healthy,
                    height: 84,
                    width: 94,
                    x: 13,
                    y: 95,
                  }),
                }),
            (0, F.jsx)(`path`, {
              d: `M23 178 C36 174 46 176 60 178 C74 180 87 179 98 176`,
              stroke: `var(--border-light)`,
              strokeLinecap: `round`,
              strokeWidth: `2`,
            }),
          ],
        });
      }),
      (H = (e) => {
        switch (e) {
          case `healthy`:
            return (0, F.jsx)(n, {
              id: `learningBlock.coralBleaching.healthy`,
              defaultMessage: `Healthy`,
            });
          case `stressed`:
            return (0, F.jsx)(n, {
              id: `learningBlock.coralBleaching.heatStressed`,
              defaultMessage: `Heat-stressed`,
            });
          case `bleached`:
            return (0, F.jsx)(n, {
              id: `learningBlock.coralBleaching.bleached`,
              defaultMessage: `Bleached`,
            });
          case `recovering`:
            return (0, F.jsx)(n, {
              id: `learningBlock.coralBleaching.stressRelieved`,
              defaultMessage: `Stress relieved`,
            });
        }
      }),
      (U = ({ values: e, presentationMode: r }) => {
        let a = i(),
          { stageIndex: o, views: s, activeColumn: c } = T(e),
          l = r === `thumbnail`,
          u = a.formatMessage(
            [
              t({
                id: `learningBlock.coralBleaching.ariaHealthy`,
                defaultMessage: `healthy coral with many algae and plentiful food`,
              }),
              t({
                id: `learningBlock.coralBleaching.ariaStressed`,
                defaultMessage: `heat-stressed coral losing algae, color, and food`,
              }),
              t({
                id: `learningBlock.coralBleaching.ariaBleached`,
                defaultMessage: `bleached coral with no visible algae, alive but vulnerable`,
              }),
              t({
                id: `learningBlock.coralBleaching.ariaRecovered`,
                defaultMessage: `stress relieved, with algae, color, and food returning`,
              }),
            ][o],
          ),
          d = a.formatMessage(
            t(
              o === 3
                ? {
                    id: `learningBlock.coralBleaching.comparisonRecoveryAria`,
                    defaultMessage: `Healthy coral has many algae and plentiful food. Bleached coral has few algae and is alive but vulnerable. When stress is relieved, algae, color, and food return.`,
                  }
                : {
                    id: `learningBlock.coralBleaching.comparisonBleachingAria`,
                    defaultMessage: `Healthy coral has many algae and plentiful food. Heat-stressed coral loses algae, pales, and loses food. Bleached coral has few algae and is alive but vulnerable.`,
                  },
            ),
          ),
          f = l
            ? a.formatMessage(
                {
                  id: `learningBlock.coralBleaching.thumbnailAria`,
                  defaultMessage: `Coral bleaching thumbnail. {state}. The coral animal and white skeleton remain while symbiotic algae and coral color change.`,
                },
                { state: u },
              )
            : a.formatMessage(
                {
                  id: `learningBlock.coralBleaching.visualizationAria`,
                  defaultMessage: `Coral bleaching diagram. {comparison} Current state: {state}. The coral animal and white skeleton stay in place while symbiotic algae and coral color change.`,
                },
                { comparison: d, state: u },
              );
        return l
          ? (0, F.jsx)(`div`, {
              "aria-label": f,
              className: `text-token-text-primary flex size-full items-center justify-center`,
              role: `img`,
              children: (0, F.jsx)(V, {
                active: !0,
                thumbnail: !0,
                view: s[c],
              }),
            })
          : (0, F.jsxs)(`div`, {
              "aria-label": f,
              className: `${N.visualization} text-token-text-primary mx-auto flex w-full max-w-[740px] flex-col items-center px-6 pb-6`,
              role: `img`,
              children: [
                (0, F.jsxs)(`div`, {
                  className: `text-token-text-secondary mb-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
                  children: [
                    (0, F.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, F.jsx)(`span`, {
                          className: `inline-block size-2.5 rounded-full`,
                          style: {
                            backgroundColor: `var(--learning-block-color-primary)`,
                          },
                        }),
                        (0, F.jsx)(n, {
                          id: `learningBlock.coralBleaching.legendAlgae`,
                          defaultMessage: `symbiotic algae`,
                        }),
                      ],
                    }),
                    (0, F.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, F.jsx)(`span`, {
                          className: `inline-block h-2.5 w-3 rounded-sm border`,
                          style: {
                            backgroundColor: `var(--learning-block-accent-surface)`,
                            borderColor: `var(--learning-block-color-secondary)`,
                          },
                        }),
                        (0, F.jsx)(n, {
                          id: `learningBlock.coralBleaching.legendAnimal`,
                          defaultMessage: `coral animal tissue`,
                        }),
                      ],
                    }),
                    (0, F.jsxs)(`span`, {
                      className: `inline-flex items-center gap-1.5`,
                      children: [
                        (0, F.jsx)(`span`, {
                          className: `inline-block h-2.5 w-3 rounded-sm border`,
                          style: {
                            backgroundColor: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                            borderColor: `var(--text-tertiary)`,
                          },
                        }),
                        (0, F.jsx)(n, {
                          id: `learningBlock.coralBleaching.legendSkeleton`,
                          defaultMessage: `white skeleton`,
                        }),
                      ],
                    }),
                  ],
                }),
                (0, F.jsx)(`div`, {
                  className: `grid w-full grid-cols-3 items-start gap-2 sm:gap-5`,
                  children: s.map((e, t) =>
                    (0, F.jsxs)(
                      `div`,
                      {
                        className: `flex min-w-0 flex-col items-center`,
                        children: [
                          (0, F.jsx)(`div`, {
                            className: `${N.stageLabel} mb-1 flex min-h-10 items-start justify-center text-center text-xs font-semibold`,
                            style: {
                              color:
                                c === t
                                  ? `var(--learning-block-accent)`
                                  : `var(--text-secondary)`,
                            },
                            children: H(e),
                          }),
                          (0, F.jsx)(V, { view: e, active: c === t }),
                        ],
                      },
                      e,
                    ),
                  ),
                }),
              ],
            });
      }),
      (W = ({ values: e }) => {
        let { stageIndex: t } = w(e),
          r = [
            {
              title: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionHealthyTitle`,
                defaultMessage: `Healthy partnership`,
              }),
              body: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionHealthyBody`,
                defaultMessage: `Algae in coral tissue supply color and much of its food.`,
              }),
            },
            {
              title: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionStressedTitle`,
                defaultMessage: `Heat stress`,
              }),
              body: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionStressedBody`,
                defaultMessage: `Heat drives algae out; the coral pales and loses food.`,
              }),
            },
            {
              title: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionBleachedTitle`,
                defaultMessage: `Bleached, not dead`,
              }),
              body: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionBleachedBody`,
                defaultMessage: `White but alive, the coral may die if stress persists.`,
              }),
            },
            {
              title: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionRecoveredTitle`,
                defaultMessage: `Recovery is possible`,
              }),
              body: (0, F.jsx)(n, {
                id: `learningBlock.coralBleaching.captionRecoveredBody`,
                defaultMessage: `With stress relieved, algae, color, and food can return.`,
              }),
            },
          ][t];
        return (0, F.jsxs)(d, {
          reserveLines: 3,
          children: [
            (0, F.jsx)(l, { content: r.title, variant: `title` }),
            (0, F.jsx)(l, { content: r.body }),
          ],
        });
      }),
      (G = ({ values: e, setValues: t }) => {
        let r = i(),
          { stageIndex: a } = w(e),
          s = [
            r.formatMessage({
              id: `learningBlock.coralBleaching.controlHealthy`,
              defaultMessage: `Healthy`,
            }),
            r.formatMessage({
              id: `learningBlock.coralBleaching.controlStressed`,
              defaultMessage: `Heat-stressed`,
            }),
            r.formatMessage({
              id: `learningBlock.coralBleaching.controlBleached`,
              defaultMessage: `Bleached`,
            }),
            r.formatMessage({
              id: `learningBlock.coralBleaching.controlRecovered`,
              defaultMessage: `Stress relieved`,
            }),
          ];
        return (0, F.jsx)(u, {
          screenReaderContent: (0, F.jsx)(n, {
            id: `learningBlock.coralBleaching.controlsDescription`,
            defaultMessage: `Move the stage slider to compare a healthy coral, heat stress, bleaching, and recovery when stress is relieved.`,
          }),
          children: (0, F.jsx)(p, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.coralBleaching.stageLabel`,
                  defaultMessage: `Coral bleaching stage`,
                }),
                ariaValueText: s[a],
                min: 1,
                max: 4,
                step: 1,
                sliderStyle: `stepped`,
                value: a + 1,
                onChange: (e) =>
                  t(
                    w({ stageIndex: e - 1 }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }));
  }))();
}
K();
export {
  W as CoralBleachingCaption,
  G as CoralBleachingControls,
  U as CoralBleachingVisualization,
};
//# sourceMappingURL=visualization-2c1fbba1e8cf.js.map
