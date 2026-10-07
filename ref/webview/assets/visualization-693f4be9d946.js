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
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./escape-latex-text-77b4ee5f398b.js";
var y,
  b,
  x,
  S,
  C,
  w,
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
  W;
function G() {
  return (G = e(() => {
    (s(),
      (y = i()),
      n(),
      h(),
      c(),
      _(),
      f(),
      (b = a()),
      (x = {
        min: 0,
        max: 1,
        step: 0.01,
        defaults: { pA: 0.55, pB: 0.45, pIntersection: 0.2 },
      }),
      (S = 260),
      (C = 220),
      (w = S / 2),
      (T = 118),
      (E = {
        text: `var(--text-primary)`,
        textMuted: `var(--text-secondary)`,
        circleAStroke: `var(--learning-block-color-primary)`,
        circleAFill: `var(--learning-block-color-primary)`,
        circleBStroke: `var(--learning-block-color-companion)`,
        circleBFill: `var(--learning-block-color-companion)`,
        overlapFill: `color-mix(in srgb, var(--learning-block-color-primary) 50%, var(--learning-block-color-companion))`,
        overlapText: `var(--text-primary)`,
      }),
      (D = 0),
      (O = 84),
      (k = (e, t, n) => Math.min(Math.max(Number.isFinite(e) ? e : t, t), n)),
      (A = (e) => D + Math.sqrt(k(e, x.min, x.max)) * 84),
      (j = (e, t) =>
        m(e, t, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (M = (e) => {
        let t = k(e.pA, x.min, x.max),
          n = k(e.pB, x.min, x.max);
        return {
          pA: t,
          pB: n,
          pIntersection: k(
            e.pIntersection,
            Math.max(0, t + n - 1),
            Math.min(t, n),
          ),
        };
      }),
      (N = (e) => Math.max(0, e.pA + e.pB - 1)),
      (P = (e) => Math.min(e.pA, e.pB)),
      (F = (e) => {
        let t = N(e),
          n = P(e) - t;
        return n <= 0 ? 0 : k((e.pIntersection - t) / n, 0, 1);
      }),
      (I = (e, t) => {
        let n = M(e),
          r = N(n),
          i = P(n) - r;
        return i <= 0
          ? { ...n, pIntersection: r }
          : { ...n, pIntersection: r + k(t, 0, 1) * i };
      }),
      (L = (e) => {
        let t = M(e);
        return t.pA + t.pB - t.pIntersection;
      }),
      (R = (e, t, n) => {
        if (n >= e + t) return 0;
        if (n <= Math.abs(e - t)) return Math.PI * Math.min(e, t) ** 2;
        let r = Math.acos(k((n ** 2 + e ** 2 - t ** 2) / (2 * n * e), -1, 1)),
          i = Math.acos(k((n ** 2 + t ** 2 - e ** 2) / (2 * n * t), -1, 1)),
          a = Math.sqrt(
            Math.max(0, (-n + e + t) * (n + e - t) * (n - e + t) * (n + e + t)),
          );
        return e ** 2 * r + t ** 2 * i - a / 2;
      }),
      (z = (e, t, n) => {
        let r = e + t;
        if (n <= 0 || e <= 0 || t <= 0) return r;
        let i = Math.abs(e - t),
          a = Math.PI * O ** 2 * n;
        if (a >= Math.PI * Math.min(e, t) ** 2) return i;
        let o = i,
          s = r;
        for (let n = 0; n < 32; n += 1) {
          let n = (o + s) / 2;
          R(e, t, n) > a ? (o = n) : (s = n);
        }
        return (o + s) / 2;
      }),
      (B = (e, t) => {
        let n = M(t);
        return `P(A\\cup B)=${v(j(e, n.pA))}+${v(j(e, n.pB))}-${v(j(e, n.pIntersection))}=${v(j(e, L(n)))}`;
      }),
      (V = ({ values: e }) => {
        let t = r();
        return (0, b.jsx)(d, {
          children: (0, b.jsx)(l, { content: B(t, e), format: `katex` }),
        });
      }),
      (H = (e) => {
        let t = M(e),
          n = A(t.pA),
          r = A(t.pB),
          i = z(n, r, t.pIntersection),
          a = i + n + r,
          o = a > 232 ? 232 / a : 1;
        return {
          safeValues: t,
          radiusA: n * o,
          radiusB: r * o,
          distance: i * o,
        };
      }),
      (U = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = M(e),
          s = p(i),
          c = N(a),
          l = P(a),
          d = (0, y.useRef)(F(a));
        return (
          l > c && (d.current = F(a)),
          (0, b.jsx)(u, {
            screenReaderContent: (0, b.jsx)(b.Fragment, {
              children: (0, b.jsx)(t, {
                id: `learningBlock.unionProbabilityInclusionExclusion.unionProbabilityControlsAdjustPAP`,
                defaultMessage: `Union probability controls adjust P(A), P(B), and P(A intersection B), then recompute P(A union B).`,
              }),
            }),
            children: (0, b.jsx)(g, {
              inputs: [
                {
                  variable: `P(A)`,
                  variableFormat: `katex`,
                  min: x.min,
                  max: x.max,
                  step: x.step,
                  value: a.pA,
                  ...s,
                  onChange: (e) => {
                    n(
                      I({ ...a, pA: e }, d.current),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
                {
                  variable: `P(B)`,
                  variableFormat: `katex`,
                  min: x.min,
                  max: x.max,
                  step: x.step,
                  value: a.pB,
                  ...s,
                  onChange: (e) => {
                    n(
                      I({ ...a, pB: e }, d.current),
                      o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  },
                },
                {
                  variable: `P(A\\cap B)`,
                  variableFormat: `katex`,
                  min: c,
                  max: l,
                  step: x.step,
                  value: a.pIntersection,
                  disabled: l === c,
                  ...s,
                  onChange: (e) => {
                    let t = M({ ...a, pIntersection: e });
                    (l > c && (d.current = F(t)),
                      n(t, o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE));
                  },
                },
              ],
            }),
          })
        );
      }),
      (W = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = (0, y.useId)().replace(/:/g, ``),
          { safeValues: o, radiusA: s, radiusB: c, distance: l } = H(e),
          u = L(o),
          d = w - l / 2,
          f = w + l / 2,
          p = Math.max(d - s, f - c),
          m = Math.min(d + s, f + c),
          h = Math.max(0, m - p),
          g = h > 0 ? (p + m) / 2 : w,
          _ = h >= 28 && Math.min(s, c) >= 14,
          v = k(s * 0.55, 10, 26),
          x = k(c * 0.55, 10, 26),
          D = l < (v + x) * 0.85,
          O = D ? Math.min(24, Math.max(12, Math.min(s, c) * 0.3)) : 0,
          A = d - Math.min(s * 0.35, l / 3) - O,
          M = f + Math.min(c * 0.35, l / 3) + O,
          N = o.pA > 0,
          P = o.pB > 0,
          F = n.formatMessage(
            {
              id: `learningBlock.unionProbabilityInclusionExclusion.vennDiagramForInclusionExclusionWithP`,
              defaultMessage: `Venn diagram for inclusion-exclusion with P(A) {pA}, P(B) {pB}, P(A intersection B) {pIntersection}, and P(A union B) {pUnion}.`,
            },
            {
              pA: j(n, o.pA),
              pB: j(n, o.pB),
              pIntersection: j(n, o.pIntersection),
              pUnion: j(n, u),
            },
          );
        return (0, b.jsx)(`div`, {
          className: i
            ? `flex h-full w-full items-center justify-center p-2`
            : `flex h-full w-full items-center justify-center p-4`,
          children: (0, b.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${S} ${C}`,
            role: `img`,
            "aria-label": F,
            className: `h-full w-full`,
            children: [
              (0, b.jsx)(`defs`, {
                children: (0, b.jsx)(`clipPath`, {
                  id: `${a}-clip-a`,
                  children: (0, b.jsx)(`circle`, { cx: d, cy: T, r: s }),
                }),
              }),
              (0, b.jsx)(`circle`, {
                cx: d,
                cy: T,
                r: s,
                fill: E.circleAFill,
                fillOpacity: 0.45,
                stroke: E.circleAStroke,
                strokeWidth: 1.4,
              }),
              (0, b.jsx)(`circle`, {
                cx: f,
                cy: T,
                r: c,
                fill: E.circleBFill,
                fillOpacity: 0.38,
                stroke: E.circleBStroke,
                strokeWidth: 1.4,
                opacity: 0.95,
              }),
              (0, b.jsx)(`circle`, {
                cx: f,
                cy: T,
                r: c,
                clipPath: `url(#${a}-clip-a)`,
                fill: E.overlapFill,
                fillOpacity: 0.52,
                stroke: `none`,
              }),
              N &&
                (0, b.jsx)(`text`, {
                  x: A,
                  y: T + v * 0.35,
                  textAnchor: `middle`,
                  fill: E.text,
                  fontSize: v,
                  fontWeight: 700,
                  children: `A`,
                }),
              P &&
                (0, b.jsx)(`text`, {
                  x: M,
                  y: T + x * 0.35,
                  textAnchor: `middle`,
                  fill: E.text,
                  fontSize: x,
                  fontWeight: 700,
                  children: `B`,
                }),
              _ &&
                !i &&
                (0, b.jsx)(`text`, {
                  x: g,
                  y: T + (D ? 30 : 4),
                  textAnchor: `middle`,
                  fill: E.overlapText,
                  className: `text-[10px]`,
                  children: j(n, o.pIntersection),
                }),
            ],
          }),
        });
      }));
  }))();
}
G();
export {
  V as UnionProbabilityInclusionExclusionCaption,
  U as UnionProbabilityInclusionExclusionControls,
  W as UnionProbabilityInclusionExclusionVisualization,
};
//# sourceMappingURL=visualization-693f4be9d946.js.map
