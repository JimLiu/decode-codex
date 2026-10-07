import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AE as t,
  B5 as n,
  C$ as r,
  Ctn as ee,
  D$ as i,
  Ein as a,
  F4 as o,
  J4 as te,
  ME as s,
  N4 as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  QT as p,
  Qcn as m,
  R7t as h,
  Rin as ne,
  S$ as g,
  Stn as _,
  X6 as v,
  XT as y,
  aC as b,
  cfn as x,
  dE as S,
  eln as C,
  f7t as w,
  fE as T,
  iC as E,
  m7t as re,
  oE as ie,
  pE as D,
  sE as O,
  sfn as k,
  vtt as A,
  wtn as ae,
  xtn as j,
  y7t as M,
} from "./app-shared-122c56612a72.js";
import {
  AI as oe,
  DI as se,
  EFn as ce,
  ELn as le,
  GUt as ue,
  SI as N,
  TI as de,
  Xin as fe,
  _Gt as pe,
  _I as me,
  _Ln as P,
  art as he,
  bGt as ge,
  bKt as _e,
  ban as ve,
  cI as F,
  gGt as ye,
  gIn as I,
  gan as L,
  hI as R,
  hIn as be,
  irt as xe,
  kI as Se,
  lI as z,
  mIn as Ce,
  pI as B,
  qUt as we,
  ran as V,
  rrt as Te,
  sI as H,
  uI as U,
  vGt as Ee,
  vIn as De,
  wFn as W,
  xKt as Oe,
  yI as ke,
} from "./app-initial-69cd8dbddec5.js";
import { df as Ae, uf as je } from "./app-primary-1a9a7a89414a.js";
import {
  r as Me,
  t as G,
} from "./right-panel-composer-overlay-alignment-27af3e83d4bd.js";
import { r as Ne, t as Pe } from "./drop-zones-6dfee1893516.js";
import { n as K, t as Fe } from "./quick-chat-floating-surface-f2c2239cbc8a.js";
function Ie(e) {
  let t = (0, J.c)(33),
    {
      contextMenuTrigger: r,
      isCompact: ee,
      isDragging: u,
      open: d,
      onMinimize: f,
      onOpenChange: p,
    } = e,
    m = re(i),
    h = ne(),
    g = M(X),
    _;
  if (t[0] !== g || t[1] !== f || t[2] !== m) {
    _ =
      g === `hidden`
        ? []
        : [
            {
              id: `full-view`,
              icon: te,
              message: a({
                id: `quickChat.dock.openTab`,
                defaultMessage: `Open in full view`,
                description: `Opens the existing Chat in a tab that fills the workspace`,
              }),
              onSelect: () => {
                pe(m, `context_menu`, () =>
                  he(m, m.get(Oe).chat, { mode: `full` }),
                );
              },
            },
            {
              id: `left`,
              icon: c,
              enabled: g === `split`,
              message: a({
                id: `quickChat.dock.left`,
                defaultMessage: `Move to left pane`,
                description: `Moves the floating Chat into the left split pane beside the current content`,
              }),
              onSelect: () => {
                pe(m, `context_menu`, () => xe(m, m.get(Oe).chat, `left`));
              },
            },
            {
              id: `right`,
              icon: o,
              enabled: g === `split`,
              message: a({
                id: `quickChat.dock.right`,
                defaultMessage: `Move to right pane`,
                description: `Moves the floating Chat into the right split pane beside the current content`,
              }),
              onSelect: () => {
                pe(m, `context_menu`, () => xe(m, m.get(Oe).chat, `right`));
              },
            },
          ];
    let e;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = a({
          id: `quickChat.dock.minimizeComposer`,
          defaultMessage: `Minimize composer`,
          description: `Minimizes the floating composer to its compact minimized button`,
        })),
        (t[4] = e))
      : (e = t[4]);
    let r;
    (t[5] === f
      ? (r = t[6])
      : ((r = {
          id: `minimize`,
          icon: n,
          message: e,
          onSelect: f,
          selectAfterClose: !0,
        }),
        (t[5] = f),
        (t[6] = r)),
      _.push(r),
      (t[0] = g),
      (t[1] = f),
      (t[2] = m),
      (t[3] = _));
  } else _ = t[3];
  if (r != null) {
    let e;
    t[7] === r
      ? (e = t[8])
      : ((e = (0, Y.jsx)(`div`, { className: `contents`, children: r })),
        (t[7] = r),
        (t[8] = e));
    let n;
    return (
      t[9] !== _ || t[10] !== e
        ? ((n = (0, Y.jsx)(E, { disableNative: !0, items: _, children: e })),
          (t[9] = _),
          (t[10] = e),
          (t[11] = n))
        : (n = t[11]),
      n
    );
  }
  let b = !u && void 0,
    x = d || u,
    S;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, Y.jsx)(l, {
        id: `quickChat.dock.dragHint`,
        defaultMessage: `Drag to move · Click for options`,
        description: `Tooltip for the floating Chat grip that can be dragged to move the Chat or clicked to open docking options`,
      })),
      (t[12] = S))
    : (S = t[12]);
  let C;
  t[13] === h
    ? (C = t[14])
    : ((C = h.formatMessage({
        id: `quickChat.dock.menu`,
        defaultMessage: `Dock Chat`,
        description: `Opens a menu to place Chat in a tab or a left or right split pane`,
      })),
      (t[13] = h),
      (t[14] = C));
  let w = ee ? `composer` : `toolbar`,
    T;
  t[15] !== p || t[16] !== d
    ? ((T = (e) => {
        e.button === 0 &&
          !e.ctrlKey &&
          e.detail > 0 &&
          !e.defaultPrevented &&
          p?.(!d);
      }),
      (t[15] = p),
      (t[16] = d),
      (t[17] = T))
    : (T = t[17]);
  let ie;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Y.jsx)(v, {})), (t[18] = ie))
    : (ie = t[18]);
  let D;
  t[19] !== C || t[20] !== w || t[21] !== T
    ? ((D = (0, Y.jsx)(s, {
        className: `cursor-grab touch-none active:cursor-grabbing`,
        "aria-label": C,
        color: `ghostSecondary`,
        "data-quick-chat-drag-handle": !0,
        size: w,
        uniform: !0,
        onPointerDown: q,
        onClick: T,
        children: ie,
      })),
      (t[19] = C),
      (t[20] = w),
      (t[21] = T),
      (t[22] = D))
    : (D = t[22]);
  let O;
  t[23] !== _ || t[24] !== p || t[25] !== d || t[26] !== D
    ? ((O = (0, Y.jsx)(E, {
        disableNative: !0,
        trigger: `click`,
        align: `end`,
        open: d,
        onOpenChange: p,
        items: _,
        children: D,
      })),
      (t[23] = _),
      (t[24] = p),
      (t[25] = d),
      (t[26] = D),
      (t[27] = O))
    : (O = t[27]);
  let k;
  return (
    t[28] !== d || t[29] !== b || t[30] !== x || t[31] !== O
      ? ((k = (0, Y.jsx)(y, {
          open: b,
          triggerPopupOpen: d,
          disableHoverOpen: x,
          closeOnTriggerClick: !0,
          tooltipContent: S,
          children: O,
        })),
        (t[28] = d),
        (t[29] = b),
        (t[30] = x),
        (t[31] = O),
        (t[32] = k))
      : (k = t[32]),
    k
  );
}
function q(e) {
  e.button === 0 && !e.ctrlKey && e.preventDefault();
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = k()),
      w(),
      u(),
      P(),
      L(),
      f(),
      b(),
      A(),
      p(),
      d(),
      ye(),
      Te(),
      W(),
      _e(),
      (Y = C()),
      (X = h(i, ({ get: e }) =>
        e(le) == null || !e(ce)
          ? `hidden`
          : e(ve.activeTab$) == null
            ? `tab`
            : `split`,
      )));
  }))();
}
function Le(e) {
  let n = (0, Be.c)(64),
    {
      children: r,
      composerOnly: a,
      forceExpanded: o,
      showHeader: te,
      showComposerDivider: s,
      isHidden: c,
      persistPresentation: l,
      reserveContent: u,
      title: d,
      titleContent: f,
      statusState: p,
      titleStatusState: m,
      hasElicitation: h,
      renderCompletionPreviews: v,
      renderTranscript: y,
    } = e,
    b = a !== void 0 && a,
    x = o !== void 0 && o,
    S = te === void 0 ? !b : te,
    C = s === void 0 ? !b : s,
    w = c !== void 0 && c,
    E = l === void 0 || l,
    O = re(i),
    k = ne(),
    A = (0, Q.useContext)(Ee),
    ae = (0, Q.useContext)(je),
    j = M(Me),
    oe = (0, Q.useContext)(ue),
    N = D(),
    de = (0, Q.useRef)(null),
    me = (0, Q.useRef)(null),
    [P, he] = (0, Q.useState)(null),
    ge = M(ke),
    _e = M(Se),
    F = E ? _e : void 0;
  b && !S && (F = `compact`);
  let ye = M(De),
    I = h ?? ye,
    L = b && S,
    R = M(ve.activeTab$),
    z;
  n[0] === R ? (z = n[1]) : ((z = g(R)), (n[0] = R), (n[1] = z));
  let B = z,
    we = !ge && !I,
    [V, Te] = (0, Q.useState)(null),
    H;
  n[2] !== A || n[3] !== O
    ? ((H = (e) => {
        if (
          e == null ||
          !(e instanceof MouseEvent) ||
          e.type === `pointercancel` ||
          A == null ||
          O.get(le) == null ||
          !O.get(ce) ||
          O.get(ve.activeTab$) == null ||
          e.clientY < 0 ||
          e.clientY > window.innerHeight
        )
          return null;
        let t = A.getBoundingClientRect();
        return e.clientX <= t.left + He
          ? `left`
          : e.clientX >= t.right - He
            ? `right`
            : null;
      }),
      (n[2] = A),
      (n[3] = O),
      (n[4] = H))
    : (H = n[4]);
  let U = H,
    W;
  n[5] !== j?.left || n[6] !== j?.width || n[7] !== A || n[8] !== N
    ? ((W = () => {
        let e = de.current,
          t = me.current;
        if (A == null || e == null || t == null) return;
        let n = () => {
          let n = A.getBoundingClientRect();
          Object.assign(e.style, {
            height: `${T(n.height, N)}px`,
            left: `${T(j?.left ?? n.left, N)}px`,
            top: `${T(n.top, N)}px`,
            width: `${T(j?.width ?? n.width, N)}px`,
          });
          let r = t.getBoundingClientRect(),
            ee = T(r.height, N),
            i = T(r.width, N);
          he((e) =>
            e?.height === ee && e.width === i ? e : { height: ee, width: i },
          );
        };
        n();
        let r = new ResizeObserver(n);
        return (
          r.observe(A),
          r.observe(t),
          window.addEventListener(`resize`, n),
          () => {
            (r.disconnect(), window.removeEventListener(`resize`, n));
          }
        );
      }),
      (n[5] = j?.left),
      (n[6] = j?.width),
      (n[7] = A),
      (n[8] = N),
      (n[9] = W))
    : (W = n[9]);
  let Ae;
  if (
    (n[10] !== j || n[11] !== A || n[12] !== N
      ? ((Ae = [j, A, N]), (n[10] = j), (n[11] = A), (n[12] = N), (n[13] = Ae))
      : (Ae = n[13]),
    (0, Q.useLayoutEffect)(W, Ae),
    A == null)
  )
    return null;
  let G;
  n[14] === N ? (G = n[15]) : ((G = { zoom: N }), (n[14] = N), (n[15] = G));
  let Ne = oe ?? `0px`,
    K;
  n[16] === Ne
    ? (K = n[17])
    : ((K = { bottom: Ne }), (n[16] = Ne), (n[17] = K));
  let Ie;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, $.jsx)(`div`, {
        "aria-hidden": !0,
        className: `h-toolbar-pane shrink-0`,
      })),
      (n[18] = Ie))
    : (Ie = n[18]);
  let q;
  n[19] !== B ||
  n[20] !== R?.tabId ||
  n[21] !== r ||
  n[22] !== b ||
  n[23] !== P ||
  n[24] !== x ||
  n[25] !== U ||
  n[26] !== I ||
  n[27] !== k ||
  n[28] !== w ||
  n[29] !== we ||
  n[30] !== L ||
  n[31] !== A ||
  n[32] !== E ||
  n[33] !== v ||
  n[34] !== y ||
  n[35] !== u ||
  n[36] !== O ||
  n[37] !== C ||
  n[38] !== S ||
  n[39] !== p ||
  n[40] !== F ||
  n[41] !== ae ||
  n[42] !== d ||
  n[43] !== f ||
  n[44] !== m ||
  n[45] !== N
    ? ((q =
        P == null
          ? null
          : (0, $.jsx)(`div`, {
              hidden: w,
              inert: w,
              children: (0, $.jsx)(ee, {
                transformPagePoint: (e) => ({ x: e.x / N, y: e.y / N }),
                children: (0, $.jsx)(be, {
                  value: {
                    activeBrowserTabId: B,
                    isExpanding: !1,
                    isInsideOverlay: !0,
                    onAttachmentAdded: () => {
                      O.get(ve.activeTab$)?.tabId === R?.tabId &&
                        (O.get(ke) || se(O, { prefersReducedMotion: !0 }),
                        fe());
                    },
                    shouldAnimate: !1,
                  },
                  children: (0, $.jsx)(Ce, {
                    value: `expanded`,
                    children: (0, $.jsx)(Fe, {
                      titleContent: f,
                      statusState: p,
                      titleStatusState: m,
                      renderCompletionPreviews: v,
                      containerSize: P,
                      unifiedDocking: !L,
                      renderMenu: L ? void 0 : Re,
                      forceExpanded: x || I,
                      isHidden: w,
                      isMinimized: we,
                      onDragOver: b
                        ? void 0
                        : (e) => {
                            let t = U(e);
                            return (Te(t), t != null);
                          },
                      onDragEnd: b
                        ? void 0
                        : (e) => {
                            Te(null);
                            let t = U(e);
                            return (
                              t != null &&
                              pe(O, `tab_drag`, () => xe(O, O.get(Oe).chat, t))
                            );
                          },
                      presentation: F,
                      showHeader: S,
                      showComposerDivider: C,
                      background: b && !S ? void 0 : `panel`,
                      onPresentationChange: E ? (e) => O.set(Se, e) : void 0,
                      onMinimizedChange: (e) => {
                        e === O.get(ke) && se(O, { prefersReducedMotion: !0 });
                      },
                      title:
                        d ??
                        k.formatMessage({
                          id: `quickChat.mainConversation`,
                          defaultMessage: `Chat`,
                          description: `Fallback title for the task's main conversation in the floating chat`,
                        }),
                      renderTranscript: (e, t) => y?.({ isVisible: t && !w }),
                      children: (e) =>
                        (0, $.jsx)(je, {
                          value: B == null ? ae : A,
                          children: (0, $.jsx)(ze, {
                            mainContentElement: A,
                            presentation: e,
                            reserveContent: u ?? B == null,
                            children: r(e),
                          }),
                        }),
                    }),
                  }),
                }),
              }),
            })),
      (n[19] = B),
      (n[20] = R?.tabId),
      (n[21] = r),
      (n[22] = b),
      (n[23] = P),
      (n[24] = x),
      (n[25] = U),
      (n[26] = I),
      (n[27] = k),
      (n[28] = w),
      (n[29] = we),
      (n[30] = L),
      (n[31] = A),
      (n[32] = E),
      (n[33] = v),
      (n[34] = y),
      (n[35] = u),
      (n[36] = O),
      (n[37] = C),
      (n[38] = S),
      (n[39] = p),
      (n[40] = F),
      (n[41] = ae),
      (n[42] = d),
      (n[43] = f),
      (n[44] = m),
      (n[45] = N),
      (n[46] = q))
    : (q = n[46]);
  let J;
  n[47] === q
    ? (J = n[48])
    : ((J = (0, $.jsx)(`div`, {
        ref: me,
        className: `relative min-h-0 flex-1 overflow-hidden`,
        children: q,
      })),
      (n[47] = q),
      (n[48] = J));
  let Y;
  n[49] !== K || n[50] !== J
    ? ((Y = (0, $.jsxs)(_.div, {
        className: `absolute inset-x-0 top-toolbar flex flex-col`,
        style: K,
        children: [Ie, J],
      })),
      (n[49] = K),
      (n[50] = J),
      (n[51] = Y))
    : (Y = n[51]);
  let X;
  n[52] !== R || n[53] !== k || n[54] !== A || n[55] !== V
    ? ((X =
        V != null && R != null
          ? (0, Ve.createPortal)(
              (0, $.jsx)(Pe, {
                destination: V,
                direction: t(k.locale),
                surface: `chat`,
              }),
              A,
            )
          : null),
      (n[52] = R),
      (n[53] = k),
      (n[54] = A),
      (n[55] = V),
      (n[56] = X))
    : (X = n[56]);
  let Z;
  n[57] !== G || n[58] !== Y || n[59] !== X
    ? ((Z = (0, $.jsxs)(`div`, {
        ref: de,
        className: `pointer-events-none fixed z-[41]`,
        style: G,
        children: [Y, X],
      })),
      (n[57] = G),
      (n[58] = Y),
      (n[59] = X),
      (n[60] = Z))
    : (Z = n[60]);
  let Le;
  return (
    n[61] !== A.ownerDocument.body || n[62] !== Z
      ? ((Le = (0, $.jsx)(ie, {
          container: A.ownerDocument.body,
          children: Z,
        })),
        (n[61] = A.ownerDocument.body),
        (n[62] = Z),
        (n[63] = Le))
      : (Le = n[63]),
    Le
  );
}
function Re(e) {
  return (0, $.jsx)(Ie, { ...e });
}
function ze(e) {
  let t = (0, Be.c)(25),
    {
      children: n,
      mainContentElement: r,
      presentation: ee,
      reserveContent: a,
    } = e,
    o = re(i),
    te = (0, Q.useRef)(null),
    {
      isCompact: s,
      isDockedTop: c,
      isMinimized: l,
      isMoving: u,
      composerContentHeight: d,
      dockedReservePx: f,
    } = ee,
    p = a && !l ? Math.max(118, s ? f : 0) : 0,
    m = c && s && f > 0 ? p : 0,
    [h, ne] = (0, Q.useState)(!l);
  (s || l) && h !== !l && ne(!l);
  let g = a && h ? F : 0,
    _;
  t[0] !== g ||
  t[1] !== c ||
  t[2] !== l ||
  t[3] !== r.style ||
  t[4] !== p ||
  t[5] !== o ||
  t[6] !== m
    ? ((_ = () => (
        r.style.setProperty(H, c ? `${g}px 0 0` : `0 0 ${g}px`),
        r.style.setProperty(z, `${l || c ? 0 : 102}px`),
        r.style.setProperty(U, `${c ? 0 : p}px`),
        r.style.setProperty(B, `${c ? p : 0}px`),
        de(o, c ? 0 : p),
        o.set(N, m),
        () => {
          (r.style.removeProperty(H),
            r.style.removeProperty(z),
            r.style.removeProperty(U),
            r.style.removeProperty(B),
            de(o, 0),
            o.set(N, 0));
        }
      )),
      (t[0] = g),
      (t[1] = c),
      (t[2] = l),
      (t[3] = r.style),
      (t[4] = p),
      (t[5] = o),
      (t[6] = m),
      (t[7] = _))
    : (_ = t[7]);
  let v;
  (t[8] !== g ||
  t[9] !== c ||
  t[10] !== l ||
  t[11] !== r ||
  t[12] !== p ||
  t[13] !== o ||
  t[14] !== m
    ? ((v = [g, c, l, r, p, o, m]),
      (t[8] = g),
      (t[9] = c),
      (t[10] = l),
      (t[11] = r),
      (t[12] = p),
      (t[13] = o),
      (t[14] = m),
      (t[15] = v))
    : (v = t[15]),
    (0, Q.useLayoutEffect)(_, v));
  let y, b;
  (t[16] !== d || t[17] !== s || t[18] !== l || t[19] !== u || t[20] !== o
    ? ((y = () => {
        let e = te.current;
        if (e == null) return;
        let t = () => {
          let t =
            e.querySelector(`[aria-haspopup="dialog"][aria-expanded="true"]`) !=
            null;
          o.set(me, !s || l || u || t || d > 102);
        };
        t();
        let n = new MutationObserver(t);
        return (
          n.observe(e, {
            attributes: !0,
            attributeFilter: [`aria-expanded`],
            childList: !0,
            subtree: !0,
          }),
          () => {
            (n.disconnect(), o.set(me, !1));
          }
        );
      }),
      (b = [d, s, l, u, o]),
      (t[16] = d),
      (t[17] = s),
      (t[18] = l),
      (t[19] = u),
      (t[20] = o),
      (t[21] = y),
      (t[22] = b))
    : ((y = t[21]), (b = t[22])),
    (0, Q.useLayoutEffect)(y, b));
  let x;
  return (
    t[23] === n
      ? (x = t[24])
      : ((x = (0, $.jsx)(`div`, {
          ref: te,
          "data-right-panel-composer-overlay-content": `true`,
          children: n,
        })),
        (t[23] = n),
        (t[24] = x)),
    x
  );
}
var Be, Q, Ve, $, He;
function Ue() {
  return (Ue = e(() => {
    ((Be = k()),
      j(),
      ae(),
      w(),
      (Q = x()),
      (Ve = m()),
      u(),
      we(),
      ge(),
      P(),
      L(),
      S(),
      r(),
      Ae(),
      V(),
      O(),
      K(),
      d(),
      G(),
      I(),
      R(),
      ye(),
      Te(),
      W(),
      Ne(),
      _e(),
      Z(),
      oe(),
      ($ = C()),
      (He = 24));
  }))();
}
export { Ue as n, Le as t };
//# sourceMappingURL=content-quick-chat-overlay-f9a7399e37ff.js.map
