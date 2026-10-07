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
import { i as d, r as f, t as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as g,
  i as _,
  n as v,
  o as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as b, t as x } from "./escape-latex-text-77b4ee5f398b.js";
import { n as S, t as C } from "./thin-optics-509819bab7fc.js";
import { n as w, t as T } from "./type-2b5f6faeedd9.js";
var E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    (o(),
      n(),
      v(),
      m(),
      s(),
      C(),
      T(),
      d(),
      b(),
      (E = i()),
      (D = { min: 8, max: 70, step: 1, defaultValue: 32 }),
      (O = { min: -30, max: 30, step: 1, defaultValue: 16 }),
      (k = w.parameters.objectDistance),
      (A = w.parameters.focalLength),
      (j = { baseMin: D.min, baseMax: D.max, step: D.step }),
      (M = { baseMin: O.min, baseMax: O.max, step: O.step }),
      (N = (e, t, n) => Math.min(Math.max(e, t), n)),
      (P = (e) => (e === 0 ? 1 : e)),
      (F = (e, t) =>
        p(e, t, {
          maximumFractionDigits: 2,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (I = (e) => N(e, -120, 360)),
      (L = (e, t, n, r) => t + (r - e) * n),
      (R = ({ values: e }) => {
        let t = r(),
          n = _(e.objectDistance, k),
          i = P(_(e.focalLength, A)),
          { imageDistance: a, finiteImage: o } = S(n, i),
          s = o
            ? `\\frac{1}{${x(F(t, i))}}=\\frac{1}{${x(F(t, n))}}+\\frac{1}{${x(F(t, a))}}`
            : `d_i\\to\\infty`,
          l = o
            ? a < 0
              ? t.formatMessage({
                  id: `learningBlock.lensEquation.backwardExtensionsLocateVirtualImage`,
                  defaultMessage: `Outgoing rays spread apart; their backward extensions meet at the upright virtual image`,
                })
              : t.formatMessage({
                  id: `learningBlock.lensEquation.raysMeetAtRealImage`,
                  defaultMessage: `Outgoing rays meet at the inverted real image`,
                })
            : t.formatMessage({
                id: `learningBlock.lensEquation.outgoingRaysParallel`,
                defaultMessage: `Outgoing rays are parallel, so the image is at infinity`,
              });
        return (0, E.jsxs)(u, {
          reserveLines: 2,
          children: [
            (0, E.jsx)(c, { content: s, format: `katex` }),
            (0, E.jsx)(c, { content: l }),
          ],
        });
      }),
      (z = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = f(o),
          { inputSelectorProps: c, safeValue: u } = g({
            allowed: k,
            control: j,
            onChange: (t) =>
              i(
                { ...e, objectDistance: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.objectDistance,
            valuesVersion: n,
          }),
          { inputSelectorProps: d, safeValue: p } = g({
            allowed: A,
            control: M,
            onChange: (t) =>
              i(
                { ...e, focalLength: P(t) },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: P(e.focalLength),
            valuesVersion: n,
          });
        return (0, E.jsx)(l, {
          screenReaderContent: (0, E.jsx)(E.Fragment, {
            children: (0, E.jsx)(t, {
              id: `learningBlock.lensEquation.objectDistanceAndFocalLengthSlidersUpdate`,
              defaultMessage: `Object distance and focal length sliders update the solved image distance and ray diagram.`,
            }),
          }),
          children: (0, E.jsx)(h, {
            inputs: [
              { variable: `d_o`, unit: `cm`, ...c, ...s },
              { variable: `f`, unit: `cm`, ...d, ...s },
            ],
          }),
        });
      }),
      (B = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          { bounds: a, safeValue: o } = y({
            allowed: k,
            control: j,
            value: e.objectDistance,
          }),
          { bounds: s, safeValue: c } = y({
            allowed: A,
            control: M,
            value: P(e.focalLength),
          }),
          l = S(o, c),
          u = Math.max(
            1,
            a.max / D.max,
            Math.max(Math.abs(s.min), Math.abs(s.max)) / O.max,
          ),
          {
            objectDistance: d,
            focalLength: f,
            imageDistance: p,
            magnification: m,
            finiteImage: h,
          } = S(o / u, c / u),
          g = 1.7,
          _ = 145 - d * g,
          v = 145 + (h ? N(p, -78, 78) : 78) * g,
          b = N(34 * m, -72, 72),
          x = 120 - b,
          C = h && p < 0,
          w = Math.abs(f) * g,
          T = 145 - w,
          R = 145 + w,
          z = f > 0,
          B = `var(--icon-accent)`,
          V = 34 / (145 - _),
          H = I(L(145, 120, V, 280)),
          U = z ? 34 / (R - 145) : -34 / (145 - T),
          W = I(L(145, 86, U, 280)),
          G = h && C ? `M 145 120 L ${v.toFixed(2)} ${x.toFixed(2)}` : null,
          K = h && C ? `M 145 86 L ${v.toFixed(2)} ${x.toFixed(2)}` : null,
          q = z
            ? n.formatMessage({
                id: `learningBlock.lensEquation.convergingLens`,
                defaultMessage: `converging lens`,
              })
            : n.formatMessage({
                id: `learningBlock.lensEquation.divergingLens`,
                defaultMessage: `diverging lens`,
              }),
          J = h
            ? C
              ? n.formatMessage({
                  id: `learningBlock.lensEquation.virtualImage`,
                  defaultMessage: `virtual image`,
                })
              : n.formatMessage({
                  id: `learningBlock.lensEquation.realImage`,
                  defaultMessage: `real image`,
                })
            : n.formatMessage({
                id: `learningBlock.lensEquation.imageAtInfinity`,
                defaultMessage: `image at infinity`,
              }),
          Y = n.formatMessage({
            id: `learningBlock.lensEquation.infiniteValue`,
            defaultMessage: `infinite`,
          }),
          X = n.formatMessage(
            {
              id: `learningBlock.lensEquation.lensEquationVisualizationWithLenstypeObjectDistance`,
              defaultMessage: `Lens equation visualization with {lensType}. Object distance is {doValue}, focal length is {fValue}, image distance is {diValue}, magnification is {magnification}, and status is {status}.`,
            },
            {
              lensType: q,
              doValue: F(n, l.objectDistance),
              fValue: F(n, l.focalLength),
              diValue: l.finiteImage ? F(n, l.imageDistance) : `inf`,
              magnification: l.finiteImage ? F(n, l.magnification) : Y,
              status: J,
            },
          );
        return (0, E.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, E.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: i ? `45 55 210 155` : `0 0 300 220`,
            role: `img`,
            "aria-label": X,
            className: i
              ? `max-h-full max-w-full`
              : `max-h-[250px] max-w-[330px]`,
            children: [
              (0, E.jsx)(`line`, {
                x1: 20,
                y1: 120,
                x2: 280,
                y2: 120,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
                opacity: 0.55,
              }),
              z
                ? (0, E.jsx)(`ellipse`, {
                    cx: 145,
                    cy: 120,
                    rx: 8,
                    ry: 54,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.16,
                    stroke: `var(--icon-accent)`,
                    strokeWidth: 2,
                  })
                : (0, E.jsx)(`path`, {
                    d: `M 137 66 Q 143 120 137 174 L 153 174 Q 147 120 153 66 Z`,
                    fill: `var(--icon-accent)`,
                    fillOpacity: 0.16,
                    stroke: `var(--icon-accent)`,
                    strokeWidth: 2,
                  }),
              (0, E.jsx)(`line`, {
                x1: T,
                y1: 116,
                x2: T,
                y2: 124,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
              }),
              (0, E.jsx)(`line`, {
                x1: R,
                y1: 116,
                x2: R,
                y2: 124,
                stroke: `var(--text-primary)`,
                strokeWidth: 1.5,
              }),
              !i &&
                (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(`text`, {
                      x: T,
                      y: 138,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-[9px]`,
                      children: `F`,
                    }),
                    (0, E.jsx)(`text`, {
                      x: R,
                      y: 138,
                      textAnchor: `middle`,
                      fill: `var(--text-secondary)`,
                      className: `text-[9px]`,
                      children: `F`,
                    }),
                  ],
                }),
              (0, E.jsx)(`line`, {
                x1: _,
                y1: 120,
                x2: _,
                y2: 86,
                stroke: `var(--text-primary)`,
                strokeWidth: 2.5,
              }),
              (0, E.jsx)(`polygon`, {
                points: `${_},78 ${_ - 5},87 ${_ + 5},87`,
                fill: `var(--text-primary)`,
              }),
              h &&
                (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(`line`, {
                      x1: v,
                      y1: 120,
                      x2: v,
                      y2: x,
                      stroke: `var(--icon-warning)`,
                      strokeWidth: 2.3,
                      strokeDasharray: C ? `5 4` : void 0,
                    }),
                    (0, E.jsx)(`polygon`, {
                      points: `${v},${x + (b >= 0 ? -8 : 8)} ${v - 5},${x + (b >= 0 ? 1 : -1)} ${v + 5},${x + (b >= 0 ? 1 : -1)}`,
                      fill: `var(--icon-warning)`,
                      opacity: 0.85,
                    }),
                    (0, E.jsx)(`circle`, {
                      cx: v,
                      cy: x,
                      r: 2.3,
                      fill: `var(--icon-warning)`,
                      opacity: 0.85,
                    }),
                  ],
                }),
              (0, E.jsx)(`path`, {
                d: `M ${_} 86 L 145 120 L 280 ${H.toFixed(2)}`,
                fill: `none`,
                stroke: B,
                strokeWidth: 1.8,
                opacity: 0.9,
              }),
              (0, E.jsx)(`path`, {
                d: `M ${_} 86 L 145 86 L 280 ${W.toFixed(2)}`,
                fill: `none`,
                stroke: B,
                strokeWidth: 1.8,
                opacity: 0.9,
              }),
              G &&
                (0, E.jsx)(`path`, {
                  d: G,
                  fill: `none`,
                  stroke: B,
                  strokeWidth: 1.5,
                  strokeDasharray: `4 4`,
                  opacity: 0.7,
                }),
              K &&
                (0, E.jsx)(`path`, {
                  d: K,
                  fill: `none`,
                  stroke: B,
                  strokeWidth: 1.5,
                  strokeDasharray: `4 4`,
                  opacity: 0.7,
                }),
              !i &&
                (0, E.jsxs)(E.Fragment, {
                  children: [
                    (0, E.jsx)(`text`, {
                      x: 150,
                      y: 24,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-[11px]`,
                      children: q,
                    }),
                    (0, E.jsxs)(`text`, {
                      x: 150,
                      y: 42,
                      textAnchor: `middle`,
                      fill: `var(--text-primary)`,
                      className: `text-[10px]`,
                      children: [
                        `d_i =`,
                        ` `,
                        l.finiteImage ? F(n, l.imageDistance) : `∞`,
                        ` `,
                        `| m =`,
                        ` `,
                        l.finiteImage ? F(n, l.magnification) : `∞`,
                      ],
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
V();
export {
  R as LensEquationCaption,
  z as LensEquationControls,
  B as LensEquationVisualization,
};
//# sourceMappingURL=visualization-56cf28b155ff.js.map
