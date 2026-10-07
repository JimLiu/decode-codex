import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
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
import { n as v, t as y } from "./type-17796e12b6d2.js";
var b,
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
  W,
  G,
  K,
  q;
function J() {
  return (J = e(() => {
    (o(),
      (b = r()),
      t(),
      s(),
      m(),
      g(),
      y(),
      d(),
      (x = i()),
      (S = { ...v.parameters.currentAmperes, step: 0.5 }),
      (C = { ...v.parameters.turnsPerMeter, step: 100 }),
      (w = v.parameters.direction),
      (T = 4 * Math.PI * 1e-7),
      (E = { width: 384, height: 240 }),
      (D = { left: 108, right: 276, centerY: 120, radiusX: 8, radiusY: 40 }),
      (O = `var(--learning-block-color-primary)`),
      (k = `var(--learning-block-color-companion)`),
      (A = `↻`),
      (j = `↺`),
      (M = 8),
      (N = 8),
      (P = M - 4),
      (F = (e, t, n) => Math.min(Math.max(e, t), n)),
      (I = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return F(n, t.min, t.max);
      }),
      (L = (e) => {
        let t = w.allowedValues.includes(e.direction ?? ``)
          ? e.direction
          : w.defaultValue;
        return {
          currentAmperes: I(e.currentAmperes, S),
          turnsPerMeter: I(e.turnsPerMeter, C),
          direction: t,
        };
      }),
      (R = ({ currentAmperes: e, turnsPerMeter: t }) => T * t * e),
      (z = (e) => Math.round(e / 50)),
      (B = (e, t, n = 2) =>
        p(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (V = (e, t) => B(e, t, 1)),
      (H = (e, t) => B(e, t, 0)),
      (U = (e) =>
        e === `clockwise`
          ? { interiorDirection: `right`, leftPole: `S`, rightPole: `N` }
          : { interiorDirection: `left`, leftPole: `N`, rightPole: `S` }),
      (W = (e, t, n) => {
        let r = e === `top`,
          i = t === `far`,
          a = D.centerY + (r ? -1 : 1) * (i ? 32 : 16),
          o = r ? (i ? 16 : 40) : i ? 224 : 200,
          s = D.right,
          c = D.left,
          l = E.width / 2,
          u = `M ${s} ${a} C ${s + 48} ${o}, ${l + 64} ${o}, ${l} ${o} C ${l - 64} ${o}, ${c - 48} ${o}, ${c} ${a}`,
          d = `M ${c} ${a} C ${c - 48} ${o}, ${l - 64} ${o}, ${l} ${o} C ${l + 64} ${o}, ${s + 48} ${o}, ${s} ${a}`;
        return n > 0 ? u : d;
      }),
      (G = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = L(e),
          i = R(r) * 1e3,
          a =
            r.currentAmperes === 0
              ? t.formatMessage(
                  {
                    id: `learningBlock.solenoidInternalField.zeroCurrentCaption`,
                    defaultMessage: `At 0 A, the internal field is {field} mT.`,
                  },
                  { field: t.formatNumber(i, { maximumFractionDigits: 2 }) },
                )
              : t.formatMessage(
                  {
                    id: `learningBlock.solenoidInternalField.fieldCaption`,
                    defaultMessage: `The {field} mT field points {fieldDirection} (S → N).`,
                  },
                  {
                    field: t.formatNumber(i, { maximumFractionDigits: 2 }),
                    fieldDirection:
                      U(r.direction).interiorDirection === `right`
                        ? t.formatMessage({
                            id: `learningBlock.solenoidInternalField.captionDirectionRight`,
                            defaultMessage: `right`,
                          })
                        : t.formatMessage({
                            id: `learningBlock.solenoidInternalField.captionDirectionLeft`,
                            defaultMessage: `left`,
                          }),
                  },
                );
        return (0, x.jsx)(u, { children: (0, x.jsx)(c, { content: a }) });
      }),
      (K = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = f(r),
          o = L(e),
          s = r.formatMessage({
            id: `learningBlock.solenoidInternalField.currentAriaLabel`,
            defaultMessage: `Current in amperes`,
          }),
          c = r.formatMessage({
            id: `learningBlock.solenoidInternalField.turnsPerLengthAriaLabel`,
            defaultMessage: `Turns per meter`,
          }),
          u = r.formatMessage({
            id: `learningBlock.solenoidInternalField.directionAriaLabel`,
            defaultMessage: `Current direction viewed from the left end`,
          }),
          d = (e) => t(L(e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
          p = r.formatMessage({
            id: `learningBlock.solenoidInternalField.currentControlLabel`,
            defaultMessage: `Current`,
          }),
          m = r.formatMessage({
            id: `learningBlock.solenoidInternalField.turnsControlLabel`,
            defaultMessage: `Turns per meter`,
          });
        return (0, x.jsx)(l, {
          children: (0, x.jsxs)(`div`, {
            className: `space-y-3`,
            children: [
              (0, x.jsx)(h, {
                inputs: [
                  {
                    ariaLabel: s,
                    variable: p,
                    unit: `A`,
                    min: S.min,
                    max: S.max,
                    step: S.step,
                    value: o.currentAmperes,
                    onChange: (e) => d({ ...o, currentAmperes: e }),
                    ...i,
                  },
                  {
                    ariaLabel: c,
                    variable: m,
                    unit: ``,
                    min: C.min,
                    max: C.max,
                    step: C.step,
                    value: o.turnsPerMeter,
                    onChange: (e) => d({ ...o, turnsPerMeter: e }),
                    ...i,
                  },
                ],
              }),
              (0, x.jsx)(`div`, {
                children: (0, x.jsx)(h, {
                  inputs: [
                    {
                      ariaLabel: u,
                      variable: r.formatMessage({
                        id: `learningBlock.solenoidInternalField.directionControlLabel`,
                        defaultMessage: `Current direction`,
                      }),
                      min: 0,
                      max: 1,
                      step: 1,
                      value: o.direction === `clockwise` ? 0 : 1,
                      options: [
                        {
                          value: 0,
                          label: A,
                          ariaLabel: r.formatMessage({
                            id: `learningBlock.solenoidInternalField.clockwiseViewedFromLeft`,
                            defaultMessage: `Clockwise, viewed from the left end`,
                          }),
                        },
                        {
                          value: 1,
                          label: j,
                          ariaLabel: r.formatMessage({
                            id: `learningBlock.solenoidInternalField.counterclockwiseViewedFromLeft`,
                            defaultMessage: `Counterclockwise, viewed from the left end`,
                          }),
                        },
                      ],
                      onChange: (e) =>
                        d({
                          ...o,
                          direction: e === 0 ? `clockwise` : `counterclockwise`,
                        }),
                    },
                  ],
                }),
              }),
            ],
          }),
        });
      }),
      (q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          i = (0, b.useId)().replace(/:/g, ``),
          a = L(e),
          o = t === `thumbnail`,
          s = R(a),
          c = s * 1e3,
          l = T * C.max * S.max,
          u = F(s / l, 0, 1),
          d = U(a.direction),
          f = d.interiorDirection === `right` ? 1 : -1,
          p = a.currentAmperes > 0,
          m = z(a.turnsPerMeter),
          h = (0, b.useMemo)(
            () =>
              Array.from(
                { length: m },
                (e, t) => D.left + (t * (D.right - D.left)) / (m - 1),
              ),
            [m],
          ),
          g = (o ? [-16, 16] : [-32, -16, 16, 32]).map((e) => D.centerY + e),
          v = `${i}-field-arrow`,
          y = Math.sqrt(u),
          w = p ? 0.18 + y * 0.74 : 0,
          A = p ? 0.06 + y * 0.2 : 0,
          j = 1 + y * 2,
          I = o
            ? [W(`top`, `near`, f), W(`bottom`, `near`, f)]
            : [
                W(`top`, `near`, f),
                W(`top`, `far`, f),
                W(`bottom`, `near`, f),
                W(`bottom`, `far`, f),
              ],
          G =
            f > 0
              ? r.formatMessage({
                  id: `learningBlock.solenoidInternalField.fieldPointsRight`,
                  defaultMessage: `to the right`,
                })
              : r.formatMessage({
                  id: `learningBlock.solenoidInternalField.fieldPointsLeft`,
                  defaultMessage: `to the left`,
                }),
          K = p
            ? r.formatMessage(
                {
                  id: `learningBlock.solenoidInternalField.visualizationAriaLabel`,
                  defaultMessage: `Current-carrying solenoid with {currentAmperes} amperes and {turns} turns per meter. The internal magnetic field is {field} millitesla and points {fieldDirection}. The left end is {leftPole} and the right end is {rightPole}. Strong parallel field lines appear inside, with weaker looping field lines outside.`,
                },
                {
                  currentAmperes: V(r, a.currentAmperes),
                  turns: H(r, a.turnsPerMeter),
                  field: B(r, c, 2),
                  fieldDirection: G,
                  leftPole: d.leftPole,
                  rightPole: d.rightPole,
                },
              )
            : r.formatMessage(
                {
                  id: `learningBlock.solenoidInternalField.zeroCurrentAriaLabel`,
                  defaultMessage: `Solenoid with zero current and {turns} turns per meter. The magnetic field is zero, so no field lines or magnetic poles are shown.`,
                },
                { turns: H(r, a.turnsPerMeter) },
              );
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `p-2` : `p-6`}`,
          children: (0, x.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${E.width} ${E.height}`,
            role: `img`,
            "aria-label": K,
            className: o
              ? `h-full w-full`
              : `h-full max-h-[260px] w-full max-w-[440px]`,
            children: [
              (0, x.jsx)(`defs`, {
                children: (0, x.jsx)(`marker`, {
                  id: v,
                  markerWidth: M,
                  markerHeight: N,
                  refX: M,
                  refY: 4,
                  orient: `auto`,
                  markerUnits: `userSpaceOnUse`,
                  viewBox: `0 0 ${M} ${N}`,
                  children: (0, x.jsx)(`path`, {
                    d: `M ${P} 0 L ${M} 4 L ${P} ${N}`,
                    fill: `none`,
                    stroke: O,
                    strokeWidth: 2,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                  }),
                }),
              }),
              I.map((e, t) =>
                (0, x.jsx)(
                  `path`,
                  {
                    "data-solenoid-field-line": `exterior`,
                    d: e,
                    fill: `none`,
                    stroke: O,
                    strokeWidth: j,
                    strokeLinecap: `round`,
                    markerMid: `url(#${v})`,
                    opacity: A,
                  },
                  `exterior-${t}`,
                ),
              ),
              (0, x.jsx)(`g`, {
                children: g.map((e) => {
                  let t = { x: f > 0 ? D.left : D.right, y: e },
                    n = { x: E.width / 2, y: e },
                    r = { x: f > 0 ? D.right : D.left, y: e },
                    i = Math.abs(e - D.centerY) === 16;
                  return (0, x.jsx)(
                    `g`,
                    {
                      "data-solenoid-field-line": `interior`,
                      children: i
                        ? (0, x.jsxs)(x.Fragment, {
                            children: [
                              (0, x.jsx)(_, {
                                from: t,
                                to: n,
                                variant: `roundedArrowAccent`,
                                color: O,
                                strokeWidth: j,
                                opacity: w,
                              }),
                              (0, x.jsx)(_, {
                                from: n,
                                to: r,
                                color: O,
                                strokeWidth: j,
                                opacity: w,
                              }),
                            ],
                          })
                        : (0, x.jsx)(_, {
                            from: t,
                            to: r,
                            color: O,
                            strokeWidth: j,
                            opacity: w,
                          }),
                    },
                    `interior-${e}`,
                  );
                }),
              }),
              h.map((e) =>
                (0, x.jsx)(
                  `ellipse`,
                  {
                    "data-solenoid-winding": !0,
                    cx: e,
                    cy: D.centerY,
                    rx: D.radiusX,
                    ry: D.radiusY,
                    fill: `none`,
                    stroke: k,
                    strokeWidth: `5`,
                  },
                  `loop-${e}`,
                ),
              ),
              (0, x.jsx)(_, {
                "data-solenoid-terminal": `left`,
                from: { x: D.left - D.radiusX, y: D.centerY },
                to: { x: 72, y: D.centerY },
                color: k,
                strokeWidth: 5,
                variant: `solidAccent`,
              }),
              (0, x.jsx)(_, {
                "data-solenoid-terminal": `right`,
                from: { x: D.right + D.radiusX, y: D.centerY },
                to: { x: 312, y: D.centerY },
                color: k,
                strokeWidth: 5,
                variant: `solidAccent`,
              }),
              !o && p
                ? (0, x.jsxs)(x.Fragment, {
                    children: [
                      (0, x.jsx)(`text`, {
                        "data-solenoid-pole": `left`,
                        x: 48,
                        y: D.centerY,
                        fill: `var(--text-primary)`,
                        className: `text-xs font-semibold`,
                        textAnchor: `middle`,
                        dominantBaseline: `central`,
                        children: d.leftPole,
                      }),
                      (0, x.jsx)(`text`, {
                        "data-solenoid-pole": `right`,
                        x: 336,
                        y: D.centerY,
                        fill: `var(--text-primary)`,
                        className: `text-xs font-semibold`,
                        textAnchor: `middle`,
                        dominantBaseline: `central`,
                        children: d.rightPole,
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
J();
export {
  G as SolenoidInternalFieldCaption,
  K as SolenoidInternalFieldControls,
  q as SolenoidInternalFieldVisualization,
};
//# sourceMappingURL=visualization-d23d4d5e1b9b.js.map
