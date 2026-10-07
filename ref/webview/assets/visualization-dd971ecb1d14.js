import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as l, n as u, t as d } from "./control-panel-8a714d48e044.js";
import { n as f, r as p, t as m } from "./button-a9047f567576.js";
import {
  a as h,
  c as g,
  i as _,
  n as v,
  r as y,
  s as b,
  t as x,
} from "./model-6241f4281c6f.js";
var S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (c(),
      (S = t(a())),
      r(),
      p(),
      l(),
      b(),
      (C = o()),
      (w = ({ label: e, value: t, options: n, onCommit: r }) => {
        "use forget";
        return (0, C.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          role: `group`,
          "aria-label": e,
          children: [
            (0, C.jsx)(`div`, {
              className: `text-token-text-secondary text-[10px] font-medium tracking-[0.08em] uppercase`,
              children: e,
            }),
            (0, C.jsx)(`div`, {
              className: `flex flex-wrap gap-1`,
              children: n.map((e) => {
                let n = e === t;
                return (0, C.jsx)(
                  `button`,
                  {
                    type: `button`,
                    "aria-pressed": n,
                    className: [
                      `cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors`,
                      n
                        ? `bg-token-text-primary text-token-bg-primary border-transparent`
                        : `border-token-border-heavy text-token-text-secondary hover:text-token-text-primary`,
                    ].join(` `),
                    onClick: () => r(e),
                    children: e,
                  },
                  e,
                );
              }),
            }),
          ],
        });
      }),
      (T = ({ values: e }) =>
        (0, C.jsx)(d, { children: (0, C.jsx)(u, { content: _(e) }) })),
      (E = ({ label: e, value: t, onCommit: n }) =>
        (0, C.jsx)(w, {
          label: e,
          value: t,
          options: x,
          onCommit: (e) => n(e),
        })),
      (D = ({ label: e, value: t, onCommit: n }) =>
        (0, C.jsx)(w, {
          label: e,
          value: t,
          options: v,
          onCommit: (e) => n(e),
        })),
      (O = ({ label: e, value: t }) =>
        (0, C.jsxs)(`div`, {
          className: `border-token-border-heavy bg-token-bg-secondary rounded-xl border px-3 py-2`,
          children: [
            (0, C.jsx)(`div`, {
              className: `text-token-text-secondary text-[9px] font-medium tracking-[0.04em]`,
              children: e,
            }),
            (0, C.jsx)(`div`, {
              className: `text-token-text-primary mt-1 text-sm font-medium`,
              children: t,
            }),
          ],
        })),
      (k = 0.22),
      (A = ({ values: e, setValues: t }) => {
        "use forget";
        let r = i(),
          a = g(e),
          [o, c] = S.useState(`idle`),
          l = S.useRef(0),
          u = r.formatMessage({
            id: `learningBlock.punnettSquare.parentOneGenotypeLabel`,
            defaultMessage: `Parent 1 genotype`,
          }),
          d = r.formatMessage({
            id: `learningBlock.punnettSquare.parentTwoGenotypeLabel`,
            defaultMessage: `Parent 2 genotype`,
          }),
          p = r.formatMessage({
            id: `learningBlock.punnettSquare.copyLabel`,
            defaultMessage: `Copy Punnett square`,
          }),
          _ = r.formatMessage({
            id: `learningBlock.punnettSquare.copiedLabel`,
            defaultMessage: `Copied`,
          }),
          v = r.formatMessage({
            id: `learningBlock.punnettSquare.copyUnavailableLabel`,
            defaultMessage: `Copy unavailable`,
          });
        S.useEffect(() => {
          ((l.current += 1), c(`idle`));
        }, [a.parentOne, a.parentTwo]);
        let y = (e) => {
            S.startTransition(() => {
              t(
                (t) => g({ ...t, ...e }),
                s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          b = async () => {
            let e = l.current + 1;
            l.current = e;
            let t = h(a),
              n = (t) => {
                l.current === e && c(t);
              };
            try {
              if (navigator.clipboard?.writeText) {
                (await navigator.clipboard.writeText(t), n(`copied`));
                return;
              }
            } catch {}
            let r = document.createElement(`textarea`);
            ((r.value = t),
              r.setAttribute(`readonly`, ``),
              (r.style.position = `fixed`),
              (r.style.opacity = `0`),
              document.body.append(r),
              r.select());
            let i = document.execCommand(`copy`);
            (r.remove(), n(i ? `copied` : `unavailable`));
          };
        return (0, C.jsxs)(C.Fragment, {
          children: [
            (0, C.jsxs)(`div`, {
              className: `mt-auto flex flex-col gap-4`,
              children: [
                (0, C.jsx)(E, {
                  label: u,
                  value: a.parentOne,
                  onCommit: (e) => y({ parentOne: e }),
                }),
                (0, C.jsx)(D, {
                  label: d,
                  value: a.parentTwo,
                  onCommit: (e) => y({ parentTwo: e }),
                }),
                (0, C.jsx)(f, {
                  columns: 1,
                  children: (0, C.jsx)(m, {
                    "aria-label": p,
                    onClick: () => {
                      b();
                    },
                    children: o === `copied` ? _ : o === `unavailable` ? v : p,
                  }),
                }),
                (0, C.jsx)(`div`, {
                  className: `sr-only`,
                  role: `status`,
                  "aria-live": `polite`,
                  children: o === `copied` ? _ : o === `unavailable` ? v : null,
                }),
              ],
            }),
            (0, C.jsx)(`div`, {
              className: `sr-only`,
              children: (0, C.jsx)(n, {
                id: `learningBlock.punnettSquare.controlsDescription`,
                defaultMessage: `Select parent genotypes to update the Punnett square and the offspring outcome probabilities.`,
              }),
            }),
          ],
        });
      }),
      (j = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = (e) =>
            n.formatNumber(e, { style: `percent`, maximumFractionDigits: 1 }),
          a = S.useDeferredValue(e),
          o = g(a),
          s = t === `thumbnail`,
          c = S.useMemo(() => y(o), [o.parentOne, o.parentTwo]),
          l = n.formatMessage(
            {
              id: `learningBlock.punnettSquare.ariaIntro`,
              defaultMessage: `{parentOne} by {parentTwo} Punnett square.`,
            },
            { parentOne: o.parentOne, parentTwo: o.parentTwo },
          ),
          u = c.outcomes.map((e) => {
            let t = r(e.probability);
            return n.formatMessage(
              {
                id: `learningBlock.punnettSquare.ariaOutcome`,
                defaultMessage: `{genotype} appears {count} of 4 cells, or {probability}.`,
              },
              { genotype: e.genotype, count: e.count, probability: t },
            );
          }),
          d = c.isMixedGeneCross
            ? null
            : n.formatMessage(
                {
                  id: `learningBlock.punnettSquare.ariaPhenotypeSummary`,
                  defaultMessage: `Dominant phenotype {dominantProbability}. Recessive phenotype {recessiveProbability}.`,
                },
                {
                  dominantProbability: r(c.dominantPhenotypeProbability ?? 0),
                  recessiveProbability: r(c.recessivePhenotypeProbability ?? 0),
                },
              ),
          f = [l, ...u, d].filter(Boolean).join(` `),
          p = (0, C.jsxs)(`div`, {
            className: `text-token-text-primary w-full max-w-[340px]`,
            role: `img`,
            "aria-label": f,
            children: [
              (0, C.jsxs)(`div`, {
                className: `mb-3 flex items-center justify-between gap-3`,
                children: [
                  (0, C.jsx)(`div`, {
                    className: `text-token-text-secondary text-[10px] font-medium tracking-[0.08em] uppercase`,
                    children: n.formatMessage({
                      id: `learningBlock.punnettSquare.gridTitle`,
                      defaultMessage: `Punnett Square`,
                    }),
                  }),
                  (0, C.jsxs)(`div`, {
                    className: `border-token-border-heavy rounded-full border px-3 py-1 font-mono text-[11px]`,
                    children: [o.parentOne, ` x `, o.parentTwo],
                  }),
                ],
              }),
              (0, C.jsxs)(`div`, {
                className: `grid grid-cols-[52px_repeat(2,minmax(0,1fr))] gap-2`,
                children: [
                  (0, C.jsx)(`div`, {
                    className: `border-token-border-heavy bg-token-bg-secondary rounded-xl border border-dashed`,
                  }),
                  c.parentOneGametes.map((e, t) =>
                    (0, C.jsx)(
                      `div`,
                      {
                        className: `border-token-border-heavy flex min-h-12 items-center justify-center rounded-xl border bg-[color-mix(in_srgb,var(--learning-block-color-primary)_18%,transparent)] font-mono text-lg font-semibold`,
                        children: e,
                      },
                      `column-${t}`,
                    ),
                  ),
                  c.parentTwoGametes.map((e, t) =>
                    (0, C.jsxs)(
                      S.Fragment,
                      {
                        children: [
                          (0, C.jsx)(`div`, {
                            className: `border-token-border-heavy flex min-h-12 items-center justify-center rounded-xl border bg-[color-mix(in_srgb,var(--learning-block-color-companion)_18%,transparent)] font-mono text-lg font-semibold`,
                            children: e,
                          }),
                          c.cells.slice(t * 2, t * 2 + 2).map((e, n) =>
                            (0, C.jsx)(
                              `div`,
                              {
                                className: `border-token-border-heavy bg-token-bg-secondary flex min-h-12 items-center justify-center rounded-xl border font-mono text-lg font-semibold`,
                                children: e.genotype,
                              },
                              `${t}-${n}`,
                            ),
                          ),
                        ],
                      },
                      `row-${t}`,
                    ),
                  ),
                ],
              }),
              (0, C.jsx)(`div`, {
                className: `mt-3 grid grid-cols-2 gap-2`,
                children: c.outcomes.map((e) =>
                  (0, C.jsx)(
                    O,
                    {
                      label: e.genotype,
                      value: `${e.count}/4 · ${r(e.probability)}`,
                    },
                    e.genotype,
                  ),
                ),
              }),
              c.isMixedGeneCross
                ? null
                : (0, C.jsxs)(`div`, {
                    className: `border-token-border-heavy bg-token-bg-secondary mt-3 rounded-xl border px-3 py-2`,
                    children: [
                      (0, C.jsx)(`div`, {
                        className: `text-token-text-secondary text-[9px] font-medium tracking-[0.08em] uppercase`,
                        children: n.formatMessage({
                          id: `learningBlock.punnettSquare.phenotypesHeading`,
                          defaultMessage: `Phenotypes`,
                        }),
                      }),
                      (0, C.jsx)(`div`, {
                        className: `text-token-text-primary mt-1 text-sm leading-tight`,
                        children: n.formatMessage(
                          {
                            id: `learningBlock.punnettSquare.visiblePhenotypeSummary`,
                            defaultMessage: `{geneSymbol} is dominant in {dominantProbability} of the square, while the recessive phenotype appears in {recessiveProbability}.`,
                          },
                          {
                            geneSymbol: c.geneSymbol,
                            dominantProbability: r(
                              c.dominantPhenotypeProbability ?? 0,
                            ),
                            recessiveProbability: r(
                              c.recessivePhenotypeProbability ?? 0,
                            ),
                          },
                        ),
                      }),
                    ],
                  }),
            ],
          });
        return s
          ? (0, C.jsx)(`div`, {
              className: `relative flex h-full w-full items-center justify-center overflow-hidden p-1`,
              children: (0, C.jsx)(`div`, {
                className: `absolute top-1/2 left-1/2 w-[340px] max-w-none`,
                style: {
                  transform: `translate(-50%, -50%) scale(${k})`,
                  transformOrigin: `center center`,
                },
                children: p,
              }),
            })
          : (0, C.jsx)(`div`, {
              className: `learning-block-wide-safe-spacing flex h-full w-full items-center justify-center p-4`,
              children: p,
            });
      }));
  }))();
}
M();
export {
  T as PunnettSquareCaption,
  A as PunnettSquareControls,
  j as PunnettSquareVisualization,
};
//# sourceMappingURL=visualization-dd971ecb1d14.js.map
