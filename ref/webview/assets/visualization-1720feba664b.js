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
import { i as f, r as p } from "./format-number-input-b026fe0339b2.js";
import { r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
import {
  a as v,
  i as y,
  n as b,
  o as x,
  r as S,
  t as C,
} from "./model-b39b238c2140.js";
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
  X;
function Z() {
  return (Z = e(() => {
    (s(),
      (w = i()),
      n(),
      c(),
      m(),
      g(),
      v(),
      f(),
      (T = a()),
      (E = 384),
      (D = 288),
      (O = 192),
      (k = 144),
      (A = 56),
      (j = 96),
      (M = 192),
      (N = 96),
      (P = 6),
      (F = 14),
      (I = 5),
      (L = `var(--learning-block-color-blue, var(--blue-400, #0285ff))`),
      (R = `var(--text-primary)`),
      (z = `var(--orange-700, #a13600)`),
      (B = `var(--orange-500, #e25507)`),
      (V = `var(--orange-200, #ffb27a)`),
      (H = `#fff`),
      (U = [
        {
          rx: 64,
          ry: 24,
          relativeStrength: 1,
          arrowAngles: [24, 156, 204, 336],
        },
        {
          rx: 104,
          ry: 40,
          relativeStrength: 0.62,
          arrowAngles: [16, 88, 160, 200, 272, 344],
        },
        {
          rx: 144,
          ry: 56,
          relativeStrength: 0.44,
          arrowAngles: [8, 72, 136, 184, 248, 312],
        },
      ]),
      (W = (e) => (e * Math.PI) / 180),
      (G = (e, t, n) => {
        let r = n / 2,
          i = e + r,
          a = t + r,
          o = Math.max(0, e - r),
          s = Math.max(0, t - r);
        return [
          `M ${O + i} ${k}`,
          `A ${i} ${a} 0 1 0 ${O - i} ${k}`,
          `A ${i} ${a} 0 1 0 ${O + i} ${k}`,
          `Z`,
          `M ${O + o} ${k}`,
          `A ${o} ${s} 0 1 0 ${O - o} ${k}`,
          `A ${o} ${s} 0 1 0 ${O + o} ${k}`,
          `Z`,
        ].join(` `);
      }),
      (K = (e, t) => I * y(e) * (0.6 + t * 0.4)),
      (q = ({ angleDegrees: e, direction: t, length: n, rx: r, ry: i }) => {
        let a = W(e),
          o = O + r * Math.cos(a),
          s = k + i * Math.sin(a),
          { x: c, y: l } = S(t, a, r, i),
          u = n / 2;
        return {
          anchor: { x: o - c * u, y: s - l * u },
          toward: { x: o + c * u, y: s + l * u },
        };
      }),
      (J = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = x(e),
          i =
            n.currentStrengthAmperes === 0
              ? t.formatMessage({
                  id: `learningBlock.currentToMagneticField.caption.noCurrent`,
                  defaultMessage: `0 A current: no magnetic field.`,
                })
              : t.formatMessage(
                  {
                    id: `learningBlock.currentToMagneticField.caption.current`,
                    defaultMessage: `{strength} A {currentDirection, select, up {upward} other {downward}} current: {fieldDirection, select, counterclockwise {counterclockwise} other {clockwise}} field.`,
                  },
                  {
                    currentDirection: n.currentDirection,
                    fieldDirection: b(n.currentDirection),
                    strength: t.formatNumber(n.currentStrengthAmperes),
                  },
                );
        return (0, T.jsx)(d, {
          children: (0, T.jsx)(l, { format: `text`, children: i }),
        });
      }),
      (Y = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = x(e),
          c = i.formatMessage({
            id: `learningBlock.currentToMagneticField.controls.up`,
            defaultMessage: `Up`,
          }),
          l = i.formatMessage({
            id: `learningBlock.currentToMagneticField.controls.down`,
            defaultMessage: `Down`,
          }),
          d = i.formatMessage({
            id: `learningBlock.currentToMagneticField.controls.direction`,
            defaultMessage: `Direction`,
          }),
          f = i.formatMessage({
            id: `learningBlock.currentToMagneticField.controls.strength`,
            defaultMessage: `Strength`,
          });
        return (0, T.jsx)(u, {
          screenReaderContent: (0, T.jsx)(t, {
            id: `learningBlock.currentToMagneticField.controlsDescription`,
            defaultMessage: `Choose the direction and strength of conventional current through the straight wire.`,
          }),
          children: (0, T.jsxs)(`div`, {
            className: `grid gap-y-4`,
            children: [
              (0, T.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-2 sm:grid-cols-[minmax(0,6rem)_minmax(0,1fr)] sm:items-center sm:gap-x-3 sm:gap-y-0`,
                children: [
                  (0, T.jsx)(`div`, { children: d }),
                  (0, T.jsx)(`div`, {
                    className: `-mb-3 sm:mb-0`,
                    children: (0, T.jsx)(h, {
                      inputs: [
                        {
                          variable: ``,
                          variableFormat: `text`,
                          ariaLabel: i.formatMessage({
                            id: `learningBlock.currentToMagneticField.controls.directionAria`,
                            defaultMessage: `Direction of current through the wire`,
                          }),
                          min: 0,
                          max: 1,
                          step: 1,
                          value: s.currentDirection === `up` ? 0 : 1,
                          options: [
                            { value: 0, label: `↑`, ariaLabel: c },
                            { value: 1, label: `↓`, ariaLabel: l },
                          ],
                          onChange: (e) => {
                            (0, w.startTransition)(() => {
                              n(
                                (t) => ({
                                  ...x(t),
                                  currentDirection: e === 0 ? `up` : `down`,
                                }),
                                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                              );
                            });
                          },
                        },
                      ],
                    }),
                  }),
                ],
              }),
              (0, T.jsxs)(`div`, {
                className: `grid min-w-0 gap-y-2 sm:grid-cols-[minmax(0,6rem)_minmax(0,1fr)] sm:items-center sm:gap-x-3 sm:gap-y-0`,
                children: [
                  (0, T.jsx)(`div`, { children: f }),
                  (0, T.jsx)(`div`, {
                    className: `-mb-3 sm:mb-0`,
                    children: (0, T.jsx)(h, {
                      inputs: [
                        {
                          variable: ` `,
                          variableFormat: `text`,
                          unit: `A`,
                          ariaLabel: i.formatMessage({
                            id: `learningBlock.currentToMagneticField.controls.strengthAria`,
                            defaultMessage: `Current strength in amperes`,
                          }),
                          ariaValueText: i.formatMessage(
                            {
                              id: `learningBlock.currentToMagneticField.controls.strengthValue`,
                              defaultMessage: `{strength, plural, =0 {No current} one {# ampere} other {# amperes}}`,
                            },
                            { strength: s.currentStrengthAmperes },
                          ),
                          min: C.minStrength,
                          max: C.maxStrength,
                          step: 1,
                          value: s.currentStrengthAmperes,
                          onChange: (e) => {
                            (0, w.startTransition)(() => {
                              n(
                                (t) => x({ ...t, currentStrengthAmperes: e }),
                                o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                              );
                            });
                          },
                          ...a,
                        },
                      ],
                    }),
                  }),
                ],
              }),
            ],
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = (0, w.useDeferredValue)(e),
          i = x(n),
          a = i.currentStrengthAmperes > 0,
          o = `wire-gradient-${(0, w.useId)().replace(/:/g, ``)}`,
          s = b(i.currentDirection),
          c = t.formatNumber(i.currentStrengthAmperes, {
            maximumFractionDigits: 0,
          }),
          l = a
            ? t.formatMessage(
                {
                  id: `learningBlock.currentToMagneticField.visualizationDescription`,
                  defaultMessage: `A straight vertical wire carries {strengthCount, plural, one {{strength} ampere} other {{strength} amperes}} of conventional current {currentDirection, select, up {upward} other {downward}}. Circular magnetic field lines surround the wire and point {fieldDirection, select, counterclockwise {counterclockwise} other {clockwise}}. The lines are more prominent near the wire, and their thickness is directly proportional to current strength.`,
                },
                {
                  strengthCount: Math.round(i.currentStrengthAmperes),
                  currentDirection: i.currentDirection,
                  fieldDirection: s,
                  strength: c,
                },
              )
            : t.formatMessage({
                id: `learningBlock.currentToMagneticField.visualizationDescriptionZero`,
                defaultMessage: `A straight vertical wire carries no current, so the wire produces no magnetic field.`,
              }),
          u = (0, w.useMemo)(
            () =>
              U.map((e, t) => {
                let n = K(i.currentStrengthAmperes, e.relativeStrength);
                return {
                  ...e,
                  thickness: n,
                  opacity: e.relativeStrength,
                  path: G(e.rx, e.ry, n),
                  arrows: e.arrowAngles.map((t) =>
                    q({
                      angleDegrees: t,
                      direction: i.currentDirection,
                      length: F,
                      rx: e.rx,
                      ry: e.ry,
                    }),
                  ),
                  key: `field-ring-${t}`,
                };
              }),
            [i.currentDirection, i.currentStrengthAmperes],
          ),
          d =
            i.currentDirection === `up`
              ? { anchor: { x: O, y: M }, toward: { x: O, y: j } }
              : { anchor: { x: O, y: j }, toward: { x: O, y: M } };
        return (0, T.jsx)(`div`, {
          className: `flex h-full min-h-0 w-full items-center justify-center`,
          children: (0, T.jsxs)(`svg`, {
            viewBox: `0 0 ${E} ${D}`,
            role: `img`,
            "aria-label": l,
            className: `block h-full min-h-0 w-full max-w-[540px]`,
            children: [
              (0, T.jsx)(`defs`, {
                children: (0, T.jsxs)(`linearGradient`, {
                  id: o,
                  x1: `0`,
                  x2: `1`,
                  children: [
                    (0, T.jsx)(`stop`, { offset: `0`, stopColor: z }),
                    (0, T.jsx)(`stop`, { offset: `0.42`, stopColor: V }),
                    (0, T.jsx)(`stop`, { offset: `0.72`, stopColor: B }),
                    (0, T.jsx)(`stop`, { offset: `1`, stopColor: z }),
                  ],
                }),
              }),
              a
                ? u.map((e) =>
                    (0, T.jsxs)(
                      `g`,
                      {
                        children: [
                          (0, T.jsx)(`path`, {
                            d: e.path,
                            fill: L,
                            fillRule: `evenodd`,
                            opacity: e.opacity,
                          }),
                          e.arrows.map((t, n) =>
                            (0, T.jsx)(
                              _,
                              {
                                anchor: t.anchor,
                                toward: t.toward,
                                size: 1,
                                minLength: F,
                                maxLength: F,
                                strokeWidth: e.thickness,
                                color: L,
                              },
                              `${e.key}-arrow-${n}`,
                            ),
                          ),
                        ],
                      },
                      e.key,
                    ),
                  )
                : null,
              (0, T.jsx)(`rect`, {
                x: `176`,
                y: A,
                width: `32`,
                height: 176,
                rx: `16`,
                fill: `url(#${o})`,
              }),
              (0, T.jsx)(`ellipse`, {
                cx: O,
                cy: `64`,
                rx: `12`,
                ry: `4`,
                fill: V,
                opacity: `0.7`,
              }),
              a
                ? (0, T.jsx)(_, {
                    anchor: d.anchor,
                    toward: d.toward,
                    size: 1,
                    minLength: N,
                    maxLength: N,
                    strokeWidth: P,
                    color: R,
                  })
                : (0, T.jsx)(`rect`, {
                    x: `184`,
                    y: 142.5,
                    width: `16`,
                    height: `3`,
                    rx: `1.5`,
                    fill: H,
                  }),
            ],
          }),
        });
      }));
  }))();
}
Z();
export {
  J as CurrentToMagneticFieldCaption,
  Y as CurrentToMagneticFieldControls,
  X as CurrentToMagneticFieldVisualization,
};
//# sourceMappingURL=visualization-1720feba664b.js.map
