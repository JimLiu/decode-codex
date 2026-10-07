import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import {
  a,
  i as o,
  n as s,
  t as c,
} from "./visualization-animations-af8398eaaec2.js";
import { n as l, s as u } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as d,
  n as f,
  r as p,
  t as m,
} from "./control-panel-8a714d48e044.js";
import { i as h, r as g, t as _ } from "./format-number-input-b026fe0339b2.js";
import { r as v, t as y } from "./input-selector-group-55b516b8b3e2.js";
import {
  a as b,
  n as x,
  o as S,
} from "./adaptive-slider-field-38d0711e14bf.js";
import { n as ee, t as C } from "./escape-latex-text-77b4ee5f398b.js";
import { n as w, t as T } from "./type-b34069051dae.js";
var E, D, O, k, A, j, M, N, P, F, I, te, ne, re, ie, L, ae, R, z, B, V;
function H() {
  return (H = e(() => {
    (u(),
      (E = r()),
      t(),
      x(),
      v(),
      d(),
      ee(),
      h(),
      s(),
      T(),
      (D = i()),
      (O = {
        molarAbsorptivity: { min: 0.2, max: 2.5, step: 0.05 },
        concentration: { min: 0.1, max: 2, step: 0.05 },
        pathLength: { min: 0.2, max: 3, step: 0.05 },
      }),
      (k = w.parameters.molarAbsorptivity),
      (A = w.parameters.concentration),
      (j = w.parameters.pathLength),
      (M = {
        baseMin: O.molarAbsorptivity.min,
        baseMax: O.molarAbsorptivity.max,
        step: O.molarAbsorptivity.step,
      }),
      (N = {
        baseMin: O.concentration.min,
        baseMax: O.concentration.max,
        step: O.concentration.step,
      }),
      (P = {
        baseMin: O.pathLength.min,
        baseMax: O.pathLength.max,
        step: O.pathLength.step,
      }),
      (F = (e, t, n) => Math.min(Math.max(e, t), n)),
      (I = (e, t, n = 2) =>
        _(e, t, { maximumFractionDigits: n, useGrouping: !1 })),
      (te = (e) => e.molarAbsorptivity * e.concentration * e.pathLength),
      (ne = (e) => 10 ** -e),
      (re = 0.001),
      (ie = 2.8),
      (L = Math.PI * 2),
      (ae = (e, t) =>
        t >= re
          ? I(e, t, 3)
          : _(e, t, {
              notation: `scientific`,
              maximumFractionDigits: 2,
              useGrouping: !1,
            })),
      (R = (e, t, n, r, i) => {
        let a = t.left + i() * Math.max(1, t.right - t.left),
          o = t.top + i() * Math.max(1, t.bottom - t.top),
          s = i() * L;
        return {
          id: e,
          x: a,
          y: o,
          vx: Math.cos(s) * r,
          vy: Math.sin(s) * r,
          r: n,
        };
      }),
      (z = ({ values: e, valuesVersion: t, setValues: r }) => {
        "use forget";
        let i = n(),
          { inputSelectorProps: a } = b({
            allowed: k,
            control: M,
            onChange: (t) =>
              r(
                { ...e, molarAbsorptivity: t },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.molarAbsorptivity,
            valuesVersion: t,
          }),
          { inputSelectorProps: o } = b({
            allowed: A,
            control: N,
            onChange: (t) =>
              r(
                { ...e, concentration: t },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.concentration,
            valuesVersion: t,
          }),
          { inputSelectorProps: s } = b({
            allowed: j,
            control: P,
            onChange: (t) =>
              r(
                { ...e, pathLength: t },
                l.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
              ),
            value: e.pathLength,
            valuesVersion: t,
          });
        return (0, D.jsx)(p, {
          children: (0, D.jsx)(y, {
            inputs: [
              { variable: `ε`, unit: `L/(mol cm)`, ...a, ...g(i) },
              { variable: `c`, unit: `mol/L`, ...o, ...g(i) },
              { variable: `l`, unit: `cm`, ...s, ...g(i) },
            ],
          }),
        });
      }),
      (B = ({ values: e }) => {
        "use forget";
        let t = n(),
          { safeValue: r } = S({
            allowed: k,
            control: M,
            value: e.molarAbsorptivity,
          }),
          { safeValue: i } = S({
            allowed: A,
            control: N,
            value: e.concentration,
          }),
          { safeValue: a } = S({ allowed: j, control: P, value: e.pathLength }),
          o = { molarAbsorptivity: r, concentration: i, pathLength: a },
          s = C(
            t.formatMessage({
              id: `learningBlock.beerLambertLaw.absorbanceUnits`,
              defaultMessage: `absorbance units`,
            }),
          );
        return (0, D.jsx)(m, {
          children: (0, D.jsx)(f, {
            content: `A=\\epsilon c l=${C(I(t, r))}(${C(I(t, i))})(${C(I(t, a))})=${C(I(t, te(o)))}\\,${s}`,
            format: `katex`,
          }),
        });
      }),
      (V = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = (0, E.useId)().replace(/:/g, ``),
          { bounds: i, safeValue: s } = S({
            allowed: k,
            control: M,
            value: e.molarAbsorptivity,
          }),
          { bounds: l, safeValue: u } = S({
            allowed: A,
            control: N,
            value: e.concentration,
          }),
          { bounds: d, safeValue: f } = S({
            allowed: j,
            control: P,
            value: e.pathLength,
          }),
          p = te({ molarAbsorptivity: s, concentration: u, pathLength: f }),
          m = ne(p),
          h = o(),
          g = a(`beer-lambert-law`),
          _ = F(m, 0, 1),
          v = (u - l.min) / (l.max - l.min),
          y = (s - i.min) / (i.max - i.min),
          b = F(v * 0.45 + y * 0.55, 0, 1),
          x = (f - d.min) / (d.max - d.min),
          ee =
            (O.molarAbsorptivity.min +
              y * (O.molarAbsorptivity.max - O.molarAbsorptivity.min)) *
            (O.concentration.min +
              v * (O.concentration.max - O.concentration.min)) *
            (O.pathLength.min + x * (O.pathLength.max - O.pathLength.min)),
          C = F(ee / 3.5, 0, 1),
          [, w] = (0, E.useState)(0),
          T = (0, E.useRef)([]),
          L = (0, E.useRef)({ left: 0, right: 0, top: 0, bottom: 0 }),
          z = (0, E.useRef)(0),
          B = `${r}-incoming-beam`,
          V = `${r}-transmitted-beam`,
          H = `${r}-flashlight-glow`,
          oe = `${r}-cylinder-body`,
          se = `${r}-fluid`,
          ce = `${r}-cylinder-clip`,
          U = { x: 28 - x * 30, y: 99, width: 44, height: 12 },
          le = U.y + U.height / 2,
          ue = U.height / 2,
          W = U.x + U.width - 3 / 2,
          G = {
            left: 104,
            top: 50,
            width: 112,
            bodyHeight: 118,
            rx: 56,
            ry: 14,
          },
          K = G.left + G.width,
          de = G.left + G.width / 2,
          fe = G.top + G.bodyHeight,
          pe = `M ${G.left},${G.top} a ${G.rx},${G.ry} 0,0,0 ${G.width} 0 a ${G.rx},${G.ry} 0,0,0 -${G.width} 0 l 0,${G.bodyHeight} a ${G.rx},${G.ry} 0,0,0 ${G.width} 0 l 0,-${G.bodyHeight}`,
          q = G.top - G.ry,
          me = fe + G.ry,
          J = 0.65 + y * 1.65,
          Y = Math.round(10 + v * 100),
          X = 8 + v * 8 + y * 6,
          he = 0.32 + b * 0.34,
          ge = G.left + 2,
          _e = K - 2,
          ve = q + 3,
          ye = me - 2;
        ((0, E.useEffect)(() => {
          let e = ge + J + 1,
            t = Math.max(e, _e - J - 1),
            n = ve + J + 1,
            r = { left: e, right: t, top: n, bottom: Math.max(n, ye - J - 1) };
          L.current = r;
          let i = T.current;
          for (let e of i) {
            e.r = J;
            let t = Math.hypot(e.vx, e.vy) || 1,
              n = X / t;
            ((e.vx *= n),
              (e.vy *= n),
              (e.x = F(e.x, r.left, r.right)),
              (e.y = F(e.y, r.top, r.bottom)));
          }
          for (i.length > Y && (i.length = Y); i.length < Y; ) {
            let e = R(z.current, r, J, X, g);
            for (
              let t = 0;
              t < 18 &&
              i.some((t) => {
                let n = t.x - e.x,
                  r = t.y - e.y,
                  i = t.r + e.r + 0.8;
                return n * n + r * r < i * i;
              });
              t += 1
            )
              e = R(z.current, r, J, X, g);
            (i.push(e), (z.current += 1));
          }
          h || w((e) => (e + 1) % 1e6);
        }, [h, ye, Y, ge, J, _e, X, ve, g]),
          (0, E.useEffect)(() => {
            if (!h) return;
            let e = 0,
              t = 0,
              n = (r) => {
                t === 0 && (t = r);
                let i = Math.min((r - t) / 1e3, 0.05);
                t = r;
                let a = T.current,
                  o = L.current;
                for (let e of a)
                  ((e.x += e.vx * i),
                    (e.y += e.vy * i),
                    e.x <= o.left
                      ? ((e.x = o.left), (e.vx = Math.abs(e.vx)))
                      : e.x >= o.right &&
                        ((e.x = o.right), (e.vx = -Math.abs(e.vx))),
                    e.y <= o.top
                      ? ((e.y = o.top), (e.vy = Math.abs(e.vy)))
                      : e.y >= o.bottom &&
                        ((e.y = o.bottom), (e.vy = -Math.abs(e.vy))));
                for (let e = 0; e < a.length; e += 1) {
                  let t = a[e];
                  if (t)
                    for (let n = e + 1; n < a.length; n += 1) {
                      let e = a[n];
                      if (!e) continue;
                      let r = e.x - t.x,
                        i = e.y - t.y,
                        o = t.r + e.r,
                        s = r * r + i * i;
                      if (s <= 0 || s >= o * o) continue;
                      let c = Math.sqrt(s),
                        l = r / c,
                        u = i / c,
                        d = o - c;
                      ((t.x -= l * d * 0.5),
                        (t.y -= u * d * 0.5),
                        (e.x += l * d * 0.5),
                        (e.y += u * d * 0.5));
                      let f = e.vx - t.vx,
                        p = e.vy - t.vy,
                        m = f * l + p * u;
                      m < 0 &&
                        ((t.vx += m * l),
                        (t.vy += m * u),
                        (e.vx -= m * l),
                        (e.vy -= m * u));
                    }
                }
                (w((e) => (e + 1) % 1e6), (e = requestAnimationFrame(n)));
              };
            return (
              (e = requestAnimationFrame(n)),
              () => {
                cancelAnimationFrame(e);
              }
            );
          }, [C, h]));
        let Z = le,
          Q = 10 + x * 6,
          $ = 4 + m * 10,
          be = m < re,
          xe = be ? 0 : F(0.18 + m * 0.82, 0.18, 1),
          Se = F(0.6000000000000001, 0.06, 1),
          Ce = F(0.76, 0.06, 1),
          we = be ? 0 : F(xe - 0.12, 0.06, 1),
          Te = be ? 0 : F(xe + 0.12, 0.06, 1),
          Ee = ie + (1 - x) * 0.6,
          De = ie + C * 0.7,
          Oe = t.formatMessage(
            {
              id: `learningBlock.beerLambertLaw.beerLambertDiagramWithAFlashlightShining`,
              defaultMessage: `Beer-Lambert diagram with a flashlight shining through a fluid cylinder. Absorbance is {absorbance} and transmittance is {transmittance} ({percent}).`,
            },
            {
              absorbance: I(t, p, 3),
              transmittance: ae(t, m),
              percent: t.formatNumber(_, {
                style: `percent`,
                maximumFractionDigits: 1,
                useGrouping: !1,
              }),
            },
          );
        return (0, D.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 320 220`,
          role: `img`,
          "aria-label": Oe,
          className: `mx-auto block h-full max-h-[250px] w-full max-w-[340px] p-4`,
          children: [
            (0, D.jsxs)(`defs`, {
              children: [
                (0, D.jsxs)(`radialGradient`, {
                  id: H,
                  cx: `50%`,
                  cy: `50%`,
                  r: `50%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--yellow-100)`,
                      stopOpacity: 0.78,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--yellow-400)`,
                      stopOpacity: 0,
                    }),
                  ],
                }),
                (0, D.jsxs)(`linearGradient`, {
                  id: B,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `0%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--yellow-300)`,
                      stopOpacity: 0.8,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--yellow-300)`,
                      stopOpacity: 0.08,
                    }),
                  ],
                }),
                (0, D.jsxs)(`linearGradient`, {
                  id: V,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `0%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--yellow-400)`,
                      stopOpacity: 0.72,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--yellow-100)`,
                      stopOpacity: 0.12,
                    }),
                  ],
                }),
                (0, D.jsxs)(`linearGradient`, {
                  id: oe,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `0%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--bg-tooltip)`,
                      stopOpacity: 0.1,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `50%`,
                      stopColor: `var(--bg-tooltip)`,
                      stopOpacity: 0.04,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--bg-tooltip)`,
                      stopOpacity: 0.08,
                    }),
                  ],
                }),
                (0, D.jsxs)(`linearGradient`, {
                  id: se,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `0%`,
                  y2: `100%`,
                  children: [
                    (0, D.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `var(--learning-block-accent)`,
                      stopOpacity: 0.24 + b * 0.34,
                    }),
                    (0, D.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `var(--learning-block-accent)`,
                      stopOpacity: 0.55 + b * 0.32,
                    }),
                  ],
                }),
                (0, D.jsx)(`clipPath`, {
                  id: ce,
                  children: (0, D.jsx)(`path`, { d: pe }),
                }),
              ],
            }),
            (0, D.jsx)(`polygon`, {
              points: `${W},${Z - Q} ${G.left},${Z - Q + 2} ${G.left},${Z + Q - 2} ${W},${Z + Q}`,
              fill: `url(#${B})`,
              opacity: 0.68,
              children: (0, D.jsx)(c, {
                attributeName: `opacity`,
                values: `${Se.toFixed(2)};${Ce.toFixed(2)};${Se.toFixed(2)}`,
                dur: `${Ee.toFixed(2)}s`,
                repeatCount: `indefinite`,
              }),
            }),
            (0, D.jsx)(`polygon`, {
              points: `${K},${Z - $} 302,${Z - $ - 6} 302,${Z + $ + 6} ${K},${Z + $}`,
              fill: `url(#${V})`,
              opacity: xe,
              children: (0, D.jsx)(c, {
                attributeName: `opacity`,
                values: `${we.toFixed(2)};${Te.toFixed(2)};${we.toFixed(2)}`,
                dur: `${De.toFixed(2)}s`,
                repeatCount: `indefinite`,
              }),
            }),
            (0, D.jsxs)(`g`, {
              "aria-hidden": !0,
              children: [
                (0, D.jsx)(`ellipse`, {
                  cx: W,
                  cy: Z,
                  rx: 16,
                  ry: 14,
                  fill: `url(#${H})`,
                  opacity: 0.7,
                }),
                (0, D.jsx)(`rect`, {
                  x: U.x,
                  y: U.y,
                  width: U.width,
                  height: U.height,
                  rx: 5,
                  fill: `color-mix(in srgb, var(--bg-tooltip) 78%, var(--text-inverted-static))`,
                  stroke: `var(--bg-tooltip)`,
                  strokeWidth: 1.2,
                }),
                (0, D.jsx)(`ellipse`, {
                  cx: W,
                  cy: Z,
                  rx: 3,
                  ry: ue,
                  fill: `var(--bg-secondary)`,
                  stroke: `var(--text-tertiary)`,
                  strokeWidth: 1,
                }),
              ],
            }),
            (0, D.jsxs)(`g`, {
              "aria-hidden": !0,
              children: [
                (0, D.jsx)(`path`, {
                  d: pe,
                  fill: `url(#${oe})`,
                  fillOpacity: 0.56,
                  stroke: `var(--bg-tooltip)`,
                  strokeOpacity: 0.18,
                  strokeWidth: 1.15,
                }),
                (0, D.jsxs)(`g`, {
                  clipPath: `url(#${ce})`,
                  children: [
                    (0, D.jsx)(`rect`, {
                      x: G.left,
                      y: q,
                      width: G.width,
                      height: me - q,
                      fill: `url(#${se})`,
                      opacity: 0.78,
                    }),
                    (0, D.jsx)(`rect`, {
                      x: G.left,
                      y: q,
                      width: G.width,
                      height: me - q,
                      fill: `var(--bg-tooltip)`,
                      fillOpacity: 0.18,
                      opacity: 0.12 + b * 0.25,
                    }),
                    T.current.map((e) =>
                      (0, D.jsx)(
                        `circle`,
                        {
                          cx: e.x,
                          cy: e.y,
                          r: e.r,
                          fill: `var(--learning-block-accent)`,
                          opacity: he,
                          stroke: `var(--bg-tooltip)`,
                          strokeOpacity: 0.22,
                          strokeWidth: 0.55,
                        },
                        `particle-${e.id}`,
                      ),
                    ),
                  ],
                }),
                (0, D.jsx)(`ellipse`, {
                  cx: de,
                  cy: G.top,
                  rx: G.rx,
                  ry: G.ry,
                  fill: `var(--bg-tertiary)`,
                  fillOpacity: 0.28,
                  stroke: `var(--bg-tooltip)`,
                  strokeOpacity: 0.24,
                  strokeWidth: 1,
                }),
              ],
            }),
          ],
        });
      }));
  }))();
}
H();
export {
  B as BeerLambertLawCaption,
  z as BeerLambertLawControls,
  V as BeerLambertLawVisualization,
};
//# sourceMappingURL=visualization-9c447bba98e4.js.map
