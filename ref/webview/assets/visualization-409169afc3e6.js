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
import {
  i as f,
  o as p,
  r as m,
  t as h,
} from "./format-number-input-b026fe0339b2.js";
import { r as g, t as _ } from "./input-selector-group-55b516b8b3e2.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
var b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (s(),
      (b = i()),
      n(),
      g(),
      c(),
      f(),
      v(),
      (x = a()),
      (S = { min: 40, max: 120, step: 5, defaultValue: 60 }),
      (C = { min: 1, max: 8, step: 1, defaultValue: 5 }),
      (w = 320),
      (T = 220),
      (E = { startX: 48, y: 124, maxWidth: 224, strokeWidth: 6 }),
      (D = { speedY: 88, distanceY: 160 }),
      (O = {
        rail: `var(--border-heavy)`,
        active: `var(--icon-accent)`,
        text: `var(--text-primary)`,
        mutedText: `var(--text-secondary)`,
        panel: `var(--bg-elevated-primary)`,
      }),
      (k = (e, t, n) => Math.min(Math.max(e, t), n)),
      (A = (e, t, n, r, i) => {
        if (!Number.isFinite(e)) return i;
        let a = k(e ?? i, t, n),
          o = Math.round((a - t) / r);
        return k(t + o * r, t, n);
      }),
      (j = (e) => ({
        distance: A(e.distance, S.min, S.max, S.step, S.defaultValue),
        time: A(e.time, C.min, C.max, C.step, C.defaultValue),
      })),
      (M = (e, t, n = 2) =>
        h(e, t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (N = (e, t) => M(e, Math.round(t), 0)),
      (P = ({ distance: e, time: t }) => e / t),
      (F = (e) => E.maxWidth * k(e / S.max, 0, 1)),
      (I = (e) => {
        let t = F(e.distance),
          n = t / e.time;
        return {
          trackWidth: t,
          chunkWidth: n,
          finishX: E.startX + t,
          firstChunkEndX: E.startX + n,
          tickXs: Array.from(
            { length: e.time + 1 },
            (e, t) => E.startX + t * n,
          ),
        };
      }),
      (L = ({ values: e, setValues: n }) => {
        "use forget";
        let i = r(),
          a = m(i),
          s = (0, b.useMemo)(() => j(e), [e.distance, e.time]);
        return (0, x.jsx)(u, {
          screenReaderContent: (0, x.jsx)(x.Fragment, {
            children: (0, x.jsx)(t, {
              id: `learningBlock.averageSpeedDistanceTime.distanceAndTimeSlidersUpdateAverageSpeed`,
              defaultMessage: `Distance and time sliders update average speed using average speed equals distance divided by time.`,
            }),
          }),
          children: (0, x.jsx)(_, {
            inputs: [
              {
                variable: `d`,
                unit: `m`,
                min: S.min,
                max: S.max,
                step: S.step,
                value: s.distance,
                ...a,
                formatValueForInput: (e) => N(i, e),
                onChange: (e) => {
                  n(
                    j({ ...s, distance: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
              {
                variable: `t`,
                unit: `s`,
                min: C.min,
                max: C.max,
                step: C.step,
                value: s.time,
                ...a,
                formatValueForInput: (e) => N(i, e),
                onChange: (e) => {
                  n(
                    j({ ...s, time: e }),
                    o.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                  );
                },
              },
            ],
          }),
        });
      }),
      (R = ({ values: e }) => {
        "use forget";
        let t = r(),
          n = j(e),
          i = P(n);
        return (0, x.jsx)(d, {
          children: (0, x.jsx)(l, {
            content: `v_{\\mathrm{avg}}=\\frac{d}{t}=\\frac{${y(M(t, n.distance))}}{${y(M(t, n.time))}}=${y(M(t, i, 2))}\\,\\text{m/s}`,
            format: `katex`,
          }),
        });
      }),
      (z = ({ values: e, presentationMode: t }) => {
        "use forget";
        let n = r(),
          i = t === `thumbnail`,
          a = (0, b.useMemo)(() => j(e), [e.distance, e.time]),
          o = (0, b.useMemo)(() => P(a), [a]),
          s = (0, b.useMemo)(() => I(a), [a]),
          c = i ? [E.startX, s.finishX] : s.tickXs,
          l = k(E.startX + s.chunkWidth / 2, E.startX + 6, s.finishX - 6),
          u = E.startX + s.trackWidth / 2,
          d = n.formatMessage({
            id: `learningBlock.averageSpeedDistanceTime.chart.averageRateModel`,
            defaultMessage: `average-rate model`,
          }),
          f = n.formatMessage({
            id: `learningBlock.averageSpeedDistanceTime.chart.perSecond`,
            defaultMessage: `per 1 s`,
          }),
          m = n.formatMessage({
            id: `learningBlock.averageSpeedDistanceTime.chart.totalDistance`,
            defaultMessage: `total d (m)`,
          }),
          h = n.formatMessage(
            {
              id: `learningBlock.averageSpeedDistanceTime.averageRateModelDistanceMetersIsEvenly`,
              defaultMessage: `Average-rate model: {distanceCount, plural, one {{distance} meter} other {{distance} meters}} is evenly split across {time, plural, one {# second} other {# seconds}}, so average speed is {speedCount, plural, one {{speed} meter per second} other {{speed} meters per second}}.`,
            },
            {
              distanceCount: Math.round(a.distance),
              speedCount: p(o, { maximumFractionDigits: 2 }),
              distance: M(n, a.distance, 0),
              time: a.time,
              speed: M(n, o, 2),
            },
          );
        return (0, x.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center ${i ? `p-1` : `p-4`}`,
          children: (0, x.jsxs)(`svg`, {
            width: `100%`,
            height: `100%`,
            viewBox: i ? `32 84 256 80` : `0 0 ${w} ${T}`,
            role: `img`,
            "aria-label": h,
            className: i
              ? `h-full max-h-none w-full max-w-none`
              : `max-h-[250px] max-w-[340px]`,
            children: [
              (0, x.jsx)(`rect`, {
                x: 36,
                y: 56,
                width: 248,
                height: 136,
                rx: 8,
                fill: O.panel,
                stroke: `var(--border-subtle)`,
                strokeWidth: 1,
              }),
              (0, x.jsx)(`line`, {
                x1: E.startX,
                y1: E.y,
                x2: E.startX + E.maxWidth,
                y2: E.y,
                stroke: O.rail,
                strokeWidth: E.strokeWidth,
                strokeLinecap: `round`,
                opacity: 0.14,
              }),
              (0, x.jsx)(`line`, {
                x1: E.startX,
                y1: E.y,
                x2: s.finishX,
                y2: E.y,
                stroke: O.active,
                strokeWidth: E.strokeWidth,
                strokeLinecap: `round`,
                opacity: 0.78,
              }),
              (0, x.jsx)(`rect`, {
                x: E.startX,
                y: E.y - 16,
                width: s.chunkWidth,
                height: 32,
                rx: 4,
                fill: O.active,
                fillOpacity: 0.14,
              }),
              c.map((e, t) =>
                (0, x.jsx)(
                  `line`,
                  {
                    x1: e,
                    y1: E.y - 18,
                    x2: e,
                    y2: E.y + 18,
                    stroke: O.text,
                    strokeWidth: t === 0 || t === c.length - 1 ? 1.2 : 1,
                    opacity: t === 0 || t === c.length - 1 ? 0.44 : 0.18,
                  },
                  t,
                ),
              ),
              (0, x.jsx)(`circle`, {
                cx: E.startX,
                cy: E.y,
                r: 4.2,
                fill: O.text,
                opacity: 0.62,
              }),
              (0, x.jsx)(`circle`, {
                cx: s.finishX,
                cy: E.y,
                r: 6,
                fill: O.active,
                stroke: `var(--bg-primary)`,
                strokeWidth: 1.5,
              }),
              !i &&
                (0, x.jsxs)(x.Fragment, {
                  children: [
                    (0, x.jsx)(`text`, {
                      x: w / 2,
                      y: 64,
                      textAnchor: `middle`,
                      fill: O.mutedText,
                      className: `text-xs`,
                      children: d,
                    }),
                    (0, x.jsx)(`line`, {
                      x1: E.startX,
                      y1: D.speedY,
                      x2: s.firstChunkEndX,
                      y2: D.speedY,
                      stroke: O.active,
                      strokeWidth: 1.2,
                      strokeLinecap: `round`,
                    }),
                    (0, x.jsx)(`line`, {
                      x1: E.startX,
                      y1: D.speedY - 5,
                      x2: E.startX,
                      y2: D.speedY + 5,
                      stroke: O.active,
                      strokeWidth: 1.2,
                      strokeLinecap: `round`,
                    }),
                    (0, x.jsx)(`line`, {
                      x1: s.firstChunkEndX,
                      y1: D.speedY - 5,
                      x2: s.firstChunkEndX,
                      y2: D.speedY + 5,
                      stroke: O.active,
                      strokeWidth: 1.2,
                      strokeLinecap: `round`,
                    }),
                    (0, x.jsx)(`text`, {
                      x: l,
                      y: D.speedY - 10,
                      textAnchor: `middle`,
                      fill: O.text,
                      className: `text-xs`,
                      children: f,
                    }),
                    (0, x.jsx)(`line`, {
                      x1: E.startX,
                      y1: D.distanceY,
                      x2: s.finishX,
                      y2: D.distanceY,
                      stroke: O.mutedText,
                      strokeWidth: 1.1,
                      strokeLinecap: `round`,
                      strokeDasharray: `3 3`,
                      opacity: 0.72,
                    }),
                    (0, x.jsx)(`line`, {
                      x1: E.startX,
                      y1: D.distanceY - 5,
                      x2: E.startX,
                      y2: D.distanceY + 5,
                      stroke: O.mutedText,
                      strokeWidth: 1.1,
                      strokeLinecap: `round`,
                      opacity: 0.72,
                    }),
                    (0, x.jsx)(`line`, {
                      x1: s.finishX,
                      y1: D.distanceY - 5,
                      x2: s.finishX,
                      y2: D.distanceY + 5,
                      stroke: O.mutedText,
                      strokeWidth: 1.1,
                      strokeLinecap: `round`,
                      opacity: 0.72,
                    }),
                    (0, x.jsx)(`text`, {
                      x: u,
                      y: D.distanceY + 18,
                      textAnchor: `middle`,
                      fill: O.mutedText,
                      className: `text-xs`,
                      children: m,
                    }),
                  ],
                }),
            ],
          }),
        });
      }));
  }))();
}
B();
export {
  R as AverageSpeedDistanceTimeCaption,
  L as AverageSpeedDistanceTimeControls,
  z as AverageSpeedDistanceTimeVisualization,
};
//# sourceMappingURL=visualization-409169afc3e6.js.map
