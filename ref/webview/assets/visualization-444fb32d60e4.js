import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { i as o, n as s } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { a as u, r as d } from "./control-panel-8a714d48e044.js";
import { i as f, r as p, t as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as _,
  n as v,
  o as y,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as b, t as x } from "./type-85baef7164cd.js";
var S,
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
  q,
  J,
  Y;
function X() {
  return (X = e(() => {
    (l(),
      (S = i()),
      n(),
      v(),
      h(),
      u(),
      s(),
      x(),
      f(),
      (C = a()),
      (w = { min: 0.5, max: 20, step: 0.5, defaultValue: 4 }),
      (T = { min: 1, max: 12, step: 0.5, defaultValue: 6 }),
      (E = b.parameters.m1),
      (D = b.parameters.m2),
      (O = b.parameters.v),
      (k = { baseMin: w.min, baseMax: w.max, step: w.step }),
      (A = { baseMin: T.min, baseMax: T.max, step: T.step }),
      (j = `m_1`),
      (M = `m_2`),
      (N = `v`),
      (P = { width: 280, height: 140 }),
      (F = { minX: 24, maxX: 256, y: P.height / 2 }),
      (I = { mainHeightAbove: 44, mainHeightBelow: 44 }),
      (L = { minRadius: 14, maxRadius: 28, startPadding: 20 }),
      (R = { maxDt: 0.04, overlapEpsilon: 0.01, displaySpeedScale: 0.08 }),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = (e, t, n) => (n === t ? 0 : z((e - t) / (n - t), 0, 1))),
      (V = (e, t) =>
        m(e, t, {
          maximumFractionDigits: 1,
          minimumFractionDigits: 1,
          useGrouping: !1,
        })),
      (H = (e, t, n) => {
        let r = B(e, t, n);
        return L.minRadius + r * (L.maxRadius - L.minRadius);
      }),
      (U = (e, t, n, r) => {
        let i = Math.min(n.min, r.min),
          a = Math.max(n.max, r.max);
        return { r1: H(e, i, a), r2: H(t, i, a) };
      }),
      (W = (e, t) => z(e, F.minX + t, F.maxX - t)),
      (G = (e) => e / R.displaySpeedScale),
      (K = (e, t, n) => {
        let r = F.minX + e + L.startPadding,
          i = F.maxX - t - L.startPadding,
          a = e + t,
          o = r,
          s = i;
        if (s - o < a) {
          let n = (F.minX + F.maxX) / 2;
          ((o = W(n - a / 2, e)), (s = W(n + a / 2, t)));
        }
        return { x1: o, x2: s, v1: n, v2: -n, lastT: 0 };
      }),
      (q = (e, t, n) => {
        let r = t + n;
        if (e.x2 - e.x1 >= r) return;
        let i = F.minX + t + r / 2,
          a = F.maxX - n - r / 2,
          o = (e.x1 + e.x2) / 2,
          s = i <= a ? z(o, i, a) : o;
        ((e.x1 = W(s - r / 2, t)), (e.x2 = W(s + r / 2, n)));
      }),
      (J = ({ values: e, valuesVersion: n, setValues: i }) => {
        "use forget";
        let a = r(),
          o = p(a),
          { inputSelectorProps: s } = _({
            allowed: E,
            control: k,
            onChange: (t) =>
              i({ ...e, m1: t }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.m1,
            valuesVersion: n,
          }),
          { inputSelectorProps: l } = _({
            allowed: D,
            control: k,
            onChange: (t) =>
              i({ ...e, m2: t }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.m2,
            valuesVersion: n,
          }),
          { inputSelectorProps: u } = _({
            allowed: O,
            control: A,
            onChange: (t) =>
              i({ ...e, v: t }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE),
            value: e.v,
            valuesVersion: n,
          });
        return (0, C.jsx)(d, {
          screenReaderContent: (0, C.jsx)(C.Fragment, {
            children: (0, C.jsx)(t, {
              id: `learningBlock.momentum.twoMassSlidersChangeTheDotSizes`,
              defaultMessage: `Two mass sliders change the dot sizes, and a shared velocity slider changes the speed of both dots.`,
            }),
          }),
          children: (0, C.jsx)(g, {
            inputs: [
              { variable: j, unit: `kg`, ...s, ...o },
              { variable: M, unit: `kg`, ...l, ...o },
              { variable: N, unit: `m/s`, ...u, ...o },
            ],
          }),
        });
      }),
      (Y = ({ values: e, presentationMode: t = `standard` }) => {
        "use no forget";
        let n = r(),
          { bounds: i, safeValue: a } = y({
            allowed: E,
            control: k,
            value: e.m1,
          }),
          { bounds: s, safeValue: c } = y({
            allowed: D,
            control: k,
            value: e.m2,
          }),
          { bounds: l, safeValue: u } = y({
            allowed: O,
            control: A,
            value: e.v,
          }),
          { r1: d, r2: f } = U(a, c, i, s),
          p = B(u, l.min, l.max),
          m = u === 0 ? 0 : T.min + p * (T.max - T.min),
          h = G(m),
          g = o(),
          _ = t === `thumbnail`,
          v = 10 + p * 12,
          b = (0, S.useRef)({ m1: a, m2: c, r1: d, r2: f, speed: h }),
          x = (0, S.useRef)(K(d, f, h)),
          w = (0, S.useRef)(null),
          [j, M] = (0, S.useState)(() => x.current);
        ((0, S.useEffect)(() => {
          b.current = { m1: a, m2: c, r1: d, r2: f, speed: h };
          let e = x.current;
          ((e.x1 = W(e.x1, d)), (e.x2 = W(e.x2, f)), q(e, d, f));
          let t = Math.sign(e.v1) || 1,
            n = Math.sign(e.v2) || -1;
          ((e.v1 = t * h), (e.v2 = n * h), (e.lastT = 0), M({ ...e }));
        }, [a, c, d, f, h]),
          (0, S.useEffect)(() => {
            if (!g || _) return;
            let e = (t) => {
              let n = x.current,
                { m1: r, m2: i, r1: a, r2: o } = b.current,
                s = n.lastT === 0 ? 1 / 60 : (t - n.lastT) / 1e3,
                c = z(s, 0, R.maxDt);
              ((n.lastT = t), (n.x1 += n.v1 * c), (n.x2 += n.v2 * c));
              let l = F.minX + a,
                u = F.maxX - a;
              n.x1 <= l
                ? ((n.x1 = l), (n.v1 = Math.abs(n.v1)))
                : n.x1 >= u && ((n.x1 = u), (n.v1 = -Math.abs(n.v1)));
              let d = F.minX + o,
                f = F.maxX - o;
              n.x2 <= d
                ? ((n.x2 = d), (n.v2 = Math.abs(n.v2)))
                : n.x2 >= f && ((n.x2 = f), (n.v2 = -Math.abs(n.v2)));
              let p = a + o,
                m = n.x2 - n.x1,
                h = m <= p,
                g = n.v1 > n.v2;
              if (h && g) {
                let e = Math.max(0, p - m);
                if (e > 0) {
                  let t = e / 2 + R.overlapEpsilon;
                  ((n.x1 -= t),
                    (n.x2 += t),
                    (n.x1 = W(n.x1, a)),
                    (n.x2 = W(n.x2, o)),
                    q(n, a, o));
                }
                let t = r + i;
                if (t > 0) {
                  let e = ((r - i) / t) * n.v1 + ((2 * i) / t) * n.v2,
                    a = ((2 * r) / t) * n.v1 + ((i - r) / t) * n.v2;
                  ((n.v1 = e), (n.v2 = a));
                }
              }
              (M({ ...n }), (w.current = requestAnimationFrame(e)));
            };
            return (
              (w.current = requestAnimationFrame(e)),
              () => {
                w.current !== null &&
                  (cancelAnimationFrame(w.current), (w.current = null));
              }
            );
          }, [g, _]));
        let N = j.v1 * R.displaySpeedScale,
          L = j.v2 * R.displaySpeedScale,
          H = Math.sign(j.v1) || 1,
          J = Math.sign(j.v2) || -1,
          Y = (e, t, n, r) => {
            let i = z(e + r * n, F.minX + 6, F.maxX - 6);
            return `M ${z(e - r * n, F.minX + 6, F.maxX - 6)} ${t} H ${i} L ${i - r * 5} ${t - 4} M ${i} ${t} L ${i - r * 5} ${t + 4}`;
          },
          X = F.y,
          Z = F.y,
          Q = n.formatMessage({ id: `03Cf9l`, defaultMessage: `m` }),
          $ = n.formatNumber(1),
          ee = n.formatNumber(2),
          te = n.formatMessage(
            {
              id: `learningBlock.momentum.momentumVisualizationWithTwoDotsMassOne`,
              defaultMessage: `Momentum visualization with two dots. Mass one is {m1}. Mass two is {m2}. Shared velocity is {v}. Their current velocities are {v1} and {v2}. They bounce off each other and the walls.`,
            },
            { m1: V(n, a), m2: V(n, c), v: V(n, u), v1: V(n, N), v2: V(n, L) },
          ),
          ne = n.formatMessage({
            id: `learningBlock.momentum.thumbnailWithTwoMasses`,
            defaultMessage: `Momentum thumbnail with two masses moving toward a collision on a track.`,
          });
        return (0, C.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${_ ? `p-0` : `p-2`}`,
          children: (0, C.jsx)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: _ ? `0 0 120 120` : `0 0 ${P.width} ${P.height}`,
            role: `img`,
            "aria-label": _ ? ne : te,
            className: _ ? `h-full w-full` : `max-h-[190px] max-w-[420px]`,
            children: _
              ? (0, C.jsxs)(C.Fragment, {
                  children: [
                    (0, C.jsx)(`line`, {
                      x1: 10,
                      y1: 60,
                      x2: 110,
                      y2: 60,
                      stroke: `var(--border-default)`,
                      strokeWidth: 3,
                    }),
                    (0, C.jsx)(`line`, {
                      x1: 10,
                      y1: 30,
                      x2: 10,
                      y2: 90,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 3,
                    }),
                    (0, C.jsx)(`line`, {
                      x1: 110,
                      y1: 30,
                      x2: 110,
                      y2: 90,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 3,
                    }),
                    (0, C.jsx)(`circle`, {
                      cx: 40,
                      cy: 60,
                      r: z(d, 14, 22),
                      fill: `var(--learning-block-color-primary)`,
                      stroke: `var(--border-subtle)`,
                      strokeWidth: 2,
                    }),
                    (0, C.jsx)(`circle`, {
                      cx: 80,
                      cy: 60,
                      r: z(f, 14, 22),
                      fill: `var(--learning-block-color-companion)`,
                      stroke: `var(--border-subtle)`,
                      strokeWidth: 2,
                    }),
                    (0, C.jsx)(`path`, {
                      d: `M 24 28 H 50 L 44 23 M 50 28 L 44 33`,
                      fill: `none`,
                      stroke: `var(--learning-block-color-primary)`,
                      strokeWidth: 3,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                    }),
                    (0, C.jsx)(`path`, {
                      d: `M 96 92 H 70 L 76 87 M 70 92 L 76 97`,
                      fill: `none`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 3,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                    }),
                  ],
                })
              : (0, C.jsxs)(C.Fragment, {
                  children: [
                    (0, C.jsx)(`line`, {
                      x1: F.minX,
                      y1: F.y,
                      x2: F.maxX,
                      y2: F.y,
                      stroke: `var(--border-default)`,
                      strokeWidth: 2,
                      strokeDasharray: `3 3`,
                    }),
                    (0, C.jsx)(`line`, {
                      x1: F.minX,
                      y1: F.y - I.mainHeightAbove,
                      x2: F.minX,
                      y2: F.y + I.mainHeightBelow,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 2,
                    }),
                    (0, C.jsx)(`line`, {
                      x1: F.maxX,
                      y1: F.y - I.mainHeightAbove,
                      x2: F.maxX,
                      y2: F.y + I.mainHeightBelow,
                      stroke: `var(--border-heavy)`,
                      strokeWidth: 2,
                    }),
                    (0, C.jsx)(`path`, {
                      d: Y(j.x1, X - d - 10, v, H),
                      fill: `none`,
                      stroke: `var(--learning-block-color-primary)`,
                      strokeWidth: 2,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                    }),
                    (0, C.jsx)(`path`, {
                      d: Y(j.x2, Z + f + 10, v, J),
                      fill: `none`,
                      stroke: `var(--learning-block-color-companion)`,
                      strokeWidth: 2,
                      strokeLinecap: `round`,
                      strokeLinejoin: `round`,
                    }),
                    (0, C.jsx)(`circle`, {
                      cx: j.x1,
                      cy: X,
                      r: d,
                      fill: `var(--learning-block-color-primary)`,
                      fillOpacity: 0.9,
                      stroke: `var(--border-subtle)`,
                      strokeWidth: 2,
                    }),
                    (0, C.jsxs)(`text`, {
                      x: j.x1,
                      y: X,
                      fill: `var(--text-primary)`,
                      fontSize: 12,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      pointerEvents: `none`,
                      children: [
                        Q,
                        (0, C.jsx)(`tspan`, {
                          baselineShift: `sub`,
                          fontSize: 8,
                          children: $,
                        }),
                      ],
                    }),
                    (0, C.jsx)(`circle`, {
                      cx: j.x2,
                      cy: Z,
                      r: f,
                      fill: `var(--learning-block-color-companion)`,
                      fillOpacity: 0.8,
                      stroke: `var(--border-subtle)`,
                      strokeWidth: 2,
                    }),
                    (0, C.jsxs)(`text`, {
                      x: j.x2,
                      y: Z,
                      fill: `var(--text-primary)`,
                      fontSize: 12,
                      textAnchor: `middle`,
                      dominantBaseline: `middle`,
                      pointerEvents: `none`,
                      children: [
                        Q,
                        (0, C.jsx)(`tspan`, {
                          baselineShift: `sub`,
                          fontSize: 8,
                          children: ee,
                        }),
                      ],
                    }),
                  ],
                }),
          }),
        });
      }));
  }))();
}
X();
export { J as MomentumControls, Y as MomentumVisualization };
//# sourceMappingURL=visualization-444fb32d60e4.js.map
