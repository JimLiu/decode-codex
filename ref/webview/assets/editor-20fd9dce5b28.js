import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $x as n,
  Av as r,
  B5 as i,
  CT as a,
  Fv as o,
  Gx as s,
  Hcn as c,
  L4 as l,
  Lv as ee,
  ME as u,
  Mv as d,
  Nin as f,
  Nv as p,
  Oin as m,
  PE as h,
  Pv as g,
  R9 as _,
  Rin as te,
  Ucn as v,
  Uv as y,
  Ux as b,
  Vv as x,
  Win as S,
  Wv as C,
  aS as ne,
  cfn as w,
  dE as T,
  eln as E,
  gIt as D,
  hIt as O,
  kE as k,
  kv as A,
  nS as re,
  oS as j,
  pE as ie,
  rS as ae,
  sfn as M,
  tS as oe,
  vtt as N,
  wT as P,
} from "./app-shared-122c56612a72.js";
import {
  XFn as se,
  ZFn as F,
  iIn as I,
  oIn as L,
} from "./app-initial-69cd8dbddec5.js";
import {
  c as R,
  i as z,
  n as ce,
  r as B,
  s as le,
  t as ue,
} from "./design-editor-state-b0f945784883.js";
import {
  n as de,
  s as V,
  t as fe,
} from "./quick-chat-floating-resize-handles-acf18e9fee9f.js";
function pe({
  bounds: e,
  obstacles: t,
  placement: n,
  viewportHeight: r,
  viewportTopInset: i,
  viewportWidth: a,
}) {
  let o = { height: e.height, width: e.width },
    s = [...U].sort((t, o) =>
      n === "default"
        ? U.indexOf(t) - U.indexOf(o)
        : me(e, t, r, i, a) - me(e, o, r, i, a),
    ),
    c = s.findIndex((n) => {
      let s = ge(n, o, r, i, a),
        c = new DOMRect(s.x, s.y, e.width, e.height);
      return t.every((e) => !d(c, e, H));
    }),
    l = he({
      obstacles: t,
      point: ge(c === -1 ? s[0] : s[c], o, r, i, a),
      size: o,
      viewportHeight: r,
      viewportTopInset: i,
      viewportWidth: a,
    });
  return { left: l.x, bottom: l.y + e.height };
}
function me(e, t, n, r, i) {
  let a = ge(t, e, n, r, i);
  return (e.left - a.x) ** 2 + (e.top - a.y) ** 2;
}
function he({
  obstacles: e,
  point: t,
  size: n,
  viewportHeight: i,
  viewportTopInset: a,
  viewportWidth: o,
}) {
  let s = (e) => ({
      x: (0, _e.default)(e.x, H, Math.max(H, o - n.width - H)),
      y: (0, _e.default)(e.y, a, Math.max(H, i - n.height - H)),
    }),
    c = s(t),
    l = e.flatMap((e) => {
      let { above: t, left: i, right: a, below: o } = r({ ...c, ...n }, e, H);
      return [t, i, a, o].map(s);
    });
  return A({ ...t, ...n }, e, [c, ...l], H) ?? c;
}
function ge(e, t, n, r, i) {
  let a = Math.round((i - t.width) / 2),
    o = i - t.width - 16,
    s = r,
    c = Math.round((r + n - 16 - t.height) / 2),
    l = n - t.height - 16;
  switch (e) {
    case `top-left`:
      return { x: 16, y: s };
    case `top-center`:
      return { x: a, y: s };
    case `top-right`:
      return { x: o, y: s };
    case `left-middle`:
      return { x: 16, y: c };
    case `right-middle`:
      return { x: o, y: c };
    case `bottom-left`:
      return { x: 16, y: l };
    case `bottom-center`:
      return { x: a, y: l };
    case `bottom-right`:
      return { x: o, y: l };
    case null:
      return { x: a, y: c };
  }
}
var _e, H, U;
function ve() {
  return (ve = e(() => {
    ((_e = t(S(), 1)),
      V(),
      (H = 8),
      (U = [
        `right-middle`,
        `bottom-right`,
        `bottom-left`,
        `bottom-center`,
        `left-middle`,
        `top-right`,
        `top-left`,
        `top-center`,
        null,
      ]));
  }))();
}
var W, G, ye;
function K() {
  return (K = e(() => {
    ((W = `_surface_xys76_1`),
      (G = `_primaryAction_xys76_9`),
      (ye = { surface: W, primaryAction: G }));
  }))();
}
function be(e) {
  let t = (0, Ne.c)(105),
    { children: r, headerAction: a, isOpen: o, onOpen: l, onClose: m } = e,
    h = te(),
    v = (0, q.useId)(),
    b = ie(),
    x = (0, q.useSyncExternalStore)(Oe, ke, De),
    S = (0, q.useSyncExternalStore)(Oe, Ae, Ee),
    C = (0, q.useSyncExternalStore)(o ? ee : Me, g, g),
    w = 46 * b + 16,
    T = (0, q.useRef)(null),
    E = (0, q.useRef)(null),
    D = (0, q.useRef)(null),
    O = (0, q.useRef)(null),
    k;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { position: null, size: null }), (t[0] = k))
    : (k = t[0]);
  let [A, j] = (0, q.useState)(k),
    [M, N] = (0, q.useState)(null),
    P;
  t[1] !== S || t[2] !== w || t[3] !== x
    ? ((P = (e) => {
        let t = n(e);
        N((e) =>
          e?.current.width === t.width && e.current.height === t.height
            ? e
            : { current: t, initial: e?.initial ?? t },
        );
        let r = e.target.getBoundingClientRect();
        r.width > 0 &&
          r.height > 0 &&
          j((e) =>
            e.position == null
              ? {
                  ...e,
                  position: pe({
                    bounds: {
                      height: r.height,
                      left: r.left,
                      top: r.top,
                      width: r.width,
                    },
                    obstacles: p(),
                    placement: `default`,
                    viewportHeight: S,
                    viewportTopInset: w,
                    viewportWidth: x,
                  }),
                }
              : e,
          );
      }),
      (t[1] = S),
      (t[2] = w),
      (t[3] = x),
      (t[4] = P))
    : (P = t[4]);
  let se = s(P),
    F = Math.max(0, (x - 16) / b),
    I = Math.max(0, (S - w - Y) / b),
    L;
  t[5] !== F || t[6] !== I
    ? ((L = { width: F, height: I }), (t[5] = F), (t[6] = I), (t[7] = L))
    : (L = t[7]);
  let R = L,
    z = A.position,
    ce;
  t[8] !== S || t[9] !== w || t[10] !== x
    ? ((ce = (e, t) => {
        let n = pe({
          bounds: {
            height: e.height,
            left: e.left,
            top: e.top,
            width: e.width,
          },
          obstacles: p(),
          placement: t,
          viewportHeight: S,
          viewportTopInset: w,
          viewportWidth: x,
        });
        j((e) =>
          e.position?.left === n.left && e.position.bottom === n.bottom
            ? e
            : { ...e, position: n },
        );
      }),
      (t[8] = S),
      (t[9] = w),
      (t[10] = x),
      (t[11] = ce))
    : (ce = t[11]);
  let B = ce,
    le;
  t[12] !== o ||
  t[13] !== M ||
  t[14] !== z ||
  t[15] !== B ||
  t[16] !== S ||
  t[17] !== w ||
  t[18] !== x
    ? ((le = () => {
        if (
          !o ||
          M == null ||
          z == null ||
          E.current != null ||
          D.current != null
        )
          return;
        let e = requestAnimationFrame(() => {
          if (E.current != null || D.current != null) return;
          let e = T.current;
          if (e == null || getComputedStyle(e).visibility === `hidden`) return;
          let t = e.getBoundingClientRect();
          t.width !== 0 &&
            t.height !== 0 &&
            (t.left < Y ||
              t.top < w ||
              t.right > x - Y ||
              t.bottom > S - Y ||
              p().some((e) => d(t, e, Y))) &&
            B(t, `nearest`);
        });
        return () => cancelAnimationFrame(e);
      }),
      (t[12] = o),
      (t[13] = M),
      (t[14] = z),
      (t[15] = B),
      (t[16] = S),
      (t[17] = w),
      (t[18] = x),
      (t[19] = le))
    : (le = t[19]);
  let ue;
  (t[20] !== o ||
  t[21] !== M ||
  t[22] !== z ||
  t[23] !== C ||
  t[24] !== B ||
  t[25] !== S ||
  t[26] !== w ||
  t[27] !== x
    ? ((ue = [o, M, z, C, B, S, w, x]),
      (t[20] = o),
      (t[21] = M),
      (t[22] = z),
      (t[23] = C),
      (t[24] = B),
      (t[25] = S),
      (t[26] = w),
      (t[27] = x),
      (t[28] = ue))
    : (ue = t[28]),
    (0, q.useEffect)(le, ue));
  let de;
  t[29] === m
    ? (de = t[30])
    : ((de = () => {
        ((E.current = null), (D.current = null), m());
      }),
      (t[29] = m),
      (t[30] = de));
  let V = de,
    me;
  t[31] === B
    ? (me = t[32])
    : ((me = (e) => {
        if (E.current?.pointerId !== e.pointerId) return;
        let t = T.current?.getBoundingClientRect();
        ((E.current = null),
          t != null && B(t, `nearest`),
          e.currentTarget.hasPointerCapture(e.pointerId) &&
            e.currentTarget.releasePointerCapture(e.pointerId));
      }),
      (t[31] = B),
      (t[32] = me));
  let he = me,
    ge;
  t[33] !== R.height ||
  t[34] !== R.width ||
  t[35] !== M ||
  t[36] !== w ||
  t[37] !== x ||
  t[38] !== b
    ? ((ge = (e, t) => {
        let n = D.current ?? T.current?.getBoundingClientRect();
        if (n == null || M == null) return;
        let r = Math.min(
            R.width,
            (e === `left` ? n.right - Y : x - Y - n.left) / b,
          ),
          i = Math.min(R.height, (n.bottom - w) / b),
          a = Math.min(t.width, r),
          o = Math.min(t.height, i),
          s = e === `left` ? n.right - a * b : n.left;
        ((O.current = new DOMRect(s, n.bottom - o * b, a * b, o * b)),
          j({
            position: { left: s, bottom: n.bottom },
            size: { width: a, height: o },
          }));
      }),
      (t[33] = R.height),
      (t[34] = R.width),
      (t[35] = M),
      (t[36] = w),
      (t[37] = x),
      (t[38] = b),
      (t[39] = ge))
    : (ge = t[39]);
  let _e = ge,
    H;
  t[40] !== V || t[41] !== l
    ? ((H = (e) => {
        e ? ((E.current = null), (D.current = null), j(Te), l()) : V();
      }),
      (t[40] = V),
      (t[41] = l),
      (t[42] = H))
    : (H = t[42]);
  let U;
  t[43] === h
    ? (U = t[44])
    : ((U = h.formatMessage({
        id: `visualization.annotationControls.open`,
        defaultMessage: `Adjust visualization`,
        description: `Accessible label for opening model-defined visualization controls in the annotation editor`,
      })),
      (t[43] = h),
      (t[44] = U));
  let ve;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ve = (0, J.jsx)(_, {})), (t[45] = ve))
    : (ve = t[45]);
  let W;
  t[46] === U
    ? (W = t[47])
    : ((W = (0, J.jsx)(ne, {
        asChild: !0,
        children: (0, J.jsx)(u, {
          className: `pointer-events-auto`,
          color: `outlineSurface`,
          size: `iconCircle`,
          "aria-label": U,
          children: ve,
        }),
      })),
      (t[46] = U),
      (t[47] = W));
  let G;
  t[48] !== z || t[49] !== S || t[50] !== w || t[51] !== x
    ? ((G = (0, J.jsx)(re, {
        virtualRef: {
          current: {
            getBoundingClientRect: () => {
              let e = T.current?.getBoundingClientRect() ?? new DOMRect(),
                t = je(
                  z ??
                    pe({
                      bounds: e,
                      obstacles: p(),
                      placement: `default`,
                      viewportHeight: S,
                      viewportTopInset: w,
                      viewportWidth: x,
                    }),
                  e,
                  x,
                  S,
                  w,
                );
              return new DOMRect(t.left, t.bottom, 0, 0);
            },
          },
        },
      })),
      (t[48] = z),
      (t[49] = S),
      (t[50] = w),
      (t[51] = x),
      (t[52] = G))
    : (G = t[52]);
  let K;
  t[53] === se
    ? (K = t[54])
    : ((K = (e) => {
        ((T.current = e), se(e));
      }),
      (t[53] = se),
      (t[54] = K));
  let be = A.size == null ? void 0 : Math.min(A.size.width, R.width),
    Pe = A.size == null ? void 0 : Math.min(A.size.height, R.height),
    X;
  t[55] !== R.height || t[56] !== R.width || t[57] !== be || t[58] !== Pe
    ? ((X = { width: be, height: Pe, maxWidth: R.width, maxHeight: R.height }),
      (t[55] = R.height),
      (t[56] = R.width),
      (t[57] = be),
      (t[58] = Pe),
      (t[59] = X))
    : (X = t[59]);
  let Fe;
  t[60] !== h || t[61] !== R || t[62] !== M || t[63] !== _e || t[64] !== B
    ? ((Fe =
        M == null
          ? null
          : (0, J.jsx)(fe, {
              currentSize: M.current,
              defaultSize: M.initial,
              extendIntoToolbar: !1,
              heightLabel: h.formatMessage({
                id: `visualization.annotationControls.resizeHeight`,
                defaultMessage: `Resize design controls height`,
                description: `Accessible label for the resize handle that changes the visualization design controls panel height`,
              }),
              maximumSize: R,
              minimumSize: {
                width: Math.min(M.initial.width, R.width),
                height: Math.min(M.initial.height, R.height),
              },
              widthLabel: h.formatMessage({
                id: `visualization.annotationControls.resizeWidth`,
                defaultMessage: `Resize design controls width`,
                description: `Accessible label for the resize handles that change the visualization design controls panel width`,
              }),
              onResize: _e,
              onResizeEnd: () => {
                let e = O.current;
                ((O.current = null),
                  (D.current = null),
                  e != null && B(e, `nearest`));
              },
              onResizingChange: (e) => {
                (e && (O.current = null),
                  (D.current = e
                    ? (T.current?.getBoundingClientRect() ?? null)
                    : null));
              },
            })),
      (t[60] = h),
      (t[61] = R),
      (t[62] = M),
      (t[63] = _e),
      (t[64] = B),
      (t[65] = Fe))
    : (Fe = t[65]);
  let Ie;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = c(ye.surface, `flex min-h-0 flex-1 flex-col overflow-hidden`)),
      (t[66] = Ie))
    : (Ie = t[66]);
  let Le;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (e) => {
        let t = T.current;
        !e.isPrimary ||
          e.button !== 0 ||
          t == null ||
          (e.target instanceof Element && e.target.closest(`button`) != null) ||
          (e.preventDefault(),
          (E.current = {
            pointerId: e.pointerId,
            startX: e.clientX,
            startY: e.clientY,
            rect: t.getBoundingClientRect(),
          }),
          e.currentTarget.setPointerCapture(e.pointerId));
      }),
      (t[67] = Le))
    : (Le = t[67]);
  let Z;
  t[68] !== S || t[69] !== w || t[70] !== x || t[71] !== b
    ? ((Z = (e) => {
        let t = E.current;
        t != null &&
          t.pointerId === e.pointerId &&
          (e.preventDefault(),
          j({
            size: { width: t.rect.width / b, height: t.rect.height / b },
            position: je(
              {
                left: t.rect.left + e.clientX - t.startX,
                bottom: t.rect.bottom + e.clientY - t.startY,
              },
              t.rect,
              x,
              S,
              w,
            ),
          }));
      }),
      (t[68] = S),
      (t[69] = w),
      (t[70] = x),
      (t[71] = b),
      (t[72] = Z))
    : (Z = t[72]);
  let Re;
  t[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Re = (0, J.jsx)(f, {
        id: `visualization.annotationControls.title`,
        defaultMessage: `Design controls`,
        description: `Title of a panel containing all model-defined visualization adjustment controls`,
      })),
      (t[73] = Re))
    : (Re = t[73]);
  let Q;
  t[74] === v
    ? (Q = t[75])
    : ((Q = (0, J.jsx)(`h2`, {
        id: v,
        className: `flex h-token-button-composer min-w-0 flex-1 items-center truncate px-2 text-base text-tertiary`,
        children: Re,
      })),
      (t[74] = v),
      (t[75] = Q));
  let $;
  t[76] === h
    ? ($ = t[77])
    : (($ = h.formatMessage({
        id: `visualization.annotationControls.close`,
        defaultMessage: `Close design controls`,
        description: `Accessible label for the button that closes the visualization design controls panel without discarding changes`,
      })),
      (t[76] = h),
      (t[77] = $));
  let ze;
  t[78] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ze = (0, J.jsx)(`span`, {
        className: `inline-flex`,
        children: (0, J.jsx)(i, {}),
      })),
      (t[78] = ze))
    : (ze = t[78]);
  let Be;
  t[79] !== V || t[80] !== $
    ? ((Be = (0, J.jsx)(u, {
        color: `ghostSecondary`,
        size: `icon`,
        "aria-label": $,
        onClick: V,
        children: ze,
      })),
      (t[79] = V),
      (t[80] = $),
      (t[81] = Be))
    : (Be = t[81]);
  let Ve;
  t[82] !== a || t[83] !== Be
    ? ((Ve = (0, J.jsxs)(`div`, {
        className: `flex shrink-0 gap-1`,
        children: [a, Be],
      })),
      (t[82] = a),
      (t[83] = Be),
      (t[84] = Ve))
    : (Ve = t[84]);
  let He;
  t[85] !== he || t[86] !== Z || t[87] !== Q || t[88] !== Ve
    ? ((He = (0, J.jsxs)(`div`, {
        className: `flex h-toolbar shrink-0 cursor-grab touch-none items-center px-3 select-none active:cursor-grabbing`,
        onLostPointerCapture: he,
        onPointerCancel: he,
        onPointerDown: Le,
        onPointerMove: Z,
        onPointerUp: he,
        children: [Q, Ve],
      })),
      (t[85] = he),
      (t[86] = Z),
      (t[87] = Q),
      (t[88] = Ve),
      (t[89] = He))
    : (He = t[89]);
  let Ue;
  t[90] !== r || t[91] !== He
    ? ((Ue = (0, J.jsxs)(y, { className: Ie, children: [He, r] })),
      (t[90] = r),
      (t[91] = He),
      (t[92] = Ue))
    : (Ue = t[92]);
  let We;
  t[93] !== K || t[94] !== X || t[95] !== Fe || t[96] !== Ue || t[97] !== v
    ? ((We = (0, J.jsxs)(ae, {
        ref: K,
        className: `relative z-50 flex w-92 flex-col text-default outline-hidden`,
        style: X,
        "aria-labelledby": v,
        align: `start`,
        collisionPadding: 0,
        hideWhenDetached: !0,
        side: `top`,
        sideOffset: 0,
        unstyled: !0,
        onOpenAutoFocus: we,
        onCloseAutoFocus: Ce,
        onEscapeKeyDown: Se,
        onFocusOutside: xe,
        children: [Fe, Ue],
      })),
      (t[93] = K),
      (t[94] = X),
      (t[95] = Fe),
      (t[96] = Ue),
      (t[97] = v),
      (t[98] = We))
    : (We = t[98]);
  let Ge;
  return (
    t[99] !== o || t[100] !== H || t[101] !== W || t[102] !== G || t[103] !== We
      ? ((Ge = (0, J.jsx)(`div`, {
          className: `pointer-events-none absolute inset-x-2 bottom-2 flex justify-end`,
          "data-testid": `visualization-annotation-ui`,
          children: (0, J.jsxs)(oe, {
            open: o,
            onOpenChange: H,
            children: [W, G, We],
          }),
        })),
        (t[99] = o),
        (t[100] = H),
        (t[101] = W),
        (t[102] = G),
        (t[103] = We),
        (t[104] = Ge))
      : (Ge = t[104]),
    Ge
  );
}
function xe(e) {
  return e.preventDefault();
}
function Se(e) {
  e.isComposing && e.preventDefault();
}
function Ce(e) {
  document.activeElement !== document.body && e.preventDefault();
}
function we(e) {
  return e.preventDefault();
}
function Te(e) {
  return { ...e, position: null };
}
function Ee() {
  return 0;
}
function De() {
  return 0;
}
function Oe(e) {
  return (
    window.addEventListener(`resize`, e),
    () => window.removeEventListener(`resize`, e)
  );
}
function ke() {
  return window.innerWidth;
}
function Ae() {
  return window.innerHeight;
}
function je(e, t, n, r, i) {
  return {
    left: (0, Pe.default)(e.left, Y, Math.max(Y, n - t.width - Y)),
    bottom: (0, Pe.default)(e.bottom, Math.min(r - Y, t.height + i), r - Y),
  };
}
function Me() {
  return () => {};
}
var Ne, Pe, q, J, Y;
function X() {
  return (X = e(() => {
    ((Ne = M()),
      v(),
      (Pe = t(S(), 1)),
      (q = w()),
      m(),
      T(),
      V(),
      de(),
      h(),
      C(),
      N(),
      j(),
      o(),
      b(),
      k(),
      ve(),
      K(),
      (J = E()),
      (Y = 8));
  }))();
}
function Fe(e) {
  let t = (0, Re.c)(63),
    {
      states: n,
      visibleIds: r,
      selectedId: i,
      isOpen: o,
      body: s,
      hasChanges: c,
      submitting: ee,
      onBodyChange: d,
      onSelect: f,
      onChange: p,
      onReset: m,
      onSubmit: h,
      onOpen: g,
      onClose: _,
    } = e,
    v = ee !== void 0 && ee,
    y = te(),
    b;
  t[0] !== s || t[1] !== c || t[2] !== v
    ? ((b = !v && (c || s.trim().length > 0)),
      (t[0] = s),
      (t[1] = c),
      (t[2] = v),
      (t[3] = b))
    : (b = t[3]);
  let S = b,
    C;
  t[4] === n ? (C = t[5]) : ((C = n.some(Le)), (t[4] = n), (t[5] = C));
  let ne = C,
    w;
  t[6] === y
    ? (w = t[7])
    : ((w = y.formatMessage({
        id: `visualization.annotationControls.resetAll`,
        defaultMessage: `Reset all`,
        description: `Button that restores the original values for all visualization adjustment controls`,
      })),
      (t[6] = y),
      (t[7] = w));
  let T = w,
    E;
  t[8] === y
    ? (E = t[9])
    : ((E = y.formatMessage({
        id: `visualization.annotationControls.sendChanges`,
        defaultMessage: `Send changes`,
        description: `Button that submits the selected visualization adjustments and optional user request to the task`,
      })),
      (t[8] = y),
      (t[9] = E));
  let D = E;
  if (n.length === 0) return null;
  let O = !ne || v,
    k;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, $.jsx)(`span`, {
        className: `inline-flex`,
        children: (0, $.jsx)(l, {}),
      })),
      (t[10] = k))
    : (k = t[10]);
  let A;
  t[11] !== m || t[12] !== T || t[13] !== O
    ? ((A = (0, $.jsx)(u, {
        "aria-label": T,
        color: `ghostSecondary`,
        disabled: O,
        size: `icon`,
        title: T,
        onClick: m,
        children: k,
      })),
      (t[11] = m),
      (t[12] = T),
      (t[13] = O),
      (t[14] = A))
    : (A = t[14]);
  let re;
  t[15] !== S || t[16] !== h
    ? ((re = (e) => {
        (e.preventDefault(), S && h());
      }),
      (t[15] = S),
      (t[16] = h),
      (t[17] = re))
    : (re = t[17]);
  let j;
  if (
    t[18] !== p ||
    t[19] !== f ||
    t[20] !== i ||
    t[21] !== n ||
    t[22] !== v ||
    t[23] !== r
  ) {
    let e;
    t[25] === r
      ? (e = t[26])
      : ((e = (e) => r == null || r.has(e.id)), (t[25] = r), (t[26] = e));
    let a;
    (t[27] !== p || t[28] !== f || t[29] !== i || t[30] !== v
      ? ((a = (e) =>
          (0, $.jsx)(
            Z,
            {
              state: e,
              selected: e.id === i,
              disabled: v,
              onSelect: f,
              onChange: p,
            },
            e.id,
          )),
        (t[27] = p),
        (t[28] = f),
        (t[29] = i),
        (t[30] = v),
        (t[31] = a))
      : (a = t[31]),
      (j = n.filter(e).map(a)),
      (t[18] = p),
      (t[19] = f),
      (t[20] = i),
      (t[21] = n),
      (t[22] = v),
      (t[23] = r),
      (t[24] = j));
  } else j = t[24];
  let ie;
  t[32] === j
    ? (ie = t[33])
    : ((ie = (0, $.jsx)(`div`, {
        className: `relative min-h-0 flex-1 overflow-y-auto overscroll-contain`,
        children: j,
      })),
      (t[32] = j),
      (t[33] = ie));
  let ae;
  t[34] === y
    ? (ae = t[35])
    : ((ae = y.formatMessage({
        id: `visualization.annotationControls.note`,
        defaultMessage: `Describe changes`,
        description: `Accessible label for an optional note sent with all visualization adjustments`,
      })),
      (t[34] = y),
      (t[35] = ae));
  let M;
  t[36] === y
    ? (M = t[37])
    : ((M = y.formatMessage({
        id: `visualization.annotationControls.notePlaceholder`,
        defaultMessage: `Describe these changes…`,
        description: `Placeholder for an optional note sent with all visualization adjustments`,
      })),
      (t[36] = y),
      (t[37] = M));
  let oe;
  t[38] === d
    ? (oe = t[39])
    : ((oe = (e) => d(e.currentTarget.value)), (t[38] = d), (t[39] = oe));
  let N;
  t[40] !== s || t[41] !== v || t[42] !== ae || t[43] !== M || t[44] !== oe
    ? ((N = (0, $.jsx)(I.Input, {
        layout: `single-line`,
        children: (0, $.jsx)(`textarea`, {
          className: `block h-5 max-h-5 min-h-0 w-full resize-none overflow-hidden border-0 bg-transparent p-0 font-sans text-base leading-5 text-default outline-none placeholder:text-tertiary placeholder:opacity-50`,
          "aria-label": ae,
          disabled: v,
          placeholder: M,
          rows: 1,
          value: s,
          onChange: oe,
          onKeyDown: Ie,
        }),
      })),
      (t[40] = s),
      (t[41] = v),
      (t[42] = ae),
      (t[43] = M),
      (t[44] = oe),
      (t[45] = N))
    : (N = t[45]);
  let P = !S,
    F;
  t[46] !== D || t[47] !== v || t[48] !== P
    ? ((F = (0, $.jsx)(`div`, {
        className: ye.primaryAction,
        children: (0, $.jsx)(I.FooterControls, {
          layout: `single-line`,
          children: (0, $.jsx)(se, {
            ariaLabel: D,
            disabled: P,
            Icon: a,
            isLoading: v,
            type: `submit`,
          }),
        }),
      })),
      (t[46] = D),
      (t[47] = v),
      (t[48] = P),
      (t[49] = F))
    : (F = t[49]);
  let L;
  t[50] !== N || t[51] !== F
    ? ((L = (0, $.jsx)(x, {
        className: `shrink-0`,
        children: (0, $.jsx)(I, {
          layout: `single-line`,
          radiusVariant: `single-line`,
          children: (0, $.jsx)(I.Body, {
            layout: `single-line`,
            children: (0, $.jsx)(I.AdaptiveFooter, {
              layout: `single-line`,
              input: N,
              leadingControls: null,
              trailingControls: F,
            }),
          }),
        }),
      })),
      (t[50] = N),
      (t[51] = F),
      (t[52] = L))
    : (L = t[52]);
  let R;
  t[53] !== ie || t[54] !== L || t[55] !== re
    ? ((R = (0, $.jsxs)(`form`, {
        className: `flex min-h-0 flex-1 flex-col`,
        onSubmit: re,
        children: [ie, L],
      })),
      (t[53] = ie),
      (t[54] = L),
      (t[55] = re),
      (t[56] = R))
    : (R = t[56]);
  let z;
  return (
    t[57] !== o || t[58] !== _ || t[59] !== g || t[60] !== R || t[61] !== A
      ? ((z = (0, $.jsx)(be, {
          headerAction: A,
          isOpen: o,
          onOpen: g,
          onClose: _,
          children: R,
        })),
        (t[57] = o),
        (t[58] = _),
        (t[59] = g),
        (t[60] = R),
        (t[61] = A),
        (t[62] = z))
      : (z = t[62]),
    z
  );
}
function Ie(e) {
  e.key === `Enter` &&
    !e.nativeEvent.isComposing &&
    (e.preventDefault(), e.currentTarget.form?.requestSubmit());
}
function Le(e) {
  return e.annotationControls?.controls.some((t) => {
    let n = e.annotationControlChanges?.find((e) => e.callback === t.callback);
    return n != null && n.value !== (n.previousValue ?? O(t));
  });
}
function Z(e) {
  let t = (0, Re.c)(25),
    { state: n, selected: r, disabled: i, onSelect: a, onChange: o } = e,
    s = (0, Q.useRef)(null),
    c,
    l;
  (t[0] === r
    ? ((c = t[1]), (l = t[2]))
    : ((c = () => {
        let e = s.current,
          t = e?.parentElement;
        r &&
          e != null &&
          t != null &&
          (t.scrollTop = Math.min(
            e.offsetTop,
            Math.max(
              t.scrollTop,
              e.offsetTop + e.offsetHeight - t.clientHeight,
            ),
          ));
      }),
      (l = [r]),
      (t[0] = r),
      (t[1] = c),
      (t[2] = l)),
    (0, Q.useEffect)(c, l));
  let ee;
  t[3] !== o || t[4] !== n
    ? ((ee = (e, t) => {
        o(n.id, ce(n, e, t));
      }),
      (t[3] = o),
      (t[4] = n),
      (t[5] = ee))
    : (ee = t[5]);
  let u = ee,
    d,
    f;
  t[6] !== a || t[7] !== n.id
    ? ((d = () => a(n.id)),
      (f = () => a(n.id)),
      (t[6] = a),
      (t[7] = n.id),
      (t[8] = d),
      (t[9] = f))
    : ((d = t[8]), (f = t[9]));
  let p;
  t[10] === n.targetLabel
    ? (p = t[11])
    : ((p = (0, $.jsx)(`h3`, {
        className: `min-w-0 truncate bg-text/5 px-4 py-2 text-base font-medium text-default select-none`,
        children: n.targetLabel,
      })),
      (t[10] = n.targetLabel),
      (t[11] = p));
  let m = !i,
    h;
  t[12] === u ? (h = t[13]) : ((h = (e) => u(e)), (t[12] = u), (t[13] = h));
  let g;
  t[14] !== n || t[15] !== m || t[16] !== h || t[17] !== u
    ? ((g = (0, $.jsx)(le, {
        children: (0, $.jsx)(B, {
          editorState: n,
          isEditable: m,
          onReset: h,
          onValueChange: u,
        }),
      })),
      (t[14] = n),
      (t[15] = m),
      (t[16] = h),
      (t[17] = u),
      (t[18] = g))
    : (g = t[18]);
  let _;
  return (
    t[19] !== n.targetLabel ||
    t[20] !== d ||
    t[21] !== f ||
    t[22] !== p ||
    t[23] !== g
      ? ((_ = (0, $.jsxs)(`section`, {
          ref: s,
          "aria-label": n.targetLabel,
          onFocusCapture: d,
          onPointerDownCapture: f,
          children: [p, g],
        })),
        (t[19] = n.targetLabel),
        (t[20] = d),
        (t[21] = f),
        (t[22] = p),
        (t[23] = g),
        (t[24] = _))
      : (_ = t[24]),
    _
  );
}
var Re, Q, $;
function ze() {
  return (ze = e(() => {
    ((Re = M()),
      D(),
      (Q = w()),
      m(),
      z(),
      ue(),
      R(),
      L(),
      F(),
      h(),
      C(),
      N(),
      P(),
      X(),
      K(),
      ($ = E()));
  }))();
}
ze();
export { Fe as VisualizationAnnotationEditor };
//# sourceMappingURL=editor-20fd9dce5b28.js.map
