import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./visualization-animations-af8398eaaec2.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { i as p, r as m } from "./format-number-input-b026fe0339b2.js";
import { r as h, t as g } from "./input-selector-group-55b516b8b3e2.js";
import { n as _, t as v } from "./learning-block-image-icon-22e99e57012f.js";
import { n as y, r as b, t as x } from "./model-c4c3d4ac3d2a.js";
var S;
function C() {
  return (C = e(() => {
    S =
      `` +
      new URL(
        `image-icon-planet-earth-v1@3x-43f2c0e8113d.webp?as=url`,
        import.meta.url,
      ).href;
  }))();
}
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(`image-icon-sun-v1@3x-61af5aab5ebc.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    (C(),
      T(),
      (E = {
        earth: { colorMode: `semantic`, source: S },
        sun: { colorMode: `semantic`, source: w },
      }));
  }))();
}
var O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q;
function J() {
  return (J = e(() => {
    (c(),
      n(),
      l(),
      h(),
      _(),
      a(),
      b(),
      p(),
      D(),
      (O = i()),
      (k = { width: 340, height: 220 }),
      (A = `M 10 198 C 72 166 268 166 330 198 L 330 220 L 10 220 Z`),
      (j = `M 10 198 C 72 166 268 166 330 198`),
      (M = `M 24 118 C 92 84 248 84 316 118 L 308 146 C 244 118 96 118 32 146 Z`),
      (N = `M 24 118 C 92 84 248 84 316 118`),
      (P = `M 32 146 C 96 118 244 118 308 146`),
      (F = [
        { x: 62, y: 125 },
        { x: 91, y: 119 },
        { x: 120, y: 112 },
        { x: 150, y: 108 },
        { x: 181, y: 109 },
        { x: 211, y: 113 },
        { x: 241, y: 120 },
        { x: 270, y: 127 },
      ]),
      (I = [
        { d: `M 230 116 C 238 132 241 151 235 178`, delay: `0s` },
        { d: `M 256 119 C 266 136 268 154 262 181`, delay: `0.35s` },
        { d: `M 282 124 C 292 141 294 159 288 184`, delay: `0.7s` },
      ]),
      (L = `#ff8549`),
      (R = `#923b0f`),
      (z = `var(--bg-primary)`),
      (B = ({
        d: e,
        opacity: t,
        color: n,
        markerId: r,
        delay: i = `0s`,
        animateDirection: a = `up`,
      }) => {
        let s = t * 0.72;
        return (0, O.jsx)(`path`, {
          d: e,
          fill: `none`,
          stroke: n,
          opacity: t,
          strokeWidth: 3,
          strokeLinecap: `butt`,
          strokeLinejoin: `round`,
          markerEnd: `url(#${r})`,
          children: (0, O.jsx)(o, {
            attributeName: `opacity`,
            values: `${s};${t};${s}`,
            dur: a === `up` ? `2.8s` : `3.2s`,
            begin: i,
            repeatCount: `indefinite`,
          }),
        });
      }),
      (V = (e) => ({
        r: Number.parseInt(e.slice(1, 3), 16),
        g: Number.parseInt(e.slice(3, 5), 16),
        b: Number.parseInt(e.slice(5, 7), 16),
      })),
      (H = (e) => Math.round(e).toString(16).padStart(2, `0`)),
      (U = (e, t, n) => {
        let r = V(e),
          i = V(t),
          a = Math.min(Math.max(n, 0), 1);
        return `#${H(r.r + (i.r - r.r) * a)}${H(r.g + (i.g - r.g) * a)}${H(r.b + (i.b - r.b) * a)}`;
      }),
      (W = ({ children: e, x: t, y: n, anchor: r = `start` }) =>
        (0, O.jsx)(`text`, {
          x: t,
          y: n,
          textAnchor: r,
          fill: `var(--text-primary)`,
          stroke: z,
          strokeWidth: 4,
          paintOrder: `stroke`,
          strokeLinejoin: `round`,
          fontSize: 11,
          fontWeight: 600,
          children: e,
        })),
      (G = ({ values: e }) => {
        let { safeValues: n, retainedInfraredRatio: r } = y(e);
        return (0, O.jsx)(f, {
          children: (0, O.jsx)(u, {
            children: (0, O.jsx)(t, {
              id: `learningBlock.greenhouseInfraredTrapping.caption`,
              defaultMessage: `At level {level}, {returnedPercent}% of the modeled outgoing infrared returns toward Earth`,
              values: {
                level: n.greenhouseGasLevel,
                returnedPercent: Math.round(r * 100),
              },
            }),
          }),
        });
      }),
      (K = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = m(i),
          { safeValues: o } = y(e),
          c = i.formatMessage({
            id: `learningBlock.greenhouseInfraredTrapping.control.greenhouseGasLevel`,
            defaultMessage: `Greenhouse gas level`,
          });
        return (0, O.jsx)(d, {
          screenReaderContent: (0, O.jsx)(t, {
            id: `learningBlock.greenhouseInfraredTrapping.greenhouseGasSliderChangesReturnedInfrared`,
            defaultMessage: `Relative greenhouse gas level changes how much outgoing infrared radiation is re-emitted back toward the surface, while incoming sunlight continues to pass through the atmosphere.`,
          }),
          children: (0, O.jsx)(g, {
            inputs: [
              {
                variable: c,
                min: x.min,
                max: x.max,
                step: x.step,
                value: o.greenhouseGasLevel,
                onChange: (t) => {
                  n(
                    { ...e, greenhouseGasLevel: t },
                    s.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
                ...a,
              },
            ],
          }),
        });
      }),
      (q = ({ values: e, content: t, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = n === `thumbnail`,
          {
            safeValues: o,
            gasRatio: s,
            retainedInfraredRatio: c,
            escapingInfraredRatio: l,
          } = y(e),
          u = 0.1 + s * 0.14,
          d = s * 0.86,
          f = c * 0.92,
          p = 0.24 + l * 0.72,
          m = U(L, R, l),
          h = U(L, R, s),
          g = !a,
          _ = i.formatMessage(
            {
              id: `learningBlock.greenhouseInfraredTrapping.visualizationAriaLabel`,
              defaultMessage: `At relative greenhouse gas level {level} out of 100, sunlight enters through the atmosphere, infrared radiation rises from the surface, and higher levels return more infrared downward while less escapes upward.`,
            },
            { level: o.greenhouseGasLevel },
          );
        return (0, O.jsxs)(`svg`, {
          width: `100%`,
          height: `100%`,
          viewBox: `0 0 ${k.width} ${k.height}`,
          role: `img`,
          "aria-label": _,
          className: a
            ? `h-full max-h-none w-full max-w-none`
            : `learning-block-wide-safe-bottom mx-auto block max-h-[240px] max-w-[420px]`,
          children: [
            (0, O.jsxs)(`defs`, {
              children: [
                (0, O.jsx)(`clipPath`, {
                  id: `greenhouse-infrared-trapping-clipped-earth-surface`,
                  children: (0, O.jsx)(`path`, { d: A }),
                }),
                (0, O.jsx)(`marker`, {
                  id: `greenhouse-escaped-arrow`,
                  viewBox: `0 0 10 10`,
                  markerWidth: `9`,
                  markerHeight: `9`,
                  refX: `1`,
                  refY: `5`,
                  orient: `auto`,
                  markerUnits: `userSpaceOnUse`,
                  children: (0, O.jsx)(`path`, {
                    d: `M 1 1 L 9 5 L 1 9 Z`,
                    fill: m,
                  }),
                }),
                (0, O.jsx)(`marker`, {
                  id: `greenhouse-returned-arrow`,
                  viewBox: `0 0 10 10`,
                  markerWidth: `9`,
                  markerHeight: `9`,
                  refX: `1`,
                  refY: `5`,
                  orient: `auto`,
                  markerUnits: `userSpaceOnUse`,
                  children: (0, O.jsx)(`path`, {
                    d: `M 1 1 L 9 5 L 1 9 Z`,
                    fill: h,
                  }),
                }),
                (0, O.jsx)(`marker`, {
                  id: `sunlight-arrow`,
                  viewBox: `0 0 10 10`,
                  markerWidth: `9`,
                  markerHeight: `9`,
                  refX: `1`,
                  refY: `5`,
                  orient: `auto`,
                  markerUnits: `userSpaceOnUse`,
                  children: (0, O.jsx)(`path`, {
                    d: `M 1 1 L 9 5 L 1 9 Z`,
                    fill: `var(--yellow-500)`,
                  }),
                }),
              ],
            }),
            a
              ? null
              : (0, O.jsx)(v, {
                  asset: E.sun,
                  height: 48,
                  width: 48,
                  x: 4,
                  y: 4,
                }),
            (0, O.jsx)(`path`, {
              d: M,
              fill: `var(--blue-100)`,
              fillOpacity: u,
            }),
            (0, O.jsx)(`path`, {
              d: N,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeOpacity: 0.3,
            }),
            (0, O.jsx)(`path`, {
              d: P,
              fill: `none`,
              stroke: `var(--border-heavy)`,
              strokeOpacity: 0.24,
            }),
            F.map((e, t) =>
              (0, O.jsxs)(
                `g`,
                {
                  opacity: d,
                  children: [
                    (0, O.jsx)(`circle`, {
                      cx: e.x - 4,
                      cy: e.y,
                      r: 3.2 + s * 0.7,
                      fill: `var(--blue-100)`,
                    }),
                    (0, O.jsx)(`circle`, {
                      cx: e.x + 4,
                      cy: e.y - (t % 2 == 0 ? 2 : -2),
                      r: 3.2 + s * 0.7,
                      fill: `var(--blue-100)`,
                    }),
                  ],
                },
                `${e.x}-${e.y}`,
              ),
            ),
            (0, O.jsx)(`path`, {
              d: A,
              fill: `var(--green-75)`,
              fillOpacity: 0.92,
            }),
            a
              ? null
              : (0, O.jsx)(`g`, {
                  clipPath: `url(#greenhouse-infrared-trapping-clipped-earth-surface)`,
                  children: (0, O.jsx)(v, {
                    asset: E.earth,
                    height: 460,
                    width: 460,
                    x: -60,
                    y: -35,
                  }),
                }),
            (0, O.jsx)(`path`, {
              d: j,
              fill: `none`,
              stroke: `var(--green-800)`,
              strokeWidth: 2,
            }),
            (0, O.jsx)(`path`, {
              d: `M 36 52 L 76 177`,
              fill: `none`,
              stroke: `var(--yellow-500)`,
              strokeOpacity: 0.78,
              strokeWidth: 2.6,
              markerEnd: `url(#sunlight-arrow)`,
            }),
            (0, O.jsx)(`path`, {
              d: `M 62 48 L 102 177`,
              fill: `none`,
              stroke: `var(--yellow-500)`,
              strokeOpacity: 0.88,
              strokeWidth: 2.6,
              markerEnd: `url(#sunlight-arrow)`,
            }),
            (0, O.jsx)(`path`, {
              d: `M 88 44 L 128 177`,
              fill: `none`,
              stroke: `var(--yellow-500)`,
              strokeOpacity: 0.72,
              strokeWidth: 2.6,
              markerEnd: `url(#sunlight-arrow)`,
            }),
            (0, O.jsx)(B, {
              d: `M 150 178 C 150 152 150 118 150 44`,
              opacity: p * 0.92,
              color: m,
              markerId: `greenhouse-escaped-arrow`,
              delay: `0s`,
            }),
            (0, O.jsx)(B, {
              d: `M 178 178 C 178 150 178 116 178 36`,
              opacity: p * 0.84,
              color: m,
              markerId: `greenhouse-escaped-arrow`,
              delay: `0.25s`,
            }),
            (0, O.jsx)(B, {
              d: `M 206 178 C 206 156 206 116 206 38`,
              opacity: p,
              color: m,
              markerId: `greenhouse-escaped-arrow`,
              delay: `0.5s`,
            }),
            I.map((e, t) =>
              (0, O.jsx)(
                B,
                {
                  d: e.d,
                  opacity: f * (0.76 + t * 0.12),
                  color: h,
                  markerId: `greenhouse-returned-arrow`,
                  delay: e.delay,
                  animateDirection: `down`,
                },
                e.d,
              ),
            ),
            g
              ? (0, O.jsxs)(O.Fragment, {
                  children: [
                    (0, O.jsx)(W, {
                      x: 76,
                      y: 34,
                      children: i.formatMessage({
                        id: `learningBlock.greenhouseInfraredTrapping.sunlightLabel`,
                        defaultMessage: `sunlight`,
                      }),
                    }),
                    (0, O.jsx)(W, {
                      x: 178,
                      y: 24,
                      anchor: `middle`,
                      children: i.formatMessage({
                        id: `learningBlock.greenhouseInfraredTrapping.infraredLabel`,
                        defaultMessage: `infrared`,
                      }),
                    }),
                    (0, O.jsx)(W, {
                      x: 266,
                      y: 96,
                      anchor: `middle`,
                      children: i.formatMessage({
                        id: `learningBlock.greenhouseInfraredTrapping.returnedInfraredLabel`,
                        defaultMessage: `returned infrared`,
                      }),
                    }),
                    (0, O.jsx)(W, {
                      x: 130,
                      y: 112,
                      anchor: `middle`,
                      children: i.formatMessage({
                        id: `learningBlock.greenhouseInfraredTrapping.atmosphereLabel`,
                        defaultMessage: `atmosphere`,
                      }),
                    }),
                    (0, O.jsx)(W, {
                      x: 170,
                      y: 208,
                      anchor: `middle`,
                      children: i.formatMessage({
                        id: `learningBlock.greenhouseInfraredTrapping.earthLabel`,
                        defaultMessage: `Earth`,
                      }),
                    }),
                  ],
                })
              : null,
          ],
        });
      }));
  }))();
}
J();
export {
  G as GreenhouseInfraredTrappingCaption,
  K as GreenhouseInfraredTrappingControls,
  q as GreenhouseInfraredTrappingVisualization,
};
//# sourceMappingURL=visualization-d6caf689aca4.js.map
