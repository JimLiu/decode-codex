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
import { n as g, t as _ } from "./learning-block-image-icon-22e99e57012f.js";
import {
  a as v,
  c as y,
  i as b,
  n as x,
  o as S,
  r as C,
  s as w,
  t as T,
} from "./model-f5fc9c2ff44e.js";
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `image-icon-cooling-tower-v1@3x-ee638de6ec01.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(
        `image-icon-electric-generator-v1@3x-6ccaf6b0c3fa.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    A =
      `` +
      new URL(
        `image-icon-turbine-v1@3x-8a18c16cdd24.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var M;
function N() {
  return (N = e(() => {
    (D(),
      k(),
      j(),
      (M = {
        coolingTower: { colorMode: `semantic`, source: E },
        generator: { colorMode: `semantic`, source: O },
        turbine: { colorMode: `semantic`, source: A },
      }));
  }))();
}
var P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    (s(),
      (P = i()),
      n(),
      c(),
      f(),
      g(),
      m(),
      N(),
      w(),
      (F = a()),
      (I = `var(--learning-block-color-orange)`),
      (L = `var(--learning-block-color-purple)`),
      (R = `var(--learning-block-color-blue)`),
      (z = `var(--learning-block-color-green)`),
      (B = `var(--border-heavy)`),
      (V = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (H = ({ color: e, dashArray: t, end: n, path: r, strokeWidth: i = 5 }) =>
        (0, F.jsx)(h, {
          arrowHeadHalfWidth: 6,
          arrowHeadLength: 11,
          color: e,
          dashArray: t,
          endTangent: n,
          path: r,
          strokeWidth: i,
          variant: `roundedArrowAccent`,
        })),
      (U = ({ children: e, color: t, dashed: n = !1 }) =>
        (0, F.jsxs)(`span`, {
          className: `inline-flex items-center gap-1.5`,
          children: [
            (0, F.jsx)(`svg`, {
              "aria-hidden": `true`,
              height: 6,
              viewBox: `0 0 22 6`,
              width: 22,
              children: (0, F.jsx)(`path`, {
                d: `M1 3 L21 3`,
                fill: `none`,
                stroke: t,
                strokeDasharray: n ? `5 3` : void 0,
                strokeLinecap: `round`,
                strokeWidth: 4,
              }),
            }),
            e,
          ],
        })),
      (W = ({ plantType: e }) =>
        (0, F.jsxs)(`div`, {
          className: `text-token-text-secondary flex flex-wrap content-center items-center justify-center gap-x-4 gap-y-1 text-xs`,
          children: [
            e === `dry steam`
              ? (0, F.jsx)(U, {
                  color: L,
                  dashed: !0,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Geothermal steam`,
                    id: `learningBlock.geothermalPower.legend.steam`,
                  }),
                })
              : (0, F.jsx)(U, {
                  color: I,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Hot water`,
                    id: `learningBlock.geothermalPower.legend.hotWater`,
                  }),
                }),
            e === `flash steam`
              ? (0, F.jsx)(U, {
                  color: L,
                  dashed: !0,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Separated steam`,
                    id: `learningBlock.geothermalPower.legend.flashedSteam`,
                  }),
                })
              : null,
            e === `binary cycle`
              ? (0, F.jsx)(U, {
                  color: z,
                  dashed: !0,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Secondary fluid`,
                    id: `learningBlock.geothermalPower.legend.workingFluid`,
                  }),
                })
              : null,
            (0, F.jsx)(U, {
              color: R,
              children: (0, F.jsx)(t, {
                defaultMessage: `Cooled return`,
                id: `learningBlock.geothermalPower.legend.return`,
              }),
            }),
          ],
        })),
      (G = () =>
        (0, F.jsxs)(`g`, {
          children: [
            (0, F.jsx)(_, {
              asset: M.turbine,
              height: 54,
              width: 62,
              x: 266,
              y: 63,
            }),
            (0, F.jsx)(`path`, {
              d: `M297 61 L297 30 L353 30`,
              fill: `none`,
              stroke: B,
              strokeWidth: 3,
            }),
            (0, F.jsx)(_, {
              asset: M.generator,
              height: 43,
              width: 62,
              x: 354,
              y: 8,
            }),
            (0, F.jsx)(h, {
              color: `var(--learning-block-accent)`,
              endTangent: { from: { x: 527, y: 30 }, to: { x: 548, y: 30 } },
              path: `M420 30 L548 30`,
              strokeWidth: 4,
              variant: `roundedArrowAccent`,
            }),
            (0, F.jsx)(_, {
              asset: M.coolingTower,
              height: 58,
              width: 60,
              x: 435,
              y: 61,
            }),
          ],
        })),
      (K = ({ ariaLabel: e, plantType: n }) =>
        (0, F.jsxs)(`div`, {
          className: `flex w-full max-w-[520px] flex-col gap-1`,
          children: [
            (0, F.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs font-semibold`,
              children: (0, F.jsx)(t, {
                defaultMessage: `Generator → electricity`,
                id: `learningBlock.geothermalPower.label.generatorOutput`,
              }),
            }),
            (0, F.jsxs)(`svg`, {
              "aria-label": e,
              className: `block w-full`,
              role: `img`,
              viewBox: `0 0 620 284`,
              children: [
                (0, F.jsx)(`path`, {
                  d: `M18 211 C111 203 192 215 282 209 C376 203 470 216 602 208 L602 283 L18 283 Z`,
                  fill: `var(--bg-secondary)`,
                }),
                (0, F.jsx)(`path`, {
                  d: `M18 211 C111 203 192 215 282 209 C376 203 470 216 602 208`,
                  fill: `none`,
                  stroke: `var(--border-light)`,
                  strokeWidth: 2,
                }),
                (0, F.jsx)(`path`, {
                  d: `M92 260 C130 246 150 266 186 251 C217 238 250 263 283 250 C316 237 348 264 382 250 C416 236 451 263 526 244`,
                  fill: `none`,
                  opacity: 0.68,
                  stroke: `var(--learning-block-accent)`,
                  strokeDasharray: `2 10`,
                  strokeWidth: 3,
                }),
                (0, F.jsx)(`path`, {
                  d: `M70 271 L70 116 M550 117 L550 271`,
                  fill: `none`,
                  stroke: `var(--border-light)`,
                  strokeWidth: 12,
                }),
                (0, F.jsx)(H, {
                  color: n === `dry steam` ? L : I,
                  dashArray: n === `dry steam` ? `11 6` : void 0,
                  end: { from: { x: 70, y: 228 }, to: { x: 70, y: 207 } },
                  path: `M70 269 L70 207`,
                }),
                (0, F.jsx)(H, {
                  color: R,
                  end: { from: { x: 550, y: 249 }, to: { x: 550, y: 270 } },
                  path: `M550 119 L550 270`,
                }),
                (0, F.jsx)(G, {}),
                n === `dry steam`
                  ? (0, F.jsxs)(`g`, {
                      children: [
                        (0, F.jsx)(H, {
                          color: L,
                          dashArray: `11 6`,
                          end: {
                            from: { x: 242, y: 88 },
                            to: { x: 262, y: 88 },
                          },
                          path: `M70 207 L70 88 L262 88`,
                        }),
                        (0, F.jsx)(H, {
                          color: L,
                          dashArray: `11 6`,
                          end: {
                            from: { x: 402, y: 96 },
                            to: { x: 421, y: 96 },
                          },
                          path: `M332 96 L421 96`,
                        }),
                        (0, F.jsx)(H, {
                          color: R,
                          end: {
                            from: { x: 528, y: 119 },
                            to: { x: 548, y: 119 },
                          },
                          path: `M508 119 L548 119`,
                        }),
                      ],
                    })
                  : null,
                n === `flash steam`
                  ? (0, F.jsxs)(`g`, {
                      children: [
                        (0, F.jsx)(`rect`, {
                          fill: `var(--bg-secondary)`,
                          height: 92,
                          rx: 21,
                          stroke: B,
                          strokeWidth: 2,
                          width: 46,
                          x: 153,
                          y: 58,
                        }),
                        (0, F.jsx)(`path`, {
                          d: `M158 116 L194 116`,
                          stroke: V,
                          strokeWidth: 3,
                        }),
                        (0, F.jsx)(H, {
                          color: I,
                          end: {
                            from: { x: 131, y: 116 },
                            to: { x: 151, y: 116 },
                          },
                          path: `M70 207 L70 116 L151 116`,
                        }),
                        (0, F.jsx)(H, {
                          color: L,
                          dashArray: `11 6`,
                          end: {
                            from: { x: 242, y: 82 },
                            to: { x: 262, y: 82 },
                          },
                          path: `M200 82 L262 82`,
                        }),
                        (0, F.jsx)(H, {
                          color: L,
                          dashArray: `11 6`,
                          end: {
                            from: { x: 402, y: 96 },
                            to: { x: 421, y: 96 },
                          },
                          path: `M332 96 L421 96`,
                        }),
                        (0, F.jsx)(H, {
                          color: I,
                          end: {
                            from: { x: 528, y: 174 },
                            to: { x: 548, y: 174 },
                          },
                          path: `M176 152 L176 174 L548 174`,
                        }),
                        (0, F.jsx)(H, {
                          color: R,
                          end: {
                            from: { x: 528, y: 119 },
                            to: { x: 548, y: 119 },
                          },
                          path: `M508 119 L548 119`,
                        }),
                      ],
                    })
                  : null,
                n === `binary cycle`
                  ? (0, F.jsxs)(`g`, {
                      children: [
                        (0, F.jsx)(`rect`, {
                          fill: `var(--bg-secondary)`,
                          height: 34,
                          rx: 6,
                          stroke: B,
                          strokeWidth: 2,
                          width: 82,
                          x: 146,
                          y: 150,
                        }),
                        (0, F.jsx)(`path`, {
                          d: `M157 155 L157 179 M169 155 L169 179 M181 155 L181 179 M193 155 L193 179 M205 155 L205 179 M217 155 L217 179`,
                          stroke: V,
                          strokeWidth: 3,
                        }),
                        (0, F.jsx)(H, {
                          color: I,
                          end: {
                            from: { x: 124, y: 168 },
                            to: { x: 144, y: 168 },
                          },
                          path: `M70 207 L70 168 L144 168`,
                        }),
                        (0, F.jsx)(H, {
                          color: R,
                          end: {
                            from: { x: 528, y: 168 },
                            to: { x: 548, y: 168 },
                          },
                          path: `M230 168 L548 168`,
                        }),
                        (0, F.jsx)(H, {
                          color: z,
                          dashArray: `9 5`,
                          end: {
                            from: { x: 242, y: 82 },
                            to: { x: 262, y: 82 },
                          },
                          path: `M183 149 L183 82 L262 82`,
                        }),
                        (0, F.jsx)(H, {
                          color: z,
                          dashArray: `9 5`,
                          end: {
                            from: { x: 402, y: 96 },
                            to: { x: 421, y: 96 },
                          },
                          path: `M332 96 L421 96`,
                        }),
                        (0, F.jsx)(H, {
                          color: z,
                          dashArray: `9 5`,
                          end: {
                            from: { x: 209, y: 207 },
                            to: { x: 209, y: 186 },
                          },
                          path: `M508 119 L521 119 L521 207 L209 207 L209 186`,
                        }),
                      ],
                    })
                  : null,
              ],
            }),
            (0, F.jsxs)(`div`, {
              className: `text-token-text-secondary grid items-start gap-x-2 text-center text-xs`,
              style: { gridTemplateColumns: `1.3fr 0.8fr 0.9fr` },
              children: [
                (0, F.jsx)(`span`, {
                  className: `min-w-0 font-semibold break-words`,
                  children:
                    n === `flash steam`
                      ? (0, F.jsx)(t, {
                          defaultMessage: `Flash tank`,
                          id: `learningBlock.geothermalPower.label.flashTank`,
                        })
                      : n === `binary cycle`
                        ? (0, F.jsx)(t, {
                            defaultMessage: `Heat exchanger`,
                            id: `learningBlock.geothermalPower.label.heatExchanger`,
                          })
                        : (0, F.jsx)(t, {
                            defaultMessage: `Direct steam`,
                            id: `learningBlock.geothermalPower.label.directSteam`,
                          }),
                }),
                (0, F.jsx)(`span`, {
                  className: `min-w-0 font-semibold break-words`,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Turbine`,
                    id: `learningBlock.geothermalPower.label.turbine`,
                  }),
                }),
                (0, F.jsx)(`span`, {
                  className: `min-w-0 font-semibold break-words`,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Cooler`,
                    id: `learningBlock.geothermalPower.label.condenser`,
                  }),
                }),
              ],
            }),
            (0, F.jsxs)(`div`, {
              className: `text-token-text-secondary grid grid-cols-2 gap-x-4 text-xs`,
              children: [
                (0, F.jsx)(`span`, {
                  className: `min-w-0 text-left break-words`,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Production well`,
                    id: `learningBlock.geothermalPower.label.productionWell`,
                  }),
                }),
                (0, F.jsx)(`span`, {
                  className: `min-w-0 text-right break-words`,
                  children: (0, F.jsx)(t, {
                    defaultMessage: `Injection well`,
                    id: `learningBlock.geothermalPower.label.injectionWell`,
                  }),
                }),
              ],
            }),
            (0, F.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs`,
              children: (0, F.jsx)(t, {
                defaultMessage: `Hot reservoir · fluid + pores`,
                id: `learningBlock.geothermalPower.label.reservoir`,
              }),
            }),
          ],
        })),
      (q = ({ ariaLabel: e, plantType: t }) =>
        (0, F.jsxs)(`svg`, {
          "aria-label": e,
          className: `h-full w-full`,
          preserveAspectRatio: `xMidYMid meet`,
          role: `img`,
          viewBox: `0 0 120 112`,
          children: [
            (0, F.jsx)(`path`, {
              d: `M7 78 C30 73 47 81 67 77 C84 74 102 80 113 77 L113 108 L7 108 Z`,
              fill: `var(--bg-secondary)`,
            }),
            (0, F.jsx)(`path`, {
              d: `M7 78 C30 73 47 81 67 77 C84 74 102 80 113 77`,
              fill: `none`,
              stroke: `var(--border-light)`,
              strokeWidth: 2,
            }),
            (0, F.jsx)(`circle`, {
              cx: 62,
              cy: 39,
              fill: V,
              r: 15,
              stroke: B,
              strokeWidth: 2,
            }),
            (0, F.jsx)(`path`, {
              d: `M62 26 L66 35 L75 39 L66 43 L62 52 L58 43 L49 39 L58 35 Z`,
              fill: `var(--learning-block-accent)`,
            }),
            (0, F.jsx)(`path`, {
              d: `M62 24 L62 11 L96 11`,
              fill: `none`,
              stroke: B,
              strokeWidth: 2.5,
            }),
            (0, F.jsx)(`path`, {
              d: `M98 5 L91 13 L98 13 L94 20 L107 9 L100 9 Z`,
              fill: `var(--learning-block-accent)`,
            }),
            (0, F.jsx)(H, {
              color: t === `dry steam` ? L : I,
              dashArray: t === `dry steam` ? `7 3` : void 0,
              end: { from: { x: 19, y: 82 }, to: { x: 19, y: 70 } },
              path: `M19 103 L19 70`,
              strokeWidth: 4,
            }),
            (0, F.jsx)(H, {
              color: R,
              end: { from: { x: 101, y: 91 }, to: { x: 101, y: 104 } },
              path: `M101 55 L101 104`,
              strokeWidth: 4,
            }),
            t === `dry steam`
              ? (0, F.jsxs)(`g`, {
                  children: [
                    (0, F.jsx)(H, {
                      color: L,
                      dashArray: `7 3`,
                      end: { from: { x: 34, y: 39 }, to: { x: 44, y: 39 } },
                      path: `M19 70 L19 39 L44 39`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: R,
                      end: { from: { x: 89, y: 55 }, to: { x: 99, y: 55 } },
                      path: `M78 42 L84 42 L84 55 L99 55`,
                      strokeWidth: 4,
                    }),
                  ],
                })
              : null,
            t === `flash steam`
              ? (0, F.jsxs)(`g`, {
                  children: [
                    (0, F.jsx)(`rect`, {
                      fill: `var(--bg-secondary)`,
                      height: 33,
                      rx: 7,
                      stroke: B,
                      strokeWidth: 2,
                      width: 14,
                      x: 27,
                      y: 33,
                    }),
                    (0, F.jsx)(H, {
                      color: I,
                      end: { from: { x: 19, y: 54 }, to: { x: 25, y: 54 } },
                      path: `M19 70 L19 54 L25 54`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: L,
                      dashArray: `7 3`,
                      end: { from: { x: 38, y: 39 }, to: { x: 44, y: 39 } },
                      path: `M42 39 L44 39`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: I,
                      end: { from: { x: 90, y: 70 }, to: { x: 99, y: 70 } },
                      path: `M34 67 L34 70 L99 70`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: R,
                      end: { from: { x: 90, y: 55 }, to: { x: 99, y: 55 } },
                      path: `M78 42 L84 42 L84 55 L99 55`,
                      strokeWidth: 4,
                    }),
                  ],
                })
              : null,
            t === `binary cycle`
              ? (0, F.jsxs)(`g`, {
                  children: [
                    (0, F.jsx)(`rect`, {
                      fill: `var(--bg-secondary)`,
                      height: 12,
                      rx: 3,
                      stroke: B,
                      strokeWidth: 2,
                      width: 25,
                      x: 27,
                      y: 62,
                    }),
                    (0, F.jsx)(H, {
                      color: I,
                      end: { from: { x: 20, y: 68 }, to: { x: 25, y: 68 } },
                      path: `M19 70 L19 68 L25 68`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: R,
                      end: { from: { x: 90, y: 68 }, to: { x: 99, y: 68 } },
                      path: `M54 68 L99 68`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: z,
                      dashArray: `6 3`,
                      end: { from: { x: 38, y: 39 }, to: { x: 44, y: 39 } },
                      path: `M36 61 L36 39 L44 39`,
                      strokeWidth: 4,
                    }),
                    (0, F.jsx)(H, {
                      color: z,
                      dashArray: `6 3`,
                      end: { from: { x: 46, y: 83 }, to: { x: 46, y: 76 } },
                      path: `M78 42 L87 42 L87 83 L46 83 L46 76`,
                      strokeWidth: 4,
                    }),
                  ],
                })
              : null,
          ],
        })),
      (J = ({ values: e, presentationMode: t = `standard` }) => {
        "use forget";
        let n = r(),
          { plant_type: i } = y(e),
          a = x(n, i);
        return t === `thumbnail`
          ? (0, F.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              children: (0, F.jsx)(q, { ariaLabel: a, plantType: i }),
            })
          : (0, F.jsx)(`div`, {
              "data-learning-block-wide-width": `44rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6`,
              children: (0, F.jsxs)(`div`, {
                className: `flex min-h-0 w-full max-w-[520px] flex-col items-center gap-2`,
                children: [
                  (0, F.jsx)(W, { plantType: i }),
                  (0, F.jsx)(K, { ariaLabel: a, plantType: i }),
                ],
              }),
            });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          { plant_type: a } = y(e);
        return (0, F.jsx)(u, {
          screenReaderContent: (0, F.jsx)(t, {
            defaultMessage: `Choose a geothermal plant type to compare the conversion path and the fluid that drives the turbine.`,
            id: `learningBlock.geothermalPower.controlsDescription`,
          }),
          children: (0, F.jsx)(p, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  defaultMessage: `Geothermal plant type`,
                  id: `learningBlock.geothermalPower.selectorAriaLabel`,
                }),
                max: T.max,
                min: T.min,
                onChange: (e) => {
                  (0, P.startTransition)(() => {
                    n(
                      { plant_type: v(e) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
                options: T.options.map((e, t) => ({
                  label: b(i, e),
                  value: t,
                })),
                step: T.step,
                value: S(a),
              },
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          { plant_type: n } = y(e);
        return (0, F.jsx)(d, {
          children: (0, F.jsx)(l, { children: C(t, n) }),
        });
      }));
  }))();
}
Z();
export {
  X as GeothermalPowerCaption,
  Y as GeothermalPowerControls,
  J as GeothermalPowerVisualization,
};
//# sourceMappingURL=visualization-fd75de10bd35.js.map
