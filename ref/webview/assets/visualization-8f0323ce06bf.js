import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { a, n as o, r as s, t as c } from "./control-panel-8a714d48e044.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import { o as d, r as f } from "./input-selector-0899bf1ff342.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
var v, y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (n(),
      a(),
      d(),
      m(),
      l(),
      g(),
      (v = i()),
      (y = t({
        precedence: {
          id: `learningBlock.contextFreeGrammarAmbiguity.precedence`,
          defaultMessage: `Precedence`,
        },
        associativity: {
          id: `learningBlock.contextFreeGrammarAmbiguity.associativity`,
          defaultMessage: `Associativity`,
        },
        witness: {
          id: `learningBlock.contextFreeGrammarAmbiguity.witness`,
          defaultMessage: `Witness`,
        },
        grammar: {
          id: `learningBlock.contextFreeGrammarAmbiguity.grammar`,
          defaultMessage: `Grammar`,
        },
        sameYield: {
          id: `learningBlock.contextFreeGrammarAmbiguity.sameYield`,
          defaultMessage: `Same terminal yield`,
        },
        outerProduction: {
          id: `learningBlock.contextFreeGrammarAmbiguity.outerProduction`,
          defaultMessage: `Outer production`,
        },
        nestedExpansion: {
          id: `learningBlock.contextFreeGrammarAmbiguity.nestedExpansion`,
          defaultMessage: `Nested expansion`,
        },
        terminalLeaves: {
          id: `learningBlock.contextFreeGrammarAmbiguity.terminalLeaves`,
          defaultMessage: `Terminal leaves`,
        },
        stageControl: {
          id: `learningBlock.contextFreeGrammarAmbiguity.stageControl`,
          defaultMessage: `Parse-tree expansion stage`,
        },
        outerPrecedenceCaption: {
          id: `learningBlock.contextFreeGrammarAmbiguity.outerPrecedenceCaption`,
          defaultMessage: `Different root productions lead to the same tokens.`,
        },
        outerAssociativityCaption: {
          id: `learningBlock.contextFreeGrammarAmbiguity.outerAssociativityCaption`,
          defaultMessage: `Both roots use subtraction; either child can expand.`,
        },
        nestedCaption: {
          id: `learningBlock.contextFreeGrammarAmbiguity.nestedCaption`,
          defaultMessage: `Opposite recursive branches create different groupings.`,
        },
        completedCaption: {
          id: `learningBlock.contextFreeGrammarAmbiguity.completedCaption`,
          defaultMessage: `Two valid trees share these tokens, so the grammar is ambiguous.`,
        },
        visualAria: {
          id: `learningBlock.contextFreeGrammarAmbiguity.visualAria`,
          defaultMessage: `Two parse trees for {yield}: {left} versus {right}. Current stage: {stage}.`,
        },
        sharedRootAria: {
          id: `learningBlock.contextFreeGrammarAmbiguity.sharedRootAria`,
          defaultMessage: `Two partial parse trees for {yield}. Both roots use subtraction. Current stage: {stage}.`,
        },
      })),
      (b = {
        precedence: {
          grammarLatex: `E\\to E+E\\mid E-E\\mid E\\times E\\mid n`,
          yieldLatex: `2+3\\times4`,
          yieldText: `2 + 3 × 4`,
          outer: [`+`, `\\times`],
          nested: [`\\times`, `+`],
          terminals: [`2`, `3`, `4`],
          groupingLatex: [`2+(3\\times4)`, `(2+3)\\times4`],
          groupingText: [`2 + (3 × 4)`, `(2 + 3) × 4`],
          resultsLatex: `2+(3\\times4)=14\\ne(2+3)\\times4=20`,
        },
        associativity: {
          grammarLatex: `E\\to E+E\\mid E-E\\mid E\\times E\\mid n`,
          yieldLatex: `8-3-2`,
          yieldText: `8 − 3 − 2`,
          outer: [`-`, `-`],
          nested: [`-`, `-`],
          terminals: [`8`, `3`, `2`],
          groupingLatex: [`8-(3-2)`, `(8-3)-2`],
          groupingText: [`8 − (3 − 2)`, `(8 − 3) − 2`],
          resultsLatex: `8-(3-2)=7\\ne(8-3)-2=3`,
        },
      }),
      (x = f([
        { value: 0, label: `` },
        { value: 1, label: `` },
      ])),
      (S = (e) => ({
        example: e.example === `associativity` ? `associativity` : `precedence`,
        step: Number.isFinite(e.step)
          ? Math.min(2, Math.max(0, Math.round(e.step)))
          : 2,
      })),
      (C = ({ from: e, to: t, variant: n, inset: r }) => {
        let i = Math.hypot(t.x - e.x, t.y - e.y),
          a = Math.min(0.35, (r ?? (n === `guideDashed` ? 6 : 8)) / i);
        return (0, v.jsx)(_, {
          from: { x: e.x + (t.x - e.x) * a, y: e.y + (t.y - e.y) * a },
          to: { x: t.x - (t.x - e.x) * a, y: t.y - (t.y - e.y) * a },
          variant: n,
        });
      }),
      (w = ({ latex: e, point: t, emphasized: n = !1 }) =>
        (0, v.jsx)(`span`, {
          className: n
            ? `absolute -translate-x-1/2 -translate-y-1/2 text-xs font-semibold sm:text-lg`
            : `absolute -translate-x-1/2 -translate-y-1/2 text-xs sm:text-lg`,
          style: {
            left: `${(t.x / 300) * 100}%`,
            top: `${(t.y / 170) * 100}%`,
            color: n ? `var(--learning-block-accent)` : `var(--text-primary)`,
          },
          children: (0, v.jsx)(u, { latex: e }),
        })),
      (T = ({ witness: e, side: t, step: n }) => {
        let r = { x: 150, y: 12 },
          i = { x: 64, y: 52 },
          a = { x: 150, y: 52 },
          o = { x: 236, y: 52 },
          s = t === 0 ? o : i,
          c = { x: s.x - 44, y: 94 },
          l = { x: s.x, y: 94 },
          d = { x: s.x + 44, y: 94 },
          f = t === 0 ? i : o,
          p = t === 0 ? [f, c, d] : [c, d, f],
          m =
            n === 0
              ? `E\\to E ${e.outer[t]} E`
              : n === 1
                ? `E\\to E ${e.nested[t]} E`
                : `E\\to n`,
          h = n >= 1 || e.outer[0] !== e.outer[1];
        return (0, v.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col`,
          children: [
            (0, v.jsx)(`div`, {
              className: `text-token-text-secondary min-h-5 text-center text-xs font-semibold`,
              children: h ? (0, v.jsx)(u, { latex: e.groupingLatex[t] }) : null,
            }),
            (0, v.jsxs)(`div`, {
              className: `relative min-h-0 flex-1`,
              children: [
                (0, v.jsxs)(`svg`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-0 h-full w-full`,
                  viewBox: `0 0 300 170`,
                  preserveAspectRatio: `none`,
                  children: [
                    (0, v.jsx)(C, { from: r, to: i, variant: `solidNeutral` }),
                    (0, v.jsx)(C, { from: r, to: a, variant: `solidAccent` }),
                    (0, v.jsx)(C, { from: r, to: o, variant: `solidNeutral` }),
                    n >= 1
                      ? (0, v.jsxs)(v.Fragment, {
                          children: [
                            (0, v.jsx)(C, {
                              from: s,
                              to: c,
                              variant: `solidNeutral`,
                            }),
                            (0, v.jsx)(C, {
                              from: s,
                              to: l,
                              variant: `solidAccent`,
                            }),
                            (0, v.jsx)(C, {
                              from: s,
                              to: d,
                              variant: `solidNeutral`,
                            }),
                          ],
                        })
                      : null,
                    n >= 2
                      ? p.map((e, n) =>
                          (0, v.jsx)(
                            C,
                            {
                              from: e,
                              to: { x: e.x, y: 148 },
                              variant: `guideDashed`,
                            },
                            `${t}-${n}`,
                          ),
                        )
                      : null,
                  ],
                }),
                (0, v.jsx)(w, { latex: `E`, point: r }),
                (0, v.jsx)(w, { latex: `E`, point: i }),
                (0, v.jsx)(w, { latex: e.outer[t], point: a, emphasized: !0 }),
                (0, v.jsx)(w, { latex: `E`, point: o }),
                n >= 1
                  ? (0, v.jsxs)(v.Fragment, {
                      children: [
                        (0, v.jsx)(w, { latex: `E`, point: c }),
                        (0, v.jsx)(w, {
                          latex: e.nested[t],
                          point: l,
                          emphasized: !0,
                        }),
                        (0, v.jsx)(w, { latex: `E`, point: d }),
                      ],
                    })
                  : null,
                n >= 2
                  ? p.map((n, r) =>
                      (0, v.jsx)(
                        w,
                        {
                          latex: e.terminals[r],
                          point: { x: n.x, y: 148 },
                          emphasized: !0,
                        },
                        `${t}-terminal-${r}`,
                      ),
                    )
                  : null,
              ],
            }),
            (0, v.jsx)(`div`, {
              className: `text-token-text-tertiary min-h-4 text-center text-xs`,
              children: (0, v.jsx)(u, { latex: m }),
            }),
          ],
        });
      }),
      (E = ({ operator: e, nestedOperator: t, nestedOnRight: n, step: r }) => {
        let i = { x: 30, y: 4 },
          a = { x: 11, y: 20 },
          o = { x: 30, y: 20 },
          s = { x: 49, y: 20 },
          c = n ? s : a,
          l = { x: c.x - 9, y: 37 },
          u = { x: c.x, y: 37 },
          d = { x: c.x + 9, y: 37 },
          f = n ? [a, l, d] : [l, d, s],
          p = (e, t) =>
            e === `\\times`
              ? (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(_, {
                      from: { x: t.x - 6, y: t.y - 4 },
                      to: { x: t.x + 6, y: t.y + 4 },
                      variant: `solidAccent`,
                    }),
                    (0, v.jsx)(_, {
                      from: { x: t.x - 6, y: t.y + 4 },
                      to: { x: t.x + 6, y: t.y - 4 },
                      variant: `solidAccent`,
                    }),
                  ],
                })
              : (0, v.jsxs)(v.Fragment, {
                  children: [
                    (0, v.jsx)(_, {
                      from: { x: t.x - 7, y: t.y },
                      to: { x: t.x + 7, y: t.y },
                      variant: `solidAccent`,
                    }),
                    e === `+`
                      ? (0, v.jsx)(_, {
                          from: { x: t.x, y: t.y - 5 },
                          to: { x: t.x, y: t.y + 5 },
                          variant: `solidAccent`,
                        })
                      : null,
                  ],
                });
        return (0, v.jsx)(`div`, {
          className: `relative min-w-0 flex-1`,
          style: { height: 60 },
          children: (0, v.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `absolute inset-0 h-full w-full`,
            viewBox: `0 0 60 60`,
            preserveAspectRatio: `none`,
            children: [
              (0, v.jsx)(C, {
                from: i,
                to: a,
                variant: `solidNeutral`,
                inset: 3,
              }),
              (0, v.jsx)(C, {
                from: i,
                to: o,
                variant: `solidNeutral`,
                inset: 3,
              }),
              (0, v.jsx)(C, {
                from: i,
                to: s,
                variant: `solidNeutral`,
                inset: 3,
              }),
              p(e, o),
              r >= 1
                ? (0, v.jsxs)(v.Fragment, {
                    children: [
                      (0, v.jsx)(C, {
                        from: c,
                        to: l,
                        variant: `solidNeutral`,
                        inset: 3,
                      }),
                      (0, v.jsx)(C, {
                        from: c,
                        to: u,
                        variant: `solidNeutral`,
                        inset: 3,
                      }),
                      (0, v.jsx)(C, {
                        from: c,
                        to: d,
                        variant: `solidNeutral`,
                        inset: 3,
                      }),
                      p(t, u),
                    ],
                  })
                : null,
              r >= 2
                ? f.map((e, t) =>
                    (0, v.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, v.jsx)(C, {
                            from: e,
                            to: { x: e.x, y: 56 },
                            variant: `guideDashed`,
                            inset: 2,
                          }),
                          (0, v.jsx)(`circle`, {
                            cx: e.x,
                            cy: 57,
                            r: 2.4,
                            fill: `var(--learning-block-color-primary)`,
                          }),
                        ],
                      },
                      t,
                    ),
                  )
                : null,
            ],
          }),
        });
      }),
      (D = ({ values: e, presentationMode: t }) => {
        let n = r(),
          i = S(e),
          a = b[i.example],
          o =
            i.step === 0
              ? n.formatMessage(y.outerProduction)
              : i.step === 1
                ? n.formatMessage(y.nestedExpansion)
                : n.formatMessage(y.terminalLeaves),
          s =
            i.example === `associativity` && i.step === 0
              ? n.formatMessage(y.sharedRootAria, {
                  yield: a.yieldText,
                  stage: o,
                })
              : n.formatMessage(y.visualAria, {
                  yield: a.yieldText,
                  left: a.groupingText[0],
                  right: a.groupingText[1],
                  stage: o,
                });
        return t === `thumbnail`
          ? (0, v.jsx)(`div`, {
              className: `text-token-text-primary flex w-full flex-col items-center justify-center px-1`,
              style: { height: 68 },
              role: `img`,
              "aria-label": s,
              children: (0, v.jsxs)(`div`, {
                className: `flex w-full min-w-0 items-start gap-2`,
                children: [
                  (0, v.jsx)(E, {
                    operator: a.outer[0],
                    nestedOperator: a.nested[0],
                    nestedOnRight: !0,
                    step: i.step,
                  }),
                  (0, v.jsx)(E, {
                    operator: a.outer[1],
                    nestedOperator: a.nested[1],
                    nestedOnRight: !1,
                    step: i.step,
                  }),
                ],
              }),
            })
          : (0, v.jsx)(`div`, {
              className: `text-token-text-primary mx-auto flex w-full max-w-[720px] px-6 pb-6`,
              style: { height: 276 },
              "data-learning-block-wide-width": `44rem`,
              "data-context-free-grammar-ambiguity-visualization": !0,
              role: `img`,
              "aria-label": s,
              children: (0, v.jsxs)(`div`, {
                className: `flex min-h-0 w-full flex-col`,
                children: [
                  (0, v.jsxs)(`div`, {
                    className: `flex flex-wrap items-baseline justify-center gap-x-2 text-center text-xs`,
                    children: [
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-secondary font-semibold`,
                        children: n.formatMessage(y.grammar),
                      }),
                      (0, v.jsx)(u, { latex: a.grammarLatex }),
                    ],
                  }),
                  (0, v.jsxs)(`div`, {
                    className: `mt-1 flex min-h-0 min-w-0 flex-1 gap-2 sm:gap-7`,
                    children: [
                      (0, v.jsx)(T, { witness: a, side: 0, step: i.step }),
                      (0, v.jsx)(`div`, {
                        className: `bg-token-border-light my-4 w-px shrink-0`,
                      }),
                      (0, v.jsx)(T, { witness: a, side: 1, step: i.step }),
                    ],
                  }),
                  (0, v.jsxs)(`div`, {
                    className: `mt-1 flex flex-wrap items-baseline justify-center gap-x-2 text-center text-xs`,
                    children: [
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-secondary font-semibold`,
                        children: n.formatMessage(y.sameYield),
                      }),
                      (0, v.jsx)(`span`, {
                        className: `text-token-text-primary font-semibold`,
                        children: (0, v.jsx)(u, { latex: a.yieldLatex }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (O = ({ values: e, setValues: t }) => {
        let n = r(),
          i = S(e),
          a = x.map((e, t) => ({
            ...e,
            label: n.formatMessage(t === 0 ? y.precedence : y.associativity),
          })),
          o =
            i.step === 0
              ? n.formatMessage(y.outerProduction)
              : i.step === 1
                ? n.formatMessage(y.nestedExpansion)
                : n.formatMessage(y.terminalLeaves);
        return (0, v.jsx)(s, {
          children: (0, v.jsx)(h, {
            inputs: [
              p(`example`, { min: 0, max: 1, step: 1 }, e, t, {
                variable: ``,
                variableFormat: `text`,
                value: i.example === `precedence` ? 0 : 1,
                options: a,
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage(y.witness),
                mapValue: (e) => (e === 1 ? `associativity` : `precedence`),
              }),
              p(`step`, { min: 0, max: 2, step: 1 }, e, t, {
                value: i.step,
                sliderStyle: `stepped`,
                showValueInput: !1,
                variable: ``,
                ariaLabel: n.formatMessage(y.stageControl),
                ariaValueText: o,
              }),
            ],
          }),
        });
      }),
      (k = ({ values: e }) => {
        let t = r(),
          n = S(e),
          i = b[n.example];
        if (n.step === 2)
          return (0, v.jsxs)(c, {
            reserveLines: 3,
            children: [
              (0, v.jsx)(o, { format: `katex`, children: i.resultsLatex }),
              (0, v.jsx)(o, { children: t.formatMessage(y.completedCaption) }),
            ],
          });
        let a = n.step === 0 ? y.outerProduction : y.nestedExpansion,
          s =
            n.step === 0
              ? n.example === `precedence`
                ? y.outerPrecedenceCaption
                : y.outerAssociativityCaption
              : y.nestedCaption;
        return (0, v.jsxs)(c, {
          reserveLines: 3,
          children: [
            (0, v.jsx)(o, { variant: `title`, children: t.formatMessage(a) }),
            (0, v.jsx)(o, { children: t.formatMessage(s) }),
          ],
        });
      }));
  }))();
}
A();
export { k as Caption, O as Controls, D as Visualization };
//# sourceMappingURL=visualization-8f0323ce06bf.js.map
