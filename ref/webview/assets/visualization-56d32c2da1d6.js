import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import {
  a as c,
  n as l,
  r as u,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { n as f, t as p } from "./learning-block-katex-c3eca68090f3.js";
import { o as m, r as h } from "./input-selector-0899bf1ff342.js";
import { n as g, r as _, t as v } from "./input-selector-group-55b516b8b3e2.js";
import { n as y, t as b } from "./learning-block-path-6cee608f096f.js";
import { n as x, r as S, t as C } from "./model-ba96dde00fb4.js";
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = `_root_5t00r_1`),
      (T = `_equation_5t00r_7`),
      (E = { root: w, equation: T }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((O = i()),
      n(),
      f(),
      c(),
      m(),
      _(),
      y(),
      o(),
      S(),
      D(),
      (k = a()),
      (A = `var(--learning-block-color-primary)`),
      (j = `var(--learning-block-color-companion)`),
      (M = `var(--learning-block-accent)`),
      (N = [64, 236, 364, 536]),
      (P = t({
        water: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesWater`,
          defaultMessage: `water`,
        },
        ammonia: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesAmmonia`,
          defaultMessage: `ammonia`,
        },
        hydroxide: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesHydroxide`,
          defaultMessage: `hydroxide`,
        },
        ammonium: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesAmmonium`,
          defaultMessage: `ammonium`,
        },
        "acetic-acid": {
          id: `learningBlocks.conjugateAcidBasePairs.speciesAceticAcid`,
          defaultMessage: `acetic acid`,
        },
        acetate: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesAcetate`,
          defaultMessage: `acetate`,
        },
        hydronium: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesHydronium`,
          defaultMessage: `hydronium`,
        },
        "hydrogen-fluoride": {
          id: `learningBlocks.conjugateAcidBasePairs.speciesHydrogenFluoride`,
          defaultMessage: `hydrogen fluoride`,
        },
        fluoride: {
          id: `learningBlocks.conjugateAcidBasePairs.speciesFluoride`,
          defaultMessage: `fluoride`,
        },
        forward: {
          id: `learningBlocks.conjugateAcidBasePairs.directionForwardName`,
          defaultMessage: `Forward`,
        },
        reverse: {
          id: `learningBlocks.conjugateAcidBasePairs.directionReverseName`,
          defaultMessage: `Reverse`,
        },
        acid: {
          id: `learningBlocks.conjugateAcidBasePairs.roleAcid`,
          defaultMessage: `Acid`,
        },
        base: {
          id: `learningBlocks.conjugateAcidBasePairs.roleBase`,
          defaultMessage: `Base`,
        },
        "conjugate acid": {
          id: `learningBlocks.conjugateAcidBasePairs.roleConjugateAcid`,
          defaultMessage: `Conj. acid`,
        },
        "conjugate base": {
          id: `learningBlocks.conjugateAcidBasePairs.roleConjugateBase`,
          defaultMessage: `Conj. base`,
        },
      })),
      (F = (e, t) => e.formatMessage(P[t.name])),
      (I = (e) => {
        let t = N[e.donorIndex],
          n = N[e.acceptorIndex],
          r = n > t ? 1 : -1,
          i = t + r * 22,
          a = n - r * 22,
          o = (i + a) / 2;
        return {
          start: i,
          end: a,
          control: o,
          path: `M ${i} 92 Q ${o} 50 ${a} 92`,
          endTangent: { from: { x: a - r * 14, y: 79 }, to: { x: a, y: 92 } },
        };
      }),
      (L = (e, t) =>
        e.formatMessage(
          {
            id: `learningBlocks.conjugateAcidBasePairs.visualAria`,
            defaultMessage: `{direction} reaction. {donor} donates one H plus to {acceptor}. The conjugate pairs are {pairOne} and {pairTwo}.`,
          },
          {
            direction: e.formatMessage(P[t.direction]),
            donor: F(e, t.donor),
            acceptor: F(e, t.acceptor),
            pairOne: t.pairOne,
            pairTwo: t.pairTwo,
          },
        )),
      (R = ({ state: e }) => {
        let t = r(),
          n = e.direction === `forward`,
          i = n ? 22 : 90,
          a = n ? 44 : 68,
          o =
            e.example === `water-and-ammonia`
              ? `\\mathrm{H_2O/OH^-}`
              : e.example === `acetic-acid-and-water`
                ? `\\mathrm{HC_2H_3O_2/C_2H_3O_2^-}`
                : `\\mathrm{HF/F^-}`;
        return (0, k.jsxs)(`div`, {
          role: `img`,
          "aria-label": L(t, e),
          className: `text-token-text-primary relative mx-auto h-full w-full max-w-[112px]`,
          children: [
            (0, k.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 112 78`,
              preserveAspectRatio: `none`,
              className: `absolute inset-0 h-full w-full`,
              children: [
                (0, k.jsx)(b, {
                  path: `M 18 27 Q 44 7 70 27`,
                  color: A,
                  strokeWidth: 2.5,
                }),
                (0, k.jsx)(b, {
                  path: `M 42 53 Q 68 72 94 53`,
                  color: j,
                  strokeWidth: 2.5,
                }),
                (0, k.jsx)(`circle`, { cx: 18, cy: 40, r: 5, fill: A }),
                (0, k.jsx)(`circle`, { cx: 42, cy: 40, r: 5, fill: j }),
                (0, k.jsx)(`circle`, { cx: 70, cy: 40, r: 5, fill: A }),
                (0, k.jsx)(`circle`, { cx: 94, cy: 40, r: 5, fill: j }),
                (0, k.jsx)(b, {
                  points: [
                    { x: i, y: 40 },
                    { x: a, y: 40 },
                  ],
                  color: M,
                  strokeWidth: 2,
                  variant: `roundedArrowAccent`,
                }),
              ],
            }),
            (0, k.jsx)(`div`, {
              className: `absolute top-0 left-1/2 -translate-x-1/2 text-xs font-semibold`,
              style: { color: M },
              children: (0, k.jsx)(p, { latex: `\\mathrm{H^+}` }),
            }),
            (0, k.jsx)(`div`, {
              className: `absolute bottom-0 left-1/2 -translate-x-1/2 text-xs font-semibold`,
              style: { color: A },
              children: (0, k.jsx)(p, { latex: o }),
            }),
          ],
        });
      }),
      (z = ({ state: e, progress: t }) => {
        let n = r(),
          i = I(e),
          a = Math.min(1, Math.max(0, t)),
          o = 1 - a,
          s = o * o * i.start + 2 * o * a * i.control + a * a * i.end,
          c = o * o * 92 + 2 * o * a * 50 + a * a * 92;
        return (0, k.jsxs)(`div`, {
          role: `img`,
          "aria-label": L(n, e),
          className: `text-token-text-primary relative mx-auto h-full w-full max-w-[680px]`,
          children: [
            (0, k.jsxs)(`svg`, {
              "aria-hidden": `true`,
              viewBox: `0 0 600 232`,
              preserveAspectRatio: `none`,
              className: `absolute inset-0 h-full w-full`,
              children: [
                (0, k.jsx)(b, {
                  path: `M ${N[0]} 46 Q ${(N[0] + N[2]) / 2} 12 ${N[2]} 46`,
                  color: A,
                  strokeWidth: 2.5,
                }),
                (0, k.jsx)(b, {
                  path: `M ${N[1]} 175 Q ${(N[1] + N[3]) / 2} 208 ${N[3]} 175`,
                  color: j,
                  strokeWidth: 2.5,
                }),
                (0, k.jsx)(b, {
                  path: i.path,
                  color: M,
                  strokeWidth: 2.5,
                  variant: `roundedArrowAccent`,
                  endTangent: i.endTangent,
                }),
              ],
            }),
            (0, k.jsxs)(`div`, {
              className: `text-token-text-primary absolute top-0 flex -translate-x-1/2 items-center gap-1 text-xs font-semibold`,
              style: { left: `36%` },
              children: [
                (0, k.jsx)(`span`, {
                  className: `h-0.5 w-3 rounded-full`,
                  style: { backgroundColor: A },
                }),
                n.formatMessage({
                  id: `learningBlocks.conjugateAcidBasePairs.pairOne`,
                  defaultMessage: `Pair 1 · ±H⁺`,
                }),
              ],
            }),
            (0, k.jsxs)(`div`, {
              className: `text-token-text-primary absolute bottom-7 flex -translate-x-1/2 items-center gap-1 text-xs font-semibold whitespace-nowrap`,
              style: { left: `64%` },
              children: [
                (0, k.jsx)(`span`, {
                  className: `h-0.5 w-3 rounded-full`,
                  style: { backgroundColor: j },
                }),
                n.formatMessage({
                  id: `learningBlocks.conjugateAcidBasePairs.pairTwo`,
                  defaultMessage: `Pair 2 · ±H⁺`,
                }),
              ],
            }),
            (0, k.jsxs)(`div`, {
              className: `absolute flex -translate-x-1/2 -translate-y-full items-center gap-1 text-xs font-semibold`,
              style: {
                color: M,
                left: `${(s / 600) * 100}%`,
                top: `${(c / 232) * 100}%`,
              },
              children: [
                (0, k.jsx)(`span`, {
                  className: `h-1.5 w-1.5 rounded-full bg-[var(--learning-block-accent)]`,
                }),
                (0, k.jsx)(p, { latex: `\\mathrm{H^+}` }),
              ],
            }),
            (0, k.jsx)(`div`, {
              className: `${E.equation} absolute flex items-baseline justify-center`,
              style: {
                columnGap: e.example === `acetic-acid-and-water` ? 0 : 2,
                left: e.example === `acetic-acid-and-water` ? -20 : 0,
                right: e.example === `acetic-acid-and-water` ? -20 : 0,
                top: 100,
              },
              children: e.species.map((e, t) =>
                (0, k.jsxs)(
                  `div`,
                  {
                    className: `contents`,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `text-lg md:text-center`,
                        style: { color: t === 0 || t === 2 ? A : j },
                        children: (0, k.jsx)(p, { latex: e.latex }),
                      }),
                      t < 3
                        ? (0, k.jsx)(`span`, {
                            className: `text-token-text-secondary text-lg`,
                            children: t === 1 ? `⇌` : `+`,
                          })
                        : null,
                    ],
                  },
                  e.latex,
                ),
              ),
            }),
            (0, k.jsx)(`div`, {
              className: `absolute inset-x-0 grid grid-cols-4 gap-x-1`,
              style: { top: 135 },
              children: e.roles.map((e, t) =>
                (0, k.jsxs)(
                  `span`,
                  {
                    className: `text-token-text-primary flex min-w-0 items-start justify-center gap-1 text-center text-xs font-semibold whitespace-normal`,
                    children: [
                      (0, k.jsx)(`span`, {
                        className: `mt-1 h-1.5 w-1.5 shrink-0 rounded-full`,
                        style: { backgroundColor: t === 0 || t === 2 ? A : j },
                      }),
                      n.formatMessage(P[e]),
                    ],
                  },
                  `${t}-${e}`,
                ),
              ),
            }),
          ],
        });
      }),
      (B = ({ values: e, presentationMode: t = `standard` }) => {
        let n = r(),
          i = x(e),
          [a, o] = (0, O.useState)(!1);
        return (
          (0, O.useEffect)(() => {
            let e = window.matchMedia(`(prefers-reduced-motion: reduce)`),
              t = () => o(e.matches);
            return (
              t(),
              e.addEventListener(`change`, t),
              () => e.removeEventListener(`change`, t)
            );
          }, []),
          t === `thumbnail`
            ? (0, k.jsx)(R, { state: i })
            : (0, k.jsx)(`div`, {
                className: `${E.root} h-[280px] w-full px-6 pb-6`,
                children: (0, k.jsx)(
                  s,
                  {
                    ariaLabel: n.formatMessage({
                      id: `learningBlocks.conjugateAcidBasePairs.transferAnimationAria`,
                      defaultMessage: `Animated proton transfer`,
                    }),
                    durationSeconds: 2,
                    timeStepSeconds: 0.05,
                    endPauseSeconds: 0.8,
                    children: ({ progress: e }) =>
                      (0, k.jsx)(z, { progress: e, state: i }),
                  },
                  `${i.example}-${i.direction}-${a}`,
                ),
              })
        );
      }),
      (V = h([
        { value: 0, label: `\\mathrm{H_2O+NH_3}` },
        { value: 1, label: `\\mathrm{HC_2H_3O_2+H_2O}` },
        { value: 2, label: `\\mathrm{HF+H_2O}` },
      ])),
      (H = ({ values: e, setValues: t }) => {
        let n = r(),
          i = x(e),
          a = h([
            {
              value: 0,
              label: n.formatMessage({
                id: `learningBlocks.conjugateAcidBasePairs.forward`,
                defaultMessage: `Forward →`,
              }),
            },
            {
              value: 1,
              label: n.formatMessage({
                id: `learningBlocks.conjugateAcidBasePairs.reverse`,
                defaultMessage: `← Reverse`,
              }),
            },
          ]);
        return (0, k.jsx)(u, {
          screenReaderContent: n.formatMessage({
            id: `learningBlocks.conjugateAcidBasePairs.controlsHelp`,
            defaultMessage: `Choose a reaction and direction to identify the proton donor, acceptor, and two conjugate pairs.`,
          }),
          children: (0, k.jsx)(v, {
            inputs: [
              g(`example`, { min: 0, max: 2, step: 1 }, e, t, {
                value: C.indexOf(i.example),
                mapValue: (e) => C[e] ?? C[0],
                variable: n.formatMessage({
                  id: `learningBlocks.conjugateAcidBasePairs.exampleLabel`,
                  defaultMessage: `Reaction`,
                }),
                variableFormat: `text`,
                options: V,
                optionLabelFormat: `katex`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.conjugateAcidBasePairs.exampleAria`,
                  defaultMessage: `Reaction example`,
                }),
              }),
              g(`direction`, { min: 0, max: 1, step: 1 }, e, t, {
                value: i.direction === `forward` ? 0 : 1,
                mapValue: (e) => (e === 1 ? `reverse` : `forward`),
                variable: n.formatMessage({
                  id: `learningBlocks.conjugateAcidBasePairs.directionLabel`,
                  defaultMessage: `Direction`,
                }),
                variableFormat: `text`,
                options: a,
                optionLabelFormat: `text`,
                ariaLabel: n.formatMessage({
                  id: `learningBlocks.conjugateAcidBasePairs.directionAria`,
                  defaultMessage: `Reaction direction`,
                }),
              }),
            ],
          }),
        });
      }),
      (U = ({ values: e }) => {
        let t = r(),
          n = x(e);
        return (0, k.jsx)(d, {
          reserveLines: 1,
          children: (0, k.jsx)(l, {
            content: t.formatMessage(
              {
                id: `learningBlocks.conjugateAcidBasePairs.caption`,
                defaultMessage: `H⁺ transfers from {donor} to {acceptor}`,
              },
              { donor: F(t, n.donor), acceptor: F(t, n.acceptor) },
            ),
          }),
        });
      }));
  }))();
}
W();
export { U as Caption, H as Controls, B as Visualization };
//# sourceMappingURL=visualization-56d32c2da1d6.js.map
