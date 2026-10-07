import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ejt as t,
  GJt as n,
  HE as r,
  Hcn as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  P8t as l,
  PE as u,
  QJt as d,
  Rin as f,
  Tdt as p,
  Ucn as m,
  VE as h,
  XZ as g,
  Y5t as _,
  YZ as ee,
  ZJt as v,
  _7t as te,
  ajt as ne,
  cfn as y,
  cjt as b,
  dYt as re,
  eln as x,
  f7t as S,
  iFt as ie,
  ikt as ae,
  kjt as oe,
  m7t as se,
  mkt as C,
  ndn as w,
  rFt as T,
  rz as E,
  sfn as D,
  t7t as ce,
  tdn as O,
  uYt as k,
  vYt as A,
  wdt as j,
  y7t as M,
  yz as N,
} from "./app-shared-122c56612a72.js";
import {
  $H as le,
  $qt as P,
  A5t as ue,
  D5t as F,
  Dk as I,
  G5t as de,
  GPn as L,
  HPn as R,
  Mqt as z,
  Yen as fe,
  ZH as B,
  _Ut as V,
  gUt as H,
  iFn as U,
  jqt as pe,
  kk as me,
} from "./app-initial-69cd8dbddec5.js";
import { n as he, t as ge } from "./page-surface-510d0db4f9fa.js";
import { n as W } from "./page-ancestry-completion-8fbe8ecd11f1.js";
import {
  d as G,
  l as K,
  o as _e,
  u as ve,
  v as ye,
  y as q,
} from "./filename-menu-actions-cec29b35dcb4.js";
import { n as J, t as be } from "./pending-c156b39cd1d3.js";
import { n as xe, r as Y } from "./sharing-1fa7ab97aba6.js";
function Se(e) {
  let t = (0, Z.c)(13),
    { accountId: n, pageId: r, projectId: i, url: a, hostKind: o } = e,
    s = M(L),
    c = M(R),
    l = !0;
  o === `right-panel` ? (l = s) : o === `bottom-panel` && (l = c);
  let u = `site-page:${n}:${r}`,
    [d] = (0, Q.useState)(X),
    f = (0, Q.useRef)(!1),
    p,
    m;
  (t[0] !== n || t[1] !== d || t[2] !== u || t[3] !== r || t[4] !== i
    ? ((p = () => (
        (f.current = !0),
        H.setSourcePage(
          u,
          d,
          n == null ? null : { accountId: n, pageId: r, projectId: i },
        ),
        () => {
          ((f.current = !1),
            queueMicrotask(() => {
              f.current ||
                (w.dispatchMessage(`browser-sidebar-command`, {
                  conversationId: u,
                  browserTabId: d,
                  command: { type: `close-tab` },
                }),
                H.pages.disposeHost(u, d, `closed`),
                H.removeTab(u, d));
            }));
        }
      )),
      (m = [n, r, i, u, d]),
      (t[0] = n),
      (t[1] = d),
      (t[2] = u),
      (t[3] = r),
      (t[4] = i),
      (t[5] = p),
      (t[6] = m))
    : ((p = t[5]), (m = t[6])),
    (0, Q.useLayoutEffect)(p, m));
  let h;
  return (
    t[7] !== d || t[8] !== u || t[9] !== o || t[10] !== l || t[11] !== a
      ? ((h = (0, Ce.jsx)(ge, {
          conversationId: u,
          browserTabId: d,
          initialUrl: a,
          hostKind: o,
          isVisible: l,
        })),
        (t[7] = d),
        (t[8] = u),
        (t[9] = o),
        (t[10] = l),
        (t[11] = a),
        (t[12] = h))
      : (h = t[12]),
    h
  );
}
function X() {
  return l(`site-page:${crypto.randomUUID()}`);
}
var Z, Q, Ce;
function we() {
  return (we = e(() => {
    ((Z = D()), S(), A(), (Q = y()), U(), V(), he(), O(), (Ce = x()));
  }))();
}
function Te(e) {
  let t = (0, Ee.c)(92),
    r = se(n),
    a = f(),
    {
      pageId: c,
      title: l,
      isActive: u,
      surface: m,
      canWritePage: g,
      projectId: _,
    } = e,
    v = u === void 0 || u,
    y = M(ae),
    b = M(N),
    x = te(le, c),
    S = te(ue, c),
    C;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = { name: `browser.in-app` }), (t[0] = C))
    : (C = t[0]);
  let w = te(h, C),
    T = !w.isLoading && !w.isCapable,
    E = `page`;
  m === `side-panel` &&
    e.panelTarget != null &&
    (E = e.panelTarget === `right` ? `right-panel` : `bottom-panel`);
  let D;
  t[1] !== y || t[2] !== c
    ? ((D = [`space`, `site-page`, y, c]), (t[1] = y), (t[2] = c), (t[3] = D))
    : (D = t[3]);
  let O;
  t[4] === c
    ? (O = t[5])
    : ((O = (e) => {
        let { signal: t } = e;
        return ne.safeGet(`/wham/sites/space/{page_id}`, {
          parameters: { path: { page_id: c } },
          expectedErrorStatuses: [404],
          signal: t,
        });
      }),
      (t[4] = c),
      (t[5] = O));
  let k = v && b,
    A;
  t[6] !== D || t[7] !== O || t[8] !== k
    ? ((A = {
        queryKey: D,
        queryFn: O,
        enabled: k,
        refetchOnMount: `always`,
        refetchOnReconnect: !1,
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 0,
      }),
      (t[6] = D),
      (t[7] = O),
      (t[8] = k),
      (t[9] = A))
    : (A = t[9]);
  let { data: j, error: P, isFetching: F, refetch: I } = re(A),
    L = b && P == null && !F && j?.page_id === c,
    R = L ? j.live_url : null,
    z;
  t[10] !== y || t[11] !== c || t[12] !== _ || t[13] !== I || t[14] !== r
    ? ((z = {
        mutationFn: async () => {
          if (y == null || !r.get(N) || r.get(le, c) === `request_changes`)
            return;
          let e = fe(r, y),
            t = new AbortController(),
            n = r.watch((e) => {
              let { get: n } = e;
              (!n(N) || n(le, c) === `request_changes`) && t.abort();
            }),
            i = AbortSignal.any([e.signal, t.signal]);
          (await ne
            .safePut(`/wham/sites/space/{page_id}`, {
              parameters: { path: { page_id: c } },
              requestBody: { project_id: _ },
              expectedErrorStatuses: [403, 404, 409, 503],
              signal: i,
            })
            .finally(() => {
              (i.aborted || (r.query.invalidate(de, c), p(r.queryClient, [_])),
                n(),
                e.stop());
            }),
            i.throwIfAborted(),
            await I());
        },
        retry: !1,
      }),
      (t[10] = y),
      (t[11] = c),
      (t[12] = _),
      (t[13] = I),
      (t[14] = r),
      (t[15] = z))
    : (z = t[15]);
  let { mutate: B, isPending: V, error: H } = d(z),
    U = ce(
      `/sites/${encodeURIComponent(j?.project_id ?? ``)}/preview?page_id=${encodeURIComponent(c)}`,
    ),
    [he, ge] = (0, De.useState)(null),
    W = `${y}:${c}:${R}`,
    G,
    K;
  (t[16] !== y ||
  t[17] !== L ||
  t[18] !== v ||
  t[19] !== c ||
  t[20] !== r ||
  t[21] !== l
    ? ((G = () => {
        v && L && r.get(ae) === y && me(r, c, l?.trim() || c);
      }),
      (K = [y, L, v, c, r, l]),
      (t[16] = y),
      (t[17] = L),
      (t[18] = v),
      (t[19] = c),
      (t[20] = r),
      (t[21] = l),
      (t[22] = G),
      (t[23] = K))
    : ((G = t[22]), (K = t[23])),
    (0, De.useEffect)(G, K));
  let q;
  t[24] !== e.onClose || t[25] !== e.panelTabId || t[26] !== m
    ? ((q =
        e.onClose != null && m !== `inline`
          ? (0, $.jsx)(_e, {
              surface: m,
              tabId: e.panelTabId,
              separator: !1,
              navigation: null,
              actions: null,
              sharing: null,
              onClose: e.onClose,
            })
          : null),
      (t[24] = e.onClose),
      (t[25] = e.panelTabId),
      (t[26] = m),
      (t[27] = q))
    : (q = t[27]);
  let J = q;
  if (!b || T || P != null || he === W || (j != null && j.page_id !== c)) {
    let e;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(s, {
          id: `codex.space.sitePage.unavailable`,
          defaultMessage: `This Site could not be opened`,
          description: `Shown when the attached Site or its Page access is unavailable`,
        })),
        (t[28] = e))
      : (e = t[28]);
    let n;
    t[29] === H
      ? (n = t[30])
      : ((n =
          H == null
            ? void 0
            : (0, $.jsx)(`p`, {
                className: `select-none`,
                role: `alert`,
                children: (0, $.jsx)(s, {
                  id: `codex.space.sitePage.attach.resumeFailed`,
                  defaultMessage: `Couldn’t finish adding Site. Check that you own the Site and can edit this Page, then try again.`,
                  description: `Shown after the same Site and Page attachment could not be completed; ownership and Page editing permission are required`,
                }),
              })),
        (t[29] = H),
        (t[30] = n));
    let r;
    t[31] !== V ||
    t[32] !== T ||
    t[33] !== g ||
    t[34] !== P ||
    t[35] !== x ||
    t[36] !== I ||
    t[37] !== B ||
    t[38] !== b
      ? ((r = b
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(o, {
                  color: `secondary`,
                  onClick: () => {
                    (ge(null), I());
                  },
                  children: (0, $.jsx)(s, {
                    id: `codex.space.page.retry`,
                    defaultMessage: `Try again`,
                    description: `Button that retries loading shared Pages after a failure`,
                  }),
                }),
                P instanceof oe &&
                P.status === 404 &&
                g &&
                x !== `request_changes` &&
                !T
                  ? (0, $.jsx)(o, {
                      disabled: V,
                      onClick: () => B(),
                      children: (0, $.jsx)(s, {
                        id: `codex.space.sitePage.attach.resume`,
                        defaultMessage: `Finish adding Site`,
                        description: `Retries the same Site and Page attachment after an interrupted addition; the server requires the Site owner`,
                      }),
                    })
                  : null,
              ],
            })
          : void 0),
        (t[31] = V),
        (t[32] = T),
        (t[33] = g),
        (t[34] = P),
        (t[35] = x),
        (t[36] = I),
        (t[37] = B),
        (t[38] = b),
        (t[39] = r))
      : (r = t[39]);
    let i;
    t[40] !== n || t[41] !== r
      ? ((i = (0, $.jsx)(pe, { title: e, description: n, actions: r })),
        (t[40] = n),
        (t[41] = r),
        (t[42] = i))
      : (i = t[42]);
    let a;
    return (
      t[43] !== J || t[44] !== i
        ? ((a = (0, $.jsxs)($.Fragment, { children: [J, i] })),
          (t[43] = J),
          (t[44] = i),
          (t[45] = a))
        : (a = t[45]),
      a
    );
  }
  if (j != null && R != null && w.isCapable && v) {
    if (m === `inline`) {
      let n = l ?? ``,
        r = S?.symbol,
        i = S?.document_type,
        a;
      t[46] !== c || t[47] !== e
        ? ((a = () => e.onOpenPage(c)), (t[46] = c), (t[47] = e), (t[48] = a))
        : (a = t[48]);
      let o;
      return (
        t[49] !== c || t[50] !== n || t[51] !== r || t[52] !== i || t[53] !== a
          ? ((o = (0, $.jsx)(ye, {
              pageId: c,
              title: n,
              symbol: r,
              documentType: i,
              people: null,
              overflow: null,
              onExpand: a,
            })),
            (t[49] = c),
            (t[50] = n),
            (t[51] = r),
            (t[52] = i),
            (t[53] = a),
            (t[54] = o))
          : (o = t[54]),
        o
      );
    }
    let n = m === `side-panel` && `pt-[var(--viewer-header-height)]`,
      o;
    t[55] === n
      ? (o = t[56])
      : ((o = i(`relative flex h-full min-h-0 flex-col`, n)),
        (t[55] = n),
        (t[56] = o));
    let s = S?.access.can_share === !0,
      u = S?.access.can_delete === !0,
      d;
    t[57] !== c ||
    t[58] !== e.onClose ||
    t[59] !== e.onOpenPage ||
    t[60] !== e.panelTabId ||
    t[61] !== r ||
    t[62] !== m ||
    t[63] !== l
      ? ((d = (t) => {
          let { controls: n, people: i, requestEditAccess: a } = t;
          return (0, $.jsx)(_e, {
            surface: m,
            tabId: e.panelTabId,
            onClose: e.onClose,
            navigation: (0, $.jsx)(ve, {
              isLeaf: !0,
              pageId: c,
              title: l,
              onOpenPage:
                m === `side-panel`
                  ? e.onOpenPage
                  : (e) => {
                      ie(r, ee(e));
                    },
            }),
            actions: null,
            people: i,
            requestEditAccess: a,
            sharing: n,
          });
        }),
        (t[57] = c),
        (t[58] = e.onClose),
        (t[59] = e.onOpenPage),
        (t[60] = e.panelTabId),
        (t[61] = r),
        (t[62] = m),
        (t[63] = l),
        (t[64] = d))
      : (d = t[64]);
    let f;
    t[65] !== c || t[66] !== s || t[67] !== u || t[68] !== d
      ? ((f = (0, $.jsx)(xe, {
          canShare: s,
          isOwner: u,
          pageId: c,
          session: null,
          children: d,
        })),
        (t[65] = c),
        (t[66] = s),
        (t[67] = u),
        (t[68] = d),
        (t[69] = f))
      : (f = t[69]);
    let p;
    t[70] !== y ||
    t[71] !== j ||
    t[72] !== E ||
    t[73] !== a ||
    t[74] !== c ||
    t[75] !== W ||
    t[76] !== U ||
    t[77] !== l ||
    t[78] !== R
      ? ((p = (0, $.jsx)(
          Se,
          {
            accountId: y,
            pageId: c,
            projectId: j.project_id,
            hostKind: E,
            url: R,
          },
          W,
        )),
        (t[70] = y),
        (t[71] = j),
        (t[72] = E),
        (t[73] = a),
        (t[74] = c),
        (t[75] = W),
        (t[76] = U),
        (t[77] = l),
        (t[78] = R),
        (t[79] = p))
      : (p = t[79]);
    let h;
    return (
      t[80] !== o || t[81] !== f || t[82] !== p
        ? ((h = (0, $.jsxs)(`section`, { className: o, children: [f, p] })),
          (t[80] = o),
          (t[81] = f),
          (t[82] = p),
          (t[83] = h))
        : (h = t[83]),
      h
    );
  }
  if (j == null || F || R != null) {
    let n;
    return (
      t[84] === e
        ? (n = t[85])
        : ((n = (0, $.jsx)(be, { ...e })), (t[84] = e), (t[85] = n)),
      n
    );
  }
  let Y;
  t[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, $.jsx)(s, {
        id: `codex.space.sitePage.unpublished`,
        defaultMessage: `This Site hasn’t been published yet`,
        description: `Shown for an attached Site with no published version`,
      })),
      (t[86] = Y))
    : (Y = t[86]);
  let X;
  t[87] === l
    ? (X = t[88])
    : ((X = (0, $.jsx)(pe, { title: l, actions: Y })),
      (t[87] = l),
      (t[88] = X));
  let Z;
  return (
    t[89] !== J || t[90] !== X
      ? ((Z = (0, $.jsxs)($.Fragment, { children: [J, X] })),
        (t[89] = J),
        (t[90] = X),
        (t[91] = Z))
      : (Z = t[91]),
    Z
  );
}
var Ee, De, $;
function Oe() {
  return (Oe = e(() => {
    ((Ee = D()),
      v(),
      k(),
      m(),
      S(),
      g(),
      (De = y()),
      c(),
      _(),
      r(),
      T(),
      j(),
      C(),
      u(),
      z(),
      P(),
      E(),
      a(),
      b(),
      t(),
      J(),
      G(),
      K(),
      Y(),
      q(),
      B(),
      W(),
      I(),
      we(),
      F(),
      ($ = x()));
  }))();
}
Oe();
export { Te as SitePage };
//# sourceMappingURL=site-page-805c4672f1d0.js.map
