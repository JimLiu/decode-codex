import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Oin as t,
  Rin as n,
  cfn as r,
  eln as i,
} from "./app-shared-122c56612a72.js";
import { n as a, t as o } from "./linear-679e303fb101.js";
import { n as s, t as c } from "./learning-block-katex-c3eca68090f3.js";
import {
  a as l,
  i as u,
  r as d,
} from "./learning-block-stroke-9948196f3e51.js";
import {
  a as f,
  c as p,
  d as m,
  f as h,
  i as g,
  m as _,
  n as v,
  r as y,
  t as b,
  u as x,
} from "./learning-block-pointer-label-ef1d0378e54b.js";
import { n as S, t as C } from "./math-block-viewport-65322be98479.js";
var w, T, E, ee;
function D() {
  return (D = e(() => {
    ((w = { width: 360, height: 220, padding: 0 }),
      (T = { width: 360, height: 360, padding: 0 }),
      (E = { width: 280, height: 280, padding: 0 }),
      (ee = { width: 360, height: 360, padding: 0 }),
      w.width,
      w.height,
      w.padding);
  }))();
}
var O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  te,
  I,
  L,
  R,
  z,
  B,
  V,
  H,
  ne,
  re,
  U,
  ie,
  ae,
  oe,
  W,
  G,
  se,
  ce,
  le,
  ue,
  K;
function q() {
  return (q = e(() => {
    (x(),
      (O = (e, t, n) => Math.min(n, Math.max(t, e))),
      (k = 13),
      (A = k * 0.62),
      (j = 8),
      (M = 11),
      (N = 18),
      (P = 24),
      (F = 12),
      k * 0.62,
      (te = {
        fill: g,
        stroke: `var(--bg-primary)`,
        text: `var(--learning-block-tooltip-text)`,
        divider: `rgba(255, 255, 255, 0.82)`,
      }),
      (I = ({ active: e = !1, labelStyle: t } = {}) => te),
      (L = ({ colors: e, override: t }) => ({ ...e, ...t })),
      (R = (e) =>
        e === `interactive_pill` ||
        e === `derived_pill` ||
        e === `active_pill`),
      (z = ({ labelStyle: e }) =>
        e === `background_text`
          ? {
              fill: `var(--text-tertiary)`,
              stroke: `white`,
              className: `dark:stroke-black`,
              fontWeight: `600`,
            }
          : {
              fill: `var(--text-primary)`,
              stroke: `white`,
              className: `dark:stroke-black`,
              fontWeight: `700`,
            }),
      (B = (e, t = 0) => _(e) + t),
      (V = m),
      (H = ({ label: e, variableName: t }) =>
        t ? V(t) + V(e) + F * 2 + 14 + 1 : B(e)),
      (ne = (e) => e.length * A),
      (re = (e, t) =>
        e.x < t.x + t.width &&
        e.x + e.width > t.x &&
        e.y < t.y + t.height &&
        e.y + e.height > t.y),
      (U = (e, t) => {
        let n = e[t];
        if (n) {
          if (n.draggable === !0) return t;
          if (n.linkedPointIndex != null)
            return e[n.linkedPointIndex]?.draggable === !0
              ? n.linkedPointIndex
              : void 0;
        }
      }),
      (ie = (e, t) => {
        let n = e[t];
        return n
          ? n.active === !0 ||
              (n.linkedPointIndex != null &&
                e[n.linkedPointIndex]?.active === !0)
          : !1;
      }),
      (ae = ({
        from: e,
        to: t,
        label: n,
        labelStyle: r,
        placement: i = `auto`,
        offsetPx: a = M,
        canvasWidth: o,
        canvasHeight: s,
        canvasPadding: c,
        xScale: l,
        yToSvg: u,
      }) => {
        let d = l(e.x),
          f = u(e.y),
          p = l(t.x),
          m = u(t.y),
          h = Math.atan2(m - f, p - d),
          g = -Math.sin(h),
          _ = Math.cos(h);
        i === `left`
          ? ((g = -1), (_ = 0))
          : i === `right`
            ? ((g = 1), (_ = 0))
            : i === `above`
              ? ((g = 0), (_ = -1))
              : i === `below`
                ? ((g = 0), (_ = 1))
                : _ < 0 && ((g = -g), (_ = -_));
        let v = i === `auto` ? (h * 180) / Math.PI : 0;
        i === `auto` && (v > 90 ? (v -= 180) : v < -90 && (v += 180));
        let y = i === `left` ? `end` : i === `right` ? `start` : `middle`,
          b = i === `above` || i === `below` ? a + k / 2 : a,
          x = (d + p) / 2 + g * b,
          S = (f + m) / 2 + _ * b,
          C = ne(n),
          w =
            y === `middle` ? c + C / 2 + 2 : y === `start` ? c + 2 : c + C + 2,
          T =
            y === `middle`
              ? o - c - C / 2 - 2
              : y === `start`
                ? o - c - C - 2
                : o - c - 2;
        return {
          x: O(x, w, T),
          y: O(S, c + k, s - c - k),
          label: n,
          ...(r ? { labelStyle: r } : {}),
          rotation: v,
          textAnchor: y,
        };
      }),
      (oe = ({
        points: e,
        canvasWidth: t,
        canvasHeight: n,
        canvasPadding: r,
        xScale: i,
        yToSvg: a,
      }) => {
        let o = [];
        for (let [s, c] of e.entries()) {
          if (!c.label) continue;
          let l = c.labelPosition ?? `auto`,
            u = c.labelFontSize ?? k,
            d = u / k,
            f = H({ label: c.label, variableName: c.variableName }) * d,
            p = h(u),
            m = i(c.x),
            g = a(c.y),
            _ = m + j + f <= t - r,
            v = m - j - f >= r,
            y =
              l === `above` || l === `below`
                ? m - f / 2
                : l === `left`
                  ? m - j - f
                  : l === `right` || _ || !v
                    ? m + j
                    : m - j - f,
            b = O(y, r, t - r - f),
            x = (
              l === `above`
                ? [-(p + j), 0, p + j]
                : l === `below`
                  ? [p + j, 0, -(p + j)]
                  : [0, -(p + j), p + j]
            ).map((e) => ({
              x: b,
              y: O(g - p / 2 + e, r, n - r - p),
              width: f,
              height: p,
              label: c.label,
              ...(c.variableName ? { variableName: c.variableName } : {}),
            })),
            S = x.find((e) => o.every((t) => !re(e, t))) ?? x[0];
          o.push({
            ...S,
            ...(c.variableName ? { variableName: c.variableName } : {}),
            ...(c.labelFontSize ? { labelFontSize: c.labelFontSize } : {}),
            labelStyle: c.labelStyle,
            labelPillColorOverride: c.labelPillColorOverride,
            pointIndex: U(e, s),
            isDraggable: U(e, s) != null,
            isActive: ie(e, s),
          });
        }
        return o;
      }),
      (W = (e, t) => Math.abs(e.x - t.x) < 1e-9 && Math.abs(e.y - t.y) < 1e-9),
      (G = (e) => {
        let t = Math.PI * 2;
        return ((e % t) + t) % t;
      }),
      (se = ({ label: e, variableName: t }) =>
        e
          ? t
            ? { width: H({ label: e, variableName: t }), height: P }
            : { width: B(e), height: P }
          : { width: 0, height: 0 }),
      (ce = ({ labelAngle: e, label: t, variableName: n }) => {
        let r = se({ label: t, variableName: n });
        return (
          26 +
          ((Math.abs(Math.cos(e)) * r.width) / 2 +
            (Math.abs(Math.sin(e)) * r.height) / 2)
        );
      }),
      (le = ({ angle: e, segments: t }) => {
        let [n, r] = e.segmentIds,
          i = t.find((e) => e.id === n),
          a = t.find((e) => e.id === r);
        return !i || !a
          ? null
          : W(i.from, a.from)
            ? { vertex: i.from, firstEndpoint: i.to, secondEndpoint: a.to }
            : W(i.from, a.to)
              ? { vertex: i.from, firstEndpoint: i.to, secondEndpoint: a.from }
              : W(i.to, a.from)
                ? { vertex: i.to, firstEndpoint: i.from, secondEndpoint: a.to }
                : W(i.to, a.to)
                  ? {
                      vertex: i.to,
                      firstEndpoint: i.from,
                      secondEndpoint: a.from,
                    }
                  : null;
      }),
      (ue = ({
        angle: e,
        segments: t,
        xScale: n,
        yToSvg: r,
        activePointIndex: i = null,
      }) => {
        let a = le({ angle: e, segments: t });
        if (!a) return null;
        let { vertex: o, firstEndpoint: s, secondEndpoint: c } = a,
          l = n(o.x),
          u = r(o.y),
          d = Math.atan2(r(s.y) - u, n(s.x) - l),
          f = Math.atan2(r(c.y) - u, n(c.x) - l),
          p = d,
          m = G(f - d);
        e.direction === `counterclockwise`
          ? ((p = f), (m = G(d - f)))
          : e.direction === `clockwise`
            ? ((p = d), (m = G(f - d)))
            : m > Math.PI && ((p = f), (m = G(d - f)));
        let h = N,
          g = p + m,
          _ = l + Math.cos(p) * h,
          v = u + Math.sin(p) * h,
          y = l + Math.cos(g) * h,
          b = u + Math.sin(g) * h,
          x = p + m / 2,
          S =
            e.labelRadiusPx ??
            ce({ labelAngle: x, label: e.label, variableName: e.variableName });
        return {
          path: `M ${_} ${v} A ${h} ${h} 0 ${+(m > Math.PI)} 1 ${y} ${b}`,
          label: e.label,
          variableName: e.variableName,
          labelStyle: e.labelStyle,
          labelX: l + Math.cos(x) * S,
          labelY: u + Math.sin(x) * S,
          isActive: e.active === !0 || i === e.linkedPointIndex,
          labelTextAnchor: `middle`,
        };
      }),
      (K = ({
        points: e,
        segments: t,
        angles: n,
        annotations: r,
        canvasWidth: i,
        canvasHeight: a,
        canvasPadding: o,
        xScale: s,
        yToSvg: c,
        activePointIndex: l = null,
      }) => {
        let u = [],
          d = [],
          f = (n ?? []).flatMap((e) => {
            let n = ue({
              angle: e,
              segments: t,
              xScale: s,
              yToSvg: c,
              activePointIndex: l,
            });
            return n ? [n] : [];
          });
        for (let e of t)
          e.label &&
            u.push(
              ae({
                from: e.from,
                to: e.to,
                label: e.label,
                labelStyle: e.labelStyle,
                placement: e.labelPlacement,
                offsetPx: e.labelOffsetPx,
                canvasWidth: i,
                canvasHeight: a,
                canvasPadding: o,
                xScale: s,
                yToSvg: c,
              }),
            );
        for (let e of r ?? []) {
          if (e.kind === `frameLabel`) {
            let t = e.anchor ?? `top-center`,
              n = e.offsetPx ?? 12;
            u.push({
              x: t === `left-center` || t === `y-axis-top` ? o + n : i / 2,
              y:
                t === `bottom-center`
                  ? a - o - n
                  : t === `y-axis-top`
                    ? o + n
                    : t === `left-center`
                      ? a / 2
                      : o + n,
              label: e.label,
              ...(e.labelFormat ? { labelFormat: e.labelFormat } : {}),
              ...(e.labelStyle ? { labelStyle: e.labelStyle } : {}),
              textAnchor: `middle`,
              rotation: e.rotation ?? 0,
            });
            continue;
          }
          let t = c(e.y),
            n = e.offsetPx ?? M,
            r =
              e.anchor === `center`
                ? `middle`
                : e.anchor === `left`
                  ? `start`
                  : `end`;
          d.push({
            y: t,
            line: e.line ?? `solid`,
            label: {
              text: e.label,
              ...(e.labelFormat ? { format: e.labelFormat } : {}),
              ...(e.labelStyle ? { labelStyle: e.labelStyle } : {}),
              offsetPx: n,
              anchor:
                e.anchor === `center`
                  ? `middle`
                  : e.anchor === `left`
                    ? `left`
                    : `right`,
              textAnchor: r,
            },
          });
        }
        return {
          pointLabels: oe({
            points: e,
            canvasWidth: i,
            canvasHeight: a,
            canvasPadding: o,
            xScale: s,
            yToSvg: c,
          }),
          textLabels: u,
          horizontalGuides: d,
          angleMarks: f,
        };
      }));
  }))();
}
var J,
  Y,
  X,
  Z,
  de,
  fe,
  pe,
  me,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  Ce,
  we,
  Q,
  Te,
  Ee,
  De,
  $,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne;
function Pe() {
  return (Pe = e(() => {
    (o(),
      (J = r()),
      t(),
      s(),
      x(),
      D(),
      q(),
      C(),
      u(),
      (Y = i()),
      (X = 2),
      (Z = 9),
      (de = 1.21),
      (fe = 16),
      (pe = 16),
      (me = (e, t, n) =>
        t.ariaLabel ||
        e.formatMessage(
          {
            id: `learningBlock.mathBlockPlane.draggablePointAriaLabel`,
            defaultMessage: `Draggable point {point}. Use arrow keys to move the point.`,
          },
          { point: t.variableName || t.label || n + 1 },
        )),
      (he = {
        fill: `var(--bg-elevated-primary)`,
        stroke: `var(--border-heavy)`,
      }),
      (ge = (e) => {
        if (e.length === 0) return ``;
        let [t, ...n] = e;
        return `M ${t.x} ${t.y} ${n.map((e) => `L ${e.x} ${e.y}`).join(` `)} Z`;
      }),
      (_e = 4),
      (ve = 4),
      (ye = 8),
      (be = b),
      (xe = b),
      (Se = v),
      (Ce = y),
      (we = y),
      (Q = 24),
      (Te = (e) => Math.max(pe, e.length * Z * 0.75)),
      (Ee = (e, t = `middle`) =>
        t === `start` ? 0 : t === `end` ? -e : -e / 2),
      (De = (e, t, n) => {
        let r = e[t];
        if (!r) return !1;
        if (r.active === !0 || n === t) return !0;
        if (r.linkedPointIndex == null) return !1;
        let i = e[r.linkedPointIndex];
        return i ? i.active === !0 || n === r.linkedPointIndex : !1;
      }),
      ($ = ({
        label: e,
        variableName: t,
        width: n,
        height: r = Q,
        fontSize: i = k,
        colors: a,
      }) => {
        let o = t ? `${t} = ${e}` : e;
        return (0, Y.jsx)(`text`, {
          x: n / 2,
          y: r / 2 + -1,
          textAnchor: `middle`,
          dominantBaseline: `central`,
          alignmentBaseline: `central`,
          fontSize: i,
          fill: a.text,
          fontWeight: `600`,
          children: o,
        });
      }),
      (Oe = ({ label: e, textAnchor: t, labelStyle: n }) => {
        let r = Te(e),
          i = z({ labelStyle: n });
        return (0, Y.jsx)(`foreignObject`, {
          x: Ee(r, t),
          y: -8,
          width: r,
          height: fe,
          style: { overflow: `visible` },
          children: (0, Y.jsx)(c, {
            className: `flex h-full w-full items-center justify-center font-normal ${i.className}`,
            latex: e,
            style: {
              color: i.fill,
              fontSize: Z / de,
              WebkitTextStroke: `1px ${i.stroke}`,
              textShadow: `0 0 1px ${i.stroke}, 0 0 1px ${i.stroke}, 0 0 1px ${i.stroke}, 0 0 1px ${i.stroke}`,
            },
          }),
        });
      }),
      (ke = (e, t, n) => {
        let r = Math.max(2 ** -52, Math.abs(n)),
          i = Math.ceil(e / r) * r,
          a = [];
        for (let e = i; e <= t + r / 2; e += r) a.push(Number(e.toFixed(6)));
        return a;
      }),
      (Ae = (e, t, n) => {
        let r = Math.max(1, Math.round(n)),
          i = (t - e) / r;
        return i <= 2 ** -52
          ? []
          : Array.from({ length: r - 1 }, (t, n) =>
              Number((e + i * (n + 1)).toFixed(6)),
            );
      }),
      (je = ({
        event: e,
        svgElement: t,
        canvasWidth: n,
        canvasHeight: r,
        xScale: i,
        yScale: a,
      }) => {
        let o = t.getBoundingClientRect();
        if (o.width === 0 || o.height === 0) return null;
        let s = n / o.width,
          c = r / o.height,
          l = (e.clientX - o.left) * s,
          u = (e.clientY - o.top) * c;
        return { x: i.invert(l), y: a.invert(u) };
      }),
      (Me = ({
        plotClipPath: e,
        polygons: t,
        circles: n,
        points: r,
        segments: i,
        rulers: a,
        angleMarks: o,
        pointLabelRects: s,
        textLabels: c,
        horizontalGuides: u,
        canvasWidth: m,
        canvasHeight: h,
        canvasPadding: g,
        horizontalGuideXStart: _ = g,
        horizontalGuideXEnd: v = m - g,
        activePointIndex: y = null,
        onDragPoint: b,
        xScale: x,
        yToSvg: S,
        onPointPointerDown: C,
        onPointKeyDown: w,
        onPointFocus: T,
        getPointAriaLabel: E,
      }) => {
        "use forget";
        return (0, Y.jsxs)(Y.Fragment, {
          children: [
            (n ?? []).map((t, n) =>
              (0, Y.jsx)(
                `ellipse`,
                {
                  clipPath: e,
                  cx: x(t.center.x),
                  cy: S(t.center.y),
                  rx: Math.abs(x(t.center.x + t.radius) - x(t.center.x)),
                  ry: Math.abs(S(t.center.y + t.radius) - S(t.center.y)),
                  fill: t.fill ?? `transparent`,
                  stroke: t.stroke ?? `var(--icon-accent)`,
                  strokeWidth:
                    t.strokeWidth ?? (t.kind === `outline` ? 1.8 : 2),
                  opacity: t.opacity ?? 1,
                  strokeDasharray: t.strokeDasharray,
                },
                `circle-${n}-${t.center.x}-${t.center.y}-${t.radius}`,
              ),
            ),
            (t ?? []).map((t, n) =>
              (0, Y.jsx)(
                `path`,
                {
                  clipPath: e,
                  d: ge(t.points.map((e) => ({ x: x(e.x), y: S(e.y) }))),
                  fill:
                    t.fill ??
                    (t.kind === `outline`
                      ? `transparent`
                      : t.kind === `highlight`
                        ? `var(--icon-accent)`
                        : `transparent`),
                  fillOpacity: t.fillOpacity,
                  stroke:
                    t.stroke ??
                    (t.kind === `highlight` || t.kind === `outline`
                      ? `var(--icon-accent)`
                      : void 0),
                  strokeOpacity: t.strokeOpacity,
                  strokeWidth:
                    t.strokeWidth ?? (t.kind === `outline` ? 1.8 : void 0),
                  opacity: t.opacity ?? (t.kind === `highlight` ? 0.16 : 1),
                  strokeDasharray: t.strokeDasharray,
                },
                `polygon-${n}`,
              ),
            ),
            u.map((t, n) =>
              (0, Y.jsxs)(
                `g`,
                {
                  children: [
                    (0, Y.jsx)(`line`, {
                      clipPath: e,
                      x1: _,
                      x2: v,
                      y1: t.y,
                      y2: t.y,
                      stroke: `var(--text-tertiary)`,
                      strokeDasharray: t.line === `dashed` ? `5 4` : void 0,
                      opacity: t.line === `none` ? 0 : 0.72,
                    }),
                    t.label
                      ? (0, Y.jsx)(`g`, {
                          transform: `translate(${t.label.anchor === `left` ? _ + 4 : t.label.anchor === `middle` ? (_ + v) / 2 : v - 4} ${t.y + t.label.offsetPx})`,
                          children: R(t.label.labelStyle)
                            ? (() => {
                                let e = H({ label: t.label.text }),
                                  n = I({ labelStyle: t.label.labelStyle });
                                return (0, Y.jsxs)(Y.Fragment, {
                                  children: [
                                    (0, Y.jsx)(`rect`, {
                                      x: -e / 2,
                                      y: -Q / 2,
                                      width: e,
                                      height: Q,
                                      rx: Q / 2,
                                      fill: n.fill,
                                      stroke: n.stroke,
                                      strokeWidth: 1,
                                    }),
                                    (0, Y.jsx)(`g`, {
                                      transform: `translate(${-e / 2} ${-Q / 2})`,
                                      children: $({
                                        label: t.label.text,
                                        width: e,
                                        colors: n,
                                      }),
                                    }),
                                  ],
                                });
                              })()
                            : t.label.format === `katex`
                              ? Oe({
                                  label: t.label.text,
                                  textAnchor: t.label.textAnchor,
                                  labelStyle: t.label.labelStyle,
                                })
                              : (() => {
                                  let e = z({ labelStyle: t.label.labelStyle });
                                  return (0, Y.jsx)(`text`, {
                                    x: 0,
                                    y: 0,
                                    textAnchor: t.label.textAnchor,
                                    dominantBaseline: `middle`,
                                    fontSize: k,
                                    fill: e.fill,
                                    stroke: e.stroke,
                                    strokeWidth: `2`,
                                    paintOrder: `stroke fill`,
                                    className: e.className,
                                    fontWeight: e.fontWeight,
                                    children: t.label.text,
                                  });
                                })(),
                        })
                      : null,
                  ],
                },
                `guide-${n}-${t.y}`,
              ),
            ),
            o.map((t, n) =>
              (0, Y.jsx)(
                `path`,
                {
                  clipPath: e,
                  d: t.path,
                  fill: `none`,
                  stroke: `var(--text-secondary)`,
                  strokeWidth: 1.2,
                  strokeLinecap: `round`,
                  strokeDasharray: `4 4`,
                  opacity: 0.75,
                },
                `angle-arc-${n}-${t.label ?? ``}`,
              ),
            ),
            i.map((t, n) => {
              let r = `segment-${n}-${t.from.x}-${t.from.y}-${t.to.x}-${t.to.y}`,
                i =
                  t.stroke ??
                  (t.kind === `axis`
                    ? `var(--text-primary)`
                    : t.kind === `measurement` || t.kind === `guide`
                      ? `var(--text-secondary)`
                      : `var(--icon-accent)`),
                a =
                  t.strokeWidth ??
                  (t.kind === `axis`
                    ? 1
                    : t.kind === `measurement` || t.kind === `guide`
                      ? 1.2
                      : 2),
                o =
                  t.opacity ??
                  (t.kind === `axis` ? 0.35 : t.kind === `guide` ? 0.75 : 0.95);
              if (t.endMarker === `arrow`) {
                let n = t.kind === `shift` || t.kind === `transition`,
                  s = {
                    from: { x: x(t.from.x), y: S(t.from.y) },
                    to: { x: x(t.to.x), y: S(t.to.y) },
                  },
                  c = n
                    ? l({
                        ...s,
                        ...(t.kind === `transition`
                          ? { startClearancePx: 10, endClearancePx: 14 }
                          : {}),
                      })
                    : s;
                return c
                  ? (0, Y.jsx)(
                      d,
                      {
                        clipPath: e,
                        from: c.from,
                        to: c.to,
                        variant: `roundedArrowAccent`,
                        arrowHeadLength: n ? 6 : void 0,
                        arrowHeadHalfWidth: n ? 5 : void 0,
                        color: i,
                        strokeWidth: a,
                        opacity: o,
                      },
                      r,
                    )
                  : null;
              }
              return (0, Y.jsx)(
                `path`,
                {
                  clipPath: e,
                  d: `M ${x(t.from.x)} ${S(t.from.y)} L ${x(t.to.x)} ${S(t.to.y)}`,
                  fill: `none`,
                  stroke: i,
                  strokeWidth: a,
                  opacity: o,
                  strokeDasharray:
                    t.strokeDasharray ?? (t.kind === `guide` ? `4 4` : void 0),
                },
                r,
              );
            }),
            a.map((e, t) => {
              let n = x(e.from.x),
                r = S(e.from.y),
                i = x(e.to.x),
                a = S(e.to.y);
              return (0, Y.jsx)(
                d,
                {
                  from: { x: n, y: r },
                  to: { x: i, y: a },
                  variant: `cappedNeutral`,
                  color: `var(--text-secondary)`,
                  strokeWidth: 1.2,
                  opacity: 0.95,
                  capLength: 10,
                  label: e.label,
                  labelPlacement: e.labelPlacement,
                  labelOffsetPx: e.labelOffsetPx ?? 16,
                  labelOrientation: `horizontal`,
                  labelColor: `var(--text-primary)`,
                  labelClassName: `text-xs font-semibold`,
                  labelClampBounds: {
                    left: X,
                    right: m - X,
                    top: X,
                    bottom: h - X,
                  },
                },
                `ruler-${t}-${e.from.x}-${e.from.y}-${e.to.x}-${e.to.y}`,
              );
            }),
            o.map((e, t) =>
              (0, Y.jsx)(
                `g`,
                {
                  "data-thumbnail-label": !0,
                  children: e.label
                    ? (0, Y.jsx)(`g`, {
                        transform: `translate(${e.labelX} ${e.labelY})`,
                        children: (() => {
                          let t = I({
                              active: e.isActive,
                              labelStyle: e.labelStyle,
                            }),
                            n = H({
                              label: e.label,
                              variableName: e.variableName,
                            }),
                            r = Q;
                          return (0, Y.jsxs)(Y.Fragment, {
                            children: [
                              (0, Y.jsx)(p, {
                                x: -n / 2,
                                y: -r / 2,
                                width: n,
                                height: r,
                                fill: t.fill,
                                stroke: t.stroke,
                                strokeWidth: 2,
                                ...f,
                              }),
                              (0, Y.jsx)(`g`, {
                                transform: `translate(${-n / 2} ${-r / 2})`,
                                children: $({
                                  label: e.label,
                                  variableName: e.variableName,
                                  width: n,
                                  colors: t,
                                }),
                              }),
                            ],
                          });
                        })(),
                      })
                    : null,
                },
                `angle-label-${t}-${e.label ?? ``}`,
              ),
            ),
            s.map((e, t) => {
              let n = !!(b && e.isDraggable),
                r =
                  e.isActive === !0 ||
                  (e.pointIndex != null && y === e.pointIndex),
                i = L({
                  colors: I({
                    active: r,
                    labelStyle:
                      e.labelStyle ??
                      (e.isDraggable ? `interactive_pill` : `derived_pill`),
                  }),
                  override: e.labelPillColorOverride,
                });
              return (0, Y.jsxs)(
                `g`,
                {
                  transform: `translate(${e.x} ${e.y})`,
                  "data-thumbnail-label": !0,
                  className: n ? `cursor-grab active:cursor-grabbing` : ``,
                  onPointerDown: (t) => {
                    n && e.pointIndex != null && C(t, e.pointIndex);
                  },
                  children: [
                    (0, Y.jsx)(p, {
                      width: e.width,
                      height: e.height,
                      fill: i.fill,
                      stroke: i.stroke,
                      strokeWidth: 2,
                      ...f,
                    }),
                    $({
                      label: e.label,
                      variableName: e.variableName,
                      width: e.width,
                      height: e.height,
                      fontSize: e.labelFontSize,
                      colors: i,
                    }),
                  ],
                },
                `point-label-${t}`,
              );
            }),
            c.map((e, t) =>
              (0, Y.jsx)(
                `g`,
                {
                  transform: `translate(${e.x} ${e.y}) rotate(${e.rotation ?? 0})`,
                  "data-thumbnail-label": !0,
                  children:
                    e.labelFormat === `katex`
                      ? Oe({
                          label: e.label,
                          textAnchor: e.textAnchor,
                          labelStyle: e.labelStyle,
                        })
                      : (() => {
                          let t = z({ labelStyle: e.labelStyle });
                          return (0, Y.jsx)(`text`, {
                            x: 0,
                            y: 0,
                            textAnchor: e.textAnchor ?? `middle`,
                            dominantBaseline: `middle`,
                            fontSize: k,
                            fill: t.fill,
                            stroke: t.stroke,
                            strokeWidth: `2`,
                            paintOrder: `stroke fill`,
                            className: t.className,
                            fontWeight: t.fontWeight,
                            children: e.label,
                          });
                        })(),
                },
                `text-label-${t}-${e.label}`,
              ),
            ),
            r.map((e, t) => {
              let n = !!(b && e.draggable === !0),
                i = De(r, t, y),
                a = x(e.x),
                o = S(e.y);
              e.style;
              let s = e.appearance?.fill ?? xe,
                c = e.appearance?.stroke ?? Se,
                l = e.appearance?.strokeWidth,
                u = e.appearance?.radius;
              return (0, Y.jsxs)(
                `g`,
                {
                  children: [
                    (0, Y.jsx)(`circle`, {
                      cx: a,
                      cy: o,
                      r: ye,
                      fill: `transparent`,
                      className: n ? `cursor-grab active:cursor-grabbing` : ``,
                      tabIndex: n ? 0 : void 0,
                      role: n ? `button` : void 0,
                      "aria-label": n ? E(e, t) : void 0,
                      onFocus: () => {
                        n && T?.(t);
                      },
                      onBlur: () => {
                        n && T?.(null);
                      },
                      onKeyDown: (e) => {
                        n && w?.(e, t);
                      },
                      onPointerDown: (e) => {
                        n && C(e, t);
                      },
                    }),
                    n
                      ? (0, Y.jsx)(`circle`, {
                          cx: a,
                          cy: o,
                          r: u ?? (i ? ve : _e),
                          fill: i ? be : s,
                          stroke: c,
                          strokeWidth: l ?? (i ? we : Ce),
                          pointerEvents: `none`,
                        })
                      : (0, Y.jsx)(`circle`, {
                          cx: a,
                          cy: o,
                          r: u ?? _e,
                          fill: s,
                          stroke: c,
                          strokeWidth: l ?? Ce,
                          pointerEvents: `none`,
                        }),
                  ],
                },
                `point-${t}`,
              );
            }),
          ],
        });
      }),
      (Ne = ({
        viewport: e,
        grid: t,
        circles: r = [],
        polygons: i = [],
        segments: o = [],
        rulers: s = [],
        angles: c = [],
        points: l = [],
        annotations: u,
        onDragPoint: d,
        className: f,
        svgStyle: p,
        presentationMode: m,
        preserveAspectRatio: h,
        ariaLabel: g,
      }) => {
        "use forget";
        let _ = n(),
          v = m === `thumbnail` ? ee : E,
          { width: y, height: b, padding: x } = v,
          C = S({ viewport: e, canvasSize: v }),
          w = (0, J.useRef)(null),
          T = (0, J.useRef)(null),
          [D, O] = (0, J.useState)(null);
        if (!C) return null;
        let k = a()
            .domain(C.xDomain)
            .range([x, y - x]),
          A = a()
            .domain(C.yDomain)
            .range([b - x, x]),
          j = (e) => A(e),
          M = (0, J.useMemo)(
            () =>
              K({
                points: l,
                segments: o,
                angles: c,
                annotations: u,
                canvasWidth: y,
                canvasHeight: b,
                canvasPadding: x,
                xScale: k,
                yToSvg: j,
                activePointIndex: D,
              }),
            [u, c, b, x, y, o, l, k, j, D],
          ),
          N = (e) => {
            if (!d || !T.current) return;
            let t = w.current;
            if (!t) return;
            let n = je({
              event: e,
              svgElement: t,
              canvasWidth: y,
              canvasHeight: b,
              xScale: k,
              yScale: A,
            });
            if (!n) return;
            let r = n.x - T.current.lastX,
              i = n.y - T.current.lastY;
            (r !== 0 || i !== 0) &&
              ((T.current = { ...T.current, lastX: n.x, lastY: n.y }),
              d(T.current.index, { dx: r, dy: i }, n));
          },
          P = (e) => {
            ((T.current = null), O(null));
            try {
              e.currentTarget.releasePointerCapture?.(e.pointerId);
            } catch {}
          },
          F = (e, t) => {
            if (!d) return;
            let n = w.current;
            if (!n) return;
            let r = je({
              event: e,
              svgElement: n,
              canvasWidth: y,
              canvasHeight: b,
              xScale: k,
              yScale: A,
            });
            if (!r) return;
            (e.preventDefault(), e.stopPropagation());
            let i = e.currentTarget;
            if (i && `setPointerCapture` in i)
              try {
                i.setPointerCapture(e.pointerId);
              } catch {}
            ((T.current = { index: t, lastX: r.x, lastY: r.y }), O(t));
          },
          te = (e, t) => {
            if (!d) return;
            let n = l[t];
            if (!n?.draggable) return;
            let r = (n.keyboardStep ?? 0.1) * (e.shiftKey ? 5 : 1),
              i = {
                ArrowLeft: { dx: -r, dy: 0 },
                ArrowRight: { dx: r, dy: 0 },
                ArrowUp: { dx: 0, dy: r },
                ArrowDown: { dx: 0, dy: -r },
              }[e.key];
            i &&
              (e.preventDefault(), d(t, i, { x: n.x + i.dx, y: n.y + i.dy }));
          },
          I = t && t !== !0 ? t : void 0,
          L =
            e && `mode` in e && e.mode === `bounds`
              ? e.bounds
              : {
                  xMin: C.xDomain[0],
                  xMax: C.xDomain[1],
                  yMin: C.yDomain[0],
                  yMax: C.yDomain[1],
                },
          R =
            I?.xStep === void 0
              ? Ae(L.xMin, L.xMax, I?.targetCellCount ?? 8)
              : ke(L.xMin, L.xMax, I?.xStep ?? 1),
          z =
            I?.yStep === void 0
              ? Ae(L.yMin, L.yMax, I?.targetCellCount ?? 8)
              : ke(L.yMin, L.yMax, I?.yStep ?? 1);
        return (0, Y.jsxs)(`svg`, {
          ref: w,
          viewBox: `0 0 ${y} ${b}`,
          className: `h-auto w-full ${f ?? ``}`,
          style: { ...p, touchAction: d ? `none` : p?.touchAction },
          preserveAspectRatio: h,
          role: d ? `group` : `img`,
          "aria-label": g,
          onPointerMove: N,
          onPointerUp: P,
          onPointerLeave: P,
          onPointerCancel: P,
          children: [
            t
              ? (0, Y.jsxs)(`g`, {
                  children: [
                    (0, Y.jsx)(`rect`, {
                      x: k(L.xMin),
                      y: j(L.yMax),
                      width: k(L.xMax) - k(L.xMin),
                      height: j(L.yMin) - j(L.yMax),
                      fill: I?.fill ?? `transparent`,
                      stroke: I?.stroke ?? `none`,
                      strokeWidth: 1.1,
                    }),
                    R.map((e) =>
                      (0, Y.jsx)(
                        `line`,
                        {
                          x1: k(e),
                          x2: k(e),
                          y1: j(L.yMin),
                          y2: j(L.yMax),
                          stroke: `var(--border-light)`,
                          strokeWidth: 0.9,
                        },
                        `plane-grid-x-${e}`,
                      ),
                    ),
                    z.map((e) =>
                      (0, Y.jsx)(
                        `line`,
                        {
                          x1: k(L.xMin),
                          x2: k(L.xMax),
                          y1: j(e),
                          y2: j(e),
                          stroke: `var(--border-light)`,
                          strokeWidth: 0.9,
                        },
                        `plane-grid-y-${e}`,
                      ),
                    ),
                  ],
                })
              : null,
            (0, Y.jsx)(Me, {
              polygons: i,
              circles: r,
              points: l,
              segments: o,
              rulers: s,
              angleMarks: M.angleMarks,
              pointLabelRects: M.pointLabels,
              textLabels: M.textLabels,
              horizontalGuides: M.horizontalGuides,
              canvasWidth: y,
              canvasHeight: b,
              canvasPadding: x,
              activePointIndex: D,
              onDragPoint: d,
              xScale: k,
              yToSvg: j,
              onPointPointerDown: F,
              onPointKeyDown: te,
              onPointFocus: O,
              getPointAriaLabel: (e, t) => me(_, e, t),
            }),
          ],
        });
      }));
  }))();
}
export {
  Pe as a,
  z as c,
  D as d,
  me as i,
  w as l,
  Ne as n,
  q as o,
  Me as r,
  K as s,
  he as t,
  T as u,
};
//# sourceMappingURL=math-block-plane-d8cc6fa3a926.js.map
