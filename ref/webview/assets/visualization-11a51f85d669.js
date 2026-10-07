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
import { n as p, t as m } from "./learning-block-path-6cee608f096f.js";
import { n as h, t as g } from "./svg-arrow-110061980a04.js";
var _, v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (o(),
      n(),
      s(),
      d(),
      p(),
      h(),
      (_ = i()),
      (v = (e) =>
        Math.max(
          0,
          Math.min(2, e !== void 0 && Number.isFinite(e) ? Math.round(e) : 0),
        )),
      (y = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.endocytosisExocytosis.stage.cargoReady`,
              defaultMessage: `Cargo ready`,
            })
          : t === 1
            ? e.formatMessage({
                id: `learningBlock.endocytosisExocytosis.stage.reshapeOrFuse`,
                defaultMessage: `Reshape or fuse`,
              })
            : e.formatMessage({
                id: `learningBlock.endocytosisExocytosis.stage.transportComplete`,
                defaultMessage: `Transport complete`,
              })),
      (b = (e, t) =>
        t === 0
          ? e.formatMessage({
              id: `learningBlock.endocytosisExocytosis.summary.cargoReadyCompact`,
              defaultMessage: `Outside cargo awaits endocytosis; an internal vesicle awaits exocytosis.`,
            })
          : t === 1
            ? e.formatMessage({
                id: `learningBlock.endocytosisExocytosis.summary.reshapingFusionCompact`,
                defaultMessage: `An inward fold encloses outside cargo; a fusing vesicle opens to the outside.`,
              })
            : e.formatMessage({
                id: `learningBlock.endocytosisExocytosis.summary.transportCompleteCompact`,
                defaultMessage: `Endocytosis forms a vesicle; exocytosis releases its cargo and returns membrane.`,
              })),
      (x = (
        { left: e, right: t, center: n, y: r, cupDepth: i, cupHalfWidth: a },
        o,
      ) =>
        o
          ? `M ${e} ${r} L ${n - a} ${r} C ${n - a * 0.55} ${r} ${n - a * 0.7} ${r + i} ${n} ${r + i} C ${n + a * 0.7} ${r + i} ${n + a * 0.55} ${r} ${n + a} ${r} L ${t} ${r}`
          : `M ${e} ${r} L ${t} ${r}`),
      (S = (e, t, n) =>
        `${x(e, n)} L ${e.right} ${t - 12} Q ${e.right} ${t} ${e.right - 12} ${t} L ${e.left + 12} ${t} Q ${e.left} ${t} ${e.left} ${t - 12} Z`),
      (C = ({ x: e, y: t, scale: n = 1 }) =>
        (0, _.jsxs)(`g`, {
          children: [
            (0, _.jsx)(`circle`, {
              cx: e - 12 * n,
              cy: t + 6 * n,
              r: 7 * n,
              fill: `var(--learning-block-accent)`,
            }),
            (0, _.jsx)(`circle`, {
              cx: e + 11 * n,
              cy: t + 7 * n,
              r: 6 * n,
              fill: `var(--learning-block-accent)`,
            }),
            (0, _.jsx)(`circle`, {
              cx: e,
              cy: t - 8 * n,
              r: 8 * n,
              fill: `var(--learning-block-accent)`,
            }),
          ],
        })),
      (w = ({ x: e, y: t, scale: n = 1 }) =>
        (0, _.jsxs)(`g`, {
          children: [
            (0, _.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 42 * n,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 4 * n,
            }),
            (0, _.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 33 * n,
              fill: `none`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 3 * n,
            }),
            (0, _.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: 37.5 * n,
              fill: `none`,
              stroke: `var(--learning-block-color-companion)`,
              strokeDasharray: `${2 * n} ${6 * n}`,
              strokeWidth: 1.5 * n,
            }),
            (0, _.jsx)(C, { x: e, y: t, scale: n }),
          ],
        })),
      (T = ({ stage: e, isThumbnail: t }) => {
        let n = e === 1,
          r = t ? 240 : 640,
          i = t ? 180 : 248,
          a = t ? 8 : 20,
          o = t ? 4 : 12,
          s = (r - a) / 2,
          c = s / 2,
          l = s + a + s / 2,
          u = t ? 72 : 98,
          d = t ? 7 : 10,
          f = t ? 52 : 73,
          p = t ? 23 : 47,
          h = i - o,
          v = t ? 0.66 : 1,
          y = t ? 0.8 : 1,
          b = {
            left: o,
            right: s - o,
            center: c,
            y: u,
            cupDepth: f,
            cupHalfWidth: p,
          },
          T = {
            left: s + a + o,
            right: r - o,
            center: l,
            y: u,
            cupDepth: f,
            cupHalfWidth: p,
          },
          E = { ...b, y: u + d },
          D = { ...T, y: u + d },
          O = { ...b, y: u + d / 2 },
          k = { ...T, y: u + d / 2 },
          A = t ? 30 : 42,
          j = t ? 30 : 42,
          M = t ? 139 : 187,
          N = t ? 108 : 155,
          P =
            e === 0
              ? {
                  anchor: { x: c, y: A + (t ? 17 : 25) },
                  toward: { x: c, y: u - 7 },
                }
              : e === 1
                ? {
                    anchor: { x: c, y: t ? 25 : 49 },
                    toward: { x: c, y: N - (t ? 14 : 23) },
                  }
                : {
                    anchor: { x: c, y: u + d + 8 },
                    toward: { x: c, y: M - 42 * v - 5 },
                  },
          F =
            e === 0
              ? {
                  anchor: { x: l, y: M - 42 * v - 5 },
                  toward: { x: l, y: u + d + 7 },
                }
              : e === 1
                ? {
                    anchor: { x: l, y: N - (t ? 13 : 21) },
                    toward: { x: l, y: t ? 24 : 48 },
                  }
                : {
                    anchor: { x: l, y: u - 7 },
                    toward: { x: l, y: j + (t ? 18 : 26) },
                  },
          I = Math.hypot(P.toward.x - P.anchor.x, P.toward.y - P.anchor.y),
          L = Math.hypot(F.toward.x - F.anchor.x, F.toward.y - F.anchor.y);
        return (0, _.jsxs)(`svg`, {
          "aria-hidden": `true`,
          className: `h-full w-full`,
          viewBox: `0 0 ${r} ${i}`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            [b, T].map((e) =>
              (0, _.jsx)(
                `rect`,
                {
                  x: e.left,
                  y: o,
                  width: e.right - e.left,
                  height: h - o,
                  rx: t ? 8 : 14,
                  fill: `var(--learning-block-accent-surface)`,
                },
                e.center,
              ),
            ),
            [E, D].map((e) =>
              (0, _.jsx)(
                `path`,
                { d: S(e, h, n), fill: `var(--bg-secondary)` },
                e.center,
              ),
            ),
            [b, T, E, D].map((e) =>
              (0, _.jsx)(
                m,
                {
                  path: x(e, n),
                  color: `var(--learning-block-color-primary)`,
                  strokeWidth: t ? 2.5 : 4,
                },
                `${e.center}-${e.y}`,
              ),
            ),
            [O, k].map((e) =>
              (0, _.jsx)(
                m,
                {
                  path: x(e, n),
                  color: `var(--learning-block-color-companion)`,
                  dashArray: t ? `1 4` : `2 7`,
                  strokeWidth: t ? 1 : 1.5,
                },
                e.center,
              ),
            ),
            e === 0
              ? (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsx)(C, { x: c, y: A, scale: y }),
                    (0, _.jsx)(w, { x: l, y: M, scale: v }),
                  ],
                })
              : null,
            e === 1
              ? (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsx)(C, { x: c, y: N, scale: y }),
                    (0, _.jsx)(C, { x: l, y: N, scale: y }),
                  ],
                })
              : null,
            e === 2
              ? (0, _.jsxs)(_.Fragment, {
                  children: [
                    (0, _.jsx)(w, { x: c, y: M, scale: v }),
                    (0, _.jsx)(C, { x: l, y: j, scale: y }),
                  ],
                })
              : null,
            (0, _.jsx)(g, {
              anchor: P.anchor,
              toward: P.toward,
              size: 1,
              maxLength: I,
              color: `var(--learning-block-color-secondary)`,
              strokeWidth: t ? 2 : 3,
            }),
            (0, _.jsx)(g, {
              anchor: F.anchor,
              toward: F.toward,
              size: 1,
              maxLength: L,
              color: `var(--learning-block-color-secondary)`,
              strokeWidth: t ? 2 : 3,
            }),
          ],
        });
      }),
      (E = () =>
        (0, _.jsxs)(`div`, {
          className: `text-token-text-secondary flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs`,
          children: [
            (0, _.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, _.jsxs)(`span`, {
                  "aria-hidden": `true`,
                  className: `relative inline-block h-3 w-6 shrink-0`,
                  children: [
                    (0, _.jsx)(`span`, {
                      className: `absolute top-0.5 left-0 h-0.5 w-6 rounded-full`,
                      style: {
                        backgroundColor: `var(--learning-block-color-primary)`,
                      },
                    }),
                    (0, _.jsx)(`span`, {
                      className: `absolute bottom-0.5 left-0 h-0.5 w-6 rounded-full`,
                      style: {
                        backgroundColor: `var(--learning-block-color-primary)`,
                      },
                    }),
                  ],
                }),
                (0, _.jsx)(t, {
                  id: `learningBlock.endocytosisExocytosis.label.plasmaMembrane`,
                  defaultMessage: `Plasma membrane`,
                }),
              ],
            }),
            (0, _.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, _.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `inline-block h-2.5 w-2.5 shrink-0 rounded-full`,
                  style: { backgroundColor: `var(--learning-block-accent)` },
                }),
                (0, _.jsx)(t, {
                  id: `learningBlock.endocytosisExocytosis.label.cargo`,
                  defaultMessage: `Cargo`,
                }),
              ],
            }),
            (0, _.jsxs)(`span`, {
              className: `inline-flex items-center gap-1.5`,
              children: [
                (0, _.jsx)(`span`, {
                  "aria-hidden": `true`,
                  className: `inline-block h-3.5 w-3.5 shrink-0 rounded-full border-2`,
                  style: { borderColor: `var(--learning-block-color-primary)` },
                }),
                (0, _.jsx)(t, {
                  id: `learningBlock.endocytosisExocytosis.label.vesicleMembrane`,
                  defaultMessage: `Vesicle membrane`,
                }),
              ],
            }),
          ],
        })),
      (D = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = v(e.stageIndex),
          o = n === `thumbnail`,
          s = i.formatMessage(
            {
              id: `learningBlock.endocytosisExocytosis.visualizationAria`,
              defaultMessage: `Endocytosis and exocytosis comparison, {stage}. {summary} Both are energy-requiring bulk transport.`,
            },
            { stage: y(i, a), summary: b(i, a) },
          );
        return o
          ? (0, _.jsx)(`div`, {
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center`,
              role: `img`,
              "aria-label": s,
              children: (0, _.jsx)(`div`, {
                className: `aspect-[240/180] w-full`,
                children: (0, _.jsx)(T, { stage: a, isThumbnail: !0 }),
              }),
            })
          : (0, _.jsx)(`div`, {
              "data-learning-block-wide-width": `40rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-center justify-center px-6 pb-3`,
              role: `img`,
              "aria-label": s,
              children: (0, _.jsxs)(`div`, {
                className: `flex min-h-0 w-full max-w-[720px] flex-col gap-1.5`,
                children: [
                  (0, _.jsxs)(`div`, {
                    className: `grid grid-cols-2 gap-4 text-center text-xs font-semibold`,
                    children: [
                      (0, _.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.endocytosisExocytosis.label.endocytosisProcess`,
                          defaultMessage: `Endocytosis`,
                        }),
                      }),
                      (0, _.jsx)(`span`, {
                        className: `min-w-0 break-words`,
                        children: (0, _.jsx)(t, {
                          id: `learningBlock.endocytosisExocytosis.label.exocytosisProcess`,
                          defaultMessage: `Exocytosis`,
                        }),
                      }),
                    ],
                  }),
                  (0, _.jsx)(`div`, {
                    className: `text-token-text-secondary text-center text-xs font-semibold`,
                    children: (0, _.jsx)(t, {
                      id: `learningBlock.endocytosisExocytosis.label.extracellular`,
                      defaultMessage: `Extracellular space`,
                    }),
                  }),
                  (0, _.jsx)(`div`, {
                    className: `aspect-[640/248] w-full`,
                    children: (0, _.jsx)(T, { stage: a, isThumbnail: !1 }),
                  }),
                  (0, _.jsx)(`div`, {
                    className: `text-token-text-secondary text-center text-xs font-semibold`,
                    children: (0, _.jsx)(t, {
                      id: `learningBlock.endocytosisExocytosis.label.cytoplasm`,
                      defaultMessage: `Cytoplasm`,
                    }),
                  }),
                  (0, _.jsx)(E, {}),
                ],
              }),
            });
      }),
      (O = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = v(e.stageIndex);
        return (0, _.jsx)(l, {
          screenReaderContent: (0, _.jsx)(t, {
            id: `learningBlock.endocytosisExocytosis.controlsDescription`,
            defaultMessage: `Move the transport-stage slider to compare how cargo and membrane move during endocytosis and exocytosis.`,
          }),
          children: (0, _.jsx)(f, {
            inputs: [
              {
                ariaLabel: i.formatMessage({
                  id: `learningBlock.endocytosisExocytosis.controls.stage`,
                  defaultMessage: `Transport stage`,
                }),
                ariaValueText: y(i, o),
                min: 0,
                max: 2,
                step: 1,
                sliderStyle: `stepped`,
                value: o,
                onChange: (e) =>
                  n(
                    { stageIndex: v(e) },
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = v(e.stageIndex);
        return (0, _.jsxs)(u, {
          reserveLines: 3,
          children: [
            (0, _.jsx)(c, { content: y(t, n), variant: `title` }),
            (0, _.jsx)(c, { content: b(t, n) }),
          ],
        });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-11a51f85d669.js.map
