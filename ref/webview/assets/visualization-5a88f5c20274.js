import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
} from "./model-20fa5aabbc94.js";
var C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    ((C = `_visualGrid_1p9s2_1`),
      (w = `_wellGrid_1p9s2_8`),
      (T = `_reactionWell_1p9s2_16`),
      (E = `_cellPoint_1p9s2_20`),
      (D = `_reactionMark_1p9s2_25`),
      (O = `_tableHeader_1p9s2_30`),
      (k = `_tableRow_1p9s2_34`),
      (A = `_chart_1p9s2_48`),
      (j = {
        visualGrid: C,
        wellGrid: w,
        reactionWell: T,
        cellPoint: E,
        reactionMark: D,
        tableHeader: O,
        tableRow: k,
        chart: A,
      }));
  }))();
}
var N, P, F, I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (l(),
      o(),
      i(),
      u(),
      m(),
      g(),
      v(),
      M(),
      (N = s()),
      (P = t({
        aboLabel: {
          id: `learningBlock.aboRhBloodTyping.aboLabel`,
          defaultMessage: `ABO type`,
        },
        rhLabel: {
          id: `learningBlock.aboRhBloodTyping.rhLabel`,
          defaultMessage: `Rh(D)`,
        },
        rhNegative: {
          id: `learningBlock.aboRhBloodTyping.rhNegative`,
          defaultMessage: `negative`,
        },
        rhPositive: {
          id: `learningBlock.aboRhBloodTyping.rhPositive`,
          defaultMessage: `positive`,
        },
        positiveReaction: {
          id: `learningBlock.aboRhBloodTyping.positiveReaction`,
          defaultMessage: `clumps`,
        },
        negativeReaction: {
          id: `learningBlock.aboRhBloodTyping.negativeReaction`,
          defaultMessage: `smooth`,
        },
        tableLabel: {
          id: `learningBlock.aboRhBloodTyping.tableLabel`,
          defaultMessage: `Eight common ABO/Rh forward-typing patterns`,
        },
        typeHeader: {
          id: `learningBlock.aboRhBloodTyping.typeHeader`,
          defaultMessage: `Type`,
        },
        currentRow: {
          id: `learningBlock.aboRhBloodTyping.currentRow`,
          defaultMessage: `Selected pattern`,
        },
        visualizationAria: {
          id: `learningBlock.aboRhBloodTyping.visualizationAria`,
          defaultMessage: `Forward blood-typing card for {bloodType}. Anti-A {antiA}, anti-B {antiB}, and anti-D {antiD}. The matching row is highlighted in the eight-type chart.`,
        },
        thumbnailAria: {
          id: `learningBlock.aboRhBloodTyping.thumbnailAria`,
          defaultMessage: `Forward blood-typing card for {bloodType}. Anti-A {antiA}, anti-B {antiB}, and anti-D {antiD}.`,
        },
        captionONegative: {
          id: `learningBlock.aboRhBloodTyping.captionONegative`,
          defaultMessage: `No A, B, or D antigens; all three wells stay smooth`,
        },
        captionOPositive: {
          id: `learningBlock.aboRhBloodTyping.captionOPositive`,
          defaultMessage: `D antigen binds anti-D, so red cells clump in that well`,
        },
        captionANegative: {
          id: `learningBlock.aboRhBloodTyping.captionANegative`,
          defaultMessage: `A antigen binds anti-A, so red cells clump in that well`,
        },
        captionAPositive: {
          id: `learningBlock.aboRhBloodTyping.captionAPositive`,
          defaultMessage: `A and D antigens bind their reagents, so red cells clump`,
        },
        captionBNegative: {
          id: `learningBlock.aboRhBloodTyping.captionBNegative`,
          defaultMessage: `B antigen binds anti-B, so red cells clump in that well`,
        },
        captionBPositive: {
          id: `learningBlock.aboRhBloodTyping.captionBPositive`,
          defaultMessage: `B and D antigens bind their reagents, so red cells clump`,
        },
        captionAbNegative: {
          id: `learningBlock.aboRhBloodTyping.captionAbNegative`,
          defaultMessage: `A and B antigens bind their reagents, so red cells clump`,
        },
        captionAbPositive: {
          id: `learningBlock.aboRhBloodTyping.captionAbPositive`,
          defaultMessage: `A, B, and D antigens bind their reagents; all wells clump`,
        },
      })),
      (F = h(b.map((e, t) => ({ label: e, value: t })))),
      (I = [
        [18, 19],
        [38, 18],
        [58, 17],
        [78, 20],
        [26, 37],
        [48, 39],
        [70, 38],
        [17, 58],
        [38, 59],
        [60, 59],
        [80, 57],
        [27, 77],
        [49, 80],
        [72, 78],
      ]),
      (L = [
        [29, 29],
        [37, 25],
        [35, 34],
        [28, 37],
        [66, 34],
        [74, 29],
        [76, 38],
        [68, 42],
        [46, 65],
        [54, 61],
        [58, 69],
        [50, 74],
        [41, 72],
        [43, 62],
      ]),
      (R = [
        [30, 30],
        [70, 30],
        [50, 50],
        [30, 70],
        [70, 70],
      ]),
      (z = [
        [33, 38],
        [42, 32],
        [40, 46],
        [67, 60],
        [58, 56],
      ]),
      (B = ({ positive: e }) =>
        (0, N.jsx)(`span`, {
          "aria-hidden": `true`,
          className: n(
            `mx-auto block border`,
            j.reactionMark,
            e
              ? `rounded-[3px] border-[var(--learning-block-accent)] bg-[var(--learning-block-accent)]`
              : `rounded-full border-[var(--border-heavy)] bg-transparent`,
          ),
        })),
      (V = ({ reagent: e, positive: t }) => {
        let r = a().formatMessage(t ? P.positiveReaction : P.negativeReaction),
          i = t ? L : I;
        return (0, N.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center gap-0.5`,
          "data-reagent": e,
          "data-positive": t ? `true` : `false`,
          children: [
            (0, N.jsx)(`span`, {
              className: `text-token-text-primary text-xs font-semibold`,
              children: e,
            }),
            (0, N.jsx)(`div`, {
              "aria-hidden": `true`,
              className: n(
                `relative aspect-square w-full overflow-hidden rounded-full border transition-colors duration-200 motion-reduce:transition-none`,
                j.reactionWell,
                t
                  ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
                  : `border-[var(--border-light)] bg-[var(--bg-secondary)]`,
              ),
              children: i.map(([e, r], i) =>
                (0, N.jsx)(
                  `span`,
                  {
                    className: n(
                      `absolute block -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--learning-block-color-primary)] bg-[var(--learning-block-color-primary)]`,
                      j.cellPoint,
                    ),
                    style: {
                      left: `${e}%`,
                      top: `${r}%`,
                      opacity: t ? 0.9 : 0.76,
                      transform: `translate(-50%, -50%) scale(${i % 3 == 0 ? 1.08 : 0.88})`,
                    },
                  },
                  `${e}-${r}`,
                ),
              ),
            }),
            (0, N.jsxs)(`span`, {
              className: n(
                `text-xs font-semibold`,
                t
                  ? `text-[var(--learning-block-accent)]`
                  : `text-token-text-secondary`,
              ),
              children: [t ? `+` : `−`, ` `, r],
            }),
          ],
        });
      }),
      (H = ({ state: e }) => {
        let t = a();
        return (0, N.jsxs)(`table`, {
          className: n(`w-full table-fixed border-collapse`, j.chart),
          "aria-label": t.formatMessage(P.tableLabel),
          "data-abo-rh-chart": ``,
          children: [
            (0, N.jsx)(`thead`, {
              children: (0, N.jsxs)(`tr`, {
                className: n(
                  `border-b border-[var(--border-light)]`,
                  j.tableHeader,
                ),
                children: [
                  (0, N.jsx)(`th`, {
                    className: `text-token-text-secondary text-left text-xs font-semibold`,
                    children: t.formatMessage(P.typeHeader),
                  }),
                  (0, N.jsx)(`th`, {
                    className: `text-token-text-secondary text-center text-xs font-semibold`,
                    children: `anti-A`,
                  }),
                  (0, N.jsx)(`th`, {
                    className: `text-token-text-secondary text-center text-xs font-semibold`,
                    children: `anti-B`,
                  }),
                  (0, N.jsx)(`th`, {
                    className: `text-token-text-secondary text-center text-xs font-semibold`,
                    children: `anti-D`,
                  }),
                ],
              }),
            }),
            (0, N.jsx)(`tbody`, {
              children: e.rows.map((n, r) =>
                (0, N.jsx)(
                  U,
                  {
                    row: n,
                    current: r === e.activeRowIndex,
                    currentLabel: t.formatMessage(P.currentRow),
                    positiveLabel: t.formatMessage(P.positiveReaction),
                    negativeLabel: t.formatMessage(P.negativeReaction),
                  },
                  n.bloodType,
                ),
              ),
            }),
          ],
        });
      }),
      (U = ({
        row: e,
        current: t,
        currentLabel: r,
        positiveLabel: i,
        negativeLabel: a,
      }) =>
        (0, N.jsxs)(`tr`, {
          className: n(
            `border-b border-[var(--border-light)] last:border-b-0`,
            j.tableRow,
            t && `bg-[var(--learning-block-accent-surface)]`,
          ),
          "data-blood-type": e.bloodType,
          "data-current": t ? `true` : `false`,
          "aria-current": t ? `true` : void 0,
          children: [
            (0, N.jsxs)(`th`, {
              scope: `row`,
              className: n(
                `pl-1 text-left text-xs font-semibold`,
                t
                  ? `text-[var(--learning-block-accent)]`
                  : `text-token-text-primary`,
              ),
              children: [
                t
                  ? (0, N.jsxs)(`span`, {
                      className: `sr-only`,
                      children: [r, `: `],
                    })
                  : null,
                e.bloodType,
              ],
            }),
            (0, N.jsxs)(`td`, {
              children: [
                (0, N.jsx)(B, { positive: e.antiA }),
                (0, N.jsx)(`span`, {
                  className: `sr-only`,
                  children: e.antiA ? i : a,
                }),
              ],
            }),
            (0, N.jsxs)(`td`, {
              children: [
                (0, N.jsx)(B, { positive: e.antiB }),
                (0, N.jsx)(`span`, {
                  className: `sr-only`,
                  children: e.antiB ? i : a,
                }),
              ],
            }),
            (0, N.jsxs)(`td`, {
              children: [
                (0, N.jsx)(B, { positive: e.antiD }),
                (0, N.jsx)(`span`, {
                  className: `sr-only`,
                  children: e.antiD ? i : a,
                }),
              ],
            }),
          ],
        })),
      (W = ({ values: e, presentationMode: t }) => {
        let r = a(),
          i = x(e),
          o = (e) =>
            r.formatMessage(e ? P.positiveReaction : P.negativeReaction),
          s = r.formatMessage(P.visualizationAria, {
            bloodType: i.initial_blood_type,
            antiA: o(i.antiA),
            antiB: o(i.antiB),
            antiD: o(i.antiD),
          }),
          c = r.formatMessage(P.thumbnailAria, {
            bloodType: i.initial_blood_type,
            antiA: o(i.antiA),
            antiB: o(i.antiB),
            antiD: o(i.antiD),
          });
        return t === `thumbnail`
          ? (0, N.jsxs)(`div`, {
              role: `img`,
              "aria-label": c,
              className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center gap-1 p-1`,
              "data-abo-rh-thumbnail": ``,
              children: [
                (0, N.jsx)(`div`, {
                  className: `grid w-full grid-cols-3 items-center gap-1`,
                  children: [
                    [`A`, i.antiA],
                    [`B`, i.antiB],
                    [`D`, i.antiD],
                  ].map(([e, t]) =>
                    (0, N.jsxs)(
                      `div`,
                      {
                        className: `flex min-w-0 flex-col items-center gap-0.5`,
                        children: [
                          (0, N.jsx)(`span`, {
                            className: `text-token-text-secondary text-xs font-semibold`,
                            children: e,
                          }),
                          (0, N.jsx)(`div`, {
                            className: n(
                              `relative size-5 overflow-hidden rounded-full border`,
                              t
                                ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
                                : `border-[var(--border-light)] bg-[var(--bg-secondary)]`,
                            ),
                            children: (t ? z : R).map(([e, r]) =>
                              (0, N.jsx)(
                                `span`,
                                {
                                  className: n(
                                    `absolute block size-1 -translate-x-1/2 -translate-y-1/2 rounded-full`,
                                    t
                                      ? `bg-[var(--learning-block-accent)]`
                                      : `bg-[var(--learning-block-color-primary)]`,
                                  ),
                                  style: { left: `${e}%`, top: `${r}%` },
                                },
                                `${e}-${r}`,
                              ),
                            ),
                          }),
                        ],
                      },
                      String(e),
                    ),
                  ),
                }),
                (0, N.jsx)(`span`, {
                  className: `text-xs font-semibold text-[var(--learning-block-accent)]`,
                  children: i.initial_blood_type,
                }),
              ],
            })
          : (0, N.jsx)(`div`, {
              role: `group`,
              "aria-label": s,
              "data-learning-block-wide-width": `46rem`,
              className: n(
                `text-token-text-primary mx-auto w-full max-w-[760px] px-6  pb-5`,
              ),
              "data-abo-rh-visualization": ``,
              "data-blood-type": i.initial_blood_type,
              children: (0, N.jsxs)(`div`, {
                className: j.visualGrid,
                children: [
                  (0, N.jsxs)(`div`, {
                    className: j.wellGrid,
                    children: [
                      (0, N.jsx)(V, { reagent: `anti-A`, positive: i.antiA }),
                      (0, N.jsx)(V, { reagent: `anti-B`, positive: i.antiB }),
                      (0, N.jsx)(V, { reagent: `anti-D`, positive: i.antiD }),
                    ],
                  }),
                  (0, N.jsx)(H, { state: i }),
                ],
              }),
            });
      }),
      (G = ({ values: e, setValues: t }) => {
        let n = a(),
          i = x(e),
          o = h([
            { value: 0, label: `−`, ariaLabel: n.formatMessage(P.rhNegative) },
            { value: 1, label: `+`, ariaLabel: n.formatMessage(P.rhPositive) },
          ]),
          s = (e, n) =>
            t(
              { initial_blood_type: y(e, n) },
              c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
        return (0, N.jsx)(f, {
          screenReaderContent: (0, N.jsx)(r, {
            id: `learningBlock.aboRhBloodTyping.controlsDescription`,
            defaultMessage: `Select an ABO phenotype and whether the D antigen is present. The three typing wells and the matching row in the interpretation chart update together.`,
          }),
          children: (0, N.jsx)(_, {
            inputs: [
              {
                variable: `ABO`,
                variableFormat: `text`,
                min: 0,
                max: b.length - 1,
                step: 1,
                value: b.indexOf(i.abo),
                options: F,
                ariaLabel: n.formatMessage(P.aboLabel),
                ariaValueText: i.abo,
                onChange: (e) => {
                  let t = b[e];
                  t && s(t, i.rh);
                },
              },
              {
                variable: n.formatMessage(P.rhLabel),
                variableFormat: `text`,
                min: 0,
                max: S.length - 1,
                step: 1,
                value: S.indexOf(i.rh),
                options: o,
                ariaLabel: n.formatMessage(P.rhLabel),
                ariaValueText: n.formatMessage(
                  i.rh === `+` ? P.rhPositive : P.rhNegative,
                ),
                onChange: (e) => {
                  let t = S[e];
                  t && s(i.abo, t);
                },
              },
            ],
          }),
        });
      }),
      (K = ({ values: e }) => {
        let t = a(),
          n = x(e),
          r = {
            "O-": P.captionONegative,
            "O+": P.captionOPositive,
            "A-": P.captionANegative,
            "A+": P.captionAPositive,
            "B-": P.captionBNegative,
            "B+": P.captionBPositive,
            "AB-": P.captionAbNegative,
            "AB+": P.captionAbPositive,
          }[n.initial_blood_type];
        return (0, N.jsx)(p, {
          reserveLines: 1,
          children: (0, N.jsx)(d, { content: t.formatMessage(r) }),
        });
      }));
  }))();
}
q();
export {
  K as AboRhBloodTypingCaption,
  G as AboRhBloodTypingControls,
  W as AboRhBloodTypingVisualization,
};
//# sourceMappingURL=visualization-5a88f5c20274.js.map
