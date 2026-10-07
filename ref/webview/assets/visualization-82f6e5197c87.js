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
import { i as _, r as v } from "./learning-block-stroke-9948196f3e51.js";
var y,
  b,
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
  q,
  J,
  Y,
  X,
  Z,
  Q;
function $() {
  return ($ = e(() => {
    (s(),
      (y = i()),
      n(),
      c(),
      h(),
      _(),
      f(),
      (b = a()),
      (x = { min: 0, max: 29.5, step: 0.5, defaultValue: 0 }),
      (S = { width: 384, height: 320 }),
      (C = { cx: 192, cy: 144, r: 16 }),
      (w = 48),
      (T = 8),
      (E = { cx: 304, cy: 144, r: 24 }),
      (D = { cx: 80, cy: 144, r: 24 }),
      (O = 128),
      (k = 256),
      (A = 81),
      (j = 209),
      (M = 29.5),
      (N = Math.PI * 2),
      (P = `var(--yellow-300)`),
      (F = `var(--gray-800)`),
      (I = `var(--text-primary)`),
      (L = `var(--blue-400)`),
      (R = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (z = (e, t, n) => Math.min(Math.max(e, t), n)),
      (B = (e) => {
        let t =
          typeof e.day == `number` && Number.isFinite(e.day)
            ? e.day
            : x.defaultValue;
        return { day: z(t, x.min, x.max) };
      }),
      (V = (e, t, n = 1) =>
        m(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (H = (e, t) => {
        switch (t) {
          case `New moon`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.newMoon`,
              defaultMessage: `New moon`,
            });
          case `Near new moon`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.nearNewMoon`,
              defaultMessage: `Near new moon`,
            });
          case `First quarter`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.firstQuarter`,
              defaultMessage: `First quarter`,
            });
          case `Near first quarter`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.nearFirstQuarter`,
              defaultMessage: `Near first quarter`,
            });
          case `Full moon`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.fullMoon`,
              defaultMessage: `Full moon`,
            });
          case `Near full moon`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.nearFullMoon`,
              defaultMessage: `Near full moon`,
            });
          case `Third quarter`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.thirdQuarter`,
              defaultMessage: `Third quarter`,
            });
          case `Near third quarter`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.nearThirdQuarter`,
              defaultMessage: `Near third quarter`,
            });
          case `Waxing crescent`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.waxingCrescent`,
              defaultMessage: `Waxing crescent`,
            });
          case `Waxing gibbous`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.waxingGibbous`,
              defaultMessage: `Waxing gibbous`,
            });
          case `Waning gibbous`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.waningGibbous`,
              defaultMessage: `Waning gibbous`,
            });
          case `Waning crescent`:
            return e.formatMessage({
              id: `learningBlock.moonPhases.phase.waningCrescent`,
              defaultMessage: `Waning crescent`,
            });
        }
      }),
      (U = (e, t) => {
        let n = Math.abs(e - t);
        return Math.min(n, M - n);
      }),
      (W = (e) => {
        let t = ((e % M) + M) % M,
          n = {
            new: 0,
            firstQuarter: M / 4,
            full: M / 2,
            thirdQuarter: (M * 3) / 4,
          },
          r = x.step / 2,
          i = x.step;
        return U(t, n.new) <= r
          ? `New moon`
          : U(t, n.new) <= i
            ? `Near new moon`
            : U(t, n.firstQuarter) <= r
              ? `First quarter`
              : U(t, n.firstQuarter) <= i
                ? `Near first quarter`
                : U(t, n.full) <= r
                  ? `Full moon`
                  : U(t, n.full) <= i
                    ? `Near full moon`
                    : U(t, n.thirdQuarter) <= r
                      ? `Third quarter`
                      : U(t, n.thirdQuarter) <= i
                        ? `Near third quarter`
                        : t < n.firstQuarter
                          ? `Waxing crescent`
                          : t < n.full
                            ? `Waxing gibbous`
                            : t < n.thirdQuarter
                              ? `Waning gibbous`
                              : `Waning crescent`;
      }),
      (G = (e) => {
        let t = (e / M) * N,
          n = (1 - Math.cos(t)) / 2;
        return { label: W(e), litFraction: n, angle: t };
      }),
      (K = (e) => {
        let { angle: t } = G(B({ day: e }).day);
        return { x: C.cx - Math.cos(t) * w, y: C.cy + Math.sin(t) * w };
      }),
      (q = (e, t) => {
        let n = G(B(e).day);
        return H(t, n.label);
      }),
      (J = ({ values: e }) => {
        let t = r();
        return (0, b.jsx)(d, { children: (0, b.jsx)(l, { content: q(e, t) }) });
      }),
      (Y = (e, t, n, r) => {
        let i = ((r % N) + N) % N,
          a = (1 - Math.cos(i)) / 2;
        if (a <= 0.01) return ``;
        if (a >= 0.99)
          return `M ${e} ${t - n} A ${n} ${n} 0 1 1 ${e} ${t + n} A ${n} ${n} 0 1 1 ${e} ${t - n}`;
        let o = i < Math.PI,
          s = a > 0.5,
          c = Math.max(0.01, n * Math.abs(Math.cos(i))),
          l = +!o,
          u = o === s ? 0 : 1,
          d = +!!s;
        return `M ${e} ${t - n} A ${n} ${n} 0 ${d} ${l} ${e} ${t + n} A ${c.toFixed(2)} ${n} 0 0 ${u} ${e} ${t - n}`;
      }),
      (X = (e, t, n) =>
        `M ${e} ${t - n} A ${n} ${n} 0 0 0 ${e} ${t + n} L ${e} ${t - n}`),
      (Z = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = p(i),
          s = B(e),
          c = i.formatMessage({
            id: `learningBlock.moonPhases.control.day`,
            defaultMessage: `Day`,
          }),
          l = i.formatMessage(
            {
              id: `learningBlock.moonPhases.control.unit.elapsedDays`,
              defaultMessage: `{day, plural, one {day} other {days}}`,
            },
            { day: s.day },
          ),
          d = i.formatMessage(
            {
              id: `learningBlock.moonPhases.control.elapsedDays`,
              defaultMessage: `{day, plural, one {# day} other {# days}}`,
            },
            { day: s.day },
          );
        return (0, b.jsx)(u, {
          screenReaderContent: (0, b.jsx)(t, {
            id: `learningBlock.moonPhases.controlsDescription`,
            defaultMessage: `The day slider advances through the lunar month. The diagram updates the Moon's position around Earth and the phase visible from Earth.`,
          }),
          children: (0, b.jsx)(g, {
            inputs: [
              {
                variable: c,
                unit: l,
                min: x.min,
                max: x.max,
                step: x.step,
                value: s.day,
                ariaValueText: d,
                onChange: (e) =>
                  n(
                    B({ day: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  ),
                ...a,
              },
            ],
          }),
        });
      }),
      (Q = ({ values: e, presentationMode: n }) => {
        "use forget";
        let i = r(),
          a = (0, y.useId)().replace(/:/g, ``),
          o = B(e),
          s = (0, y.useMemo)(() => G(o.day), [o.day]),
          c = H(i, s.label),
          l = n === `thumbnail`,
          { x: u, y: d } = K(o.day),
          f = X(u, d, T),
          p = N - s.angle,
          m = Y(E.cx, E.cy, E.r, p),
          h = Math.round(s.litFraction * 100),
          g = i.formatMessage({
            id: `learningBlock.moonPhases.label.sun`,
            defaultMessage: `Sun`,
          }),
          _ = i.formatMessage({
            id: `learningBlock.moonPhases.label.earth`,
            defaultMessage: `Earth`,
          }),
          x = i.formatMessage({
            id: `learningBlock.moonPhases.label.phase`,
            defaultMessage: `Phase`,
          }),
          M = i.formatMessage(
            {
              id: `learningBlock.moonPhases.visualizationAriaLabel`,
              defaultMessage: `Moon phases visualization. In a space view from above Earth's North Pole, the Moon moves counterclockwise around a stationary Earth as the day advances. On day {day} of the lunar month, the Northern Hemisphere phase visible from Earth is {phase}, with about {litPercent, plural, one {# percent} other {# percent}} illuminated.`,
            },
            { day: V(i, o.day), phase: c, litPercent: h },
          );
        return (0, b.jsxs)(`div`, {
          className: `text-token-text-primary mx-auto flex w-full max-w-[384px] justify-center ${l ? `h-full items-center` : `learning-block-wide-safe-bottom flex-col gap-2 pb-6`}`,
          children: [
            l
              ? null
              : (0, b.jsxs)(`div`, {
                  dir: `ltr`,
                  className: `text-token-text-secondary grid grid-cols-2 items-start px-6 text-center text-xs`,
                  children: [
                    (0, b.jsx)(`div`, {
                      dir: `auto`,
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.moonPhases.label.spaceView.formatted`,
                        defaultMessage: `Space view <viewpoint>(above North Pole)</viewpoint>`,
                        values: {
                          viewpoint: (e) =>
                            (0, b.jsx)(`span`, {
                              className: `block`,
                              children: e,
                            }),
                        },
                      }),
                    }),
                    (0, b.jsx)(`div`, {
                      dir: `auto`,
                      children: (0, b.jsx)(t, {
                        id: `learningBlock.moonPhases.label.earthViewNorthernHemisphere.formatted`,
                        defaultMessage: `Earth view <viewpoint>(Northern Hemisphere)</viewpoint>`,
                        values: {
                          viewpoint: (e) =>
                            (0, b.jsx)(`span`, {
                              className: `block`,
                              children: e,
                            }),
                        },
                      }),
                    }),
                  ],
                }),
            (0, b.jsxs)(`svg`, {
              width: `100%`,
              height: `100%`,
              viewBox: l ? `0 0 ${S.width} ${S.height}` : `0 56 384 160`,
              role: `img`,
              "aria-label": M,
              className: l
                ? `h-full w-full max-w-[384px]`
                : `block h-auto w-full`,
              "data-moon-phases-visualization": l ? `thumbnail` : `standard`,
              children: [
                (0, b.jsx)(`defs`, {
                  children: (0, b.jsx)(`clipPath`, {
                    id: `${a}-observed-moon-clip`,
                    children: (0, b.jsx)(`circle`, {
                      cx: E.cx,
                      cy: E.cy,
                      r: E.r,
                    }),
                  }),
                }),
                (0, b.jsx)(v, {
                  from: { x: O, y: A },
                  to: { x: O, y: j },
                  variant: `guideDashed`,
                }),
                (0, b.jsx)(v, {
                  from: { x: k, y: A },
                  to: { x: k, y: j },
                  variant: `solidNeutral`,
                }),
                (0, b.jsx)(`circle`, {
                  cx: C.cx,
                  cy: C.cy,
                  r: w,
                  fill: `none`,
                  stroke: `var(--text-primary)`,
                  strokeDasharray: `4 4`,
                  strokeWidth: 1,
                  opacity: 0.2,
                }),
                (0, b.jsx)(v, {
                  "data-moon-element": `earth-moon-guide`,
                  from: { x: C.cx, y: C.cy },
                  to: { x: u, y: d },
                  variant: `guideDashed`,
                }),
                (0, b.jsx)(v, {
                  from: { x: 132, y: C.cy },
                  to: { x: 252, y: C.cy },
                  variant: `roundedArrowAccent`,
                  color: P,
                  strokeWidth: 2,
                }),
                (0, b.jsx)(`circle`, {
                  cx: D.cx,
                  cy: D.cy,
                  r: D.r,
                  fill: P,
                  stroke: `var(--border-default)`,
                  strokeWidth: 1,
                }),
                (0, b.jsx)(`circle`, {
                  cx: C.cx,
                  cy: C.cy,
                  r: C.r + 2,
                  fill: L,
                  stroke: R,
                  strokeWidth: 4,
                }),
                (0, b.jsx)(`circle`, {
                  "data-moon-element": `orbiting-moon`,
                  cx: u,
                  cy: d,
                  r: T,
                  fill: F,
                  stroke: I,
                  strokeWidth: 1,
                }),
                f ? (0, b.jsx)(`path`, { d: f, fill: P }) : null,
                (0, b.jsx)(`circle`, {
                  cx: E.cx,
                  cy: E.cy,
                  r: E.r,
                  fill: F,
                  stroke: I,
                  strokeWidth: 1,
                }),
                (0, b.jsxs)(`g`, {
                  clipPath: `url(#${a}-observed-moon-clip)`,
                  children: [
                    (0, b.jsx)(`circle`, {
                      cx: E.cx,
                      cy: E.cy,
                      r: E.r,
                      fill: F,
                    }),
                    m
                      ? (0, b.jsx)(`path`, {
                          "data-moon-element": `observed-phase-light`,
                          d: m,
                          fill: P,
                        })
                      : null,
                  ],
                }),
                (0, b.jsx)(`circle`, {
                  cx: E.cx,
                  cy: E.cy,
                  r: E.r,
                  fill: `none`,
                  stroke: I,
                  strokeWidth: 1,
                }),
              ],
            }),
            l
              ? null
              : (0, b.jsxs)(`div`, {
                  dir: `ltr`,
                  className: `text-token-text-secondary grid grid-cols-3 px-6 text-center text-xs`,
                  children: [
                    (0, b.jsx)(`div`, { dir: `auto`, children: g }),
                    (0, b.jsx)(`div`, { dir: `auto`, children: _ }),
                    (0, b.jsx)(`div`, { dir: `auto`, children: x }),
                  ],
                }),
            (0, b.jsx)(`div`, {
              className: `sr-only`,
              children: (0, b.jsx)(t, {
                id: `learningBlock.moonPhases.screenReaderSummary`,
                defaultMessage: `The diagram places the Sun on the left and shows a stationary Earth from above the North Pole in the center. Moving through the lunar month moves the Moon counterclockwise around Earth. The phase on the right is the view from Earth's Northern Hemisphere.`,
              }),
            }),
          ],
        });
      }));
  }))();
}
$();
export {
  J as MoonPhasesCaption,
  Z as MoonPhasesControls,
  Q as MoonPhasesVisualization,
};
//# sourceMappingURL=visualization-82f6e5197c87.js.map
