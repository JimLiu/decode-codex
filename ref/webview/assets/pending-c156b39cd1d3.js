import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as n,
  Ev as r,
  Ez as i,
  Fet as a,
  HE as o,
  Hcn as s,
  Hy as c,
  LE as l,
  ME as u,
  Nin as d,
  Oin as f,
  P$ as p,
  PE as m,
  Pet as h,
  RE as g,
  Rin as _,
  Tz as v,
  Ucn as y,
  Uy as b,
  VE as x,
  XZ as S,
  YZ as C,
  _7t as w,
  _E as T,
  az as E,
  e8 as D,
  eln as O,
  ex as ee,
  f7t as k,
  hE as te,
  iFt as A,
  m7t as j,
  q7 as M,
  rFt as N,
  rz as P,
  sfn as F,
  sx as ne,
  vtt as I,
  wqt as L,
  wz as R,
  y7t as z,
} from "./app-shared-122c56612a72.js";
import {
  $Fn as B,
  $qt as V,
  A5t as re,
  D5t as ie,
  Ftt as ae,
  Jf as oe,
  Mqt as se,
  Ptt as ce,
  QFn as le,
  Qqt as H,
  Ren as ue,
  Yf as de,
  a1t as fe,
  gIn as pe,
  iIn as U,
  jqt as me,
  mIn as he,
  nIn as ge,
  oIn as _e,
  r1t as ve,
  rIn as ye,
  s1t as be,
  s7t as xe,
  z$t as Se,
  zen as Ce,
  ztn as we,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Te,
  t as Ee,
} from "./quick-chat-floating-surface-f2c2239cbc8a.js";
import { l as De, u as Oe } from "./state-672cf5c97e16.js";
import { n as ke, r as Ae } from "./share-button-6ee7eb92b65a.js";
import {
  d as je,
  f as Me,
  h as Ne,
  l as Pe,
  m as Fe,
  o as Ie,
  p as Le,
  s as Re,
  u as W,
  v as ze,
  y as Be,
} from "./filename-menu-actions-cec29b35dcb4.js";
import {
  a as Ve,
  c as He,
  g as Ue,
  h as We,
  i as Ge,
  l as Ke,
  m as qe,
  n as Je,
  o as Ye,
  p as Xe,
  r as G,
  t as Ze,
} from "./title-menu-5e2f20f52c3d.js";
import {
  i as Qe,
  n as $e,
  r as et,
  t as tt,
} from "./share-control-a5c7102a6a55.js";
import { n as nt, r as rt, t as it } from "./presentation-9e74850b0c36.js";
function at() {
  let e = (0, K.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsx)(`div`, {
          inert: !0,
          "aria-hidden": !0,
          children: (0, J.jsx)(he, {
            value: `expanded`,
            children: (0, J.jsx)(Ee, {
              isMinimized: !1,
              onMinimizedChange: q.default,
              presentation: `compact`,
              renderTranscript: st,
              showHeader: !1,
              title: ``,
              children: ot,
            }),
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function ot() {
  return (0, J.jsx)(U, {
    inert: !0,
    layout: `single-line`,
    radiusVariant: `compact`,
    children: (0, J.jsx)(U.Body, {
      layout: `single-line`,
      children: (0, J.jsx)(U.AdaptiveFooter, {
        layout: `single-line`,
        leadingControls: (0, J.jsx)(u, {
          disabled: !0,
          color: `ghost`,
          size: `composer`,
          children: (0, J.jsx)(M, {}),
        }),
        input: (0, J.jsx)(U.Input, {
          layout: `single-line`,
          children: (0, J.jsx)(ge, {
            singleLine: !0,
            children: (0, J.jsx)(`div`, {
              className: `truncate text-secondary select-none`,
              children: (0, J.jsx)(d, {
                id: `codex.page.chat.placeholder`,
                defaultMessage: `Work with this page…`,
                description: `Placeholder in the floating Page chat composer`,
              }),
            }),
          }),
        }),
        trailingControls: (0, J.jsxs)(U.FooterActions, {
          children: [
            (0, J.jsx)(u, {
              disabled: !0,
              color: `ghost`,
              size: `composer`,
              children: (0, J.jsx)(D, {}),
            }),
            (0, J.jsx)(u, {
              disabled: !0,
              color: `ghost`,
              size: `composer`,
              children: (0, J.jsx)(l, { asset: b }),
            }),
            (0, J.jsx)(u, {
              disabled: !0,
              color: `ghost`,
              size: `composer`,
              children: (0, J.jsx)(le, {}),
            }),
          ],
        }),
      }),
    }),
  });
}
function st() {
  return null;
}
var K, q, J;
function ct() {
  return (ct = e(() => {
    ((K = F()),
      c(),
      (q = t(L(), 1)),
      f(),
      ye(),
      _e(),
      B(),
      m(),
      g(),
      I(),
      Te(),
      pe(),
      (J = O()));
  }))();
}
function lt(e) {
  let t = (0, Y.c)(24),
    { pageId: n, spaceId: r, title: i, headerOverlay: a, showComposer: o } = e,
    c = a !== void 0 && a,
    l = o !== void 0 && o,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { enabled: !1 }), (t[0] = u))
    : (u = t[0]);
  let { data: d } = z(xe, u),
    f;
  t[1] !== n || t[2] !== r || t[3] !== d?.items
    ? ((f = d?.items.find((e) =>
        n == null ? e.id === r : e.root_page_id === n,
      )),
      (t[1] = n),
      (t[2] = r),
      (t[3] = d?.items),
      (t[4] = f))
    : (f = t[4]);
  let p = f,
    m = c && `viewer-header-scroll-mask pt-[var(--viewer-header-height)]`,
    h;
  t[5] === m
    ? (h = t[6])
    : ((h = s(`min-h-0 flex-1 scrollbar-stable overflow-y-auto`, m)),
      (t[5] = m),
      (t[6] = h));
  let g;
  t[7] !== n || t[8] !== p || t[9] !== i
    ? ((g = (0, X.jsx)(ut, { pageId: n, space: p, title: i })),
      (t[7] = n),
      (t[8] = p),
      (t[9] = i),
      (t[10] = g))
    : (g = t[10]);
  let _ = n ?? p?.root_page_id ?? r ?? ``,
    v;
  t[11] === _
    ? (v = t[12])
    : ((v = (0, X.jsx)(nt, { pageId: _ })), (t[11] = _), (t[12] = v));
  let y;
  t[13] !== g || t[14] !== v
    ? ((y = (0, X.jsx)(it, { heading: g, children: v })),
      (t[13] = g),
      (t[14] = v),
      (t[15] = y))
    : (y = t[15]);
  let b;
  t[16] !== y || t[17] !== h
    ? ((b = (0, X.jsx)(`div`, { className: h, children: y })),
      (t[16] = y),
      (t[17] = h),
      (t[18] = b))
    : (b = t[18]);
  let x;
  t[19] === l
    ? (x = t[20])
    : ((x = l && (0, X.jsx)(at, {})), (t[19] = l), (t[20] = x));
  let S;
  return (
    t[21] !== b || t[22] !== x
      ? ((S = (0, X.jsxs)(X.Fragment, { children: [b, x] })),
        (t[21] = b),
        (t[22] = x),
        (t[23] = S))
      : (S = t[23]),
    S
  );
}
function ut(e) {
  let t = (0, Y.c)(18),
    { pageId: n, space: r, title: i } = e,
    a = w(re, n ?? ``),
    o = w(Oe, n ?? ``),
    s = r?.id,
    c;
  t[0] === s ? (c = t[1]) : ((c = { spaceId: s }), (t[0] = s), (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { enabled: !1 }), (t[2] = l))
    : (l = t[2]);
  let u = w(be, c, l),
    d = r != null,
    f = a == null ? (r?.symbol ?? null) : (a.symbol ?? null);
  if (d && f == null) {
    let e;
    (t[3] === u ? (e = t[4]) : ((e = ve(u)), (t[3] = u), (t[4] = e)), (f = e));
  }
  let p = r == null ? (a?.title ?? i) : (i ?? r.name);
  if (!d && f == null && p != null) {
    let e;
    t[5] === p ? (e = t[6]) : ((e = we(p)), (t[5] = p), (t[6] = e));
    let n = e;
    if (((p = n.title), n.emoji != null)) {
      let e;
      (t[7] === n.emoji
        ? (e = t[8])
        : ((e = { kind: `emoji`, value: n.emoji }),
          (t[7] = n.emoji),
          (t[8] = e)),
        (f = e));
    }
  }
  o && !d && f == null && (f = qe);
  let m = u?.theme,
    h;
  t[9] !== d || t[10] !== f || t[11] !== m
    ? ((h = (0, X.jsx)(Ve, {
        disabled: !0,
        legacyEmoji: null,
        symbol: f,
        space: d,
        spaceTheme: m,
        onChange: dt,
      })),
      (t[9] = d),
      (t[10] = f),
      (t[11] = m),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] === p
    ? (g = t[14])
    : ((g =
        p == null
          ? (0, X.jsx)(oe, { className: `h-10 w-64 max-w-full` })
          : (0, X.jsx)(He, {
              disabled: !0,
              readOnly: !0,
              value: p.replace(/[\r\n]+/g, ` `),
            })),
      (t[13] = p),
      (t[14] = g));
  let _;
  return (
    t[15] !== h || t[16] !== g
      ? ((_ = (0, X.jsxs)(`div`, {
          className: `group/page-title relative flex flex-col gap-6`,
          children: [h, g],
        })),
        (t[15] = h),
        (t[16] = g),
        (t[17] = _))
      : (_ = t[17]),
    _
  );
}
function dt() {}
var Y, X;
function Z() {
  return (Z = e(() => {
    ((Y = F()),
      y(),
      k(),
      de(),
      De(),
      Xe(),
      fe(),
      ie(),
      Se(),
      ct(),
      rt(),
      Ke(),
      Ye(),
      (X = O()));
  }))();
}
function ft(e) {
  let t = (0, mt.c)(138),
    r = j(n),
    o = _(),
    s = z(E),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { name: `automations.cloud` }), (t[0] = c))
    : (c = t[0]);
  let l = w(s && !e.viewOnly ? x : null, c),
    f = w(re, e.pageId),
    p = f?.access.can_read === !0,
    m = f?.access.can_write === !0,
    g = f?.access.can_write === !1,
    y = f == null ? e.pagePreview?.title : f.title,
    b;
  t[1] !== f || t[2] !== e.documentType || t[3] !== e.pagePreview?.documentType
    ? ((b = f == null ? (e.documentType ?? e.pagePreview?.documentType) : i(f)),
      (t[1] = f),
      (t[2] = e.documentType),
      (t[3] = e.pagePreview?.documentType),
      (t[4] = b))
    : (b = t[4]);
  let S = b,
    T = S == null || S === `page` ? Ze : W,
    D =
      f != null &&
      f.site_project_id == null &&
      (S == null || S === `page` || S === `unsupported`),
    O = e.onRetry == null && p && D && S === `page`,
    k;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { name: `chatgpt.quick-chat` }), (t[5] = k))
    : (k = t[5]);
  let { isCapable: M } = w(x, k),
    N;
  t[6] === e.onRetry
    ? (N = t[7])
    : ((N =
        e.onRetry == null
          ? null
          : (0, Q.jsx)(u, {
              color: `secondary`,
              onClick: e.onRetry,
              size: `compact`,
              children: (0, Q.jsx)(d, {
                id: `pages.document.retry`,
                defaultMessage: `Retry`,
                description: `Retry loading a document`,
              }),
            })),
      (t[6] = e.onRetry),
      (t[7] = N));
  let P = N;
  if (e.viewOnly) {
    let n;
    return (
      t[8] !== e.onRetry || t[9] !== P
        ? ((n =
            e.onRetry == null
              ? (0, Q.jsx)(H, { fillParent: !0 })
              : (0, Q.jsx)(me, {
                  layout: `page`,
                  title: (0, Q.jsx)(d, {
                    id: `codex.space.page.loadFailed`,
                    defaultMessage: `This page could not be opened`,
                    description: `Error shown when the user opens a Page in the Space and its document cannot be loaded or they do not have access`,
                  }),
                  actions: P,
                })),
          (t[8] = e.onRetry),
          (t[9] = P),
          (t[10] = n))
        : (n = t[10]),
      n
    );
  }
  if (e.loadingFallback != null && e.onRetry == null) {
    let n;
    return (
      t[11] === e.loadingFallback
        ? (n = t[12])
        : ((n = (0, Q.jsx)(Q.Fragment, { children: e.loadingFallback })),
          (t[11] = e.loadingFallback),
          (t[12] = n)),
      n
    );
  }
  let F;
  if (e.surface === `inline`) {
    let n = y ?? ``,
      r = f?.symbol,
      i = f?.document_type,
      a = e.onRetry == null ? e.pagePreview?.parent : void 0,
      o;
    t[13] !== e.explorer ||
    t[14] !== e.onOpenPage ||
    t[15] !== e.pageId ||
    t[16] !== e.space ||
    t[17] !== a ||
    t[18] !== y
      ? ((o = (0, Q.jsx)(W, {
          loadAncestry: !1,
          explorer: e.explorer,
          pageId: e.pageId,
          title: y,
          initialParent: a,
          onOpenPage: e.onOpenPage,
          space: e.space,
        })),
        (t[13] = e.explorer),
        (t[14] = e.onOpenPage),
        (t[15] = e.pageId),
        (t[16] = e.space),
        (t[17] = a),
        (t[18] = y),
        (t[19] = o))
      : (o = t[19]);
    let s;
    t[20] === e
      ? (s = t[21])
      : ((s = () => e.onOpenPage(e.pageId)), (t[20] = e), (t[21] = s));
    let c;
    (t[22] !== e.onSelectInlineTitle ||
    t[23] !== e.pageId ||
    t[24] !== P ||
    t[25] !== n ||
    t[26] !== r ||
    t[27] !== i ||
    t[28] !== o ||
    t[29] !== s
      ? ((c = (0, Q.jsx)(ze, {
          pageId: e.pageId,
          onSelect: e.onSelectInlineTitle,
          title: n,
          symbol: r,
          documentType: i,
          navigation: o,
          people: null,
          overflow: P,
          onExpand: s,
        })),
        (t[22] = e.onSelectInlineTitle),
        (t[23] = e.pageId),
        (t[24] = P),
        (t[25] = n),
        (t[26] = r),
        (t[27] = i),
        (t[28] = o),
        (t[29] = s),
        (t[30] = c))
      : (c = t[30]),
      (F = c));
  } else if (
    (e.surface === `side-panel` || !ae(`/space/:pageId`)) &&
    (S === `granola_workbook` || S === `granola_presentation`)
  ) {
    let n = S === `granola_presentation`,
      i = S === `granola_workbook`,
      a = S === `granola_workbook` ? `spreadsheet` : `presentation`,
      o;
    t[31] !== f || t[32] !== e.pageId
      ? ((o = f == null ? Ce(e.pageId) : f.access.can_write),
        (t[31] = f),
        (t[32] = e.pageId),
        (t[33] = o))
      : (o = t[33]);
    let s;
    t[34] !== p || t[35] !== g
      ? ((s = p && g ? (0, Q.jsx)(Me, {}) : null),
        (t[34] = p),
        (t[35] = g),
        (t[36] = s))
      : (s = t[36]);
    let c = e.surface !== `side-panel` || p ? e.onClose : void 0,
      l = p ? e.panelTabId : void 0,
      u = y ?? ``,
      d = e.onRetry == null ? e.pagePreview?.parent : void 0,
      m;
    t[37] !== e || t[38] !== r
      ? ((m = (t) => {
          e.surface === `side-panel` ? e.onOpenPage(t) : A(r, C(t));
        }),
        (t[37] = e),
        (t[38] = r),
        (t[39] = m))
      : (m = t[39]);
    let h = S === `granola_presentation` ? `presentation` : `spreadsheet`,
      _;
    t[40] === h
      ? (_ = t[41])
      : ((_ = {
          open: void 0,
          onOpenChange: void 0,
          onCloseAutoFocus: void 0,
          icon: (0, Q.jsx)(ne, { fileType: h }),
          actions: null,
        }),
        (t[40] = h),
        (t[41] = _));
    let v;
    t[42] !== S ||
    t[43] !== e.explorer ||
    t[44] !== e.pageId ||
    t[45] !== e.space ||
    t[46] !== d ||
    t[47] !== m ||
    t[48] !== _ ||
    t[49] !== y
      ? ((v = (0, Q.jsx)(W, {
          loadAncestry: !1,
          explorer: e.explorer,
          documentType: S,
          pageId: e.pageId,
          title: y,
          initialParent: d,
          onOpenPage: m,
          space: e.space,
          menu: _,
        })),
        (t[42] = S),
        (t[43] = e.explorer),
        (t[44] = e.pageId),
        (t[45] = e.space),
        (t[46] = d),
        (t[47] = m),
        (t[48] = _),
        (t[49] = y),
        (t[50] = v))
      : (v = t[50]);
    let b;
    t[51] === P
      ? (b = t[52])
      : ((b = {
          editingControls: null,
          annotationControl: null,
          commentsControl: null,
          zoomControl: null,
          navigationControl: null,
          supplementalActions: P,
        }),
        (t[51] = P),
        (t[52] = b));
    let x;
    t[53] !== p || t[54] !== e.onRetry
      ? ((x =
          e.onRetry == null && p ? (0, Q.jsx)(tt, { disabled: !0 }) : void 0),
        (t[53] = p),
        (t[54] = e.onRetry),
        (t[55] = x))
      : (x = t[55]);
    let w;
    t[56] !== l ||
    t[57] !== u ||
    t[58] !== v ||
    t[59] !== b ||
    t[60] !== x ||
    t[61] !== i ||
    t[62] !== a ||
    t[63] !== o ||
    t[64] !== s ||
    t[65] !== c
      ? ((w = (0, Q.jsx)(et, {
          contentFade: i,
          kind: a,
          canWrite: o,
          primaryAction: s,
          onClose: c,
          tabId: l,
          title: u,
          actions: v,
          controls: b,
          shareControl: x,
        })),
        (t[56] = l),
        (t[57] = u),
        (t[58] = v),
        (t[59] = b),
        (t[60] = x),
        (t[61] = i),
        (t[62] = a),
        (t[63] = o),
        (t[64] = s),
        (t[65] = c),
        (t[66] = w))
      : (w = t[66]);
    let T;
    (t[67] !== e.surface || t[68] !== w || t[69] !== n
      ? ((T = (0, Q.jsx)(Re, {
          surface: e.surface,
          overlay: n,
          separator: !1,
          children: w,
        })),
        (t[67] = e.surface),
        (t[68] = w),
        (t[69] = n),
        (t[70] = T))
      : (T = t[70]),
      (F = T));
  } else {
    let n = e.surface,
      o = e.panelTabId,
      s = e.onClose,
      c = O && g,
      u;
    t[71] === f
      ? (u = t[72])
      : ((u = f != null && i(f) !== `page`), (t[71] = f), (t[72] = u));
    let d = e.explorer,
      _;
    t[73] === f ? (_ = t[74]) : ((_ = v(f)), (t[73] = f), (t[74] = _));
    let b;
    t[75] !== e || t[76] !== r
      ? ((b = (t) => {
          e.surface === `side-panel` ? e.onOpenPage(t) : A(r, C(t));
        }),
        (t[75] = e),
        (t[76] = r),
        (t[77] = b))
      : (b = t[77]);
    let x = e.onRetry == null ? e.pagePreview?.parent : void 0,
      w;
    t[78] !== T ||
    t[79] !== S ||
    t[80] !== e.explorer ||
    t[81] !== e.pageId ||
    t[82] !== e.space ||
    t[83] !== _ ||
    t[84] !== b ||
    t[85] !== x ||
    t[86] !== y
      ? ((w = (0, Q.jsx)(T, {
          loadAncestry: !1,
          explorer: d,
          isLeaf: _,
          documentType: S,
          onOpenPage: b,
          initialParent: x,
          pageId: e.pageId,
          space: e.space,
          title: y,
        })),
        (t[78] = T),
        (t[79] = S),
        (t[80] = e.explorer),
        (t[81] = e.pageId),
        (t[82] = e.space),
        (t[83] = _),
        (t[84] = b),
        (t[85] = x),
        (t[86] = y),
        (t[87] = w))
      : (w = t[87]);
    let E;
    t[88] !== m || t[89] !== O
      ? ((E =
          O && m
            ? (0, Q.jsxs)(Q.Fragment, {
                children: [
                  (0, Q.jsx)(`span`, {
                    className: `inline-flex items-center gap-1`,
                    "data-viewer-header-collapsible": !0,
                    "aria-busy": `true`,
                    children: [`generate`, `image`, `visualize`].map(pt),
                  }),
                  (0, Q.jsx)(G, { action: `insert`, disabled: !0 }),
                ],
              })
            : null),
        (t[88] = m),
        (t[89] = O),
        (t[90] = E))
      : (E = t[90]);
    let k;
    t[91] !== m || t[92] !== l?.isCapable || t[93] !== O
      ? ((k =
          O && m && l?.isCapable
            ? (0, Q.jsx)(We, { disabled: !0, "aria-busy": !0 })
            : null),
        (t[91] = m),
        (t[92] = l?.isCapable),
        (t[93] = O),
        (t[94] = k))
      : (k = t[94]);
    let j;
    t[95] === O
      ? (j = t[96])
      : ((j = O
          ? (0, Q.jsx)(ee, {
              disabled: !0,
              uniform: !0,
              "aria-hidden": !0,
              children: (0, Q.jsx)(te, { icon: { 16: h, 20: a } }),
            })
          : null),
        (t[95] = O),
        (t[96] = j));
    let M;
    t[97] !== p || t[98] !== e.onRetry
      ? ((M = e.onRetry == null && p && (0, Q.jsx)(ke, { disabled: !0 })),
        (t[97] = p),
        (t[98] = e.onRetry),
        (t[99] = M))
      : (M = t[99]);
    let N;
    (t[100] !== D ||
    t[101] !== e.onClose ||
    t[102] !== e.panelTabId ||
    t[103] !== e.surface ||
    t[104] !== P ||
    t[105] !== w ||
    t[106] !== E ||
    t[107] !== k ||
    t[108] !== j ||
    t[109] !== M ||
    t[110] !== c ||
    t[111] !== u
      ? ((N = (0, Q.jsx)(Ie, {
          contentFade: D,
          surface: n,
          tabId: o,
          onClose: s,
          readOnly: c,
          separator: u,
          navigation: w,
          actions: E,
          automations: k,
          comments: j,
          supplementalActions: P,
          sharing: M,
        })),
        (t[100] = D),
        (t[101] = e.onClose),
        (t[102] = e.panelTabId),
        (t[103] = e.surface),
        (t[104] = P),
        (t[105] = w),
        (t[106] = E),
        (t[107] = k),
        (t[108] = j),
        (t[109] = M),
        (t[110] = c),
        (t[111] = u),
        (t[112] = N))
      : (N = t[112]),
      (F = N));
  }
  let I;
  t[113] !== S ||
  t[114] !== D ||
  t[115] !== o ||
  t[116] !== e.onRetry ||
  t[117] !== e.surface
    ? ((I =
        e.onRetry == null &&
        !D &&
        (0, Q.jsx)(`div`, {
          className: `relative min-h-0 flex-1`,
          role: `status`,
          "aria-label": o.formatMessage({
            id: `codex.space.page.surfaceLoading`,
            defaultMessage: `Loading page`,
            description: `Accessible status while the selected Page type or its content is loading`,
          }),
          children: (0, Q.jsx)(`div`, {
            className:
              e.surface === `side-panel` && S === `granola_presentation`
                ? `absolute inset-x-0 top-[var(--viewer-header-height)] bottom-0`
                : `absolute inset-0`,
            children: (0, Q.jsx)(H, { fillParent: !0 }),
          }),
        })),
      (t[113] = S),
      (t[114] = D),
      (t[115] = o),
      (t[116] = e.onRetry),
      (t[117] = e.surface),
      (t[118] = I))
    : (I = t[118]);
  let L;
  t[119] !== p ||
  t[120] !== D ||
  t[121] !== e.onRetry ||
  t[122] !== e.pageId ||
  t[123] !== e.space?.id ||
  t[124] !== e.surface ||
  t[125] !== M ||
  t[126] !== y
    ? ((L =
        e.onRetry == null &&
        D &&
        (0, Q.jsx)(lt, {
          headerOverlay: e.surface !== `inline`,
          pageId: e.pageId,
          title: y,
          spaceId: e.space?.id,
          showComposer: p && (e.surface == null || e.surface === `route`) && M,
        })),
      (t[119] = p),
      (t[120] = D),
      (t[121] = e.onRetry),
      (t[122] = e.pageId),
      (t[123] = e.space?.id),
      (t[124] = e.surface),
      (t[125] = M),
      (t[126] = y),
      (t[127] = L))
    : (L = t[127]);
  let R;
  t[128] === e.onRetry
    ? (R = t[129])
    : ((R =
        e.onRetry != null &&
        (0, Q.jsx)(`div`, {
          className: `flex h-full items-center justify-center text-secondary`,
          role: `alert`,
          children: (0, Q.jsx)(d, {
            id: `codex.space.page.loadFailed`,
            defaultMessage: `This page could not be opened`,
            description: `Error shown when the user opens a Page in the Space and its document cannot be loaded or they do not have access`,
          }),
        })),
      (t[128] = e.onRetry),
      (t[129] = R));
  let B;
  t[130] !== e.explorer || t[131] !== I || t[132] !== L || t[133] !== R
    ? ((B = (0, Q.jsxs)(Fe, { explorer: e.explorer, children: [I, L, R] })),
      (t[130] = e.explorer),
      (t[131] = I),
      (t[132] = L),
      (t[133] = R),
      (t[134] = B))
    : (B = t[134]);
  let V;
  return (
    t[135] !== F || t[136] !== B
      ? ((V = (0, Q.jsxs)(`section`, {
          className: `relative flex h-full min-h-0 flex-col overflow-hidden`,
          children: [F, B],
        })),
        (t[135] = F),
        (t[136] = B),
        (t[137] = V))
      : (V = t[137]),
    V
  );
}
function pt(e) {
  return (0, Q.jsx)(G, { action: e, disabled: !0 }, e);
}
var mt, Q;
function $() {
  return ($ = e(() => {
    ((mt = F()),
      k(),
      S(),
      f(),
      o(),
      N(),
      m(),
      I(),
      se(),
      T(),
      V(),
      Ue(),
      ue(),
      Ne(),
      P(),
      ce(),
      ie(),
      p(),
      r(),
      Ae(),
      Be(),
      Qe(),
      $e(),
      R(),
      Z(),
      Le(),
      je(),
      Pe(),
      Ge(),
      Je(),
      (Q = O()));
  }))();
}
export { Z as a, ut as i, $ as n, lt as r, ft as t };
//# sourceMappingURL=pending-c156b39cd1d3.js.map
