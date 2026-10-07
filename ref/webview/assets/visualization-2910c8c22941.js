import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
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
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as _,
  i as v,
  n as y,
  o as b,
  r as x,
  t as S,
} from "./model-1bd246abc23b.js";
var C, w, T, E;
function D() {
  return (D = e(() => {
    ((C = `_visualization_180y7_2`),
      (w = `_linkageLens_180y7_7`),
      (T = `_linkageDiagram_180y7_12`),
      (E = { visualization: C, linkageLens: w, linkageDiagram: T }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G;
function K() {
  return (K = e(() => {
    (o(),
      n(),
      s(),
      p(),
      d(),
      h(),
      v(),
      D(),
      (O = i()),
      (k = t({
        example: {
          id: `learningBlock.carbohydrateStructure.example`,
          defaultMessage: `Example`,
        },
        linkage: {
          id: `learningBlock.carbohydrateStructure.linkage`,
          defaultMessage: `Linkage`,
        },
        glucose: {
          id: `learningBlock.carbohydrateStructure.glucose`,
          defaultMessage: `Glucose`,
        },
        maltose: {
          id: `learningBlock.carbohydrateStructure.maltose`,
          defaultMessage: `Maltose`,
        },
        amylose: {
          id: `learningBlock.carbohydrateStructure.amylose`,
          defaultMessage: `Amylose`,
        },
        amylopectin: {
          id: `learningBlock.carbohydrateStructure.amylopectin`,
          defaultMessage: `Amylopectin`,
        },
        glycogen: {
          id: `learningBlock.carbohydrateStructure.glycogen`,
          defaultMessage: `Glycogen`,
        },
        cellulose: {
          id: `learningBlock.carbohydrateStructure.cellulose`,
          defaultMessage: `Cellulose`,
        },
        alpha14: {
          id: `learningBlock.carbohydrateStructure.alpha14`,
          defaultMessage: `α-1,4 backbone`,
        },
        alpha16: {
          id: `learningBlock.carbohydrateStructure.alpha16`,
          defaultMessage: `α-1,6 branch point`,
        },
        beta14: {
          id: `learningBlock.carbohydrateStructure.beta14`,
          defaultMessage: `β-1,4 backbone`,
        },
        mono: {
          id: `learningBlock.carbohydrateStructure.mono`,
          defaultMessage: `monosaccharide · 1 ring`,
        },
        di: {
          id: `learningBlock.carbohydrateStructure.di`,
          defaultMessage: `disaccharide · 2 rings`,
        },
        unbranched: {
          id: `learningBlock.carbohydrateStructure.unbranched`,
          defaultMessage: `polysaccharide · unbranched`,
        },
        branched: {
          id: `learningBlock.carbohydrateStructure.branched`,
          defaultMessage: `polysaccharide · branched`,
        },
        highlyBranched: {
          id: `learningBlock.carbohydrateStructure.highlyBranched`,
          defaultMessage: `polysaccharide · highly branched`,
        },
        aligned: {
          id: `learningBlock.carbohydrateStructure.aligned`,
          defaultMessage: `polysaccharide · aligned chains`,
        },
        linkageDetail: {
          id: `learningBlock.carbohydrateStructure.linkageDetail`,
          defaultMessage: `Glycosidic bridge · {linkage}`,
        },
        captionGlucose: {
          id: `learningBlock.carbohydrateStructure.captionGlucose`,
          defaultMessage: `Glucose is one sugar ring; C1, C4, and C6 can form links`,
        },
        captionMaltose: {
          id: `learningBlock.carbohydrateStructure.captionMaltose`,
          defaultMessage: `Maltose joins two glucose rings with an α-1,4 O bridge`,
        },
        captionAmylose: {
          id: `learningBlock.carbohydrateStructure.captionAmylose`,
          defaultMessage: `Amylose stores glucose in plants as an unbranched α-1,4 chain`,
        },
        captionAmylopectin: {
          id: `learningBlock.carbohydrateStructure.captionAmylopectin`,
          defaultMessage: `Amylopectin stores glucose in plants; occasional α-1,6 links add branches`,
        },
        captionGlycogen: {
          id: `learningBlock.carbohydrateStructure.captionGlycogen`,
          defaultMessage: `Glycogen stores glucose in animals; frequent α-1,6 links create many ends`,
        },
        captionCellulose: {
          id: `learningBlock.carbohydrateStructure.captionCellulose`,
          defaultMessage: `Cellulose uses β-1,4 links; aligned chains strengthen plant cell walls`,
        },
        ariaGlucose: {
          id: `learningBlock.carbohydrateStructure.ariaGlucose`,
          defaultMessage: `Glucose, one sugar ring. Carbon 1, carbon 4, and carbon 6 are labeled as possible linkage positions.`,
        },
        aria14: {
          id: `learningBlock.carbohydrateStructure.aria14`,
          defaultMessage: `{name}, {kind}. The enlarged diagram shows the {linkage} joining carbon 1 of one glucose to carbon 4 of the next through an oxygen bridge.`,
        },
        aria16: {
          id: `learningBlock.carbohydrateStructure.aria16`,
          defaultMessage: `{name}, {kind}. The enlarged diagram shows an alpha-1,6 branch point joining carbon 1 of one glucose to carbon 6 of another through an oxygen bridge.`,
        },
        thumbnailAria: {
          id: `learningBlock.carbohydrateStructure.thumbnailAria`,
          defaultMessage: `{name}, {kind}, shown with its glucose-ring structure.`,
        },
      })),
      (A = f([
        { value: 0, label: `α-1,4` },
        { value: 1, label: `α-1,6` },
        { value: 2, label: `β-1,4` },
      ])),
      (j = (e) => (e === 0 ? k.alpha14 : e === 1 ? k.alpha16 : k.beta14)),
      (M = (e) =>
        e === `glucose`
          ? k.mono
          : e === `maltose`
            ? k.di
            : e === `amylose`
              ? k.unbranched
              : e === `amylopectin`
                ? k.branched
                : e === `glycogen`
                  ? k.highlyBranched
                  : k.aligned),
      (N = (e) =>
        e === `glucose`
          ? k.captionGlucose
          : e === `maltose`
            ? k.captionMaltose
            : e === `amylose`
              ? k.captionAmylose
              : e === `amylopectin`
                ? k.captionAmylopectin
                : e === `glycogen`
                  ? k.captionGlycogen
                  : k.captionCellulose),
      (P = ({ x: e, y: t, radius: n = 14, substituent: r }) => {
        let i = [
            `${e - n},${t}`,
            `${e - n / 2},${t - n * 0.83}`,
            `${e + n / 2},${t - n * 0.83}`,
            `${e + n},${t}`,
            `${e + n / 2},${t + n * 0.83}`,
            `${e - n / 2},${t + n * 0.83}`,
          ].join(` `),
          a = r === `down` ? 1 : -1;
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(`polygon`, {
              points: i,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--learning-block-color-primary)`,
              strokeWidth: 2,
              strokeLinejoin: `round`,
            }),
            r
              ? (0, O.jsx)(g, {
                  from: { x: e - n / 2, y: t + a * n * 0.83 },
                  to: { x: e - n * 0.9, y: t + a * n * 1.5 },
                  color: `var(--learning-block-color-primary)`,
                  strokeWidth: 2,
                })
              : null,
          ],
        });
      }),
      (F = ({ from: e, to: t, accent: n = !1 }) => {
        let r = { x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 },
          i = n
            ? `var(--learning-block-accent)`
            : `var(--learning-block-color-companion)`;
        return (0, O.jsxs)(O.Fragment, {
          children: [
            (0, O.jsx)(g, { from: e, to: r, color: i, strokeWidth: 2 }),
            (0, O.jsx)(g, { from: r, to: t, color: i, strokeWidth: 2 }),
            (0, O.jsx)(`circle`, { cx: r.x, cy: r.y, r: 3, fill: i }),
          ],
        });
      }),
      (I = ({
        startX: e,
        y: t,
        count: n,
        spacing: r = 41,
        radius: i = 14,
        beta: a = !1,
      }) =>
        (0, O.jsxs)(O.Fragment, {
          children: [
            Array.from({ length: n }, (n, o) =>
              (0, O.jsx)(
                P,
                {
                  x: e + o * r,
                  y: t + (a ? 0 : o % 2 == 0 ? 3 : -3),
                  radius: i,
                  substituent: a ? (o % 2 == 0 ? `up` : `down`) : void 0,
                },
                `ring-${o}`,
              ),
            ),
            Array.from({ length: n - 1 }, (n, o) => {
              let s = a ? 0 : o % 2 == 0 ? 3 : -3,
                c = a ? 0 : o % 2 == 0 ? -3 : 3;
              return (0, O.jsx)(
                F,
                {
                  from: { x: e + o * r + i, y: t + s },
                  to: { x: e + (o + 1) * r - i, y: t + c },
                },
                `bridge-${o}`,
              );
            }),
          ],
        })),
      (L = ({ example: e }) =>
        e === `cellulose`
          ? (0, O.jsxs)(O.Fragment, {
              children: [
                (0, O.jsx)(I, { startX: 46, y: 31, count: 10, beta: !0 }),
                (0, O.jsx)(I, { startX: 46, y: 72, count: 10, beta: !0 }),
                (0, O.jsx)(I, { startX: 46, y: 113, count: 10, beta: !0 }),
              ],
            })
          : (0, O.jsxs)(O.Fragment, {
              children: [
                (0, O.jsx)(I, { startX: 46, y: 72, count: 10 }),
                (e === `amylose`
                  ? []
                  : e === `amylopectin`
                    ? [2, 7]
                    : [1, 3, 5, 7, 8]
                ).map((e, t) => {
                  let n = 46 + e * 41,
                    r = t % 2 == 0 ? -1 : 1,
                    i = e % 2 == 0 ? 3 : -3;
                  return (0, O.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, O.jsx)(F, {
                          from: { x: n + 2, y: 72 + i + 13 * r },
                          to: { x: n + 18, y: 72 + 27 * r },
                          accent: !0,
                        }),
                        (0, O.jsx)(P, { x: n + 28, y: 72 + 39 * r }),
                        (0, O.jsx)(F, {
                          from: { x: n + 42, y: 72 + 39 * r },
                          to: { x: n + 56, y: 72 + 39 * r },
                        }),
                        (0, O.jsx)(P, { x: n + 70, y: 72 + 39 * r }),
                      ],
                    },
                    `branch-${e}`,
                  );
                }),
              ],
            })),
      (R = ({ x: e, y: t, radius: n, substituent: r = `up` }) =>
        (0, O.jsx)(P, { x: e, y: t, radius: n, substituent: r })),
      (z = () =>
        (0, O.jsxs)(`div`, {
          className: `relative mx-auto h-[170px] w-full max-w-[420px]`,
          children: [
            (0, O.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 420 190`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, O.jsx)(R, { x: 214, y: 102, radius: 58 }),
                (0, O.jsx)(g, {
                  from: { x: 272, y: 102 },
                  to: { x: 307, y: 128 },
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 2.5,
                }),
                (0, O.jsx)(g, {
                  from: { x: 156, y: 102 },
                  to: { x: 122, y: 123 },
                  color: `var(--learning-block-color-companion)`,
                  strokeWidth: 2.5,
                }),
              ],
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs font-semibold`,
              style: { left: `39%`, top: `12%` },
              children: `C6`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute text-xs font-semibold`,
              style: { left: `68%`, top: `49%` },
              children: `C1`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute text-xs font-semibold`,
              style: { left: `25%`, top: `49%` },
              children: `C4`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: `59%`, top: `29%` },
              children: `O`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: `73%`, top: `67%` },
              children: `OH`,
            }),
          ],
        })),
      (B = () =>
        (0, O.jsxs)(`div`, {
          className: `relative mx-auto h-[170px] w-full max-w-[480px]`,
          children: [
            (0, O.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `absolute inset-0 h-full w-full`,
              viewBox: `0 0 480 190`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, O.jsx)(R, { x: 146, y: 98, radius: 52 }),
                (0, O.jsx)(R, { x: 330, y: 98, radius: 52 }),
                (0, O.jsx)(g, {
                  from: { x: 184, y: 121 },
                  to: { x: 229, y: 110 },
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 3,
                }),
                (0, O.jsx)(g, {
                  from: { x: 247, y: 110 },
                  to: { x: 278, y: 98 },
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 3,
                }),
              ],
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute text-xs font-semibold`,
              style: { left: `40%`, top: `62%` },
              children: `C1`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute text-xs font-semibold`,
              style: { left: `57%`, top: `50%` },
              children: `C4`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute -translate-x-1/2 text-xs font-semibold`,
              style: { left: `50%`, top: `54%` },
              children: `O`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: `29%`, top: `29%` },
              children: `O`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-secondary absolute text-xs`,
              style: { left: `67%`, top: `29%` },
              children: `O`,
            }),
          ],
        })),
      (V = ({ linkage: e, heading: t }) => {
        let n = e === 1,
          r = e === 2,
          i = { x: 125, y: 62 },
          a = n ? { x: 264, y: 72 } : { x: 264, y: 62 },
          o = { x: i.x + 22, y: i.y + (r ? -14 : 14) },
          s = n ? { x: a.x - 28, y: a.y - 47 } : { x: a.x - 31, y: a.y },
          c = { x: (o.x + s.x) / 2, y: (o.y + s.y) / 2 - 5 };
        return (0, O.jsxs)(`div`, {
          className: `${E.linkageLens} border-token-border-light relative mx-auto h-[132px] w-full max-w-[420px] border-t pt-2`,
          children: [
            (0, O.jsx)(`div`, {
              className: `text-token-text-secondary text-center text-xs font-semibold`,
              children: t,
            }),
            (0, O.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `${E.linkageDiagram} absolute inset-x-0 bottom-0 h-[96px] w-full`,
              viewBox: `0 0 390 110`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, O.jsx)(R, { x: i.x, y: i.y, radius: 31 }),
                (0, O.jsx)(R, {
                  x: a.x,
                  y: a.y,
                  radius: 31,
                  substituent: r ? `down` : `up`,
                }),
                (0, O.jsx)(g, {
                  from: o,
                  to: { x: c.x - 10, y: c.y },
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 3,
                }),
                (0, O.jsx)(g, {
                  from: { x: c.x + 10, y: c.y },
                  to: s,
                  color: `var(--learning-block-accent)`,
                  strokeWidth: 3,
                }),
              ],
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute text-xs font-semibold`,
              style: { left: `38%`, bottom: r ? `51px` : `27px` },
              children: `C1`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute text-xs font-semibold`,
              style: { left: `59%`, bottom: n ? `69px` : `43px` },
              children: n ? `C6` : `C4`,
            }),
            (0, O.jsx)(`span`, {
              className: `text-token-text-primary absolute left-1/2 text-xs font-semibold`,
              style: { bottom: n ? `53px` : r ? `51px` : `40px` },
              children: `O`,
            }),
          ],
        });
      }),
      (H = ({ example: e }) =>
        e === `glucose`
          ? (0, O.jsx)(P, { x: 110, y: 70, radius: 42 })
          : e === `maltose`
            ? (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsx)(P, { x: 67, y: 70, radius: 29 }),
                  (0, O.jsx)(P, { x: 153, y: 70, radius: 29 }),
                  (0, O.jsx)(F, {
                    from: { x: 96, y: 70 },
                    to: { x: 124, y: 70 },
                    accent: !0,
                  }),
                ],
              })
            : e === `cellulose`
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(I, {
                      startX: 29,
                      y: 32,
                      count: 6,
                      spacing: 32,
                      radius: 11,
                      beta: !0,
                    }),
                    (0, O.jsx)(I, {
                      startX: 29,
                      y: 70,
                      count: 6,
                      spacing: 32,
                      radius: 11,
                      beta: !0,
                    }),
                    (0, O.jsx)(I, {
                      startX: 29,
                      y: 108,
                      count: 6,
                      spacing: 32,
                      radius: 11,
                      beta: !0,
                    }),
                  ],
                })
              : (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(I, {
                      startX: 29,
                      y: 70,
                      count: 6,
                      spacing: 32,
                      radius: 11,
                    }),
                    (e === `amylose`
                      ? []
                      : e === `amylopectin`
                        ? [1, 4]
                        : [1, 2, 4]
                    ).map((e, t) => {
                      let n = 29 + e * 32,
                        r = t % 2 == 0 ? -1 : 1;
                      return (0, O.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, O.jsx)(F, {
                              from: { x: n, y: 70 + 10 * r },
                              to: { x: n + 13, y: 70 + 22 * r },
                              accent: !0,
                            }),
                            (0, O.jsx)(P, {
                              x: n + 23,
                              y: 70 + 31 * r,
                              radius: 11,
                            }),
                          ],
                        },
                        `thumbnail-branch-${e}`,
                      );
                    }),
                  ],
                })),
      (U = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = _(e.initial_example),
          a = y(i),
          o = t === `thumbnail`,
          s = n.formatMessage(k[i]),
          c = n.formatMessage(M(i)),
          l = n.formatMessage(j(a)),
          u = o
            ? n.formatMessage(k.thumbnailAria, { name: s, kind: c })
            : i === `glucose`
              ? n.formatMessage(k.ariaGlucose)
              : a === 1
                ? n.formatMessage(k.aria16, { name: s, kind: c })
                : n.formatMessage(k.aria14, { name: s, kind: c, linkage: l });
        return (0, O.jsx)(`div`, {
          role: `img`,
          "aria-label": u,
          "data-learning-block-wide-width": `38rem`,
          className: o
            ? `text-token-text-primary h-full w-full p-1`
            : `${E.visualization} text-token-text-primary mx-auto flex h-full w-full max-w-[720px] min-w-0 flex-col px-6 pb-6`,
          children: o
            ? (0, O.jsx)(`svg`, {
                "aria-hidden": `true`,
                className: `h-full w-full`,
                viewBox: `0 0 220 140`,
                preserveAspectRatio: `xMidYMid meet`,
                children: (0, O.jsx)(H, { example: i }),
              })
            : (0, O.jsxs)(O.Fragment, {
                children: [
                  (0, O.jsxs)(`div`, {
                    className: `flex min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-0.5 sm:justify-between`,
                    children: [
                      (0, O.jsx)(`span`, {
                        className: `text-token-text-primary text-xs font-semibold`,
                        children: s,
                      }),
                      (0, O.jsx)(`span`, {
                        className: `text-token-text-secondary text-xs`,
                        children: c,
                      }),
                    ],
                  }),
                  i === `glucose`
                    ? (0, O.jsx)(z, {})
                    : i === `maltose`
                      ? (0, O.jsx)(B, {})
                      : (0, O.jsxs)(O.Fragment, {
                          children: [
                            (0, O.jsx)(`svg`, {
                              "aria-hidden": `true`,
                              className: `mt-2 h-[108px] w-full`,
                              viewBox: `0 0 460 144`,
                              preserveAspectRatio: `xMidYMid meet`,
                              children: (0, O.jsx)(L, { example: i }),
                            }),
                            (0, O.jsx)(V, {
                              linkage: a,
                              heading: n.formatMessage(k.linkageDetail, {
                                linkage: l,
                              }),
                            }),
                          ],
                        }),
                ],
              }),
        });
      }),
      (W = ({ values: e, setValues: t }) => {
        let n = r(),
          i = _(e.initial_example),
          o = y(i);
        return (0, O.jsx)(l, {
          children: (0, O.jsx)(m, {
            inputs: [
              {
                min: 0,
                max: S.length - 1,
                step: 1,
                value: S.indexOf(i),
                ariaLabel: n.formatMessage(k.example),
                options: S.map((e, t) => ({
                  value: t,
                  label: n.formatMessage(k[e]),
                })),
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t(
                    (t) => ({
                      ...t,
                      initial_example: S[Math.round(e)] ?? `amylopectin`,
                    }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                min: 0,
                max: 2,
                step: 1,
                value: o,
                ariaLabel: n.formatMessage(k.linkage),
                options: A.map((e) => ({
                  ...e,
                  ariaLabel: n.formatMessage(j(e.value)),
                })),
                optionLabelFormat: `text`,
                onChange: (e) =>
                  t((t) => {
                    let n = _(t.initial_example);
                    return { ...t, initial_example: x(n, b(e)) };
                  }, a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
              },
            ],
          }),
        });
      }),
      (G = ({ values: e }) => {
        let t = r(),
          n = _(e.initial_example);
        return (0, O.jsx)(u, {
          children: (0, O.jsx)(c, { children: t.formatMessage(N(n)) }),
        });
      }));
  }))();
}
K();
export { G as Caption, W as Controls, U as Visualization };
//# sourceMappingURL=visualization-2910c8c22941.js.map
