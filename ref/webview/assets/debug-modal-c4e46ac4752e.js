import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  Gx as n,
  KJt as r,
  PE as i,
  Qcn as a,
  Ux as o,
  cfn as s,
  dE as c,
  eln as l,
  f7t as u,
  fE as d,
  kE as f,
  m7t as p,
  pC as m,
  pE as h,
  sfn as g,
  vtt as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import { Gqt as y, g6 as b, h6 as x } from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./panel-e840fb082c73.js";
function w() {
  return (w = e(() => {
    (g(), u(), s(), a(), y(), c(), o(), r(), S(), b(), l());
  }))();
}
function T(e) {
  let r = (0, A.c)(55),
    { headerActions: i, onClose: a } = e,
    o = p(t),
    s = h(),
    c = v(x),
    l;
  r[0] === s
    ? (l = r[1])
    : ((l = () => ({
        width: d(window.innerWidth, s),
        height: d(window.innerHeight, s),
      })),
      (r[0] = s),
      (r[1] = l));
  let [u, f] = (0, j.useState)(l),
    m;
  r[2] !== c || r[3] !== u
    ? ((m = c ?? k(u)), (r[2] = c), (r[3] = u), (r[4] = m))
    : (m = r[4]);
  let g;
  r[5] !== m || r[6] !== u
    ? ((g = O(m, u)), (r[5] = m), (r[6] = u), (r[7] = g))
    : (g = r[7]);
  let _ = g,
    y = (0, j.useRef)(null),
    b;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = () => {
        let e = () => E(y);
        return (
          window.addEventListener(`blur`, e),
          () => {
            (window.removeEventListener(`blur`, e), e());
          }
        );
      }),
      (r[8] = b))
    : (b = r[8]);
  let S;
  (r[9] === s ? (S = r[10]) : ((S = [s]), (r[9] = s), (r[10] = S)),
    (0, j.useEffect)(b, S));
  let w;
  r[11] !== u.height || r[12] !== u.width
    ? ((w = (e) => {
        let { width: t, height: n } = e.contentRect;
        (u.width !== t || u.height !== n) && (E(y), f({ width: t, height: n }));
      }),
      (r[11] = u.height),
      (r[12] = u.width),
      (r[13] = w))
    : (w = r[13]);
  let T = n(w),
    P;
  r[14] === _
    ? (P = r[15])
    : ((P = (e, t) => {
        e.isPrimary &&
          e.button === 0 &&
          y.current == null &&
          e.target instanceof Node &&
          e.currentTarget.contains(e.target) &&
          (e.preventDefault(),
          e.currentTarget.setPointerCapture(e.pointerId),
          (y.current = {
            pointerId: e.pointerId,
            target: e.currentTarget,
            operation: t,
            x: e.clientX,
            y: e.clientY,
            rect: _,
          }));
      }),
      (r[14] = _),
      (r[15] = P));
  let F = P,
    I;
  r[16] !== o || r[17] !== u || r[18] !== s
    ? ((I = (e) => {
        let t = y.current;
        if (t == null || t.pointerId !== e.pointerId) return;
        let n = d(e.clientX - t.x, s),
          r = d(e.clientY - t.y, s),
          i =
            t.operation === `move`
              ? { ...t.rect, x: t.rect.x + n, y: t.rect.y + r }
              : D(t.rect, n, r, u);
        o.set(x, O(i, u));
      }),
      (r[16] = o),
      (r[17] = u),
      (r[18] = s),
      (r[19] = I))
    : (I = r[19]);
  let L = I,
    R;
  r[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (e) => {
        y.current?.pointerId === e.pointerId && E(y);
      }),
      (r[20] = R))
    : (R = r[20]);
  let z = R,
    B;
  r[21] === s
    ? (B = r[22])
    : ((B = {
        width: `calc(100vw / var(--codex-window-zoom))`,
        height: `calc(100vh / var(--codex-window-zoom))`,
        zoom: s,
      }),
      (r[21] = s),
      (r[22] = B));
  let V;
  r[23] !== _.height || r[24] !== _.width || r[25] !== _.x || r[26] !== _.y
    ? ((V = { left: _.x, top: _.y, width: _.width, height: _.height }),
      (r[23] = _.height),
      (r[24] = _.width),
      (r[25] = _.x),
      (r[26] = _.y),
      (r[27] = V))
    : (V = r[27]);
  let H;
  r[28] === L
    ? (H = r[29])
    : ((H = (e) => {
        (L(e), z(e));
      }),
      (r[28] = L),
      (r[29] = H));
  let U;
  r[30] === F
    ? (U = r[31])
    : ((U = (e) => F(e, `move`)), (r[30] = F), (r[31] = U));
  let W;
  r[32] !== i || r[33] !== a || r[34] !== U
    ? ((W = (0, N.jsx)(C, {
        headerActions: i,
        onClose: a,
        onHeaderPointerDown: U,
      })),
      (r[32] = i),
      (r[33] = a),
      (r[34] = U),
      (r[35] = W))
    : (W = r[35]);
  let G;
  r[36] === F
    ? (G = r[37])
    : ((G = (e) => F(e, `resize`)), (r[36] = F), (r[37] = G));
  let K;
  r[38] !== _ || r[39] !== o || r[40] !== u
    ? ((K = (e) => {
        let t = e.shiftKey ? 40 : 10,
          n = 0,
          r = 0;
        bb68: switch (e.key) {
          case `ArrowRight`:
            n = t;
            break bb68;
          case `ArrowLeft`:
            n = -t;
            break bb68;
          case `ArrowDown`:
            r = t;
            break bb68;
          case `ArrowUp`:
            r = -t;
            break bb68;
          default:
            return;
        }
        (e.preventDefault(), e.stopPropagation(), o.set(x, D(_, n, r, u)));
      }),
      (r[38] = _),
      (r[39] = o),
      (r[40] = u),
      (r[41] = K))
    : (K = r[41]);
  let q;
  r[42] !== G || r[43] !== K
    ? ((q = (0, N.jsx)(`button`, {
        className: `absolute right-0 bottom-0 h-4 w-4 cursor-se-resize touch-none`,
        "aria-label": `Resize debug window with arrow keys`,
        type: `button`,
        onPointerDown: G,
        onKeyDown: K,
      })),
      (r[42] = G),
      (r[43] = K),
      (r[44] = q))
    : (q = r[44]);
  let J;
  r[45] !== V || r[46] !== H || r[47] !== W || r[48] !== q || r[49] !== L
    ? ((J = (0, N.jsxs)(`div`, {
        role: `dialog`,
        "aria-modal": !1,
        "aria-label": `Debug`,
        className: `pointer-events-auto absolute flex flex-col overflow-hidden rounded-2xl bg-surface-elevated-secondary text-default shadow-lg ring-[0.5px] ring-border no-drag`,
        style: V,
        onPointerMove: L,
        onPointerUp: H,
        onPointerCancel: z,
        onLostPointerCapture: z,
        children: [W, q],
      })),
      (r[45] = V),
      (r[46] = H),
      (r[47] = W),
      (r[48] = q),
      (r[49] = L),
      (r[50] = J))
    : (J = r[50]);
  let Y;
  return (
    r[51] !== B || r[52] !== J || r[53] !== T
      ? ((Y = (0, M.createPortal)(
          (0, N.jsx)(`div`, {
            ref: T,
            className: `pointer-events-none fixed inset-0 z-50`,
            style: B,
            children: J,
          }),
          document.body,
        )),
        (r[51] = B),
        (r[52] = J),
        (r[53] = T),
        (r[54] = Y))
      : (Y = r[54]),
    Y
  );
}
function E(e) {
  let t = e.current;
  ((e.current = null),
    t?.target.hasPointerCapture(t.pointerId) &&
      t.target.releasePointerCapture(t.pointerId));
}
function D(e, t, n, r) {
  return {
    ...e,
    width: Math.min(r.width - e.x, Math.max(P, e.width + t)),
    height: Math.min(r.height - e.y, Math.max(F, e.height + n)),
  };
}
function O(e, t) {
  let n = Math.min(36, t.height),
    r = Math.min(t.width, Math.max(P, e.width)),
    i = Math.min(t.height - n, Math.max(F, e.height));
  return {
    width: r,
    height: i,
    x: Math.min(t.width - r, Math.max(0, e.x)),
    y: Math.min(t.height - i, Math.max(n, e.y)),
  };
}
function k(e) {
  let t = Math.min(36, e.height),
    n = e.height - t,
    r = Math.min(920, Math.max(P, e.width - 32), e.width),
    i = Math.min(840, Math.max(F, n - 32), n);
  return {
    width: r,
    height: i,
    x: Math.round((e.width - r) / 2),
    y: t + Math.round((n - i) / 2),
  };
}
var A, j, M, N, P, F;
function I() {
  return (I = e(() => {
    ((A = g()),
      u(),
      (j = s()),
      (M = a()),
      c(),
      o(),
      r(),
      f(),
      S(),
      b(),
      (N = l()),
      (P = 480),
      (F = 320));
  }))();
}
function L() {
  return (L = e(() => {
    (g(), u(), s(), i(), m(), _(), r(), b(), l());
  }))();
}
function R(e) {
  let t = (0, z.c)(2),
    { onClose: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, B.jsxs)(B.Fragment, {
          children: [
            (0, B.jsx)(B.Fragment, { children: (0, B.jsx)(T, { onClose: n }) }),
            null,
          ],
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = g()), u(), s(), w(), I(), L(), b(), (B = l()));
  }))();
}
V();
export { R as DebugModal };
//# sourceMappingURL=debug-modal-c4e46ac4752e.js.map
