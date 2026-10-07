import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Nin as t,
  Oin as n,
  Rin as r,
  cfn as i,
  eln as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, o as h } from "./format-number-input-b026fe0339b2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { a as v, t as y } from "./math-block-coordinate-plane-fb2e16b62849.js";
import { n as b, r as x, t as S } from "./button-a9047f567576.js";
import { n as ee, t as te } from "./math-block-drag-point-7840c60eb654.js";
import {
  a as ne,
  c as C,
  d as w,
  f as T,
  i as E,
  l as re,
  n as ie,
  o as ae,
  p as D,
  r as O,
  s as oe,
  u as k,
} from "./model-372acd82c554.js";
var A,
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
  Q,
  se,
  $,
  ce,
  le;
function ue() {
  return (ue = e(() => {
    (m(),
      l(),
      (A = i()),
      n(),
      v(),
      ee(),
      x(),
      u(),
      g(),
      o(),
      re(),
      (j = a()),
      (M = [
        `var(--learning-block-color-primary)`,
        `var(--learning-block-color-secondary)`,
        `var(--learning-block-color-companion)`,
        `var(--learning-block-color-third)`,
      ]),
      (N = `var(--text-primary)`),
      (P = `var(--learning-block-color-accent)`),
      (F = `var(--learning-block-visualization-surface, var(--bg-primary))`),
      (I = 0.05),
      (L = 1e-9),
      (R = { width: 360, height: 126, padding: 6 }),
      (z = 62),
      (B = R.width - R.padding),
      (V = (z / R.width) * 100),
      (H = ((B - z) / R.width) * 100),
      (U = ((R.width - B) / R.width) * 100),
      (W = ae()),
      (G = {
        mode: `bounds`,
        bounds: {
          xMin: W.time[0],
          xMax: W.time[1],
          yMin: W.position[0],
          yMax: W.position[1],
        },
        equalScale: !1,
        paddingUnits: 0,
        refreshOnDataChange: !1,
      }),
      (K = {
        ...G,
        bounds: { ...G.bounds, yMin: W.velocity[0], yMax: W.velocity[1] },
      }),
      (q = (e, t, n) => Math.min(n, Math.max(t, e))),
      (J = (e) =>
        e.slice(0, -1).map((t, n) => ({
          kind: `line-segment`,
          id: `position-${n}`,
          from: { x: t.t, y: t.x },
          to: { x: e[n + 1]?.t ?? t.t, y: e[n + 1]?.x ?? t.x },
          stroke: M[n % M.length],
          strokeWidth: 3,
        }))),
      (Y = (e) => {
        let t = C(e);
        return t.map((e, n) => {
          let r = t[n - 1]?.velocity,
            i = t[n + 1]?.velocity,
            a = r != null && Math.abs(r - e.velocity) > L,
            o = i != null && Math.abs(i - e.velocity) > L,
            s = Math.min(0.07, (e.end - e.start) * 0.025);
          return {
            kind: `line-segment`,
            id: `velocity-${n}`,
            from: { x: e.start + (a ? s : 0), y: e.velocity },
            to: { x: e.end - (o ? s : 0), y: e.velocity },
            stroke: M[n % M.length],
            strokeWidth: 3,
          };
        });
      }),
      (X = (e) => {
        let t = C(e);
        return e.slice(1, -1).flatMap((e, n) => {
          let r = t[n],
            i = t[n + 1];
          return r == null ||
            i == null ||
            Math.abs(r.velocity - i.velocity) <= L
            ? []
            : [
                {
                  x: e.t,
                  y: r.velocity,
                  appearance: {
                    fill: F,
                    stroke: M[n % M.length],
                    strokeWidth: 2,
                    radius: 3.5,
                  },
                },
                {
                  x: e.t,
                  y: i.velocity,
                  appearance: {
                    fill: F,
                    stroke: M[(n + 1) % M.length],
                    strokeWidth: 2,
                    radius: 3.5,
                  },
                },
              ];
        });
      }),
      (Z = ({ setValues: e }) =>
        (0, j.jsx)(f, {
          children: (0, j.jsx)(b, {
            children: (0, j.jsx)(S, {
              onClick: () => {
                let t = ne();
                e(
                  (e) => w(t, D(e.trajectoryRevision) + 1),
                  c.CHATGPT_MATH_BLOCK_EDIT_TYPE_SLIDER_CHANGE,
                );
              },
              children: (0, j.jsx)(t, {
                id: `learningBlock.velocityAsSlope.generate`,
                defaultMessage: `New trajectory`,
              }),
            }),
          }),
        })),
      (Q = ({
        label: e,
        value: t,
        color: n,
        ariaLabel: r,
        valueDirection: i = `ltr`,
      }) =>
        (0, j.jsxs)(`div`, {
          className: `flex min-w-0 items-baseline justify-center gap-1 text-center text-xs`,
          role: `group`,
          "aria-label": r,
          children: [
            (0, j.jsx)(`span`, { "aria-hidden": `true`, children: e }),
            (0, j.jsx)(`span`, {
              className: `min-w-0 font-semibold tabular-nums`,
              style: n ? { color: n } : void 0,
              dir: i,
              "aria-hidden": `true`,
              children: t,
            }),
          ],
        })),
      (se = ({ values: e }) => {
        "use forget";
        let n = r(),
          i = C(T(e)).map(({ velocity: e }) =>
            n.formatNumber(k(e), {
              minimumFractionDigits: 1,
              maximumFractionDigits: 1,
            }),
          );
        return (0, j.jsx)(p, {
          children: (0, j.jsx)(d, {
            children: (0, j.jsx)(t, {
              id: `learningBlock.velocityAsSlope.currentStateCaption`,
              defaultMessage: `From left to right, velocities are {velocities} m/s`,
              values: { velocities: n.formatList(i, { type: `conjunction` }) },
            }),
          }),
        });
      }),
      ($ = ({
        points: e,
        positionSeries: n,
        velocitySeries: i,
        velocityCornerPoints: a,
        motion: o,
        onDragPoint: s,
        isThumbnail: c = !1,
      }) => {
        let l = r(),
          u = l.formatList(
            e.map((e) => l.formatNumber(e.x, { maximumFractionDigits: 1 })),
            { type: `conjunction` },
          ),
          d = l.formatList(
            C(e).map(({ velocity: e }) =>
              l.formatNumber(k(e), {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              }),
            ),
            { type: `conjunction` },
          ),
          f = l.formatMessage(
            {
              id: `learningBlock.velocityAsSlope.positionGraphAria`,
              defaultMessage: `Position versus time graph. From left to right, positions in meters: {positions}.`,
            },
            { positions: u },
          ),
          p = l.formatMessage(
            {
              id: `learningBlock.velocityAsSlope.velocityGraphAria`,
              defaultMessage: `Velocity versus time graph. From left to right, velocities in meters per second: {velocities}.`,
            },
            { velocities: d },
          ),
          m = o == null ? void 0 : o.velocityDefined ? M[o.intervalIndex] : N,
          g = [
            ...e.map((e) => ({
              x: e.t,
              y: e.x,
              draggable: !c,
              style: `handle`,
              keyboardStep: 0.5,
              ariaLabel: l.formatMessage(
                {
                  id: `learningBlock.velocityAsSlope.positionPointAria`,
                  defaultMessage: `Position point at {timeCount, plural, one {{time} second} other {{time} seconds}} and {positionCount, plural, one {{position} meter} other {{position} meters}}. Drag vertically or use the Up and Down arrow keys to change its position.`,
                },
                {
                  timeCount: h(e.t, { maximumFractionDigits: 1 }),
                  positionCount: h(e.x, { maximumFractionDigits: 1 }),
                  time: l.formatNumber(e.t, { maximumFractionDigits: 1 }),
                  position: l.formatNumber(e.x, { maximumFractionDigits: 1 }),
                },
              ),
            })),
            ...(o == null
              ? []
              : [
                  {
                    x: o.time,
                    y: o.position,
                    appearance: {
                      fill: m,
                      stroke: P,
                      strokeWidth: 2,
                      radius: 4.5,
                    },
                  },
                ]),
          ],
          _ = [
            ...a,
            ...(o?.velocityDefined
              ? [
                  {
                    x: o.time,
                    y: o.velocity,
                    appearance: {
                      fill: m,
                      stroke: P,
                      strokeWidth: 2,
                      radius: 4.5,
                    },
                  },
                ]
              : []),
          ],
          v = o
            ? [
                {
                  from: { x: o.time, y: W.position[0] },
                  to: { x: o.time, y: W.position[1] },
                  stroke: N,
                  strokeWidth: 1.2,
                  strokeDasharray: `3 3`,
                  opacity: 0.4,
                },
              ]
            : [],
          b = o
            ? [
                {
                  from: { x: o.time, y: W.velocity[0] },
                  to: { x: o.time, y: W.velocity[1] },
                  stroke: N,
                  strokeWidth: 1.2,
                  strokeDasharray: `3 3`,
                  opacity: 0.4,
                },
              ]
            : [],
          x = c ? `thumbnail` : `standard`;
        return (0, j.jsxs)(`div`, {
          className: `space-y-0.5`,
          children: [
            !c &&
              (0, j.jsx)(`div`, {
                className: `text-token-text-primary ps-16 text-xs font-semibold`,
                children: (0, j.jsx)(t, {
                  id: `learningBlock.velocityAsSlope.positionTimePlotLabel`,
                  defaultMessage: `Position–time`,
                }),
              }),
            (0, j.jsx)(y, {
              canvasSize: c ? void 0 : R,
              viewport: G,
              series: n,
              segments: v,
              points: g,
              onDragPoint: c ? void 0 : s,
              showCoordinateTooltip: !1,
              presentationMode: x,
              ariaLabel: f,
            }),
            !c &&
              (0, j.jsx)(`div`, {
                className: `text-token-text-primary ps-16 text-xs font-semibold`,
                children: (0, j.jsx)(t, {
                  id: `learningBlock.velocityAsSlope.velocityTimePlotLabel`,
                  defaultMessage: `Velocity–time`,
                }),
              }),
            (0, j.jsx)(y, {
              canvasSize: c ? void 0 : R,
              viewport: K,
              series: i,
              segments: b,
              points: _,
              showCoordinateTooltip: !1,
              presentationMode: x,
              ariaLabel: p,
            }),
          ],
        });
      }),
      (ce = ({
        points: e,
        positionSeries: t,
        velocitySeries: n,
        velocityCornerPoints: r,
      }) =>
        (0, j.jsx)(`div`, {
          className: `h-full w-full`,
          children: (0, j.jsx)(`div`, {
            className: `w-full`,
            children: (0, j.jsx)($, {
              points: e,
              positionSeries: t,
              velocitySeries: n,
              velocityCornerPoints: r,
              isThumbnail: !0,
            }),
          }),
        })),
      (le = ({ values: e, setValues: n, presentationMode: i }) => {
        "use forget";
        let a = r(),
          o = (0, A.useMemo)(() => T(e), [e]),
          c = o[0]?.t ?? 0,
          l = o[o.length - 1]?.t ?? c,
          u = D(e.trajectoryRevision),
          d = (0, A.useMemo)(() => J(o), [o]),
          f = (0, A.useMemo)(() => Y(o), [o]),
          p = (0, A.useMemo)(() => X(o), [o]);
        if (i === `thumbnail`)
          return (0, j.jsx)(ce, {
            points: o,
            positionSeries: d,
            velocitySeries: f,
            velocityCornerPoints: p,
          });
        let m = te(n, (e, t) => (n) => {
            let r = T(n);
            if (!r[e]) return n;
            let i = r.map((n, r) =>
              r === e ? { ...n, x: q(n.x + t.dy, E, O) } : n,
            );
            return w(i, n.trajectoryRevision);
          }),
          h = a.formatMessage({
            id: `learningBlock.velocityAsSlope.animationControlsAriaLabel`,
            defaultMessage: `Particle motion timeline`,
          }),
          g = a.formatMessage({
            id: `learningBlock.velocityAsSlope.timeLabel`,
            defaultMessage: `Time`,
          }),
          v = a.formatMessage({
            id: `learningBlock.velocityAsSlope.positionLabel`,
            defaultMessage: `Position`,
          }),
          y = a.formatMessage({
            id: `learningBlock.velocityAsSlope.velocityLabel`,
            defaultMessage: `Velocity`,
          }),
          b = a.formatMessage({
            id: `learningBlock.velocityAsSlope.undefinedVelocity`,
            defaultMessage: `Undefined`,
          }),
          x = (e, t) =>
            a.formatMessage(
              {
                id: `learningBlock.velocityAsSlope.measurement`,
                defaultMessage: `{value} {unit}`,
              },
              {
                value: a.formatNumber(k(e), {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                }),
                unit: t,
              },
            ),
          S = (e, t) =>
            a.formatMessage(
              {
                id: `learningBlock.velocityAsSlope.readoutAria`,
                defaultMessage: `{label}: {value}`,
              },
              { label: e, value: t },
            );
        return (0, j.jsx)(`div`, {
          className: `text-token-text-primary w-full`,
          children: (0, j.jsx)(`div`, {
            className: `h-full w-full`,
            children: (0, j.jsx)(
              s,
              {
                durationSeconds: Math.max(ie, l - c),
                timeStepSeconds: I,
                endPauseSeconds: 0.6,
                ariaLabel: h,
                children: ({ time: e }) => {
                  let n = oe(o, c + e),
                    r = n.velocityDefined ? M[n.intervalIndex] : N,
                    i = ((n.position - E) / (O - E)) * 100,
                    s = x(n.time, `s`),
                    l = x(n.position, `m`),
                    u = n.velocityDefined ? x(n.velocity, `m/s`) : b,
                    h = n.velocityDefined
                      ? a.formatMessage(
                          {
                            id: `learningBlock.velocityAsSlope.motionTrackAria`,
                            defaultMessage: `At {time}, the particle is at {position} and has velocity {velocity}.`,
                          },
                          { time: s, position: l, velocity: u },
                        )
                      : a.formatMessage(
                          {
                            id: `learningBlock.velocityAsSlope.motionTrackCornerAria`,
                            defaultMessage: `At {time}, the particle is at {position}; its instantaneous velocity is undefined at this corner.`,
                          },
                          { time: s, position: l },
                        );
                  return (0, j.jsxs)(`div`, {
                    className: `flex flex-col`,
                    children: [
                      (0, j.jsxs)(`section`, {
                        className: `shrink-0 space-y-1`,
                        children: [
                          (0, j.jsxs)(`div`, {
                            className: `relative h-7`,
                            role: `img`,
                            "aria-label": h,
                            dir: `ltr`,
                            children: [
                              (0, j.jsx)(`svg`, {
                                viewBox: `0 0 100 2`,
                                preserveAspectRatio: `none`,
                                "aria-hidden": `true`,
                                className: `absolute top-2 h-0.5 -translate-y-1/2 overflow-visible`,
                                style: {
                                  insetInlineStart: `${V}%`,
                                  width: `${H}%`,
                                },
                                children: (0, j.jsx)(_, {
                                  from: { x: 0, y: 1 },
                                  to: { x: 100, y: 1 },
                                  variant: `solidNeutral`,
                                  opacity: 0.35,
                                  vectorEffect: `non-scaling-stroke`,
                                }),
                              }),
                              (0, j.jsx)(`div`, {
                                className: `absolute top-2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 transition-[left] duration-75`,
                                style: {
                                  left: `${V + ((B - z) / R.width) * q(i, 0, 100)}%`,
                                  backgroundColor: r,
                                  borderColor: P,
                                },
                                "aria-hidden": `true`,
                              }),
                              (0, j.jsxs)(`div`, {
                                className: `absolute bottom-0 flex justify-between text-xs tabular-nums`,
                                style: {
                                  insetInlineStart: `${V}%`,
                                  insetInlineEnd: `${U}%`,
                                },
                                dir: `ltr`,
                                "aria-hidden": `true`,
                                children: [
                                  (0, j.jsx)(`span`, { children: x(E, `m`) }),
                                  (0, j.jsx)(`span`, { children: x(O, `m`) }),
                                ],
                              }),
                            ],
                          }),
                          (0, j.jsxs)(`div`, {
                            className: `grid h-4 grid-cols-3 gap-2`,
                            dir: `ltr`,
                            children: [
                              (0, j.jsx)(Q, {
                                label: `t`,
                                value: s,
                                ariaLabel: S(g, s),
                              }),
                              (0, j.jsx)(Q, {
                                label: `x`,
                                value: l,
                                ariaLabel: S(v, l),
                              }),
                              (0, j.jsx)(Q, {
                                label: `v`,
                                value: u,
                                ariaLabel: S(y, u),
                                valueDirection: n.velocityDefined
                                  ? `ltr`
                                  : `auto`,
                                color: r,
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, j.jsx)(`div`, {
                        className: `flex h-4 shrink-0 items-center justify-end text-xs`,
                        children: (0, j.jsx)(t, {
                          id: `learningBlock.velocityAsSlope.dragPositionPoints`,
                          defaultMessage: `Drag position points`,
                        }),
                      }),
                      (0, j.jsx)($, {
                        points: o,
                        positionSeries: d,
                        velocitySeries: f,
                        velocityCornerPoints: p,
                        motion: n,
                        onDragPoint: m,
                      }),
                    ],
                  });
                },
              },
              u,
            ),
          }),
        });
      }));
  }))();
}
ue();
export {
  se as VelocityAsSlopeCaption,
  Z as VelocityAsSlopeGraphControls,
  le as VelocityAsSlopeGraphVisualization,
};
//# sourceMappingURL=visualization-2ff89a8c1f55.js.map
