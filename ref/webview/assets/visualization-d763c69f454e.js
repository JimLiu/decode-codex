import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, s as o } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as s,
  n as c,
  r as l,
  t as u,
} from "./control-panel-8a714d48e044.js";
import { n as d, t as f } from "./learning-block-katex-c3eca68090f3.js";
import { i as p, r as m, t as h } from "./format-number-input-b026fe0339b2.js";
import { o as g, r as _ } from "./input-selector-0899bf1ff342.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import { i as b, r as x } from "./learning-block-stroke-9948196f3e51.js";
import { n as S, t as C } from "./learning-block-path-6cee608f096f.js";
import { n as ee, t as te } from "./escape-latex-text-77b4ee5f398b.js";
import { n as ne, t as re } from "./type-945e0105df87.js";
var w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (re(),
      (w = [`below`, `critical`, `above`]),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e) => {
        let { defaultValue: t, max: n, min: r } = ne.parameters.indexRatio;
        return {
          indexRatio: Number.isFinite(e.indexRatio) ? T(e.indexRatio, r, n) : t,
          stage: Number.isFinite(e.stage)
            ? T(Math.round(e.stage), 0, w.length - 1)
            : 1,
        };
      }),
      (D = (e) => (e * 180) / Math.PI),
      (O = (e) => (e * Math.PI) / 180),
      (k = (e) => {
        let t = E(e),
          n = D(Math.asin(t.indexRatio)),
          r = w[t.stage] ?? `critical`,
          i;
        switch (r) {
          case `below`:
            i = n * 0.7;
            break;
          case `critical`:
            i = n;
            break;
          case `above`:
            i = n + (90 - n) * 0.55;
        }
        let a =
          r === `above`
            ? null
            : r === `critical`
              ? 90
              : D(Math.asin(Math.sin(O(i)) / t.indexRatio));
        return {
          criticalAngleDegrees: n,
          incidentAngleDegrees: i,
          reflectedAngleDegrees: i,
          refractedAngleDegrees: a,
          indexRatio: t.indexRatio,
          stage: r,
        };
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (o(),
      n(),
      s(),
      v(),
      g(),
      ee(),
      p(),
      d(),
      S(),
      b(),
      A(),
      (j = i()),
      (M = { width: 400, height: 250 }),
      (N = 118),
      (P = { x: M.width / 2, y: N }),
      (F = 136),
      (I = 132),
      (L = (e) => (e * Math.PI) / 180),
      (R = (e, t, n = F) => {
        let r = L(e),
          i = t === `left` ? -1 : 1;
        return { x: P.x + i * Math.sin(r) * n, y: P.y + Math.cos(r) * n };
      }),
      (z = (e, t = I) => {
        let n = L(e);
        return { x: P.x + Math.sin(n) * t, y: P.y - Math.cos(n) * t };
      }),
      (B = ({ angleDegrees: e, direction: t, radius: n }) => {
        let r = L(e);
        if (t === `incident`) {
          let e = { x: P.x - Math.sin(r) * n, y: P.y + Math.cos(r) * n };
          return `M ${P.x} ${P.y + n} A ${n} ${n} 0 0 1 ${e.x} ${e.y}`;
        }
        let i =
            t === `reflected`
              ? { x: P.x + Math.sin(r) * n, y: P.y + Math.cos(r) * n }
              : { x: P.x + Math.sin(r) * n, y: P.y - Math.cos(r) * n },
          a = t === `reflected` ? P.y + n : P.y - n,
          o = t === `reflected` ? 0 : 1;
        return `M ${P.x} ${a} A ${n} ${n} 0 0 ${o} ${i.x} ${i.y}`;
      }),
      (V = (e, t) =>
        h(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 2,
          useGrouping: !1,
        })),
      (H = (e, t) =>
        h(e, t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 1,
          useGrouping: !1,
        })),
      (U = (e) => te(e)),
      (W = (e, t) => {
        switch (t) {
          case `below`:
            return e.formatMessage({
              id: `learningBlock.criticalAngleSineRelation.stage.below`,
              defaultMessage: `Below critical angle`,
            });
          case `critical`:
            return e.formatMessage({
              id: `learningBlock.criticalAngleSineRelation.stage.critical`,
              defaultMessage: `At critical angle`,
            });
          case `above`:
            return e.formatMessage({
              id: `learningBlock.criticalAngleSineRelation.stage.above`,
              defaultMessage: `Above critical angle`,
            });
        }
      }),
      (G = (e) =>
        _([
          { value: 0, label: W(e, `below`) },
          { value: 1, label: W(e, `critical`) },
          { value: 2, label: W(e, `above`) },
        ])),
      (K = (e, t) => {
        let n = U(H(e, t.incidentAngleDegrees)),
          r = U(H(e, t.criticalAngleDegrees)),
          i = U(V(e, t.indexRatio));
        return t.stage === `critical`
          ? `\\sin\\theta_c=${i}\\;\\Rightarrow\\;\\theta_c=${r}^{\\circ}`
          : `\\theta_i=${n}^{\\circ}${t.stage === `below` ? `<` : `>`}\\theta_c=${r}^{\\circ}`;
      }),
      (q = (e, t) => {
        switch (t) {
          case `below`:
            return e.formatMessage({
              id: `learningBlock.criticalAngleSineRelation.caption.below`,
              defaultMessage: `Refraction continues: the ray crosses the boundary and bends away from the normal`,
            });
          case `critical`:
            return e.formatMessage({
              id: `learningBlock.criticalAngleSineRelation.caption.critical`,
              defaultMessage: `Critical angle: the refracted ray travels along the boundary`,
            });
          case `above`:
            return e.formatMessage({
              id: `learningBlock.criticalAngleSineRelation.caption.above`,
              defaultMessage: `Total internal reflection: no ray crosses into medium 2`,
            });
        }
      }),
      (J = ({ values: e }) => {
        let t = r(),
          n = k(e);
        return (0, j.jsxs)(u, {
          children: [
            (0, j.jsx)(c, { content: K(t, n), format: `katex` }),
            (0, j.jsx)(c, { content: q(t, n.stage) }),
          ],
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = E(e),
          s = m(i),
          c = G(i),
          u = i.formatMessage({
            id: `learningBlock.criticalAngleSineRelation.rayStateLabel`,
            defaultMessage: `Ray`,
          }),
          d = i.formatMessage({
            id: `learningBlock.criticalAngleSineRelation.stageAriaLabel`,
            defaultMessage: `Incident angle compared with the critical angle`,
          }),
          f = i.formatMessage({
            id: `learningBlock.criticalAngleSineRelation.ratioAriaLabel`,
            defaultMessage: `Refractive-index ratio n 2 over n 1`,
          });
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.criticalAngleSineRelation.controlsDescription`,
            defaultMessage: `Choose a ray below, at, or above the critical angle. Adjust the lower-to-higher refractive-index ratio to see the critical direction move.`,
          }),
          children: (0, j.jsx)(y, {
            inputs: [
              {
                variable: u,
                min: 0,
                max: 2,
                step: 1,
                value: o.stage,
                options: c,
                showValueInput: !1,
                ariaLabel: d,
                ariaValueText: c[o.stage]?.label ?? c[1].label,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, stage: Math.round(e) }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `n_2/n_1`,
                variableFormat: `katex`,
                min: 0.5,
                max: 0.95,
                step: 0.01,
                value: o.indexRatio,
                displayValue: o.indexRatio,
                ariaLabel: f,
                ...s,
                onChange: (e) =>
                  n(
                    (t) => ({ ...t, indexRatio: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (X = ({ latex: e, point: t, width: n = 94 }) =>
        (0, j.jsx)(`foreignObject`, {
          x: t.x - n / 2,
          y: t.y - 13,
          width: n,
          height: 26,
          overflow: `visible`,
          children: (0, j.jsx)(`div`, {
            className: `text-token-text-primary flex h-full items-center justify-center text-xs font-semibold whitespace-nowrap`,
            children: (0, j.jsx)(f, {
              className: `whitespace-nowrap`,
              latex: e,
            }),
          }),
        })),
      (Z = ({ medium: e, isThumbnail: t, label: n, y: r }) =>
        (0, j.jsx)(`foreignObject`, {
          x: 32,
          y: r,
          width: 126,
          height: 30,
          overflow: `visible`,
          children: (0, j.jsxs)(`div`, {
            className: `text-token-text-secondary flex h-full items-center gap-2 text-xs font-semibold`,
            children: [
              t ? null : (0, j.jsx)(`span`, { children: n }),
              (0, j.jsx)(f, { latex: `n_${e}` }),
            ],
          }),
        })),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          a = t === `thumbnail`,
          o = R(i.incidentAngleDegrees, `left`),
          s = R(i.reflectedAngleDegrees, `right`),
          c = R(i.criticalAngleDegrees, `left`, F),
          l =
            i.refractedAngleDegrees == null ? null : z(i.refractedAngleDegrees),
          u = { x: 135, y: 163 },
          d = { x: 265, y: 163 },
          f = i.refractedAngleDegrees == null ? null : { x: 274, y: 76 },
          p = { x: 145, y: 211 },
          m = n.formatMessage({
            id: `learningBlock.criticalAngleSineRelation.normal`,
            defaultMessage: `normal`,
          }),
          h = n.formatMessage({
            id: `learningBlock.criticalAngleSineRelation.mediumOne`,
            defaultMessage: `Medium 1`,
          }),
          g = n.formatMessage({
            id: `learningBlock.criticalAngleSineRelation.mediumTwo`,
            defaultMessage: `Medium 2`,
          }),
          _ = U(H(n, i.criticalAngleDegrees)),
          v = U(H(n, i.incidentAngleDegrees)),
          y =
            i.refractedAngleDegrees == null
              ? null
              : U(H(n, i.refractedAngleDegrees)),
          b = n.formatMessage(
            {
              id: `learningBlock.criticalAngleSineRelation.visualizationAriaLabel`,
              defaultMessage: `Light travels from higher-index medium 1 toward lower-index medium 2. The index ratio n 2 over n 1 is {ratio}, so the critical angle is {criticalAngleCount, plural, one {{criticalAngle} degree} other {{criticalAngle} degrees}}. The incident angle is {incidentAngleCount, plural, one {{incidentAngle} degree} other {{incidentAngle} degrees}}, {stageDescription} The reflected angle equals the incident angle.`,
            },
            {
              ratio: V(n, i.indexRatio),
              criticalAngleCount: Number(i.criticalAngleDegrees.toFixed(1)),
              criticalAngle: H(n, i.criticalAngleDegrees),
              incidentAngleCount: Number(i.incidentAngleDegrees.toFixed(1)),
              incidentAngle: H(n, i.incidentAngleDegrees),
              stageDescription:
                i.stage === `below`
                  ? n.formatMessage({
                      id: `learningBlock.criticalAngleSineRelation.aria.below`,
                      defaultMessage: `which is below critical, so a refracted ray bends away from the normal.`,
                    })
                  : i.stage === `critical`
                    ? n.formatMessage({
                        id: `learningBlock.criticalAngleSineRelation.aria.critical`,
                        defaultMessage: `which equals critical, so the refracted ray lies along the boundary at 90 degrees to the normal.`,
                      })
                    : n.formatMessage({
                        id: `learningBlock.criticalAngleSineRelation.aria.above`,
                        defaultMessage: `which is above critical, so total internal reflection occurs and no refracted ray enters medium 2.`,
                      }),
            },
          ),
          S = i.stage !== `critical`;
        return (0, j.jsx)(`div`, {
          className: a
            ? `text-token-text-primary h-full w-full`
            : `text-token-text-primary flex h-[280px] w-full items-center justify-center`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${M.width} ${M.height}`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            "aria-label": b,
            children: [
              (0, j.jsx)(`rect`, {
                x: 24,
                y: 24,
                width: 352,
                height: 94,
                rx: 8,
                fill: `var(--bg-secondary)`,
                opacity: 0.72,
              }),
              (0, j.jsx)(x, {
                from: { x: 24, y: N },
                to: { x: 376, y: N },
                variant: `solidNeutral`,
                opacity: 0.55,
                strokeWidth: 1.5,
              }),
              (0, j.jsx)(x, {
                from: { x: P.x, y: 28 },
                to: { x: P.x, y: 226 },
                variant: `guideDashed`,
                opacity: 0.36,
              }),
              S
                ? (0, j.jsxs)(j.Fragment, {
                    children: [
                      (0, j.jsx)(x, {
                        from: c,
                        to: P,
                        variant: `guideDashed`,
                        color: `var(--learning-block-color-primary)`,
                        opacity: 0.55,
                      }),
                      (0, j.jsx)(C, {
                        path: B({
                          angleDegrees: i.criticalAngleDegrees,
                          direction: `incident`,
                          radius: 67,
                        }),
                        variant: `guideDashed`,
                        color: `var(--learning-block-color-primary)`,
                        opacity: 0.55,
                      }),
                    ],
                  })
                : null,
              (0, j.jsx)(x, {
                from: o,
                to: P,
                variant: `roundedArrowAccent`,
                color: `var(--learning-block-color-primary)`,
                strokeWidth: 2.5,
              }),
              (0, j.jsx)(x, {
                from: P,
                to: s,
                variant: `roundedArrowAccent`,
                color:
                  i.stage === `above`
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-companion)`,
                opacity: i.stage === `above` ? 1 : 0.68,
                strokeWidth: i.stage === `above` ? 2.5 : 2,
              }),
              l
                ? (0, j.jsx)(x, {
                    from: P,
                    to: l,
                    variant: `roundedArrowAccent`,
                    color: `var(--learning-block-accent)`,
                    strokeWidth: 2.5,
                  })
                : null,
              (0, j.jsx)(C, {
                path: B({
                  angleDegrees: i.incidentAngleDegrees,
                  direction: `incident`,
                  radius: 30,
                }),
                color: `var(--learning-block-color-primary)`,
                strokeWidth: 1.5,
              }),
              (0, j.jsx)(C, {
                path: B({
                  angleDegrees: i.reflectedAngleDegrees,
                  direction: `reflected`,
                  radius: 30,
                }),
                color:
                  i.stage === `above`
                    ? `var(--learning-block-accent)`
                    : `var(--learning-block-color-companion)`,
                strokeWidth: 1.5,
                opacity: i.stage === `above` ? 1 : 0.68,
              }),
              i.refractedAngleDegrees == null
                ? null
                : (0, j.jsx)(C, {
                    path: B({
                      angleDegrees: i.refractedAngleDegrees,
                      direction: `refracted`,
                      radius: 30,
                    }),
                    color: `var(--learning-block-accent)`,
                    strokeWidth: 1.5,
                  }),
              (0, j.jsx)(`circle`, {
                cx: P.x,
                cy: P.y,
                r: 3.5,
                fill: `var(--learning-block-accent)`,
                stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                strokeWidth: 1.5,
              }),
              (0, j.jsx)(Z, { medium: 2, label: g, y: 35, isThumbnail: a }),
              (0, j.jsx)(Z, { medium: 1, label: h, y: 183, isThumbnail: a }),
              a
                ? null
                : (0, j.jsx)(`foreignObject`, {
                    x: 207,
                    y: 31,
                    width: 72,
                    height: 26,
                    children: (0, j.jsx)(`div`, {
                      className: `text-token-text-tertiary text-xs`,
                      children: m,
                    }),
                  }),
              a
                ? null
                : (0, j.jsxs)(j.Fragment, {
                    children: [
                      (0, j.jsx)(X, {
                        point: u,
                        width: 84,
                        latex:
                          i.stage === `critical`
                            ? `\\theta_c=${_}^{\\circ}`
                            : `\\theta_i=${v}^{\\circ}`,
                      }),
                      (0, j.jsx)(X, {
                        point: d,
                        width: 84,
                        latex: `\\\\theta_r=\\\\theta_i`,
                      }),
                      S
                        ? (0, j.jsx)(X, {
                            point: p,
                            latex: `\\theta_c=${_}^{\\circ}`,
                          })
                        : null,
                      f && y
                        ? (0, j.jsx)(X, {
                            point: f,
                            width: 86,
                            latex: `\\theta_2=${y}^{\\circ}`,
                          })
                        : null,
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  J as CriticalAngleSineRelationCaption,
  Y as CriticalAngleSineRelationControls,
  Q as CriticalAngleSineRelationVisualization,
};
//# sourceMappingURL=visualization-d763c69f454e.js.map
