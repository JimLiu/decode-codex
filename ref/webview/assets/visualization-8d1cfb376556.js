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
import { i as d, o as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { a as g, n as _ } from "./math-block-plane-d8cc6fa3a926.js";
import {
  a as v,
  n as y,
  o as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import { n as C, t as w } from "./type-3854ea3b6661.js";
var T, E, D, O, k;
function A() {
  return (A = e(() => {
    (w(),
      (T = (e, t, n) => Math.min(Math.max(e, t), n)),
      (E = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return T(n, t.min, t.max);
      }),
      (D = (e) => (e * Math.PI) / 180),
      (O = (e) => ({
        leftAngleDegrees: E(e.leftAngleDegrees, C.parameters.leftAngleDegrees),
        rightAngleDegrees: E(
          e.rightAngleDegrees,
          C.parameters.rightAngleDegrees,
        ),
        weightNewtons: E(e.weightNewtons, C.parameters.weightNewtons),
      })),
      (k = (e) => {
        let t = O(e),
          n = D(t.leftAngleDegrees),
          r = D(t.rightAngleDegrees),
          i = Math.sin(n + r),
          a = (t.weightNewtons * Math.cos(r)) / i,
          o = (t.weightNewtons * Math.cos(n)) / i;
        return {
          ...t,
          leftHorizontalComponent: a * Math.cos(n),
          leftTension: a,
          leftVerticalComponent: a * Math.sin(n),
          rightHorizontalComponent: o * Math.cos(r),
          rightTension: o,
          rightVerticalComponent: o * Math.sin(r),
        };
      }));
  }))();
}
var j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, ee;
function te() {
  return (te = e(() => {
    (o(),
      n(),
      y(),
      s(),
      m(),
      x(),
      d(),
      g(),
      A(),
      w(),
      (j = i()),
      (M = C.parameters.leftAngleDegrees),
      (N = C.parameters.rightAngleDegrees),
      (P = C.parameters.weightNewtons),
      (F = { baseMin: M.min, baseMax: M.max, step: 1 }),
      (I = { baseMin: P.min, baseMax: P.max, step: 10 }),
      (L = {
        angleGuideLength: 36,
        cableMaxRise: 105,
        cableMaxSpan: 280,
        loadGap: 14,
        loadHeight: 28,
        loadWidth: 68,
        maxTensionArrowLength: 160,
        railHalfWidth: 150,
        railY: 100,
        viewport: { xMin: -170, xMax: 170, yMin: -150, yMax: 130 },
      }),
      (R = `var(--learning-block-color-primary)`),
      (z = `var(--learning-block-color-companion)`),
      (B = `var(--learning-block-accent)`),
      (V = `var(--text-secondary)`),
      (H = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (U = (e) => (e * Math.PI) / 180),
      (W = (e, t) => {
        let n = U(e),
          r = U(t),
          i = 1 / Math.tan(n) + 1 / Math.tan(r),
          a = Math.min(L.cableMaxRise, L.cableMaxSpan / i),
          o = a * i,
          s = { x: -o / 2, y: L.railY };
        return {
          leftAnchor: s,
          rightAnchor: { x: o / 2, y: L.railY },
          ring: { x: s.x + a / Math.tan(n), y: L.railY - a },
        };
      }),
      (G = P.max / (2 * Math.sin(U(M.min)))),
      (K = L.maxTensionArrowLength / G),
      (q = (e) => e * K),
      (J = (e, t, n, r) => {
        let i = U(t),
          a = q(r);
        return {
          x: e.x + (n === `left` ? -1 : 1) * Math.cos(i) * a,
          y: e.y + Math.sin(i) * a,
        };
      }),
      (Y = (e) => {
        let t = k(e),
          n = W(t.leftAngleDegrees, t.rightAngleDegrees),
          r = J(n.ring, t.leftAngleDegrees, `left`, t.leftTension),
          i = J(n.ring, t.rightAngleDegrees, `right`, t.rightTension),
          a = n.ring.y - L.loadGap,
          o = a - L.loadHeight,
          s = { x: n.ring.x, y: o };
        return {
          cable: n,
          leftTensionTip: r,
          loadBottom: o,
          loadTop: a,
          rightTensionTip: i,
          solution: t,
          weightEnd: { x: n.ring.x, y: o - q(t.weightNewtons) },
          weightStart: s,
        };
      }),
      (X = (e, t, n = 1) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
        })),
      (Z = (e, t) => S(X(e, t))),
      (Q = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = k(e),
          i = (n.leftHorizontalComponent + n.rightHorizontalComponent) / 2,
          a = String.raw`\begin{aligned}T_L&=${Z(t, n.leftTension)}\,\mathrm{N}\quad&T_R&=${Z(t, n.rightTension)}\,\mathrm{N}\\T_{Lx}&=T_{Rx}=${Z(t, i)}\,\mathrm{N}\\T_{Ly}+T_{Ry}&=W=${Z(t, n.weightNewtons)}\,\mathrm{N}\end{aligned}`;
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, { content: a, format: `katex` }),
        });
      }),
      ($ = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = O(e),
          c = p(o),
          u = v({
            allowed: M,
            control: F,
            onChange: (e) =>
              i(
                { ...s, leftAngleDegrees: e },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: s.leftAngleDegrees,
            valuesVersion: n,
          }),
          d = v({
            allowed: N,
            control: F,
            onChange: (e) =>
              i(
                { ...s, rightAngleDegrees: e },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: s.rightAngleDegrees,
            valuesVersion: n,
          }),
          m = v({
            allowed: P,
            control: I,
            onChange: (e) =>
              i(
                { ...s, weightNewtons: e },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: s.weightNewtons,
            valuesVersion: n,
          }),
          g = o.formatMessage({
            id: `learningBlock.twoCableEquilibrium.leftAngleControl`,
            defaultMessage: `Left cable angle above horizontal`,
          }),
          _ = o.formatMessage({
            id: `learningBlock.twoCableEquilibrium.rightAngleControl`,
            defaultMessage: `Right cable angle above horizontal`,
          }),
          y = o.formatMessage({
            id: `learningBlock.twoCableEquilibrium.weightControl`,
            defaultMessage: `Load weight`,
          }),
          b = (e) =>
            o.formatMessage(
              {
                id: `learningBlock.twoCableEquilibrium.angleAriaValue`,
                defaultMessage: `{angleCount, plural, one {{angle} degree} other {{angle} degrees}} above horizontal`,
              },
              { angle: X(o, e, 2), angleCount: e },
            ),
          x = o.formatMessage(
            {
              id: `learningBlock.twoCableEquilibrium.weightAriaValue`,
              defaultMessage: `{weightNewtonsCount, plural, one {{weightNewtons} newton} other {{weightNewtons} newtons}}`,
            },
            {
              weightNewtonsCount: f(m.safeValue, { maximumFractionDigits: 2 }),
              weightNewtons: X(o, m.safeValue, 2),
            },
          );
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.twoCableEquilibrium.controlsDescription`,
            defaultMessage: `Adjust each cable's angle above horizontal and the load weight. The force diagram updates both tensions and their horizontal and vertical components.`,
          }),
          children: (0, j.jsx)(h, {
            inputs: [
              {
                variable: `\\theta_L`,
                variableFormat: `katex`,
                unit: `°`,
                ...u.inputSelectorProps,
                ariaLabel: g,
                ariaValueText: b(u.safeValue),
                ...c,
              },
              {
                variable: `\\theta_R`,
                variableFormat: `katex`,
                unit: `°`,
                ...d.inputSelectorProps,
                ariaLabel: _,
                ariaValueText: b(d.safeValue),
                ...c,
              },
              {
                variable: `W`,
                variableFormat: `katex`,
                unit: `N`,
                ...m.inputSelectorProps,
                ariaLabel: y,
                ariaValueText: x,
                ...c,
              },
            ],
          }),
        });
      }),
      (ee = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = b({ allowed: M, control: F, value: e.leftAngleDegrees }),
          a = b({ allowed: N, control: F, value: e.rightAngleDegrees }),
          o = b({ allowed: P, control: I, value: e.weightNewtons }),
          s = Y({
            leftAngleDegrees: i.safeValue,
            rightAngleDegrees: a.safeValue,
            weightNewtons: o.safeValue,
          }),
          { cable: c, leftTensionTip: l, rightTensionTip: u, solution: d } = s,
          p = t === `thumbnail`,
          m = X(n, d.leftTension),
          h = X(n, d.rightTension),
          g = X(n, d.weightNewtons),
          v = X(n, d.leftAngleDegrees, 2),
          y = X(n, d.rightAngleDegrees, 2),
          x = X(
            n,
            (d.leftHorizontalComponent + d.rightHorizontalComponent) / 2,
          ),
          S = X(n, d.leftVerticalComponent),
          C = X(n, d.rightVerticalComponent),
          w = n.formatMessage(
            {
              id: `learningBlock.twoCableEquilibrium.visualizationDescription`,
              defaultMessage: `A load of {weightNewtonsCount, plural, one {{weightNewtons} newton} other {{weightNewtons} newtons}} is held in static equilibrium. The left cable is {leftAngleDegreesCount, plural, one {{leftAngleDegrees} degree} other {{leftAngleDegrees} degrees}} above horizontal with {leftTensionCount, plural, one {{leftTension} newton} other {{leftTension} newtons}} of tension. The right cable is {rightAngleDegreesCount, plural, one {{rightAngleDegrees} degree} other {{rightAngleDegrees} degrees}} above horizontal with {rightTensionCount, plural, one {{rightTension} newton} other {{rightTension} newtons}} of tension. Their opposing horizontal components are both {horizontalComponentCount, plural, one {{horizontalComponent} newton} other {{horizontalComponent} newtons}}. Their upward components, {leftVerticalComponentCount, plural, one {{leftVerticalComponent} newton} other {{leftVerticalComponent} newtons}} and {rightVerticalComponentCount, plural, one {{rightVerticalComponent} newton} other {{rightVerticalComponent} newtons}}, add to the load weight.`,
            },
            {
              weightNewtonsCount: f(d.weightNewtons, {
                maximumFractionDigits: 1,
              }),
              leftTensionCount: f(d.leftTension, { maximumFractionDigits: 1 }),
              rightTensionCount: f(d.rightTension, {
                maximumFractionDigits: 1,
              }),
              horizontalComponentCount: f(
                (d.leftHorizontalComponent + d.rightHorizontalComponent) / 2,
                { maximumFractionDigits: 1 },
              ),
              leftVerticalComponentCount: f(d.leftVerticalComponent, {
                maximumFractionDigits: 1,
              }),
              rightVerticalComponentCount: f(d.rightVerticalComponent, {
                maximumFractionDigits: 1,
              }),
              horizontalComponent: x,
              leftAngleDegrees: v,
              leftAngleDegreesCount: f(d.leftAngleDegrees, {
                maximumFractionDigits: 1,
              }),
              leftTension: m,
              leftVerticalComponent: S,
              rightAngleDegrees: y,
              rightAngleDegreesCount: f(d.rightAngleDegrees, {
                maximumFractionDigits: 1,
              }),
              rightTension: h,
              rightVerticalComponent: C,
              weightNewtons: g,
            },
          ),
          T = { x: c.ring.x - L.angleGuideLength, y: c.ring.y },
          E = { x: c.ring.x + L.angleGuideLength, y: c.ring.y },
          D = [
            {
              from: { x: -L.railHalfWidth, y: L.railY },
              to: { x: L.railHalfWidth, y: L.railY },
              kind: `axis`,
              stroke: `var(--border-heavy)`,
              strokeWidth: 1.4,
            },
            {
              id: `left-cable`,
              from: c.ring,
              to: c.leftAnchor,
              label: p ? void 0 : `θₗ`,
              labelPlacement: d.leftAngleDegrees <= 35 ? `above` : `left`,
              labelStyle: `foreground_text`,
              stroke: V,
              strokeWidth: 2.6,
            },
            {
              id: `right-cable`,
              from: c.ring,
              to: c.rightAnchor,
              label: p ? void 0 : `θᵣ`,
              labelPlacement: d.rightAngleDegrees <= 35 ? `above` : `right`,
              labelStyle: `foreground_text`,
              stroke: V,
              strokeWidth: 2.6,
            },
            {
              id: `left-angle-baseline`,
              from: c.ring,
              to: T,
              kind: `guide`,
              opacity: 0,
            },
            {
              id: `right-angle-baseline`,
              from: c.ring,
              to: E,
              kind: `guide`,
              opacity: 0,
            },
            {
              from: c.ring,
              to: { x: l.x, y: c.ring.y },
              kind: `guide`,
              stroke: R,
              strokeWidth: 1.2,
              opacity: 0.56,
            },
            {
              from: { x: l.x, y: c.ring.y },
              to: l,
              kind: `guide`,
              stroke: R,
              strokeWidth: 1.2,
              opacity: 0.56,
            },
            {
              from: c.ring,
              to: { x: u.x, y: c.ring.y },
              kind: `guide`,
              stroke: z,
              strokeWidth: 1.2,
              opacity: 0.56,
            },
            {
              from: { x: u.x, y: c.ring.y },
              to: u,
              kind: `guide`,
              stroke: z,
              strokeWidth: 1.2,
              opacity: 0.56,
            },
            {
              from: c.ring,
              to: { x: c.ring.x, y: s.loadTop },
              stroke: V,
              strokeWidth: 1.8,
            },
            {
              from: c.ring,
              to: l,
              endMarker: `arrow`,
              label: p ? void 0 : `Tₗ`,
              labelPlacement: d.leftAngleDegrees <= 35 ? `left` : `right`,
              labelStyle: `foreground_text`,
              stroke: R,
              strokeWidth: 2.8,
            },
            {
              from: c.ring,
              to: u,
              endMarker: `arrow`,
              label: p ? void 0 : `Tᵣ`,
              labelPlacement: d.rightAngleDegrees <= 35 ? `right` : `left`,
              labelStyle: `foreground_text`,
              stroke: z,
              strokeWidth: 2.8,
            },
            {
              from: s.weightStart,
              to: s.weightEnd,
              endMarker: `arrow`,
              label: p ? void 0 : `W`,
              labelPlacement: `below`,
              labelStyle: `foreground_text`,
              stroke: B,
              strokeWidth: 2.8,
            },
          ],
          O = p
            ? []
            : [
                { segmentIds: [`left-angle-baseline`, `left-cable`] },
                { segmentIds: [`right-cable`, `right-angle-baseline`] },
              ],
          k = [
            {
              kind: `highlight`,
              points: [
                { x: c.ring.x - L.loadWidth / 2, y: s.loadTop },
                { x: c.ring.x + L.loadWidth / 2, y: s.loadTop },
                { x: c.ring.x + L.loadWidth / 2, y: s.loadBottom },
                { x: c.ring.x - L.loadWidth / 2, y: s.loadBottom },
              ],
              fill: `var(--learning-block-accent-surface)`,
              stroke: B,
              strokeWidth: 1.6,
              opacity: 1,
            },
          ],
          A = [
            {
              ...c.leftAnchor,
              appearance: { fill: V, stroke: H, strokeWidth: 1.2, radius: 3.5 },
            },
            {
              ...c.rightAnchor,
              appearance: { fill: V, stroke: H, strokeWidth: 1.2, radius: 3.5 },
            },
            {
              ...c.ring,
              appearance: {
                fill: `var(--text-primary)`,
                stroke: H,
                strokeWidth: 1.5,
                radius: 4.5,
              },
            },
          ];
        return (0, j.jsx)(`div`, {
          className: p
            ? `flex h-full w-full items-center justify-center p-2`
            : `flex h-full w-full items-center justify-center px-6 pb-6`,
          children: (0, j.jsx)(_, {
            viewport: { mode: `bounds`, bounds: L.viewport, equalScale: !0 },
            polygons: k,
            segments: D,
            angles: O,
            points: A,
            presentationMode: t,
            preserveAspectRatio: `xMidYMid meet`,
            className: `h-full max-h-full w-full max-w-full`,
            svgStyle: { height: `100%`, width: `100%` },
            ariaLabel: w,
          }),
        });
      }));
  }))();
}
te();
export {
  Q as TwoCableEquilibriumCaption,
  $ as TwoCableEquilibriumControls,
  ee as TwoCableEquilibriumVisualization,
};
//# sourceMappingURL=visualization-8d1cfb376556.js.map
