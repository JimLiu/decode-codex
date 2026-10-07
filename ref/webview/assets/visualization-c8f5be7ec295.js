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
import { r as d, t as f } from "./input-selector-group-55b516b8b3e2.js";
var p, m, h, g, _, v, y, b, x, S;
function C() {
  return (C = e(() => {
    (o(),
      (p = r()),
      t(),
      d(),
      s(),
      (m = i()),
      (h = {
        turns: { min: 1, max: 30, step: 1 },
        deltaFlux: { min: -2, max: 2, step: 0.05 },
        deltaTime: { min: 0.1, max: 3, step: 0.05 },
      }),
      (g = (e, t, n) => Math.min(Math.max(e, t), n)),
      (_ = (e) => ({
        turns: Math.round(g(e.turns, h.turns.min, h.turns.max)),
        deltaFlux: g(e.deltaFlux, h.deltaFlux.min, h.deltaFlux.max),
        deltaTime: g(e.deltaTime, h.deltaTime.min, h.deltaTime.max),
      })),
      (v = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (y = (e) => -(e.turns * e.deltaFlux) / e.deltaTime),
      (b = ({ values: e }) => {
        let t = _(e),
          n = y(t);
        return (0, m.jsx)(u, {
          children: (0, m.jsx)(c, {
            content: `\\mathcal{E}=-N\\frac{\\Delta\\Phi}{\\Delta t}=-${v(t.turns, 0)}\\frac{${v(t.deltaFlux, 2)}}{${v(t.deltaTime, 2)}}=${v(n, 2)}\\,\\text{V}`,
            format: `katex`,
          }),
        });
      }),
      (x = ({ values: e, setValues: t }) => {
        "use forget";
        let n = _(e);
        return (0, m.jsx)(l, {
          children: (0, m.jsx)(f, {
            inputs: [
              {
                variable: `N`,
                variableFormat: `katex`,
                min: h.turns.min,
                max: h.turns.max,
                step: h.turns.step,
                value: n.turns,
                onChange: (e) =>
                  t(
                    _({ ...n, turns: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `\\Delta\\Phi`,
                variableFormat: `katex`,
                unit: `Wb`,
                min: h.deltaFlux.min,
                max: h.deltaFlux.max,
                step: h.deltaFlux.step,
                value: n.deltaFlux,
                onChange: (e) =>
                  t(
                    _({ ...n, deltaFlux: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
              {
                variable: `\\Delta t`,
                variableFormat: `katex`,
                unit: `s`,
                min: h.deltaTime.min,
                max: h.deltaTime.max,
                step: h.deltaTime.step,
                value: n.deltaTime,
                onChange: (e) =>
                  t(
                    _({ ...n, deltaTime: e }),
                    a.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
              },
            ],
          }),
        });
      }),
      (S = ({ values: e }) => {
        "use forget";
        let t = n(),
          r = (0, p.useId)().replace(/:/g, ``),
          i = _(e),
          a = y(i),
          o = Math.abs(a),
          s = g(o / 80, 0, 1),
          c = g(Math.abs(i.deltaFlux) / h.deltaFlux.max, 0, 1),
          l = i.deltaFlux >= 0 ? 1 : -1,
          u = a >= 0 ? `clockwise` : `counterclockwise`,
          d = `${r}-field-arrow`,
          f = `${r}-motion-arrow`,
          b = `${r}-current-arrow`,
          x = `${r}-coil-glow`,
          S = `${r}-meter-needle`,
          C = {
            x: 40 + (l > 0 ? c * 16 : -c * 10),
            y: 86,
            width: 64,
            height: 50,
          },
          w = C.x + C.width,
          T = C.x + C.width / 2,
          E = C.y + C.height / 2,
          D = {
            centerX: 206,
            centerY: 111,
            loopRx: 7,
            loopRy: 33,
            spacing: 5.4,
          },
          O = Math.round(
            4 + ((i.turns - h.turns.min) / (h.turns.max - h.turns.min)) * 6,
          ),
          k = D.centerX - ((O - 1) * D.spacing) / 2,
          A = k - D.loopRx,
          j = k + (O - 1) * D.spacing + D.loopRx,
          M = C.y - 13,
          N = T - l * 18,
          P = T + l * 18,
          F = 34 + c * 16,
          I = `M ${w} ${C.y + 10} Q ${w + F} ${C.y - 14} ${A} ${D.centerY - 25}`,
          L = `M ${w} ${E} Q ${w + F} ${E} ${A} ${D.centerY}`,
          R = `M ${w} ${C.y + C.height - 10} Q ${w + F} ${C.y + C.height + 14} ${A} ${D.centerY + 25}`,
          z = 0.32 + c * 0.58,
          B = 1.2 + c * 1.8,
          V = `M ${D.centerX - 31} ${D.centerY - 18} A 34 34 0 1 1 ${D.centerX - 31} ${D.centerY + 18}`,
          H = `M ${D.centerX - 31} ${D.centerY + 18} A 34 34 0 1 0 ${D.centerX - 31} ${D.centerY - 18}`,
          U = a >= 0 ? V : H,
          W = 0.22 + s * 0.78,
          G = { cx: 280, cy: 111, r: 20 },
          K = ((-90 + (a >= 0 ? -1 : 1) * 70 * s) * Math.PI) / 180,
          q = G.cx + Math.cos(K) * 12,
          J = G.cy + Math.sin(K) * 12,
          Y = t.formatMessage(
            {
              id: `learningBlock.faradaysLawInduction.faradayInductionMagnetAndCoilDiagramWith`,
              defaultMessage: `Faraday induction magnet and coil diagram with turns {turns}, flux change {flux}, time change {time}, and induced emf {emf}.`,
            },
            {
              turns: i.turns,
              flux: v(i.deltaFlux, 2),
              time: v(i.deltaTime, 2),
              emf: v(a, 2),
            },
          );
        return (0, m.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 320 220`,
          role: `img`,
          "aria-label": Y,
          className: `mx-auto block h-full max-h-[250px] w-full max-w-[340px] p-4`,
          children: [
            (0, m.jsxs)(`defs`, {
              children: [
                (0, m.jsxs)(`linearGradient`, {
                  id: x,
                  x1: `0%`,
                  y1: `0%`,
                  x2: `100%`,
                  y2: `0%`,
                  children: [
                    (0, m.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `#f59e0b`,
                      stopOpacity: 0.2,
                    }),
                    (0, m.jsx)(`stop`, {
                      offset: `50%`,
                      stopColor: `#f59e0b`,
                      stopOpacity: 0.42,
                    }),
                    (0, m.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `#f59e0b`,
                      stopOpacity: 0.2,
                    }),
                  ],
                }),
                (0, m.jsx)(`marker`, {
                  id: d,
                  markerWidth: `8`,
                  markerHeight: `8`,
                  refX: `6.5`,
                  refY: `4`,
                  orient: `auto`,
                  children: (0, m.jsx)(`path`, {
                    d: `M 0 0 L 8 4 L 0 8 z`,
                    fill: `#0ea5e9`,
                  }),
                }),
                (0, m.jsx)(`marker`, {
                  id: f,
                  markerWidth: `8`,
                  markerHeight: `8`,
                  refX: `6.5`,
                  refY: `4`,
                  orient: `auto`,
                  children: (0, m.jsx)(`path`, {
                    d: `M 0 0 L 8 4 L 0 8 z`,
                    fill: `#f59e0b`,
                  }),
                }),
                (0, m.jsx)(`marker`, {
                  id: b,
                  markerWidth: `8`,
                  markerHeight: `8`,
                  refX: `6.5`,
                  refY: `4`,
                  orient: `auto`,
                  children: (0, m.jsx)(`path`, {
                    d: `M 0 0 L 8 4 L 0 8 z`,
                    fill: `#16a34a`,
                  }),
                }),
                (0, m.jsxs)(`radialGradient`, {
                  id: S,
                  cx: `50%`,
                  cy: `50%`,
                  r: `50%`,
                  children: [
                    (0, m.jsx)(`stop`, {
                      offset: `0%`,
                      stopColor: `#ef4444`,
                      stopOpacity: 0.95,
                    }),
                    (0, m.jsx)(`stop`, {
                      offset: `100%`,
                      stopColor: `#ef4444`,
                      stopOpacity: 0.2,
                    }),
                  ],
                }),
              ],
            }),
            (0, m.jsx)(`text`, {
              x: 160,
              y: 24,
              textAnchor: `middle`,
              className: `fill-token-text-primary text-[11px]`,
              children: `ε = -N ΔΦ/Δt = ${v(a, 2)} V`,
            }),
            (0, m.jsx)(`line`, {
              x1: N,
              y1: M,
              x2: P,
              y2: M,
              stroke: `#f59e0b`,
              strokeWidth: 2.4,
              strokeLinecap: `round`,
              markerEnd: `url(#${f})`,
              opacity: 0.45 + c * 0.55,
            }),
            (0, m.jsx)(`text`, {
              x: T,
              y: M - 6,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[9px]`,
              children: i.deltaFlux >= 0 ? `magnet in` : `magnet out`,
            }),
            (0, m.jsx)(`rect`, {
              x: C.x,
              y: C.y,
              width: C.width / 2,
              height: C.height,
              rx: 6,
              fill: `#2563eb`,
              stroke: `#1d4ed8`,
              strokeWidth: 1.2,
            }),
            (0, m.jsx)(`rect`, {
              x: C.x + C.width / 2,
              y: C.y,
              width: C.width / 2,
              height: C.height,
              rx: 6,
              fill: `#ef4444`,
              stroke: `#dc2626`,
              strokeWidth: 1.2,
            }),
            (0, m.jsx)(`text`, {
              x: C.x + C.width / 4,
              y: C.y + C.height / 2 + 4,
              textAnchor: `middle`,
              className: `fill-white text-[10px] font-semibold`,
              children: `S`,
            }),
            (0, m.jsx)(`text`, {
              x: C.x + (C.width * 3) / 4,
              y: C.y + C.height / 2 + 4,
              textAnchor: `middle`,
              className: `fill-white text-[10px] font-semibold`,
              children: `N`,
            }),
            (0, m.jsx)(`path`, {
              d: I,
              fill: `none`,
              stroke: `#0ea5e9`,
              strokeWidth: B,
              strokeLinecap: `round`,
              markerEnd: `url(#${d})`,
              opacity: z,
            }),
            (0, m.jsx)(`path`, {
              d: L,
              fill: `none`,
              stroke: `#0ea5e9`,
              strokeWidth: B,
              strokeLinecap: `round`,
              markerEnd: `url(#${d})`,
              opacity: z,
            }),
            (0, m.jsx)(`path`, {
              d: R,
              fill: `none`,
              stroke: `#0ea5e9`,
              strokeWidth: B,
              strokeLinecap: `round`,
              markerEnd: `url(#${d})`,
              opacity: z,
            }),
            (0, m.jsx)(`text`, {
              x: 152,
              y: 74,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[9px]`,
              children: `B-field through coil`,
            }),
            (0, m.jsx)(`rect`, {
              x: A - 6,
              y: D.centerY - 35,
              width: j - A + 12,
              height: 70,
              rx: 8,
              fill: `url(#${x})`,
              stroke: `#d97706`,
              strokeWidth: 1,
              opacity: 0.35 + c * 0.25,
            }),
            Array.from({ length: O }, (e, t) => {
              let n = k + t * D.spacing;
              return (0, m.jsx)(
                `ellipse`,
                {
                  cx: n,
                  cy: D.centerY,
                  rx: D.loopRx,
                  ry: D.loopRy,
                  fill: `none`,
                  stroke: `#b45309`,
                  strokeWidth: 1.6,
                  opacity: 0.7 + (t / Math.max(O, 1)) * 0.25,
                },
                `loop-${t}`,
              );
            }),
            (0, m.jsx)(`text`, {
              x: D.centerX,
              y: D.centerY + 52,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[10px]`,
              children: `coil (N=${i.turns})`,
            }),
            (0, m.jsx)(`path`, {
              d: U,
              fill: `none`,
              stroke: `#16a34a`,
              strokeWidth: 2.3,
              strokeLinecap: `round`,
              markerEnd: `url(#${b})`,
              opacity: W,
            }),
            (0, m.jsx)(`text`, {
              x: D.centerX - 30,
              y: D.centerY - 44,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[9px]`,
              children: `Iind ${u}`,
            }),
            (0, m.jsx)(`circle`, {
              cx: G.cx,
              cy: G.cy,
              r: G.r,
              fill: `#f8fafc`,
              stroke: `#64748b`,
              strokeWidth: 1.4,
            }),
            (0, m.jsx)(`line`, {
              x1: G.cx,
              y1: G.cy,
              x2: q,
              y2: J,
              stroke: `url(#${S})`,
              strokeWidth: 2.2,
              strokeLinecap: `round`,
            }),
            (0, m.jsx)(`circle`, {
              cx: G.cx,
              cy: G.cy,
              r: 2.3,
              fill: `#475569`,
            }),
            (0, m.jsx)(`text`, {
              x: G.cx,
              y: G.cy + G.r + 12,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[9px]`,
              children: `|ε| meter`,
            }),
            (0, m.jsx)(`text`, {
              x: G.cx,
              y: G.cy + 4,
              textAnchor: `middle`,
              className: `fill-token-text-primary text-[9px]`,
              children: v(o, 1),
            }),
            (0, m.jsx)(`text`, {
              x: 160,
              y: 174,
              textAnchor: `middle`,
              className: `fill-token-text-secondary text-[10px]`,
              children: `ΔΦ=${v(i.deltaFlux, 2)}, Δt=${v(i.deltaTime, 2)}, |ε|=${v(o, 2)} V`,
            }),
          ],
        });
      }));
  }))();
}
C();
export {
  b as FaradaysLawInductionCaption,
  x as FaradaysLawInductionControls,
  S as FaradaysLawInductionVisualization,
};
//# sourceMappingURL=visualization-c8f5be7ec295.js.map
