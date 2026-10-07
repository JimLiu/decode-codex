import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as ee,
  t as d,
} from "./control-panel-8a714d48e044.js";
import { r as te, t as ne } from "./input-selector-group-55b516b8b3e2.js";
import { i as re, r as f } from "./learning-block-stroke-9948196f3e51.js";
import { n as p, t as m } from "./type-e52ae9a5f679.js";
var h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (m(),
      (h = {
        a: {
          min: p.parameters.a.min,
          max: p.parameters.a.max,
          step: 0.05,
          defaultValue: p.parameters.a.defaultValue,
        },
        b: {
          min: p.parameters.b.min,
          max: p.parameters.b.max,
          step: 0.05,
          defaultValue: p.parameters.b.defaultValue,
        },
        directEffect: {
          min: p.parameters.directEffect.min,
          max: p.parameters.directEffect.max,
          step: 0.05,
          defaultValue: p.parameters.directEffect.defaultValue,
        },
      }),
      h.a.defaultValue,
      h.b.defaultValue,
      h.directEffect.defaultValue,
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e, t) => {
        let n = Number.isFinite(e) ? e : t.defaultValue;
        return g(n, t.min, t.max);
      }),
      (v = (e) => ({
        a: _(e.a, h.a),
        b: _(e.b, h.b),
        directEffect: _(e.directEffect, h.directEffect),
      })),
      (y = (e) => {
        let t = v(e),
          n = t.a * t.b,
          r = t.directEffect + n;
        return { ...t, indirectEffect: n, totalEffect: r };
      }),
      (b = 5),
      (x = 5),
      (S = (e) => {
        let t = g(Math.abs(e), 0, 1);
        return Array.from({ length: b }, (e, n) => {
          let r = g(t * b - n, 0, 1);
          return r > 0 ? { phase: n / b, radius: x * Math.sqrt(r) } : null;
        }).filter((e) => e !== null);
      }));
  }))();
}
var w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  K,
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (c(),
      n(),
      l(),
      te(),
      re(),
      a(),
      C(),
      (w = i()),
      (T = { width: 432, height: 276 }),
      (E = { width: 112, height: 68 }),
      (D = {
        mediator: { x: 216, y: 76 },
        predictor: { x: 72, y: 148 },
        outcome: { x: 360, y: 148 },
        summaryY: 214,
      }),
      (O = 2.5),
      (k = `var(--learning-block-color-primary)`),
      (A = `var(--learning-block-color-companion)`),
      (j = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (M = 5e-4),
      (N = 4),
      (P = {
        a: `a`,
        b: `b`,
        c: `c`,
        cPrime: `c′`,
        mediator: `M`,
        outcome: `Y`,
        predictor: `X`,
      }),
      (F = (e, t) => {
        let n = t.x - e.x,
          r = t.y - e.y,
          i =
            1 / Math.sqrt((n / (E.width / 2)) ** 2 + (r / (E.height / 2)) ** 2);
        return {
          start: { x: e.x + n * i, y: e.y + r * i },
          end: { x: t.x - n * i, y: t.y - r * i },
        };
      }),
      (I = { a: F(D.predictor, D.mediator), b: F(D.mediator, D.outcome) }),
      (L = F(D.predictor, D.outcome)),
      (R = [D.predictor, D.mediator, D.outcome]),
      (z = [D.predictor, D.outcome]),
      D.predictor,
      D.mediator,
      D.outcome,
      I.a,
      I.b,
      (B = (e, t, n) => Math.min(Math.max(e, t), n)),
      (V = (e, t) => {
        let n = e
            .slice(1)
            .map((t, n) => Math.hypot(t.x - e[n].x, t.y - e[n].y)),
          r = n.reduce((e, t) => e + t, 0),
          i = B(t, 0, 1) * r,
          a = 0;
        for (let t = 0; t < n.length; t += 1) {
          let r = n[t],
            o = a + r;
          if (i <= o || t === n.length - 1) {
            let n = e[t],
              o = e[t + 1],
              s = r === 0 ? 0 : (i - a) / r;
            return { x: n.x + (o.x - n.x) * s, y: n.y + (o.y - n.y) * s };
          }
          a = o;
        }
        return e.at(-1) ?? { x: 0, y: 0 };
      }),
      (H = (e) => (Math.abs(e) < M ? 0 : e)),
      (U = (e, t, n = !1) =>
        e.formatNumber(H(t), {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          signDisplay: n ? `exceptZero` : `auto`,
          useGrouping: !1,
        })),
      (W = ({ children: e, height: t, width: n, x: r, y: i }) =>
        (0, w.jsx)(`foreignObject`, {
          x: r,
          y: i,
          width: n,
          height: t,
          children: e,
        })),
      (G = ({ color: e, formattedValue: t, symbol: n, x: r, y: i }) =>
        (0, w.jsx)(W, {
          x: r - 52,
          y: i - 12,
          width: 104,
          height: 24,
          children: (0, w.jsxs)(`div`, {
            className: `flex h-full w-full items-center justify-center text-xs font-semibold`,
            style: { color: e },
            children: [n, ` = `, t],
          }),
        })),
      (K = ({ borderColor: e, label: t, symbol: n, x: r, y: i }) =>
        (0, w.jsxs)(`g`, {
          "data-mediation-node": n,
          children: [
            (0, w.jsx)(`ellipse`, {
              cx: r,
              cy: i,
              rx: E.width / 2,
              ry: E.height / 2,
              fill: j,
              stroke: e,
              strokeWidth: `2`,
            }),
            (0, w.jsx)(W, {
              x: r - E.width / 2 + 8,
              y: i - E.height / 2 + 5,
              width: E.width - 16,
              height: E.height - 10,
              children: (0, w.jsxs)(`div`, {
                className: `text-token-text-primary flex h-full w-full flex-col items-center justify-center px-1 text-center leading-tight`,
                children: [
                  (0, w.jsx)(`span`, {
                    className: `text-xs font-semibold`,
                    children: n,
                  }),
                  (0, w.jsx)(`span`, { className: `text-xs`, children: t }),
                ],
              }),
            }),
          ],
        })),
      (q = ({ color: e, formattedValue: t, label: n, centerX: r }) =>
        (0, w.jsx)(W, {
          x: r - 50,
          y: D.summaryY,
          width: 100,
          height: 48,
          children: (0, w.jsxs)(`div`, {
            className: `flex h-full w-full flex-col items-center justify-start px-1 text-center leading-tight`,
            children: [
              (0, w.jsx)(`span`, {
                className: `text-token-text-secondary text-xs`,
                children: n,
              }),
              (0, w.jsx)(`span`, {
                className: `text-xs font-semibold`,
                style: { color: e },
                children: t,
              }),
            ],
          }),
        })),
      (J = ({ color: e, dots: t, progress: n, route: r, routeName: i }) =>
        (0, w.jsx)(`g`, {
          "data-mediation-signal": i,
          "aria-hidden": `true`,
          children: t.map((t, a) => {
            let o = (n + t.phase) % 1,
              s = V(r, o);
            return (0, w.jsx)(
              `circle`,
              {
                "data-signal-dot": i,
                "data-signal-progress": o.toFixed(3),
                cx: s.x,
                cy: s.y,
                r: t.radius,
                fill: e,
                stroke: j,
                strokeWidth: `1`,
              },
              a,
            );
          }),
        })),
      (Y = ({ state: e, progress: t, isThumbnail: n }) => {
        let i = r(),
          a = {
            predictor: i.formatMessage({
              id: `learningBlock.mediationIndirectEffect.predictorLabel`,
              defaultMessage: `Predictor`,
            }),
            mediator: i.formatMessage({
              id: `learningBlock.mediationIndirectEffect.mediatorLabel`,
              defaultMessage: `Mediator`,
            }),
            outcome: i.formatMessage({
              id: `learningBlock.mediationIndirectEffect.outcomeLabel`,
              defaultMessage: `Outcome`,
            }),
            directEffect: i.formatMessage({
              id: `learningBlock.mediationIndirectEffect.directEffectLabel`,
              defaultMessage: `Direct effect`,
            }),
            indirectEffect: i.formatMessage({
              id: `learningBlock.mediationIndirectEffect.indirectEffectLabel`,
              defaultMessage: `Indirect effect`,
            }),
            totalEffect: i.formatMessage({
              id: `learningBlock.mediationIndirectEffect.totalEffectLabel`,
              defaultMessage: `Total effect`,
            }),
          },
          o = i.formatMessage(
            {
              id: `learningBlock.mediationIndirectEffect.visualizationDescription`,
              defaultMessage: `Simple linear mediation model. Path coefficient {pathA} from predictor {predictor} to mediator {mediator} is {aValue}. Coefficient {pathB} from {mediator} to outcome {outcome}, controlling for {predictor}, is {bValue}. Direct-effect coefficient {cPrime} from {predictor} to {outcome}, controlling for {mediator}, is {direct}. The indirect effect {pathA} times {pathB} is {indirect}, and total effect {c} is {total}.`,
            },
            {
              pathA: P.a,
              pathB: P.b,
              c: P.c,
              cPrime: P.cPrime,
              mediator: P.mediator,
              outcome: P.outcome,
              predictor: P.predictor,
              aValue: U(i, e.a),
              bValue: U(i, e.b),
              direct: U(i, e.directEffect),
              indirect: U(i, e.indirectEffect),
              total: U(i, e.totalEffect),
            },
          ),
          s = S(e.indirectEffect),
          c = S(e.directEffect);
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center overflow-hidden`,
          children: (0, w.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: n ? `0 22 ${T.width} 180` : `0 0 ${T.width} ${T.height}`,
            role: `img`,
            "aria-label": o,
            className: `h-full w-full max-w-[640px]`,
            children: [
              (0, w.jsx)(f, {
                "data-mediation-path": `a`,
                from: I.a.start,
                to: I.a.end,
                variant: `roundedArrowAccent`,
                color: k,
                strokeWidth: O,
              }),
              (0, w.jsx)(f, {
                "data-mediation-path": `b`,
                from: I.b.start,
                to: I.b.end,
                variant: `roundedArrowAccent`,
                color: k,
                strokeWidth: O,
              }),
              (0, w.jsx)(f, {
                "data-mediation-path": `direct`,
                from: L.start,
                to: L.end,
                variant: `roundedArrowAccent`,
                color: A,
                strokeWidth: O,
              }),
              (0, w.jsx)(G, {
                color: k,
                formattedValue: U(i, e.a, !0),
                symbol: P.a,
                x: 130,
                y: 34,
              }),
              (0, w.jsx)(G, {
                color: k,
                formattedValue: U(i, e.b, !0),
                symbol: P.b,
                x: 302,
                y: 34,
              }),
              (0, w.jsx)(G, {
                color: A,
                formattedValue: U(i, e.directEffect, !0),
                symbol: P.cPrime,
                x: 216,
                y: 164,
              }),
              (0, w.jsx)(J, {
                color: k,
                dots: s,
                progress: t,
                route: R,
                routeName: `indirect`,
              }),
              (0, w.jsx)(J, {
                color: A,
                dots: c,
                progress: t,
                route: z,
                routeName: `direct`,
              }),
              (0, w.jsx)(K, {
                borderColor: `var(--border-heavy)`,
                label: a.predictor,
                symbol: P.predictor,
                x: D.predictor.x,
                y: D.predictor.y,
              }),
              (0, w.jsx)(K, {
                borderColor: k,
                label: a.mediator,
                symbol: P.mediator,
                x: D.mediator.x,
                y: D.mediator.y,
              }),
              (0, w.jsx)(K, {
                borderColor: `var(--border-heavy)`,
                label: a.outcome,
                symbol: P.outcome,
                x: D.outcome.x,
                y: D.outcome.y,
              }),
              n
                ? null
                : (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(q, {
                        color: A,
                        formattedValue: U(i, e.directEffect, !0),
                        label: a.directEffect,
                        centerX: 80,
                      }),
                      (0, w.jsx)(q, {
                        color: k,
                        formattedValue: U(i, e.indirectEffect, !0),
                        label: a.indirectEffect,
                        centerX: 192,
                      }),
                      (0, w.jsx)(q, {
                        color: `var(--text-primary)`,
                        formattedValue: U(i, e.totalEffect, !0),
                        label: a.totalEffect,
                        centerX: 304,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = y(e);
        return (0, w.jsx)(d, {
          children: (0, w.jsx)(u, {
            children: (0, w.jsx)(t, {
              id: `learningBlock.mediationIndirectEffect.effectDecompositionCaption`,
              defaultMessage: `Indirect effect {indirectValue} plus direct effect {directValue} gives total effect {totalValue}`,
              values: {
                directValue: U(n, i.directEffect, !0),
                indirectValue: U(n, i.indirectEffect, !0),
                totalValue: U(n, i.totalEffect, !0),
              },
            }),
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = v(e),
          o = (e) => {
            n(
              (t) => v({ ...t, ...e }),
              s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
            );
          };
        return (0, w.jsx)(ee, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.mediationIndirectEffect.controlsDescription`,
            defaultMessage: `Adjust path coefficient {a} from predictor {predictor} to mediator {mediator}, coefficient {b} from {mediator} to outcome {outcome} while controlling for {predictor}, and direct-effect coefficient {cPrime} from {predictor} to {outcome} while controlling for {mediator}. In this simple linear mediation model, the indirect effect is {a} times {b} and total effect {c} equals {cPrime} plus {a} times {b}.`,
            values: P,
          }),
          children: (0, w.jsx)(ne, {
            inputs: [
              {
                variable: `a`,
                variableFormat: `katex`,
                min: h.a.min,
                max: h.a.max,
                step: h.a.step,
                value: a.a,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.mediationIndirectEffect.pathAControlLabel`,
                    defaultMessage: `Path coefficient {a}, predictor {predictor} to mediator {mediator}`,
                  },
                  P,
                ),
                formatValueForInput: (e) => U(i, e),
                onChange: (e) => o({ a: e }),
              },
              {
                variable: `b`,
                variableFormat: `katex`,
                min: h.b.min,
                max: h.b.max,
                step: h.b.step,
                value: a.b,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.mediationIndirectEffect.pathBControlLabel`,
                    defaultMessage: `Path coefficient {b}, mediator {mediator} to outcome {outcome}, controlling for {predictor}`,
                  },
                  P,
                ),
                formatValueForInput: (e) => U(i, e),
                onChange: (e) => o({ b: e }),
              },
              {
                variable: `c^{\\prime}`,
                variableFormat: `katex`,
                min: h.directEffect.min,
                max: h.directEffect.max,
                step: h.directEffect.step,
                value: a.directEffect,
                ariaLabel: i.formatMessage(
                  {
                    id: `learningBlock.mediationIndirectEffect.directPathControlLabel`,
                    defaultMessage: `Direct-effect coefficient {cPrime}, predictor {predictor} to outcome {outcome}, controlling for {mediator}`,
                  },
                  P,
                ),
                formatValueForInput: (e) => U(i, e),
                onChange: (e) => o({ directEffect: e }),
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = y(e);
        if (t === `thumbnail`)
          return (0, w.jsx)(`div`, {
            className: `h-full w-full p-3`,
            children: (0, w.jsx)(Y, {
              state: i,
              progress: 0.55,
              isThumbnail: !0,
            }),
          });
        let a = n.formatMessage({
          id: `learningBlock.mediationIndirectEffect.timelineAriaLabel`,
          defaultMessage: `Mediation effect animation controls`,
        });
        return (0, w.jsx)(`div`, {
          className: `h-full min-h-[260px] w-full p-6`,
          children: (0, w.jsx)(o, {
            ariaLabel: a,
            durationSeconds: N,
            timeStepSeconds: 0.04,
            endPauseSeconds: 0.4,
            children: ({ progress: e }) =>
              (0, w.jsx)(Y, { state: i, progress: e, isThumbnail: !1 }),
          }),
        });
      }));
  }))();
}
$();
export {
  X as MediationIndirectEffectCaption,
  Z as MediationIndirectEffectControls,
  Q as MediationIndirectEffectVisualization,
};
//# sourceMappingURL=visualization-6ac909aff89c.js.map
