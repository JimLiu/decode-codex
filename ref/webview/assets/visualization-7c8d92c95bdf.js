import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
  Nin as r,
  Oin as i,
  Rin as a,
  Ucn as o,
  cfn as s,
  eln as c,
} from "./app-shared-122c56612a72.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { o as h, r as g } from "./input-selector-0899bf1ff342.js";
import { r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { a as y, i as b, n as x, t as S } from "./model-7fc37b4d721d.js";
var C, w, T, E, D, O, k, A, j, M;
function N() {
  return (N = e(() => {
    (u(),
      o(),
      (C = s()),
      i(),
      d(),
      h(),
      _(),
      b(),
      (w = c()),
      (T = t({
        firstBase: {
          id: `learningBlock.codonChart.firstBase`,
          defaultMessage: `1st base`,
        },
        secondBase: {
          id: `learningBlock.codonChart.secondBase`,
          defaultMessage: `2nd base`,
        },
        thirdBase: {
          id: `learningBlock.codonChart.thirdBase`,
          defaultMessage: `3rd base`,
        },
        firstAxis: {
          id: `learningBlock.codonChart.firstAxis`,
          defaultMessage: `1st`,
        },
        thirdAxis: {
          id: `learningBlock.codonChart.thirdAxis`,
          defaultMessage: `3rd`,
        },
        secondAxis: {
          id: `learningBlock.codonChart.secondAxis`,
          defaultMessage: `2nd`,
        },
        stop: { id: `learningBlock.codonChart.stop`, defaultMessage: `Stop` },
        stopSignal: {
          id: `learningBlock.codonChart.stopSignal`,
          defaultMessage: `stop signal`,
        },
        metStart: {
          id: `learningBlock.codonChart.metStart`,
          defaultMessage: `Met/start`,
        },
        tableAria: {
          id: `learningBlock.codonChart.tableAria`,
          defaultMessage: `Complete standard mRNA codon table. First base {firstBase}, second base {secondBase}, and third base {thirdBase} select {codon}, which gives {outcome}.`,
        },
        caption: {
          id: `learningBlock.codonChart.caption`,
          defaultMessage: `{codon} → {outcome} · {choices}`,
        },
      })),
      (E = g([
        { value: 0, label: `U` },
        { value: 1, label: `C` },
        { value: 2, label: `A` },
        { value: 3, label: `G` },
      ])),
      (D = (e, t, n = !1, r = !1) =>
        n
          ? t.formatMessage(T.metStart)
          : e === `Stop`
            ? t.formatMessage(r ? T.stop : T.stopSignal)
            : e),
      (O = (e) =>
        e.reduce((e, t, n) => {
          let r = e.at(-1);
          return (
            r?.outcome === t
              ? (r.length += 1)
              : e.push({ outcome: t, startIndex: n, length: 1 }),
            e
          );
        }, [])),
      (k = ({ values: e, setValues: t }) => {
        let n = a(),
          i = y(e),
          o = (e, n) => {
            let r = S[n];
            r &&
              t(
                (t) => ({ ...t, [e]: r }),
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
          };
        return (0, w.jsx)(p, {
          screenReaderContent: (0, w.jsx)(r, {
            id: `learningBlock.codonChart.controlsDescription`,
            defaultMessage: `Choose the first, second, and third mRNA bases in order. The matching entry in the complete codon table and its amino-acid or stop outcome update together.`,
          }),
          children: (0, w.jsx)(v, {
            inputs: [
              {
                variable: n.formatMessage(T.firstBase),
                variableFormat: `text`,
                min: 0,
                max: 3,
                step: 1,
                value: S.indexOf(i.firstBase),
                options: E,
                ariaLabel: n.formatMessage(T.firstBase),
                ariaValueText: i.firstBase,
                onChange: (e) => o(`first_base`, e),
              },
              {
                variable: n.formatMessage(T.secondBase),
                variableFormat: `text`,
                min: 0,
                max: 3,
                step: 1,
                value: S.indexOf(i.secondBase),
                options: E,
                ariaLabel: n.formatMessage(T.secondBase),
                ariaValueText: i.secondBase,
                onChange: (e) => o(`second_base`, e),
              },
              {
                variable: n.formatMessage(T.thirdBase),
                variableFormat: `text`,
                min: 0,
                max: 3,
                step: 1,
                value: S.indexOf(i.thirdBase),
                options: E,
                ariaLabel: n.formatMessage(T.thirdBase),
                ariaValueText: i.thirdBase,
                onChange: (e) => o(`third_base`, e),
              },
            ],
          }),
        });
      }),
      (A = ({ values: e }) => {
        let t = a(),
          n = y(e),
          r = O(n.outcomes)
            .map(
              ({ outcome: e, startIndex: n, length: r }) =>
                `${S.slice(n, n + r).join(`/`)}:${D(e, t, !1, !0)}`,
            )
            .join(`·`);
        return (0, w.jsx)(m, {
          reserveLines: 1,
          children: (0, w.jsx)(f, {
            content: t.formatMessage(T.caption, {
              codon: n.codon,
              outcome: D(n.outcome, t, n.isStart, !0),
              choices: r,
            }),
          }),
        });
      }),
      (j = ({ firstBase: e, secondBase: t, selectedThirdBase: r }) => {
        let i = a(),
          o = x[`${e}${t}`],
          s = O(o);
        return (0, w.jsxs)(`div`, {
          className: `grid min-h-0 min-w-0 grid-cols-[minmax(0,1fr)_auto] grid-rows-4 items-center gap-x-0.5`,
          children: [
            S.map((i, a) =>
              (0, w.jsx)(
                `span`,
                {
                  "aria-hidden": `true`,
                  className: n(
                    `col-span-2 col-start-1 h-full rounded-sm transition-colors duration-150 motion-reduce:transition-none`,
                    r === i && `bg-[var(--learning-block-accent-surface)]`,
                  ),
                  style: { gridRow: a + 1 },
                },
                `${e}${t}${i}-highlight`,
              ),
            ),
            S.map((i, a) => {
              let o = `${e}${t}${i}`;
              return (0, w.jsx)(
                `span`,
                {
                  className: n(
                    `relative col-start-1 min-w-0 pl-0.5 text-xs font-semibold`,
                    r === i && `text-[var(--learning-block-accent)]`,
                  ),
                  style: { gridRow: a + 1 },
                  children: o,
                },
                o,
              );
            }),
            s.map(({ outcome: a, startIndex: o, length: s }) => {
              let c = e === `A` && t === `U` && o === 3,
                l = r ? S.indexOf(r) : -1,
                u = l >= o && l < o + s;
              return (0, w.jsx)(
                `span`,
                {
                  className: n(
                    `relative col-start-2 min-w-0 border-l border-[var(--border-light)] px-0.5 text-right text-xs`,
                    u && `font-semibold text-[var(--learning-block-accent)]`,
                    !u &&
                      a === `Stop` &&
                      `font-semibold text-[var(--learning-block-accent)]`,
                    !u &&
                      c &&
                      `font-semibold text-[var(--learning-block-color-primary)]`,
                    !u && a !== `Stop` && !c && `text-token-text-secondary`,
                  ),
                  style: { gridRow: `${o + 1} / span ${s}` },
                  children: c ? `Met*` : D(a, i, !1, !0),
                },
                `${e}${t}-${a}-${o}`,
              );
            }),
          ],
        });
      }),
      (M = ({ values: e, presentationMode: t }) => {
        let r = a(),
          i = y(e),
          o = D(i.outcome, r, i.isStart),
          s = r.formatMessage(T.tableAria, {
            firstBase: i.firstBase,
            secondBase: i.secondBase,
            thirdBase: i.thirdBase,
            codon: i.codon,
            outcome: o,
          });
        return t === `thumbnail`
          ? (0, w.jsxs)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `flex h-full w-full flex-col justify-center gap-1 p-1.5`,
              children: [
                (0, w.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `grid min-h-0 flex-1 gap-0.5`,
                  style: {
                    gridTemplateColumns: `5px repeat(4, minmax(0, 1fr))`,
                    gridTemplateRows: `5px repeat(4, minmax(0, 1fr))`,
                  },
                  children: [
                    (0, w.jsx)(`span`, {}),
                    S.map((e) =>
                      (0, w.jsx)(
                        `span`,
                        {
                          className: n(
                            `rounded-sm`,
                            e === i.secondBase
                              ? `bg-[var(--learning-block-accent)]`
                              : `bg-[var(--border-heavy)]`,
                          ),
                        },
                        `thumbnail-second-${e}`,
                      ),
                    ),
                    S.map((e) =>
                      (0, w.jsxs)(
                        C.Fragment,
                        {
                          children: [
                            (0, w.jsx)(`span`, {
                              className: n(
                                `rounded-sm`,
                                e === i.firstBase
                                  ? `bg-[var(--learning-block-accent)]`
                                  : `bg-[var(--border-heavy)]`,
                              ),
                            }),
                            S.map((t) => {
                              let r = e === i.firstBase && t === i.secondBase;
                              return (0, w.jsx)(
                                `span`,
                                {
                                  className: n(
                                    `grid min-h-0 grid-rows-4 gap-px rounded-sm border p-px`,
                                    r
                                      ? `border-[var(--learning-block-accent)] bg-[var(--learning-block-accent-surface)]`
                                      : `border-[var(--border-light)]`,
                                  ),
                                  children: r
                                    ? S.map((e) =>
                                        (0, w.jsx)(
                                          `span`,
                                          {
                                            className: n(
                                              `rounded-sm`,
                                              e === i.thirdBase
                                                ? `bg-[var(--learning-block-accent)]`
                                                : `bg-[var(--border-heavy)]`,
                                            ),
                                          },
                                          `thumbnail-third-${e}`,
                                        ),
                                      )
                                    : null,
                                },
                                `thumbnail-cell-${e}${t}`,
                              );
                            }),
                          ],
                        },
                        `thumbnail-row-${e}`,
                      ),
                    ),
                  ],
                }),
                (0, w.jsxs)(`div`, {
                  "aria-hidden": `true`,
                  className: `flex h-2.5 shrink-0 items-center justify-center gap-1`,
                  children: [
                    (0, w.jsx)(`span`, {
                      className: `flex h-full items-center gap-px`,
                      children: S.slice(0, 3).map((e, t) =>
                        (0, w.jsx)(
                          `span`,
                          {
                            className: n(
                              `h-2 w-1.5 rounded-sm`,
                              t === 2
                                ? `bg-[var(--learning-block-accent)]`
                                : `bg-[var(--learning-block-color-primary)]`,
                            ),
                          },
                          `thumbnail-selected-base-${t}`,
                        ),
                      ),
                    }),
                    (0, w.jsx)(`span`, {
                      className: `h-px w-2 bg-[var(--border-heavy)]`,
                    }),
                    (0, w.jsx)(`span`, {
                      className: n(
                        `h-2 w-4`,
                        i.isStop
                          ? `rounded-sm border-2 border-[var(--learning-block-accent)]`
                          : i.isStart
                            ? `rounded-sm bg-[var(--learning-block-color-primary)]`
                            : `rounded-full bg-[var(--learning-block-accent)]`,
                      ),
                    }),
                  ],
                }),
              ],
            })
          : (0, w.jsx)(`div`, {
              role: `img`,
              "aria-label": s,
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] items-center justify-center px-6 pb-6`,
              style: { height: 320 },
              children: (0, w.jsxs)(`div`, {
                className: `flex h-full min-h-0 w-full flex-col`,
                children: [
                  (0, w.jsxs)(`div`, {
                    "aria-hidden": `true`,
                    className: `grid h-4 w-full items-center border-b border-[var(--border-heavy)] text-center text-xs font-semibold`,
                    style: {
                      gridTemplateColumns: `20px repeat(4, minmax(0, 1fr)) 16px`,
                    },
                    children: [
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-tertiary`,
                        children: r.formatMessage(T.firstAxis),
                      }),
                      S.map((e) =>
                        (0, w.jsxs)(
                          `span`,
                          {
                            className: n(
                              e === i.secondBase
                                ? `text-[var(--learning-block-accent)]`
                                : `text-token-text-secondary`,
                            ),
                            children: [
                              e === i.secondBase
                                ? `${r.formatMessage(T.secondAxis)} `
                                : null,
                              e,
                            ],
                          },
                          e,
                        ),
                      ),
                      (0, w.jsx)(`span`, {
                        className: `text-token-text-tertiary`,
                        children: r.formatMessage(T.thirdAxis),
                      }),
                    ],
                  }),
                  (0, w.jsx)(`div`, {
                    className: `grid min-h-0 flex-1`,
                    style: { gridTemplateRows: `repeat(4, minmax(0, 1fr))` },
                    children: S.map((e) =>
                      (0, w.jsxs)(
                        `div`,
                        {
                          className: `grid min-h-0 border-b border-[var(--border-light)] last:border-b-0`,
                          style: {
                            gridTemplateColumns: `20px repeat(4, minmax(0, 1fr)) 16px`,
                          },
                          children: [
                            (0, w.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: n(
                                `flex items-center justify-center text-xs font-semibold`,
                                e === i.firstBase
                                  ? `text-[var(--learning-block-accent)]`
                                  : `text-token-text-secondary`,
                              ),
                              children: e,
                            }),
                            S.map((t) => {
                              let r = e === i.firstBase && t === i.secondBase;
                              return (0, w.jsx)(
                                `div`,
                                {
                                  className: n(
                                    `grid min-h-0 min-w-0 border-l border-[var(--border-light)]`,
                                    r && `bg-[var(--bg-secondary)]`,
                                  ),
                                  children: (0, w.jsx)(j, {
                                    firstBase: e,
                                    secondBase: t,
                                    selectedThirdBase: r ? i.thirdBase : void 0,
                                  }),
                                },
                                `${e}${t}`,
                              );
                            }),
                            (0, w.jsx)(`span`, {
                              "aria-hidden": `true`,
                              className: `text-token-text-tertiary flex min-h-0 flex-col items-center justify-around border-l border-[var(--border-light)] text-xs`,
                              children: S.map((t) =>
                                (0, w.jsx)(
                                  `span`,
                                  {
                                    className: n(
                                      e === i.firstBase &&
                                        t === i.thirdBase &&
                                        `font-semibold text-[var(--learning-block-accent)]`,
                                    ),
                                    children: t,
                                  },
                                  t,
                                ),
                              ),
                            }),
                          ],
                        },
                        e,
                      ),
                    ),
                  }),
                ],
              }),
            });
      }));
  }))();
}
N();
export {
  A as CodonChartCaption,
  k as CodonChartControls,
  M as CodonChartVisualization,
};
//# sourceMappingURL=visualization-7c8d92c95bdf.js.map
