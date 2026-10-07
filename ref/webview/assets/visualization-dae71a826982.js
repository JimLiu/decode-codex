import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { Oin as t, Rin as n, eln as r } from "./app-shared-122c56612a72.js";
import {
  a as i,
  n as a,
  r as o,
  t as s,
} from "./control-panel-8a714d48e044.js";
import { n as c, t as l } from "./learning-block-katex-c3eca68090f3.js";
import { o as u, r as d } from "./input-selector-0899bf1ff342.js";
import { n as f, r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { i as h, r as g } from "./learning-block-stroke-9948196f3e51.js";
import { i as _, n as v, r as y, t as b } from "./model-1cc997c09d9b.js";
var x, S, C, w, T, E, D, O, k, A, j;
function M() {
  return (M = e(() => {
    (t(),
      i(),
      u(),
      p(),
      c(),
      h(),
      y(),
      (x = r()),
      (S = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.stage.molecular`,
              defaultMessage: `Molecular equation`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.stage.complete`,
              defaultMessage: `Complete ionic equation`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.stage.cancel`,
              defaultMessage: `Cancel spectator ions`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.stage.net`,
              defaultMessage: `Net ionic equation`,
            });
        }
      }),
      (C = (e, t) => {
        switch (t) {
          case `barium-sulfate-precipitation`:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.example.barium`,
              defaultMessage: `BaSO₄`,
            });
          case `strong-acid-base-neutralization`:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.example.neutralization`,
              defaultMessage: `H⁺ + OH⁻`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.example.silver`,
              defaultMessage: `AgCl`,
            });
        }
      }),
      (w = (e, t) => e.formatList(t, { type: `conjunction` })),
      (T = (e, t) =>
        `${e.map((e) => e.plain).join(` + `)} → ${t.map((e) => e.plain).join(` + `)}`),
      (E = (e, t) => {
        switch (t) {
          case 0:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.captionTitle.molecular`,
              defaultMessage: `Molecular`,
            });
          case 1:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.captionTitle.complete`,
              defaultMessage: `Complete ionic`,
            });
          case 2:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.captionTitle.cancel`,
              defaultMessage: `Spectator cancellation`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.netIonicEquations.captionTitle.net`,
              defaultMessage: `Net ionic`,
            });
        }
      }),
      (D = ({ cancel: e, highlightReactants: t, ions: n }) =>
        (0, x.jsx)(`span`, {
          className: `flex flex-wrap items-center justify-center gap-x-1 gap-y-0.5`,
          children: n.map((n, r) =>
            (0, x.jsxs)(
              `span`,
              {
                className: `flex items-center gap-1`,
                children: [
                  r > 0
                    ? (0, x.jsx)(`span`, {
                        "aria-hidden": !0,
                        className: `text-token-text-tertiary text-xs`,
                        children: `+`,
                      })
                    : null,
                  (0, x.jsxs)(`span`, {
                    className: `relative rounded-md px-1 py-0.5 ${e && n.spectator ? `text-token-text-tertiary opacity-65` : t && !n.spectator ? `text-token-text-primary bg-[var(--learning-block-accent-surface)]` : `text-token-text-primary`}`,
                    children: [
                      (0, x.jsx)(l, { latex: n.latex }),
                      e && n.spectator
                        ? (0, x.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `absolute inset-x-0.5 top-1/2 h-px -rotate-6 bg-[var(--text-tertiary)]`,
                          })
                        : null,
                    ],
                  }),
                ],
              },
              `${n.plain}-${r}`,
            ),
          ),
        })),
      (O = ({ active: e, children: t, index: n }) =>
        (0, x.jsxs)(`span`, {
          className: `flex items-center gap-1.5 text-xs ${e ? `text-token-text-primary font-semibold` : `text-token-text-secondary`}`,
          children: [
            (0, x.jsx)(`span`, {
              className: `grid size-4 place-items-center rounded-full text-xs ${e ? `bg-[var(--learning-block-accent)] text-white` : `border border-[var(--border-light)]`}`,
              children: n,
            }),
            t,
          ],
        })),
      (k = ({ values: e, presentationMode: t = `standard` }) => {
        let r = n(),
          { reaction: i, reactionExample: a, step: o } = v(e),
          s = t === `thumbnail`,
          c = S(r, o),
          u = i.molecular
            .replace(/^\\mathrm\{/, ``)
            .replace(/\}$/, ``)
            .split(` \\rightarrow `),
          d =
            o === 0
              ? i.molecularPlain
              : o === 3
                ? i.netPlain
                : T(i.completeLeft, i.completeRight),
          f =
            o >= 2
              ? w(r, i.spectators)
              : r.formatMessage({
                  id: `learningBlock.netIonicEquations.visual.spectatorsPending`,
                  defaultMessage: `not yet identified`,
                }),
          p = r.formatMessage(
            {
              id: `learningBlock.netIonicEquations.visual.aria`,
              defaultMessage: `{example}. {stage}. Equation: {equation}. Spectator ions: {spectators}.`,
            },
            { equation: d, example: C(r, a), spectators: f, stage: c },
          );
        return s
          ? (0, x.jsx)(`div`, {
              "aria-label": p,
              className: `flex h-[80px] w-full items-center justify-center`,
              role: `img`,
              children: (0, x.jsxs)(`svg`, {
                "aria-hidden": !0,
                className: `size-[72px]`,
                viewBox: `0 0 72 72`,
                children: [
                  (0, x.jsx)(`circle`, {
                    cx: `13`,
                    cy: `40`,
                    fill: `var(--learning-block-accent)`,
                    r: `7`,
                  }),
                  (0, x.jsx)(`circle`, {
                    cx: `29`,
                    cy: `40`,
                    fill: `var(--learning-block-color-secondary)`,
                    r: `7`,
                  }),
                  (0, x.jsx)(g, {
                    color:
                      o >= 2
                        ? `var(--learning-block-accent)`
                        : `var(--text-secondary)`,
                    from: { x: 38, y: 40 },
                    to: { x: 50, y: 40 },
                    variant: `roundedArrowAccent`,
                  }),
                  (0, x.jsx)(`circle`, {
                    cx: `58`,
                    cy: `37`,
                    fill: `var(--learning-block-accent)`,
                    r: `6`,
                  }),
                  (0, x.jsx)(`circle`, {
                    cx: `62`,
                    cy: `43`,
                    fill: `var(--learning-block-color-secondary)`,
                    r: `6`,
                  }),
                  o >= 2
                    ? (0, x.jsxs)(x.Fragment, {
                        children: [
                          (0, x.jsx)(`circle`, {
                            cx: `22`,
                            cy: `18`,
                            fill: `var(--text-tertiary)`,
                            r: `3`,
                          }),
                          (0, x.jsx)(`circle`, {
                            cx: `32`,
                            cy: `18`,
                            fill: `var(--text-tertiary)`,
                            r: `3`,
                          }),
                          (0, x.jsx)(g, {
                            color: `var(--text-secondary)`,
                            from: { x: 16, y: 23 },
                            to: { x: 38, y: 13 },
                            variant: `solidNeutral`,
                          }),
                        ],
                      })
                    : null,
                ],
              }),
            })
          : (0, x.jsx)(`div`, {
              "aria-label": p,
              className: `text-token-text-primary flex h-[300px] w-full items-center justify-center px-6 pb-6`,
              "data-learning-block-wide-width": `full`,
              "data-net-ionic-equations-visual": ``,
              role: `img`,
              children: (0, x.jsxs)(`div`, {
                className: `mx-auto flex min-h-0 w-full max-w-[720px] flex-col justify-center gap-2`,
                children: [
                  (0, x.jsxs)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: [
                      (0, x.jsx)(`div`, {
                        "data-net-ionic-equations-molecular-heading": ``,
                        children: (0, x.jsx)(O, {
                          active: o === 0,
                          index: 1,
                          children: S(r, 0),
                        }),
                      }),
                      (0, x.jsxs)(`div`, {
                        className: `flex min-h-9 flex-wrap items-center justify-center gap-x-1 gap-y-0.5 text-xs sm:text-sm`,
                        children: [
                          (0, x.jsx)(l, { latex: `\\mathrm{${u[0] ?? ``}}` }),
                          (0, x.jsx)(`span`, {
                            "aria-hidden": !0,
                            className: `text-token-text-secondary px-0.5`,
                            children: `→`,
                          }),
                          (0, x.jsx)(l, { latex: `\\mathrm{${u[1] ?? ``}}` }),
                        ],
                      }),
                    ],
                  }),
                  (0, x.jsx)(`div`, {
                    className: `border-t border-[var(--border-light)]`,
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: [
                      (0, x.jsx)(O, {
                        active: o === 1,
                        index: 2,
                        children: S(r, 1),
                      }),
                      (0, x.jsx)(`div`, {
                        className: `flex min-h-12 flex-wrap items-center justify-center gap-x-1 gap-y-1 text-xs sm:text-sm`,
                        children:
                          o === 0
                            ? (0, x.jsx)(`span`, {
                                className: `text-token-text-secondary text-xs`,
                                children: r.formatMessage({
                                  id: `learningBlock.netIonicEquations.visual.awaitSplit`,
                                  defaultMessage: `Aqueous strong electrolytes not yet split`,
                                }),
                              })
                            : (0, x.jsxs)(x.Fragment, {
                                children: [
                                  (0, x.jsx)(D, {
                                    cancel: o >= 2,
                                    highlightReactants: o >= 2,
                                    ions: i.completeLeft,
                                  }),
                                  (0, x.jsx)(`span`, {
                                    "aria-hidden": !0,
                                    className: `text-token-text-secondary px-1 text-sm`,
                                    children: `→`,
                                  }),
                                  (0, x.jsx)(D, {
                                    cancel: o >= 2,
                                    highlightReactants: o >= 2,
                                    ions: i.completeRight,
                                  }),
                                ],
                              }),
                      }),
                      (0, x.jsx)(O, {
                        active: o === 2,
                        index: 3,
                        children: S(r, 2),
                      }),
                    ],
                  }),
                  (0, x.jsx)(`div`, {
                    className: `border-t border-[var(--border-light)]`,
                  }),
                  (0, x.jsxs)(`div`, {
                    className: `flex flex-col gap-1`,
                    children: [
                      (0, x.jsx)(O, {
                        active: o === 3,
                        index: 4,
                        children: S(r, 3),
                      }),
                      (0, x.jsx)(`div`, {
                        className: `flex min-h-9 items-center justify-center rounded-lg px-2 text-sm ${o === 3 ? `bg-[var(--learning-block-accent-surface)]` : `border border-dashed border-[var(--border-light)]`}`,
                        children:
                          o === 3
                            ? (0, x.jsx)(l, { latex: i.net })
                            : (0, x.jsx)(`span`, {
                                className: `text-token-text-secondary text-xs`,
                                children: `?`,
                              }),
                      }),
                    ],
                  }),
                ],
              }),
            });
      }),
      (A = ({ values: e, setValues: t }) => {
        let r = n(),
          i = v(e),
          a = b.indexOf(i.reactionExample),
          s = d(b.map((e, t) => ({ value: t, label: _(e) ? C(r, e) : e })));
        return (0, x.jsx)(o, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.netIonicEquations.controls.help`,
            defaultMessage: `Choose a reaction and move through the molecular, complete ionic, spectator cancellation, and net ionic stages.`,
          }),
          children: (0, x.jsx)(`div`, {
            "data-net-ionic-equations-controls": ``,
            children: (0, x.jsx)(m, {
              inputs: [
                f(
                  `reaction_example`,
                  { min: 0, max: b.length - 1, step: 1 },
                  e,
                  t,
                  {
                    options: s,
                    value: a,
                    mapValue: (e) => {
                      let t = b[e];
                      return _(t) ? t : i.reactionExample;
                    },
                    variable: ``,
                    ariaLabel: r.formatMessage({
                      id: `learningBlock.netIonicEquations.controls.reactionAria`,
                      defaultMessage: `Choose an aqueous reaction`,
                    }),
                  },
                ),
                f(`step`, { min: 0, max: 3, step: 1 }, e, t, {
                  sliderStyle: `stepped`,
                  showValueInput: !1,
                  variable: ``,
                  value: i.step,
                  ariaLabel: r.formatMessage({
                    id: `learningBlock.netIonicEquations.controls.stepAria`,
                    defaultMessage: `Equation derivation stage`,
                  }),
                  ariaValueText: S(r, i.step),
                }),
              ],
            }),
          }),
        });
      }),
      (j = ({ values: e }) => {
        let t = n(),
          { reaction: r, step: i } = v(e),
          o =
            i === 0
              ? t.formatMessage({
                  id: `learningBlock.netIonicEquations.caption.molecular`,
                  defaultMessage: `State symbols show dissolved reactants and the intact product.`,
                })
              : i === 1
                ? t.formatMessage({
                    id: `learningBlock.netIonicEquations.caption.complete`,
                    defaultMessage: `Only aqueous strong electrolytes split; the product stays intact.`,
                  })
                : i === 2
                  ? t.formatMessage(
                      {
                        id: `learningBlock.netIonicEquations.caption.cancel`,
                        defaultMessage: `{spectators} cancel from the equation but stay dissolved.`,
                      },
                      { spectators: w(t, r.spectators) },
                    )
                  : t.formatMessage(
                      {
                        id: `learningBlock.netIonicEquations.caption.net`,
                        defaultMessage: `{product} forms; spectator ions stay dissolved, with atoms and charge balanced.`,
                      },
                      {
                        product:
                          r.outcome === `precipitate`
                            ? t.formatMessage({
                                id: `learningBlock.netIonicEquations.caption.solid`,
                                defaultMessage: `the solid`,
                              })
                            : t.formatMessage({
                                id: `learningBlock.netIonicEquations.caption.water`,
                                defaultMessage: `water`,
                              }),
                      },
                    );
        return (0, x.jsxs)(s, {
          reserveLines: 3,
          children: [
            (0, x.jsx)(a, { variant: `title`, children: E(t, i) }),
            (0, x.jsx)(a, { children: o }),
          ],
        });
      }));
  }))();
}
M();
export { j as Caption, A as Controls, k as Visualization };
//# sourceMappingURL=visualization-dae71a826982.js.map
