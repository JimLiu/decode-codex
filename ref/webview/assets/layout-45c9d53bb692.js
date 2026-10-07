import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  Ev as n,
  GJt as r,
  KJt as i,
  Nin as a,
  Oin as o,
  P$ as s,
  Rin as c,
  Rv as l,
  Tz as u,
  UPt as d,
  XZ as f,
  Y5t as p,
  YPt as m,
  YZ as h,
  _7t as g,
  cfn as _,
  eln as v,
  f7t as y,
  iFt as b,
  lkt as x,
  m7t as S,
  mkt as C,
  n7t as w,
  pz as T,
  q7 as E,
  rFt as D,
  rz as O,
  sfn as k,
  vtt as A,
  wz as j,
  y7t as M,
  zv as N,
} from "./app-shared-122c56612a72.js";
import {
  $H as P,
  D5t as F,
  DH as I,
  Ftt as ee,
  GH as L,
  Gin as R,
  Jen as z,
  KAn as B,
  KH as V,
  KQ as H,
  Mk as U,
  NV as te,
  Nk as ne,
  OH as re,
  PV as ie,
  Pk as ae,
  Ptt as oe,
  R5t as se,
  Ren as ce,
  WH as le,
  Win as W,
  YQ as ue,
  ZH as de,
  _H as fe,
  _k as pe,
  a5 as me,
  bH as he,
  bHt as ge,
  bk as _e,
  gH as ve,
  hH as ye,
  i5 as be,
  jZ as xe,
  kH as Se,
  kZ as Ce,
  mH as we,
  pH as Te,
  qAn as Ee,
  qQ as De,
  vH as Oe,
  vk as ke,
  xH as Ae,
  xHt as je,
  yH as Me,
  zen as G,
} from "./app-initial-69cd8dbddec5.js";
import { _ as Ne, g as Pe } from "./filename-menu-actions-cec29b35dcb4.js";
function Fe(e) {
  let t = (0, K.c)(21),
    {
      pageId: n,
      knownRootPageId: i,
      onOpenPage: a,
      onCreatePage: o,
      onNavigate: s,
      navigationSession: l,
      focusActivePage: u,
    } = e,
    d = S(r),
    f = c(),
    p = M(z),
    m = g(L, n),
    h = m.status === `ready` ? m.page.page_id : void 0;
  m.status === `loading` && (h = i);
  let _ = { kind: `root`, pageId: h ?? n },
    v = g(V, _),
    y = (e, t, n) => {
      (a == null ? b(d, `/space/${e}`) : a(e, t, n, h), s?.());
    },
    x = {
      focusedPageId: m.status === `ready` ? n : h,
      selectedPageId: n,
      includeArtifacts: !1,
      expandOnOpen: !0,
      expansionContext: {
        accountId: p,
        tree: `page-root:${h}`,
        kind: `page`,
        navigationSession: l ?? `page-navigator`,
      },
      indentLevel: 0,
      onOpenPage: y,
      onNavigate: s,
      renderRow: (e, t, n) =>
        (0, q.jsx)(Le, { ...t, expand: n, onOpenPage: y, onCreatePage: o }),
    },
    C;
  t[0] === f
    ? (C = t[1])
    : ((C = f.formatMessage({
        id: `codex.pageExplorer.pagesNavigation`,
        defaultMessage: `Pages`,
        description: `Navigation landmark for the current page's tree`,
      })),
      (t[0] = f),
      (t[1] = C));
  let w = te,
    T = h,
    E =
      v != null &&
      h != null &&
      (0, q.jsxs)(he, {
        children: [
          (0, q.jsx)(we, {
            ...x,
            pageIds: [h],
            source: _,
            tree: v,
            expandable: !1,
          }),
          (0, q.jsx)(Te, {
            ...x,
            pageId: h,
            indentLevel: 1,
            loadChildren: v.nodesById.get(h)?.hasChildren !== !1 && !G(h),
          }),
        ],
      }),
    D = m.status === `error`,
    O = m.status === `loading` && h == null,
    k;
  t[2] !== m.pageId || t[3] !== m.status || t[4] !== d
    ? ((k = () => {
        m.status !== `ready` && d.query.fetch(se, m.pageId).catch(Ie);
      }),
      (t[2] = m.pageId),
      (t[3] = m.status),
      (t[4] = d),
      (t[5] = k))
    : (k = t[5]);
  let A;
  t[6] !== D || t[7] !== O || t[8] !== k
    ? ((A = (0, q.jsx)(ve, {
        indentLevel: 0,
        isError: D,
        isLoading: O,
        onRetry: k,
      })),
      (t[6] = D),
      (t[7] = O),
      (t[8] = k),
      (t[9] = A))
    : (A = t[9]);
  let j;
  t[10] !== w ||
  t[11] !== u ||
  t[12] !== l ||
  t[13] !== n ||
  t[14] !== T ||
  t[15] !== E ||
  t[16] !== A
    ? ((j = (0, q.jsxs)(w, {
        focusActivePage: u,
        pageId: n,
        rootPageId: T,
        navigationSession: l,
        children: [E, A],
      })),
      (t[10] = w),
      (t[11] = u),
      (t[12] = l),
      (t[13] = n),
      (t[14] = T),
      (t[15] = E),
      (t[16] = A),
      (t[17] = j))
    : (j = t[17]);
  let N;
  return (
    t[18] !== C || t[19] !== j
      ? ((N = (0, q.jsx)(`nav`, {
          className: `flex min-h-0 flex-1 flex-col sidebar-navigation select-none`,
          "aria-label": C,
          children: j,
        })),
        (t[18] = C),
        (t[19] = j),
        (t[20] = N))
      : (N = t[20]),
    N
  );
}
function Ie() {}
function Le(e) {
  let t = (0, K.c)(25),
    n,
    i,
    a,
    o;
  t[0] === e
    ? ((n = t[1]), (i = t[2]), (a = t[3]), (o = t[4]))
    : (({ expand: n, onOpenPage: a, onCreatePage: i, ...o } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o));
  let s = S(r),
    l = c(),
    { page: d, pageId: f } = o,
    p = g(P, d ?? f),
    h = g(ue, f),
    _;
  t[5] !== h || t[6] !== p || t[7] !== d || t[8] !== f
    ? ((_ =
        h == null &&
        d?.access.can_write === !0 &&
        !G(f) &&
        !u(d) &&
        p !== `request_changes`),
      (t[5] = h),
      (t[6] = p),
      (t[7] = d),
      (t[8] = f),
      (t[9] = _))
    : (_ = t[9]);
  let v = _,
    y;
  t[10] === l
    ? (y = t[11])
    : ((y = l.formatMessage({
        id: `codex.pageExplorer.addSubpage`,
        defaultMessage: `Add subpage`,
        description: `Action on a page tree row that creates a child beneath that page`,
      })),
      (t[10] = l),
      (t[11] = y));
  let b = y,
    x;
  t[12] !== v ||
  t[13] !== n ||
  t[14] !== l ||
  t[15] !== b ||
  t[16] !== i ||
  t[17] !== a ||
  t[18] !== d ||
  t[19] !== f ||
  t[20] !== s
    ? ((x = v
        ? (0, q.jsx)(I, {
            isMenuOpen: !1,
            actionTooltipContent: b,
            action: (0, q.jsx)(re, {
              ariaLabel: b,
              onClick: () => {
                if (!H(s, f)) return;
                if ((n(), i != null && d != null)) {
                  i(d);
                  return;
                }
                let e = s.get(z),
                  t = xe(s, { parentPageId: f });
                (a(t.pageId),
                  t.completion.catch(() => {
                    s.get(z) === e &&
                      s.get(m).danger(
                        l.formatMessage({
                          id: `codex.space.page.createError`,
                          defaultMessage: `Could not create page`,
                          description: `Toast displayed when creating a shared Page fails`,
                        }),
                        {
                          errorAnalytics: {
                            toastId: `codex.space.page.createError`,
                          },
                        },
                      );
                  }));
              },
              children: (0, q.jsx)(E, {}),
            }),
          })
        : void 0),
      (t[12] = v),
      (t[13] = n),
      (t[14] = l),
      (t[15] = b),
      (t[16] = i),
      (t[17] = a),
      (t[18] = d),
      (t[19] = f),
      (t[20] = s),
      (t[21] = x))
    : (x = t[21]);
  let C;
  return (
    t[22] !== o || t[23] !== x
      ? ((C = (0, q.jsx)(Oe, { ...o, actions: x })),
        (t[22] = o),
        (t[23] = x),
        (t[24] = C))
      : (C = t[24]),
    C
  );
}
var K, q;
function J() {
  return (J = e(() => {
    ((K = k()),
      y(),
      o(),
      D(),
      A(),
      d(),
      Ce(),
      De(),
      ce(),
      j(),
      de(),
      Ae(),
      Me(),
      le(),
      ye(),
      fe(),
      F(),
      i(),
      Se(),
      ie(),
      (q = v()));
  }))();
}
function Re(e) {
  let t = (0, Y.c)(18),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ onClose: n, open: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let o = c(),
    s;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, X.jsx)(a, {
        id: `codex.pageExplorer.heading`,
        defaultMessage: `Pages`,
        description: `Heading of the page hierarchy navigation panel`,
      })),
      (t[4] = s))
    : (s = t[4]);
  let u;
  t[5] === o
    ? (u = t[6])
    : ((u = o.formatMessage({
        id: `codex.pageExplorer.close`,
        defaultMessage: `Close pages`,
        description: `Close the page hierarchy and return focus to the filename menu`,
      })),
      (t[5] = o),
      (t[6] = u));
  let d;
  t[7] !== n || t[8] !== u
    ? ((d = (0, X.jsx)(N, { title: s, closeLabel: u, onClose: n })),
      (t[7] = n),
      (t[8] = u),
      (t[9] = d))
    : (d = t[9]);
  let f;
  t[10] === i
    ? (f = t[11])
    : ((f = (0, X.jsx)(Fe, { ...i, focusActivePage: !0 })),
      (t[10] = i),
      (t[11] = f));
  let p;
  t[12] !== d || t[13] !== f
    ? ((p = (0, X.jsxs)(`div`, {
        className: `pointer-events-auto flex min-h-0 flex-1 flex-col`,
        "data-page-explorer-panel": !0,
        children: [d, f],
      })),
      (t[12] = d),
      (t[13] = f),
      (t[14] = p))
    : (p = t[14]);
  let m;
  return (
    t[15] !== r || t[16] !== p
      ? ((m = (0, X.jsx)(`div`, {
          className: `${Ne.width} absolute inset-y-0 start-0 z-10`,
          children: (0, X.jsx)(l, {
            open: r,
            size: `compact`,
            side: `start`,
            children: p,
          }),
        })),
        (t[15] = r),
        (t[16] = p),
        (t[17] = m))
      : (m = t[17]),
    m
  );
}
var Y, X;
function ze() {
  return (ze = e(() => {
    ((Y = k()), o(), n(), J(), Pe(), (X = v()));
  }))();
}
function Be(e) {
  let n = (0, He.c)(44),
    { children: r, pageId: i, tabId: a } = e,
    o = S(t),
    s = w(),
    c = (0, Z.useRef)(null),
    l = M(T),
    u = M(me),
    d = M(z),
    f = M(x),
    [p, m] = (0, Z.useState)(null),
    _ =
      p?.accountId === d && p?.userId === f && p?.pageId === i
        ? p.rootPageId
        : void 0,
    v = M(ae),
    y = a ?? `route`,
    C;
  n[0] !== d || n[1] !== y
    ? ((C = { accountId: d, tabId: y }), (n[0] = d), (n[1] = y), (n[2] = C))
    : (C = n[2]);
  let E = C,
    D = g(ne, E),
    O;
  n[3] !== l || n[4] !== a || n[5] !== u
    ? ((O = l && (a != null || !u) && !ee(`/space/:pageId`)),
      (n[3] = l),
      (n[4] = a),
      (n[5] = u),
      (n[6] = O))
    : (O = n[6]);
  let k = O,
    A = k && (a == null ? v?.accountId === d : D),
    j;
  n[7] !== d || n[8] !== E || n[9] !== A || n[10] !== o || n[11] !== a
    ? ((j = () => {
        (A && c.current?.focus({ preventScroll: !0 }),
          a == null
            ? o.set(ae, (e) => (e?.accountId === d ? null : { accountId: d }))
            : o.set(ne, E, Ve));
      }),
      (n[7] = d),
      (n[8] = E),
      (n[9] = A),
      (n[10] = o),
      (n[11] = a),
      (n[12] = j))
    : (j = n[12]);
  let N = j,
    P;
  n[13] === a
    ? (P = n[14])
    : ((P = (e) => {
        let t = c.current;
        if (e?.originBrowserTab != null || t == null || !t.checkVisibility())
          return !1;
        if (e?.originPanel != null)
          return (
            t
              .closest(`[data-app-shell-tab-panel-controller]`)
              ?.getAttribute(`data-app-shell-tab-panel-controller`) ===
            e.originPanel
          );
        let n = t.ownerDocument.activeElement,
          r = t.closest(`[role="tabpanel"]`);
        return (
          n?.closest(`[role="tabpanel"]`) === r ||
          (a != null &&
            n
              ?.closest(`[role="tab"][aria-selected="true"]`)
              ?.closest(`[data-tab-id]`)
              ?.getAttribute(`data-tab-id`) === a)
        );
      }),
      (n[13] = a),
      (n[14] = P));
  let F;
  (n[15] !== k || n[16] !== P
    ? ((F = { enabled: k, isActive: P }), (n[15] = k), (n[16] = P), (n[17] = F))
    : (F = n[17]),
    Ee(`toggleFileTreePanel`, N, F));
  let I, L;
  if (n[18] !== r || n[19] !== k || n[20] !== N || n[21] !== A) {
    let e = k ? { open: A, onToggle: N, triggerRef: c } : null;
    ((I = `@container/page-explorer relative flex h-full min-h-0 min-w-0 flex-1 flex-col`),
      (L = r(e)),
      (n[18] = r),
      (n[19] = k),
      (n[20] = N),
      (n[21] = A),
      (n[22] = I),
      (n[23] = L));
  } else ((I = n[22]), (L = n[23]));
  let R;
  n[24] !== d ||
  n[25] !== k ||
  n[26] !== _ ||
  n[27] !== s ||
  n[28] !== N ||
  n[29] !== A ||
  n[30] !== i ||
  n[31] !== o ||
  n[32] !== a ||
  n[33] !== f
    ? ((R =
        k &&
        (0, Q.jsx)(Re, {
          onClose: N,
          open: A,
          pageId: i,
          knownRootPageId: _,
          navigationSession:
            a == null ? `route` : JSON.stringify([o.value.clientThreadId, a]),
          onCreatePage:
            a == null
              ? void 0
              : (e) => {
                  let t = W(o, a);
                  t != null &&
                    pe(o, { parentPageId: e.page_id, tabId: a, target: t });
                },
          onOpenPage: (e, t, n, r) => {
            m({ accountId: d, userId: f, pageId: e, rootPageId: r });
            let c = {
              accountId: d,
              userId: f,
              pageId: e,
              title: n?.title ?? void 0,
              documentType: t,
            };
            if (a == null)
              b(o, h(e), {
                state: { ...s.state, pagePreview: c, scrollPageToTop: e === i },
              });
            else {
              let t = W(o, a);
              t != null &&
                _e(o, e, {
                  tabId: a,
                  target: t,
                  pagePreview: c,
                  blockId: e === i ? null : void 0,
                });
            }
          },
        })),
      (n[24] = d),
      (n[25] = k),
      (n[26] = _),
      (n[27] = s),
      (n[28] = N),
      (n[29] = A),
      (n[30] = i),
      (n[31] = o),
      (n[32] = a),
      (n[33] = f),
      (n[34] = R))
    : (R = n[34]);
  let B;
  n[35] === R
    ? (B = n[36])
    : ((B = (0, Q.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 top-[var(--viewer-header-height)] bottom-0`,
        children: R,
      })),
      (n[35] = R),
      (n[36] = B));
  let V;
  n[37] !== B || n[38] !== I || n[39] !== L
    ? ((V = (0, Q.jsxs)(`div`, { className: I, children: [L, B] })),
      (n[37] = B),
      (n[38] = I),
      (n[39] = L),
      (n[40] = V))
    : (V = n[40]);
  let H = V,
    U;
  return (
    n[41] !== H || n[42] !== a
      ? ((U = a == null ? (0, Q.jsx)(ge.ContentSurface, { children: H }) : H),
        (n[41] = H),
        (n[42] = a),
        (n[43] = U))
      : (U = n[43]),
    U
  );
}
function Ve(e) {
  return !e;
}
var He, Z, Q;
function $() {
  return ($ = e(() => {
    ((He = k()),
      y(),
      f(),
      (Z = _()),
      p(),
      D(),
      je(),
      C(),
      B(),
      O(),
      oe(),
      ke(),
      F(),
      be(),
      s(),
      R(),
      ze(),
      U(),
      (Q = v()));
  }))();
}
export { $ as n, Be as t };
//# sourceMappingURL=layout-45c9d53bb692.js.map
