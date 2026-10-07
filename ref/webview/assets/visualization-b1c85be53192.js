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
import { i as d, o as f } from "./format-number-input-b026fe0339b2.js";
import { r as p, t as m } from "./input-selector-group-55b516b8b3e2.js";
import { a as h, n as ee } from "./math-block-plane-d8cc6fa3a926.js";
import {
  a as g,
  n as _,
  o as v,
} from "./adaptive-slider-field-38d0711e14bf.js";
import {
  a as y,
  i as te,
  p as b,
  s as x,
  t as S,
} from "./triangle-visual-language-b231e2b57097.js";
import { n as ne, t as re } from "./math-block-drag-point-7840c60eb654.js";
import { n as ie, t as ae } from "./type-57ca60bb3e4c.js";
var C, w, T, E, D, O, k, A, j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (_(),
      ae(),
      (C = ie.parameters.scale),
      (w = { baseMin: C.min, baseMax: C.max, step: 0.05 }),
      (T = [
        { x: 112, y: 168 },
        { x: 208, y: 168 },
        { x: 160, y: 104 },
      ]),
      (E = 16),
      (D = {
        x: T.reduce((e, t) => e + t.x, 0) / T.length,
        y: T.reduce((e, t) => e + t.y, 0) / T.length,
      }),
      (O = (e, t, n) => Math.min(Math.max(e, t), n)),
      (k = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (A = (e) => O(k(e, w.step), C.min, C.max)),
      (j = (e, t, n = D) => ({
        x: n.x + (e.x - n.x) * t,
        y: n.y + (e.y - n.y) * t,
      })),
      (M = (e) => T.map((t) => j(t, e))),
      (N = (e) => {
        let t = e - T.length;
        return t >= 0 && t < T.length ? t : null;
      }),
      (P = (e, t, n = D) => {
        let r = { x: t.x - n.x, y: t.y - n.y },
          i = { x: e.x - n.x, y: e.y - n.y },
          a = r.x * r.x + r.y * r.y;
        if (a <= 2 ** -52) return C.defaultValue;
        let o = (i.x * r.x + i.y * r.y) / a;
        return A(o);
      }),
      (F = (e, t) => Math.hypot(t.x - e.x, t.y - e.y)),
      (I = (e) =>
        T.map((t, n) => {
          let r = T[(n + 1) % T.length];
          return (F(t, r) / E) * e;
        })));
  }))();
}
var R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (d(),
      o(),
      n(),
      _(),
      s(),
      p(),
      ne(),
      h(),
      L(),
      b(),
      (R = i()),
      (z = 256),
      (B = y),
      (V = S),
      (H = x),
      (U = [`A`, `B`, `C`]),
      (W = `′`),
      (G = `k`),
      (K = [`left`, `right`, `above`]),
      (q = [`below`, `right`, `left`]),
      (J = (e) => ({ x: e.x, y: z - e.y })),
      (Y = (e) => ({ x: e.x, y: z - e.y })),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          { safeValue: n } = v({ allowed: C, control: w, value: e.scale }),
          i = I(1)[0],
          a = I(n)[0];
        return (0, R.jsx)(u, {
          children: (0, R.jsx)(c, {
            children: t.formatMessage(
              {
                id: `learningBlock.similarTriangles.caption`,
                defaultMessage: `Scale factor {scale}: a side of {original} becomes {scaled}, while corresponding angles stay equal`,
              },
              {
                scale: t.formatNumber(n, { maximumFractionDigits: 2 }),
                original: t.formatNumber(i, { maximumFractionDigits: 2 }),
                scaled: t.formatNumber(a, { maximumFractionDigits: 2 }),
              },
            ),
          }),
        });
      }),
      (Z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          { inputSelectorProps: s, safeValue: c } = g({
            allowed: C,
            control: w,
            onChange: (t) => {
              i(
                { ...e, scale: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              );
            },
            value: e.scale,
            valuesVersion: n,
          }),
          u = o.formatMessage({
            id: `learningBlock.similarTriangles.scaleFactorLabel`,
            defaultMessage: `Scale factor`,
          }),
          d = o.formatMessage(
            {
              id: `learningBlock.similarTriangles.scaleFactorValue`,
              defaultMessage: `{scale} times the original`,
            },
            {
              scale: o.formatNumber(c, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              }),
            },
          );
        return (0, R.jsx)(l, {
          screenReaderContent: (0, R.jsx)(t, {
            id: `learningBlock.similarTriangles.controlsDescription`,
            defaultMessage: `Change the scale factor with the slider or drag any highlighted vertex. The original triangle remains visible for comparison.`,
          }),
          children: (0, R.jsx)(m, {
            inputs: [
              {
                variable: G,
                variableFormat: `katex`,
                ...s,
                ariaLabel: u,
                ariaValueText: d,
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, setValues: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          { safeValue: o } = v({ allowed: C, control: w, value: e.scale }),
          s = T.map(J),
          c = M(o).map(J),
          l = I(1),
          u = I(o),
          d = (e) => i.formatNumber(e, { maximumFractionDigits: 2 }),
          p = l.map((e, t) => `${d(e)} → ${d(u[t])}`),
          m = (e) =>
            i.formatMessage(
              {
                id: `learningBlock.similarTriangles.vertexAriaLabel`,
                defaultMessage: `Draggable vertex {vertex}. Use arrow keys to resize the scaled triangle.`,
              },
              { vertex: `${U[e]}${W}` },
            ),
          h = i.formatNumber(o, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          }),
          g = i.formatMessage(
            {
              id: `learningBlock.similarTriangles.sideLengthsVisualizationDescription`,
              defaultMessage: `Similar triangles diagram with scale factor {scale}. The original side lengths are {originalBaseCount, plural, one {{originalBase} unit} other {{originalBase} units}}, {originalLeftCount, plural, one {{originalLeft} unit} other {{originalLeft} units}}, and {originalRightCount, plural, one {{originalRight} unit} other {{originalRight} units}}; the scaled side lengths are {scaledBaseCount, plural, one {{scaledBase} unit} other {{scaledBase} units}}, {scaledLeftCount, plural, one {{scaledLeft} unit} other {{scaledLeft} units}}, and {scaledRightCount, plural, one {{scaledRight} unit} other {{scaledRight} units}}, and corresponding angles remain equal. {interaction, select, interactive {Drag A prime, B prime, or C prime to change the scale factor.} other {}}`,
            },
            {
              originalBaseCount: f(l[0], { maximumFractionDigits: 2 }),
              originalLeftCount: f(l[1], { maximumFractionDigits: 2 }),
              originalRightCount: f(l[2], { maximumFractionDigits: 2 }),
              scaledBaseCount: f(u[0], { maximumFractionDigits: 2 }),
              scaledLeftCount: f(u[1], { maximumFractionDigits: 2 }),
              scaledRightCount: f(u[2], { maximumFractionDigits: 2 }),
              scale: h,
              originalBase: d(l[0]),
              originalLeft: d(l[1]),
              originalRight: d(l[2]),
              scaledBase: d(u[0]),
              scaledLeft: d(u[1]),
              scaledRight: d(u[2]),
              interaction: a ? `static` : `interactive`,
            },
          ),
          _ = s.map((e, t) => ({
            id: `reference-side-${t}`,
            from: e,
            to: s[(t + 1) % s.length],
            kind: `guide`,
            label: !a && o < 1 ? p[t] : void 0,
            labelStyle: `foreground_text`,
            labelPlacement: q[t],
            labelOffsetPx: t === 0 ? 16 : 36,
            stroke: B,
            strokeWidth: 1.5,
            opacity: 0.8,
            strokeDasharray: `6 5`,
          })),
          y = c.map((e, t) => ({
            id: `scaled-side-${t}`,
            from: e,
            to: c[(t + 1) % c.length],
            label: !a && o >= 1 ? p[t] : void 0,
            labelStyle: `foreground_text`,
            labelPlacement: q[t],
            labelOffsetPx: 9,
            stroke: V,
            strokeWidth: a ? 2 : 2.5,
          })),
          b = c.map((e, t) => ({
            ...e,
            label: a ? void 0 : `${U[t]}${W}`,
            labelPosition: K[t],
            labelStyle: `interactive_pill`,
            labelPillColorOverride: { fill: V, stroke: H },
            style: `handle`,
            draggable: !a,
            ariaLabel: a ? void 0 : m(t),
            keyboardStep: 4,
            appearance: {
              fill: V,
              stroke: H,
              strokeWidth: 2,
              radius: a ? 3.5 : te,
            },
          })),
          x = s.map((e) => ({
            ...e,
            appearance: {
              fill: B,
              stroke: H,
              strokeWidth: 2,
              radius: a ? 2.5 : 3.5,
            },
          })),
          S = re(t, (e, t, n) => {
            let r = N(e);
            if (r === null) return null;
            let i = P(Y(n), T[r]);
            return i === o ? null : (e) => ({ ...e, scale: i });
          });
        return (0, R.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center px-4 pb-4`,
          children: (0, R.jsx)(ee, {
            viewport: {
              mode: `bounds`,
              bounds: { xMin: 0, xMax: 320, yMin: -32, yMax: 288 },
            },
            segments: [..._, ...y],
            points: [...x, ...b],
            onDragPoint: a ? void 0 : S,
            presentationMode: n,
            preserveAspectRatio: `xMidYMid meet`,
            className: `mx-auto max-h-full max-w-full`,
            svgStyle: { height: `100%`, width: `auto` },
            ariaLabel: g,
          }),
        });
      }));
  }))();
}
$();
export {
  X as SimilarTrianglesCaption,
  Z as SimilarTrianglesControls,
  Q as SimilarTrianglesVisualization,
};
//# sourceMappingURL=visualization-b1c85be53192.js.map
