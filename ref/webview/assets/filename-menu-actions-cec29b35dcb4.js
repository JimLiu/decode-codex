import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $T as n,
  A7 as r,
  Atn as i,
  C5 as a,
  D$ as o,
  Dtn as s,
  E5 as c,
  ET as l,
  Ev as u,
  Ez as d,
  GJt as f,
  Hcn as p,
  KJt as m,
  ME as h,
  Nin as g,
  Oin as _,
  Otn as v,
  P$ as y,
  P7 as b,
  P7t as x,
  PE as S,
  Q3 as C,
  QT as w,
  Rin as T,
  Stn as E,
  T5 as D,
  TT as O,
  Tz as k,
  UT as A,
  Ucn as j,
  Uet as M,
  W7t as N,
  WT as P,
  Wet as F,
  XT as I,
  Y4 as L,
  Y5t as R,
  _7t as z,
  _E as B,
  b7t as V,
  cC as H,
  cfn as U,
  d6 as W,
  eE as G,
  eln as K,
  ex as ee,
  f7t as q,
  g7t as te,
  hE as ne,
  hx as re,
  ix as J,
  k5 as ie,
  kAt as ae,
  ktn as oe,
  lx as se,
  m7t as ce,
  ny as le,
  oC as ue,
  ox as de,
  pC as fe,
  px as pe,
  pz as me,
  r7t as he,
  rz as ge,
  sfn as Y,
  v9t as _e,
  vtt as ve,
  wz as ye,
  xC as be,
  xtn as xe,
  y7t as Se,
  yC as Ce,
} from "./app-shared-122c56612a72.js";
import {
  A5t as we,
  B5t as Te,
  D5t as Ee,
  ELn as De,
  F5t as Oe,
  Fm as ke,
  Ftt as Ae,
  H$t as je,
  I$t as Me,
  I5t as Ne,
  IH as Pe,
  J$t as Fe,
  J9t as Ie,
  Jen as Le,
  KAn as Re,
  L$t as ze,
  L5t as Be,
  LH as Ve,
  LKt as He,
  M5t as Ue,
  PH as We,
  PKt as Ge,
  Pm as Ke,
  Ptt as qe,
  R5t as Je,
  RH as Ye,
  Ren as Xe,
  SFn as Ze,
  V$t as Qe,
  Y9t as $e,
  _Ln as et,
  _en as tt,
  bHt as nt,
  eyn as rt,
  iX as it,
  l7t as at,
  q$t as ot,
  qAn as st,
  rX as ct,
  t7t as lt,
  tyn as ut,
  u7t as dt,
  ven as ft,
  xHt as pt,
  yFn as mt,
  yen as ht,
  z5t as gt,
  zH as _t,
  zen as vt,
} from "./app-initial-69cd8dbddec5.js";
function yt(e) {
  let t = (0, bt.c)(22),
    {
      title: n,
      pageId: r,
      symbol: i,
      documentType: a,
      namespace: o,
      navigation: s,
      people: c,
      overflow: l,
      onExpand: u,
      onSelect: d,
    } = e,
    f = T(),
    p = Se(me),
    m = d ? `button` : `div`,
    g;
  t[0] !== m ||
  t[1] !== a ||
  t[2] !== o ||
  t[3] !== s ||
  t[4] !== d ||
  t[5] !== r ||
  t[6] !== p ||
  t[7] !== i ||
  t[8] !== n
    ? ((g =
        p && s != null && d == null
          ? s
          : (0, xt.jsx)(Me, {
              pageId: r,
              documentType: a,
              namespace: o,
              symbol: i,
              title: n,
              children: (e) => {
                let { icon: t, title: n } = e;
                return (0, xt.jsxs)(m, {
                  type: d ? `button` : void 0,
                  className: `flex min-w-0 items-center gap-2 text-sm font-medium`,
                  "data-popcorn-element-handle": d ? `` : void 0,
                  onClick: d,
                  children: [
                    t,
                    (0, xt.jsx)(`span`, { className: `truncate`, children: n }),
                  ],
                });
              },
            })),
      (t[0] = m),
      (t[1] = a),
      (t[2] = o),
      (t[3] = s),
      (t[4] = d),
      (t[5] = r),
      (t[6] = p),
      (t[7] = i),
      (t[8] = n),
      (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] === g
    ? (_ = t[11])
    : ((_ = (0, xt.jsx)(`div`, { className: `min-w-0 flex-1`, children: g })),
      (t[10] = g),
      (t[11] = _));
  let v;
  t[12] !== f || t[13] !== u
    ? ((v =
        u != null &&
        (0, xt.jsx)(h, {
          color: `ghost`,
          size: `toolbar`,
          uniform: !0,
          onClick: u,
          "aria-label": f.formatMessage({
            id: `codex.page.inline.expand`,
            defaultMessage: `Open in side panel`,
            description: `Accessible label for opening a Page embedded in a Canvas card in the side panel`,
          }),
          children: (0, xt.jsx)(L, {}),
        })),
      (t[12] = f),
      (t[13] = u),
      (t[14] = v))
    : (v = t[14]);
  let y;
  t[15] !== l || t[16] !== c || t[17] !== v
    ? ((y = (0, xt.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [c, l, v],
      })),
      (t[15] = l),
      (t[16] = c),
      (t[17] = v),
      (t[18] = y))
    : (y = t[18]);
  let b;
  return (
    t[19] !== _ || t[20] !== y
      ? ((b = (0, xt.jsxs)(`div`, {
          className: `flex h-toolbar shrink-0 items-center justify-between gap-3 border-b border-subtle px-4 select-none`,
          children: [_, y],
        })),
        (t[19] = _),
        (t[20] = y),
        (t[21] = b))
      : (b = t[21]),
    b
  );
}
var bt, xt;
function St() {
  return (St = e(() => {
    ((bt = Y()), q(), _(), S(), ve(), ge(), ze(), (xt = K()));
  }))();
}
var Ct, wt, Tt;
function Et() {
  return (Et = e(() => {
    ((Ct = `_width_unpef_2`),
      (wt = `_column_unpef_7`),
      (Tt = { width: Ct, column: wt }));
  }))();
}
function Dt() {
  let e = (0, Ot.c)(9),
    t = Se(P),
    n = i(),
    r,
    a,
    o;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { "--page-explorer-progress": 0, opacity: 0 }),
      (a = { "--page-explorer-progress": 1, opacity: 1 }),
      (o = { "--page-explorer-progress": 0, opacity: 0 }),
      (e[0] = r),
      (e[1] = a),
      (e[2] = o))
    : ((r = e[0]), (a = e[1]), (o = e[2]));
  let s;
  e[3] === t
    ? (s = e[4])
    : ((s = t ? { duration: 0 } : mt), (e[3] = t), (e[4] = s));
  let c = !n,
    l = !n,
    u;
  return (
    e[5] !== s || e[6] !== c || e[7] !== l
      ? ((u = (0, kt.jsx)(E.div, {
          className: `${Tt.width} ${Tt.column} hidden min-h-0 shrink-0 @3xl/page-explorer:block`,
          initial: r,
          animate: a,
          exit: o,
          transition: s,
          "aria-hidden": c,
          inert: l,
        })),
        (e[5] = s),
        (e[6] = c),
        (e[7] = l),
        (e[8] = u))
      : (u = e[8]),
    u
  );
}
var Ot, kt;
function At() {
  return (At = e(() => {
    ((Ot = Y()), xe(), oe(), q(), Ze(), A(), Et(), (kt = K()));
  }))();
}
function jt(e) {
  let t = (0, Mt.c)(11),
    { children: n, explorer: r } = e;
  if (r == null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, Nt.jsx)(Nt.Fragment, { children: n })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let i;
  t[2] === r?.open
    ? (i = t[3])
    : ((i = r?.open ? (0, Nt.jsx)(Dt, {}, `page-explorer`) : null),
      (t[2] = r?.open),
      (t[3] = i));
  let a;
  t[4] === i
    ? (a = t[5])
    : ((a = (0, Nt.jsx)(s, { initial: !1, children: i })),
      (t[4] = i),
      (t[5] = a));
  let o;
  t[6] === n
    ? (o = t[7])
    : ((o = (0, Nt.jsx)(`div`, {
        className: `relative flex min-h-0 min-w-0 flex-1 flex-col`,
        children: n,
      })),
      (t[6] = n),
      (t[7] = o));
  let c;
  return (
    t[8] !== a || t[9] !== o
      ? ((c = (0, Nt.jsxs)(`div`, {
          className: `relative flex min-h-0 min-w-0 flex-1 overflow-hidden`,
          children: [a, o],
        })),
        (t[8] = a),
        (t[9] = o),
        (t[10] = c))
      : (c = t[10]),
    c
  );
}
var Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    ((Mt = Y()), v(), At(), (Nt = K()));
  }))();
}
function Ft(e) {
  let t = (0, It.c)(8),
    { canRequestChanges: n } = e,
    r = n !== void 0 && n,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = r
        ? (0, Lt.jsx)(g, {
            id: `codex.space.page.requestChanges.explanation`,
            defaultMessage: `Select text to describe a change. Direct editing is disabled`,
            description: `Tooltip on the Page toolbar lock when the user can open the change-request composer but cannot directly edit the title or document`,
          })
        : (0, Lt.jsx)(g, {
            id: `codex.space.page.readOnly.explanation`,
            defaultMessage: `You don't have permission to edit this page`,
            description: `Tooltip on the shared Page toolbar's view-only status when the user lacks permission to edit its title or document; viewing, copying, and permitted comments remain available`,
          })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Lt.jsx)(ie, {})), (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] === r
    ? (o = t[4])
    : ((o = (0, Lt.jsxs)(`span`, {
        className: `inline-flex shrink-0 items-center text-secondary select-none no-drag`,
        role: `status`,
        tabIndex: 0,
        children: [
          a,
          (0, Lt.jsx)(`span`, {
            className: `sr-only`,
            children: r
              ? (0, Lt.jsx)(g, {
                  id: `codex.space.page.requestChanges.label`,
                  defaultMessage: `Ask for changes`,
                  description: `Screen reader status for a Page that offers an inline change-request composer while direct content editing is disabled`,
                })
              : (0, Lt.jsx)(g, {
                  id: `codex.space.page.readOnly.label`,
                  defaultMessage: `View only`,
                  description: `Screen reader status label for the lock icon in the shared Page toolbar when the user lacks permission to edit its content; this does not describe its connection status or prohibit otherwise allowed comments`,
                }),
          }),
        ],
      })),
      (t[3] = r),
      (t[4] = o));
  let s;
  return (
    t[5] !== i || t[6] !== o
      ? ((s = (0, Lt.jsx)(I, {
          side: `bottom`,
          tooltipContent: i,
          children: o,
        })),
        (t[5] = i),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
var It, Lt;
function Rt() {
  return (Rt = e(() => {
    ((It = Y()), _(), ve(), w(), (Lt = K()));
  }))();
}
var zt, Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    (q(),
      m(),
      (zt = _e(`BreadcrumbMenus`, { parent: f })),
      (Bt = N(zt, () => null)),
      (Vt = x(zt, (e, { get: t }) => t(Bt)?.id === e)));
  }))();
}
function Ut(e) {
  let t = (0, Kt.c)(5),
    { children: n } = e,
    r = (0, qt.useId)(),
    i;
  t[0] === r ? (i = t[1]) : ((i = { id: r }), (t[0] = r), (t[1] = i));
  let a;
  return (
    t[2] !== n || t[3] !== i
      ? ((a = (0, Jt.jsx)(V, { scope: zt, value: i, children: n })),
        (t[2] = n),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Wt(e) {
  let t = (0, Kt.c)(37),
    { id: n, children: r, enabled: i, triggerButton: a } = e,
    o = i === void 0 || i,
    s = ce(zt),
    c = (0, qt.useId)(),
    l = n ?? c,
    u = z(Vt, l),
    d = (0, qt.useRef)(null),
    f = (0, qt.useRef)(null),
    p = (0, qt.useRef)(null),
    m = (0, qt.useRef)(null),
    g = (0, qt.useRef)(!1),
    _ = o && u,
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = function () {
        (p.current?.(),
          (p.current = null),
          m.current != null &&
            (window.clearTimeout(m.current), (m.current = null)));
      }),
      (t[0] = v))
    : (v = t[0]);
  let y = v,
    b;
  t[1] !== l || t[2] !== s
    ? ((b = function () {
        (y(), (g.current = !0), s.set(Bt, (e) => (e?.id === l ? null : e)));
      }),
      (t[1] = l),
      (t[2] = s),
      (t[3] = b))
    : (b = t[3]);
  let x = b,
    S;
  t[4] !== x || t[5] !== s
    ? ((S = function (e) {
        if (e.pointerType !== `mouse` || s.get(Bt)?.interaction === `explicit`)
          return;
        y();
        let t = d.current,
          n = f.current;
        if (t == null || n == null || e.relatedTarget == null) {
          x();
          return;
        }
        let r = [n];
        for (let e of r) {
          let t = e
              .querySelector(`[role="menuitem"][aria-expanded="true"]`)
              ?.getAttribute(`aria-controls`),
            n = t == null ? null : e.ownerDocument.getElementById(t);
          n != null && !r.includes(n) && r.push(n);
        }
        let i = e.relatedTarget;
        if (i instanceof Node && [t, ...r].some((e) => e.contains(i))) return;
        let a = n;
        e.currentTarget === t
          ? (a = t)
          : e.target instanceof Element &&
            (a = e.target.closest(`[role="menu"]`) ?? n);
        let o = a.getBoundingClientRect(),
          c = a === t ? r.slice(0, 1) : [...r, t];
        for (let n of c) {
          if (n === a) continue;
          let r = n.getBoundingClientRect(),
            i;
          if (
            (r.left >= o.right && e.clientX >= o.right
              ? (i = `right`)
              : r.right <= o.left && e.clientX <= o.left
                ? (i = `left`)
                : r.top >= o.bottom && (a === t || e.clientY >= o.bottom)
                  ? (i = `bottom`)
                  : r.bottom <= o.top &&
                    (a === t || e.clientY <= o.top) &&
                    (i = `top`),
            i == null)
          )
            continue;
          let s = () => {
            (m.current != null && window.clearTimeout(m.current),
              (m.current = window.setTimeout(x, 100)));
          };
          ((p.current = G({
            destinationElement: n,
            destinationSide: i,
            onEnterDestination: y,
            onMoveInsideTriangle: s,
            onMoveOutsideTriangle: x,
            pointer: { x: e.clientX, y: e.clientY },
            sourceElement: a,
          })),
            s());
          return;
        }
        x();
      }),
      (t[4] = x),
      (t[5] = s),
      (t[6] = S))
    : (S = t[6]);
  let C = S,
    w;
  t[7] !== l || t[8] !== s
    ? ((w = (e) => {
        (y(),
          e
            ? ((g.current = !1), s.set(Bt, { id: l, interaction: `explicit` }))
            : s.set(Bt, (e) => (e?.id === l ? null : e)));
      }),
      (t[7] = l),
      (t[8] = s),
      (t[9] = w))
    : (w = t[9]);
  let T;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (e) => (
        (f.current = e),
        () => {
          ((f.current = null), y());
        }
      )),
      (t[10] = T))
    : (T = t[10]);
  let E, D, O;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (e) => {
        let t = e.detail.originalEvent.target;
        t instanceof Node && d.current?.contains(t) && e.preventDefault();
      }),
      (D = () => {
        g.current = !1;
      }),
      (O = (e) => {
        g.current && e.preventDefault();
      }),
      (t[11] = E),
      (t[12] = D),
      (t[13] = O))
    : ((E = t[11]), (D = t[12]), (O = t[13]));
  let k;
  t[14] === x
    ? (k = t[15])
    : ((k = (e) => {
        if (((d.current = e), e == null)) return;
        let t = new ResizeObserver(() => {
          e.getClientRects().length === 0 && x();
        });
        return (
          t.observe(e),
          () => {
            (t.disconnect(), y());
          }
        );
      }),
      (t[14] = x),
      (t[15] = k));
  let A;
  t[16] !== o || t[17] !== l || t[18] !== s
    ? ((A = (e) => {
        if (o && e.pointerType === `mouse`) {
          y();
          let e = s.get(Bt);
          if (e?.id === l && e.interaction === `explicit`) return;
          ((g.current = !0), s.set(Bt, { id: l, interaction: `hover` }));
        }
      }),
      (t[16] = o),
      (t[17] = l),
      (t[18] = s),
      (t[19] = A))
    : (A = t[19]);
  let j;
  t[20] !== l || t[21] !== _ || t[22] !== s || t[23] !== a.props
    ? ((j = (e) => {
        (a.props.onPointerDown?.(e),
          !e.defaultPrevented &&
            e.button === 0 &&
            !e.ctrlKey &&
            _ &&
            s.get(Bt)?.interaction === `hover` &&
            (e.preventDefault(),
            y(),
            (g.current = !1),
            s.set(Bt, { id: l, interaction: `explicit` })));
      }),
      (t[20] = l),
      (t[21] = _),
      (t[22] = s),
      (t[23] = a.props),
      (t[24] = j))
    : (j = t[24]);
  let M;
  t[25] !== C || t[26] !== k || t[27] !== A || t[28] !== j || t[29] !== a.props
    ? ((M = (0, Jt.jsx)(h, {
        ...a.props,
        ref: k,
        onPointerEnter: A,
        onPointerDown: j,
        onPointerLeave: C,
      })),
      (t[25] = C),
      (t[26] = k),
      (t[27] = A),
      (t[28] = j),
      (t[29] = a.props),
      (t[30] = M))
    : (M = t[30]);
  let N = _ && r,
    P;
  return (
    t[31] !== C || t[32] !== _ || t[33] !== M || t[34] !== N || t[35] !== w
      ? ((P = (0, Jt.jsx)(ue, {
          align: `start`,
          contentWidth: `menuWide`,
          contentMaxHeight: `tall`,
          open: _,
          onOpenChange: w,
          contentRef: T,
          onContentFocus: Gt,
          onContentPointerEnter: y,
          onContentPointerLeave: C,
          onInteractOutside: E,
          onEscapeKeyDown: D,
          onCloseAutoFocus: O,
          triggerButton: M,
          children: N,
        })),
        (t[31] = C),
        (t[32] = _),
        (t[33] = M),
        (t[34] = N),
        (t[35] = w),
        (t[36] = P))
      : (P = t[36]),
    P
  );
}
function Gt(e) {
  e.target === e.currentTarget &&
    e.currentTarget
      .querySelector(`[data-breadcrumb-highlighted]`)
      ?.closest(`[role="menuitem"]`)
      ?.focus({ preventScroll: !0 });
}
var Kt, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    ((Kt = Y()), q(), (qt = U()), S(), fe(), n(), Ht(), (Jt = K()));
  }))();
}
function Xt(e) {
  let t = (0, Qt.c)(5),
    { children: n, icon: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = (0, $t.jsx)(`span`, {
        ref: Zt,
        className: `block w-full min-w-0 overflow-hidden whitespace-nowrap data-[overflowing=true]:text-fade-truncate`,
        children: (0, $t.jsx)(`span`, {
          className: `inline-block`,
          children: n,
        }),
      })),
      (t[0] = n),
      (t[1] = i));
  let a;
  return (
    t[2] !== r || t[3] !== i
      ? ((a = (0, $t.jsxs)(`span`, {
          className: `flex max-w-full min-w-0 items-center gap-1`,
          children: [r, i],
        })),
        (t[2] = r),
        (t[3] = i),
        (t[4] = a))
      : (a = t[4]),
    a
  );
}
function Zt(e) {
  if (e == null) return;
  let t = e.firstElementChild;
  if (t == null) return;
  let n = 0,
    r = 0,
    i = new ResizeObserver((t) => {
      for (let i of t)
        i.target === e ? (n = i.contentRect.width) : (r = i.contentRect.width);
      let i = String(Math.round(r) > Math.round(n));
      e.dataset.overflowing !== i && (e.dataset.overflowing = i);
    });
  return (i.observe(e), i.observe(t), () => i.disconnect());
}
var Qt, $t;
function en() {
  return (en = e(() => {
    ((Qt = Y()), ($t = K()));
  }))();
}
function tn(e) {
  let t = (0, rn.c)(82),
    { items: n, title: i, pageId: s, menu: u, explorer: d } = e,
    f = ce(o),
    p = T(),
    m = (0, an.useId)(),
    h = (0, an.useRef)(null),
    _ = (0, an.useRef)(!1),
    v = (0, an.useRef)(!1),
    y = z(Ge, `toggleFileTreePanel`),
    x = Se(Le),
    S = Se($e),
    C = Se(Ie),
    w;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = { enabled: !1 }), (t[0] = w))
    : (w = t[0]);
  let { space: E } = z(gt, s, w),
    O = z(_t, s),
    [k, A] = (0, an.useState)(!1),
    j;
  t[1] !== s || t[2] !== C || t[3] !== E
    ? ((j = E?.root_page_id === s && C.includes(E.id) ? E : void 0),
      (t[1] = s),
      (t[2] = C),
      (t[3] = E),
      (t[4] = j))
    : (j = t[4]);
  let N = j,
    P;
  t[5] !== s || t[6] !== S || t[7] !== N
    ? ((P = S.includes(s) || N != null),
      (t[5] = s),
      (t[6] = S),
      (t[7] = N),
      (t[8] = P))
    : (P = t[8]);
  let I = P,
    L;
  t[9] === n ? (L = t[10]) : ((L = n.at(-1)), (t[9] = n), (t[10] = L));
  let R = L,
    B = Se(De),
    V;
  t[11] === s ? (V = t[12]) : ((V = vt(s)), (t[11] = s), (t[12] = V));
  let U = V,
    W;
  t[13] === u
    ? (W = t[14])
    : ((W = function () {
        (A(!1), u?.onOpenChange?.(!1));
      }),
      (t[13] = u),
      (t[14] = W));
  let G = W,
    K;
  t[15] === u
    ? (K = t[16])
    : ((K = function () {
        (A(!0), u?.onOpenChange?.(!0));
      }),
      (t[15] = u),
      (t[16] = K));
  let ee = K,
    q;
  t[17] === G
    ? (q = t[18])
    : ((q = function () {
        ((v.current = !0), G());
      }),
      (t[17] = G),
      (t[18] = q));
  let te = q,
    re = d != null && (u?.open ?? k),
    J;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = () => {
        let e = h.current;
        return e?.contains(e.ownerDocument.activeElement) ?? !1;
      }),
      (t[19] = J))
    : (J = t[19]);
  let ie;
  (t[20] === re
    ? (ie = t[21])
    : ((ie = { enabled: re, isActive: J }), (t[20] = re), (t[21] = ie)),
    st(`toggleFileTreePanel`, te, ie));
  let ae = B?.isVisible === !0,
    oe;
  t[22] === u?.icon
    ? (oe = t[23])
    : ((oe = u?.icon ?? (0, X.jsx)(ne, { icon: { 16: M, 20: F } })),
      (t[22] = u?.icon),
      (t[23] = oe));
  let le = R?.label,
    ue;
  t[24] === le
    ? (ue = t[25])
    : ((ue = (0, X.jsx)(`span`, {
        className: `flex max-w-42 min-w-0 text-default`,
        "data-viewer-header-collapsible": !0,
        children: (0, X.jsx)(ct, { animateOnGroupHover: !0, children: le }),
      })),
      (t[24] = le),
      (t[25] = ue));
  let de;
  t[26] !== ae || t[27] !== oe || t[28] !== ue
    ? ((de = (0, X.jsx)(se, { titleInTab: ae, icon: oe, children: ue })),
      (t[26] = ae),
      (t[27] = oe),
      (t[28] = ue),
      (t[29] = de))
    : (de = t[29]);
  let fe = de,
    me = u?.triggerRef,
    he = d?.triggerRef,
    ge;
  t[30] !== me || t[31] !== he
    ? ((ge = l(me, he)), (t[30] = me), (t[31] = he), (t[32] = ge))
    : (ge = t[32]);
  let Y;
  t[33] !== p || t[34] !== u?.ariaLabel || t[35] !== i
    ? ((Y =
        u?.ariaLabel ??
        (i?.trim()
          ? p.formatMessage(
              {
                id: `codex.space.page.navigation.filenameMenu`,
                defaultMessage: `File menu for {title}`,
                description: `Accessible name for a page's filename dropdown`,
              },
              { title: i },
            )
          : p.formatMessage({
              id: `codex.space.page.navigation.untitledFilenameMenu`,
              defaultMessage: `File menu`,
              description: `Accessible name for the filename dropdown of an untitled page`,
            }))),
      (t[33] = p),
      (t[34] = u?.ariaLabel),
      (t[35] = i),
      (t[36] = Y))
    : (Y = t[36]);
  let _e, ve;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = () => {
        _.current = !0;
      }),
      (ve = () => {
        _.current = !1;
      }),
      (t[37] = _e),
      (t[38] = ve))
    : ((_e = t[37]), (ve = t[38]));
  let ye;
  t[39] !== ge || t[40] !== Y || t[41] !== m
    ? ((ye = {
        id: m,
        ref: ge,
        className: `group max-w-full min-w-0 select-none`,
        "aria-label": Y,
        onPointerDown: _e,
        onKeyDown: ve,
      }),
      (t[39] = ge),
      (t[40] = Y),
      (t[41] = m),
      (t[42] = ye))
    : (ye = t[42]);
  let be = ye,
    xe = u?.open ?? k,
    we;
  t[43] !== G || t[44] !== ee
    ? ((we = (e) => (e ? ee() : G())), (t[43] = G), (t[44] = ee), (t[45] = we))
    : (we = t[45]);
  let Te = u == null,
    Ee = u?.open ?? k,
    ke = R?.label,
    Ae;
  t[46] !== Te || t[47] !== Ee || t[48] !== ke || t[49] !== fe || t[50] !== be
    ? ((Ae = (0, X.jsx)(nn, {
        ...be,
        plain: Te,
        menuOpen: Ee,
        tooltipContent: ke,
        children: fe,
      })),
      (t[46] = Te),
      (t[47] = Ee),
      (t[48] = ke),
      (t[49] = fe),
      (t[50] = be),
      (t[51] = Ae))
    : (Ae = t[51]);
  let je;
  t[52] !== d || t[53] !== u
    ? ((je = (e) => {
        if ((u?.onCloseAutoFocus?.(e), v.current)) {
          ((v.current = !1), e.preventDefault(), d?.onToggle());
          return;
        }
        _.current && e.preventDefault();
      }),
      (t[52] = d),
      (t[53] = u),
      (t[54] = je))
    : (je = t[54]);
  let Me, Fe;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Me = () => {
        _.current = !0;
      }),
      (Fe = () => {
        _.current = !1;
      }),
      (t[55] = Me),
      (t[56] = Fe))
    : ((Me = t[55]), (Fe = t[56]));
  let Re;
  t[57] !== d || t[58] !== y || t[59] !== te
    ? ((Re =
        d != null &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(H.Item, {
              keyboardShortcut: y,
              leftIcon: (0, X.jsx)(ne, { icon: { 16: D, 20: c } }),
              onClick: te,
              children: d.open
                ? (0, X.jsx)(g, {
                    id: `codex.space.page.navigation.hidePages`,
                    defaultMessage: `Hide pages`,
                    description: `Hide the page hierarchy navigator beside this page`,
                  })
                : (0, X.jsx)(g, {
                    id: `codex.space.page.navigation.showPages`,
                    defaultMessage: `Show pages`,
                    description: `Show the page hierarchy navigator beside this page`,
                  }),
            }),
            (0, X.jsx)(H.Separator, {}),
          ],
        })),
      (t[57] = d),
      (t[58] = y),
      (t[59] = te),
      (t[60] = Re))
    : (Re = t[60]);
  let ze;
  t[61] !== x ||
  t[62] !== G ||
  t[63] !== U ||
  t[64] !== I ||
  t[65] !== O ||
  t[66] !== u ||
  t[67] !== s ||
  t[68] !== N ||
  t[69] !== f
    ? ((ze =
        u == null &&
        !U &&
        (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(H.Item, {
              onClick: () => {
                f.get(Le) === x &&
                  (N != null && Ne(f, N.id, !1), Oe(f, s, !I), G());
              },
              children: (0, X.jsx)(Ce, {
                leftIcon: I ? (0, X.jsx)(b, {}) : (0, X.jsx)(r, {}),
                children: I
                  ? (0, X.jsx)(g, {
                      id: `codex.space.page.navigation.unpinPage`,
                      defaultMessage: `Unpin from sidebar`,
                      description: `Filename menu action to remove this page from the pinned sidebar section`,
                    })
                  : (0, X.jsx)(g, {
                      id: `codex.space.page.navigation.pinPage`,
                      defaultMessage: `Pin to sidebar`,
                      description: `Filename menu action to keep this page in the pinned sidebar section`,
                    }),
              }),
            }),
            (0, X.jsx)(H.Item, {
              onClick: () => {
                (Ve(f, O), G());
              },
              children: (0, X.jsx)(Ce, {
                leftIcon: (0, X.jsx)(a, {}),
                children: (0, X.jsx)(g, { ...Pe.copyLink }),
              }),
            }),
          ],
        })),
      (t[61] = x),
      (t[62] = G),
      (t[63] = U),
      (t[64] = I),
      (t[65] = O),
      (t[66] = u),
      (t[67] = s),
      (t[68] = N),
      (t[69] = f),
      (t[70] = ze))
    : (ze = t[70]);
  let Be = u?.actions,
    He;
  t[71] !== Re || t[72] !== ze || t[73] !== Be
    ? ((He = (0, X.jsxs)(X.Fragment, { children: [Re, ze, Be] })),
      (t[71] = Re),
      (t[72] = ze),
      (t[73] = Be),
      (t[74] = He))
    : (He = t[74]);
  let Ue;
  return (
    t[75] !== xe ||
    t[76] !== we ||
    t[77] !== Ae ||
    t[78] !== je ||
    t[79] !== He ||
    t[80] !== m
      ? ((Ue = (0, X.jsx)(pe, {
          open: xe,
          onOpenChange: we,
          triggerButton: Ae,
          contentRef: h,
          contentRole: `menu`,
          contentAriaLabelledBy: m,
          contentWidth: `menu`,
          contentMaxHeight: `tall`,
          scrollPeek: !0,
          onCloseAutoFocus: je,
          onContentPointerDownCapture: Me,
          onContentKeyDownCapture: Fe,
          children: He,
        })),
        (t[75] = xe),
        (t[76] = we),
        (t[77] = Ae),
        (t[78] = je),
        (t[79] = He),
        (t[80] = m),
        (t[81] = Ue))
      : (Ue = t[81]),
    Ue
  );
}
function nn(e) {
  let t = (0, rn.c)(12),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ plain: r, menuOpen: n, tooltipContent: a, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o;
  t[5] !== r || t[6] !== i
    ? ((o = r
        ? (0, X.jsx)(h, {
            ...i,
            color: `ghost`,
            focusRing: `inset`,
            size: `toolbar`,
          })
        : (0, X.jsx)(ee, { ...i, variant: `dropdown` })),
      (t[5] = r),
      (t[6] = i),
      (t[7] = o))
    : (o = t[7]);
  let s = o,
    c;
  return (
    t[8] !== s || t[9] !== n || t[10] !== a
      ? ((c = (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(X.Fragment, {
              children: (0, X.jsx)(I, {
                side: `bottom`,
                triggerPopupOpen: n,
                tooltipContent: a,
                children: s,
              }),
            }),
            null,
          ],
        })),
        (t[8] = s),
        (t[9] = n),
        (t[10] = a),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
var rn, an, X;
function on() {
  return (on = e(() => {
    ((rn = Y()),
      q(),
      (an = U()),
      _(),
      et(),
      He(),
      Re(),
      S(),
      fe(),
      ve(),
      it(),
      be(),
      B(),
      w(),
      Xe(),
      We(),
      Ye(),
      Ee(),
      y(),
      O(),
      u(),
      (X = K()));
  }))();
}
function sn(e) {
  let t = (0, gn.c)(57),
    {
      documentType: n,
      isLeaf: r,
      initialParent: i,
      loadAncestry: a,
      onOpenPage: o,
      pageId: s,
      space: c,
      title: l,
      menu: u,
      explorer: f,
    } = e,
    p = r !== void 0 && r,
    m = a === void 0 || a,
    _ = he(`/space/:pageId`),
    v = Se(me),
    y = Se(Le),
    b;
  t[0] === m ? (b = t[1]) : ((b = { enabled: m }), (t[0] = m), (t[1] = b));
  let x = z(gt, s, b),
    S;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = { enabled: !1 }), (t[2] = S))
    : (S = t[2]);
  let C = z(we, s, S),
    w = x.missingAncestorPageId === s ? i : void 0,
    T;
  t[3] === m ? (T = t[4]) : ((T = { enabled: m }), (t[3] = m), (t[4] = T));
  let E = z(gt, w?.page_id ?? null, T),
    D = w == null ? x.ancestorPages : [...E.ancestorPages, w],
    O = w == null ? x : E,
    A = v,
    j = z(Te, s),
    N = O.space ?? c ?? j?.space?.response,
    P = j?.space != null || c?.root_page_id === s || N?.root_page_id === s,
    I = m && !P && O.missingAncestorPageId != null,
    L;
  t[5] === I ? (L = t[6]) : ((L = { enabled: I }), (t[5] = I), (t[6] = L));
  let {
      isError: R,
      isFetching: B,
      refetch: V,
    } = z(Je, O.missingAncestorPageId ?? s, L),
    H;
  t[7] !== R ||
  t[8] !== O.missingAncestorPageId ||
  t[9] !== C?.access ||
  t[10] !== V ||
  t[11] !== B
    ? ((H =
        R && O.missingAncestorPageId != null && C?.access.can_read === !0
          ? (0, Z.jsx)(h, {
              color: `ghost`,
              size: `toolbar`,
              disabled: B,
              onClick: () => void V({ cancelRefetch: !1 }),
              children: (0, Z.jsx)(g, {
                id: `toolbarBreadcrumb.retryNavigation`,
                defaultMessage: `Retry navigation`,
                description: `Retries loading the Page breadcrumb after a temporary error; the Page content remains readable`,
              }),
            })
          : null),
      (t[7] = R),
      (t[8] = O.missingAncestorPageId),
      (t[9] = C?.access),
      (t[10] = V),
      (t[11] = B),
      (t[12] = H))
    : (H = t[12]);
  let U = H;
  if (u == null && _?.params.pageId === s && Ae(_.pattern.path)) {
    let e;
    t[13] === N
      ? (e = t[14])
      : ((e =
          N == null
            ? null
            : (0, Z.jsx)(Xt, {
                icon: (0, Z.jsx)(ot, { spaceId: N.id }),
                children: N.name,
              })),
        (t[13] = N),
        (t[14] = e));
    let n;
    return (
      t[15] !== U || t[16] !== e
        ? ((n = (0, Z.jsxs)(Z.Fragment, { children: [e, U] })),
          (t[15] = U),
          (t[16] = e),
          (t[17] = n))
        : (n = t[17]),
      n
    );
  }
  let W;
  if (
    (t[18] !== R ||
    t[19] !== O.hierarchyStatus ||
    t[20] !== O.missingAncestorPageId ||
    t[21] !== P ||
    t[22] !== N
      ? ((W = O.hierarchyStatus),
        O.missingAncestorPageId != null && R
          ? (W = `unavailable`)
          : (P ||
              (W === `loading` &&
                N != null &&
                O.missingAncestorPageId == null)) &&
            (W = `ready`),
        (t[18] = R),
        (t[19] = O.hierarchyStatus),
        (t[20] = O.missingAncestorPageId),
        (t[21] = P),
        (t[22] = N),
        (t[23] = W))
      : (W = t[23]),
    A && !p)
  ) {
    let e = D.filter(cn),
      r;
    return (
      t[24] !== l || t[25] !== n || t[26] !== s
        ? ((r =
            l === void 0
              ? (0, Z.jsx)(g, {
                  id: `codex.space.page.loadingTitle`,
                  defaultMessage: `Loading page…`,
                  description: `Page breadcrumb while its title is not yet known`,
                })
              : (0, Z.jsx)(hn, {
                  documentType: n,
                  pageId: s,
                  showIcon: !1,
                  title: l,
                  truncate: !1,
                })),
          (t[24] = l),
          (t[25] = n),
          (t[26] = s),
          (t[27] = r))
        : (r = t[27]),
      (0, Z.jsxs)(Z.Fragment, {
        children: [
          (0, Z.jsx)(
            tn,
            {
              menu: u,
              title: l,
              items: [
                ...e.map((t, n) => ({
                  id: t.page_id,
                  parentId: e[n - 1]?.page_id,
                  label: (0, Z.jsx)(hn, {
                    documentType: d(t),
                    pageId: t.page_id,
                    showIcon: !1,
                    title: t.title,
                    truncate: !1,
                  }),
                })),
                { id: s, parentId: e.at(-1)?.page_id, label: r },
              ],
              onOpenPage: o,
              pageId: s,
              explorer: f,
            },
            `${y}:${s}`,
          ),
          U,
        ],
      })
    );
  }
  let G = [];
  if (N != null) {
    let e = P ? s : N.root_page_id,
      n;
    t[28] === N.id
      ? (n = t[29])
      : ((n = (0, Z.jsx)(ot, { spaceId: N.id })), (t[28] = N.id), (t[29] = n));
    let r = P ? j?.localPageId : void 0,
      i = (P && l) || N.name,
      a;
    t[30] === i
      ? (a = t[31])
      : ((a = (0, Z.jsx)(Xt, { children: i })), (t[30] = i), (t[31] = a));
    let o;
    (t[32] !== n || t[33] !== r || t[34] !== a || t[35] !== e
      ? ((o = { id: e, parentId: void 0, icon: n, visualKey: r, label: a }),
        (t[32] = n),
        (t[33] = r),
        (t[34] = a),
        (t[35] = e),
        (t[36] = o))
      : (o = t[36]),
      G.push(o));
  }
  for (let e of P ? [] : D)
    e.page_id !== N?.root_page_id &&
      G.push({
        id: e.page_id,
        isLeaf: k(e),
        parentId: G.at(-1)?.id,
        label: (0, Z.jsx)(hn, {
          documentType: d(e),
          pageId: e.page_id,
          title: e.title,
        }),
      });
  if (!P || N == null) {
    let e;
    t[37] === P
      ? (e = t[38])
      : ((e = P ? (0, Z.jsx)(ot, {}) : void 0), (t[37] = P), (t[38] = e));
    let r;
    (t[39] !== j?.space?.name ||
    t[40] !== l ||
    t[41] !== n ||
    t[42] !== P ||
    t[43] !== s ||
    t[44] !== c?.name
      ? ((r = P
          ? (0, Z.jsx)(Xt, { children: l || c?.name || j?.space?.name })
          : (0, Z.jsx)(hn, { documentType: n, pageId: s, title: l })),
        (t[39] = j?.space?.name),
        (t[40] = l),
        (t[41] = n),
        (t[42] = P),
        (t[43] = s),
        (t[44] = c?.name),
        (t[45] = r))
      : (r = t[45]),
      G.push({
        id: s,
        isLeaf: p,
        visualKey: j?.space == null ? void 0 : j.localPageId,
        parentId: G.at(-1)?.id,
        icon: e,
        label: r,
      }));
  }
  let K = C?.namespace,
    ee = C?.symbol,
    q;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Z.jsx)(ne, { icon: { 16: M, 20: F } })), (t[46] = q))
    : (q = t[46]);
  let te = l ?? ``,
    re = (e) =>
      (0, Z.jsx)(ln, {
        items: G,
        space: c ?? N ?? void 0,
        pageId: s,
        status: l === void 0 && W === `ready` ? `loading` : W,
        pageIcon: G.at(-1)?.icon ?? e.icon,
        pageLabel: P
          ? G.at(-1)?.label
          : (0, Z.jsx)(Xt, {
              children:
                n === `granola_whiteboard` || l?.trim()
                  ? e.title.trim()
                  : (0, Z.jsx)(g, { ...je.untitled }),
            }),
        onOpenPage: o,
      }),
    J;
  t[47] !== n ||
  t[48] !== s ||
  t[49] !== ee ||
  t[50] !== te ||
  t[51] !== re ||
  t[52] !== K
    ? ((J = (0, Z.jsx)(Me, {
        pageId: s,
        documentType: n,
        namespace: K,
        symbol: ee,
        fallbackIcon: q,
        title: te,
        children: re,
      })),
      (t[47] = n),
      (t[48] = s),
      (t[49] = ee),
      (t[50] = te),
      (t[51] = re),
      (t[52] = K),
      (t[53] = J))
    : (J = t[53]);
  let ie;
  return (
    t[54] !== U || t[55] !== J
      ? ((ie = (0, Z.jsxs)(Z.Fragment, { children: [J, U] })),
        (t[54] = U),
        (t[55] = J),
        (t[56] = ie))
      : (ie = t[56]),
    ie
  );
}
function cn(e) {
  return !(`access` in e) || (e.access.can_read && e.deleted_at == null);
}
function ln(e) {
  let t = (0, gn.c)(35),
    {
      items: n,
      space: r,
      pageId: i,
      pageIcon: a,
      pageLabel: o,
      onOpenPage: s,
      status: c,
    } = e,
    l = c === void 0 ? `ready` : c,
    u = T(),
    d;
  t[0] === n ? (d = t[1]) : ((d = n.at(-1)), (t[0] = n), (t[1] = d));
  let f = d,
    m = n[0],
    _;
  t[2] !== n || t[3] !== m?.icon
    ? ((_ = n.slice(m?.icon == null ? 0 : 1, -1)),
      (t[2] = n),
      (t[3] = m?.icon),
      (t[4] = _))
    : (_ = t[4]);
  let v = _,
    [y, b] = (0, vn.useState)(!1),
    x = (0, vn.useRef)(null),
    S;
  t[5] === n
    ? (S = t[6])
    : ((S = JSON.stringify(n.map(un))), (t[5] = n), (t[6] = S));
  let C = S,
    w = y && v.length > 0,
    E;
  t[7] !== y || t[8] !== f || t[9] !== n || t[10] !== m
    ? ((E = y ? n.filter((e) => e === f || (e === m && e.icon != null)) : n),
      (t[7] = y),
      (t[8] = f),
      (t[9] = n),
      (t[10] = m),
      (t[11] = E))
    : (E = t[11]);
  let D = E,
    O;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => {
        let e = x.current;
        if (e == null) return;
        let t = () => {
            b(e.scrollWidth > e.clientWidth + 1);
          },
          n = new ResizeObserver(t);
        n.observe(e);
        for (let t of e.children) n.observe(t);
        return (t(), () => n.disconnect());
      }),
      (t[12] = O))
    : (O = t[12]);
  let k;
  (t[13] !== C || t[14] !== l
    ? ((k = [C, l]), (t[13] = C), (t[14] = l), (t[15] = k))
    : (k = t[15]),
    (0, vn.useLayoutEffect)(O, k));
  let A;
  t[16] === u
    ? (A = t[17])
    : ((A = u.formatMessage({
        id: `toolbarBreadcrumb.label`,
        defaultMessage: `Breadcrumb`,
        description: `Accessible label for toolbar breadcrumb navigation`,
      })),
      (t[16] = u),
      (t[17] = A));
  let j = l === `loading`,
    M;
  t[18] !== y ||
  t[19] !== f ||
  t[20] !== v ||
  t[21] !== n ||
  t[22] !== s ||
  t[23] !== a ||
  t[24] !== i ||
  t[25] !== o ||
  t[26] !== w ||
  t[27] !== r ||
  t[28] !== l ||
  t[29] !== D
    ? ((M =
        l === `loading`
          ? (0, Z.jsxs)(`div`, {
              role: `status`,
              children: [
                (0, Z.jsx)(`span`, {
                  className: `sr-only`,
                  children: (0, Z.jsx)(g, {
                    id: `toolbarBreadcrumb.loading`,
                    defaultMessage: `Loading page navigation…`,
                    description: `Status while the Page breadcrumb's title and parent Pages are loading`,
                  }),
                }),
                f?.isLeaf
                  ? (0, Z.jsx)(`span`, {
                      className: `block max-w-full min-w-0`,
                      "aria-current": `page`,
                      children: o,
                    })
                  : (0, Z.jsx)(h, {
                      color: `ghost`,
                      size: `toolbar`,
                      disabled: !0,
                      "aria-hidden": !0,
                      children: (0, Z.jsx)(`span`, {
                        className: `inline-block h-4 w-12 rounded bg-text/10 align-middle select-none`,
                      }),
                    }),
              ],
            })
          : (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(`div`, {
                  className:
                    l === `unavailable`
                      ? void 0
                      : `hidden @max-md/page-toolbar:block`,
                  children: f?.isLeaf
                    ? (0, Z.jsxs)(`div`, {
                        className: `flex min-w-0 items-center gap-1`,
                        children: [
                          n.length > 1 &&
                            (0, Z.jsx)(dn, {
                              items: n.slice(0, -1),
                              onOpenPage: s,
                            }),
                          (0, Z.jsx)(`span`, {
                            className: `max-w-full min-w-0`,
                            "aria-current": `page`,
                            children: o,
                          }),
                        ],
                      })
                    : (0, Z.jsx)(dn, {
                        items: n.length > 1 ? n.slice(0, -1) : n,
                        onOpenPage: s,
                        icon: a,
                        label: o,
                      }),
                }),
                l !== `unavailable` &&
                  (0, Z.jsx)(`div`, {
                    className: `flex min-w-0 items-center gap-1 @max-md/page-toolbar:hidden`,
                    children: D.map((e, t) =>
                      (0, Z.jsxs)(
                        `div`,
                        {
                          className: p(
                            `flex max-w-full items-center gap-1 overflow-hidden`,
                            !y && e !== f ? `min-w-20` : `min-w-0`,
                            ((!y && e === f) || (y && e !== f)) && `shrink-0`,
                          ),
                          children: [
                            w &&
                              e === f &&
                              (0, Z.jsx)(dn, { items: v, onOpenPage: s }),
                            t > 0 && !(w && e === f) && (0, Z.jsx)(W, {}),
                            (0, Z.jsx)(fn, {
                              item: e,
                              space: r,
                              pageId: i,
                              onOpenPage: s,
                              compact: y && e !== f,
                            }),
                          ],
                        },
                        e.visualKey ?? e.id,
                      ),
                    ),
                  }),
                (0, Z.jsx)(`div`, {
                  ref: x,
                  className: `invisible absolute inset-x-0 top-0 flex w-full min-w-0 items-center gap-1`,
                  "aria-hidden": !0,
                  inert: !0,
                  children: n.map((e, t) =>
                    (0, Z.jsxs)(
                      vn.Fragment,
                      {
                        children: [
                          t > 0 && (0, Z.jsx)(W, {}),
                          (0, Z.jsx)(fn, {
                            item: e,
                            space: r,
                            pageId: i,
                            onOpenPage: s,
                            minimumWidth: !0,
                            enabled: !1,
                          }),
                        ],
                      },
                      e.visualKey ?? e.id,
                    ),
                  ),
                }),
              ],
            })),
      (t[18] = y),
      (t[19] = f),
      (t[20] = v),
      (t[21] = n),
      (t[22] = s),
      (t[23] = a),
      (t[24] = i),
      (t[25] = o),
      (t[26] = w),
      (t[27] = r),
      (t[28] = l),
      (t[29] = D),
      (t[30] = M))
    : (M = t[30]);
  let N;
  return (
    t[31] !== M || t[32] !== A || t[33] !== j
      ? ((N = (0, Z.jsx)(Ut, {
          children: (0, Z.jsx)(`nav`, {
            "aria-label": A,
            className: `relative w-full min-w-0 overflow-hidden text-base text-tertiary select-none`,
            "aria-busy": j,
            children: M,
          }),
        })),
        (t[31] = M),
        (t[32] = A),
        (t[33] = j),
        (t[34] = N))
      : (N = t[34]),
    N
  );
}
function un(e) {
  return [e.visualKey ?? e.id, e.icon != null];
}
function dn(e) {
  let t = (0, gn.c)(23),
    { items: n, onOpenPage: r, icon: i, label: a } = e,
    o = T(),
    s = a == null && `shrink-0`,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = p(`max-w-full min-w-0`, s)), (t[0] = s), (t[1] = c));
  let l = a == null,
    u;
  t[2] !== i || t[3] !== o
    ? ((u =
        i == null
          ? o.formatMessage({
              id: `codex.space.page.navigation.hiddenAncestors`,
              defaultMessage: `Show hidden parent pages`,
              description: `Shows only the ancestor Pages hidden from the collapsed breadcrumb`,
            })
          : o.formatMessage({
              id: `codex.space.page.navigation`,
              defaultMessage: `Page navigation`,
              description: `Label for the collapsed Page breadcrumb navigation menu`,
            })),
      (t[2] = i),
      (t[3] = o),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === i
    ? (d = t[6])
    : ((d = i ?? (0, Z.jsx)(`span`, { "aria-hidden": !0, children: yn })),
      (t[5] = i),
      (t[6] = d));
  let f;
  t[7] === a
    ? (f = t[8])
    : ((f =
        a != null &&
        (0, Z.jsx)(`span`, {
          className: `flex min-w-0 text-default`,
          children: a,
        })),
      (t[7] = a),
      (t[8] = f));
  let m;
  t[9] !== c || t[10] !== l || t[11] !== u || t[12] !== d || t[13] !== f
    ? ((m = (0, Z.jsxs)(h, {
        className: c,
        color: `ghost`,
        focusRing: `inset`,
        size: `toolbar`,
        uniform: l,
        "aria-label": u,
        children: [d, f],
      })),
      (t[9] = c),
      (t[10] = l),
      (t[11] = u),
      (t[12] = d),
      (t[13] = f),
      (t[14] = m))
    : (m = t[14]);
  let g;
  if (t[15] !== n || t[16] !== r) {
    let e;
    (t[18] === r
      ? (e = t[19])
      : ((e = (e) =>
          (0, Z.jsx)(
            H.Item,
            {
              onSelect: () => r(e.id),
              children: (0, Z.jsxs)(`span`, {
                className: `flex min-w-0 items-center gap-1`,
                children: [e.icon, e.label],
              }),
            },
            e.id,
          )),
        (t[18] = r),
        (t[19] = e)),
      (g = n.map(e)),
      (t[15] = n),
      (t[16] = r),
      (t[17] = g));
  } else g = t[17];
  let _;
  return (
    t[20] !== m || t[21] !== g
      ? ((_ = (0, Z.jsx)(Wt, { triggerButton: m, children: g })),
        (t[20] = m),
        (t[21] = g),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
function fn(e) {
  let t = (0, gn.c)(48),
    {
      item: n,
      space: r,
      pageId: i,
      onOpenPage: a,
      compact: o,
      minimumWidth: s,
      enabled: c,
    } = e,
    l = o !== void 0 && o,
    u = s !== void 0 && s,
    d = c === void 0 || c,
    f = (0, vn.useId)(),
    m = z(Vt, f),
    g = T();
  if (n.isLeaf && n.id === i) {
    let e;
    return (
      t[0] === n.label
        ? (e = t[1])
        : ((e = (0, Z.jsx)(`span`, {
            className: `max-w-full min-w-0`,
            "aria-current": `page`,
            children: n.label,
          })),
          (t[0] = n.label),
          (t[1] = e)),
      e
    );
  }
  let _ = u && n.id !== i ? `min-w-20` : `min-w-0`,
    v = u && n.id === i && `shrink-0`,
    y;
  t[2] !== _ || t[3] !== v
    ? ((y = p(`max-w-full`, _, v)), (t[2] = _), (t[3] = v), (t[4] = y))
    : (y = t[4]);
  let b = n.id === i ? `page` : void 0,
    x;
  t[5] !== l || t[6] !== g
    ? ((x = l
        ? g.formatMessage({
            id: `codex.space.page.navigation`,
            defaultMessage: `Page navigation`,
            description: `Label for the collapsed Page breadcrumb navigation menu`,
          })
        : void 0),
      (t[5] = l),
      (t[6] = g),
      (t[7] = x))
    : (x = t[7]);
  let S;
  t[8] !== n.id || t[9] !== a || t[10] !== i
    ? ((S = n.id === i ? void 0 : () => a(n.id)),
      (t[8] = n.id),
      (t[9] = a),
      (t[10] = i),
      (t[11] = S))
    : (S = t[11]);
  let C;
  t[12] !== l || t[13] !== n.id || t[14] !== n.label || t[15] !== i
    ? ((C =
        !l &&
        (0, Z.jsx)(`span`, {
          className: p(
            `flex min-w-0 overflow-hidden`,
            n.id === i && `text-default`,
          ),
          children: n.label,
        })),
      (t[12] = l),
      (t[13] = n.id),
      (t[14] = n.label),
      (t[15] = i),
      (t[16] = C))
    : (C = t[16]);
  let w;
  t[17] !== l ||
  t[18] !== n.icon ||
  t[19] !== C ||
  t[20] !== y ||
  t[21] !== b ||
  t[22] !== x ||
  t[23] !== S
    ? ((w = (0, Z.jsxs)(h, {
        className: y,
        color: `ghost`,
        focusRing: `inset`,
        uniform: l,
        size: `toolbar`,
        "aria-current": b,
        "aria-label": x,
        onClick: S,
        children: [n.icon, C],
      })),
      (t[17] = l),
      (t[18] = n.icon),
      (t[19] = C),
      (t[20] = y),
      (t[21] = b),
      (t[22] = x),
      (t[23] = S),
      (t[24] = w))
    : (w = t[24]);
  let E = w;
  if (n.isLeaf) return E;
  let D = n.parentId ?? n.id,
    O = n.parentId == null,
    k = n.parentId ?? n.id,
    A;
  t[25] === k ? (A = t[26]) : ((A = [k]), (t[25] = k), (t[26] = A));
  let j;
  t[27] !== d ||
  t[28] !== n.icon ||
  t[29] !== n.id ||
  t[30] !== n.label ||
  t[31] !== n.parentId ||
  t[32] !== f ||
  t[33] !== a ||
  t[34] !== i ||
  t[35] !== E
    ? ((j = (e) =>
        (0, Z.jsxs)(Wt, {
          id: f,
          enabled: d,
          triggerButton: E,
          children: [
            n.parentId == null &&
              (0, Z.jsx)(H.Item, {
                "data-breadcrumb-highlighted": ``,
                onSelect: () => a(n.id),
                "aria-current": n.id === i ? `page` : void 0,
                children: (0, Z.jsxs)(`span`, {
                  className: `flex min-w-0 items-center gap-1`,
                  children: [n.icon, n.label],
                }),
              }),
            e,
          ],
        })),
      (t[27] = d),
      (t[28] = n.icon),
      (t[29] = n.id),
      (t[30] = n.label),
      (t[31] = n.parentId),
      (t[32] = f),
      (t[33] = a),
      (t[34] = i),
      (t[35] = E),
      (t[36] = j))
    : (j = t[36]);
  let M;
  return (
    t[37] !== d ||
    t[38] !== n.id ||
    t[39] !== a ||
    t[40] !== m ||
    t[41] !== i ||
    t[42] !== r ||
    t[43] !== D ||
    t[44] !== O ||
    t[45] !== A ||
    t[46] !== j
      ? ((M = (0, Z.jsx)(pn, {
          open: m,
          space: r,
          parentId: D,
          pageId: i,
          highlightedPageId: n.id,
          onOpenPage: a,
          showSeparator: O,
          visited: A,
          enabled: d,
          children: j,
        })),
        (t[37] = d),
        (t[38] = n.id),
        (t[39] = a),
        (t[40] = m),
        (t[41] = i),
        (t[42] = r),
        (t[43] = D),
        (t[44] = O),
        (t[45] = A),
        (t[46] = j),
        (t[47] = M))
      : (M = t[47]),
    M
  );
}
function pn(e) {
  let t = (0, gn.c)(32),
    {
      space: n,
      open: r,
      enabled: i,
      children: a,
      parentId: o,
      pageId: s,
      highlightedPageId: c,
      onOpenPage: l,
      showSeparator: u,
      visited: d,
    } = e,
    f = i === void 0 || i,
    p = u !== void 0 && u,
    m = n?.backing_type === `drive` && n.root_page_id === o,
    h = z(Te, s),
    _ = te(Be, m ? n.id : null),
    v = te(ht, o),
    y = m ? _ : v,
    b;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = { enabled: !1 }), (t[0] = b))
    : (b = t[0]);
  let { isFetched: x } = Se(y, b),
    S = f && (r || (!x && h?.space == null)),
    C;
  t[1] === S ? (C = t[2]) : ((C = { enabled: S }), (t[1] = S), (t[2] = C));
  let { data: w, isPending: T, error: E } = Se(y, C),
    D = z(m ? Ue : null, n?.id ?? ``),
    O = z(m ? null : ft, o),
    k = m ? D?.items : O,
    A = w != null && `pages` in w ? w.pages.items : w?.items,
    j = Se(lt),
    M,
    N,
    P,
    F,
    I;
  if (
    t[3] !== a ||
    t[4] !== E ||
    t[5] !== c ||
    t[6] !== T ||
    t[7] !== A ||
    t[8] !== l ||
    t[9] !== s ||
    t[10] !== o ||
    t[11] !== k ||
    t[12] !== p ||
    t[13] !== j?.items ||
    t[14] !== d
  ) {
    let e = j?.items.filter(
        (e) =>
          e.parent != null && `page_id` in e.parent && e.parent.page_id === o,
      ),
      n = (
        A ?? (k == null ? e : (0, _n.default)([...k, ...(e ?? [])], `page_id`))
      )
        ?.filter(
          (e) =>
            e.access.can_read &&
            e.deleted_at == null &&
            e.parent != null &&
            `page_id` in e.parent &&
            e.parent.page_id === o &&
            !d.includes(e.page_id),
        )
        .sort(at),
      r = T && (n == null || n.length === 0);
    ((M = a),
      (N = p && (r || E != null || !!n?.length) && (0, Z.jsx)(H.Separator, {})),
      t[20] === r
        ? (P = t[21])
        : ((P =
            r &&
            (0, Z.jsx)(H.Item, {
              disabled: !0,
              children: (0, Z.jsx)(g, {
                id: `codex.space.page.navigation.loading`,
                defaultMessage: `Loading pages…`,
                description: `Status while loading sibling Pages in breadcrumb navigation`,
              }),
            })),
          (t[20] = r),
          (t[21] = P)),
      t[22] === E
        ? (F = t[23])
        : ((F =
            E != null &&
            (0, Z.jsx)(H.Item, {
              disabled: !0,
              children: (0, Z.jsx)(g, {
                id: `codex.space.page.navigation.failed`,
                defaultMessage: `Couldn’t load pages`,
                description: `Error when sibling Pages cannot be loaded in breadcrumb navigation`,
              }),
            })),
          (t[22] = E),
          (t[23] = F)),
      (I = n?.map((e, t) =>
        (0, Z.jsx)(
          mn,
          {
            page: e,
            preloadChildren: A != null && t < bn,
            pageId: s,
            highlightedPageId: c,
            onOpenPage: l,
            visited: d,
          },
          e.page_id,
        ),
      )),
      (t[3] = a),
      (t[4] = E),
      (t[5] = c),
      (t[6] = T),
      (t[7] = A),
      (t[8] = l),
      (t[9] = s),
      (t[10] = o),
      (t[11] = k),
      (t[12] = p),
      (t[13] = j?.items),
      (t[14] = d),
      (t[15] = M),
      (t[16] = N),
      (t[17] = P),
      (t[18] = F),
      (t[19] = I));
  } else ((M = t[15]), (N = t[16]), (P = t[17]), (F = t[18]), (I = t[19]));
  let L;
  t[24] !== N || t[25] !== P || t[26] !== F || t[27] !== I
    ? ((L = (0, Z.jsxs)(Z.Fragment, { children: [N, P, F, I] })),
      (t[24] = N),
      (t[25] = P),
      (t[26] = F),
      (t[27] = I),
      (t[28] = L))
    : (L = t[28]);
  let R;
  return (
    t[29] !== M || t[30] !== L
      ? ((R = M(L)), (t[29] = M), (t[30] = L), (t[31] = R))
      : (R = t[31]),
    R
  );
}
function mn(e) {
  let t = (0, gn.c)(37),
    {
      page: n,
      preloadChildren: r,
      pageId: i,
      highlightedPageId: a,
      onOpenPage: o,
      visited: s,
    } = e,
    [c, l] = (0, vn.useState)(!1),
    u = n.page_id === a ? `` : void 0,
    f = n.page_id === i ? `page` : void 0,
    m = n.page_id === i && `text-accent`,
    h;
  t[0] === m
    ? (h = t[1])
    : ((h = p(`flex min-w-0`, m)), (t[0] = m), (t[1] = h));
  let g;
  t[2] === n ? (g = t[3]) : ((g = d(n)), (t[2] = n), (t[3] = g));
  let _;
  t[4] !== n.page_id || t[5] !== n.symbol || t[6] !== n.title || t[7] !== g
    ? ((_ = (0, Z.jsx)(hn, {
        documentType: g,
        pageId: n.page_id,
        symbol: n.symbol,
        title: n.title,
      })),
      (t[4] = n.page_id),
      (t[5] = n.symbol),
      (t[6] = n.title),
      (t[7] = g),
      (t[8] = _))
    : (_ = t[8]);
  let v;
  t[9] !== u || t[10] !== f || t[11] !== h || t[12] !== _
    ? ((v = (0, Z.jsx)(`span`, {
        "data-breadcrumb-highlighted": u,
        "aria-current": f,
        className: h,
        children: _,
      })),
      (t[9] = u),
      (t[10] = f),
      (t[11] = h),
      (t[12] = _),
      (t[13] = v))
    : (v = t[13]);
  let y = v,
    b = n.page_id === i ? `page` : void 0,
    x;
  t[14] !== o || t[15] !== n.page_id
    ? ((x = () => o(n.page_id)), (t[14] = o), (t[15] = n.page_id), (t[16] = x))
    : (x = t[16]);
  let S;
  t[17] !== y || t[18] !== b || t[19] !== x
    ? ((S = (0, Z.jsx)(H.Item, {
        "aria-current": b,
        onSelect: x,
        children: y,
      })),
      (t[17] = y),
      (t[18] = b),
      (t[19] = x),
      (t[20] = S))
    : (S = t[20]);
  let C = S;
  if (k(n) || !n.has_children) return C;
  let w;
  t[21] !== n.page_id || t[22] !== s
    ? ((w = [...s, n.page_id]), (t[21] = n.page_id), (t[22] = s), (t[23] = w))
    : (w = t[23]);
  let T = c || r,
    E;
  t[24] !== y || t[25] !== o || t[26] !== n.page_id
    ? ((E = (e) =>
        (0, Z.jsx)(H.FlyoutSubmenuItem, {
          label: y,
          onSelect: () => o(n.page_id),
          onOpenChange: l,
          contentWidth: `menuWide`,
          children: e,
        })),
      (t[24] = y),
      (t[25] = o),
      (t[26] = n.page_id),
      (t[27] = E))
    : (E = t[27]);
  let D;
  return (
    t[28] !== a ||
    t[29] !== o ||
    t[30] !== c ||
    t[31] !== n.page_id ||
    t[32] !== i ||
    t[33] !== w ||
    t[34] !== T ||
    t[35] !== E
      ? ((D = (0, Z.jsx)(pn, {
          open: c,
          parentId: n.page_id,
          pageId: i,
          highlightedPageId: a,
          onOpenPage: o,
          visited: w,
          enabled: T,
          children: E,
        })),
        (t[28] = a),
        (t[29] = o),
        (t[30] = c),
        (t[31] = n.page_id),
        (t[32] = i),
        (t[33] = w),
        (t[34] = T),
        (t[35] = E),
        (t[36] = D))
      : (D = t[36]),
    D
  );
}
function hn(e) {
  let t = (0, gn.c)(13),
    {
      documentType: n,
      pageId: r,
      symbol: i,
      showIcon: a,
      title: o,
      truncate: s,
    } = e,
    c = s === void 0 || s,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { enabled: !1 }), (t[0] = l))
    : (l = t[0]);
  let u = z(we, r, l),
    d = u?.namespace,
    f = u == null ? i : u.symbol,
    p = o ?? ``,
    m;
  t[1] !== n || t[2] !== a || t[3] !== o || t[4] !== c
    ? ((m = (e) => {
        let t =
          n === `granola_whiteboard` ||
          n === `granola_workbook` ||
          n === `granola_presentation` ||
          n === `granola_document`
            ? e.title
            : o?.trim() || (0, Z.jsx)(g, { ...je.untitled });
        return c
          ? (0, Z.jsx)(Xt, {
              icon:
                (a ??
                (n === `granola_whiteboard` ||
                  n === `granola_workbook` ||
                  n === `granola_presentation` ||
                  n === `granola_document`))
                  ? e.icon
                  : void 0,
              children: t,
            })
          : (0, Z.jsx)(Z.Fragment, { children: t });
      }),
      (t[1] = n),
      (t[2] = a),
      (t[3] = o),
      (t[4] = c),
      (t[5] = m))
    : (m = t[5]);
  let h;
  return (
    t[6] !== n ||
    t[7] !== r ||
    t[8] !== d ||
    t[9] !== f ||
    t[10] !== p ||
    t[11] !== m
      ? ((h = (0, Z.jsx)(Me, {
          pageId: r,
          documentType: n,
          namespace: d,
          symbol: f,
          title: p,
          children: m,
        })),
        (t[6] = n),
        (t[7] = r),
        (t[8] = d),
        (t[9] = f),
        (t[10] = p),
        (t[11] = m),
        (t[12] = h))
      : (h = t[12]),
    h
  );
}
var gn, _n, vn, Z, yn, bn;
function xn() {
  return (xn = e(() => {
    ((gn = Y()),
      j(),
      (_n = t(ae(), 1)),
      q(),
      (vn = U()),
      _(),
      R(),
      S(),
      fe(),
      ve(),
      B(),
      ye(),
      ge(),
      qe(),
      tt(),
      Fe(),
      dt(),
      Ee(),
      ze(),
      Qe(),
      Yt(),
      Ht(),
      en(),
      on(),
      (Z = K()),
      (yn = `»`),
      (bn = 6));
  }))();
}
var Sn, Cn;
function wn() {
  return (wn = e(() => {
    ((Sn = `_Header_2v07i_1`), (Cn = { Header: Sn }));
  }))();
}
function Tn(e) {
  let t = (0, On.c)(55),
    n = T(),
    {
      inset: r,
      contentFade: i,
      navigation: a,
      actions: o,
      people: s,
      automations: c,
      requestEditAccess: l,
      comments: u,
      meeting: d,
      supplementalActions: f,
      readOnly: m,
      canRequestChanges: h,
      onClose: g,
      tabId: _,
      sharing: v,
    } = e,
    y = r !== void 0 && r,
    b = i !== void 0 && i,
    x = m !== void 0 && m,
    S = h !== void 0 && h,
    C = !y && Cn.Header,
    w;
  t[0] === C ? (w = t[1]) : ((w = p(C, `w-full`)), (t[0] = C), (t[1] = w));
  let E = b ? `overlay` : void 0,
    D;
  t[2] === a
    ? (D = t[3])
    : ((D = {
        id: `title`,
        content: (0, Q.jsx)(`div`, {
          className: `flex min-w-0 items-center`,
          children: a,
        }),
        collapsePriority: 1,
      }),
      (t[2] = a),
      (t[3] = D));
  let O;
  t[4] !== S || t[5] !== x
    ? ((O = x ? (0, Q.jsx)(Ft, { canRequestChanges: S }) : null),
      (t[4] = S),
      (t[5] = x),
      (t[6] = O))
    : (O = t[6]);
  let k;
  t[7] === O
    ? (k = t[8])
    : ((k = { id: `read-only`, content: O, hidePriority: 2 }),
      (t[7] = O),
      (t[8] = k));
  let A;
  t[9] !== o || t[10] !== n
    ? ((A =
        o == null
          ? null
          : (0, Q.jsx)(de, {
              label: n.formatMessage({
                id: `codex.space.page.header.editingTools`,
                defaultMessage: `Page editing tools`,
                description: `Accessible label for the Page header editing actions`,
              }),
              children: o,
            })),
      (t[9] = o),
      (t[10] = n),
      (t[11] = A))
    : (A = t[11]);
  let j;
  t[12] === A
    ? (j = t[13])
    : ((j = { id: `editing`, content: A, collapsePriority: 2 }),
      (t[12] = A),
      (t[13] = j));
  let M;
  t[14] !== j || t[15] !== D || t[16] !== k
    ? ((M = [D, k, j]), (t[14] = j), (t[15] = D), (t[16] = k), (t[17] = M))
    : (M = t[17]);
  let N;
  t[18] === l
    ? (N = t[19])
    : ((N = { id: `request-edit-access`, content: l }),
      (t[18] = l),
      (t[19] = N));
  let P;
  t[20] === f
    ? (P = t[21])
    : ((P = { id: `supplemental`, content: f, hidePriority: 3 }),
      (t[20] = f),
      (t[21] = P));
  let F;
  t[22] === c
    ? (F = t[23])
    : ((F = { id: `automations`, content: c, hidePriority: 5 }),
      (t[22] = c),
      (t[23] = F));
  let I;
  t[24] !== u || t[25] !== n
    ? ((I =
        u == null || u === !1
          ? null
          : (0, Q.jsx)(de, {
              label: n.formatMessage({
                id: `codex.space.page.header.comments`,
                defaultMessage: `Comments`,
                description: `Accessible label for the Page header comments control`,
              }),
              children: u,
            })),
      (t[24] = u),
      (t[25] = n),
      (t[26] = I))
    : (I = t[26]);
  let L;
  t[27] === I
    ? (L = t[28])
    : ((L = { id: `comments`, content: I }), (t[27] = I), (t[28] = L));
  let R;
  t[29] === d
    ? (R = t[30])
    : ((R = { id: `meeting`, content: d, collapsePriority: 3 }),
      (t[29] = d),
      (t[30] = R));
  let z;
  t[31] !== n || t[32] !== s || t[33] !== v
    ? ((z =
        v == null && s == null
          ? null
          : (0, Q.jsxs)(de, {
              hideWhenEmpty: !0,
              label: n.formatMessage({
                id: `codex.space.page.header.sharing`,
                defaultMessage: `Sharing`,
                description: `Accessible label for Page sharing controls`,
              }),
              children: [s, v],
            })),
      (t[31] = n),
      (t[32] = s),
      (t[33] = v),
      (t[34] = z))
    : (z = t[34]);
  let B;
  t[35] === z
    ? (B = t[36])
    : ((B = { id: `sharing`, content: z, collapsePriority: 4 }),
      (t[35] = z),
      (t[36] = B));
  let V;
  t[37] !== g || t[38] !== _
    ? ((V = {
        id: `window-controls`,
        content: (0, Q.jsx)(Ke, { tabId: _, onClose: g }),
      }),
      (t[37] = g),
      (t[38] = _),
      (t[39] = V))
    : (V = t[39]);
  let H;
  t[40] !== N ||
  t[41] !== P ||
  t[42] !== F ||
  t[43] !== L ||
  t[44] !== R ||
  t[45] !== B ||
  t[46] !== V
    ? ((H = [N, P, F, L, R, B, V]),
      (t[40] = N),
      (t[41] = P),
      (t[42] = F),
      (t[43] = L),
      (t[44] = R),
      (t[45] = B),
      (t[46] = V),
      (t[47] = H))
    : (H = t[47]);
  let U;
  return (
    t[48] !== b ||
    t[49] !== y ||
    t[50] !== M ||
    t[51] !== H ||
    t[52] !== w ||
    t[53] !== E
      ? ((U = (0, Q.jsx)(`div`, {
          className: `@container/page-toolbar w-full min-w-0`,
          children: (0, Q.jsx)(le, {
            className: w,
            contentFade: b,
            density: `surface`,
            inset: y,
            placement: E,
            leading: M,
            trailing: H,
          }),
        })),
        (t[48] = b),
        (t[49] = y),
        (t[50] = M),
        (t[51] = H),
        (t[52] = w),
        (t[53] = E),
        (t[54] = U))
      : (U = t[54]),
    U
  );
}
function En(e) {
  let t = (0, On.c)(17),
    n,
    r,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]))
    : (({ surface: r, contentFade: i, separator: a, onClose: n, ...o } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o));
  let s = i !== void 0 && i,
    c = a === void 0 || a,
    l;
  t[6] === r
    ? (l = t[7])
    : ((l = r === `window` || (r !== `side-panel` && Ae(`/space/:pageId`))),
      (t[6] = r),
      (t[7] = l));
  let u = l,
    d = !u,
    f = u ? void 0 : n,
    p;
  t[8] !== s || t[9] !== d || t[10] !== f || t[11] !== o
    ? ((p = (0, Q.jsx)(Tn, { ...o, contentFade: s, inset: d, onClose: f })),
      (t[8] = s),
      (t[9] = d),
      (t[10] = f),
      (t[11] = o),
      (t[12] = p))
    : (p = t[12]);
  let m;
  return (
    t[13] !== c || t[14] !== r || t[15] !== p
      ? ((m = (0, Q.jsx)(Dn, { surface: r, separator: c, children: p })),
        (t[13] = c),
        (t[14] = r),
        (t[15] = p),
        (t[16] = m))
      : (m = t[16]),
    m
  );
}
function Dn(e) {
  let t = (0, On.c)(16),
    { children: n, contentFade: r, separator: i, surface: a, overlay: o } = e,
    s = r !== void 0 && r,
    c = o ?? a === `side-panel`;
  if (a === `window` || (a !== `side-panel` && Ae(`/space/:pageId`))) {
    let e;
    return (
      t[0] !== n || t[1] !== s || t[2] !== i
        ? ((e = (0, Q.jsx)(nt.Header, {
            className: `shrink-0`,
            contentFade: s,
            separator: i,
            children: n,
          })),
          (t[0] = n),
          (t[1] = s),
          (t[2] = i),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (a === `side-panel`) {
    let e = c ? `absolute inset-x-0 top-0` : `relative`,
      r;
    t[4] === e
      ? (r = t[5])
      : ((r = p(`pointer-events-none z-30 shrink-0`, e)),
        (t[4] = e),
        (t[5] = r));
    let i;
    return (
      t[6] !== n || t[7] !== r
        ? ((i = (0, Q.jsx)(`div`, { className: r, children: n })),
          (t[6] = n),
          (t[7] = r),
          (t[8] = i))
        : (i = t[8]),
      i
    );
  }
  let l;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(nt.MainContentLayout, { layout: `custom-titlebar` })),
      (t[9] = l))
    : (l = t[9]);
  let u = c ? `absolute inset-x-0 top-0` : `relative`,
    d;
  t[10] === u
    ? (d = t[11])
    : ((d = p(
        `pointer-events-none z-30 shrink-0 [--viewer-header-start-inset:var(--app-shell-titlebar-left-inset,0px)]`,
        u,
      )),
      (t[10] = u),
      (t[11] = d));
  let f;
  return (
    t[12] !== n || t[13] !== i || t[14] !== d
      ? ((f = (0, Q.jsxs)(Q.Fragment, {
          children: [
            l,
            (0, Q.jsx)(nt.Header, {
              className: d,
              inline: !0,
              separator: i,
              children: n,
            }),
          ],
        })),
        (t[12] = n),
        (t[13] = i),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
var On, Q;
function kn() {
  return (kn = e(() => {
    ((On = Y()), j(), _(), pt(), ke(), Rt(), qe(), u(), wn(), (Q = K()));
  }))();
}
function An(e) {
  let t = (0, jn.c)(14),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({ label: n, appearance: i, color: a, ...r } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = i === void 0 ? `toolbar` : i,
    s = a === void 0 ? `ghostActive` : a,
    c = r[`aria-expanded`] === !0,
    l;
  t[5] !== o || t[6] !== s || t[7] !== n || t[8] !== r
    ? ((l =
        o === `viewer`
          ? (0, Mn.jsx)(J, { ...r, "aria-label": n, uniform: !0 })
          : (0, Mn.jsx)(h, {
              ...r,
              "aria-label": n,
              color: s,
              size: `toolbar`,
              uniform: !0,
            })),
      (t[5] = o),
      (t[6] = s),
      (t[7] = n),
      (t[8] = r),
      (t[9] = l))
    : (l = t[9]);
  let u;
  return (
    t[10] !== n || t[11] !== c || t[12] !== l
      ? ((u = (0, Mn.jsx)(I, {
          tooltipContent: n,
          triggerPopupOpen: c,
          children: l,
        })),
        (t[10] = n),
        (t[11] = c),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
var jn, Mn;
function Nn() {
  return (Nn = e(() => {
    ((jn = Y()), S(), w(), u(), (Mn = K()));
  }))();
}
function Pn(e) {
  let t = (0, In.c)(11),
    { menu: n, items: r } = e,
    i;
  t[0] === n
    ? (i = t[1])
    : ((i = function (e, t) {
        (n.onSelect(e, t),
          !t.defaultPrevented &&
            e.closeOnSelect !== !1 &&
            n.onOpenChange?.(!1));
      }),
      (t[0] = n),
      (t[1] = i));
  let a = i,
    o;
  if (t[2] !== r || t[3] !== n || t[4] !== a) {
    let e;
    (t[6] !== n || t[7] !== a
      ? ((e = (e) => {
          if (e.type === `separator`) return (0, $.jsx)(H.Separator, {}, e.id);
          if (e.type === `label`)
            return (0, $.jsx)(
              H.Title,
              { children: n.renderItemContent(e) },
              e.id,
            );
          if (e.submenu != null)
            return (0, $.jsx)(
              Fn,
              {
                disabled: e.enabled === !1,
                label: n.renderItemContent(e),
                children: n.renderSubmenu(e, a),
              },
              e.id,
            );
          let t =
            e.type === `checkbox` || e.type === `radio`
              ? (0, $.jsx)(Ce, {
                  trailingContent: e.checked ? (0, $.jsx)(C, {}) : null,
                  children: n.renderItemContent({ ...e, type: void 0 }),
                })
              : n.renderItemContent(e);
          return (0, $.jsx)(
            H.Item,
            {
              tooltipText:
                e.tooltipMessage == null
                  ? void 0
                  : (0, $.jsx)(g, {
                      ...e.tooltipMessage,
                      values: e.tooltipMessageValues,
                    }),
              asChild: e.href != null,
              disabled: e.enabled === !1,
              "aria-disabled": e.enabled === !1 || void 0,
              tone: e.tone,
              role:
                e.type === `checkbox` || e.type === `radio`
                  ? `menuitem${e.type}`
                  : `menuitem`,
              "aria-checked":
                e.type === `checkbox` || e.type === `radio`
                  ? e.checked
                  : void 0,
              onSelect: (t) => {
                e.closeOnSelect === !1 && t.preventDefault();
              },
              onClick: (t) => {
                if (e.enabled === !1) {
                  t.preventDefault();
                  return;
                }
                (e.onClick?.(t),
                  t.defaultPrevented ||
                    (a(e, t.nativeEvent),
                    e.href != null &&
                      ut({
                        event: t,
                        href: e.href,
                        initiator: `side_panel_menu`,
                      })));
              },
              children:
                e.href == null
                  ? t
                  : (0, $.jsx)(`a`, { href: e.href, children: t }),
            },
            e.id,
          );
        }),
        (t[6] = n),
        (t[7] = a),
        (t[8] = e))
      : (e = t[8]),
      (o = r.map(e)),
      (t[2] = r),
      (t[3] = n),
      (t[4] = a),
      (t[5] = o));
  } else o = t[5];
  let s;
  return (
    t[9] === o
      ? (s = t[10])
      : ((s = (0, $.jsx)($.Fragment, { children: o })),
        (t[9] = o),
        (t[10] = s)),
    s
  );
}
function Fn(e) {
  let t = (0, In.c)(5),
    { label: n, icon: r, disabled: i, children: a } = e,
    o;
  return (
    t[0] !== a || t[1] !== i || t[2] !== r || t[3] !== n
      ? ((o = (0, $.jsx)(re, {
          label: n,
          leftIcon: r,
          disabled: i,
          children: a,
        })),
        (t[0] = a),
        (t[1] = i),
        (t[2] = r),
        (t[3] = n),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var In, $;
function Ln() {
  return (Ln = e(() => {
    ((In = Y()), _(), fe(), rt(), ve(), be(), u(), ($ = K()));
  }))();
}
export {
  Tt as _,
  Nn as a,
  Tn as c,
  xn as d,
  Ft as f,
  Et as g,
  Pt as h,
  An as i,
  kn as l,
  jt as m,
  Fn as n,
  En as o,
  Rt as p,
  Ln as r,
  Dn as s,
  Pn as t,
  sn as u,
  yt as v,
  St as y,
};
//# sourceMappingURL=filename-menu-actions-cec29b35dcb4.js.map
