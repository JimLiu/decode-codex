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
import { n as h, t as g } from "./learning-block-path-6cee608f096f.js";
import { n as _, r as v, t as y } from "./button-a9047f567576.js";
var b, x, S, C, w, T;
function E() {
  return (E = e(() => {
    ((b = 1e4),
      (x = 999),
      (S = [76, 82, 79]),
      (C = [28, 33, 30]),
      (w = (e, t) => {
        let n = Math.floor(t / e.length),
          r = t % e.length;
        return (
          n * e.reduce((e, t) => e + t, 0) +
          e.slice(0, r).reduce((e, t) => e + t, 0)
        );
      }),
      (T = (e, t) => {
        let n = Number.isFinite(e) && e < 0.5 ? `plum` : `nuclear`,
          r = Number.isFinite(t) ? Math.min(x, Math.max(0, Math.round(t))) : 0,
          i = r + 1,
          a = i * b,
          o = w(n === `nuclear` ? S : C, i),
          s = n === `nuclear` ? Math.ceil(i / 2) : 0;
        return {
          model: n,
          batch: r,
          batches: i,
          total: a,
          straight: a - o - s,
          slight: o,
          large: s,
        };
      }));
  }))();
}
var D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      v(),
      s(),
      d(),
      p(),
      h(),
      E(),
      (D = i()),
      (O = `var(--learning-block-accent)`),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-secondary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (N = { cx: 452, cy: 60, rx: 204, ry: 53 }),
      (P = (e, t) => {
        let n = (e - N.cy) / N.ry,
          r = N.rx * Math.sqrt(1 - n ** 2);
        return N.cx + (t === `forward` ? r : -r);
      }),
      (F = ({ nuclear: e, batch: t }) => {
        let n = t % 3,
          r = [-2, 1, 3],
          i = r[n],
          a = e
            ? [-13, -11, -9, -7, -4, -2, 1, 3, 5, 8, 11, 13]
            : [-14, -12, -10, -8, -6, -4, -2, 1, 3, 5, 7, 9, 12, 14],
          o = e ? [-40, -31, 30, 41] : [-29, 30],
          s = a.map((e, t) => {
            let i = N.cy + e * 0.42,
              a = N.cy + e + r[(t + n) % r.length];
            return { startY: i, endY: a, endX: P(a, `forward`) };
          }),
          c = o.map((e, t) => {
            let n = N.cy + (t - (o.length - 1) / 2) * 3,
              r = N.cy + e + i;
            return { startY: n, endY: r, endX: P(r, `forward`) };
          }),
          l = 26 + n * 2,
          u = P(l, `backward`);
        return (0, D.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 690 122`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, D.jsx)(`ellipse`, {
              cx: N.cx,
              cy: N.cy,
              rx: N.rx,
              ry: N.ry,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `3.5`,
              opacity: `0.78`,
            }),
            (0, D.jsx)(`path`, {
              d: `M 20 32 L 116 32 L 144 45 L 144 75 L 116 88 L 20 88 Z`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `1.7`,
            }),
            (0, D.jsx)(`path`, {
              d: `M 39 45 L 106 45 L 125 53 L 125 67 L 106 75 L 39 75 Z`,
              fill: M,
              stroke: `var(--border-light)`,
              strokeWidth: `1.3`,
              strokeDasharray: `4 4`,
            }),
            (0, D.jsx)(`circle`, { cx: `58`, cy: `60`, r: `4.5`, fill: O }),
            (0, D.jsx)(`path`, {
              d: `M 125 53 L 145 48 L 145 72 L 125 67 Z`,
              fill: M,
            }),
            s.map(({ startY: e, endY: t, endX: n }, r) =>
              (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(g, {
                      path: `M 62 ${e} L 364 ${e} Q 470 ${e} ${n} ${t}`,
                      variant: `solidAccent`,
                      color: k,
                      strokeWidth: 1.45,
                      opacity: 0.82,
                    }),
                    (0, D.jsx)(`circle`, { cx: n, cy: t, r: `2.2`, fill: k }),
                  ],
                },
                `straight-${r}`,
              ),
            ),
            c.map(({ startY: e, endY: t, endX: n }, r) =>
              (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(g, {
                      path: `M 62 ${e} L 364 ${e} Q 452 ${e + (t - e) * 0.28} ${n} ${t}`,
                      variant: `solidAccent`,
                      color: j,
                      strokeWidth: 1.55,
                      opacity: 0.92,
                    }),
                    (0, D.jsx)(`circle`, { cx: n, cy: t, r: `2.45`, fill: j }),
                  ],
                },
                `slight-${r}`,
              ),
            ),
            e
              ? (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(g, {
                      path: `M 62 ${61 + n} L 364 ${61 + n} C 347 ${61 + n} 334 39 318 29 C 301 18 ${u + 17} ${l - 5} ${u} ${l}`,
                      variant: `solidAccent`,
                      strokeWidth: 1.85,
                      opacity: 0.95,
                    }),
                    (0, D.jsx)(`circle`, { cx: u, cy: l, r: `2.6`, fill: O }),
                  ],
                })
              : null,
            (0, D.jsx)(`rect`, {
              x: `363`,
              y: `36`,
              width: `8`,
              height: `48`,
              rx: `1.5`,
              fill: A,
            }),
            (0, D.jsx)(`path`, {
              d: `M 366 42 L 366 78 M 369 42 L 369 78`,
              stroke: M,
              strokeWidth: `0.9`,
              opacity: `0.72`,
            }),
          ],
        });
      }),
      (I = ({ nuclear: e }) =>
        (0, D.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 690 88`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            [116, 345, 574].map((t) =>
              (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(`circle`, {
                      cx: t,
                      cy: `49`,
                      r: `28`,
                      fill: e ? M : `var(--learning-block-accent-surface)`,
                      stroke: A,
                      strokeWidth: `1.7`,
                      strokeDasharray: e ? `4 3` : void 0,
                      opacity: e ? 0.78 : 0.9,
                    }),
                    e
                      ? (0, D.jsx)(`circle`, {
                          cx: t,
                          cy: `49`,
                          r: `5.5`,
                          fill: O,
                        })
                      : [-13, 0, 13].map((e) =>
                          (0, D.jsx)(
                            `path`,
                            {
                              d: `M ${t + e - 3} 49 L ${t + e + 3} 49 M ${t + e} 46 L ${t + e} 52`,
                              stroke: A,
                              strokeWidth: `1.35`,
                              strokeLinecap: `round`,
                              opacity: `0.85`,
                            },
                            `charge-${t}-${e}`,
                          ),
                        ),
                  ],
                },
                `atom-${t}`,
              ),
            ),
            (0, D.jsx)(g, {
              path: `M 20 22 L 187 22`,
              variant: `roundedArrowAccent`,
              color: k,
              strokeWidth: 2,
              endTangent: { from: { x: 178, y: 22 }, to: { x: 187, y: 22 } },
            }),
            (0, D.jsx)(g, {
              path: e
                ? `M 245 28 L 311 28 Q 338 29 346 21 Q 367 7 442 7`
                : `M 245 28 L 315 28 Q 345 28 358 25 Q 388 17 442 17`,
              variant: `roundedArrowAccent`,
              color: j,
              strokeWidth: 2,
              endTangent: e
                ? { from: { x: 433, y: 7 }, to: { x: 442, y: 7 } }
                : { from: { x: 433, y: 17 }, to: { x: 442, y: 17 } },
            }),
            (0, D.jsx)(g, {
              path: e
                ? `M 474 49 L 564 49 C 555 31 539 22 518 26 L 490 33`
                : `M 474 49 L 550 49 Q 574 49 593 46 Q 631 38 676 38`,
              variant: `roundedArrowAccent`,
              color: e ? O : j,
              strokeWidth: e ? 2.25 : 2,
              endTangent: e
                ? { from: { x: 499, y: 31 }, to: { x: 490, y: 33 } }
                : { from: { x: 667, y: 38 }, to: { x: 676, y: 38 } },
            }),
          ],
        })),
      (L = ({ nuclear: e }) =>
        (0, D.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 100 100`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, D.jsx)(`ellipse`, {
              cx: `62`,
              cy: `50`,
              rx: `34`,
              ry: `28`,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `2.6`,
              opacity: `0.9`,
            }),
            (0, D.jsx)(`path`, {
              d: `M 3 38 L 16 38 L 22 44 L 22 56 L 16 62 L 3 62 Z`,
              fill: `var(--bg-secondary)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: `1.2`,
            }),
            (0, D.jsx)(`circle`, { cx: `8`, cy: `50`, r: `2.8`, fill: O }),
            [-10, -5, 0, 5, 10].map((e, t) => {
              let n = 50 + e * 0.42,
                r = 50 + e * 0.52;
              return (0, D.jsxs)(
                `g`,
                {
                  children: [
                    (0, D.jsx)(g, {
                      path: `M 9 ${n} L 54 ${n} Q 77 ${n} 95 ${r}`,
                      variant: `solidAccent`,
                      color: k,
                      strokeWidth: t === 2 ? 1.7 : 1.35,
                    }),
                    (0, D.jsx)(`circle`, {
                      cx: `95`,
                      cy: r,
                      r: `1.65`,
                      fill: k,
                    }),
                  ],
                },
                `thumbnail-straight-${e}`,
              );
            }),
            (0, D.jsx)(g, {
              path: `M 9 47 L 54 47 Q 76 41 86 30`,
              variant: `solidAccent`,
              color: j,
              strokeWidth: 1.55,
            }),
            (0, D.jsx)(`circle`, { cx: `86`, cy: `30`, r: `1.8`, fill: j }),
            (0, D.jsx)(g, {
              path: `M 9 53 L 54 53 Q 76 59 86 70`,
              variant: `solidAccent`,
              color: j,
              strokeWidth: 1.55,
            }),
            (0, D.jsx)(`circle`, { cx: `86`, cy: `70`, r: `1.8`, fill: j }),
            e
              ? (0, D.jsxs)(D.Fragment, {
                  children: [
                    (0, D.jsx)(g, {
                      path: `M 9 50 L 54 50 C 50 46 48 37 43 32 C 39 29 34 31 31 37`,
                      variant: `solidAccent`,
                      strokeWidth: 1.8,
                    }),
                    (0, D.jsx)(`circle`, {
                      cx: `31`,
                      cy: `37`,
                      r: `1.85`,
                      fill: O,
                    }),
                  ],
                })
              : null,
            (0, D.jsx)(`rect`, {
              x: `52`,
              y: `37`,
              width: `4`,
              height: `26`,
              rx: `1`,
              fill: A,
            }),
          ],
        })),
      (R = ({ values: e, presentationMode: n }) => {
        let i = r(),
          a = T(e.model, e.batch),
          o = a.model === `nuclear`,
          s = n === `thumbnail`,
          c = (e) => i.formatNumber(e),
          l = o
            ? i.formatMessage({
                id: `chatgpt.learning_blocks.rutherford_gold_foil.model.option.nuclear`,
                defaultMessage: `nuclear`,
              })
            : i.formatMessage({
                id: `chatgpt.learning_blocks.rutherford_gold_foil.model.option.plum_aria`,
                defaultMessage: `plum-pudding`,
              }),
          u = i.formatMessage(
            {
              id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.aria`,
              defaultMessage: `Gold-foil scattering with the {model} model. Across {total} alpha particles, {straight} pass nearly straight, {slight} deflect slightly, and {large} scatter through a large angle or backward. The illustrated paths connect the source and incoming beam to the foil and detection screen.`,
            },
            {
              model: l,
              total: c(a.total),
              straight: c(a.straight),
              slight: c(a.slight),
              large: c(a.large),
            },
          );
        return s
          ? (0, D.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary flex h-full min-h-[72px] w-full items-center justify-center p-2`,
              children: (0, D.jsx)(L, { nuclear: o }),
            })
          : (0, D.jsx)(`div`, {
              role: `img`,
              "aria-label": u,
              className: `text-token-text-primary h-[272px] w-full sm:h-[270px]`,
              children: (0, D.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col px-6 pb-6`,
                children: [
                  (0, D.jsxs)(`div`, {
                    className: `text-token-text-secondary grid grid-cols-2 items-start gap-3 text-xs font-semibold`,
                    children: [
                      (0, D.jsx)(`span`, {
                        children: (0, D.jsx)(t, {
                          id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.label.source_beam`,
                          defaultMessage: `α source → beam`,
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `text-right`,
                        children: (0, D.jsx)(t, {
                          id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.label.foil_screen`,
                          defaultMessage: `Gold foil · detection screen`,
                        }),
                      }),
                    ],
                  }),
                  (0, D.jsx)(`div`, {
                    className: `mt-1 min-h-0 flex-1`,
                    children: (0, D.jsx)(F, { nuclear: o, batch: a.batch }),
                  }),
                  (0, D.jsx)(`div`, {
                    className: `text-token-text-secondary mt-1 text-center text-xs font-semibold`,
                    children: o
                      ? (0, D.jsx)(t, {
                          id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.label.nuclear_close_up`,
                          defaultMessage: `Illustrative close-up · tiny + nucleus`,
                        })
                      : (0, D.jsx)(t, {
                          id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.label.plum_close_up`,
                          defaultMessage: `Illustrative close-up · diffuse + charge`,
                        }),
                  }),
                  (0, D.jsx)(`div`, {
                    className: `h-[52px] shrink-0 sm:h-[58px]`,
                    children: (0, D.jsx)(I, { nuclear: o }),
                  }),
                  (0, D.jsxs)(`div`, {
                    className: `grid grid-cols-3 gap-2 text-center text-xs`,
                    children: [
                      (0, D.jsx)(`span`, {
                        style: { color: k },
                        children: (0, D.jsx)(t, {
                          id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.path.far`,
                          defaultMessage: `misses → straight`,
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        style: { color: j },
                        children: (0, D.jsx)(t, {
                          id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.path.graze`,
                          defaultMessage: `grazes → deflects`,
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        style: { color: o ? O : j },
                        children: o
                          ? (0, D.jsx)(t, {
                              id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.path.head_on`,
                              defaultMessage: `head-on → back`,
                            })
                          : (0, D.jsx)(t, {
                              id: `chatgpt.learning_blocks.rutherford_gold_foil.visual.path.diffuse`,
                              defaultMessage: `spread out → slight`,
                            }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (z = ({ values: e, setValues: n }) => {
        let i = r(),
          o = T(e.model, e.batch).model === `nuclear`,
          s = f([
            {
              value: 0,
              label: i.formatMessage({
                id: `chatgpt.learning_blocks.rutherford_gold_foil.model.option.plum`,
                defaultMessage: `Plum-pudding`,
              }),
            },
            {
              value: 1,
              label: i.formatMessage({
                id: `chatgpt.learning_blocks.rutherford_gold_foil.model.option.nuclear_control`,
                defaultMessage: `Nuclear`,
              }),
            },
          ]);
        return (0, D.jsxs)(l, {
          screenReaderContent: i.formatMessage({
            id: `chatgpt.learning_blocks.rutherford_gold_foil.controls.help_text`,
            defaultMessage: `Choose an atomic model, then fire another batch to accumulate detected scattering outcomes.`,
          }),
          children: [
            (0, D.jsx)(m, {
              inputs: [
                {
                  min: 0,
                  max: 1,
                  step: 1,
                  value: +!!o,
                  options: s,
                  ariaLabel: i.formatMessage({
                    id: `chatgpt.learning_blocks.rutherford_gold_foil.model.selector.aria`,
                    defaultMessage: `Choose the atomic model`,
                  }),
                  onChange: (e) =>
                    n(
                      (t) => ({ ...t, model: e, batch: 0 }),
                      a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, D.jsx)(_, {
              children: (0, D.jsx)(y, {
                onClick: () =>
                  n((e) => {
                    let t = T(e.model, e.batch);
                    return {
                      ...e,
                      model: +(t.model === `nuclear`),
                      batch: t.batch + 1,
                    };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT),
                children: (0, D.jsx)(t, {
                  id: `chatgpt.learning_blocks.rutherford_gold_foil.fire.button.label`,
                  defaultMessage: `Fire another batch`,
                }),
              }),
            }),
          ],
        });
      }),
      (B = ({ values: e }) => {
        let n = r(),
          i = T(e.model, e.batch),
          a = i.model === `nuclear`,
          o = {
            total: n.formatNumber(i.total),
            straight: n.formatNumber(i.straight),
            slight: n.formatNumber(i.slight),
            large: n.formatNumber(i.large),
          };
        return (0, D.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, D.jsx)(c, {
              variant: `title`,
              content: a
                ? (0, D.jsx)(t, {
                    id: `chatgpt.learning_blocks.rutherford_gold_foil.caption.outcome.nuclear`,
                    defaultMessage: `{straight} straight · {slight} slight · {large} large-angle / {total}`,
                    values: o,
                  })
                : (0, D.jsx)(t, {
                    id: `chatgpt.learning_blocks.rutherford_gold_foil.caption.outcome.plum`,
                    defaultMessage: `{straight} straight · {slight} slight · no large-angle / {total}`,
                    values: o,
                  }),
            }),
            (0, D.jsx)(c, {
              content: a
                ? (0, D.jsx)(t, {
                    id: `chatgpt.learning_blocks.rutherford_gold_foil.caption.inference.nuclear`,
                    defaultMessage: `Most pass through empty space; rare close approaches are strongly repelled by a tiny, dense positive nucleus`,
                  })
                : (0, D.jsx)(t, {
                    id: `chatgpt.learning_blocks.rutherford_gold_foil.caption.inference.plum`,
                    defaultMessage: `Diffuse positive charge causes only slight deflection and cannot explain backward scattering`,
                  }),
            }),
          ],
        });
      }));
  }))();
}
V();
export { B as Caption, z as Controls, R as Visualization };
//# sourceMappingURL=visualization-26c9e1ac94b6.js.map
