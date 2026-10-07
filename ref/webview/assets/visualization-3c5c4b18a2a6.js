import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { o as f, r as p } from "./input-selector-0899bf1ff342.js";
import { n as m, r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
var _, v;
function y() {
  return (y = e(() => {
    ((_ = (e) => ({ candidate: e.candidate === 0 ? 0 : 1 })),
      (v = (e) => {
        let { candidate: t } = _(e),
          n = t === 0 ? `AA` : `Aa`,
          r = t === 0 ? [`A`, `A`] : [`A`, `a`],
          i = [`a`, `a`],
          a = i.flatMap((e) =>
            r.map((t) => ({
              testedAllele: t,
              testerAllele: e,
              genotype: t === `A` ? `Aa` : `aa`,
              phenotype: t === `A` ? `dominant` : `recessive`,
            })),
          ),
          o = a.filter((e) => e.phenotype === `recessive`).length,
          s = a.length - o;
        return {
          testedGenotype: n,
          testedGametes: r,
          testerGametes: i,
          cells: a,
          dominantCount: s,
          recessiveCount: o,
          dominantPercent: (s / a.length) * 100,
          recessivePercent: (o / a.length) * 100,
        };
      }));
  }))();
}
var b, x;
function S() {
  return (S = e(() => {
    ((b = `_standardCell_1qk58_2`), (x = { standardCell: b }));
  }))();
}
var C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (a(),
      (C = o()),
      r(),
      c(),
      f(),
      h(),
      y(),
      S(),
      (w = s()),
      (T = { min: 0, max: 1, step: 1 }),
      (E = ({ values: e, setValues: t }) => {
        let r = i(),
          a = v(e),
          o = p([
            {
              value: 0,
              label: `AA`,
              ariaLabel: r.formatMessage({
                id: `learningBlock.testCross.candidate.option.homozygous`,
                defaultMessage: `AA, homozygous dominant`,
              }),
            },
            {
              value: 1,
              label: `Aa`,
              ariaLabel: r.formatMessage({
                id: `learningBlock.testCross.candidate.option.heterozygous`,
                defaultMessage: `Aa, heterozygous`,
              }),
            },
          ]);
        return (0, w.jsx)(u, {
          screenReaderContent: (0, w.jsx)(n, {
            id: `learningBlock.testCross.controls.description`,
            defaultMessage: `Select a possible genotype for the dominant-phenotype parent. The tester remains homozygous recessive.`,
          }),
          children: (0, w.jsx)(g, {
            inputs: [
              m(`candidate`, T, e, t, {
                options: o,
                value: a.testedGenotype === `AA` ? 0 : 1,
                variable: r.formatMessage({
                  id: `learningBlock.testCross.candidate.label`,
                  defaultMessage: `Tested parent`,
                }),
                ariaLabel: r.formatMessage({
                  id: `learningBlock.testCross.candidate.ariaLabel`,
                  defaultMessage: `Genotype of the dominant-phenotype parent`,
                }),
              }),
            ],
          }),
        });
      }),
      (D = ({ values: e }) => {
        let t = v(e);
        return (0, w.jsx)(d, {
          reserveLines: 1,
          children: (0, w.jsx)(l, {
            content:
              t.testedGenotype === `AA`
                ? (0, w.jsx)(n, {
                    id: `learningBlock.testCross.caption.homozygous`,
                    defaultMessage: `AA × aa: {dominant, number, percent} Aa (dominant) expected; a small all-dominant sample cannot prove AA`,
                    values: { dominant: t.dominantPercent / 100 },
                  })
                : (0, w.jsx)(n, {
                    id: `learningBlock.testCross.caption.heterozygous`,
                    defaultMessage: `Aa × aa: expected 1:1 — {dominant, number, percent} Aa (dominant), {recessive, number, percent} aa (recessive); any aa proves the parent is Aa`,
                    values: {
                      dominant: t.dominantPercent / 100,
                      recessive: t.recessivePercent / 100,
                    },
                  }),
          }),
        });
      }),
      (O = ({ values: e, presentationMode: r }) => {
        let a = i(),
          o = v(e),
          s = r === `thumbnail`,
          c = a.formatMessage(
            {
              id: `learningBlock.testCross.visualization.ariaLabel`,
              defaultMessage: `Test cross of a dominant-phenotype {testedGenotype} parent with an aa tester. Tested-parent gametes are {firstGamete} and {secondGamete}; both tester gametes are a. Expected offspring are {dominantCount, number, integer} of {totalCount, number, integer} Aa with the dominant phenotype and {recessiveCount, number, integer} of {totalCount, number, integer} aa with the recessive phenotype.`,
            },
            {
              testedGenotype: o.testedGenotype,
              firstGamete: o.testedGametes[0],
              secondGamete: o.testedGametes[1],
              dominantCount: o.dominantCount,
              recessiveCount: o.recessiveCount,
              totalCount: o.cells.length,
            },
          );
        return s
          ? (0, w.jsx)(`div`, {
              className: `text-token-text-primary flex h-full w-full items-center justify-center p-1`,
              role: `img`,
              "aria-label": c,
              children: (0, w.jsxs)(`div`, {
                className: `grid gap-0.5 text-center text-xs leading-none font-semibold`,
                style: {
                  gridTemplateColumns: `12px repeat(2, 25px)`,
                  gridTemplateRows: `14px repeat(2, 20px)`,
                },
                children: [
                  (0, w.jsx)(`div`, {}),
                  o.testedGametes.map((e, t) =>
                    (0, w.jsx)(
                      `div`,
                      {
                        className: `bg-token-bg-secondary flex items-center justify-center rounded-sm`,
                        children: e,
                      },
                      `thumb-column-${t}`,
                    ),
                  ),
                  o.testerGametes.map((e, n) =>
                    (0, w.jsxs)(
                      C.Fragment,
                      {
                        children: [
                          (0, w.jsx)(`div`, {
                            className: `bg-token-bg-secondary flex items-center justify-center rounded-sm`,
                            children: e,
                          }),
                          o.cells.slice(n * 2, n * 2 + 2).map((e, r) =>
                            (0, w.jsx)(
                              `div`,
                              {
                                className: t(
                                  `flex items-center justify-center rounded-sm`,
                                  e.phenotype === `recessive`
                                    ? `bg-[color-mix(in_srgb,var(--learning-block-color-companion)_18%,transparent)]`
                                    : `bg-[var(--learning-block-accent-surface)]`,
                                ),
                                children: (0, w.jsx)(`span`, {
                                  "aria-hidden": `true`,
                                  className: t(
                                    `size-2.5 rounded-full`,
                                    e.phenotype === `recessive`
                                      ? `border-2 border-[var(--learning-block-color-companion)]`
                                      : `bg-[var(--learning-block-accent)]`,
                                  ),
                                }),
                              },
                              `thumb-cell-${n}-${r}`,
                            ),
                          ),
                        ],
                      },
                      `thumb-row-${n}`,
                    ),
                  ),
                ],
              }),
            })
          : (0, w.jsx)(`div`, {
              "data-learning-block-wide-width": `42rem`,
              className: `text-token-text-primary flex h-full min-h-0 w-full items-end justify-center px-6 pb-6`,
              role: `img`,
              "aria-label": c,
              children: (0, w.jsxs)(`div`, {
                className: `grid w-full max-w-[560px] items-stretch gap-2`,
                style: {
                  gridTemplateColumns: `64px repeat(2, minmax(0, 1fr))`,
                },
                children: [
                  (0, w.jsx)(`div`, {}),
                  (0, w.jsx)(`div`, {
                    className: `text-token-text-secondary col-span-2 flex min-h-6 items-center justify-center text-center text-xs font-semibold`,
                    children: (0, w.jsx)(n, {
                      id: `learningBlock.testCross.visualization.testedGametes`,
                      defaultMessage: `Tested-parent gametes`,
                    }),
                  }),
                  (0, w.jsx)(`div`, {
                    className: `text-token-text-secondary flex items-center justify-center pe-1 text-center text-xs leading-4`,
                    children: (0, w.jsx)(n, {
                      id: `learningBlock.testCross.visualization.testerGametes`,
                      defaultMessage: `aa tester`,
                    }),
                  }),
                  o.testedGametes.map((e, t) =>
                    (0, w.jsx)(
                      `div`,
                      {
                        className: `bg-token-bg-secondary flex min-h-10 items-center justify-center rounded-md text-lg font-semibold`,
                        children: e,
                      },
                      `column-${t}`,
                    ),
                  ),
                  o.testerGametes.map((e, r) =>
                    (0, w.jsxs)(
                      C.Fragment,
                      {
                        children: [
                          (0, w.jsx)(`div`, {
                            className: `${x.standardCell} bg-token-bg-secondary flex min-h-16 items-center justify-center rounded-md text-lg font-semibold`,
                            children: e,
                          }),
                          o.cells.slice(r * 2, r * 2 + 2).map((e, i) =>
                            (0, w.jsxs)(
                              `div`,
                              {
                                className: t(
                                  x.standardCell,
                                  `flex min-h-16 flex-col items-center justify-center rounded-md px-2 text-center`,
                                  e.phenotype === `recessive`
                                    ? `bg-[color-mix(in_srgb,var(--learning-block-color-companion)_18%,transparent)]`
                                    : `bg-[var(--learning-block-accent-surface)]`,
                                ),
                                children: [
                                  (0, w.jsx)(`div`, {
                                    className: `text-lg font-semibold`,
                                    children: e.genotype,
                                  }),
                                  (0, w.jsx)(`div`, {
                                    className: `text-token-text-secondary text-xs`,
                                    children:
                                      e.phenotype === `dominant`
                                        ? (0, w.jsx)(n, {
                                            id: `learningBlock.testCross.visualization.cell.dominant`,
                                            defaultMessage: `dominant`,
                                          })
                                        : (0, w.jsx)(n, {
                                            id: `learningBlock.testCross.visualization.cell.recessive`,
                                            defaultMessage: `recessive`,
                                          }),
                                  }),
                                ],
                              },
                              `cell-${r}-${i}`,
                            ),
                          ),
                        ],
                      },
                      `row-${r}`,
                    ),
                  ),
                ],
              }),
            });
      }));
  }))();
}
k();
export { D as Caption, E as Controls, O as Visualization };
//# sourceMappingURL=visualization-3c5c4b18a2a6.js.map
