import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, s as l } from "./chatgpt_math_blocks-1c0e05f75070.js";
import {
  a as u,
  n as d,
  r as f,
  t as p,
} from "./control-panel-8a714d48e044.js";
import { i as m, t as h } from "./format-number-input-b026fe0339b2.js";
import {
  a as ee,
  c as te,
  d as ne,
  f as re,
  l as ie,
  n as g,
  p as _,
  t as ae,
  u as oe,
} from "./triangle-visual-language-b231e2b57097.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
var b,
  x,
  S,
  C,
  w,
  se,
  T,
  E,
  D,
  ce,
  O,
  k,
  A,
  le,
  j,
  M,
  ue,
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
  de,
  Y,
  fe,
  pe,
  X,
  me,
  he,
  ge,
  Z,
  Q,
  $;
function _e() {
  return (_e = e(() => {
    (l(),
      a(),
      (b = o()),
      r(),
      u(),
      v(),
      m(),
      _(),
      (x = s()),
      (S = 320),
      (C = 240),
      (w = 24),
      (se = 78),
      (T = 22),
      (E = 220),
      (D = 1e-6),
      (ce = 240),
      (O = 18),
      (k = 32),
      (A = 1),
      (le = 7),
      (j = `var(--learning-block-color-primary)`),
      (M = `var(--learning-block-color-companion)`),
      (ue = `var(--border-light)`),
      (N = g),
      (P = (e, t, n) => Math.min(n, Math.max(t, e))),
      (F = (e) => ({ x: P(e.x, w, 296), y: P(e.y, se, 216) })),
      (I = (e, t = 8) => ({ x: P(e.x, t, S - t), y: P(e.y, t, C - t) })),
      (L = (e, t) => {
        if (!t) return null;
        let n = t.getBoundingClientRect();
        if (!n.width || !n.height) return null;
        let r = S / n.width,
          i = C / n.height;
        return F({ x: (e.clientX - n.left) * r, y: (e.clientY - n.top) * i });
      }),
      (R = (e) => (e * 180) / Math.PI),
      (z = (e, t, n) => {
        let r = t.x - e.x,
          i = t.y - e.y,
          a = n.x - e.x,
          o = n.y - e.y,
          s = Math.hypot(r, i),
          c = Math.hypot(a, o);
        if (s <= 2 ** -52 || c <= 2 ** -52) return NaN;
        let l = r * a + i * o,
          u = P(l / (s * c), -1, 1);
        return R(Math.acos(u));
      }),
      (B = (e, t) =>
        Number.isFinite(t)
          ? `${h(e, t, { minimumFractionDigits: A, maximumFractionDigits: A, useGrouping: !1 })}°`
          : `--`),
      (V = (e, t) => Math.hypot(e.x - t.x, e.y - t.y)),
      (H = (e) => {
        let [t, n, r] = e,
          i = (n.x - t.x) * (r.y - t.y) - (n.y - t.y) * (r.x - t.x);
        return Math.abs(i) / 2;
      }),
      (U = (e) => {
        let [t, n, r] = e;
        return V(t, n) < T || V(t, r) < T || V(n, r) < T ? !1 : H(e) >= E;
      }),
      (W = (e, t) => ({ x: t.x - e.x, y: t.y - e.y })),
      (G = (e) => {
        let t = Math.hypot(e.x, e.y);
        return t <= D ? null : { x: e.x / t, y: e.y / t };
      }),
      (K = (e, t) => e.x * t.x + e.y * t.y),
      (q = (e, t) => ({ x: e.x + t.x, y: e.y + t.y })),
      (J = (e, t) => ({ x: e.x * t, y: e.y * t })),
      (de = (e) => {
        let t = e;
        for (; t <= -Math.PI; ) t += Math.PI * 2;
        for (; t > Math.PI; ) t -= Math.PI * 2;
        return t;
      }),
      (Y = (e, t, n, r) => {
        let i = G(t),
          a = G(n);
        if (!i || !a) return null;
        let o = Math.atan2(i.y, i.x),
          s = Math.atan2(a.y, a.x),
          c = de(s - o);
        if (Math.abs(c) < 0.05) return null;
        let l = +(c >= 0),
          u = +(Math.abs(c) > Math.PI),
          d = q(e, J(i, r)),
          f = q(e, J(a, r));
        return {
          path: `M ${d.x.toFixed(2)} ${d.y.toFixed(2)} A ${r} ${r} 0 ${u} ${l} ${f.x.toFixed(2)} ${f.y.toFixed(2)}`,
        };
      }),
      (fe = (e, t) => {
        let n = { x: -e.x, y: -e.y };
        return K(e, t) >= K(n, t) ? e : n;
      }),
      (pe = (e, t, n) => {
        let r = G(t) ?? { x: 1, y: 0 };
        return { start: q(e, J(r, -n)), end: q(e, J(r, n)) };
      }),
      (X = [
        { x: 91.87, y: 196 },
        { x: 228.13, y: 196 },
        { x: 160, y: 78 },
      ]),
      (me = [`A`, `B`, `C`]),
      (he = (e) => {
        if (
          e.length !== 3 ||
          e.some((e) => !Number.isFinite(e?.x) || !Number.isFinite(e?.y))
        )
          return X.map((e) => ({ ...e }));
        let t = e.map(F);
        return U(t) ? t : X.map((e) => ({ ...e }));
      }),
      (ge = (e) => {
        let [t, n, r] = e;
        return [z(t, n, r), z(n, t, r), z(r, t, n)];
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = ge(he(e.points));
        return (0, x.jsx)(p, {
          children: (0, x.jsx)(d, {
            content: `A=${y(h(t, n[0], { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 }))}^\\circ,\\;C=${y(h(t, n[2], { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 }))}^\\circ,\\;B=${y(h(t, n[1], { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 }))}^\\circ,\\quad A+C+B=180^\\circ`,
            format: `katex`,
          }),
        });
      }),
      (Q = () => {
        "use forget";
        return (0, x.jsx)(f, {
          screenReaderContent: (0, x.jsx)(x.Fragment, {
            children: (0, x.jsx)(n, {
              id: `learningBlock.triangleAngleSumProof.dragAnyVertexToReshapeTheTriangle`,
              defaultMessage: `Drag any vertex to reshape the triangle. A parallel line through vertex C and matching alternate-interior angle markers show why A plus B plus C equals 180 degrees.`,
            }),
          }),
        });
      }),
      ($ = ({ values: e, setValues: n, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = r === `thumbnail`,
          s = (0, b.useMemo)(() => he(e.points), [e.points]),
          l = (e, t) => {
            n((n) => {
              let r = n.points.map((e) => ({ ...e })),
                i = r[e];
              return !i || ((r[e] = F({ x: i.x + t.dx, y: i.y + t.dy })), !U(r))
                ? n
                : { ...n, points: r };
            }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          u = (0, b.useRef)(null),
          d = (0, b.useRef)(null),
          [f, p] = (0, b.useState)(!1),
          [m, g, _] = s,
          v = (0, b.useMemo)(() => ge(s), [s]),
          y = { x: (m.x + g.x + _.x) / 3, y: (m.y + g.y + _.y) / 3 },
          w = s.map((e, t) => ({ center: ne(e, y), label: B(a, v[t]) })),
          se = v.reduce((e, t) => (Number.isFinite(t) ? e + t : e), 0),
          T = v.every((e) => Number.isFinite(e)),
          E = W(m, g),
          D = W(m, _),
          A = W(g, m),
          P = W(g, _),
          R = W(_, m),
          z = W(_, g),
          V = G(E) ?? { x: 1, y: 0 },
          H = fe(V, R),
          de = { x: -H.x, y: -H.y },
          X = pe(_, V, ce),
          Z = { x: -V.y, y: V.x },
          Q = K(Z, R) >= 0 ? { x: -Z.x, y: -Z.y } : Z,
          $ = I(q(q(_, J(V, 108)), J(Q, 10))),
          _e = { x: (m.x + g.x) / 2, y: (m.y + g.y) / 2 },
          ve = I(q(_e, J(Q, 12))),
          ye = I(q(q(_, J(V, 52)), J(Q, 10))),
          be = Y(m, E, D, O),
          xe = Y(g, A, P, O),
          Se = Y(_, R, z, O),
          Ce = Y(_, H, R, k),
          we = Y(_, z, de, k),
          Te = T
            ? `${h(a, se, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 })}°`
            : `--`,
          Ee = a.formatMessage(
            {
              id: `learningBlock.triangleAngleSumProof.triangleAngleSumProofDiagramWithA`,
              defaultMessage: `Triangle angle sum proof diagram with a line through vertex C parallel to base AB. Angle A is {angleA}, angle B is {angleB}, angle C is {angleC}, and their sum is {sum}. Matching colored alternate-interior angles at C align with angles A and B.`,
            },
            {
              angleA: B(a, v[0]),
              angleB: B(a, v[1]),
              angleC: B(a, v[2]),
              sum: Te,
            },
          ),
          De = (e) =>
            a.formatMessage(
              {
                id: `learningBlock.triangleAngleSumProof.vertexAriaLabel`,
                defaultMessage: `Vertex {vertex}. Use arrow keys to reshape the angle-sum proof triangle.`,
              },
              { vertex: e },
            ),
          Oe = [
            { key: `angle-a`, geometry: be, color: j },
            { key: `angle-b`, geometry: xe, color: M },
            { key: `angle-c`, geometry: Se, color: ue },
            {
              key: `alternate-a`,
              geometry: Ce,
              color: j,
              strokeDasharray: `4 3`,
            },
            {
              key: `alternate-b`,
              geometry: we,
              color: M,
              strokeDasharray: `4 3`,
            },
          ],
          ke = (e) => (t) => {
            if (!l) return;
            let n = L(t, u.current);
            if (n) {
              if (u.current && `setPointerCapture` in u.current)
                try {
                  u.current.setPointerCapture(t.pointerId);
                } catch {}
              ((d.current = {
                index: e,
                pointerId: t.pointerId,
                lastX: n.x,
                lastY: n.y,
              }),
                p(!0),
                t.preventDefault(),
                t.stopPropagation());
            }
          },
          Ae = (e) => (t) => {
            let n = re(t.key, t.shiftKey ? 12 : 6);
            n &&
              (l(e, { dx: n.x, dy: n.y }),
              t.preventDefault(),
              t.stopPropagation());
          },
          je = (e) => {
            if (!d.current || d.current.pointerId !== e.pointerId) return;
            let t = L(e, u.current);
            if (!t) return;
            let n = t.x - d.current.lastX,
              r = t.y - d.current.lastY;
            (n !== 0 || r !== 0) &&
              ((d.current = { ...d.current, lastX: t.x, lastY: t.y }),
              l?.(d.current.index, { dx: n, dy: r }),
              e.preventDefault());
          },
          Me = (e) => {
            if (d.current && d.current.pointerId === e.pointerId) {
              if (u.current && `releasePointerCapture` in u.current)
                try {
                  u.current.releasePointerCapture(e.pointerId);
                } catch {}
              ((d.current = null), p(!1));
            }
          },
          Ne = [
            { point: m, label: `A`, offset: { x: 10, y: 14 } },
            { point: g, label: `B`, offset: { x: -10, y: 14 } },
            { point: _, label: `C`, offset: { x: -10, y: -10 } },
          ];
        return (0, x.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${o ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, x.jsx)(`svg`, {
            ref: u,
            viewBox: `0 0 ${S} ${C}`,
            role: `img`,
            "aria-label": Ee,
            className: t(
              `h-auto max-h-full w-full`,
              f && !o && `cursor-grabbing`,
            ),
            onPointerMove: je,
            onPointerUp: Me,
            onPointerCancel: Me,
            children: (0, x.jsxs)(`g`, {
              transform: o ? `translate(0 ${le})` : void 0,
              children: [
                (0, x.jsx)(`line`, {
                  x1: X.start.x,
                  y1: X.start.y,
                  x2: X.end.x,
                  y2: X.end.y,
                  stroke: N,
                  strokeWidth: 1.5,
                  strokeDasharray: `6 4`,
                  opacity: 0.9,
                }),
                (0, x.jsx)(oe, { points: s, stroke: ae, strokeWidth: 2 }),
                (0, x.jsx)(`text`, {
                  x: $.x,
                  y: $.y,
                  textAnchor: `middle`,
                  fill: N,
                  fontSize: 10,
                  fontWeight: 500,
                  children: a.formatMessage({
                    id: `learningBlock.triangleAngleSumProof.parallelToBase`,
                    defaultMessage: `parallel to AB`,
                  }),
                }),
                (0, x.jsx)(`text`, {
                  x: ve.x,
                  y: ve.y,
                  textAnchor: `middle`,
                  fill: N,
                  fontSize: 11,
                  fontWeight: 700,
                  children: `||`,
                }),
                (0, x.jsx)(`text`, {
                  x: ye.x,
                  y: ye.y,
                  textAnchor: `middle`,
                  fill: N,
                  fontSize: 11,
                  fontWeight: 700,
                  children: `||`,
                }),
                Oe.map((e) =>
                  e.geometry
                    ? (0, x.jsx)(
                        `g`,
                        {
                          children: (0, x.jsx)(`path`, {
                            d: e.geometry.path,
                            fill: `none`,
                            stroke: e.color,
                            strokeWidth: 2,
                            strokeLinecap: `round`,
                            strokeDasharray: e.strokeDasharray,
                          }),
                        },
                        e.key,
                      )
                    : null,
                ),
                w.map((e, t) =>
                  (0, x.jsx)(
                    te,
                    { center: e.center, label: e.label },
                    `angle-value-${t}`,
                  ),
                ),
                Ne.map(({ point: e, label: t, offset: n }) => {
                  let r = I({ x: e.x + n.x, y: e.y + n.y });
                  return (0, x.jsx)(
                    `text`,
                    {
                      x: r.x,
                      y: r.y,
                      textAnchor: `middle`,
                      dominantBaseline: `central`,
                      fill: ee,
                      fontSize: 11,
                      fontWeight: 700,
                      children: t,
                    },
                    `vertex-label-${t}`,
                  );
                }),
                s.map((e, t) =>
                  (0, x.jsx)(
                    `g`,
                    {
                      children: (0, x.jsx)(ie, {
                        cx: e.x,
                        cy: e.y,
                        isThumbnail: o,
                        ariaLabel: De(me[t]),
                        onKeyDown: Ae(t),
                        onPointerDown: ke(t),
                      }),
                    },
                    `point-${t}`,
                  ),
                ),
              ],
            }),
          }),
        });
      }));
  }))();
}
_e();
export {
  Z as TriangleAngleSumProofCaption,
  Q as TriangleAngleSumProofControls,
  $ as TriangleAngleSumProofVisualization,
};
//# sourceMappingURL=visualization-d15806536eeb.js.map
