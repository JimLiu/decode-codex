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
import { n as _, t as v } from "./svg-arrow-110061980a04.js";
import { n as y, t as b } from "./escape-latex-text-77b4ee5f398b.js";
var x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    ((x = { min: 1, max: 10, step: 1, defaultValue: 6 }),
      (S = { min: 1, max: 8, step: 0.5, defaultValue: 4 }),
      (C = { min: 0, max: 180, step: 5, defaultValue: 35 }),
      (w = (e, t, n) => Math.min(Math.max(e, t), n)),
      (T = (e, t) => {
        let n = typeof e == `number` && Number.isFinite(e) ? e : t.defaultValue;
        return w(n, t.min, t.max);
      }),
      (E = (e) => ({
        force: T(e.force, x),
        displacement: T(e.displacement, S),
        angle: T(e.angle, C),
      })),
      (D = (e) => (e * Math.PI) / 180),
      (O = (e) => {
        let t = E(e),
          n = D(t.angle),
          r = t.force * Math.cos(n);
        return {
          ...t,
          angleRadians: n,
          parallelForce: r,
          work: r * t.displacement,
        };
      }));
  }))();
}
var A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (s(),
      (A = i()),
      n(),
      c(),
      h(),
      _(),
      k(),
      f(),
      y(),
      (j = a()),
      (M = { width: 360, height: 210 }),
      (N = { left: 28, top: 88, width: 72, height: 48 }),
      (P = { x: 64, y: 112 }),
      (F = { left: 24, right: 336, y: 160 }),
      (I = 176),
      (L = 18),
      (R = 10),
      (z = 18),
      (B = `var(--text-secondary)`),
      (V = `var(--learning-block-color-primary)`),
      (H = `var(--learning-block-color-companion)`),
      (U = (e, t, n) => Math.min(Math.max(e, t), n)),
      (W = (e, t, n) => (n === t ? 0 : U((e - t) / (n - t), 0, 1))),
      (G = (e, t, n = 1) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (K = ({ center: e, radius: t, startDegrees: n, endDegrees: r }) => {
        let i = (n * Math.PI) / 180,
          a = (r * Math.PI) / 180,
          o = e.x + t * Math.cos(i),
          s = e.y - t * Math.sin(i),
          c = e.x + t * Math.cos(a),
          l = e.y - t * Math.sin(a),
          u = +(Math.abs(r - n) > 180);
        return `M ${o.toFixed(2)} ${s.toFixed(2)} A ${t} ${t} 0 ${u} 0 ${c.toFixed(2)} ${l.toFixed(2)}`;
      }),
      (q = ({ applicationPoint: e }) => ({
        x: Math.min(e.x + z + 14, M.width - 42),
        y: e.y - 12,
      })),
      (J = ({
        applicationPoint: e,
        forceTip: t,
        angleUnitX: n,
        angleUnitY: r,
      }) => {
        let i = -n > 0 ? -1 : 1;
        return {
          x: U((e.x + t.x) / 2 + r * i * 30, 24, M.width - 24),
          y: U((e.y + t.y) / 2 - n * i * 30, 20, M.height - 20),
        };
      }),
      (Y = ({
        children: e,
        x: t,
        y: n,
        fill: r = B,
        textAnchor: i = `middle`,
        width: a = 110,
      }) => {
        let o = i === `start` ? t : i === `end` ? t - a : t - a / 2;
        return (0, j.jsx)(`foreignObject`, {
          x: o,
          y: n - 10,
          width: a,
          height: `20`,
          children: (0, j.jsx)(`div`, {
            className:
              `flex h-full items-center text-xs font-semibold whitespace-nowrap ` +
              (i === `start`
                ? `justify-start`
                : i === `end`
                  ? `justify-end`
                  : `justify-center`),
            style: { color: r },
            children: e,
          }),
        });
      }),
      (X = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = E(e),
          { work: i } = O(n);
        return (0, j.jsx)(d, {
          children: (0, j.jsx)(l, {
            content: `W=(${b(G(t, n.force, 1))})(${b(G(t, n.displacement, 1))})\\cos(${b(G(t, n.angle, 1))}^{\\circ})=${b(G(t, i, 1))}\\,\\text{J}`,
            format: `katex`,
          }),
        });
      }),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = E(e),
          c = O(s),
          l = (e) => {
            n(E(e), o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE);
          };
        return (0, j.jsx)(u, {
          screenReaderContent: (0, j.jsxs)(j.Fragment, {
            children: [
              (0, j.jsx)(t, {
                id: `learningBlock.workDoneByForce.controls.sliders`,
                defaultMessage: `The sliders change force in newtons, displacement in meters, and the angle between force and displacement in degrees.`,
              }),
              (0, j.jsx)(t, {
                id: `learningBlock.workDoneByForce.controls.summary`,
                defaultMessage: `The force component along displacement is {parallelForce, plural, one {# newton} other {# newtons}} and the work is {work, plural, one {# joule} other {# joules}}.`,
                values: { parallelForce: c.parallelForce, work: c.work },
              }),
            ],
          }),
          children: (0, j.jsx)(g, {
            inputs: [
              {
                variable: `F`,
                variableFormat: `katex`,
                unit: `N`,
                min: x.min,
                max: x.max,
                step: x.step,
                value: s.force,
                onChange: (e) => l({ ...s, force: e }),
                ...a,
              },
              {
                variable: `d`,
                variableFormat: `katex`,
                unit: `m`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: s.displacement,
                onChange: (e) => l({ ...s, displacement: e }),
                ...a,
              },
              {
                variable: `\\theta`,
                variableFormat: `katex`,
                unit: `°`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: s.angle,
                onChange: (e) => l({ ...s, angle: e }),
                ...a,
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = E(e),
          a = (0, A.useMemo)(() => O(i), [i.angle, i.displacement, i.force]),
          o = W(a.force, x.min, x.max),
          s = a.force * R,
          c = a.displacement * L,
          l = N.left + c,
          u = { x: P.x + c, y: P.y },
          d = Math.cos(a.angleRadians),
          f = -Math.sin(a.angleRadians),
          p = { x: u.x + d * s, y: u.y + f * s },
          m = { x: u.x + d * s, y: u.y },
          h = Math.abs(d) * s,
          g = h >= 0.5,
          _ = { x: P.x, y: I },
          y = { x: u.x, y: I },
          b = K({
            center: u,
            radius: z,
            startDegrees: 0,
            endDegrees: Math.max(0.1, a.angle),
          }),
          S = t !== `thumbnail`,
          C = U((u.x + m.x) / 2, 48, 320),
          w = q({ applicationPoint: u }),
          T = J({
            applicationPoint: u,
            forceTip: p,
            angleUnitX: d,
            angleUnitY: f,
          }),
          D = `F∥ = ${G(n, a.parallelForce, 1)} N`,
          k =
            t === `thumbnail` ? `12 62 336 150` : `0 0 ${M.width} ${M.height}`,
          X = n.formatMessage(
            {
              id: `learningBlock.workDoneByForce.visualization`,
              defaultMessage: `Work done by a constant force. Force is {force, plural, one {# newton} other {# newtons}}, displacement is {displacement, plural, one {# meter} other {# meters}}, angle is {angle, plural, one {# degree} other {# degrees}}, parallel force is {parallelForce, plural, one {# newton} other {# newtons}}, and work is {work, plural, one {# joule} other {# joules}}.`,
            },
            {
              force: a.force,
              displacement: a.displacement,
              angle: a.angle,
              parallelForce: a.parallelForce,
              work: a.work,
            },
          );
        return (0, j.jsx)(`div`, {
          className: `flex h-full w-full min-w-0 items-center justify-center overflow-hidden p-2`,
          children: (0, j.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: k,
            role: `img`,
            "aria-label": X,
            className: `h-full w-full min-w-0`,
            children: [
              (0, j.jsx)(`line`, {
                x1: F.left,
                x2: F.right,
                y1: F.y,
                y2: F.y,
                stroke: `var(--border-subtle)`,
                strokeLinecap: `round`,
                strokeWidth: `1.4`,
              }),
              (0, j.jsx)(`rect`, {
                x: N.left,
                y: N.top,
                width: N.width,
                height: N.height,
                rx: `6`,
                fill: `var(--bg-elevated-primary)`,
                fillOpacity: `0.5`,
                stroke: `var(--border-heavy)`,
                strokeDasharray: `4 4`,
                strokeOpacity: `1`,
                strokeWidth: `1.8`,
              }),
              (0, j.jsx)(`rect`, {
                x: l,
                y: N.top,
                width: N.width,
                height: N.height,
                rx: `6`,
                fill: `var(--bg-elevated-primary)`,
                stroke: `var(--border-heavy)`,
                strokeWidth: `1.4`,
              }),
              (0, j.jsx)(`line`, {
                x1: l + 10,
                x2: l + N.width - 10,
                y1: N.top + 11,
                y2: N.top + 11,
                stroke: `var(--border-subtle)`,
                strokeWidth: `1`,
              }),
              (0, j.jsx)(`line`, {
                x1: l + 10,
                x2: l + N.width - 10,
                y1: N.top + 24,
                y2: N.top + 24,
                stroke: `var(--border-subtle)`,
                strokeWidth: `1`,
              }),
              (0, j.jsx)(v, {
                anchor: _,
                toward: y,
                size: 1,
                color: B,
                maxLength: c,
                minLength: c,
                strokeWidth: 2.1,
              }),
              S
                ? Y({
                    children: `d = ${G(n, a.displacement, 1)} m`,
                    x: _.x + c / 2,
                    y: 194,
                  })
                : null,
              (0, j.jsx)(`path`, {
                d: b,
                fill: `none`,
                stroke: B,
                strokeDasharray: `4 4`,
                strokeLinecap: `round`,
                strokeWidth: `1.2`,
                opacity: `0.78`,
              }),
              S
                ? (0, j.jsx)(`line`, {
                    x1: u.x,
                    x2: u.x + 43,
                    y1: u.y,
                    y2: u.y,
                    stroke: B,
                    strokeDasharray: `3 4`,
                    strokeLinecap: `round`,
                    strokeWidth: `1`,
                    opacity: `0.48`,
                  })
                : null,
              (0, j.jsx)(`line`, {
                x1: p.x,
                x2: m.x,
                y1: p.y,
                y2: m.y,
                stroke: B,
                strokeDasharray: `3 4`,
                strokeLinecap: `round`,
                strokeWidth: `1`,
                opacity: `0.54`,
              }),
              g
                ? (0, j.jsx)(v, {
                    anchor: u,
                    toward: m,
                    size: 1,
                    color: H,
                    className: `opacity-70`,
                    maxLength: h,
                    minLength: h,
                    strokeWidth: 2.4,
                  })
                : (0, j.jsx)(`circle`, {
                    cx: u.x,
                    cy: u.y,
                    r: `3.2`,
                    fill: H,
                    opacity: `0.64`,
                  }),
              (0, j.jsx)(v, {
                anchor: u,
                toward: p,
                size: 1,
                anchorPointStyle: `hole`,
                anchorPointRadius: 4.4,
                color: V,
                maxLength: s,
                minLength: s,
                strokeWidth: 2.8 + o * 0.7,
              }),
              S
                ? (0, j.jsxs)(j.Fragment, {
                    children: [
                      Y({ children: `F`, x: T.x, y: T.y, fill: B, width: 24 }),
                      Y({
                        children: `θ = ${G(n, a.angle, 0)}°`,
                        x: w.x,
                        y: w.y,
                        textAnchor: `start`,
                        width: 76,
                      }),
                      Y({ children: D, x: C, y: u.y + 34, width: 100 }),
                    ],
                  })
                : null,
            ],
          }),
        });
      }));
  }))();
}
$();
export {
  X as WorkDoneByForceCaption,
  Z as WorkDoneByForceControls,
  Q as WorkDoneByForceVisualization,
};
//# sourceMappingURL=visualization-843d8a97990e.js.map
