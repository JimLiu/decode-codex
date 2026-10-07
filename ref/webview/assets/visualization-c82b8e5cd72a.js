import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { t as r } from "./format-angle-label-c36b95245319.js";
import { h as i } from "./analytics-6fadb24fe95c.js";
var a, o, s, c, l, u, d, f, ee, p, m, h, g, te, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((a = t()),
      i(),
      (o = n()),
      (s = 320),
      (c = 220),
      (l = 28),
      (u = 12),
      (d = 4),
      (f = 0.002),
      (ee = 8),
      (p = 22),
      (m = 12),
      (h = (e, t, n) => Math.min(Math.max(e, t), n)),
      (g = (e) => (e * Math.PI) / 180),
      (te = (e) => (e * 180) / Math.PI),
      (_ = (e, t) => Number(e.toFixed(t))),
      (v = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (y = (e, t, n, r) =>
        Array.from({ length: 13 }, (i, a) => {
          let o = a / m,
            s = n + (r - n) * o;
          return `${a === 0 ? `M` : `L`} ${e.x + t * Math.cos(s)} ${e.y + t * Math.sin(s)}`;
        }).join(` `)),
      (b = (e) => {
        let t =
          e.match(
            /\\cos(?:\\left)?\s*\(?\s*(?<angle>\\[A-Za-z]+(?:_[A-Za-z0-9]+)?|[A-Za-z]+(?:_[A-Za-z0-9]+)?)/i,
          )?.groups?.angle ?? `\\theta`;
        return r(t) ?? t;
      }),
      (x = (e, t) => {
        let n = Math.max(e, 0.02),
          r = Math.max(t, 0.02),
          i = Math.min(264 / n, 164 / r) || 1,
          a = n * i,
          o = r * i,
          l = (s - a) / 2,
          u = (c - o) / 2;
        return {
          origin: { x: l, y: u + o },
          tip: { x: l + a, y: u },
          scale: i,
        };
      }),
      (S = (e) => {
        let t = Math.max(0.1, Math.abs(e.radius || 1)),
          n = h(e.angleDeg || 45, 1, 89),
          r = g(n);
        return { adjacent: t * Math.cos(r), opposite: t * Math.sin(r) };
      }),
      (C = ({ content: e, values: t, setValues: n }) => {
        "use forget";
        let r = (0, a.useMemo)(() => S(t), [t.angleDeg, t.radius]),
          i = (0, a.useRef)(null),
          m = (0, a.useRef)(null),
          g = (0, a.useRef)(null),
          C = (0, a.useRef)(null),
          w = (0, a.useRef)(!1),
          T = (0, a.useRef)(1),
          [E, D] = (0, a.useState)(() => {
            let e = x(r.adjacent, r.opposite);
            return ((T.current = e.scale), { origin: e.origin, tip: e.tip });
          });
        (0, a.useEffect)(() => {
          if (w.current) return;
          let e = x(r.adjacent, r.opposite);
          ((T.current = e.scale),
            D((t) =>
              Math.abs(t.origin.x - e.origin.x) +
                Math.abs(t.origin.y - e.origin.y) +
                Math.abs(t.tip.x - e.tip.x) +
                Math.abs(t.tip.y - e.tip.y) <
              f
                ? t
                : { origin: e.origin, tip: e.tip },
            ));
        }, [r.adjacent, r.opposite]);
        let O = E.origin,
          k = E.tip,
          A = { x: k.x, y: O.y },
          j = Math.max(k.x - O.x, 1e-6),
          M = Math.max(O.y - k.y, 1e-6),
          ne = Math.hypot(j, M),
          N = T.current || 1,
          P = j / N,
          re = M / N,
          F = ne / N,
          I = te(Math.atan2(M, j));
        (0, a.useEffect)(() => {
          if (!w.current) return;
          let e = _(Math.max(0.1, F), 3),
            r = _(h(I, 1, 89), 2);
          (Math.abs(t.radius - e) <= 5e-4 &&
            Math.abs(t.angleDeg - r) <= 0.005) ||
            n(
              (t) => ({ ...t, radius: e, angleDeg: r }),
              `CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT`,
            );
        }, [I, F, n, t.angleDeg, t.radius]);
        let L = (e) => ({ x: h(e.x, l, 292), y: h(e.y, l, 192) }),
          R = (e) => {
            let t = i.current;
            if (!t) return null;
            let n = t.getBoundingClientRect();
            return !n.width || !n.height
              ? null
              : L({
                  x: ((e.clientX - n.left) / n.width) * s,
                  y: ((e.clientY - n.top) / n.height) * c,
                });
          },
          z = (e) => (t) => {
            ((m.current = e),
              (g.current = t.pointerId),
              (w.current = !0),
              i.current?.setPointerCapture(t.pointerId));
            let n = R(t);
            if (n) {
              let t = e === `origin` ? O : k;
              C.current = { x: t.x - n.x, y: t.y - n.y };
            }
            t.preventDefault();
          },
          ie = (e) => {
            let t = m.current;
            if (!t || g.current !== e.pointerId) return;
            let n = R(e);
            if (!n) return;
            let r = C.current,
              i = r ? L({ x: n.x + r.x, y: n.y + r.y }) : n;
            (D((e) =>
              t === `origin`
                ? {
                    ...e,
                    origin: {
                      x: Math.min(i.x, e.tip.x - 2),
                      y: Math.max(i.y, e.tip.y + 2),
                    },
                  }
                : {
                    ...e,
                    tip: {
                      x: Math.max(i.x, e.origin.x + 2),
                      y: Math.min(i.y, e.origin.y - 2),
                    },
                  },
            ),
              e.preventDefault());
          },
          B = (e) => {
            g.current === e.pointerId &&
              ((m.current = null),
              (g.current = null),
              (C.current = null),
              (w.current = !1),
              i.current?.releasePointerCapture?.(e.pointerId));
          },
          V = b(e),
          ae = `${V} = ${v(I, 1)}°`,
          H = h(Math.min(j, M) * 0.28, ee, p),
          U = Math.atan2(k.y - O.y, k.x - O.x),
          oe = y(O, H, 0, U),
          W = U / 2,
          G = H + 32,
          se = h(O.x + Math.cos(W) * G, 46, 274),
          ce = h(O.y + Math.sin(W) * G, 38, 188),
          K = k.x - O.x,
          q = k.y - O.y,
          J = Math.max(Math.hypot(K, q), 1e-6),
          le = q / J,
          ue = -K / J,
          Y = { x: (O.x + k.x) / 2, y: (O.y + k.y) / 2 },
          X = `x = ${v(P)}`,
          Z = `r = ${v(F)}`,
          Q = (e) => e.length * u * 0.58,
          de = Q(X),
          fe = h((O.x + A.x) / 2, de / 2 + d, s - de / 2 - d),
          pe = h(O.y + 18, 40, 216),
          me = Q(Z),
          he = h(Y.x + le * 16, l + me / 2, 292 - me / 2),
          ge = h(Y.y + ue * 16, 40, 192),
          $ = Math.min(16, Math.min(j, M) / 4),
          _e = `Interactive cos right triangle. x equals ${v(P)}, y equals ${v(re)}, and r equals ${v(F)}. Angle ${V} is ${v(I, 1)} degrees at the left origin. Drag either highlighted point to update the triangle.`;
        return (0, o.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center`,
          children: (0, o.jsxs)(`svg`, {
            viewBox: `0 0 ${s} ${c}`,
            role: `img`,
            "aria-label": _e,
            className: `group h-auto max-h-full w-full`,
            ref: i,
            onPointerMove: ie,
            onPointerUp: B,
            onPointerCancel: B,
            children: [
              (0, o.jsx)(`polygon`, {
                points: `${O.x},${O.y} ${A.x},${A.y} ${k.x},${k.y}`,
                fill: `color-mix(in srgb, var(--learning-block-color-primary) 8%, transparent)`,
                stroke: `none`,
              }),
              (0, o.jsx)(`line`, {
                x1: O.x,
                y1: O.y,
                x2: A.x,
                y2: A.y,
                stroke: `var(--learning-block-color-primary)`,
                strokeWidth: 2.6,
              }),
              (0, o.jsx)(`line`, {
                x1: A.x,
                y1: A.y,
                x2: k.x,
                y2: k.y,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.6,
              }),
              (0, o.jsx)(`line`, {
                x1: O.x,
                y1: O.y,
                x2: k.x,
                y2: k.y,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.8,
              }),
              (0, o.jsx)(`path`, {
                d: `M ${A.x} ${A.y} L ${A.x - $} ${A.y} L ${A.x - $} ${A.y - $} L ${A.x} ${A.y - $} Z`,
                fill: `none`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.2,
              }),
              (0, o.jsx)(`path`, {
                d: oe,
                fill: `none`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.4,
              }),
              (0, o.jsx)(`text`, {
                x: se,
                y: ce,
                fontSize: 11,
                textAnchor: `middle`,
                dominantBaseline: `middle`,
                fill: `var(--text-primary)`,
                fontWeight: 600,
                children: ae,
              }),
              (0, o.jsxs)(`g`, {
                children: [
                  (0, o.jsx)(`circle`, {
                    cx: O.x,
                    cy: O.y,
                    r: 5,
                    fill: `var(--learning-block-color-primary)`,
                  }),
                  (0, o.jsx)(`circle`, {
                    cx: O.x,
                    cy: O.y,
                    r: 10,
                    className: `fill-transparent`,
                    style: { cursor: `grab` },
                    onPointerDown: z(`origin`),
                  }),
                  (0, o.jsx)(`circle`, {
                    cx: k.x,
                    cy: k.y,
                    r: 5,
                    fill: `var(--learning-block-color-primary)`,
                  }),
                  (0, o.jsx)(`circle`, {
                    cx: k.x,
                    cy: k.y,
                    r: 10,
                    className: `fill-transparent`,
                    style: { cursor: `grab` },
                    onPointerDown: z(`tip`),
                  }),
                ],
              }),
              (0, o.jsx)(`text`, {
                x: fe,
                y: pe,
                fontSize: u,
                textAnchor: `middle`,
                fill: `var(--learning-block-color-primary)`,
                fontWeight: 600,
                children: X,
              }),
              (0, o.jsx)(`text`, {
                x: he,
                y: ge,
                fontSize: u,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                children: Z,
              }),
            ],
          }),
        });
      }));
  }))();
}
w();
export { C as TrigComponentXVisualization };
//# sourceMappingURL=visualization-c82b8e5cd72a.js.map
