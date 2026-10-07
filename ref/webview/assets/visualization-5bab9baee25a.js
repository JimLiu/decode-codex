import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, r as ee } from "./visualization-animations-af8398eaaec2.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as te,
  n as ne,
  r as re,
  t as ie,
} from "./control-panel-8a714d48e044.js";
import { r as ae, t as oe } from "./input-selector-group-55b516b8b3e2.js";
import { n as se, t as ce } from "./learning-block-path-6cee608f096f.js";
var u, d, f, p, m, h, g, _, v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((u = [`solid`, `liquid`, `gas`]),
      (d = 8.5),
      (f = { minX: 52, maxX: 348, minY: 40, maxY: 224 }),
      (p = { x: 32, y: 20, width: 336, height: 224, cornerRadius: 18 }),
      (m = Math.PI * 2),
      (h = (e, t, n) => Math.min(Math.max(e, t), n)),
      (g = () => {
        let e = [],
          t = 18.8;
        for (let n = 0; n < 5; n += 1)
          for (let r = 0; r < 6; r += 1)
            e.push({ x: 153 + r * t + (n % 2) * 0.8, y: 139 + n * t });
        let n = e[14];
        return n ? [n, ...e.filter((e, t) => t !== 14)] : e;
      }),
      (_ = g()),
      (v = (e) => ((e % 1) + 1) % 1),
      (y = { leftX: 64, rightX: 336, topY: 203, bottomY: 221, radius: 9 }),
      (b = y.rightX - y.leftX),
      (x = Math.PI * y.radius),
      (S = b * 2 + x * 2),
      (C = (e, t) => ((e % t) + t) % t),
      (w = (e) => {
        let t = C(e, S);
        if (t < b) return { x: y.leftX + t, y: y.topY };
        if (((t -= b), t < x)) {
          let e = -Math.PI / 2 + t / y.radius;
          return {
            x: y.rightX + Math.cos(e) * y.radius,
            y: (y.topY + y.bottomY) / 2 + Math.sin(e) * y.radius,
          };
        }
        if (((t -= x), t < b)) return { x: y.rightX - t, y: y.bottomY };
        t -= b;
        let n = Math.PI / 2 + t / y.radius;
        return {
          x: y.leftX + Math.cos(n) * y.radius,
          y: (y.topY + y.bottomY) / 2 + Math.sin(n) * y.radius,
        };
      }),
      (T = (e) => {
        let t = v(e);
        return Array.from({ length: 30 }, (e, n) => {
          let r = t + n / 30,
            i =
              Math.sin(m * t + n * 1.71) * 1.35 +
              Math.sin(m * t * 2 + n * 0.83) * 0.45,
            a = w(r * S + i),
            o = Math.sin(m * t + n * 2.17),
            s = Math.sin(m * t * 1.5 + n * 0.91);
          return {
            x: a.x + o * 1.2,
            y: h(a.y + o * 2.4 + s * 0.9, f.minY, f.maxY),
          };
        });
      }),
      (E = (e, t, n) => {
        let r = n - t,
          i = C(e, r * 2);
        return t + (i <= r ? i : r * 2 - i);
      }),
      (D = 0.271828182),
      (O = 0.141421356),
      (k = (e, t) => ({
        x: E(
          (t * D + e * ((t % 3) + 1)) * (f.maxX - f.minX) * 2,
          f.minX,
          f.maxX,
        ),
        y: E(
          (t * O + e * (((t + 1) % 3) + 1)) * (f.maxY - f.minY) * 2,
          f.minY,
          f.maxY,
        ),
      })),
      (A = (e) => {
        let t = v(e);
        return Array.from({ length: 30 }, (e, n) => k(t + 0.017, n));
      }),
      (j = (e) =>
        _.map((t, n) => {
          let r = v(e),
            i = m * r * 12 + n * 1.37,
            a = m * r * 12 + n * 1.71;
          return { x: t.x + Math.sin(i) * 2.2, y: t.y + Math.cos(a) * 2.2 };
        })),
      (M = (e) => ({ state: u.includes(e.state) ? e.state : `solid` })),
      (N = (e, t) => {
        let n = Number.isFinite(t) ? t : 0;
        switch (e) {
          case `solid`:
            return j(n);
          case `liquid`:
            return T(n);
          case `gas`:
            return A(n);
        }
      }),
      (P = (e, t, n) => {
        let r = e === `solid` ? 0.055 : e === `liquid` ? 0.1 : 0.025;
        return Array.from({ length: 5 }, (i, a) => {
          let o = t - r + (r * a) / 4;
          return N(e, o)[n] ?? { x: 0, y: 0 };
        });
      }));
  }))();
}
var I, L, R, le, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $, ue;
function de() {
  return (de = e(() => {
    (l(),
      (I = r()),
      t(),
      te(),
      ae(),
      se(),
      a(),
      s(),
      F(),
      (L = i()),
      (R = 400),
      (le = 252),
      (z = 120),
      (B = 0.43),
      (V = [0, 8, 21]),
      (H = `var(--learning-block-color-primary)`),
      (U = `var(--learning-block-color-secondary)`),
      (W = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (G = `var(--bg-secondary)`),
      (K = `var(--border-heavy)`),
      (q = `var(--learning-block-color-secondary)`),
      (J = (e, t) => {
        switch (t) {
          case `solid`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.state.solid`,
              defaultMessage: `Solid`,
            });
          case `liquid`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.state.liquid`,
              defaultMessage: `Liquid`,
            });
          case `gas`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.state.gas`,
              defaultMessage: `Gas`,
            });
        }
      }),
      (Y = (e, t) => {
        switch (t) {
          case `solid`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.caption.solid`,
              defaultMessage: `Fixed neighbors vibrate; the sample keeps its shape`,
            });
          case `liquid`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.caption.liquid`,
              defaultMessage: `Close particles trade neighbors; the sample flows but keeps its volume`,
            });
          case `gas`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.caption.gas`,
              defaultMessage: `Separated particles travel throughout the container; the sample fills it`,
            });
        }
      }),
      (X = (e, t) => {
        switch (t) {
          case `solid`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.aria.solid`,
              defaultMessage: `Thirty identical particles form a compact block near the bottom of a transparent container. They vibrate over short distances around persistent positions without exchanging neighbors.`,
            });
          case `liquid`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.aria.liquid`,
              defaultMessage: `The same thirty particles remain close together in an irregular layer across the bottom of the container. They slide past one another and exchange neighbors while the occupied volume stays definite.`,
            });
          case `gas`:
            return e.formatMessage({
              id: `learningBlock.statesOfMatterParticleModel.aria.gas`,
              defaultMessage: `The same thirty particles are widely separated throughout the container. They travel across mostly empty space and change direction at the container walls.`,
            });
        }
      }),
      (Z = ({ state: e, progress: t, thumbnail: r }) => {
        let i = n(),
          a = N(e, t),
          o = X(i, e);
        if (r) {
          let t = { x: 8, y: 16, width: 104, height: 88 },
            n = t.width / p.width,
            r = t.height / p.height,
            i = a.map(({ x: e, y: i }) => ({
              x: t.x + (e - p.x) * n,
              y: t.y + (i - p.y) * r,
            }));
          return (0, L.jsx)(`div`, {
            className: `text-token-text-primary h-full w-full`,
            "data-matter-state": e,
            "data-particle-count": a.length,
            role: `img`,
            "aria-label": o,
            children: (0, L.jsxs)(`svg`, {
              "aria-hidden": `true`,
              className: `h-full w-full`,
              viewBox: `0 0 ${z} ${z}`,
              children: [
                (0, L.jsx)(`rect`, {
                  x: t.x,
                  y: t.y,
                  width: t.width,
                  height: t.height,
                  rx: 8,
                  fill: G,
                  fillOpacity: 0.58,
                  stroke: K,
                  strokeWidth: 2,
                  "data-particle-container": !0,
                }),
                i.map((e, t) =>
                  (0, L.jsx)(
                    `circle`,
                    {
                      cx: e.x,
                      cy: e.y,
                      r: 3.7,
                      fill: t === 0 ? U : H,
                      stroke: W,
                      strokeWidth: 0.7,
                      "data-particle-id": t,
                      "data-particle-role": t === 0 ? `tracked` : `sample`,
                    },
                    t,
                  ),
                ),
              ],
            }),
          });
        }
        return (0, L.jsx)(`div`, {
          className: `text-token-text-primary mx-auto h-[300px] w-full max-w-[640px] min-w-0 overflow-hidden pb-8 max-sm:h-[224px] max-sm:pb-7`,
          "data-matter-state": e,
          "data-particle-count": a.length,
          role: `img`,
          "aria-label": o,
          children: (0, L.jsxs)(`svg`, {
            "aria-hidden": `true`,
            className: `h-full w-full`,
            viewBox: `0 0 ${R} ${le}`,
            children: [
              (0, L.jsx)(`rect`, {
                x: p.x,
                y: p.y,
                width: p.width,
                height: p.height,
                rx: p.cornerRadius,
                fill: G,
                fillOpacity: 0.58,
                stroke: K,
                strokeWidth: 2,
                "data-particle-container": !0,
              }),
              (0, L.jsx)(`path`, {
                d: `M 48 38 C 126 22, 274 22, 352 38`,
                fill: `none`,
                stroke: `var(--border-default)`,
                strokeLinecap: `round`,
                strokeWidth: 1.5,
                opacity: 0.75,
                "data-container-rim": !0,
              }),
              V.map((n) =>
                (0, L.jsx)(
                  ce,
                  {
                    points: P(e, t, n),
                    color: q,
                    dashArray: `2 4`,
                    opacity: n === 0 ? 0.8 : 0.45,
                    strokeWidth: n === 0 ? 2 : 1.5,
                    "data-motion-trail": n,
                  },
                  `trail-${n}`,
                ),
              ),
              a.map((e, t) =>
                (0, L.jsx)(
                  `circle`,
                  {
                    cx: e.x,
                    cy: e.y,
                    r: d,
                    fill: t === 0 ? U : H,
                    stroke: W,
                    strokeWidth: 1.5,
                    "data-particle-id": t,
                    "data-particle-role": t === 0 ? `tracked` : `sample`,
                  },
                  t,
                ),
              ),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        "use forget";
        let t = n(),
          { state: r } = M(e);
        return (0, L.jsx)(ie, {
          reserveLines: 2,
          children: (0, L.jsx)(ne, { children: Y(t, r) }),
        });
      }),
      ($ = ({ values: e, setValues: t }) => {
        "use forget";
        let r = n(),
          i = M(e),
          a = Math.max(0, u.indexOf(i.state));
        return (0, L.jsx)(re, {
          screenReaderContent: r.formatMessage({
            id: `learningBlock.statesOfMatterParticleModel.control.help`,
            defaultMessage: `Switching models compares stable states. It does not show a phase change or energy being added or removed. Motion paths show kinds and ranges of motion, not a speed ranking.`,
          }),
          children: (0, L.jsx)(oe, {
            inputs: [
              {
                ariaLabel: r.formatMessage({
                  id: `learningBlock.statesOfMatterParticleModel.control.label`,
                  defaultMessage: `State of matter`,
                }),
                min: 0,
                max: u.length - 1,
                step: 1,
                value: a,
                options: u.map((e, t) => ({ value: t, label: J(r, e) })),
                onChange: (e) => {
                  let n = u[Math.round(e)] ?? i.state;
                  (0, I.startTransition)(() => {
                    t(
                      (e) => M({ ...e, state: n }),
                      c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                    );
                  });
                },
              },
            ],
          }),
        });
      }),
      (ue = ({ values: e, presentationMode: t }) => {
        "use forget";
        let r = n(),
          { state: i } = M(e),
          a = t === `thumbnail`,
          { animationTargetRef: s, animationsEnabled: c } = ee({ enabled: !a }),
          l = r.formatMessage(
            {
              id: `learningBlock.statesOfMatterParticleModel.animation.label`,
              defaultMessage: `{state} particle motion`,
            },
            { state: J(r, i) },
          );
        return a
          ? (0, L.jsx)(Z, { state: i, progress: B, thumbnail: !0 })
          : (0, L.jsx)(`div`, {
              ref: s,
              className: `h-full w-full max-w-full min-w-0 overflow-hidden`,
              "data-learning-block-wide-width": `44rem`,
              children: (0, L.jsx)(
                o,
                {
                  ariaLabel: l,
                  durationSeconds: 6,
                  timeStepSeconds: 0.05,
                  children: ({ progress: e }) =>
                    (0, L.jsx)(Z, {
                      state: i,
                      progress: c ? e : B,
                      thumbnail: !1,
                    }),
                },
                i,
              ),
            });
      }));
  }))();
}
de();
export { Q as Caption, $ as Controls, ue as Visualization };
//# sourceMappingURL=visualization-5bab9baee25a.js.map
