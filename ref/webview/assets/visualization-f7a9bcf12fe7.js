import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./learning-block-time-loop-b6cb74cababb.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import { n as l, t as u } from "./learning-block-katex-c3eca68090f3.js";
import {
  a as d,
  c as f,
  i as p,
  l as m,
  n as h,
  o as g,
  s as _,
  t as v,
} from "./model-eb52e6c3fc55.js";
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (c(),
      (y = r()),
      t(),
      l(),
      a(),
      g(),
      (b = i()),
      (x = 14),
      (S = 0.04),
      (C = 1e-6),
      (w = `var(--learning-block-color-primary)`),
      (T = `var(--learning-block-color-secondary)`),
      (E = `var(--border-heavy)`),
      (D = [`0`, `π/4`, `π/2`, `3π/4`, `π`, `5π/4`, `3π/2`, `7π/4`]),
      (O = (e, t) =>
        e.formatNumber(Object.is(t, -0) ? 0 : t, {
          maximumFractionDigits: 2,
          useGrouping: !1,
        })),
      (k = (e, t) => {
        let n = Math.round((t / Math.PI) * 4);
        return Math.abs(t - (n * Math.PI) / 4) < C
          ? ([
              `0`,
              `\\frac{\\pi}{4}`,
              `\\frac{\\pi}{2}`,
              `\\frac{3\\pi}{4}`,
              `\\pi`,
              `\\frac{5\\pi}{4}`,
              `\\frac{3\\pi}{2}`,
              `\\frac{7\\pi}{4}`,
              `2\\pi`,
            ][n] ?? O(e, t))
          : O(e, t);
      }),
      (A = (e, t) => `${t < -1e-6 ? `-` : `+`}${O(e, Math.abs(t))}`),
      (j = (e, t, n, r = v) => {
        let i = _(r),
          a = p(t, n, r);
        if (!i?.trigonometricFunction) return `r=${O(e, a)}`;
        let o = i.trigonometricFunction,
          s = i.angularFrequency,
          c = p(t, 0, r),
          l = p(t, Math.PI / s, r),
          u = p(t, Math.PI / (2 * s), r),
          d = o === `sin` ? c : (c + l) / 2,
          f = o === `sin` ? u - d : c - d,
          m = Math.abs(Math.abs(f) - 1) < C ? `` : O(e, Math.abs(f)),
          h = f * (o === `sin` ? Math.sin(s * n) : Math.cos(s * n));
        return `r=${O(e, d)}${f < -1e-6 ? `-` : `+`}${m}\\${o}\\left(${k(e, s * n)}\\right)=${O(e, d)}${A(e, h)}=${O(e, a)}`;
      }),
      (M = (e) =>
        e
          .filter(
            (e) => Number.isFinite(e.polar.x) && Number.isFinite(e.polar.y),
          )
          .map(
            (e, t) =>
              `${t === 0 ? `M` : `L`}${e.polar.x.toFixed(4)} ${(-e.polar.y).toFixed(4)}`,
          )
          .join(` `)),
      (N = ({
        content: e,
        isThumbnail: t,
        progress: r,
        samples: i,
        values: a,
      }) => {
        let o = n(),
          s = t ? 1 : f(r),
          { current: c, samples: l } = d(i, a, s, e),
          p = Math.max(
            0,
            ...i.map((e) =>
              Number.isFinite(e.radius) ? Math.abs(e.radius) : 0,
            ),
          ),
          m = Math.max(3, Math.min(8, Math.ceil(p))),
          h = m + 0.68,
          g = Array.from({ length: m }, (e, t) => t + 1),
          _ = Math.round(c.angle * 100) / 100,
          v = O(o, c.radius),
          y = o.formatMessage(
            {
              id: `learningBlock.polarCurves.polarDescription`,
              defaultMessage: `Polar curve at angle {angle, plural, one {# radian} other {# radians}} with radius {radius}. The highlighted point traces the current polar position.`,
            },
            { angle: _, radius: v },
          );
        return (0, b.jsxs)(`div`, {
          className: `relative flex h-full w-full flex-col`,
          children: [
            t
              ? null
              : (0, b.jsx)(`div`, {
                  "aria-live": `off`,
                  className: `text-token-text-primary flex h-12 shrink-0 items-center justify-center px-2`,
                  children: (0, b.jsx)(u, {
                    className: `text-base`,
                    latex: j(o, a, c.angle, e),
                  }),
                }),
            (0, b.jsxs)(`svg`, {
              "aria-label": y,
              className: `min-h-0 w-full flex-1 overflow-visible`,
              preserveAspectRatio: `xMidYMid meet`,
              role: `img`,
              viewBox: `${-h} ${-h} ${h * 2} ${h * 2}`,
              children: [
                (0, b.jsxs)(`g`, {
                  "aria-hidden": `true`,
                  children: [
                    g.map((e) =>
                      (0, b.jsx)(
                        `circle`,
                        {
                          cx: 0,
                          cy: 0,
                          "data-polar-ring": e,
                          fill: `none`,
                          opacity: 0.28,
                          r: e,
                          stroke: E,
                          strokeWidth: 1,
                          vectorEffect: `non-scaling-stroke`,
                        },
                        `ring-${e}`,
                      ),
                    ),
                    D.map((e, n) => {
                      let r = (n * Math.PI) / 4,
                        i = Math.cos(r),
                        a = -Math.sin(r),
                        o = m + 0.28;
                      return (0, b.jsxs)(
                        `g`,
                        {
                          children: [
                            (0, b.jsx)(`line`, {
                              "data-polar-ray": e,
                              opacity: 0.26,
                              stroke: E,
                              strokeWidth: 1,
                              vectorEffect: `non-scaling-stroke`,
                              x1: 0,
                              x2: i * m,
                              y1: 0,
                              y2: a * m,
                            }),
                            t
                              ? null
                              : (0, b.jsx)(`text`, {
                                  "data-polar-angle-label": e,
                                  dominantBaseline: `middle`,
                                  fill: `var(--text-secondary)`,
                                  fontSize: 0.19,
                                  textAnchor: `middle`,
                                  x: i * o,
                                  y: a * o,
                                  children: e,
                                }),
                          ],
                        },
                        e,
                      );
                    }),
                    t
                      ? null
                      : g.map((e) =>
                          (0, b.jsx)(
                            `text`,
                            {
                              "data-polar-radius-label": e,
                              fill: `var(--text-secondary)`,
                              fontSize: 0.16,
                              textAnchor: `middle`,
                              x: e,
                              y: 0.2,
                              children: O(o, e),
                            },
                            `radius-label-${e}`,
                          ),
                        ),
                  ],
                }),
                (0, b.jsx)(`path`, {
                  d: M(i),
                  fill: `none`,
                  opacity: 0.24,
                  stroke: w,
                  strokeWidth: 1.4,
                  vectorEffect: `non-scaling-stroke`,
                }),
                (0, b.jsx)(`path`, {
                  d: M(l),
                  fill: `none`,
                  stroke: w,
                  strokeLinecap: `round`,
                  strokeLinejoin: `round`,
                  strokeWidth: 2.8,
                  vectorEffect: `non-scaling-stroke`,
                }),
                t
                  ? null
                  : (0, b.jsxs)(b.Fragment, {
                      children: [
                        (0, b.jsx)(`line`, {
                          stroke: T,
                          strokeWidth: 1.5,
                          vectorEffect: `non-scaling-stroke`,
                          x1: 0,
                          x2: c.polar.x,
                          y1: 0,
                          y2: -c.polar.y,
                        }),
                        (0, b.jsx)(`circle`, {
                          cx: c.polar.x,
                          cy: -c.polar.y,
                          fill: T,
                          r: 0.09,
                          stroke: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                          strokeWidth: 0.035,
                        }),
                      ],
                    }),
              ],
            }),
          ],
        });
      }),
      (P = ({ content: e, values: t, presentationMode: r, setContent: i }) => {
        "use forget";
        let a = n(),
          c = m(t),
          l = e.trim() || `r=1+2\\cos(\\theta)`,
          u = (0, y.useMemo)(() => _(l), [l]),
          d = u ? l : v,
          f = (0, y.useMemo)(() => h(c, void 0, d), [d, c.amplitude, c.offset]),
          p = r === `thumbnail`;
        if (
          ((0, y.useEffect)(() => {
            u || p || i(v, s.CHATGPT_MATH_BLOCK_EDIT_TYPE_ENTER_COMMIT);
          }, [p, u, i]),
          p)
        )
          return (0, b.jsx)(`div`, {
            className: `text-token-text-primary h-full w-full`,
            children: (0, b.jsx)(N, {
              content: d,
              isThumbnail: !0,
              progress: 1,
              samples: f,
              values: c,
            }),
          });
        let g = a.formatMessage({
          id: `learningBlock.polarCurves.timelineDescription`,
          defaultMessage: `Animated polar curve playback`,
        });
        return (0, b.jsx)(`div`, {
          className: `text-token-text-primary h-[360px] w-full`,
          children: (0, b.jsx)(o, {
            ariaLabel: g,
            durationSeconds: x,
            endPauseSeconds: 0.9,
            timeStepSeconds: S,
            children: ({ progress: e }) =>
              (0, b.jsx)(N, {
                content: d,
                isThumbnail: !1,
                progress: e,
                samples: f,
                values: c,
              }),
          }),
        });
      }));
  }))();
}
F();
export { P as PolarCurvesVisualization };
//# sourceMappingURL=visualization-f7a9bcf12fe7.js.map
