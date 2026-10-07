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
import { n as d, t as ee } from "./learning-block-katex-c3eca68090f3.js";
import {
  i as f,
  o as p,
  r as te,
  t as m,
} from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { i as ne, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { s as v, u as y } from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as re, t as b } from "./escape-latex-text-77b4ee5f398b.js";
import { n as x, t as ie } from "./type-dc5d4e4fe966.js";
var S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (ie(),
      (S = 9.81),
      (C = {
        min: x.parameters.planeAngleDegrees.min,
        max: x.parameters.planeAngleDegrees.max,
        step: 1,
      }),
      (w = {
        min: x.parameters.boxMassKilograms.min,
        max: x.parameters.boxMassKilograms.max,
        step: 1,
      }),
      (T = {
        planeAngleDegrees: x.parameters.planeAngleDegrees.defaultValue,
        boxMassKilograms: x.parameters.boxMassKilograms.defaultValue,
      }),
      (E = (e, t, n) => Math.min(Math.max(e, t), n)),
      (D = (e, t, n, r) => E(Number.isFinite(e) ? (e ?? t) : t, n, r)),
      (O = (e) => ({
        planeAngleDegrees: D(
          e.planeAngleDegrees,
          T.planeAngleDegrees,
          C.min,
          C.max,
        ),
        boxMassKilograms: D(
          e.boxMassKilograms,
          T.boxMassKilograms,
          w.min,
          w.max,
        ),
      })),
      (k = (e) => {
        let t = O(e),
          n = (t.planeAngleDegrees * Math.PI) / 180,
          r = t.boxMassKilograms * S;
        return {
          ...t,
          angleRadians: n,
          weightNewtons: r,
          parallelForceNewtons: r * Math.sin(n),
          perpendicularForceNewtons: r * Math.cos(n),
          accelerationMetersPerSecondSquared: S * Math.sin(n),
        };
      }));
  }))();
}
var j,
  M,
  N,
  ae,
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
  oe,
  J,
  Y,
  X,
  Z,
  se,
  Q,
  $,
  ce,
  le;
function ue() {
  return (ue = e(() => {
    (o(),
      n(),
      s(),
      h(),
      re(),
      f(),
      d(),
      y(),
      ne(),
      A(),
      (j = i()),
      (M = { width: 420, height: 330 }),
      (N = { x: 48, y: 270 }),
      (ae = 310),
      (P = 178),
      (F = 72),
      (I = 48),
      (L = 1.6),
      (R = 8),
      (z = 38),
      (B = 34),
      (V = `var(--learning-block-color-third)`),
      (H = `var(--learning-block-color-primary)`),
      (U = `var(--learning-block-accent)`),
      (W = `var(--learning-block-color-companion)`),
      (G = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (K = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (q = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (oe = (e, t) => ({ x: (e.x + t.x) / 2, y: (e.y + t.y) / 2 })),
      (J = (e, t, n) => Math.min(Math.max(e, t), n)),
      (Y = (e, t) => ({
        x: J(e.x, t / 2 + 8, M.width - t / 2 - 8),
        y: J(e.y, 22, M.height - B / 2 - 5),
      })),
      (X = (e, t, n) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: n,
          useGrouping: !1,
        })),
      (Z = (e, t, n) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (se = (e) => {
        let t = K(N, { x: z, y: 0 }),
          n = K(N, { x: Math.cos(e) * z, y: -Math.sin(e) * z });
        return `M ${t.x} ${t.y} A ${z} ${z} 0 0 0 ${n.x} ${n.y}`;
      }),
      (Q = ({ center: e, color: t, dataLabel: n, latex: r, width: i }) => {
        let a = Y(e, i);
        return (0, j.jsx)(`foreignObject`, {
          "data-vector-label": n,
          x: a.x - i / 2,
          y: a.y - B / 2,
          width: i,
          height: B,
          style: { overflow: `visible`, pointerEvents: `none` },
          children: (0, j.jsx)(v, {
            bodyHeight: 26,
            bodyWidth: i - 4,
            contentClassName: `overflow-visible`,
            contentStyle: { color: t },
            contentVariant: `compact_math`,
            fill: G,
            latex: r,
            pointerHeight: 0,
            pointerSide: `bottom`,
            stroke: t,
            strokeWidth: 1.25,
          }),
        });
      }),
      ($ = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          o = te(i),
          s = O(e),
          c = k(s),
          u = (e) => {
            n(O(e), a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, j.jsx)(l, {
          screenReaderContent: (0, j.jsx)(t, {
            id: `learningBlock.inclinedPlaneAcceleration.controlsDescription`,
            defaultMessage: `Change the incline angle in degrees and the box mass in kilograms. The parallel and perpendicular force components update in newtons. At the current angle, the acceleration is {accelerationCount, plural, one {{acceleration} meter per second squared} other {{acceleration} meters per second squared}} and does not depend on mass.`,
            values: {
              accelerationCount: p(c.accelerationMetersPerSecondSquared, {
                maximumFractionDigits: 2,
              }),
              acceleration: Z(i, c.accelerationMetersPerSecondSquared, 2),
            },
          }),
          children: (0, j.jsx)(g, {
            inputs: [
              {
                variable: `\\theta`,
                variableFormat: `katex`,
                unit: `°`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: s.planeAngleDegrees,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.inclinedPlaneAcceleration.angleControlLabel`,
                  defaultMessage: `Incline angle`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.inclinedPlaneAcceleration.angleControlValue`,
                    defaultMessage: `{angleCount, plural, one {{angle} degree} other {{angle} degrees}}`,
                  },
                  {
                    angleCount: Number(s.planeAngleDegrees.toFixed(0)),
                    angle: X(i, s.planeAngleDegrees, 0),
                  },
                ),
                ...o,
                onChange: (e) => u({ ...s, planeAngleDegrees: e }),
              },
              {
                variable: `m`,
                variableFormat: `katex`,
                unit: `kg`,
                min: w.min,
                max: w.max,
                step: w.step,
                value: s.boxMassKilograms,
                ariaLabel: i.formatMessage({
                  id: `learningBlock.inclinedPlaneAcceleration.massControlLabel`,
                  defaultMessage: `Box mass`,
                }),
                ariaValueText: i.formatMessage(
                  {
                    id: `learningBlock.inclinedPlaneAcceleration.massControlValue`,
                    defaultMessage: `{massCount, plural, one {{mass} kilogram} other {{mass} kilograms}}`,
                  },
                  {
                    massCount: Math.round(s.boxMassKilograms),
                    mass: X(i, s.boxMassKilograms, 0),
                  },
                ),
                ...o,
                onChange: (e) => u({ ...s, boxMassKilograms: e }),
              },
            ],
          }),
        });
      }),
      (ce = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = k(e),
          i = b(X(t, n.planeAngleDegrees, 0)),
          a = b(X(t, n.accelerationMetersPerSecondSquared, 2)),
          o = `a=(${b(X(t, S, 2))}\\,\\mathrm{m/s^2})\\sin(${i}^{\\circ})=${a}\\,\\mathrm{m/s^2}`;
        return (0, j.jsx)(u, {
          children: (0, j.jsx)(c, { content: o, format: `katex` }),
        });
      }),
      (le = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = k(e),
          a = t === `thumbnail`,
          o = { x: Math.cos(i.angleRadians), y: -Math.sin(i.angleRadians) },
          s = q(o, -1),
          c = { x: -Math.sin(i.angleRadians), y: -Math.cos(i.angleRadians) },
          l = q(c, -1),
          u = K(N, q(o, ae)),
          d = K(K(N, q(o, P)), q(c, 27)),
          f = d,
          te = i.weightNewtons * L,
          m = i.parallelForceNewtons * L,
          h = K(f, { x: 0, y: te }),
          g = K(f, q(s, m)),
          ne = K(g, q(l, i.perpendicularForceNewtons * L)),
          v = K(K(d, q(c, 55)), q(o, 45)),
          y = K(v, q(s, i.accelerationMetersPerSecondSquared * R)),
          re = K(
            N,
            q(
              {
                x: Math.cos(i.angleRadians / 2),
                y: -Math.sin(i.angleRadians / 2),
              },
              56,
            ),
          ),
          x = K(K(f, q(c, 52)), q(s, 38)),
          ie = K(f, { x: 110, y: Math.min(20, 3 * i.planeAngleDegrees - 90) }),
          S = K(h, { x: 58, y: 26 }),
          C = K(oe(v, y), q(c, 26)),
          w = K(K(d, q(o, 10)), q(c, 12)),
          T = b(X(n, i.planeAngleDegrees, 0)),
          E = b(X(n, i.weightNewtons, 1)),
          D = b(X(n, i.parallelForceNewtons, 1)),
          O = b(X(n, i.perpendicularForceNewtons, 1)),
          A = b(X(n, i.accelerationMetersPerSecondSquared, 2)),
          z = a ? `mg` : `mg=${E}\\,\\mathrm{N}`,
          B = a ? `mg\\sin\\theta` : `mg\\sin\\theta=${D}\\,\\mathrm{N}`,
          J = a ? `mg\\cos\\theta` : `mg\\cos\\theta=${O}\\,\\mathrm{N}`,
          Y = a ? `a=g\\sin\\theta` : `a=g\\sin\\theta=${A}\\,\\mathrm{m/s^2}`,
          $ = n.formatMessage(
            {
              id: `learningBlock.inclinedPlaneAcceleration.visualizationDescription.pluralUnits`,
              defaultMessage: `A box with a mass of {massCount, plural, one {{mass} kilogram} other {{mass} kilograms}} on a frictionless incline at {angleCount, plural, one {{angle} degree} other {{angle} degrees}}. Weight points vertically downward with magnitude {weightCount, plural, one {{weight} newton} other {{weight} newtons}}. Its parallel component is {parallelCount, plural, one {{parallel} newton} other {{parallel} newtons}} down the plane and its perpendicular component is {perpendicularCount, plural, one {{perpendicular} newton} other {{perpendicular} newtons}} into the plane. The acceleration is {accelerationCount, plural, one {{acceleration} meter per second squared} other {{acceleration} meters per second squared}} down the plane.`,
            },
            {
              massCount: p(i.boxMassKilograms, { maximumFractionDigits: 0 }),
              mass: Z(n, i.boxMassKilograms, 0),
              angleCount: p(i.planeAngleDegrees, { maximumFractionDigits: 0 }),
              angle: Z(n, i.planeAngleDegrees, 0),
              weightCount: p(i.weightNewtons, { maximumFractionDigits: 1 }),
              weight: Z(n, i.weightNewtons, 1),
              parallelCount: p(i.parallelForceNewtons, {
                maximumFractionDigits: 1,
              }),
              parallel: Z(n, i.parallelForceNewtons, 1),
              perpendicularCount: p(i.perpendicularForceNewtons, {
                maximumFractionDigits: 1,
              }),
              perpendicular: Z(n, i.perpendicularForceNewtons, 1),
              accelerationCount: p(i.accelerationMetersPerSecondSquared, {
                maximumFractionDigits: 2,
              }),
              acceleration: Z(n, i.accelerationMetersPerSecondSquared, 2),
            },
          );
        return (0, j.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center p-3`,
          children: (0, j.jsxs)(`svg`, {
            "aria-label": $,
            className: `h-full w-full max-w-[500px]`,
            preserveAspectRatio: `xMidYMid meet`,
            role: `img`,
            viewBox: `0 0 ${M.width} ${M.height}`,
            children: [
              (0, j.jsx)(`polygon`, {
                points: `${N.x},${N.y} ${u.x},${u.y} ${u.x},${N.y}`,
                fill: `var(--bg-elevated-secondary)`,
                stroke: `var(--border-subtle)`,
                strokeLinejoin: `round`,
                strokeWidth: `1.4`,
              }),
              (0, j.jsx)(_, {
                from: N,
                to: u,
                color: `var(--text-primary)`,
                strokeWidth: 2.4,
                variant: `solidNeutral`,
              }),
              (0, j.jsx)(`path`, {
                d: se(i.angleRadians),
                fill: `none`,
                stroke: `var(--text-secondary)`,
                strokeWidth: `1.4`,
              }),
              (0, j.jsxs)(`g`, {
                "data-inclined-plane-box": !0,
                transform: `rotate(${-i.planeAngleDegrees} ${d.x} ${d.y})`,
                children: [
                  (0, j.jsx)(`rect`, {
                    x: d.x - F / 2,
                    y: d.y - I / 2,
                    width: F,
                    height: I,
                    rx: `6`,
                    fill: `var(--learning-block-accent-surface)`,
                    stroke: `var(--border-heavy)`,
                    strokeWidth: `2`,
                  }),
                  (0, j.jsx)(`line`, {
                    x1: d.x - F / 2 + 12,
                    x2: d.x + F / 2 - 12,
                    y1: d.y - 8,
                    y2: d.y - 8,
                    stroke: `var(--border-subtle)`,
                    strokeWidth: `1`,
                  }),
                  (0, j.jsx)(`line`, {
                    x1: d.x - F / 2 + 12,
                    x2: d.x + F / 2 - 12,
                    y1: d.y + 8,
                    y2: d.y + 8,
                    stroke: `var(--border-subtle)`,
                    strokeWidth: `1`,
                  }),
                ],
              }),
              (0, j.jsx)(`foreignObject`, {
                x: w.x - 36,
                y: w.y - 14,
                width: `72`,
                height: `28`,
                style: { overflow: `visible`, pointerEvents: `none` },
                children: (0, j.jsx)(ee, {
                  className: `text-token-text-primary flex h-full w-full items-center justify-center`,
                  latex: `m`,
                }),
              }),
              (0, j.jsx)(_, {
                "data-vector": `gravity`,
                from: f,
                to: h,
                color: V,
                strokeWidth: 2.8,
                variant: `roundedArrowAccent`,
              }),
              (0, j.jsx)(_, {
                "data-vector": `parallel-component`,
                from: f,
                to: g,
                color: H,
                strokeWidth: 2.8,
                variant: `roundedArrowAccent`,
              }),
              (0, j.jsx)(_, {
                "data-vector": `perpendicular-component`,
                from: g,
                to: ne,
                color: W,
                strokeWidth: 2.8,
                variant: `roundedArrowAccent`,
              }),
              (0, j.jsx)(_, {
                "data-vector": `acceleration`,
                from: v,
                to: y,
                color: U,
                opacity: 0.82,
                strokeWidth: 3.2,
                variant: `roundedArrowAccent`,
              }),
              (0, j.jsx)(`circle`, {
                cx: f.x,
                cy: f.y,
                r: `3.2`,
                fill: G,
                stroke: `var(--text-primary)`,
                strokeWidth: `1.3`,
              }),
              (0, j.jsx)(Q, {
                center: S,
                color: V,
                dataLabel: `gravity`,
                latex: z,
                width: a ? 50 : 110,
              }),
              (0, j.jsx)(Q, {
                center: x,
                color: H,
                dataLabel: `parallel-component`,
                latex: B,
                width: a ? 104 : 166,
              }),
              (0, j.jsx)(Q, {
                center: ie,
                color: W,
                dataLabel: `perpendicular-component`,
                latex: J,
                width: a ? 104 : 166,
              }),
              (0, j.jsx)(Q, {
                center: C,
                color: U,
                dataLabel: `acceleration`,
                latex: Y,
                width: a ? 112 : 190,
              }),
              (0, j.jsx)(Q, {
                center: re,
                color: `var(--text-secondary)`,
                dataLabel: `angle`,
                latex: `\\theta=${T}^{\\circ}`,
                width: 70,
              }),
            ],
          }),
        });
      }));
  }))();
}
ue();
export {
  ce as InclinedPlaneAccelerationCaption,
  $ as InclinedPlaneAccelerationControls,
  le as InclinedPlaneAccelerationVisualization,
};
//# sourceMappingURL=visualization-6ad9eeeb07f2.js.map
