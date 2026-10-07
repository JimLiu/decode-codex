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
  n as ee,
  o as b,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as x, t as S } from "./escape-latex-text-77b4ee5f398b.js";
import { n as C, t as te } from "./type-8d1ac0d714c4.js";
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
  ne,
  F,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  re,
  U,
  W,
  G,
  K,
  ie,
  q,
  J,
  Y,
  X,
  Z;
function Q() {
  return (Q = e(() => {
    (o(),
      n(),
      s(),
      ee(),
      m(),
      g(),
      te(),
      d(),
      x(),
      (w = i()),
      (T = C.parameters.fieldStrengthNewtonsPerCoulomb),
      (E = C.parameters.areaSquareMeters),
      (D = C.parameters.angleDegrees),
      (O = { baseMin: T.min, baseMax: T.max, step: 0.5 }),
      (k = { baseMin: E.min, baseMax: E.max, step: 0.5 }),
      (A = { baseMin: D.min, baseMax: D.max, step: 5 }),
      (j = { width: 400, height: 304 }),
      (M = j.width / 2),
      (N = { x: M, y: 136 }),
      (P = { x: M, y: 248 }),
      (ne = [56, 104, 152, 200, 248, 296, 344]),
      (F = 168),
      (I = 224),
      (L = `var(--learning-block-accent)`),
      (R = `var(--learning-block-color-secondary)`),
      (z = `var(--learning-block-color-third)`),
      (B = `color-mix(
  in srgb,
  ${z} 76%,
  var(--text-primary)
)`),
      (V = `var(--text-secondary)`),
      (H = (e) => {
        let t = y(e.fieldStrengthNewtonsPerCoulomb, T),
          n = y(e.areaSquareMeters, E),
          r = y(e.angleDegrees, D),
          i = (r * Math.PI) / 180,
          a = Math.cos(i),
          o = Math.abs(a) < 1e-12 ? 0 : Math.max(0, a),
          s = n * o;
        return {
          fieldStrengthNewtonsPerCoulomb: t,
          areaSquareMeters: n,
          angleDegrees: r,
          angleRadians: i,
          projectionFactor: o,
          projectedArea: s,
          flux: t * s,
        };
      }),
      (re = (e) => {
        let t = y(e, T),
          n = T.max - T.min;
        return I * ((t - T.min) / n);
      }),
      (U = (e, t, n = 1) =>
        p(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (W = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (G = (e, t) => ({ x: e.x - t.x, y: e.y - t.y })),
      (K = (e) =>
        e.map((e) => `${e.x.toFixed(2)},${e.y.toFixed(2)}`).join(` `)),
      (ie = ({ center: e, radius: t, angleRadians: n }) => {
        let r = Math.max(2, Math.ceil(n / (Math.PI / 24)));
        return Array.from({ length: r }, (i, a) => {
          let o = (n * a) / r,
            s = (n * (a + 1)) / r;
          return {
            from: { x: e.x + Math.sin(o) * t, y: e.y - Math.cos(o) * t },
            to: { x: e.x + Math.sin(s) * t, y: e.y - Math.cos(s) * t },
          };
        });
      }),
      (q = (e) => e.map((t, n) => ({ from: t, to: e[(n + 1) % e.length] }))),
      (J = ({
        children: e,
        x: t,
        y: n,
        anchor: r = `middle`,
        color: i = `var(--text-primary)`,
      }) =>
        (0, w.jsx)(`text`, {
          x: t,
          y: n,
          "aria-hidden": `true`,
          fill: i,
          className: `text-xs font-semibold`,
          textAnchor: r,
          dominantBaseline: `middle`,
          children: e,
        })),
      (Y = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = H(e),
          i = `\\Phi_E=${S(U(t, n.fieldStrengthNewtonsPerCoulomb))}\\cdot${S(U(t, n.areaSquareMeters))}\\cdot\\cos(${S(U(t, n.angleDegrees, 0))}^{\\circ})=${S(U(t, n.flux, 2))}\\,\\mathrm{N\\,m^2/C}`;
        return (0, w.jsx)(u, {
          children: (0, w.jsx)(c, { content: i, format: `katex` }),
        });
      }),
      (X = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let o = r(),
          s = f(o),
          { inputSelectorProps: c, safeValue: u } = v({
            allowed: T,
            control: O,
            onChange: (t) =>
              i(
                { ...e, fieldStrengthNewtonsPerCoulomb: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.fieldStrengthNewtonsPerCoulomb,
            valuesVersion: n,
          }),
          { inputSelectorProps: d, safeValue: p } = v({
            allowed: E,
            control: k,
            onChange: (t) =>
              i(
                { ...e, areaSquareMeters: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.areaSquareMeters,
            valuesVersion: n,
          }),
          { inputSelectorProps: m, safeValue: g } = v({
            allowed: D,
            control: A,
            onChange: (t) =>
              i(
                { ...e, angleDegrees: t },
                a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.angleDegrees,
            valuesVersion: n,
          });
        return (0, w.jsx)(l, {
          screenReaderContent: (0, w.jsx)(t, {
            id: `learningBlock.electricFluxFlatSurface.controlsDescription`,
            defaultMessage: `Change electric field magnitude, surface area, and the angle between the electric field vector and the chosen surface normal. The projected area and electric flux magnitude update together.`,
          }),
          children: (0, w.jsx)(h, {
            inputs: [
              {
                variable: `E`,
                variableFormat: `katex`,
                unit: `N/C`,
                ...c,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.electricFluxFlatSurface.fieldStrengthLabel`,
                  defaultMessage: `Electric field magnitude`,
                }),
                ...s,
              },
              {
                variable: `A`,
                variableFormat: `katex`,
                unit: `m²`,
                ...d,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.electricFluxFlatSurface.surfaceAreaLabel`,
                  defaultMessage: `Surface area`,
                }),
                ...s,
              },
              {
                variable: `\\theta`,
                variableFormat: `katex`,
                unit: `°`,
                ...m,
                ariaLabel: o.formatMessage({
                  id: `learningBlock.electricFluxFlatSurface.angleLabel`,
                  defaultMessage: `Angle to the surface normal`,
                }),
                ...s,
              },
            ],
          }),
        });
      }),
      (Z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          { safeValue: i } = b({
            allowed: T,
            control: O,
            value: e.fieldStrengthNewtonsPerCoulomb,
          }),
          { safeValue: a } = b({
            allowed: E,
            control: k,
            value: e.areaSquareMeters,
          }),
          { safeValue: o } = b({
            allowed: D,
            control: A,
            value: e.angleDegrees,
          }),
          s = H({
            fieldStrengthNewtonsPerCoulomb: i,
            areaSquareMeters: a,
            angleDegrees: o,
          }),
          c = t === `thumbnail`,
          l = Math.sqrt(s.areaSquareMeters / E.defaultValue),
          u = 64 * l,
          d = { x: 8 * l, y: -12 * l },
          f = {
            x: Math.cos(s.angleRadians) * u,
            y: Math.sin(s.angleRadians) * u,
          },
          p = G(N, f),
          m = [W(W(N, f), d), W(G(N, f), d), G(G(N, f), d), G(W(N, f), d)],
          h = { x: u * s.projectionFactor, y: 0 },
          g = { x: 8 * l, y: -8 * l },
          v = [W(W(P, h), g), W(G(P, h), g), G(G(P, h), g), G(W(P, h), g)],
          y = q(m),
          ee = q(v),
          x = {
            x: N.x + Math.sin(s.angleRadians) * 64,
            y: N.y - Math.cos(s.angleRadians) * 64,
          },
          S = { x: Math.sin(s.angleRadians), y: -Math.cos(s.angleRadians) },
          C = { x: -S.y, y: S.x },
          te = ie({ center: N, radius: 32, angleRadians: s.angleRadians }),
          M = s.angleRadians / 2,
          I = { x: N.x + Math.sin(M) * 48, y: N.y - Math.cos(M) * 48 },
          Y = { x: p.x - 8, y: p.y - 8, anchor: `end` },
          X = re(s.fieldStrengthNewtonsPerCoulomb),
          Z = X / 2,
          Q = s.projectionFactor < 0.015,
          $ = !c,
          ae = $ && s.angleDegrees >= 8,
          oe = n.formatMessage(
            {
              id: `learningBlock.electricFluxFlatSurface.visualizationAriaLabel`,
              defaultMessage: `Uniform electric field arrows cross a flat surface. The field magnitude is {fieldStrengthNewtonsPerCoulomb} newtons per coulomb, surface area is {areaSquareMeters} square meters, and the angle between the field vector and chosen surface normal is {angleDegreesCount, plural, one {{angleDegrees} degree} other {{angleDegrees} degrees}}. The projected area is {projectedArea} square meters, giving electric flux magnitude {flux} newton square meters per coulomb.`,
            },
            {
              fieldStrengthNewtonsPerCoulomb: U(
                n,
                s.fieldStrengthNewtonsPerCoulomb,
              ),
              areaSquareMeters: U(n, s.areaSquareMeters),
              angleDegreesCount: Number(s.angleDegrees.toFixed(0)),
              angleDegrees: U(n, s.angleDegrees, 0),
              projectedArea: U(n, s.projectedArea, 2),
              flux: U(n, s.flux, 2),
            },
          );
        return (0, w.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center p-6`,
          children: (0, w.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${j.width} ${j.height}`,
            role: `img`,
            "aria-label": oe,
            className: `h-full w-full max-w-[520px]`,
            children: [
              (0, w.jsx)(`g`, {
                children: ne.map((e) =>
                  (0, w.jsx)(
                    _,
                    {
                      from: { x: e, y: F + Z },
                      to: { x: e, y: F - Z },
                      variant: `roundedArrowAccent`,
                      color: L,
                      arrowHeadLength: Math.min(8, X * 0.45),
                      arrowHeadHalfWidth: Math.min(3.5, X * 0.25),
                    },
                    e,
                  ),
                ),
              }),
              s.fieldStrengthNewtonsPerCoulomb > 0 && $
                ? (0, w.jsx)(J, {
                    x: 48,
                    y: F,
                    anchor: `start`,
                    color: L,
                    children: `E`,
                  })
                : null,
              $
                ? (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(_, {
                        from: m[2],
                        to: v[2],
                        variant: `guideDashed`,
                        color: B,
                        strokeWidth: 1.1,
                        dashArray: `4 5`,
                        opacity: 0.72,
                      }),
                      (0, w.jsx)(_, {
                        from: m[0],
                        to: v[0],
                        variant: `guideDashed`,
                        color: B,
                        strokeWidth: 1.1,
                        dashArray: `4 5`,
                        opacity: 0.72,
                      }),
                    ],
                  })
                : null,
              Q
                ? (0, w.jsx)(_, {
                    from: { x: P.x - g.x, y: P.y - g.y },
                    to: { x: P.x + g.x, y: P.y + g.y },
                    variant: `solidAccent`,
                    color: B,
                    strokeWidth: 3,
                  })
                : (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(`polygon`, {
                        points: K(v),
                        fill: `color-mix(in srgb, ${z} 28%, transparent)`,
                      }),
                      ee.map((e, t) =>
                        (0, w.jsx)(
                          _,
                          {
                            from: e.from,
                            to: e.to,
                            variant: `guideDashed`,
                            color: B,
                            strokeWidth: 1.7,
                            dashArray: `5 4`,
                            opacity: 1,
                          },
                          `projection-edge-${t}`,
                        ),
                      ),
                    ],
                  }),
              (0, w.jsx)(`polygon`, {
                points: K(m),
                fill: `color-mix(in srgb, ${R} 38%, var(--bg-primary))`,
                fillOpacity: `0.9`,
              }),
              y.map((e, t) =>
                (0, w.jsx)(
                  _,
                  { from: e.from, to: e.to, variant: `solidAccent`, color: R },
                  `surface-edge-${t}`,
                ),
              ),
              (0, w.jsx)(`circle`, {
                cx: N.x,
                cy: N.y,
                r: `3.3`,
                fill: `var(--text-primary)`,
              }),
              (0, w.jsx)(_, {
                from: N,
                to: x,
                variant: `roundedArrowAccent`,
                color: `var(--text-primary)`,
                arrowHeadLength: 9,
                arrowHeadHalfWidth: 4.5,
              }),
              ae
                ? (0, w.jsx)(w.Fragment, {
                    children: te.map((e, t) =>
                      (0, w.jsx)(
                        _,
                        {
                          from: e.from,
                          to: e.to,
                          variant: `solidNeutral`,
                          color: V,
                          strokeWidth: 1.4,
                        },
                        `angleDegrees-arc-${t}`,
                      ),
                    ),
                  })
                : null,
              $
                ? (0, w.jsxs)(w.Fragment, {
                    children: [
                      (0, w.jsx)(J, {
                        x: Y.x,
                        y: Y.y,
                        anchor: Y.anchor,
                        color: R,
                        children: `A`,
                      }),
                      (0, w.jsx)(J, {
                        x: x.x + C.x * 12,
                        y: x.y + C.y * 12,
                        anchor: `start`,
                        children: `n`,
                      }),
                      ae
                        ? (0, w.jsx)(J, {
                            x: I.x,
                            y: I.y,
                            color: V,
                            children: `θ`,
                          })
                        : null,
                      (0, w.jsx)(J, {
                        x: P.x,
                        y: 288,
                        color: B,
                        children: `A cos θ`,
                      }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
Q();
export {
  Y as ElectricFluxFlatSurfaceCaption,
  X as ElectricFluxFlatSurfaceControls,
  Z as ElectricFluxFlatSurfaceVisualization,
};
//# sourceMappingURL=visualization-40c85d966997.js.map
