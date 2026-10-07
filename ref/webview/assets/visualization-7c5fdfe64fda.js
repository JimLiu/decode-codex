import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ein as t,
  Nin as n,
  Oin as r,
  Rin as i,
  cfn as a,
  eln as o,
} from "./app-shared-122c56612a72.js";
import { n as s, s as c } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as l,
  n as u,
  r as d,
  t as f,
} from "./control-panel-8a714d48e044.js";
import { n as p, r as m, t as h } from "./input-selector-group-55b516b8b3e2.js";
import { i as g, r as _ } from "./learning-block-stroke-9948196f3e51.js";
import { n as v, t as y } from "./use-learning-block-drag-fe2770a378b9.js";
import { n as b, t as x } from "./learning-block-image-icon-22e99e57012f.js";
import { n as S, t as C } from "./type-afd9de5814d9.js";
var w;
function T() {
  return (T = e(() => {
    w =
      `` +
      new URL(`image-icon-sun-v1@3x-247493303808.webp?as=url`, import.meta.url)
        .href;
  }))();
}
var E;
function D() {
  return (D = e(() => {
    (T(), (E = { sun: { colorMode: `semantic`, source: w } }));
  }))();
}
var O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (C(),
      (O = S.parameters.latitude_degrees),
      (k = 23.5),
      (A = (e) => (e * Math.PI) / 180),
      (j = (e, t, n) => Math.min(Math.max(e, t), n)),
      (M = (e) => (Number.isFinite(e) ? ((e % 360) + 360) % 360 : 0)),
      (N = (e) => {
        let t = M(e);
        return t <= 4 || t >= 356
          ? `June solstice`
          : Math.abs(t - 90) < 1e-6
            ? `September equinox`
            : Math.abs(t - 180) <= 4
              ? `December solstice`
              : Math.abs(t - 270) < 1e-6
                ? `March equinox`
                : t < 90
                  ? `June to September`
                  : t < 180
                    ? `September to December`
                    : t < 270
                      ? `December to March`
                      : `March to June`;
      }),
      (P = (e) => {
        let t = e.latitude_degrees,
          n =
            typeof t == `number` && Number.isFinite(t)
              ? j(t, O.min, O.max)
              : O.defaultValue,
          r = M(e.orbit_degrees ?? 0),
          i = k * Math.cos(A(r)),
          a = 90 - Math.abs(n - i),
          o = -Math.tan(A(n)) * Math.tan(A(i));
        return {
          latitude_degrees: n,
          orbit_degrees: r,
          declination_degrees: i,
          solar_angle_degrees: a,
          daylight_hours:
            o <= -1 ? 24 : o >= 1 ? 0 : (24 * Math.acos(o)) / Math.PI,
          season: N(r),
        };
      }));
  }))();
}
var I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (c(),
      (I = a()),
      r(),
      l(),
      m(),
      y(),
      b(),
      g(),
      C(),
      D(),
      F(),
      (L = o()),
      (R = { width: 360, height: 190 }),
      (z = { cx: 180, cy: 95, radius: 70 }),
      (B = 15),
      (V = Math.sin((23.5 * Math.PI) / 180)),
      (H = -Math.cos((23.5 * Math.PI) / 180)),
      (U = S.parameters.latitude_degrees),
      (W = (e) => {
        let t = (e * Math.PI) / 180;
        return {
          x: z.cx - z.radius * Math.cos(t),
          y: z.cy + z.radius * Math.sin(t),
        };
      }),
      (G = (e, t, n = 1) =>
        e.formatNumber(t, {
          maximumFractionDigits: n,
          minimumFractionDigits: 0,
          useGrouping: !1,
        })),
      (K = (e, t) =>
        Math.abs(t) < 0.05
          ? e.formatMessage({
              id: `learningBlock.seasonsSolarAngle.equator`,
              defaultMessage: `Equator`,
            })
          : e.formatMessage(
              {
                id: `learningBlock.seasonsSolarAngle.latitudeValue`,
                defaultMessage: `{degrees}° {direction, select, north {N} south {S} other {}}`,
              },
              {
                degrees: G(e, Math.abs(t)),
                direction: t > 0 ? `north` : `south`,
              },
            )),
      (q = (e, n) => {
        let r = {
          "June solstice": t({
            id: `learningBlock.seasonsSolarAngle.season.june`,
            defaultMessage: `June solstice`,
          }),
          "September equinox": t({
            id: `learningBlock.seasonsSolarAngle.season.september`,
            defaultMessage: `September equinox`,
          }),
          "December solstice": t({
            id: `learningBlock.seasonsSolarAngle.season.december`,
            defaultMessage: `December solstice`,
          }),
          "March equinox": t({
            id: `learningBlock.seasonsSolarAngle.season.march`,
            defaultMessage: `March equinox`,
          }),
          "June to September": t({
            id: `learningBlock.seasonsSolarAngle.season.juneSeptember`,
            defaultMessage: `June → September`,
          }),
          "September to December": t({
            id: `learningBlock.seasonsSolarAngle.season.septemberDecember`,
            defaultMessage: `September → December`,
          }),
          "December to March": t({
            id: `learningBlock.seasonsSolarAngle.season.decemberMarch`,
            defaultMessage: `December → March`,
          }),
          "March to June": t({
            id: `learningBlock.seasonsSolarAngle.season.marchJune`,
            defaultMessage: `March → June`,
          }),
        }[n];
        return e.formatMessage({
          ...r,
          description: `Current orbital interval in the seasons visualization.`,
        });
      }),
      (J = ({
        x: e,
        y: t,
        clipId: n,
        active: r = !1,
        latitude: i = 0,
        daylight: a = 12,
      }) => {
        let o = z.cx - e,
          s = z.cy - t,
          c = (Math.atan2(s, o) * 180) / Math.PI,
          l = Math.sin((i * Math.PI) / 180) * B * 0.62,
          u = e + V * l,
          d = t + H * l,
          f = Math.max(4.5, B * 0.82 * Math.cos((i * Math.PI) / 180)),
          p = -H,
          m = V,
          h = (a / 24) * f * 2,
          g = o * p + s * m >= 0,
          v = g ? f - h : -f,
          y = g ? f : -f + h;
        return (0, L.jsxs)(`g`, {
          opacity: r ? 1 : 0.74,
          children: [
            (0, L.jsx)(`defs`, {
              children: (0, L.jsx)(`clipPath`, {
                id: n,
                children: (0, L.jsx)(`circle`, { cx: e, cy: t, r: B }),
              }),
            }),
            (0, L.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: B,
              fill: `var(--learning-block-color-secondary)`,
            }),
            (0, L.jsx)(`g`, {
              clipPath: `url(#${n})`,
              transform: `rotate(${c} ${e} ${t})`,
              children: (0, L.jsx)(`rect`, {
                x: e,
                y: t - B,
                width: B,
                height: 30,
                fill: `var(--learning-block-accent-surface)`,
                opacity: 0.9,
              }),
            }),
            (0, L.jsx)(`circle`, {
              cx: e,
              cy: t,
              r: B,
              fill: `none`,
              stroke: r
                ? `var(--learning-block-accent)`
                : `var(--border-heavy)`,
              strokeWidth: r ? 2.2 : 1.1,
            }),
            (0, L.jsx)(_, {
              from: { x: e - V * 20, y: t - H * 20 },
              to: { x: e + V * 20, y: t + H * 20 },
              variant: `solidNeutral`,
              strokeWidth: 1.4,
            }),
            (0, L.jsx)(`circle`, {
              cx: e + V * 20,
              cy: t + H * 20,
              r: 2.2,
              fill: `var(--learning-block-accent)`,
            }),
            r
              ? (0, L.jsxs)(L.Fragment, {
                  children: [
                    (0, L.jsx)(_, {
                      from: { x: u - p * f, y: d - m * f },
                      to: { x: u + p * f, y: d + m * f },
                      variant: `solidNeutral`,
                      color: `var(--learning-block-visualization-surface, var(--bg-primary))`,
                      strokeWidth: 2.4,
                    }),
                    h > 0
                      ? (0, L.jsx)(_, {
                          from: { x: u + p * v, y: d + m * v },
                          to: { x: u + p * y, y: d + m * y },
                          variant: `solidAccent`,
                          strokeWidth: 2.4,
                        })
                      : null,
                  ],
                })
              : null,
          ],
        });
      }),
      (Y = ({ angle: e, night: t = !1 }) => {
        let n = (Math.max(16, Math.min(86, e)) * Math.PI) / 180,
          r = Math.cos(n),
          i = Math.sin(n),
          a = -i,
          o = r,
          s = 8 / i;
        return (0, L.jsxs)(`svg`, {
          "aria-hidden": `true`,
          viewBox: `0 0 180 60`,
          className: `block h-[44px] w-full sm:h-[52px]`,
          preserveAspectRatio: `xMidYMid meet`,
          children: [
            (0, L.jsx)(_, {
              from: { x: 24, y: 44 },
              to: { x: 164, y: 44 },
              variant: `solidNeutral`,
              strokeWidth: 1.5,
              opacity: t ? 0.38 : 0.6,
            }),
            t
              ? (0, L.jsxs)(L.Fragment, {
                  children: [
                    (0, L.jsx)(`circle`, {
                      cx: 112,
                      cy: 54,
                      r: 5,
                      fill: `var(--learning-block-accent-surface)`,
                      stroke: `var(--learning-block-accent)`,
                      strokeWidth: 1.5,
                    }),
                    (0, L.jsx)(_, {
                      from: { x: 99, y: 54 },
                      to: { x: 104, y: 54 },
                      variant: `solidAccent`,
                      strokeWidth: 1.5,
                    }),
                    (0, L.jsx)(_, {
                      from: { x: 120, y: 54 },
                      to: { x: 125, y: 54 },
                      variant: `solidAccent`,
                      strokeWidth: 1.5,
                    }),
                  ],
                })
              : (0, L.jsxs)(L.Fragment, {
                  children: [
                    [-8, 0, 8].map((e) => {
                      let t = 112 - r * 37 + a * e,
                        n = 44 - i * 37 + o * e,
                        s = 112 - e / i;
                      return (0, L.jsx)(
                        _,
                        {
                          from: { x: t, y: n },
                          to: { x: s, y: 44 },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 2,
                        },
                        e,
                      );
                    }),
                    (0, L.jsx)(_, {
                      from: { x: 112 - s, y: 44 },
                      to: { x: 112 + s, y: 44 },
                      variant: `solidAccent`,
                      strokeWidth: 4.5,
                    }),
                  ],
                }),
          ],
        });
      }),
      (X = ({ values: e, setValues: t, presentationMode: r }) => {
        let a = i(),
          o = (0, I.useId)().replace(/:/g, ``),
          c = P(e),
          l = r === `thumbnail`,
          u = W(c.orbit_degrees),
          d = (0, I.useRef)(null),
          [f, p] = (0, I.useState)(!1),
          m = (e) =>
            t(
              (t) => ({ ...t, orbit_degrees: M(e) }),
              s.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT,
            ),
          h = v({
            elementRef: d,
            disabled: l,
            shouldThrottle: () => !1,
            onDrag: ({ clientX: e, clientY: t, bounds: n }) => {
              let r = ((e - n.left) / n.width) * R.width,
                i = ((t - n.top) / n.height) * R.height,
                a = (Math.atan2(i - z.cy, -(r - z.cx)) * 180) / Math.PI;
              m(a);
            },
          }),
          g = (e) => {
            let t = {
              ArrowRight: 5,
              ArrowUp: 5,
              ArrowLeft: -5,
              ArrowDown: -5,
              PageUp: 90,
              PageDown: -90,
              Home: -c.orbit_degrees,
              End: 359 - c.orbit_degrees,
            };
            e.key in t && (e.preventDefault(), m(c.orbit_degrees + t[e.key]));
          },
          y = q(a, c.season),
          b = K(a, c.latitude_degrees),
          S = G(a, c.solar_angle_degrees),
          C = G(a, c.daylight_hours),
          w = c.solar_angle_degrees <= 0,
          T = a.formatMessage(
            {
              id: `learningBlock.seasonsSolarAngle.visualAria`,
              defaultMessage: `Earth seasons diagram. At {season}, the selected latitude {latitude} has a midday solar elevation of {angleCount, plural, one {{angle} degree} other {{angle} degrees}} and about {hoursCount, plural, one {{hours} hour} other {{hours} hours}} of daylight. Earth's axis keeps the same 23.5-degree direction around the orbit.`,
            },
            {
              season: y,
              latitude: b,
              angle: S,
              angleCount: c.solar_angle_degrees,
              hours: C,
              hoursCount: c.daylight_hours,
            },
          ),
          D = a.formatMessage(
            {
              id: `learningBlock.seasonsSolarAngle.earthControlAria`,
              defaultMessage: `Earth orbital position, {season}`,
            },
            { season: y },
          );
        if (l) {
          let e = { cx: 48, cy: 40, radius: 25 },
            t = (c.orbit_degrees * Math.PI) / 180,
            n = {
              x: e.cx - e.radius * Math.cos(t),
              y: e.cy + e.radius * Math.sin(t),
            },
            r = n.x - e.cx,
            i = n.y - e.cy,
            a = Math.hypot(r, i),
            o = r / a,
            s = i / a,
            l = -s,
            u = o;
          return (0, L.jsx)(`div`, {
            className: `flex h-full w-full items-center justify-center p-1`,
            children: (0, L.jsxs)(`svg`, {
              role: `img`,
              "aria-label": T,
              viewBox: `0 0 96 80`,
              className: `h-full w-full`,
              preserveAspectRatio: `xMidYMid meet`,
              children: [
                (0, L.jsx)(`circle`, {
                  cx: e.cx,
                  cy: e.cy,
                  r: e.radius,
                  fill: `none`,
                  stroke: `var(--learning-block-color-primary)`,
                  strokeWidth: 2.2,
                  strokeDasharray: `4 3`,
                  opacity: 0.85,
                }),
                (0, L.jsx)(`circle`, {
                  cx: e.cx,
                  cy: e.cy,
                  r: 8,
                  fill: `var(--learning-block-accent-surface)`,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: 1.8,
                }),
                [-3.5, 0, 3.5].map((t) =>
                  (0, L.jsx)(
                    _,
                    {
                      from: {
                        x: e.cx + o * 11 + l * t,
                        y: e.cy + s * 11 + u * t,
                      },
                      to: { x: n.x - o * 10 + l * t, y: n.y - s * 10 + u * t },
                      variant: `roundedArrowAccent`,
                      strokeWidth: 1.8,
                    },
                    t,
                  ),
                ),
                (0, L.jsx)(`circle`, {
                  cx: n.x,
                  cy: n.y,
                  r: 9,
                  fill: `var(--learning-block-color-secondary)`,
                  stroke: `var(--learning-block-accent)`,
                  strokeWidth: 1.7,
                }),
                (0, L.jsx)(_, {
                  from: { x: n.x - V * 13, y: n.y - H * 13 },
                  to: { x: n.x + V * 13, y: n.y + H * 13 },
                  variant: `solidNeutral`,
                  strokeWidth: 1.6,
                }),
                (0, L.jsx)(`circle`, {
                  cx: n.x + V * 13,
                  cy: n.y + H * 13,
                  r: 2,
                  fill: `var(--learning-block-accent)`,
                }),
              ],
            }),
          });
        }
        let O = u.x - z.cx,
          k = u.y - z.cy,
          A = Math.hypot(O, k),
          j = O / A,
          N = k / A,
          F = -N,
          B = j,
          U = (c.daylight_hours / 24) * 100;
        return (0, L.jsxs)(`div`, {
          "data-learning-block-wide-width": `44rem`,
          className: `text-token-text-primary mx-auto flex min-h-[332px] w-full max-w-[720px] flex-col px-6 pb-4 sm:pb-2`,
          children: [
            (0, L.jsx)(`div`, {
              className: `text-token-text-secondary mb-1 text-center text-xs`,
              children: (0, L.jsx)(n, {
                id: `learningBlock.seasonsSolarAngle.dragInstruction`,
                defaultMessage: `Drag Earth · its 23.5° axis stays fixed`,
              }),
            }),
            (0, L.jsxs)(`div`, {
              className: `relative mx-auto aspect-[360/190] w-full max-w-[480px]`,
              children: [
                (0, L.jsxs)(`svg`, {
                  ref: d,
                  role: `group`,
                  "aria-label": T,
                  viewBox: `0 0 ${R.width} ${R.height}`,
                  className: `block h-full w-full`,
                  onPointerMove: h.handlePointerMove,
                  onPointerUp: h.handlePointerEnd,
                  onPointerCancel: h.handlePointerEnd,
                  children: [
                    (0, L.jsx)(`circle`, {
                      cx: z.cx,
                      cy: z.cy,
                      r: z.radius,
                      fill: `none`,
                      stroke: `var(--learning-block-color-primary)`,
                      strokeWidth: 2,
                      strokeDasharray: `6 4`,
                      opacity: 0.68,
                    }),
                    [0, 90, 180, 270].map((e) => {
                      let t = W(e);
                      return (0, L.jsx)(
                        J,
                        { x: t.x, y: t.y, clipId: `${o}-reference-${e}` },
                        e,
                      );
                    }),
                    (0, L.jsx)(x, {
                      asset: E.sun,
                      height: 64,
                      width: 64,
                      x: z.cx - 32,
                      y: z.cy - 32,
                    }),
                    [-6, 0, 6].map((e) =>
                      (0, L.jsx)(
                        _,
                        {
                          from: {
                            x: z.cx + j * 33 + F * e,
                            y: z.cy + N * 33 + B * e,
                          },
                          to: {
                            x: u.x - j * 19 + F * e,
                            y: u.y - N * 19 + B * e,
                          },
                          variant: `roundedArrowAccent`,
                          strokeWidth: 1.8,
                        },
                        e,
                      ),
                    ),
                    (0, L.jsxs)(`g`, {
                      role: `slider`,
                      tabIndex: 0,
                      "aria-label": D,
                      "aria-valuemin": 0,
                      "aria-valuemax": 359,
                      "aria-valuenow": Math.round(c.orbit_degrees),
                      "aria-valuetext": y,
                      className: `cursor-grab outline-none active:cursor-grabbing`,
                      onPointerDown: (e) => h.startDrag(`earth`, e),
                      onKeyDown: g,
                      onFocus: () => p(!0),
                      onBlur: () => p(!1),
                      children: [
                        (0, L.jsx)(J, {
                          x: u.x,
                          y: u.y,
                          clipId: `${o}-active`,
                          active: !0,
                          latitude: c.latitude_degrees,
                          daylight: c.daylight_hours,
                        }),
                        (0, L.jsx)(`circle`, {
                          cx: u.x,
                          cy: u.y,
                          r: 24,
                          fill: `transparent`,
                        }),
                        f
                          ? (0, L.jsx)(`circle`, {
                              cx: u.x,
                              cy: u.y,
                              r: 25,
                              fill: `none`,
                              stroke: `var(--learning-block-accent)`,
                              strokeWidth: 1.6,
                              strokeDasharray: `3 2`,
                            })
                          : null,
                      ],
                    }),
                  ],
                }),
                (0, L.jsxs)(`div`, {
                  className: `pointer-events-none absolute inset-0 text-xs font-semibold`,
                  children: [
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary absolute top-0 right-0 w-[40%] text-right`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.seasonsSolarAngle.marchCompact`,
                        defaultMessage: `Mar · equinox`,
                      }),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary absolute top-1/2 left-0 w-[27%] -translate-y-1/2 text-left sm:w-[23%]`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.seasonsSolarAngle.juneCompact`,
                        defaultMessage: `Jun · solstice`,
                      }),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary absolute top-1/2 right-0 w-[27%] -translate-y-1/2 text-right sm:w-[23%]`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.seasonsSolarAngle.decemberCompact`,
                        defaultMessage: `Dec · solstice`,
                      }),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-secondary absolute bottom-0 left-0 w-[40%] text-left`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.seasonsSolarAngle.septemberCompact`,
                        defaultMessage: `Sep · equinox`,
                      }),
                    }),
                    (0, L.jsx)(`span`, {
                      className: `text-token-text-primary absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center`,
                      "aria-hidden": `true`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.seasonsSolarAngle.sun`,
                        defaultMessage: `Sun`,
                      }),
                    }),
                  ],
                }),
              ],
            }),
            (0, L.jsxs)(`div`, {
              className: `mx-auto grid w-full max-w-[480px] grid-cols-2 gap-3 sm:gap-6`,
              children: [
                (0, L.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, L.jsx)(Y, { angle: 78 }),
                    (0, L.jsx)(`div`, {
                      className: `text-token-text-secondary text-center text-xs font-semibold`,
                      children: (0, L.jsx)(n, {
                        id: `learningBlock.seasonsSolarAngle.highAngle`,
                        defaultMessage: `High angle · concentrated`,
                      }),
                    }),
                  ],
                }),
                (0, L.jsxs)(`div`, {
                  className: `min-w-0`,
                  children: [
                    (0, L.jsx)(Y, { angle: c.solar_angle_degrees, night: w }),
                    (0, L.jsx)(`div`, {
                      className: `text-token-text-secondary text-center text-xs font-semibold`,
                      children: w
                        ? (0, L.jsx)(n, {
                            id: `learningBlock.seasonsSolarAngle.belowHorizon`,
                            defaultMessage: `Sun below horizon`,
                          })
                        : (0, L.jsx)(n, {
                            id: `learningBlock.seasonsSolarAngle.selectedAngle`,
                            defaultMessage: `{angle}° · {kind, select, high {concentrated} low {spread out} other {sunlight}}`,
                            values: {
                              angle: S,
                              kind:
                                c.solar_angle_degrees >= 55 ? `high` : `low`,
                            },
                          }),
                    }),
                  ],
                }),
              ],
            }),
            (0, L.jsxs)(`div`, {
              className: `mx-auto mt-2 flex w-full max-w-[480px] items-center gap-2`,
              children: [
                (0, L.jsx)(`span`, {
                  className: `text-token-text-secondary min-w-0 text-xs font-semibold`,
                  children: (0, L.jsx)(n, {
                    id: `learningBlock.seasonsSolarAngle.daylightLabel`,
                    defaultMessage: `Daylight · {latitude}`,
                    values: { latitude: b },
                  }),
                }),
                (0, L.jsx)(`div`, {
                  className: `bg-token-bg-tertiary relative h-2 min-w-12 flex-1 overflow-hidden rounded-full`,
                  children:
                    U > 0
                      ? (0, L.jsx)(`span`, {
                          className: `absolute inset-y-0 left-0 rounded-full bg-[var(--learning-block-accent)]`,
                          style: { width: `${U}%` },
                        })
                      : null,
                }),
              ],
            }),
          ],
        });
      }),
      (Z = ({ values: e, setValues: t }) => {
        let r = i(),
          a = P(e),
          o = r.formatMessage({
            id: `learningBlock.seasonsSolarAngle.latitudeControl`,
            defaultMessage: `Latitude`,
          }),
          s = r.formatMessage({
            id: `learningBlock.seasonsSolarAngle.latitudeAria`,
            defaultMessage: `Example latitude`,
          });
        return (0, L.jsx)(d, {
          screenReaderContent: (0, L.jsx)(n, {
            id: `learningBlock.seasonsSolarAngle.controlsDescription`,
            defaultMessage: `Change latitude to compare solar elevation and daylight from the Southern Hemisphere through the equator to the Northern Hemisphere. Drag Earth or use its arrow keys to change the time of year; Page Up and Page Down jump between solstices and equinoxes.`,
          }),
          children: (0, L.jsx)(h, {
            inputs: [
              p(`latitude_degrees`, { min: U.min, max: U.max, step: 1 }, e, t, {
                value: a.latitude_degrees,
                variable: o,
                variableFormat: `text`,
                unit: `°`,
                ariaLabel: s,
                ariaValueText: K(r, a.latitude_degrees),
              }),
            ],
          }),
        });
      }),
      (Q = ({ values: e }) => {
        let n = i(),
          r = P(e),
          a = q(n, r.season),
          o = K(n, r.latitude_degrees),
          s =
            Math.abs(r.declination_degrees) < 1e-6
              ? n.formatMessage({
                  id: `learningBlock.seasonsSolarAngle.caption.equal`,
                  defaultMessage: `neither favored`,
                })
              : r.declination_degrees > 0
                ? n.formatMessage({
                    id: `learningBlock.seasonsSolarAngle.caption.north`,
                    defaultMessage: `north toward Sun`,
                  })
                : n.formatMessage({
                    id: `learningBlock.seasonsSolarAngle.caption.south`,
                    defaultMessage: `south toward Sun`,
                  }),
          c = r.solar_angle_degrees <= 0;
        return (0, L.jsx)(f, {
          children: (0, L.jsx)(u, {
            children: n.formatMessage(
              t(
                c
                  ? {
                      id: `learningBlock.seasonsSolarAngle.captionNight`,
                      defaultMessage: `{season} · {latitude}: Sun below horizon, {hours} h daylight · {hemisphere}`,
                    }
                  : {
                      id: `learningBlock.seasonsSolarAngle.caption`,
                      defaultMessage: `{season} · {latitude}: {angle}° Sun, {hours} h daylight · {hemisphere}`,
                    },
              ),
              {
                season: a,
                latitude: o,
                angle: G(n, r.solar_angle_degrees),
                hours: G(n, r.daylight_hours),
                hemisphere: s,
              },
            ),
          }),
        });
      }));
  }))();
}
$();
export { Q as SeasonsCaption, Z as SeasonsControls, X as SeasonsVisualization };
//# sourceMappingURL=visualization-7c5fdfe64fda.js.map
