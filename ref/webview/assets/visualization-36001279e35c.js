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
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import {
  a as v,
  i as y,
  n as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import { n as C, t as w } from "./type-e210bd3bc009.js";
var T,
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
  Z;
function Q() {
  return (Q = e(() => {
    (o(),
      n(),
      b(),
      s(),
      m(),
      g(),
      w(),
      x(),
      d(),
      (T = i()),
      (E = C.parameters.forceNewtons),
      (D = C.parameters.areaSquareMeters),
      (O = { baseMin: 0, baseMax: 200, step: 5 }),
      (k = { baseMin: 0.25, baseMax: 5, step: 0.25 }),
      (A = 352),
      (j = 208),
      (M = A / 2),
      (N = [
        [
          { x: 40, y: 168 },
          { x: 104, y: 88 },
        ],
        [
          { x: 104, y: 88 },
          { x: 248, y: 88 },
        ],
        [
          { x: 248, y: 88 },
          { x: 312, y: 168 },
        ],
        [
          { x: 312, y: 168 },
          { x: 40, y: 168 },
        ],
      ]),
      (P = { x: M, y: 136 }),
      (F = [-48, -24, 0, 24, 48]),
      (I = 0.68),
      (L = 24),
      (R = 196),
      (z = 80),
      (B = 80),
      (V = 24),
      (H = (e, t, n = 2) =>
        p(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (U = (e, t) =>
        S(t >= 1e5 || (t > 0 && t < 0.01) ? t.toExponential(2) : H(e, t, 2))),
      (W = U),
      (G = (e, t, n = 2) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
        })),
      (K = (e, t) =>
        t >= 1e5 || (t > 0 && t < 0.01)
          ? e.formatNumber(t, {
              notation: `scientific`,
              maximumFractionDigits: 2,
              minimumFractionDigits: 0,
            })
          : G(e, t)),
      (q = (e) => {
        let t = y(e.forceNewtons, E),
          n = y(e.areaSquareMeters, D);
        return { forceNewtons: t, areaSquareMeters: n, pressure: t / n };
      }),
      (J = (e) => {
        let t = e.forceNewtons / E.max,
          n = Math.sqrt(e.areaSquareMeters / D.max);
        return {
          arrowLength: t * z,
          contactRadiusX: n * B,
          contactRadiusY: n * V,
        };
      }),
      (Y = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = q(e),
          i = `P=\\frac{F}{A}=\\frac{${U(t, n.forceNewtons)}\\,\\mathrm{N}}{${U(t, n.areaSquareMeters)}\\,\\mathrm{m}^2}=${W(t, n.pressure)}\\,\\mathrm{Pa}`;
        return (0, T.jsx)(u, {
          children: (0, T.jsx)(c, { content: i, format: `katex` }),
        });
      }),
      (X = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = f(o),
          c = v({
            allowed: E,
            control: O,
            onChange: (t) =>
              i(
                { ...e, forceNewtons: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.forceNewtons,
            valuesVersion: n,
          }),
          u = v({
            allowed: D,
            control: k,
            onChange: (t) =>
              i(
                { ...e, areaSquareMeters: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.areaSquareMeters,
            valuesVersion: n,
          }),
          d = o.formatMessage(
            {
              id: `learningBlock.pressure.forceInputAriaLabel`,
              defaultMessage: `Perpendicular force {forceSymbol}`,
            },
            { forceSymbol: `F` },
          ),
          p = o.formatMessage(
            {
              id: `learningBlock.pressure.areaInputAriaLabel`,
              defaultMessage: `Contact area {areaSymbol}`,
            },
            { areaSymbol: `A` },
          );
        return (0, T.jsx)(l, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.pressure.controlsDescription`,
            defaultMessage: `Adjust {forceSymbol} and {areaSymbol} with the sliders. The diagram and pressure value update.`,
            values: { areaSymbol: `A`, forceSymbol: `F` },
          }),
          children: (0, T.jsx)(h, {
            inputs: [
              {
                variable: `F`,
                variableFormat: `katex`,
                unit: `N`,
                ariaLabel: d,
                ...c.inputSelectorProps,
                ...s,
              },
              {
                variable: `A`,
                variableFormat: `katex`,
                unit: `m²`,
                ariaLabel: p,
                ...u.inputSelectorProps,
                ...s,
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = q(e),
          { arrowLength: o, contactRadiusX: s, contactRadiusY: c } = J(a),
          l = Math.min(8, o * 0.35),
          u = Math.min(4, o * 0.2),
          d = a.forceNewtons > 0,
          f = s < 32 ? [-24, 0, 24] : F,
          p = n.formatMessage(
            {
              id: `learningBlock.pressure.visualizationAriaLabel`,
              defaultMessage: `Pressure diagram. A total perpendicular force of {forceNewtons} N is distributed across a contact area of {areaSquareMeters} m², producing an average pressure of {pressure} Pa.`,
            },
            {
              forceNewtons: G(n, a.forceNewtons),
              areaSquareMeters: G(n, a.areaSquareMeters),
              pressure: K(n, a.pressure),
            },
          );
        return (0, T.jsx)(`div`, {
          className: i
            ? `flex h-full w-full items-center justify-center p-0`
            : `flex h-full w-full items-center justify-center p-6`,
          children: (0, T.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: i ? `32 48 288 136` : `0 0 ${A} ${j}`,
            role: `img`,
            "aria-label": p,
            className: i
              ? `h-full w-full max-w-none`
              : `h-full w-full max-w-[480px]`,
            children: [
              N.map(([e, t]) =>
                (0, T.jsx)(
                  _,
                  {
                    from: e,
                    to: t,
                    variant: `solidNeutral`,
                    color: i ? `var(--text-primary)` : `var(--border-heavy)`,
                    strokeWidth: i ? 4 : 1.6,
                  },
                  `${e.x}-${e.y}-${t.x}-${t.y}`,
                ),
              ),
              (0, T.jsx)(`ellipse`, {
                cx: P.x,
                cy: P.y,
                rx: s,
                ry: c,
                fill: `var(--learning-block-accent)`,
                fillOpacity: i ? `0.62` : `0.28`,
              }),
              d
                ? f.map((e) => {
                    let t = (e / f.at(-1)) * I,
                      n = P.x + t * s,
                      r = P.y - c * Math.sqrt(1 - t ** 2),
                      a = r - o;
                    return (0, T.jsx)(
                      _,
                      {
                        from: { x: n, y: a },
                        to: { x: n, y: r },
                        variant: `roundedArrowAccent`,
                        strokeWidth: i ? 4 : void 0,
                        arrowHeadLength: l,
                        arrowHeadHalfWidth: u,
                      },
                      e,
                    );
                  })
                : null,
              i
                ? null
                : (0, T.jsxs)(T.Fragment, {
                    children: [
                      (0, T.jsx)(`text`, {
                        x: M,
                        y: L,
                        className: `text-xs font-semibold`,
                        fill: `currentColor`,
                        textAnchor: `middle`,
                        children: `F`,
                      }),
                      (0, T.jsx)(`text`, {
                        x: M,
                        y: R,
                        className: `text-xs font-semibold`,
                        fill: `currentColor`,
                        textAnchor: `middle`,
                        children: `A`,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
Q();
export {
  Y as PressureCaption,
  X as PressureControls,
  Z as PressureVisualization,
};
//# sourceMappingURL=visualization-36001279e35c.js.map
