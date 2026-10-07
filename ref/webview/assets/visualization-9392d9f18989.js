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
  c as ee,
  d as g,
  f as te,
  l as ne,
  p as _,
  u as re,
} from "./triangle-visual-language-b231e2b57097.js";
import { n as v, t as y } from "./escape-latex-text-77b4ee5f398b.js";
var b,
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
  Q,
  $;
function ie() {
  return (ie = e(() => {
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
      (T = 90),
      (E = 22),
      (D = 220),
      (O = 1),
      (k = 24),
      (A = 12),
      (j = 6),
      (M = 16),
      (N = 40),
      (P = 20),
      (F = (e, t, n) => Math.min(n, Math.max(t, e))),
      (I = (e) => ({ x: F(e.x, w, 296), y: F(e.y, T, 216) })),
      (L = (e, t) => {
        if (!t) return null;
        let n = t.getBoundingClientRect();
        if (!n.width || !n.height) return null;
        let r = S / n.width,
          i = C / n.height;
        return I({ x: (e.clientX - n.left) * r, y: (e.clientY - n.top) * i });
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
          u = F(l / (s * c), -1, 1);
        return R(Math.acos(u));
      }),
      (B = (e, t) =>
        Number.isFinite(t)
          ? `${h(e, t, { minimumFractionDigits: O, maximumFractionDigits: O, useGrouping: !1 })}°`
          : `--`),
      (V = (e, t) => Math.hypot(e.x - t.x, e.y - t.y)),
      (H = (e) => {
        let [t, n, r] = e,
          i = (n.x - t.x) * (r.y - t.y) - (n.y - t.y) * (r.x - t.x);
        return Math.abs(i) / 2;
      }),
      (U = (e) => {
        let [t, n, r] = e;
        return V(t, n) < E || V(t, r) < E || V(n, r) < E ? !1 : H(e) >= D;
      }),
      (W = [
        { x: 98.8, y: 196 },
        { x: 221.2, y: 196 },
        { x: 160, y: 90 },
      ]),
      (G = [`A`, `B`, `C`]),
      (K = (e) => {
        if (
          !Array.isArray(e) ||
          e.length !== 3 ||
          e.some((e) => !Number.isFinite(e?.x) || !Number.isFinite(e?.y))
        )
          return W.map((e) => ({ ...e }));
        let t = e.map(I);
        return U(t) ? t : W.map((e) => ({ ...e }));
      }),
      (q = (e) => {
        let [t, n, r] = e;
        return [z(t, n, r), z(n, t, r), z(r, t, n)];
      }),
      (J = (e) => {
        if (e.length === 0) return k;
        let t = Math.min(...e.map((e) => e.y - 16));
        return F(Math.min(k, t - j), A, k);
      }),
      (Y = (e, t, n) =>
        e.map((e, r) => {
          let i = n?.[r];
          return i
            ? { x: F(e.x + i.x, N, S - N), y: F(e.y + i.y, P, C - P) }
            : g(e, t);
        })),
      (X = (e, t) => {
        let n = t.x - e.x,
          r = t.y - e.y,
          i = Math.hypot(n, r);
        return i <= 2 ** -52
          ? e
          : { x: e.x + (n / i) * 15, y: e.y + (r / i) * 15 };
      }),
      (Z = ({ values: e }) => {
        "use forget";
        let t = i(),
          n = q(K(e.points));
        return (0, x.jsx)(p, {
          children: (0, x.jsx)(d, {
            content: `${y(h(t, n[0], { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 }))}^\\circ+${y(h(t, n[1], { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 }))}^\\circ+${y(h(t, n[2], { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: !1 }))}^\\circ=180^\\circ`,
            format: `katex`,
          }),
        });
      }),
      (Q = () => {
        "use forget";
        return (0, x.jsx)(f, {
          screenReaderContent: (0, x.jsx)(x.Fragment, {
            children: (0, x.jsx)(n, {
              id: `learningBlock.triangleAngleSum.dragAnyVertexToChangeTheTriangle`,
              defaultMessage: `Drag any vertex to change the triangle. The angle labels update automatically and always add to 180 degrees.`,
            }),
          }),
        });
      }),
      ($ = ({ values: e, setValues: n, presentationMode: r }) => {
        "use forget";
        let a = i(),
          o = r === `thumbnail`,
          s = (0, b.useMemo)(() => K(e.points), [e.points]),
          l = (e, t) => {
            n((n) => {
              let r = K(n.points).map((e) => ({ ...e })),
                i = r[e];
              return !i || ((r[e] = I({ x: i.x + t.dx, y: i.y + t.dy })), !U(r))
                ? n
                : { ...n, points: r };
            }, c.CHATGPT_MATH_BLOCK_EDIT_TYPE_DRAG_POINT);
          },
          u = (0, b.useRef)(null),
          d = (0, b.useRef)(null),
          [f, p] = (0, b.useState)(null),
          [m, g] = (0, b.useState)(!1),
          [_, v, y] = s,
          T = (0, b.useMemo)(() => q(s), [s]),
          E = T.reduce((e, t) => (Number.isFinite(t) ? e + t : e), 0),
          D = a.formatMessage(
            {
              id: `learningBlock.triangleAngleSum.visualizationDescription`,
              defaultMessage: `Triangle angles are {angleA}, {angleB}, and {angleC}. Their sum is {sum} degrees.`,
            },
            {
              angleA: B(a, T[0]),
              angleB: B(a, T[1]),
              angleC: B(a, T[2]),
              sum: h(a, E, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
                useGrouping: !1,
              }),
            },
          ),
          O = (e) =>
            a.formatMessage(
              {
                id: `learningBlock.triangleAngleSum.vertexAriaLabel`,
                defaultMessage: `Vertex {vertex}. Use arrow keys to change the triangle angles.`,
              },
              { vertex: e },
            ),
          k = a.formatMessage({
            id: `learningBlock.triangleAngleSum.dragHint`,
            defaultMessage: `Drag the points`,
          }),
          A = { x: (_.x + v.x + y.x) / 3, y: (_.y + v.y + y.y) / 3 },
          j = Y(s, A, m ? f : null),
          N = j.map((e, t) => ({ center: e, label: B(a, T[t]) })),
          P = s.map((e, t) => X(e, j[t])),
          F = J(N.map(({ center: e }) => e)),
          R = (e) => (t) => {
            if (!l) return;
            let n = L(t, u.current);
            if (!n) return;
            p(
              N.map(({ center: e }, t) => ({
                x: e.x - s[t].x,
                y: e.y - s[t].y,
              })),
            );
            let r = t.currentTarget;
            (r && `setPointerCapture` in r && r.setPointerCapture(t.pointerId),
              (d.current = { index: e, lastX: n.x, lastY: n.y }),
              g(!0),
              t.preventDefault(),
              t.stopPropagation());
          },
          z = (e) => (t) => {
            let n = te(t.key, t.shiftKey ? 12 : 6);
            n &&
              (l(e, { dx: n.x, dy: n.y }),
              t.preventDefault(),
              t.stopPropagation());
          },
          V = (e) => {
            if (!d.current) return;
            let t = L(e, u.current);
            if (!t) return;
            let n = t.x - d.current.lastX,
              r = t.y - d.current.lastY;
            if (n === 0 && r === 0) return;
            let i = s.map((e) => ({ ...e })),
              a = i[d.current.index];
            a &&
              ((i[d.current.index] = I({ x: a.x + n, y: a.y + r })),
              U(i) &&
                ((d.current = { ...d.current, lastX: t.x, lastY: t.y }),
                l?.(d.current.index, { dx: n, dy: r }),
                e.preventDefault()));
          },
          H = (e) => {
            if (!d.current) return;
            let t = e.target;
            if (t instanceof HTMLElement)
              try {
                t.releasePointerCapture(e.pointerId);
              } catch {}
            ((d.current = null), p(null), g(!1));
          };
        return (0, x.jsx)(`div`, {
          className: `text-token-text-primary flex h-full w-full items-center justify-center ${o ? `` : `learning-block-wide-safe-bottom`}`,
          children: (0, x.jsxs)(`svg`, {
            ref: u,
            viewBox: `0 0 ${S} ${C}`,
            role: `img`,
            "aria-label": D,
            className: t(`h-auto max-h-full w-full`, m && `cursor-grabbing`),
            onPointerMove: V,
            onPointerUp: H,
            onPointerCancel: H,
            children: [
              o
                ? null
                : (0, x.jsx)(`foreignObject`, {
                    x: w,
                    y: F - M / 2,
                    width: 272,
                    height: M,
                    pointerEvents: `none`,
                    "aria-hidden": `true`,
                    children: (0, x.jsx)(`div`, {
                      className: `text-token-text-secondary h-full w-full truncate text-center text-xs leading-4`,
                      children: k,
                    }),
                  }),
              (0, x.jsx)(re, { points: s, strokeWidth: 2 }),
              s.map((e, t) =>
                (0, x.jsx)(
                  ne,
                  {
                    cx: e.x,
                    cy: e.y,
                    isThumbnail: o,
                    ariaLabel: O(G[t]),
                    onKeyDown: z(t),
                    onPointerDown: R(t),
                  },
                  t,
                ),
              ),
              o
                ? null
                : P.map((e, t) =>
                    (0, x.jsx)(
                      `foreignObject`,
                      {
                        x: e.x - 8,
                        y: e.y - 8,
                        width: 16,
                        height: 16,
                        pointerEvents: `none`,
                        "aria-hidden": `true`,
                        children: (0, x.jsx)(`div`, {
                          className: `text-token-text-primary flex h-full w-full items-center justify-center text-xs font-semibold`,
                          children: G[t],
                        }),
                      },
                      `vertex-label-${t}`,
                    ),
                  ),
              N.map((e, t) =>
                (0, x.jsx)(
                  ee,
                  { center: e.center, label: e.label },
                  `label-${t}`,
                ),
              ),
            ],
          }),
        });
      }));
  }))();
}
ie();
export {
  Z as TriangleAngleSumCaption,
  Q as TriangleAngleSumControls,
  $ as TriangleAngleSumVisualization,
};
//# sourceMappingURL=visualization-9392d9f18989.js.map
