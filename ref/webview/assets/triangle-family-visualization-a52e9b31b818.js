import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Hcn as n,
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
import {
  c as m,
  d as h,
  f as ee,
  i as g,
  l as te,
  o as ne,
  p as _,
  t as re,
  u as ie,
} from "./triangle-visual-language-b231e2b57097.js";
var v,
  y,
  b,
  x,
  S,
  C,
  ae,
  w,
  oe,
  T,
  E,
  D,
  O,
  k,
  A,
  se,
  j,
  M,
  ce,
  le,
  N,
  ue,
  de,
  P,
  fe,
  F,
  I,
  L,
  R,
  pe,
  z,
  B,
  V,
  H,
  U,
  W,
  G,
  me,
  K,
  q,
  he,
  ge,
  _e,
  ve,
  J,
  ye,
  Y,
  X,
  Z,
  be,
  Q,
  xe,
  Se,
  Ce,
  we,
  Te,
  Ee,
  De,
  Oe,
  ke,
  Ae,
  je,
  Me,
  Ne,
  Pe,
  Fe,
  Ie,
  Le,
  Re,
  ze,
  $,
  Be,
  Ve,
  He,
  Ue,
  We;
function Ge() {
  return (Ge = e(() => {
    (l(),
      a(),
      (v = o()),
      r(),
      u(),
      _(),
      (y = s()),
      (b = 320),
      (x = 240),
      (S = 24),
      (C = 78),
      (ae = g),
      (w = 16),
      (oe = 16),
      (T = 52),
      (E = 320),
      (D = 6),
      (O = 18),
      (k = 0.75),
      (A = 0.75),
      (se = 44),
      (j = 28),
      (M = Math.sqrt(3) / 2),
      (ce = 0.01),
      (le = [4, 8, 12, 18, 26, 36, 50, 64]),
      (N = [6, 12, 20, 30, 44]),
      (ue = t({
        equilateral: {
          id: `learningBlock.triangleFamily.equilateralTitle`,
          defaultMessage: `Equilateral triangle`,
        },
        isosceles: {
          id: `learningBlock.triangleFamily.isoscelesTitle`,
          defaultMessage: `Isosceles triangle`,
        },
        scalene: {
          id: `learningBlock.triangleFamily.scaleneTitle`,
          defaultMessage: `Scalene triangle`,
        },
        acute: {
          id: `learningBlock.triangleFamily.acuteTitle`,
          defaultMessage: `Acute triangle`,
        },
        obtuse: {
          id: `learningBlock.triangleFamily.obtuseTitle`,
          defaultMessage: `Obtuse triangle`,
        },
      })),
      (de = t({
        equilateral: {
          id: `learningBlock.triangleFamily.equilateralProperty`,
          defaultMessage: `All three sides stay equal.`,
        },
        isosceles: {
          id: `learningBlock.triangleFamily.isoscelesProperty`,
          defaultMessage: `Two sides and their opposite angles stay equal.`,
        },
        scalene: {
          id: `learningBlock.triangleFamily.scaleneProperty`,
          defaultMessage: `All three sides stay different.`,
        },
        acute: {
          id: `learningBlock.triangleFamily.acuteProperty`,
          defaultMessage: `All angles stay below 90 degrees.`,
        },
        obtuse: {
          id: `learningBlock.triangleFamily.obtuseProperty`,
          defaultMessage: `One angle stays above 90 degrees.`,
        },
      })),
      (P = t({
        equilateral: {
          id: `learningBlock.triangleFamily.equilateralControls`,
          defaultMessage: `Drag any vertex to resize the equilateral triangle while all sides remain equal.`,
        },
        isosceles: {
          id: `learningBlock.triangleFamily.isoscelesControls`,
          defaultMessage: `Drag a base point to mirror the opposite side, or drag the apex to reposition the isosceles triangle.`,
        },
        scalene: {
          id: `learningBlock.triangleFamily.scaleneControls`,
          defaultMessage: `Drag any vertex to reshape the scalene triangle while keeping all side lengths different.`,
        },
        acute: {
          id: `learningBlock.triangleFamily.acuteControls`,
          defaultMessage: `Drag any vertex to reshape the acute triangle while keeping every angle less than ninety degrees.`,
        },
        obtuse: {
          id: `learningBlock.triangleFamily.obtuseControls`,
          defaultMessage: `Drag any vertex to reshape the obtuse triangle while keeping one angle greater than ninety degrees.`,
        },
      })),
      (fe = [`A`, `B`, `C`]),
      (F = (e, t, n) => Math.min(Math.max(e, t), n)),
      (I = (e) => ({ x: F(e.x, S, b - S), y: F(e.y, C, x - S) })),
      (L = (e) => ({ x: e.x, y: e.y })),
      (R = (e) => [L(e[0]), L(e[1]), L(e[2])]),
      (pe = (e, t, n) => {
        let r = n / 2,
          i = n * M;
        return [
          { x: e - r, y: t },
          { x: e + r, y: t },
          { x: e, y: t - i },
        ];
      }),
      (z = {
        equilateral: pe(160, 192, 128),
        isosceles: [
          { x: 78, y: 190 },
          { x: 242, y: 190 },
          { x: 160, y: 78 },
        ],
        scalene: [
          { x: 72, y: 198 },
          { x: 252, y: 186 },
          { x: 138, y: 78 },
        ],
        acute: [
          { x: 86, y: 196 },
          { x: 238, y: 186 },
          { x: 164, y: 78 },
        ],
        obtuse: [
          { x: 84, y: 194 },
          { x: 252, y: 196 },
          { x: 136, y: 124 },
        ],
      }),
      (B = (e) => (e ? Number.isFinite(e.x) && Number.isFinite(e.y) : !1)),
      (V = (e, t) => Math.abs(e.x - t.x) < 0.01 && Math.abs(e.y - t.y) < 0.01),
      (H = (e, t) => V(e[0], t[0]) && V(e[1], t[1]) && V(e[2], t[2])),
      (U = (e, t, n) =>
        t === 0
          ? [n, e[1], e[2]]
          : t === 1
            ? [e[0], n, e[2]]
            : [e[0], e[1], n]),
      (W = (e, t) => Math.hypot(e.x - t.x, e.y - t.y)),
      (G = (e, t) => {
        let n = e.x - t.x,
          r = e.y - t.y;
        return n * n + r * r;
      }),
      (me = (e) => ({
        x: (e[0].x + e[1].x + e[2].x) / 3,
        y: (e[0].y + e[1].y + e[2].y) / 3,
      })),
      (K = (e) => {
        let t = Math.hypot(e.x, e.y);
        return t <= 2 ** -52 ? null : { x: e.x / t, y: e.y / t };
      }),
      (q = (e, t, n) => I({ x: e.x + t.x * n, y: e.y + t.y * n })),
      (he = (e, t, n) => [
        { x: e[0].x + t, y: e[0].y + n },
        { x: e[1].x + t, y: e[1].y + n },
        { x: e[2].x + t, y: e[2].y + n },
      ]),
      (ge = (e) => {
        let t = -1 / 0,
          n = 1 / 0,
          r = -1 / 0,
          i = 1 / 0;
        for (let a of e)
          ((t = Math.max(t, S - a.x)),
            (n = Math.min(n, b - S - a.x)),
            (r = Math.max(r, C - a.y)),
            (i = Math.min(i, x - S - a.y)));
        return { minDx: t, maxDx: n, minDy: r, maxDy: i };
      }),
      (_e = (e) => (e === 0 ? [1, 2] : e === 1 ? [0, 2] : [0, 1])),
      (ve = (e) => {
        let t = [];
        for (let n of e) {
          let e = K(n);
          e && (t.some((t) => t.x * e.x + t.y * e.y > 0.995) || t.push(e));
        }
        return t.length > 0
          ? t
          : [
              { x: 1, y: 0 },
              { x: -1, y: 0 },
              { x: 0, y: 1 },
              { x: 0, y: -1 },
            ];
      }),
      (J = (e, t, n) => {
        let r = me(e),
          i = e[n],
          a = e[t],
          o = K({ x: i.x - r.x, y: i.y - r.y }) ?? { x: 0, y: -1 },
          s = { x: -o.y, y: o.x },
          c = K({ x: i.x - a.x, y: i.y - a.y }) ?? o;
        return ve([
          o,
          { x: -o.x, y: -o.y },
          s,
          { x: -s.x, y: -s.y },
          c,
          { x: -c.x, y: -c.y },
        ]);
      }),
      (ye = (e, t, n) => n.reduce((n, r) => n + W(e[r], t[r]), 0)),
      (Y = (e) => {
        let [t, n, r] = e;
        return [W(t, n), W(n, r), W(r, t)];
      }),
      (X = (e, t, n) => {
        let r = t.x - e.x,
          i = t.y - e.y,
          a = n.x - e.x,
          o = n.y - e.y,
          s = Math.hypot(r, i),
          c = Math.hypot(a, o);
        if (s <= 2 ** -52 || c <= 2 ** -52) return NaN;
        let l = r * a + i * o,
          u = F(l / (s * c), -1, 1);
        return (Math.acos(u) * 180) / Math.PI;
      }),
      (Z = (e) => {
        let [t, n, r] = e;
        return [X(t, n, r), X(n, t, r), X(r, t, n)];
      }),
      (be = (e) => {
        let [t, n, r] = e,
          i = (n.x - t.x) * (r.y - t.y) - (n.y - t.y) * (r.x - t.x);
        return Math.abs(i) / 2;
      }),
      (Q = (e) => {
        let [t, n, r] = Y(e);
        return t < T || n < T || r < T ? !1 : be(e) >= E;
      }),
      (xe = (e, t) => {
        let [n, r, i] = e;
        return (
          Math.abs(n - r) >= t && Math.abs(n - i) >= t && Math.abs(r - i) >= t
        );
      }),
      (Se = (e) => xe(Y(e), D)),
      (Ce = (e) => {
        let [t, n, r] = [G(e[0], e[1]), G(e[1], e[2]), G(e[2], e[0])].sort(
          (e, t) => e - t,
        );
        return r < t + n - O;
      }),
      (we = (e) => {
        let [t, n, r] = [G(e[0], e[1]), G(e[1], e[2]), G(e[2], e[0])].sort(
          (e, t) => e - t,
        );
        return r > t + n + O;
      }),
      (Te = (e) => {
        let [t, n, r] = e,
          i = Y(e),
          a = (t.x + n.x) / 2,
          o = Math.abs(a - r.x) <= k,
          s = Math.abs(t.y - n.y) <= k,
          c = Math.abs(i[1] - i[2]) <= Math.max(A, i[1] * 0.004);
        return o && s && c;
      }),
      (Ee = (e) => {
        let t = Y(e),
          n = Math.min(...t),
          r = Math.max(...t);
        return r - n <= Math.max(A, r * 0.004);
      }),
      (De = (e, t) =>
        Q(t)
          ? e === `equilateral`
            ? Ee(t)
            : e === `isosceles`
              ? Te(t)
              : e === `scalene`
                ? Se(t)
                : e === `acute`
                  ? Ce(t)
                  : we(t)
          : !1),
      (Oe = (e, t) => {
        if (!Array.isArray(t) || t.length !== 3) return R(z[e]);
        let [n, r, i] = t;
        if (!B(n) || !B(r) || !B(i)) return R(z[e]);
        let a = [I(n), I(r), I(i)];
        return De(e, a) ? a : R(z[e]);
      }),
      (ke = (e) => {
        let [t, n] = _e(e.draggedIndex),
          r = [t, n],
          i = null,
          a = 1 / 0,
          o = (t) => {
            if (!Q(t) || !e.predicate(t)) return;
            let n = ye(t, e.candidatePoints, r);
            n < a && ((i = t), (a = n));
          };
        for (let t of r) {
          let n = J(e.candidatePoints, e.draggedIndex, t);
          for (let r of le)
            for (let i of n) {
              let n = q(e.candidatePoints[t], i, r);
              o(U(e.candidatePoints, t, n));
            }
        }
        if (i) return i;
        let s = J(e.candidatePoints, e.draggedIndex, t),
          c = J(e.candidatePoints, e.draggedIndex, n);
        for (let r of N)
          for (let i of s) {
            let a = q(e.candidatePoints[t], i, r),
              s = U(e.candidatePoints, t, a);
            o(s);
            for (let e of N)
              for (let t of c) {
                let r = q(s[n], t, e);
                o(U(s, n, r));
              }
          }
        return i;
      }),
      (Ae = (e) => {
        let t = I(e.desiredPoint),
          n = U(e.previousPoints, e.draggedIndex, t);
        if (Q(n) && e.predicate(n)) return n;
        let r = ke({ ...e, candidatePoints: n });
        if (r && !H(r, e.previousPoints)) return r;
        let i = e.previousPoints[e.draggedIndex],
          a = { x: t.x - i.x, y: t.y - i.y },
          { minDx: o, maxDx: s, minDy: c, maxDy: l } = ge(e.previousPoints),
          u = { x: F(a.x, o, s), y: F(a.y, c, l) },
          d = he(e.previousPoints, u.x, u.y);
        return Q(d) && e.predicate(d) && !H(d, e.previousPoints) ? d : null;
      }),
      (je = ({ previousPoints: e, draggedIndex: t, desiredPoint: n }) => {
        let r = I(n),
          i = e[2].x,
          a = (e[0].y + e[1].y) / 2,
          o = Math.max((e[1].x - e[0].x) / 2, j),
          s = e[2].y;
        (t === 2
          ? ((i = r.x), (s = r.y))
          : ((o = Math.abs(r.x - i)), (a = r.y)),
          (i = F(i, S + j, b - S - j)));
        let c = Math.min(i - S, b - S - i);
        if (c < j) return null;
        ((o = F(o, j, c)),
          (i = F(i, S + o, b - S - o)),
          (a = F(a, 122, x - S)));
        let l = a - se;
        if (l <= C) return null;
        s = F(s, C, l);
        let u = [
          { x: i - o, y: a },
          { x: i + o, y: a },
          { x: i, y: s },
        ];
        return De(`isosceles`, u) ? u : null;
      }),
      (Me = ({ previousPoints: e, draggedIndex: t, desiredPoint: n }) => {
        let r = I(n),
          i = (e[0].x + e[1].x) / 2,
          a = (e[0].y + e[1].y) / 2,
          o = Math.max(W(e[0], e[1]), T);
        (t === 2
          ? ((i = r.x), (o = (2 * (a - r.y)) / Math.sqrt(3)))
          : ((o = 2 * Math.abs(r.x - i)), (a = r.y)),
          (i = F(i, S + T / 2, b - S - T / 2)),
          (o = Math.max(o, T)));
        let s = 2 * Math.min(i - S, b - S - i),
          c = (a - C) / M,
          l = Math.min(s, c);
        if (!Number.isFinite(l) || l < T) return null;
        o = F(o, T, l);
        let u = o * M;
        a = F(a, C + u, x - S);
        let d = Math.min(s, (a - C) / M);
        if (d < T) return null;
        ((o = F(o, T, d)), (i = F(i, S + o / 2, b - S - o / 2)));
        let f = pe(i, a, o);
        return De(`equilateral`, f) ? f : null;
      }),
      (Ne = (e, t, n, r) =>
        e === `equilateral`
          ? Me({ previousPoints: t, draggedIndex: n, desiredPoint: r })
          : e === `isosceles`
            ? je({ previousPoints: t, draggedIndex: n, desiredPoint: r })
            : Ae(
                e === `scalene`
                  ? {
                      previousPoints: t,
                      draggedIndex: n,
                      desiredPoint: r,
                      predicate: Se,
                    }
                  : e === `acute`
                    ? {
                        previousPoints: t,
                        draggedIndex: n,
                        desiredPoint: r,
                        predicate: Ce,
                      }
                    : {
                        previousPoints: t,
                        draggedIndex: n,
                        desiredPoint: r,
                        predicate: we,
                      },
              )),
      (Pe = (e, t) => Math.abs(e - t) <= Math.max(A, Math.max(e, t) * ce)),
      (Fe = (e) => {
        let t = [0, 1, 2],
          n = (e) => {
            if (t[e] === e) return e;
            let r = n(t[e]);
            return ((t[e] = r), r);
          },
          r = (e, r) => {
            let i = n(e),
              a = n(r);
            i !== a && (t[a] = i);
          };
        for (let [t, n] of [
          [0, 1],
          [1, 2],
          [0, 2],
        ])
          Pe(e[t].length, e[n].length) && r(t, n);
        let i = new Map();
        return (
          e.forEach((e, t) => {
            let r = n(t),
              a = i.get(r) ?? [];
            (a.push(e), i.set(r, a));
          }),
          Array.from(i.values())
            .filter((e) => e.length >= 2)
            .sort((e, t) => t.length - e.length)
        );
      }),
      (Ie = (e) =>
        e <= 1 ? [0.5] : e === 2 ? [0.45, 0.55] : [0.41, 0.5, 0.59]),
      (Le = (e, t) => {
        let n = { x: e.end.x - e.start.x, y: e.end.y - e.start.y },
          r = Math.hypot(n.x, n.y);
        if (r <= 2 ** -52) return [];
        let i = { x: -n.y / r, y: n.x / r };
        return Ie(t).map((t) => {
          let r = { x: e.start.x + n.x * t, y: e.start.y + n.y * t };
          return {
            x1: r.x - i.x * 4,
            y1: r.y - i.y * 4,
            x2: r.x + i.x * 4,
            y2: r.y + i.y * 4,
          };
        });
      }),
      (Re = (e, t) => {
        if (!t) return null;
        let n = t.getBoundingClientRect();
        return !n.width || !n.height
          ? null
          : {
              x: ((e.clientX - n.left) / n.width) * b,
              y: ((e.clientY - n.top) / n.height) * x,
            };
      }),
      (ze = (e) => e.toFixed(1).replace(/0+$/, ``).replace(/\.$/, ``)),
      ($ = (e) =>
        Number.isFinite(e) ? e.toFixed(1).replace(/\.0$/, ``) : `--`),
      (Be = (e, t) => F(x / 2 - (e + t) / 2, w - e, x - w - t)),
      (Ve = (e) => ({ points: R(z[e]) })),
      (He = ({ variant: e }) => {
        "use forget";
        let t = i();
        return (0, y.jsx)(f, { screenReaderContent: t.formatMessage(P[e]) });
      }),
      (Ue = ({ values: e, variant: t }) => {
        "use forget";
        let n = i(),
          r = Oe(t, e.points),
          [a, o, s] = Y(r),
          [c, l, u] = Z(r),
          f = (e) => n.formatNumber(e, { maximumFractionDigits: 1 }),
          m = {
            angleA: f(c),
            angleB: f(l),
            angleC: f(u),
            ab: f(a),
            bc: f(o),
            ca: f(s),
            largestAngle: f(Math.max(c, l, u)),
          },
          h =
            t === `equilateral`
              ? n.formatMessage(
                  {
                    id: `learningBlock.triangleFamily.equilateralCaption`,
                    defaultMessage: `Three {angleA}° angles and three equal sides of length {ab}`,
                  },
                  m,
                )
              : t === `isosceles`
                ? n.formatMessage(
                    {
                      id: `learningBlock.triangleFamily.isoscelesCaption`,
                      defaultMessage: `Equal sides {bc} and {ca} make equal base angles {angleA}° and {angleB}°`,
                    },
                    m,
                  )
                : t === `scalene`
                  ? n.formatMessage(
                      {
                        id: `learningBlock.triangleFamily.scaleneCaption`,
                        defaultMessage: `Side lengths {ab}, {bc}, and {ca} make three different angles: {angleA}°, {angleB}°, and {angleC}°`,
                      },
                      m,
                    )
                  : t === `acute`
                    ? n.formatMessage(
                        {
                          id: `learningBlock.triangleFamily.acuteCaption`,
                          defaultMessage: `Angles {angleA}°, {angleB}°, and {angleC}° are all less than 90°`,
                        },
                        m,
                      )
                    : n.formatMessage(
                        {
                          id: `learningBlock.triangleFamily.obtuseCaption`,
                          defaultMessage: `The largest angle is {largestAngle}°, so this triangle is obtuse`,
                        },
                        m,
                      );
        return (0, y.jsx)(p, { children: (0, y.jsx)(d, { children: h }) });
      }),
      (We = ({
        values: e,
        setValues: t,
        content: r,
        presentationMode: a,
        variant: o,
      }) => {
        "use forget";
        let s = i(),
          l = (0, v.useRef)(null),
          u = (0, v.useRef)(null),
          [d, f] = (0, v.useState)(!1),
          p = a === `thumbnail`,
          g = (0, v.useMemo)(() => Oe(o, e.points), [o, e.points]),
          [_, S, C] = g,
          [w, T, E] = Y(g),
          [D, O, k] = Z(g),
          A = { x: (_.x + S.x + C.x) / 3, y: (_.y + S.y + C.y) / 3 },
          se = Fe([
            { id: `AB`, start: _, end: S, length: w },
            { id: `BC`, start: S, end: C, length: T },
            { id: `CA`, start: C, end: _, length: E },
          ]).flatMap((e, t) =>
            e.flatMap((e) =>
              Le(e, t + 1).map((n, r) => ({
                key: `${e.id}-group-${t}-segment-${r}`,
                ...n,
              })),
            ),
          ),
          j = [
            {
              value: $(D),
              point: h(_, A, { avoidPoints: o === `scalene` ? g : void 0 }),
            },
            {
              value: $(O),
              point: h(S, A, { avoidPoints: o === `scalene` ? g : void 0 }),
            },
            {
              value: $(k),
              point: h(C, A, { avoidPoints: o === `scalene` ? g : void 0 }),
            },
          ],
          M = p
            ? Be(
                Math.min(
                  ...g.map((e) => e.y - ae),
                  ...j.map((e) => e.point.y - oe),
                ),
                Math.max(
                  ...g.map((e) => e.y + ae),
                  ...j.map((e) => e.point.y + oe),
                ),
              )
            : 0,
          ce = s.formatMessage(ue[o]),
          le = `${ce}. ${s.formatMessage(de[o])} Side lengths are AB ${ze(w)}, BC ${ze(T)}, and CA ${ze(E)}. Angles are A ${$(D)} degrees, B ${$(O)} degrees, and C ${$(k)} degrees.`,
          N = (e) => (t) => {
            let n = Re(t, l.current);
            if (n) {
              ((u.current = { index: e, pointerId: t.pointerId, lastPoint: n }),
                f(!0));
              try {
                l.current?.setPointerCapture(t.pointerId);
              } catch {}
              (t.preventDefault(), t.stopPropagation());
            }
          },
          P = (e, n) => {
            t((t) => {
              let r = Oe(o, t.points),
                i = r[e],
                a = { x: i.x + n.x, y: i.y + n.y },
                s = Ne(o, r, e, a);
              return !s || H(s, r) ? t : { ...t, points: s };
            }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          F = (e) => {
            if (!u.current || u.current.pointerId !== e.pointerId) return;
            let t = Re(e, l.current);
            if (!t) return;
            let n = t.x - u.current.lastPoint.x,
              r = t.y - u.current.lastPoint.y;
            if (n === 0 && r === 0) return;
            let i = u.current.index;
            ((u.current = { ...u.current, lastPoint: t }),
              P(i, { x: n, y: r }),
              e.preventDefault());
          },
          I = (e) => (t) => {
            let n = ee(t.key, t.shiftKey ? 12 : 6);
            n && (P(e, n), t.preventDefault(), t.stopPropagation());
          },
          L = (e) => {
            if (u.current && u.current.pointerId === e.pointerId) {
              ((u.current = null), f(!1));
              try {
                l.current?.releasePointerCapture(e.pointerId);
              } catch {}
            }
          };
        return (0, y.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${p || o === `isosceles` || o === `scalene` ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, y.jsx)(`svg`, {
            ref: l,
            viewBox: `0 0 ${b} ${x}`,
            role: `img`,
            "aria-label": r || le,
            className: n(
              `h-auto max-h-full w-full`,
              d && !p && `cursor-grabbing`,
            ),
            onPointerMove: F,
            onPointerUp: L,
            onPointerCancel: L,
            children: (0, y.jsxs)(`g`, {
              transform: M === 0 ? void 0 : `translate(0 ${M})`,
              children: [
                (0, y.jsx)(ie, { points: g }),
                (0, y.jsx)(`line`, {
                  x1: _.x,
                  y1: _.y,
                  x2: S.x,
                  y2: S.y,
                  stroke: ne,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                (0, y.jsx)(`line`, {
                  x1: S.x,
                  y1: S.y,
                  x2: C.x,
                  y2: C.y,
                  stroke: ne,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                (0, y.jsx)(`line`, {
                  x1: C.x,
                  y1: C.y,
                  x2: _.x,
                  y2: _.y,
                  stroke: ne,
                  strokeWidth: 2,
                  strokeLinecap: `round`,
                }),
                se.map((e) =>
                  (0, y.jsx)(
                    `line`,
                    {
                      x1: e.x1,
                      y1: e.y1,
                      x2: e.x2,
                      y2: e.y2,
                      stroke: re,
                      strokeWidth: 1.8,
                      strokeLinecap: `round`,
                    },
                    e.key,
                  ),
                ),
                j.map((e, t) =>
                  (0, y.jsx)(m, { center: e.point, label: `${e.value}°` }, t),
                ),
                [0, 1, 2].map((e) => {
                  let t = g[e];
                  return (0, y.jsx)(
                    te,
                    {
                      cx: t.x,
                      cy: t.y,
                      isThumbnail: p,
                      ariaLabel: s.formatMessage(
                        {
                          id: `learningBlock.triangleFamily.vertexAriaLabel`,
                          defaultMessage: `{title} vertex {vertex}. Use arrow keys to reshape the triangle.`,
                        },
                        { title: ce, vertex: fe[e] },
                      ),
                      onKeyDown: I(e),
                      onPointerDown: N(e),
                    },
                    e,
                  );
                }),
              ],
            }),
          }),
        });
      }));
  }))();
}
export { Z as a, Ve as i, He as n, Ge as o, We as r, Ue as t };
//# sourceMappingURL=triangle-family-visualization-a52e9b31b818.js.map
