import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import {
  a as o,
  n as s,
  r as c,
  t as l,
} from "./control-panel-8a714d48e044.js";
import { i as u, r as d, t as f } from "./format-number-input-b026fe0339b2.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { n as g, t as _ } from "./svg-arrow-110061980a04.js";
var v, y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((v = i()),
      n(),
      m(),
      o(),
      g(),
      u(),
      (y = a()),
      (b = { min: -0.6, max: 0.6, step: 0.05, defaultValue: 0.35 }),
      (x = 420),
      (S = 220),
      (C = { x: 154, y: 112, bodyRadius: 14 }),
      (w = { x: 292, y: 112 }),
      (T = { y: C.y + 27, minLabelX: 76, maxLabelX: 276 }),
      (E = 28),
      (D = 11),
      (O = 0.04),
      (k = (e, t, n) => Math.min(Math.max(e, t), n)),
      (A = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (j = (e, t, n = 2) =>
        f(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (M = (e, t) =>
        e.formatNumber(t, { style: `percent`, maximumFractionDigits: 0 })),
      (N = (e) => {
        let t =
          typeof e.sourceVelocityRatio == `number` &&
          Number.isFinite(e.sourceVelocityRatio)
            ? e.sourceVelocityRatio
            : b.defaultValue;
        return { sourceVelocityRatio: k(A(t, b.step), b.min, b.max) };
      }),
      (P = (e) => {
        let t = N(e),
          n = 1 - t.sourceVelocityRatio,
          r = 1 / n,
          i =
            t.sourceVelocityRatio > O
              ? `toward`
              : t.sourceVelocityRatio < -0.04
                ? `away`
                : `still`;
        return { ...t, direction: i, spacingRatio: n, pitchRatio: r };
      }),
      (F = ({ values: e }) => {
        let n = r(),
          i = P(e);
        return (0, y.jsxs)(l, {
          children: [
            (0, y.jsx)(s, {
              children: (0, y.jsx)(t, {
                id: `learningBlock.dopplerEffect.pitchRatio`,
                defaultMessage: `Observed pitch: {pitchRatio}x emitted pitch.`,
                values: { pitchRatio: j(n, i.pitchRatio, 2) },
              }),
            }),
            (0, y.jsx)(s, {
              children:
                i.direction === `toward`
                  ? (0, y.jsx)(t, {
                      id: `learningBlock.dopplerEffect.towardSummary`,
                      defaultMessage: `Moving toward the listener bunches arrivals together, so the pitch rises.`,
                    })
                  : i.direction === `away`
                    ? (0, y.jsx)(t, {
                        id: `learningBlock.dopplerEffect.awaySummary`,
                        defaultMessage: `Moving away spreads arrivals apart, so the pitch drops.`,
                      })
                    : (0, y.jsx)(t, {
                        id: `learningBlock.dopplerEffect.stillSummary`,
                        defaultMessage: `With no source motion, wavefronts arrive evenly and the pitch is unchanged.`,
                      }),
            }),
          ],
        });
      }),
      (I = (e, t) => {
        switch (t) {
          case `toward`:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.higherPitchLabel`,
              defaultMessage: `higher pitch`,
            });
          case `away`:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.lowerPitchLabel`,
              defaultMessage: `lower pitch`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.samePitchLabel`,
              defaultMessage: `same pitch`,
            });
        }
      }),
      (L = (e, t) => {
        switch (t) {
          case `toward`:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.shorterArrivalGapLabel`,
              defaultMessage: `shorter arrival gap`,
            });
          case `away`:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.longerArrivalGapLabel`,
              defaultMessage: `longer arrival gap`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.normalArrivalGapLabel`,
              defaultMessage: `normal arrival gap`,
            });
        }
      }),
      (R = (e, t) => {
        switch (t) {
          case `toward`:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.towardDirection`,
              defaultMessage: `moving toward the listener`,
            });
          case `away`:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.awayDirection`,
              defaultMessage: `moving away from the listener`,
            });
          default:
            return e.formatMessage({
              id: `learningBlock.dopplerEffect.stillDirection`,
              defaultMessage: `not moving`,
            });
        }
      }),
      (z = (e) =>
        Array.from({ length: D }, (t, n) => {
          let r = n + 1;
          return {
            id: r,
            cx: C.x - e * r * E,
            cy: C.y,
            radius: r * E,
            opacity: Math.max(0.18, 0.72 - n * 0.055),
          };
        })),
      (B = (e) => {
        let t = 1 - e,
          n = Array.from({ length: D }, (e, n) => {
            let r = n + 1;
            return C.x + r * E * t;
          })
            .filter((e) => e > C.x + 16 && e < w.x + 12)
            .slice(-2),
          [r, i] = n.length === 2 ? n : [C.x + E, C.x + 56];
        return {
          firstX: r,
          secondX: i,
          labelX: k((r + i) / 2, T.minLabelX, T.maxLabelX),
          baselineY: C.y,
          bracketY: T.y,
        };
      }),
      (V = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = d(i),
          o = N(e),
          s = (e, t) => {
            if (typeof e == `function`) {
              n((t) => N(e(t)), t);
              return;
            }
            n(N(e), t);
          };
        return (0, y.jsx)(c, {
          screenReaderContent: (0, y.jsx)(t, {
            id: `learningBlock.dopplerEffect.controlsDescription`,
            defaultMessage: `Source velocity slider changes whether the sound source moves toward or away from the listener. Positive velocity points toward the listener. The wavefront spacing and observed pitch update together.`,
          }),
          children: (0, y.jsx)(h, {
            inputs: [
              p(
                `sourceVelocityRatio`,
                { ...b, variable: `v_s/c`, variableFormat: `katex` },
                o,
                s,
                { displayValue: o.sourceVelocityRatio, ...a },
              ),
            ],
          }),
        });
      }),
      (H = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = (0, v.useMemo)(() => P(e), [e]),
          a = (0, v.useMemo)(
            () => z(i.sourceVelocityRatio),
            [i.sourceVelocityRatio],
          ),
          o = t === `thumbnail`,
          s = Math.abs(i.sourceVelocityRatio),
          c = i.direction === `away` ? -1 : +(i.direction === `toward`),
          l = 52 * s,
          u = L(n, i.direction),
          d = I(n, i.direction),
          f = n.formatMessage({
            id: `learningBlock.dopplerEffect.motionLabel`,
            defaultMessage: `motion`,
          }),
          p = R(n, i.direction),
          m = B(i.sourceVelocityRatio),
          h = n.formatMessage(
            {
              id: `learningBlock.dopplerEffect.visualizationAriaLabel`,
              defaultMessage: `Doppler effect visualization for a fixed listener and moving sound source. The signed source velocity toward the listener is {velocity} times the speed of sound, so the source is {direction}. The listener-side arrival gap is {spacing} of normal, and the observed pitch is {pitch} times the emitted pitch.`,
            },
            {
              velocity: j(n, i.sourceVelocityRatio, 2),
              direction: p,
              spacing: M(n, i.spacingRatio),
              pitch: j(n, i.pitchRatio, 2),
            },
          );
        return (0, y.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${o ? `p-4` : `learning-block-wide-safe-spacing px-4 pt-4 pb-4`}`,
          children: (0, y.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: `0 0 ${x} ${S}`,
            role: `img`,
            "aria-label": h,
            className: `h-full w-full max-w-[480px]`,
            children: [
              (0, y.jsx)(`defs`, {
                children: (0, y.jsx)(`clipPath`, {
                  id: `doppler-scene-clip`,
                  children: (0, y.jsx)(`rect`, {
                    x: `0`,
                    y: `0`,
                    width: x,
                    height: S,
                  }),
                }),
              }),
              (0, y.jsxs)(`g`, {
                clipPath: `url(#doppler-scene-clip)`,
                children: [
                  (0, y.jsx)(`line`, {
                    x1: `28`,
                    y1: C.y,
                    x2: `392`,
                    y2: C.y,
                    stroke: `var(--border-light)`,
                    strokeWidth: 1,
                    strokeDasharray: `4 6`,
                  }),
                  a.map((e) =>
                    (0, y.jsx)(
                      `circle`,
                      {
                        cx: e.cx,
                        cy: e.cy,
                        r: e.radius,
                        fill: `none`,
                        stroke: `var(--icon-accent)`,
                        strokeWidth: 1.5,
                        opacity: e.opacity,
                      },
                      e.id,
                    ),
                  ),
                  o
                    ? null
                    : (0, y.jsxs)(`g`, {
                        children: [
                          (0, y.jsx)(`line`, {
                            x1: m.firstX,
                            y1: m.baselineY - 6,
                            x2: m.firstX,
                            y2: m.bracketY,
                            stroke: `var(--icon-accent)`,
                            strokeWidth: 1.4,
                            strokeLinecap: `round`,
                          }),
                          (0, y.jsx)(`line`, {
                            x1: m.secondX,
                            y1: m.baselineY - 6,
                            x2: m.secondX,
                            y2: m.bracketY,
                            stroke: `var(--icon-accent)`,
                            strokeWidth: 1.4,
                            strokeLinecap: `round`,
                          }),
                          (0, y.jsx)(`line`, {
                            x1: m.firstX,
                            y1: m.bracketY,
                            x2: m.secondX,
                            y2: m.bracketY,
                            stroke: `var(--icon-accent)`,
                            strokeWidth: 1.4,
                            strokeLinecap: `round`,
                          }),
                        ],
                      }),
                ],
              }),
              (0, y.jsxs)(`g`, {
                children: [
                  (0, y.jsx)(`circle`, {
                    cx: C.x,
                    cy: C.y,
                    r: C.bodyRadius,
                    fill: `var(--bg-primary)`,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1.4,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: C.x,
                    cy: C.y,
                    r: `4`,
                    fill: `var(--text-primary)`,
                  }),
                  (0, y.jsx)(`circle`, {
                    cx: C.x,
                    cy: C.y,
                    r: C.bodyRadius + 6,
                    fill: `none`,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1,
                    opacity: `0.35`,
                  }),
                  c === 0
                    ? null
                    : (0, y.jsx)(_, {
                        anchor: { x: C.x - c * 4, y: C.y + 38 },
                        toward: {
                          x: C.x - c * 4 + c * Math.max(24, l),
                          y: C.y + 38,
                        },
                        size: 1,
                        color: `var(--icon-accent)`,
                        strokeWidth: 1.7,
                        minLength: 18,
                        maxLength: 58,
                        label: f,
                        labelOffsetPx: 14,
                        labelColor: `var(--text-secondary)`,
                      }),
                ],
              }),
              (0, y.jsxs)(`g`, {
                children: [
                  (0, y.jsx)(`circle`, {
                    cx: w.x,
                    cy: w.y - 18,
                    r: `8`,
                    fill: `var(--bg-primary)`,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1.3,
                  }),
                  (0, y.jsx)(`path`, {
                    d: `M ${w.x} ${w.y - 10} L ${w.x} ${w.y + 17} M ${w.x - 12} ${w.y + 30} L ${w.x} ${w.y + 17} L ${w.x + 12} ${w.y + 30} M ${w.x - 12} ${w.y + 2} L ${w.x + 12} ${w.y + 2}`,
                    fill: `none`,
                    stroke: `var(--text-primary)`,
                    strokeWidth: 1.4,
                    strokeLinecap: `round`,
                    strokeLinejoin: `round`,
                  }),
                ],
              }),
              o
                ? null
                : (0, y.jsxs)(`text`, {
                    x: w.x + 24,
                    y: w.y - 7,
                    textAnchor: `start`,
                    fill: `var(--text-secondary)`,
                    fontSize: `10`,
                    fontWeight: `600`,
                    children: [
                      (0, y.jsx)(`tspan`, {
                        x: w.x + 24,
                        dy: `0`,
                        children: u,
                      }),
                      (0, y.jsx)(`tspan`, {
                        x: w.x + 24,
                        dy: `14`,
                        children: d,
                      }),
                    ],
                  }),
            ],
          }),
        });
      }));
  }))();
}
U();
export {
  F as DopplerEffectCaption,
  V as DopplerEffectControls,
  H as DopplerEffectVisualization,
};
//# sourceMappingURL=visualization-f79a65215be9.js.map
