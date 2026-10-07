import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./proxy-c521b200fc0e.js";
import { n as c, t as l } from "./use-reduced-motion-dfb22ebb9e17.js";
import { n as u, s as d } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as f,
  n as p,
  r as m,
  t as h,
} from "./control-panel-8a714d48e044.js";
import { n as g, t as _ } from "./learning-block-katex-c3eca68090f3.js";
import { o as v, r as y } from "./input-selector-0899bf1ff342.js";
import { r as b, t as x } from "./input-selector-group-55b516b8b3e2.js";
import { i as S, r as C } from "./learning-block-stroke-9948196f3e51.js";
import { n as w, r as T, t as E } from "./button-a9047f567576.js";
import { n as D, t as O } from "./svg-arrow-110061980a04.js";
var k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((k = [
      `silver nitrate + sodium chloride`,
      `barium nitrate + sodium sulfate`,
      `sodium nitrate + potassium chloride`,
    ]),
      (A = (e, t) => Array.from({ length: t }, () => e)),
      (j = [
        {
          reactantPair: `silver nitrate + sodium chloride`,
          leftFormula: `AgNO₃(aq)`,
          leftFormulaLatex: `\\mathrm{AgNO_3(aq)}`,
          rightFormula: `NaCl(aq)`,
          rightFormulaLatex: `\\mathrm{NaCl(aq)}`,
          productFormula: `AgCl(s) + NaNO₃(aq)`,
          productFormulaLatex: `\\begin{gathered}\\mathrm{AgCl(s)}\\\\+\\,\\mathrm{NaNO_3(aq)}\\end{gathered}`,
          leftIons: [
            ...A(
              { label: `Ag⁺`, latex: `\\mathrm{Ag}^{+}`, tone: `accent` },
              3,
            ),
            ...A(
              { label: `NO₃⁻`, latex: `\\mathrm{NO_3}^{-}`, tone: `secondary` },
              3,
            ),
          ],
          rightIons: [
            ...A(
              { label: `Na⁺`, latex: `\\mathrm{Na}^{+}`, tone: `companion` },
              3,
            ),
            ...A(
              { label: `Cl⁻`, latex: `\\mathrm{Cl}^{-}`, tone: `primary` },
              3,
            ),
          ],
          solidIons: [
            ...A(
              { label: `Ag⁺`, latex: `\\mathrm{Ag}^{+}`, tone: `accent` },
              3,
            ),
            ...A(
              { label: `Cl⁻`, latex: `\\mathrm{Cl}^{-}`, tone: `primary` },
              3,
            ),
          ],
          aqueousIons: [
            ...A(
              { label: `Na⁺`, latex: `\\mathrm{Na}^{+}`, tone: `companion` },
              3,
            ),
            ...A(
              { label: `NO₃⁻`, latex: `\\mathrm{NO_3}^{-}`, tone: `secondary` },
              3,
            ),
          ],
          precipitate: `silverChloride`,
        },
        {
          reactantPair: `barium nitrate + sodium sulfate`,
          leftFormula: `Ba(NO₃)₂(aq)`,
          leftFormulaLatex: `\\mathrm{Ba(NO_3)_2(aq)}`,
          rightFormula: `Na₂SO₄(aq)`,
          rightFormulaLatex: `\\mathrm{Na_2SO_4(aq)}`,
          productFormula: `BaSO₄(s) + 2 NaNO₃(aq)`,
          productFormulaLatex: `\\begin{gathered}\\mathrm{BaSO_4(s)}\\\\+\\,2\\,\\mathrm{NaNO_3(aq)}\\end{gathered}`,
          leftIons: [
            ...A(
              { label: `Ba²⁺`, latex: `\\mathrm{Ba}^{2+}`, tone: `accent` },
              2,
            ),
            ...A(
              { label: `NO₃⁻`, latex: `\\mathrm{NO_3}^{-}`, tone: `secondary` },
              4,
            ),
          ],
          rightIons: [
            ...A(
              { label: `Na⁺`, latex: `\\mathrm{Na}^{+}`, tone: `companion` },
              4,
            ),
            ...A(
              { label: `SO₄²⁻`, latex: `\\mathrm{SO_4}^{2-}`, tone: `primary` },
              2,
            ),
          ],
          solidIons: [
            ...A(
              { label: `Ba²⁺`, latex: `\\mathrm{Ba}^{2+}`, tone: `accent` },
              2,
            ),
            ...A(
              { label: `SO₄²⁻`, latex: `\\mathrm{SO_4}^{2-}`, tone: `primary` },
              2,
            ),
          ],
          aqueousIons: [
            ...A(
              { label: `Na⁺`, latex: `\\mathrm{Na}^{+}`, tone: `companion` },
              4,
            ),
            ...A(
              { label: `NO₃⁻`, latex: `\\mathrm{NO_3}^{-}`, tone: `secondary` },
              4,
            ),
          ],
          precipitate: `bariumSulfate`,
        },
        {
          reactantPair: `sodium nitrate + potassium chloride`,
          leftFormula: `NaNO₃(aq)`,
          leftFormulaLatex: `\\mathrm{NaNO_3(aq)}`,
          rightFormula: `KCl(aq)`,
          rightFormulaLatex: `\\mathrm{KCl(aq)}`,
          productFormula: `NaCl(aq) + KNO₃(aq)`,
          productFormulaLatex: `\\begin{gathered}\\mathrm{NaCl(aq)}\\\\+\\,\\mathrm{KNO_3(aq)}\\end{gathered}`,
          leftIons: [
            ...A(
              { label: `Na⁺`, latex: `\\mathrm{Na}^{+}`, tone: `accent` },
              3,
            ),
            ...A(
              { label: `NO₃⁻`, latex: `\\mathrm{NO_3}^{-}`, tone: `secondary` },
              3,
            ),
          ],
          rightIons: [
            ...A(
              { label: `K⁺`, latex: `\\mathrm{K}^{+}`, tone: `companion` },
              3,
            ),
            ...A(
              { label: `Cl⁻`, latex: `\\mathrm{Cl}^{-}`, tone: `primary` },
              3,
            ),
          ],
          solidIons: [],
          aqueousIons: [
            ...A(
              { label: `Na⁺`, latex: `\\mathrm{Na}^{+}`, tone: `accent` },
              3,
            ),
            ...A(
              { label: `NO₃⁻`, latex: `\\mathrm{NO_3}^{-}`, tone: `secondary` },
              3,
            ),
            ...A(
              { label: `K⁺`, latex: `\\mathrm{K}^{+}`, tone: `companion` },
              3,
            ),
            ...A(
              { label: `Cl⁻`, latex: `\\mathrm{Cl}^{-}`, tone: `primary` },
              3,
            ),
          ],
        },
      ]),
      (M = (e) =>
        e.filter((t, n) => e.findIndex((e) => e.label === t.label) === n)),
      (N = (e) => ({
        reactantPair: k.includes(e.reactantPair) ? e.reactantPair : k[0],
        mixed: e.mixed === !0,
      })),
      (P = (e) => {
        let t = N(e),
          n = j.find((e) => e.reactantPair === t.reactantPair);
        return { ...t, reaction: n ?? j[0] };
      }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K;
function q() {
  return (q = e(() => {
    (d(),
      s(),
      l(),
      r(),
      f(),
      T(),
      v(),
      b(),
      g(),
      S(),
      D(),
      F(),
      (I = a()),
      (L = y([
        { value: 0, label: `\\mathrm{AgNO_3 + NaCl}` },
        { value: 1, label: `\\mathrm{Ba(NO_3)_2 + Na_2SO_4}` },
        { value: 2, label: `\\mathrm{NaNO_3 + KCl}` },
      ])),
      (R = {
        accent: `var(--learning-block-accent)`,
        primary: `var(--learning-block-color-primary)`,
        secondary: `var(--learning-block-color-secondary)`,
        companion: `var(--learning-block-color-companion)`,
      }),
      (z = (e) =>
        e.map((t, n) =>
          n % 2 == 0
            ? e[n / 2]
            : e[Math.ceil(e.length / 2) + Math.floor(n / 2)],
        )),
      (B = ({
        ion: e,
        solid: t = !1,
        style: n,
        entryDelay: r,
        reduceMotion: i = !1,
        offsetX: a = `0%`,
      }) =>
        (0, I.jsx)(o.span, {
          "aria-hidden": `true`,
          className: `absolute flex h-5 min-w-5 items-center justify-center rounded-full px-0.5 text-xs leading-none font-semibold whitespace-nowrap [&_.katex]:!text-[1em]`,
          initial: r == null || i ? !1 : { opacity: 0, x: a, y: t ? -24 : -10 },
          animate: { opacity: 1, x: a, y: 0 },
          transition: {
            delay: i ? 0 : r,
            duration: i ? 0 : t ? 0.42 : 0.24,
            ease: `easeOut`,
          },
          style: {
            ...n,
            backgroundColor: t
              ? R[e.tone]
              : `var(--learning-block-accent-surface)`,
            border: `1.5px solid ${R[e.tone]}`,
            color: t ? `var(--bg-primary)` : R[e.tone],
          },
          children: (0, I.jsx)(_, { latex: e.latex }),
        })),
      (V = ({
        formulaLatex: e,
        ions: t,
        solidIons: r = [],
        isProduct: i = !1,
        mixed: a = !1,
        reduceMotion: o = !1,
      }) => {
        let s = z(t),
          c = z(r),
          l = Math.ceil(c.length / 2),
          u = Math.ceil(s.length / 2),
          d = l > 0 ? 86 - l * 11 : 88;
        return (0, I.jsxs)(`div`, {
          className: `flex min-w-0 flex-col items-center`,
          style: { height: `206px` },
          children: [
            (0, I.jsx)(`div`, {
              className: `text-token-text-primary flex w-full min-w-0 items-end justify-center pb-1 text-center text-xs leading-4 font-semibold [&_.katex]:!text-[1em]`,
              style: { height: `40px` },
              children: e ? (0, I.jsx)(_, { latex: e }) : null,
            }),
            (0, I.jsxs)(`div`, {
              className: `border-token-border-heavy relative w-full rounded-b-2xl border-x-2 border-b-2`,
              style: { height: `166px`, maxWidth: `180px` },
              children: [
                (0, I.jsx)(`div`, {
                  className: `absolute inset-x-0 bottom-0 rounded-b-[13px]`,
                  style: {
                    backgroundColor: `var(--learning-block-accent-surface)`,
                    height: `88%`,
                  },
                }),
                (0, I.jsx)(`div`, {
                  "aria-hidden": `true`,
                  className: `absolute inset-x-0`,
                  style: {
                    borderTop: `1px dashed var(--learning-block-visualization-surface, var(--bg-primary))`,
                    top: `12%`,
                  },
                }),
                s.map((e, t) => {
                  let n = Math.floor(t / 2),
                    r = u <= 1 ? 28 : 20 + (n / (u - 1)) * (d - 20);
                  return (0, I.jsx)(
                    B,
                    {
                      ion: e,
                      entryDelay: i && a ? t * 0.025 : void 0,
                      reduceMotion: o,
                      style: {
                        left: t % 2 == 0 ? `5px` : void 0,
                        right: t % 2 == 1 ? `5px` : void 0,
                        top: `${r}%`,
                      },
                    },
                    `${i ? `product` : `reactant`}-${e.label}-${t}`,
                  );
                }),
                c.map((e, t) => {
                  let n = Math.floor(t / 2),
                    r = t % 2 == 0;
                  return (0, I.jsx)(
                    B,
                    {
                      ion: e,
                      solid: !0,
                      entryDelay: 0.1 + t * 0.035,
                      reduceMotion: o,
                      offsetX: r ? `-100%` : `0%`,
                      style: { bottom: `${8 + n * 18}px`, left: `50%` },
                    },
                    `solid-${e.label}-${t}`,
                  );
                }),
                i && !a
                  ? (0, I.jsx)(`div`, {
                      className: `text-token-text-tertiary absolute inset-x-2 top-1/2 -translate-y-1/2 text-center text-xs leading-4 font-semibold`,
                      children: (0, I.jsx)(n, {
                        id: `learningBlock.precipitationReactions.emptyBeaker`,
                        defaultMessage: `ready to mix`,
                      }),
                    })
                  : null,
              ],
            }),
          ],
        });
      }),
      (H = ({ ion: e, x: t, y: n, solid: r = !1 }) => {
        let i = e.label.includes(`⁺`),
          a = r ? `var(--bg-primary)` : R[e.tone];
        return (0, I.jsxs)(`g`, {
          children: [
            (0, I.jsx)(`circle`, {
              cx: t,
              cy: n,
              r: 6,
              fill: r ? R[e.tone] : `var(--learning-block-accent-surface)`,
              stroke: R[e.tone],
              strokeWidth: 1.5,
            }),
            (0, I.jsx)(C, {
              from: { x: t - 2.5, y: n },
              to: { x: t + 2.5, y: n },
              color: a,
              strokeWidth: 1.4,
              variant: `solidNeutral`,
            }),
            i
              ? (0, I.jsx)(C, {
                  from: { x: t, y: n - 2.5 },
                  to: { x: t, y: n + 2.5 },
                  color: a,
                  strokeWidth: 1.4,
                  variant: `solidNeutral`,
                })
              : null,
          ],
        });
      }),
      (U = ({ reaction: e, mixed: t, ariaLabel: n }) => {
        if (!t) {
          let t = M(e.leftIons).slice(0, 2),
            r = M(e.rightIons).slice(0, 2);
          return (0, I.jsxs)(`svg`, {
            "aria-label": n,
            className: `h-full w-full`,
            role: `img`,
            viewBox: `0 0 80 80`,
            children: [
              (0, I.jsx)(`path`, {
                d: `M7 15 V60 Q7 69 15 69 H27 Q35 69 35 60 V15 M45 15 V60 Q45 69 53 69 H65 Q73 69 73 60 V15`,
                fill: `var(--learning-block-accent-surface)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: 2,
              }),
              t.map((e, t) =>
                (0, I.jsx)(
                  H,
                  { ion: e, x: 21, y: 30 + t * 18 },
                  `left-${e.label}`,
                ),
              ),
              r.map((e, t) =>
                (0, I.jsx)(
                  H,
                  { ion: e, x: 59, y: 30 + t * 18 },
                  `right-${e.label}`,
                ),
              ),
              (0, I.jsx)(C, {
                from: { x: 38, y: 41 },
                to: { x: 42, y: 41 },
                color: `var(--text-secondary)`,
                strokeWidth: 1.5,
                variant: `solidNeutral`,
              }),
              (0, I.jsx)(C, {
                from: { x: 40, y: 39 },
                to: { x: 40, y: 43 },
                color: `var(--text-secondary)`,
                strokeWidth: 1.5,
                variant: `solidNeutral`,
              }),
            ],
          });
        }
        let r = M(e.aqueousIons).slice(0, 4),
          i = M(e.solidIons).slice(0, 2);
        return (0, I.jsxs)(`svg`, {
          "aria-label": n,
          className: `h-full w-full`,
          role: `img`,
          viewBox: `0 0 80 80`,
          children: [
            (0, I.jsx)(`path`, {
              d: `M13 12 V59 Q13 70 23 70 H57 Q67 70 67 59 V12`,
              fill: `var(--learning-block-accent-surface)`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 2,
            }),
            r.map((e, t) =>
              (0, I.jsx)(
                H,
                {
                  ion: e,
                  x: t % 2 == 0 ? 27 : 53,
                  y: 24 + Math.floor(t / 2) * 17,
                },
                `aqueous-${e.label}`,
              ),
            ),
            i.map((e, t) =>
              (0, I.jsx)(
                H,
                { ion: e, solid: !0, x: 34 + t * 12, y: 61 },
                `solid-${e.label}`,
              ),
            ),
          ],
        });
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = i(),
          r = c() === !0,
          { mixed: a, reaction: o } = P(e),
          s = o.solidIons.length > 0,
          l =
            o.precipitate === `silverChloride`
              ? n.formatMessage({
                  id: `learningBlock.precipitationReactions.silverChloride`,
                  defaultMessage: `silver chloride`,
                })
              : o.precipitate === `bariumSulfate`
                ? n.formatMessage({
                    id: `learningBlock.precipitationReactions.bariumSulfate`,
                    defaultMessage: `barium sulfate`,
                  })
                : void 0,
          u = n.formatMessage(
            {
              id: `learningBlock.precipitationReactions.visualAria`,
              defaultMessage: `{left} and {right} contain separated aqueous ions. {outcome}`,
            },
            {
              left: o.leftFormula,
              right: o.rightFormula,
              outcome: a
                ? s
                  ? n.formatMessage(
                      {
                        id: `learningBlock.precipitationReactions.visualSolidOutcome`,
                        defaultMessage: `The mixed beaker contains an ionic solid of {precipitate}; the spectator ions remain aqueous.`,
                      },
                      { precipitate: l },
                    )
                  : n.formatMessage({
                      id: `learningBlock.precipitationReactions.visualAqueousOutcome`,
                      defaultMessage: `After mixing, every ion remains aqueous and no precipitate forms.`,
                    })
                : n.formatMessage({
                    id: `learningBlock.precipitationReactions.visualReadyOutcome`,
                    defaultMessage: `The third beaker is ready for mixing.`,
                  }),
            },
          );
        return t === `thumbnail`
          ? (0, I.jsx)(U, { reaction: o, mixed: a, ariaLabel: u })
          : (0, I.jsx)(`div`, {
              "aria-label": u,
              className: `text-token-text-primary flex w-full items-center justify-center px-6 pb-6`,
              role: `img`,
              style: { height: `254px` },
              children: (0, I.jsxs)(`div`, {
                className: `grid w-full min-w-0 items-center gap-x-1`,
                style: {
                  gridTemplateColumns: `minmax(0,1fr) 14px minmax(0,1fr) 20px minmax(0,1fr)`,
                  maxWidth: `680px`,
                },
                children: [
                  (0, I.jsx)(V, {
                    formulaLatex: o.leftFormulaLatex,
                    ions: o.leftIons,
                    mixed: !0,
                    reduceMotion: r,
                  }),
                  (0, I.jsx)(`div`, {
                    className: `text-token-text-tertiary mt-10 flex items-center justify-center text-lg font-semibold`,
                    style: { height: `166px` },
                    children: `+`,
                  }),
                  (0, I.jsx)(V, {
                    formulaLatex: o.rightFormulaLatex,
                    ions: o.rightIons,
                    mixed: !0,
                    reduceMotion: r,
                  }),
                  (0, I.jsx)(`svg`, {
                    "aria-hidden": `true`,
                    className: `mt-10 w-5`,
                    style: { height: `166px` },
                    viewBox: `0 0 20 166`,
                    children: (0, I.jsx)(O, {
                      anchor: { x: 1, y: 83 },
                      toward: { x: 19, y: 83 },
                      size: 1,
                      color: `var(--text-secondary)`,
                      minLength: 17,
                      maxLength: 17,
                      strokeWidth: 2,
                    }),
                  }),
                  (0, I.jsx)(V, {
                    formulaLatex: a ? o.productFormulaLatex : void 0,
                    ions: a ? o.aqueousIons : [],
                    isProduct: !0,
                    mixed: a,
                    reduceMotion: r,
                    solidIons: a ? o.solidIons : [],
                  }),
                ],
              }),
            });
      }),
      (G = ({ values: e, setValues: r }) => {
        "use forget";
        let a = i(),
          { mixed: o, reaction: s } = P(e),
          c = j.findIndex((e) => e.reactantPair === s.reactantPair),
          l = [
            a.formatMessage({
              id: `learningBlock.precipitationReactions.silverReactants`,
              defaultMessage: `Silver nitrate and sodium chloride`,
            }),
            a.formatMessage({
              id: `learningBlock.precipitationReactions.bariumReactants`,
              defaultMessage: `Barium nitrate and sodium sulfate`,
            }),
            a.formatMessage({
              id: `learningBlock.precipitationReactions.aqueousReactants`,
              defaultMessage: `Sodium nitrate and potassium chloride`,
            }),
          ];
        return (0, I.jsxs)(m, {
          screenReaderContent: (0, I.jsx)(n, {
            id: `learningBlock.precipitationReactions.controlsDescription`,
            defaultMessage: `Choose two aqueous reactants, then mix or reset them to compare separated ions with the product beaker.`,
          }),
          children: [
            (0, I.jsx)(x, {
              inputs: [
                {
                  min: 0,
                  max: L.length - 1,
                  step: 1,
                  value: c,
                  ariaLabel: a.formatMessage({
                    id: `learningBlock.precipitationReactions.reactantsControl`,
                    defaultMessage: `Reactants`,
                  }),
                  optionLabelFormat: `katex`,
                  options: L.map((e, t) => ({ ...e, ariaLabel: l[t] })),
                  onChange: (e) =>
                    r(
                      {
                        reactantPair:
                          j[Math.round(e)]?.reactantPair ?? s.reactantPair,
                        mixed: !1,
                      },
                      u.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    ),
                },
              ],
            }),
            (0, I.jsx)(w, {
              children: (0, I.jsx)(E, {
                "aria-label": a.formatMessage(
                  t(
                    o
                      ? {
                          id: `learningBlock.precipitationReactions.resetAria`,
                          defaultMessage: `Reset the aqueous solutions`,
                        }
                      : {
                          id: `learningBlock.precipitationReactions.mixAria`,
                          defaultMessage: `Mix the aqueous solutions`,
                        },
                  ),
                ),
                onClick: () =>
                  r(
                    (e) => ({ ...e, mixed: e.mixed !== !0 }),
                    u.CHATGPT_MATH_BLOCK_EDIT_TYPE_UNSPECIFIED,
                  ),
                children: o
                  ? (0, I.jsx)(n, {
                      id: `learningBlock.precipitationReactions.resetButton`,
                      defaultMessage: `Reset solutions`,
                    })
                  : (0, I.jsx)(n, {
                      id: `learningBlock.precipitationReactions.mixButton`,
                      defaultMessage: `Mix solutions`,
                    }),
              }),
            }),
          ],
        });
      }),
      (K = ({ values: e }) => {
        "use forget";
        let { mixed: t, reaction: r } = P(e),
          i = r.solidIons.length > 0;
        return (0, I.jsx)(h, {
          reserveLines: 2,
          children: (0, I.jsx)(p, {
            children: t
              ? i
                ? (0, I.jsx)(n, {
                    id: `learningBlock.precipitationReactions.captionSolid`,
                    defaultMessage: `The paired ions form a solid; spectator ions stay aqueous`,
                  })
                : (0, I.jsx)(n, {
                    id: `learningBlock.precipitationReactions.captionAqueous`,
                    defaultMessage: `Both possible products are soluble; all ions stay dispersed`,
                  })
              : (0, I.jsx)(n, {
                  id: `learningBlock.precipitationReactions.captionReady`,
                  defaultMessage: `Both salts are soluble; their ions remain dispersed in water`,
                }),
          }),
        });
      }));
  }))();
}
q();
export {
  K as PrecipitationReactionsCaption,
  G as PrecipitationReactionsControls,
  W as PrecipitationReactionsVisualization,
};
//# sourceMappingURL=visualization-188c1311d2d7.js.map
