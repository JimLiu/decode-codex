import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, s } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { i as f, o as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  s as C,
  t as w,
} from "./model-4a23866f1ccf.js";
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y;
function X() {
  return (X = e(() => {
    (f(),
      s(),
      (T = i()),
      n(),
      c(),
      m(),
      g(),
      x(),
      (E = a()),
      (D = 384),
      (O = 216),
      (k = { h2: 64, o2: 192, h2o: 320 }),
      (A = 32),
      (j = 88),
      (M = 176),
      (N = 184),
      (P = 6),
      (F = 10),
      (I = `var(--gray-200)`),
      (L = `var(--red-400)`),
      (R = `var(--text-secondary)`),
      (z = `var(--text-secondary)`),
      (B = `var(--learning-block-color-companion)`),
      (V = ({ cx: e, cy: t, element: n, radius: r = n === `O` ? 9 : 7 }) =>
        (0, E.jsx)(`circle`, { cx: e, cy: t, r, fill: n === `O` ? L : I })),
      (H = ({ species: e, x: t, y: n, scale: r = 1 }) =>
        (0, E.jsx)(`g`, {
          transform: `translate(${t} ${n}) scale(${r})`,
          children:
            e === `h2`
              ? (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(_, {
                      from: { x: -6, y: 0 },
                      to: { x: 6, y: 0 },
                      variant: `solidNeutral`,
                      color: R,
                      strokeWidth: 3,
                    }),
                    (0, E.jsx)(V, { cx: -7, cy: 0, element: `H` }),
                    (0, E.jsx)(V, { cx: 7, cy: 0, element: `H` }),
                  ],
                })
              : e === `o2`
                ? (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)(_, {
                        from: { x: -10, y: -2.2 },
                        to: { x: 10, y: -2.2 },
                        variant: `solidNeutral`,
                        color: R,
                        strokeWidth: 1.8,
                      }),
                      (0, E.jsx)(_, {
                        from: { x: -10, y: 2.2 },
                        to: { x: 10, y: 2.2 },
                        variant: `solidNeutral`,
                        color: R,
                        strokeWidth: 1.8,
                      }),
                      (0, E.jsx)(V, { cx: -11, cy: 0, element: `O` }),
                      (0, E.jsx)(V, { cx: 11, cy: 0, element: `O` }),
                    ],
                  })
                : (0, E.jsxs)(E.Fragment, {
                    children: [
                      (0, E.jsx)(_, {
                        from: { x: -9, y: 3 },
                        to: { x: -4, y: -1 },
                        variant: `solidNeutral`,
                        color: R,
                        strokeWidth: 3,
                      }),
                      (0, E.jsx)(_, {
                        from: { x: 9, y: 3 },
                        to: { x: 4, y: -1 },
                        variant: `solidNeutral`,
                        color: R,
                        strokeWidth: 3,
                      }),
                      (0, E.jsx)(V, { cx: 0, cy: -4, element: `O` }),
                      (0, E.jsx)(V, { cx: -13, cy: 6, element: `H` }),
                      (0, E.jsx)(V, { cx: 13, cy: 6, element: `H` }),
                    ],
                  }),
        })),
      (U = ({ species: e }) => {
        let t = w[e].coefficient;
        return (0, E.jsx)(`g`, {
          children:
            t === 1
              ? (0, E.jsx)(H, { species: e, x: 0, y: 0 })
              : (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(H, { species: e, x: 0, y: -16, scale: 0.9 }),
                    (0, E.jsx)(H, { species: e, x: 0, y: 16, scale: 0.9 }),
                  ],
                }),
        });
      }),
      (W = (e, t) => {
        switch (e) {
          case `h2`:
            return t.formatMessage({
              id: `learningBlock.stoichiometricMoleRatios.hydrogen`,
              defaultMessage: `hydrogen`,
            });
          case `o2`:
            return t.formatMessage({
              id: `learningBlock.stoichiometricMoleRatios.oxygen`,
              defaultMessage: `oxygen`,
            });
          case `h2o`:
            return t.formatMessage({
              id: `learningBlock.stoichiometricMoleRatios.water`,
              defaultMessage: `water`,
            });
        }
      }),
      (G = ({ species: e, intl: t }) =>
        (0, E.jsx)(`div`, {
          className: `text-token-text-secondary text-center text-xs`,
          children: W(e, t),
        })),
      (K = (e, t) => e.formatNumber(t, { maximumFractionDigits: 2 })),
      (q = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = C(e),
          a = y(i.reactionExtentMoles);
        return (0, E.jsx)(d, {
          children: (0, E.jsx)(l, {
            children: (0, E.jsx)(t, {
              id: `learningBlock.stoichiometricMoleRatios.currentState`,
              defaultMessage: `{h2} mol H₂ + {o2} mol O₂ → {h2o} mol H₂O`,
              values: { h2: K(n, a.h2), o2: K(n, a.o2), h2o: K(n, a.h2o) },
            }),
          }),
        });
      }),
      (J = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = C(e),
          s = y(a.reactionExtentMoles),
          c = a.selectedSpecies,
          l = (e) => {
            (0, T.startTransition)(() => {
              n(
                { ...a, selectedSpecies: e },
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          };
        return (0, E.jsx)(u, {
          screenReaderContent: (0, E.jsx)(t, {
            id: `learningBlock.stoichiometricMoleRatios.controlsDescription`,
            defaultMessage: `Choose the known substance and change its amount in moles; the other amounts update to preserve the fixed two-to-one-to-two ratio. The molecule pictures show the smallest whole-number recipe, while the mole amounts may be fractional.`,
          }),
          children: (0, E.jsx)(h, {
            inputs: b.map((e) => {
              let t = S(e),
                r = e === c;
              return {
                before: (0, E.jsx)(`button`, {
                  type: `button`,
                  "aria-pressed": r,
                  "aria-label": i.formatMessage(
                    {
                      id: `learningBlock.stoichiometricMoleRatios.chooseKnownSpecies`,
                      defaultMessage: `Use {formula} as the known amount`,
                    },
                    { formula: w[e].formula },
                  ),
                  onClick: () => l(e),
                  className: `text-token-text-primary cursor-pointer rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--learning-block-color-primary)]`,
                  children: (0, E.jsx)(`span`, {
                    "aria-hidden": !0,
                    className: `grid size-5 place-items-center rounded-full border ${r ? `border-current bg-current` : `border-current bg-transparent`}`,
                  }),
                }),
                variable: w[e].formula,
                variableFormat: `text`,
                unit: `mol`,
                min: t.min,
                max: t.max,
                step: t.step,
                value: s[e],
                displayValue: s[e],
                disabled: !r,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.stoichiometricMoleRatios.amountLabel`,
                    defaultMessage: `Amount of {name} in moles`,
                  },
                  { name: W(e, i) },
                ),
                onChange: (t) => {
                  r &&
                    n(
                      { ...a, reactionExtentMoles: v(e, t) },
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                },
              };
            }),
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, T.useDeferredValue)(e),
          o = C(a),
          s = y(o.reactionExtentMoles),
          c = n === `thumbnail`,
          l = W(o.selectedSpecies, i),
          u = i.formatMessage(
            {
              id: `learningBlock.stoichiometricMoleRatios.visualizationDescription`,
              defaultMessage: `Two hydrogen molecules react with one oxygen molecule to form two water molecules, so molecule counts and mole amounts stay in a two-to-one-to-two ratio. {selectedName} is selected as the known amount; the current amounts are {h2Count, plural, one {{h2} mole} other {{h2} moles}} of hydrogen, {o2Count, plural, one {{o2} mole} other {{o2} moles}} of oxygen, and {h2oCount, plural, one {{h2o} mole} other {{h2o} moles}} of water.`,
            },
            {
              h2Count: p(s.h2, { maximumFractionDigits: 2 }),
              o2Count: p(s.o2, { maximumFractionDigits: 2 }),
              h2oCount: p(s.h2o, { maximumFractionDigits: 2 }),
              selectedName: l,
              h2: K(i, s.h2),
              o2: K(i, s.o2),
              h2o: K(i, s.h2o),
            },
          );
        return (0, E.jsxs)(`div`, {
          role: `img`,
          "aria-label": u,
          className: `flex h-full w-full min-w-0 flex-col items-center justify-center p-4 sm:p-6`,
          children: [
            c
              ? null
              : (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(`div`, {
                      className: `mb-1 w-full max-w-[384px] shrink-0 px-4 text-center text-lg break-words`,
                      children: (0, E.jsx)(t, {
                        id: `learningBlock.stoichiometricMoleRatios.moleculeRecipe`,
                        defaultMessage: `Fixed 2:1:2 recipe`,
                      }),
                    }),
                    (0, E.jsx)(`div`, {
                      className: `grid w-full max-w-[384px] shrink-0 grid-cols-3 px-4`,
                      children: b.map((e) =>
                        (0, E.jsx)(G, { species: e, intl: i }, e),
                      ),
                    }),
                  ],
                }),
            (0, E.jsxs)(`svg`, {
              "aria-hidden": !0,
              viewBox: c ? `0 16 ${D} 200` : `0 0 ${D} ${O}`,
              preserveAspectRatio: `xMidYMid meet`,
              className: `min-h-0 w-full ${c ? `h-full max-h-[120px] max-w-[232px]` : `h-auto max-h-[216px] max-w-[384px]`}`,
              children: [
                b.map((e) => {
                  let t = k[e],
                    n = w[e],
                    r = o.selectedSpecies === e,
                    a = s[e] * F;
                  return (0, E.jsxs)(
                    `g`,
                    {
                      children: [
                        (0, E.jsx)(`circle`, {
                          cx: t - 24,
                          cy: A,
                          r: `12`,
                          fill: `color-mix(in srgb, var(--text-primary) 8%, transparent)`,
                        }),
                        (0, E.jsx)(`text`, {
                          x: t - 24,
                          y: 36,
                          textAnchor: `middle`,
                          fill: `var(--text-primary)`,
                          className: `text-xs`,
                          children: i.formatNumber(n.coefficient),
                        }),
                        (0, E.jsx)(`text`, {
                          x: t + 8,
                          y: 37,
                          textAnchor: `middle`,
                          fill: `var(--text-primary)`,
                          className: `text-xs font-semibold`,
                          children: n.formula,
                        }),
                        (0, E.jsx)(`g`, {
                          transform: `translate(${t} ${j})`,
                          children: (0, E.jsx)(U, { species: e }),
                        }),
                        (0, E.jsxs)(`text`, {
                          x: t,
                          y: M,
                          textAnchor: `middle`,
                          fill: r
                            ? `var(--learning-block-color-primary)`
                            : `var(--text-primary)`,
                          className: `text-xs font-semibold`,
                          children: [K(i, s[e]), ` mol`],
                        }),
                        (0, E.jsx)(`rect`, {
                          "data-amount-bar": e,
                          "data-moles": s[e],
                          x: t - a / 2,
                          y: N,
                          width: a,
                          height: P,
                          rx: P / 2,
                          fill: r ? `var(--learning-block-color-primary)` : B,
                          opacity: r ? 1 : 0.78,
                        }),
                      ],
                    },
                    e,
                  );
                }),
                (0, E.jsx)(_, {
                  from: { x: 122, y: j },
                  to: { x: 134, y: j },
                  variant: `solidNeutral`,
                  color: z,
                  strokeWidth: 2,
                }),
                (0, E.jsx)(_, {
                  from: { x: 128, y: 82 },
                  to: { x: 128, y: 94 },
                  variant: `solidNeutral`,
                  color: z,
                  strokeWidth: 2,
                }),
                (0, E.jsx)(_, {
                  from: { x: 244, y: j },
                  to: { x: 268, y: j },
                  variant: `roundedArrowAccent`,
                  color: z,
                  strokeWidth: 2,
                }),
              ],
            }),
            c
              ? null
              : (0, E.jsx)(`div`, {
                  className: `text-token-text-secondary mt-1 w-full max-w-[384px] shrink-0 px-4 text-center text-xs break-words`,
                  children: (0, E.jsx)(t, {
                    id: `learningBlock.stoichiometricMoleRatios.scaledMoleAmounts`,
                    defaultMessage: `Mole amounts scale together`,
                  }),
                }),
          ],
        });
      }));
  }))();
}
X();
export {
  q as StoichiometricMoleRatiosCaption,
  J as StoichiometricMoleRatiosControls,
  Y as StoichiometricMoleRatiosVisualization,
};
//# sourceMappingURL=visualization-a89ef169ec32.js.map
