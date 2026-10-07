import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import { t as r } from "./format-angle-label-c36b95245319.js";
import { h as i } from "./analytics-6fadb24fe95c.js";
var a,
  o,
  s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  ee,
  te,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  ne,
  re,
  C,
  w,
  T,
  E;
function D() {
  return (D = e(() => {
    ((a = t()),
      i(),
      (o = n()),
      (s = 320),
      (c = 220),
      (l = 28),
      (u = 12),
      (d = 4),
      (f = 18),
      (p = 12),
      (m = 12),
      (h = 0.002),
      (ee = 8),
      (te = 22),
      (g = 12),
      (_ = 44),
      (v = (e, t, n) => Math.min(Math.max(e, t), n)),
      (y = (e) => (e * Math.PI) / 180),
      (b = (e) => (e * 180) / Math.PI),
      (x = (e, t) => Number(e.toFixed(t))),
      (S = (e, t = 2) => e.toFixed(t).replace(/\.?0+$/, ``)),
      (ne = (e, t, n, r) =>
        Array.from({ length: 13 }, (i, a) => {
          let o = a / g,
            s = n + (r - n) * o;
          return { x: e.x + t * Math.cos(s), y: e.y + t * Math.sin(s) };
        })
          .map(({ x: e, y: t }, n) => `${n === 0 ? `M` : `L`} ${e} ${t}`)
          .join(` `)),
      (re = (e, t) => {
        let n =
          e.match(
            new RegExp(
              String.raw`\\${t}(?:\\left)?\s*\(?\s*(?<angle>\\[A-Za-z]+(?:_[A-Za-z0-9]+)?|[A-Za-z]+(?:_[A-Za-z0-9]+)?)`,
              `i`,
            ),
          )?.groups?.angle ?? `\\theta`;
        return r(n) ?? n;
      }),
      (C = (e, t) => {
        let n = Math.max(e, 0.02),
          r = Math.max(t, 0.02),
          i = Math.min(264 / n, 164 / r) || 1,
          a = n * i,
          o = r * i,
          l = (s - a) / 2,
          u = (c - o) / 2;
        return {
          pointB: { x: l + a, y: u + o },
          pointC: { x: l, y: u },
          scale: i,
        };
      }),
      (w = { trigFunction: `sin`, emphasizedLeg: `y`, componentLabel: `y` }),
      (T = (e) => {
        let t = Math.max(0.1, Math.abs(e.radius || 1)),
          n = v(e.angleDeg || 45, 1, 89),
          r = y(n);
        return {
          radius: t,
          angleDeg: n,
          adjacent: t * Math.cos(r),
          opposite: t * Math.sin(r),
        };
      }),
      (E = ({ content: e, values: t, setValues: n }) => {
        "use forget";
        let r = w,
          i = (0, a.useMemo)(() => T(t), [t.angleDeg, t.radius]),
          g = (0, a.useRef)(null),
          y = (0, a.useRef)(null),
          E = (0, a.useRef)(null),
          D = (0, a.useRef)(null),
          O = (0, a.useRef)(!1),
          k = (0, a.useRef)(1),
          [ie, A] = (0, a.useState)(() => {
            let e = C(i.adjacent, i.opposite);
            return (
              (k.current = e.scale),
              { pointB: e.pointB, pointC: e.pointC }
            );
          });
        (0, a.useEffect)(() => {
          if (O.current) return;
          let e = C(i.adjacent, i.opposite);
          ((k.current = e.scale),
            A((t) =>
              Math.abs(t.pointB.x - e.pointB.x) +
                Math.abs(t.pointB.y - e.pointB.y) +
                (Math.abs(t.pointC.x - e.pointC.x) +
                  Math.abs(t.pointC.y - e.pointC.y)) <
              h
                ? t
                : { pointB: e.pointB, pointC: e.pointC },
            ));
        }, [i.adjacent, i.opposite]);
        let j = ie.pointB,
          M = ie.pointC,
          N = { x: M.x, y: j.y },
          P = Math.max(Math.abs(j.x - M.x), 1e-6),
          F = Math.max(Math.abs(j.y - M.y), 1e-6),
          ae = Math.hypot(P, F),
          I = k.current || 1,
          L = P / I,
          R = F / I,
          z = ae / I,
          B = b(Math.atan2(F, P));
        (0, a.useEffect)(() => {
          if (!O.current) return;
          let e = x(Math.max(0.1, z), 3),
            r = x(v(B, 1, 89), 2);
          (Math.abs(t.radius - e) <= 5e-4 &&
            Math.abs(t.angleDeg - r) <= 0.005) ||
            n(
              (t) => ({ ...t, radius: e, angleDeg: r }),
              `CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT`,
            );
        }, [B, z, n, t.angleDeg, t.radius]);
        let V = (e) => ({ x: v(e.x, l, 292), y: v(e.y, l, 192) }),
          oe = (e, t, n) =>
            e === `B`
              ? {
                  x: v(Math.max(t.x, n.pointC.x + _), 72, 292),
                  y: v(Math.max(t.y, n.pointC.y + _), 72, 192),
                }
              : {
                  x: v(Math.min(t.x, n.pointB.x - _), l, 248),
                  y: v(Math.min(t.y, n.pointB.y - _), l, 148),
                },
          H = (e) => {
            let t = g.current;
            if (!t) return null;
            let n = t.getBoundingClientRect();
            if (!n.width || !n.height) return null;
            let r = ((e.clientX - n.left) / n.width) * s,
              i = ((e.clientY - n.top) / n.height) * c;
            return V({ x: r, y: i });
          },
          U = (e) => (t) => {
            ((y.current = e),
              (E.current = t.pointerId),
              (O.current = !0),
              g.current?.setPointerCapture(t.pointerId));
            let n = H(t);
            (n &&
              A((t) => {
                let r = e === `B` ? t.pointB : t.pointC;
                return ((D.current = { x: r.x - n.x, y: r.y - n.y }), t);
              }),
              t.preventDefault());
          },
          se = (e) => {
            if (!y.current || E.current !== e.pointerId) return;
            let t = H(e);
            if (!t) return;
            let n = D.current,
              r = n ? V({ x: t.x + n.x, y: t.y + n.y }) : t;
            (A((e) => {
              let t = y.current;
              if (!t) return e;
              let n = oe(t, r, e);
              return t === `B` ? { ...e, pointB: n } : { ...e, pointC: n };
            }),
              e.preventDefault());
          },
          W = (e) => {
            E.current === e.pointerId &&
              ((y.current = null),
              (E.current = null),
              (D.current = null),
              (O.current = !1),
              g.current?.releasePointerCapture?.(e.pointerId));
          },
          G = Math.min(16, Math.min(P, F) / 4),
          K = re(e, r.trigFunction),
          ce = `${K} = ${S(B, 1)}°`,
          q = j.x - M.x,
          J = j.y - M.y,
          Y = Math.max(Math.hypot(q, J), 1e-6),
          le = J / Y,
          ue = -q / Y,
          de =
            r.emphasizedLeg === `x`
              ? `var(--learning-block-color-primary)`
              : `var(--learning-block-color-companion)`,
          fe =
            r.emphasizedLeg === `y`
              ? `var(--learning-block-color-primary)`
              : `var(--learning-block-color-companion)`,
          pe = { x: (j.x + M.x) / 2, y: (j.y + M.y) / 2 },
          me = `x = ${S(L)}`,
          he = `y = ${S(R)}`,
          ge = `r = ${S(z)}`,
          X = (e) => e.length * u * 0.58,
          _e = X(me),
          ve = v(N.y + f, 40, 216),
          ye = v((N.x + j.x) / 2, _e / 2 + d, s - _e / 2 - d),
          be = X(he),
          xe = v(N.x - p, be + d, 316),
          Se = v((N.y + M.y) / 2, 40, 192),
          Z = X(ge),
          Ce = v(pe.x + le * 16, l + Z / 2, 292 - Z / 2),
          we = v(pe.y + ue * 16, 40, 192),
          Te = v(Math.min(P, F) * 0.28, ee, te),
          Q = Math.atan2(N.y - j.y, N.x - j.x),
          $ = Math.atan2(M.y - j.y, M.x - j.x),
          Ee = $ <= Q ? $ + Math.PI * 2 : $,
          De = ne(j, Te, Q, Ee),
          Oe = Q + (Ee - Q) / 2,
          ke = Te + 10,
          Ae = v(j.x + Math.cos(Oe) * ke - m, 36, 284),
          je = v(j.y + Math.sin(Oe) * ke, 38, 188),
          Me = `Interactive ${r.trigFunction} right triangle. x equals ${S(L)}, y equals ${S(R)}, and r equals ${S(z)}. Angle ${K} is ${S(B, 1)} degrees. Drag either highlighted point to update the triangle.`;
        return (0, o.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center`,
          children: (0, o.jsxs)(`svg`, {
            viewBox: `0 0 ${s} ${c}`,
            role: `img`,
            "aria-label": Me,
            className: `group h-auto max-h-full w-full`,
            ref: g,
            onPointerMove: se,
            onPointerUp: W,
            onPointerLeave: W,
            onPointerCancel: W,
            children: [
              (0, o.jsx)(`polygon`, {
                points: `${N.x},${N.y} ${j.x},${j.y} ${M.x},${M.y}`,
                fill: `color-mix(in srgb, var(--learning-block-color-primary) 8%, transparent)`,
                stroke: `none`,
              }),
              (0, o.jsx)(`line`, {
                x1: N.x,
                y1: N.y,
                x2: j.x,
                y2: j.y,
                stroke: de,
                strokeWidth: r.emphasizedLeg === `x` ? 2.6 : 1.6,
              }),
              (0, o.jsx)(`line`, {
                x1: N.x,
                y1: N.y,
                x2: M.x,
                y2: M.y,
                stroke: fe,
                strokeWidth: r.emphasizedLeg === `y` ? 2.6 : 1.6,
              }),
              (0, o.jsx)(`line`, {
                x1: M.x,
                y1: M.y,
                x2: j.x,
                y2: j.y,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.8,
              }),
              (0, o.jsx)(`path`, {
                d: `M ${N.x} ${N.y} L ${N.x + G} ${N.y} L ${N.x + G} ${N.y - G} L ${N.x} ${N.y - G} Z`,
                fill: `none`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.2,
              }),
              (0, o.jsx)(`path`, {
                d: De,
                fill: `none`,
                stroke: `var(--learning-block-color-companion)`,
                strokeWidth: 1.4,
              }),
              (0, o.jsx)(`text`, {
                x: Ae,
                y: je,
                fontSize: 11,
                textAnchor: `middle`,
                dominantBaseline: `middle`,
                fill: `var(--text-primary)`,
                fontWeight: 600,
                children: ce,
              }),
              (0, o.jsxs)(`g`, {
                children: [
                  (0, o.jsx)(`circle`, {
                    cx: j.x,
                    cy: j.y,
                    r: 5,
                    fill: `var(--learning-block-color-primary)`,
                  }),
                  (0, o.jsx)(`circle`, {
                    cx: j.x,
                    cy: j.y,
                    r: 10,
                    className: `fill-transparent`,
                    style: { cursor: `grab` },
                    onPointerDown: U(`B`),
                  }),
                  (0, o.jsx)(`circle`, {
                    cx: M.x,
                    cy: M.y,
                    r: 5,
                    fill: `var(--learning-block-color-primary)`,
                  }),
                  (0, o.jsx)(`circle`, {
                    cx: M.x,
                    cy: M.y,
                    r: 10,
                    className: `fill-transparent`,
                    style: { cursor: `grab` },
                    onPointerDown: U(`C`),
                  }),
                ],
              }),
              r.emphasizedLeg === `x`
                ? (0, o.jsx)(`text`, {
                    x: ye,
                    y: ve,
                    fontSize: u,
                    textAnchor: `middle`,
                    fill: de,
                    fontWeight: 600,
                    children: me,
                  })
                : null,
              r.emphasizedLeg === `y`
                ? (0, o.jsx)(`text`, {
                    x: xe,
                    y: Se,
                    fontSize: u,
                    textAnchor: `end`,
                    dominantBaseline: `middle`,
                    fill: fe,
                    fontWeight: 600,
                    children: he,
                  })
                : null,
              (0, o.jsx)(`text`, {
                x: Ce,
                y: we,
                fontSize: u,
                textAnchor: `middle`,
                fill: `var(--text-primary)`,
                children: ge,
              }),
            ],
          }),
        });
      }));
  }))();
}
D();
export { E as TrigComponentYVisualization };
//# sourceMappingURL=visualization-c80b1a5afecd.js.map
