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
  r as ee,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { r as d, t as te } from "./input-selector-group-55b516b8b3e2.js";
import {
  n as f,
  t as p,
} from "./responsive-image-visualization-5223abab8325.js";
import {
  a as m,
  i as h,
  o as g,
  r as _,
  s as v,
  t as y,
} from "./model-68a88869b001.js";
var b, x, S;
function C() {
  return (C = e(() => {
    (g(),
      (b = (e, t) => {
        switch (m(t)) {
          case `positive-reinforcement`:
            return {
              title: e.formatMessage({
                id: `learningBlock.operantConditioning.positiveReinforcement.title`,
                defaultMessage: `Positive reinforcement`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.operantConditioning.positiveReinforcement.subtitle`,
                defaultMessage: `A food pellet is added after a lever press, making future lever presses more likely.`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.operantConditioning.positiveReinforcement.caption`,
                defaultMessage: `Positive reinforcement: press earns food.`,
              }),
            };
          case `negative-reinforcement`:
            return {
              title: e.formatMessage({
                id: `learningBlock.operantConditioning.negativeReinforcement.title`,
                defaultMessage: `Negative reinforcement`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.operantConditioning.negativeReinforcement.subtitle`,
                defaultMessage: `An aversive warning light turns off after a lever press, making future lever presses more likely.`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.operantConditioning.negativeReinforcement.caption`,
                defaultMessage: `Negative reinforcement: press stops warning.`,
              }),
            };
          case `positive-punishment`:
            return {
              title: e.formatMessage({
                id: `learningBlock.operantConditioning.positivePunishment.title`,
                defaultMessage: `Positive punishment`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.operantConditioning.positivePunishment.subtitle`,
                defaultMessage: `A brief air puff is added after a nose poke, making future nose pokes less likely.`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.operantConditioning.positivePunishment.caption`,
                defaultMessage: `Positive punishment: poke triggers air puff.`,
              }),
            };
          case `negative-punishment`:
            return {
              title: e.formatMessage({
                id: `learningBlock.operantConditioning.negativePunishment.title`,
                defaultMessage: `Negative punishment`,
              }),
              subtitle: e.formatMessage({
                id: `learningBlock.operantConditioning.negativePunishment.subtitle`,
                defaultMessage: `Access to the wheel is removed after a nose poke, making future nose pokes less likely.`,
              }),
              caption: e.formatMessage({
                id: `learningBlock.operantConditioning.negativePunishment.caption`,
                defaultMessage: `Negative punishment: poke removes wheel.`,
              }),
            };
        }
      }),
      (x = (e, t) => b(e, t).caption),
      (S = (e, t) => {
        let { title: n, subtitle: r } = b(e, t);
        return e.formatMessage(
          {
            id: `learningBlock.operantConditioning.visualizationAlt`,
            defaultMessage: `{quadrant} example. {example}`,
          },
          { quadrant: n, example: r },
        );
      }));
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(`negative-punishment-28f98c16e6a6.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    E =
      `` +
      new URL(
        `negative-punishment@2x-8f086d08baa2.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var O;
function k() {
  return (k = e(() => {
    O =
      `` +
      new URL(
        `negative-punishment@3x-14b24b6e357d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var A;
function j() {
  return (j = e(() => {
    A =
      `` +
      new URL(
        `negative-reinforcement-c1f189adb38e.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var M;
function N() {
  return (N = e(() => {
    M =
      `` +
      new URL(
        `negative-reinforcement@2x-aca2c7bea28a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var P;
function F() {
  return (F = e(() => {
    P =
      `` +
      new URL(
        `negative-reinforcement@3x-e955dc9f30bb.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var I;
function ne() {
  return (ne = e(() => {
    I =
      `` +
      new URL(`positive-punishment-a3c36b1f89ba.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var L;
function R() {
  return (R = e(() => {
    L =
      `` +
      new URL(
        `positive-punishment@2x-a588bd149a75.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var z;
function B() {
  return (B = e(() => {
    z =
      `` +
      new URL(
        `positive-punishment@3x-7a2342b68a61.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var V;
function H() {
  return (H = e(() => {
    V =
      `` +
      new URL(
        `positive-reinforcement-1fa2bac0f032.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var U;
function W() {
  return (W = e(() => {
    U =
      `` +
      new URL(
        `positive-reinforcement@2x-1ec44f00a0c9.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var G;
function K() {
  return (K = e(() => {
    G =
      `` +
      new URL(
        `positive-reinforcement@3x-e5f56ee82e4a.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var q, J, Y, X, Z, Q, re, ie, ae;
function $() {
  return ($ = e(() => {
    (s(),
      (q = i()),
      n(),
      c(),
      d(),
      f(),
      C(),
      T(),
      D(),
      k(),
      j(),
      N(),
      F(),
      ne(),
      R(),
      B(),
      H(),
      W(),
      K(),
      g(),
      (J = a()),
      (Y = 288),
      (X = {
        "positive-reinforcement": { oneX: V, twoX: U, threeX: G },
        "negative-reinforcement": { oneX: A, twoX: M, threeX: P },
        "positive-punishment": { oneX: I, twoX: L, threeX: z },
        "negative-punishment": { oneX: w, twoX: E, threeX: O },
      }),
      (Z = (e, t) => Math.max(0, e.indexOf(t))),
      (Q = (e, t, n) => e[Math.round(t)] ?? n),
      (re = ({ values: e }) => {
        "use forget";
        let t = r();
        return (0, J.jsx)(u, {
          children: (0, J.jsx)(l, { children: x(t, e) }),
        });
      }),
      (ie = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          s = (e) => {
            (0, q.startTransition)(() => {
              n(
                (t) => v({ ...t, ...e }),
                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            });
          },
          c = i.formatMessage({
            id: `learningBlock.operantConditioning.behaviorControl.label`,
            defaultMessage: `Effect on future behavior`,
          }),
          l = i.formatMessage({
            id: `learningBlock.operantConditioning.behaviorControl.variable`,
            defaultMessage: `Future behavior`,
          }),
          u = i.formatMessage({
            id: `learningBlock.operantConditioning.behaviorControl.moreLikely`,
            defaultMessage: `More likely`,
          }),
          d = i.formatMessage({
            id: `learningBlock.operantConditioning.behaviorControl.lessLikely`,
            defaultMessage: `Less likely`,
          }),
          f = i.formatMessage({
            id: `learningBlock.operantConditioning.consequenceControl.label`,
            defaultMessage: `Consequence after behavior`,
          }),
          p = i.formatMessage({
            id: `learningBlock.operantConditioning.consequenceControl.variable`,
            defaultMessage: `Consequence`,
          }),
          m = i.formatMessage({
            id: `learningBlock.operantConditioning.consequenceControl.added`,
            defaultMessage: `Added`,
          }),
          h = i.formatMessage({
            id: `learningBlock.operantConditioning.consequenceControl.removed`,
            defaultMessage: `Removed`,
          }),
          g = { more_likely: u, less_likely: d },
          b = { added: m, removed: h };
        return (0, J.jsx)(ee, {
          screenReaderContent: (0, J.jsx)(t, {
            id: `learningBlock.operantConditioning.controlsDescription`,
            defaultMessage: `Choose whether future behavior becomes more or less likely and whether a consequence is added or removed after the behavior. Together, the choices identify one quadrant of operant conditioning.`,
          }),
          children: (0, J.jsx)(te, {
            inputs: [
              {
                min: 0,
                max: y.length - 1,
                step: 1,
                value: Z(y, a.behaviorEffect),
                variable: l,
                variableFormat: `text`,
                ariaLabel: c,
                options: y.map((e, t) => ({ value: t, label: g[e] })),
                onChange: (e) =>
                  s({ behaviorEffect: Q(y, e, a.behaviorEffect) }),
              },
              {
                min: 0,
                max: _.length - 1,
                step: 1,
                value: Z(_, a.stimulusChange),
                variable: p,
                variableFormat: `text`,
                ariaLabel: f,
                options: _.map((e, t) => ({ value: t, label: b[e] })),
                onChange: (e) =>
                  s({ stimulusChange: Q(_, e, a.stimulusChange) }),
              },
            ],
          }),
        });
      }),
      (ae = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = v(e),
          a = m(i),
          o = h(i).map((e) => X[e]);
        return (0, J.jsx)(p, {
          sources: X[a],
          prefetchSources: o,
          alt: S(n, i),
          presentationMode: t,
          width: Y,
          height: Y,
        });
      }));
  }))();
}
$();
export {
  re as OperantConditioningCaption,
  ie as OperantConditioningControls,
  ae as OperantConditioningVisualization,
};
//# sourceMappingURL=visualization-b81bb99541d9.js.map
