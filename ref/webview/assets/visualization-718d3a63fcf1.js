import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { n as m, t as h } from "./learning-block-path-6cee608f096f.js";
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = [`whole-cycle`, `warm-surface`, `cooling-sinking`, `deep-return`]),
      (_ = [`cold-salty`, `cold-freshened`, `warmer-salty`]),
      (v = (e) => {
        let t = g.includes(e.focus) ? e.focus : `whole-cycle`,
          n = _.includes(e.condition) ? e.condition : `cold-salty`,
          r = n === `cold-salty`;
        return {
          focus: t,
          condition: n,
          density: r ? `high` : `reduced`,
          strength: r ? `strong` : `weaker`,
          flowScale: r ? 1 : 0.66,
          sinkingArrows: r ? 3 : 1,
        };
      }));
  }))();
}
var b, x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    (s(),
      r(),
      c(),
      f(),
      m(),
      y(),
      (b = a()),
      (x = `var(--learning-block-color-companion)`),
      (S = `var(--learning-block-color-primary)`),
      (C = `var(--learning-block-accent)`),
      (w = `var(--bg-tertiary)`),
      (T = `var(--border-light)`),
      (E = t({
        wholeCycle: {
          id: `learningBlock.thermohaline.focus.whole`,
          defaultMessage: `Whole cycle`,
        },
        warmSurface: {
          id: `learningBlock.thermohaline.focus.warm`,
          defaultMessage: `Warm surface`,
        },
        coolingSinking: {
          id: `learningBlock.thermohaline.focus.sinking`,
          defaultMessage: `Cooling & sinking`,
        },
        deepReturn: {
          id: `learningBlock.thermohaline.focus.deep`,
          defaultMessage: `Deep & upwelling`,
        },
        coldSalty: {
          id: `learningBlock.thermohaline.condition.coldSalty`,
          defaultMessage: `Cold and salty`,
        },
        coldFreshened: {
          id: `learningBlock.thermohaline.condition.coldFresh`,
          defaultMessage: `Cold and freshened`,
        },
        warmerSalty: {
          id: `learningBlock.thermohaline.condition.warmSalty`,
          defaultMessage: `Warmer and salty`,
        },
        warmLegend: {
          id: `learningBlock.thermohaline.legend.warm`,
          defaultMessage: `Warm surface · heat poleward`,
        },
        deepLegend: {
          id: `learningBlock.thermohaline.legend.deep`,
          defaultMessage: `Cold deep · equatorward`,
        },
        strongTransition: {
          id: `learningBlock.thermohaline.visual.highDensity`,
          defaultMessage: `North Atlantic · heat loss · dense, strong sinking ↓`,
        },
        weakTransition: {
          id: `learningBlock.thermohaline.visual.reducedDensity`,
          defaultMessage: `North Atlantic · less dense, weaker sinking ↓`,
        },
        atlantic: {
          id: `learningBlock.thermohaline.visual.atlantic`,
          defaultMessage: `Atlantic`,
        },
        indian: {
          id: `learningBlock.thermohaline.visual.indian`,
          defaultMessage: `Indian`,
        },
        pacific: {
          id: `learningBlock.thermohaline.visual.pacific`,
          defaultMessage: `Pacific`,
        },
        upwelling: {
          id: `learningBlock.thermohaline.visual.upwelling`,
          defaultMessage: `Upwelling / mixing ↑`,
        },
        focusAria: {
          id: `learningBlock.thermohaline.controls.focusAria`,
          defaultMessage: `Circulation focus`,
        },
        conditionAria: {
          id: `learningBlock.thermohaline.controls.conditionAria`,
          defaultMessage: `High-latitude water condition`,
        },
        ariaStrong: {
          id: `learningBlock.thermohaline.aria.strong`,
          defaultMessage: `Global ocean conveyor belt with {focus} emphasized. Warm surface water carries heat toward the North Atlantic, loses heat, and sinks strongly because it is cold and salty. Cold deep water returns south through the Atlantic and into the Indian and Pacific, where upwelling and mixing reconnect it to the surface.`,
        },
        ariaFreshened: {
          id: `learningBlock.thermohaline.aria.freshened`,
          defaultMessage: `Global ocean conveyor belt with {focus} emphasized. Warm surface water carries heat toward the North Atlantic and loses heat, but freshening lowers its density so less water sinks. The connected cold deep return and upwelling continue more weakly.`,
        },
        ariaWarmer: {
          id: `learningBlock.thermohaline.aria.warmer`,
          defaultMessage: `Global ocean conveyor belt with {focus} emphasized. Warm surface water carries heat toward the North Atlantic, but warmer water is less dense so less water sinks. The connected cold deep return and upwelling continue more weakly.`,
        },
        captionStrong: {
          id: `learningBlock.thermohaline.caption.strong`,
          defaultMessage: `Cold, salty water becomes dense and sinks strongly, feeding the connected deep return flow`,
        },
        captionFreshened: {
          id: `learningBlock.thermohaline.caption.freshened`,
          defaultMessage: `Freshening lowers density even in cold water, so less water sinks and the connected overturning weakens`,
        },
        captionWarmer: {
          id: `learningBlock.thermohaline.caption.warmer`,
          defaultMessage: `Warmer surface water is less dense, so sinking and the connected deep return flow weaken`,
        },
      })),
      (D = [E.wholeCycle, E.warmSurface, E.coolingSinking, E.deepReturn]),
      (O = [E.coldSalty, E.coldFreshened, E.warmerSalty]),
      (k = ({ path: e, from: t, to: n, color: r, active: i, width: a }) =>
        (0, b.jsx)(h, {
          path: e,
          endTangent: { from: t, to: n },
          variant: `roundedArrowAccent`,
          color: r,
          strokeWidth: i ? a : Math.max(3, a - 0.6),
          opacity: i ? 1 : 0.58,
        })),
      (A = ({ flowScale: e, sinkingArrows: t, ariaLabel: n }) =>
        (0, b.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-2`,
          role: `img`,
          "aria-label": n,
          children: (0, b.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 160 120`,
            preserveAspectRatio: `xMidYMid meet`,
            children: [
              (0, b.jsxs)(`g`, {
                fill: w,
                stroke: T,
                strokeWidth: `1`,
                children: [
                  (0, b.jsx)(`path`, {
                    d: `M8 30L20 20L43 22L51 31L39 39L35 53L24 49L18 39Z`,
                  }),
                  (0, b.jsx)(`path`, {
                    d: `M38 54L51 59L50 75L42 96L35 89L36 72L32 62Z`,
                  }),
                  (0, b.jsx)(`path`, {
                    d: `M75 20L88 14L101 18L102 26L91 30L77 27Z`,
                  }),
                  (0, b.jsx)(`path`, {
                    d: `M98 34L110 26L137 28L153 38L148 52L136 48L124 57L111 51L99 59L91 48Z`,
                  }),
                  (0, b.jsx)(`path`, {
                    d: `M104 60L120 63L123 78L114 99L103 93L99 75Z`,
                  }),
                ],
              }),
              (0, b.jsx)(k, {
                path: `M150 65C132 57 121 55 108 58C90 63 82 70 65 69C51 68 45 55 49 43C53 30 67 28 80 29`,
                from: { x: 67, y: 28 },
                to: { x: 80, y: 29 },
                color: x,
                active: !0,
                width: 8 * e,
              }),
              (0, b.jsx)(k, {
                path: `M87 46C82 62 94 78 106 87C118 95 136 89 148 78`,
                from: { x: 136, y: 89 },
                to: { x: 148, y: 78 },
                color: S,
                active: !0,
                width: 8 * e,
              }),
              Array.from({ length: t }, (e, t) => {
                let n = 83 + t * 5;
                return (0, b.jsx)(
                  h,
                  {
                    points: [
                      { x: n, y: 31 },
                      { x: n, y: 46 },
                    ],
                    endTangent: { from: { x: n, y: 39 }, to: { x: n, y: 46 } },
                    variant: `roundedArrowAccent`,
                    color: C,
                    strokeWidth: 3,
                  },
                  n,
                );
              }),
              (0, b.jsx)(k, {
                path: `M147 77C152 74 154 70 151 65`,
                from: { x: 154, y: 70 },
                to: { x: 151, y: 65 },
                color: C,
                active: !0,
                width: 4,
              }),
            ],
          }),
        })),
      (j = ({ values: e, presentationMode: t = `standard` }) => {
        let r = i(),
          a = v(e),
          o = t === `thumbnail`,
          s =
            a.focus === `whole-cycle` ||
            a.focus === `warm-surface` ||
            a.focus === `cooling-sinking`,
          c =
            a.focus === `whole-cycle` ||
            a.focus === `deep-return` ||
            a.focus === `cooling-sinking`,
          l = a.focus === `whole-cycle` || a.focus === `cooling-sinking`,
          u = 7.5 * a.flowScale,
          d = r.formatMessage(D[g.indexOf(a.focus)] ?? E.wholeCycle),
          f =
            a.condition === `cold-salty`
              ? E.ariaStrong
              : a.condition === `cold-freshened`
                ? E.ariaFreshened
                : E.ariaWarmer,
          p = r.formatMessage(f, { focus: d });
        return o
          ? (0, b.jsx)(A, {
              flowScale: a.flowScale,
              sinkingArrows: a.sinkingArrows,
              ariaLabel: p,
            })
          : (0, b.jsxs)(`div`, {
              className: `text-token-text-primary mx-auto flex h-[272px] w-full max-w-[820px] min-w-0 flex-col px-6 pb-6`,
              "data-learning-block-wide-width": `44rem`,
              "data-thermohaline-circulation-visualization": ``,
              role: `img`,
              "aria-label": p,
              children: [
                (0, b.jsxs)(`div`, {
                  className: `flex shrink-0 flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs`,
                  children: [
                    (0, b.jsxs)(`span`, {
                      className: `inline-flex min-w-0 items-center gap-2`,
                      children: [
                        (0, b.jsx)(`span`, {
                          className: `inline-block h-1.5 w-5 shrink-0 rounded-full`,
                          style: { backgroundColor: x, opacity: s ? 1 : 0.72 },
                        }),
                        (0, b.jsx)(n, { ...E.warmLegend }),
                      ],
                    }),
                    (0, b.jsxs)(`span`, {
                      className: `inline-flex min-w-0 items-center gap-2`,
                      children: [
                        (0, b.jsx)(`span`, {
                          className: `inline-block h-1.5 w-5 shrink-0 rounded-full`,
                          style: { backgroundColor: S, opacity: c ? 1 : 0.72 },
                        }),
                        (0, b.jsx)(n, { ...E.deepLegend }),
                      ],
                    }),
                  ],
                }),
                (0, b.jsx)(`div`, {
                  className: `mt-1 shrink-0 text-center text-xs leading-4 ${l ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                  children: (0, b.jsx)(n, {
                    ...(a.density === `high`
                      ? E.strongTransition
                      : E.weakTransition),
                  }),
                }),
                (0, b.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `min-h-0 w-full flex-1`,
                  viewBox: `12 36 776 268`,
                  preserveAspectRatio: `xMidYMid meet`,
                  children: [
                    (0, b.jsxs)(`g`, {
                      fill: w,
                      stroke: T,
                      strokeWidth: `1.5`,
                      children: [
                        (0, b.jsx)(`path`, {
                          d: `M45 72L70 51L128 47L165 59L190 82L176 98L149 104L139 128L117 139L95 128L86 107L62 101Z`,
                        }),
                        (0, b.jsx)(`path`, {
                          d: `M156 140L181 149L188 171L178 194L169 224L151 254L138 244L141 219L132 193L139 167Z`,
                        }),
                        (0, b.jsx)(`path`, {
                          d: `M292 66L311 44L348 42L359 57L342 73L311 78Z`,
                        }),
                        (0, b.jsx)(`path`, {
                          d: `M390 68L407 53L462 49L488 59L542 53L618 63L648 80L693 88L709 109L680 124L655 111L630 127L611 115L591 138L573 123L548 133L523 111L503 104L484 125L466 117L444 128L428 105L398 99Z`,
                        }),
                        (0, b.jsx)(`path`, {
                          d: `M450 128L488 135L511 160L502 191L481 234L461 238L449 213L433 188L434 151Z`,
                        }),
                        (0, b.jsx)(`path`, {
                          d: `M648 208L680 198L721 206L735 229L712 250L663 245L645 228Z`,
                        }),
                        (0, b.jsx)(`path`, {
                          d: `M18 279Q136 269 263 279T510 276T782 278L782 297L18 297Z`,
                        }),
                      ],
                    }),
                    (0, b.jsx)(k, {
                      path: `M742 197C698 183 660 175 616 184C574 193 545 196 516 190`,
                      from: { x: 545, y: 196 },
                      to: { x: 516, y: 190 },
                      color: x,
                      active: s,
                      width: u,
                    }),
                    (0, b.jsx)(k, {
                      path: `M516 190C455 195 420 236 345 237C281 237 238 207 223 180C208 151 215 112 249 93C278 77 320 82 352 77`,
                      from: { x: 320, y: 82 },
                      to: { x: 352, y: 77 },
                      color: x,
                      active: s,
                      width: u,
                    }),
                    (0, b.jsx)(k, {
                      path: `M365 111C351 141 371 181 383 212C396 245 431 260 489 260C558 260 608 239 676 212`,
                      from: { x: 608, y: 239 },
                      to: { x: 676, y: 212 },
                      color: S,
                      active: c,
                      width: u,
                    }),
                    (0, b.jsx)(k, {
                      path: `M485 260C518 242 532 222 539 207`,
                      from: { x: 532, y: 222 },
                      to: { x: 539, y: 207 },
                      color: S,
                      active: c,
                      width: u * 0.85,
                    }),
                    Array.from({ length: a.sinkingArrows }, (e, t) => {
                      let n = 353 + t * 9;
                      return (0, b.jsx)(
                        h,
                        {
                          points: [
                            { x: n, y: 87 },
                            { x: n, y: 116 },
                          ],
                          endTangent: {
                            from: { x: n, y: 103 },
                            to: { x: n, y: 116 },
                          },
                          variant: `roundedArrowAccent`,
                          color: C,
                          strokeWidth: l ? 4.4 : 3.2,
                          opacity: l ? 1 : 0.72,
                        },
                        n,
                      );
                    }),
                    (0, b.jsx)(k, {
                      path: `M676 212C700 200 718 196 742 197`,
                      from: { x: 700, y: 197 },
                      to: { x: 742, y: 197 },
                      color: C,
                      active: c,
                      width: 4.2,
                    }),
                    (0, b.jsx)(k, {
                      path: `M544 204C548 196 548 190 539 188`,
                      from: { x: 548, y: 190 },
                      to: { x: 539, y: 188 },
                      color: C,
                      active: c,
                      width: 4.2,
                    }),
                  ],
                }),
                (0, b.jsxs)(`div`, {
                  className: `text-token-text-secondary grid shrink-0 grid-cols-3 gap-2 text-center text-xs leading-4`,
                  children: [
                    (0, b.jsx)(`span`, {
                      children: (0, b.jsx)(n, { ...E.atlantic }),
                    }),
                    (0, b.jsx)(`span`, {
                      children: (0, b.jsx)(n, { ...E.indian }),
                    }),
                    (0, b.jsx)(`span`, {
                      children: (0, b.jsx)(n, { ...E.pacific }),
                    }),
                  ],
                }),
                (0, b.jsx)(`div`, {
                  className: `shrink-0 text-center text-xs leading-4 ${c ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
                  children: (0, b.jsx)(n, { ...E.upwelling }),
                }),
              ],
            });
      }),
      (M = ({ values: e, setValues: t }) => {
        let r = i(),
          a = v(e);
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(n, {
            id: `learningBlock.thermohaline.controls.help`,
            defaultMessage: `Choose a circulation focus and then change the high-latitude water condition to compare density, sinking, and overturning strength.`,
          }),
          children: (0, b.jsx)(p, {
            inputs: [
              {
                min: 0,
                max: g.length - 1,
                step: 1,
                value: g.indexOf(a.focus),
                options: g.map((e, t) => ({
                  value: t,
                  label: r.formatMessage(D[t] ?? E.wholeCycle),
                })),
                ariaLabel: r.formatMessage(E.focusAria),
                onChange: (e) =>
                  t(
                    (t) => ({ ...t, focus: g[Math.round(e)] ?? `whole-cycle` }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: _.length - 1,
                step: 1,
                value: _.indexOf(a.condition),
                options: _.map((e, t) => ({
                  value: t,
                  label: r.formatMessage(O[t] ?? E.coldSalty),
                })),
                ariaLabel: r.formatMessage(E.conditionAria),
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      condition: _[Math.round(e)] ?? `cold-salty`,
                    }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (N = ({ values: e }) => {
        i();
        let t = v(e),
          r =
            t.condition === `cold-salty`
              ? E.captionStrong
              : t.condition === `cold-freshened`
                ? E.captionFreshened
                : E.captionWarmer;
        return (0, b.jsx)(d, {
          children: (0, b.jsx)(l, { children: (0, b.jsx)(n, { ...r }) }),
        });
      }));
  }))();
}
P();
export { N as Caption, M as Controls, j as Visualization };
//# sourceMappingURL=visualization-718d3a63fcf1.js.map
