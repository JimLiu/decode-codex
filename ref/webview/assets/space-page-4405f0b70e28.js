const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./pricing-page-85a7a476d35b.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./business-checkout-a788e1236aa6.js",
      "./pricing-page-defaults-6209cf1c5c44.js",
      "./types-1360f01f5925.js",
      "./plan-names-c0397f7cf7f2.js",
      "./chatgpt_subscription-3c17a9c54ef1.js",
      "./queries-b1b92c41449e.js",
      "./beacon-renewal-eligibility-6ea1ac57b06e.js",
      "./payment-upgrade-analytics-31003fc4e782.js",
      "./actions-5571d3ea0fae.js",
      "./tax-4921d55430da.js",
      "./pricing-889ac3693bce.js",
      "./subscription-update-plan-c4639aa28585.js",
      "./actions-b57cb2479cf7.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  B5t as n,
  D$ as r,
  GJt as i,
  JT as a,
  JZ as o,
  KF as s,
  KJt as c,
  NE as l,
  Nin as u,
  Oin as d,
  P$ as f,
  P7t as p,
  PE as m,
  Qun as h,
  TE as g,
  WF as _,
  XZ as v,
  Y5t as y,
  YT as b,
  ZS as x,
  ZZ as S,
  _7t as C,
  _z as w,
  cfn as T,
  eC as ee,
  eln as E,
  f7t as D,
  i7t as O,
  iFt as te,
  ikt as k,
  lkt as ne,
  m7t as A,
  mkt as j,
  n7t as M,
  pz as N,
  qF as re,
  qZ as P,
  rFt as ie,
  rkt as ae,
  rz as F,
  s7t as oe,
  sfn as I,
  skt as se,
  tC as ce,
  vz as le,
  wE as ue,
  y7t as L,
} from "./app-shared-122c56612a72.js";
import {
  $qt as R,
  B5t as de,
  Bp as fe,
  D5t as z,
  FLn as B,
  Fqt as pe,
  G5t as V,
  GF as H,
  H5t as U,
  Jen as W,
  KF as me,
  Mqt as G,
  Mvn as he,
  Nqt as ge,
  Nvn as _e,
  Pqt as ve,
  Qqt as K,
  Ren as ye,
  Rp as be,
  U5t as xe,
  UF as Se,
  V5t as Ce,
  VF as we,
  WF as Te,
  X9t as Ee,
  Z9t as De,
  _Ln as Oe,
  a5 as ke,
  aon as Ae,
  bk as je,
  cFn as Me,
  dLn as Ne,
  h_ as Pe,
  i5 as Fe,
  iFn as Ie,
  jqt as Le,
  mGt as Re,
  mon as ze,
  nI as Be,
  s7t as Ve,
  tI as He,
  vWt as Ue,
  vk as We,
  xan as Ge,
  yWt as Ke,
  zen as q,
} from "./app-initial-69cd8dbddec5.js";
import { a as qe, n as Je } from "./actions-61ae8b004001.js";
import { i as Ye, r as Xe } from "./recipient-invitation-c038882ed35a.js";
import { i as Ze, r as Qe } from "./denied-851d5fb5e0e9.js";
import { n as $e, t as et } from "./editor-40da2737fe7f.js";
import { n as tt, t as nt } from "./layout-45c9d53bb692.js";
import { n as rt, t as it } from "./open-470553b8557f.js";
import { i as at, r as ot } from "./creation-intents-901d8cfbddb1.js";
import { n as st, t as ct } from "./creation-recovery-d930d60083cf.js";
import { n as lt, t as ut } from "./onboarding-24926115a4d5.js";
function dt(e) {
  let t = (0, ft.c)(13),
    { pageId: n } = e,
    i = A(r),
    a = L(W),
    o = M(),
    { data: s } = C(V, n),
    c = s?.metadata.access.can_read === !0 && s.metadata.deleted_at == null,
    l = o.state?.pageArtifact,
    u;
  t[0] !== a || t[1] !== c || t[2] !== n || t[3] !== i || t[4] !== l
    ? ((u = () => {
        if (!c || a == null || l?.accountId !== a || l.pageId !== n) return;
        let e = new AbortController();
        return (
          rt(i, l.reference, e.signal, n, { fullWidth: !0 }),
          () => {
            (e.abort(), Ge(i, !1), Me(i, !1, { animate: !1 }));
          }
        );
      }),
      (t[0] = a),
      (t[1] = c),
      (t[2] = n),
      (t[3] = i),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d;
  return (
    t[6] !== a ||
    t[7] !== c ||
    t[8] !== o.key ||
    t[9] !== n ||
    t[10] !== i ||
    t[11] !== l
      ? ((d = [i, a, n, c, l, o.key]),
        (t[6] = a),
        (t[7] = c),
        (t[8] = o.key),
        (t[9] = n),
        (t[10] = i),
        (t[11] = l),
        (t[12] = d))
      : (d = t[12]),
    (0, pt.useEffect)(u, d),
    null
  );
}
var ft, pt;
function mt() {
  return (mt = e(() => {
    ((ft = I()), D(), (pt = T()), y(), Re(), Ie(), z(), f(), it());
  }))();
}
function ht() {
  let e = (0, _t.c)(13),
    t = M(),
    n = O();
  if (!b() || !Ke(t)) return null;
  let r = (t.state ?? null)?.returnPath ?? `${t.pathname}${t.search}`,
    i;
  e[0] !== n || e[1] !== r
    ? ((i = (e) => {
        e || n(r, { replace: !0 });
      }),
      (e[0] = n),
      (e[1] = r),
      (e[2] = i))
    : (i = e[2]);
  let a;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = { "aria-describedby": void 0 }), (e[3] = a))
    : (a = e[3]);
  let o;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, J.jsx)(ee, {
        className: `sr-only`,
        children: (0, J.jsx)(u, {
          id: `pricing.comparison.title`,
          defaultMessage: `Upgrade your plan`,
          description: `Heading of the full-screen plan comparison`,
        }),
      })),
      (e[4] = o))
    : (o = e[4]);
  let s;
  e[5] === r
    ? (s = e[6])
    : ((s = (0, J.jsx)(yt, { modal: !0, returnPath: r })),
      (e[5] = r),
      (e[6] = s));
  let c;
  e[7] !== t.key || e[8] !== s
    ? ((c = (0, J.jsx)(ge, {
        name: `BrowserPricing`,
        resetKey: t.key,
        fallback: gt,
        children: s,
      })),
      (e[7] = t.key),
      (e[8] = s),
      (e[9] = c))
    : (c = e[9]);
  let l;
  return (
    e[10] !== i || e[11] !== c
      ? ((l = (0, J.jsx)(vt.Suspense, {
          fallback: null,
          children: (0, J.jsxs)(x, {
            open: !0,
            onOpenChange: i,
            unstyledContent: !0,
            viewportSized: !0,
            showDialogClose: !1,
            contentProps: a,
            children: [o, c],
          }),
        })),
        (e[10] = i),
        (e[11] = c),
        (e[12] = l))
      : (l = e[12]),
    l
  );
}
function gt(e) {
  return (0, J.jsx)(ve, { error: e.error, resetError: () => e.resetError() });
}
var _t, vt, J, yt;
function bt() {
  return (bt = e(() => {
    ((_t = I()),
      (vt = T()),
      d(),
      y(),
      ce(),
      pe(),
      ue(),
      a(),
      Ue(),
      (J = E()),
      t(),
      (yt = g(
        async () =>
          (
            await h(
              async () => {
                let { PricingPlanPage: e } = await import(
                  `./pricing-page-85a7a476d35b.js`
                );
                return { PricingPlanPage: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20,
              ]),
              import.meta.url,
            )
          ).PricingPlanPage,
        { suspendToParent: !0, propagateLoadError: !0 },
      )));
  }))();
}
function xt(e) {
  let t = (0, St.c)(16),
    { pageId: n } = e,
    r = C(w, n),
    i = L(N),
    a = M(),
    s = new URLSearchParams(a.search),
    c = i && !s.has(`invitation_id`),
    d;
  t[0] === c ? (d = t[1]) : ((d = { enabled: c }), (t[0] = c), (t[1] = d));
  let { isFetching: f } = C(V, n, d),
    p = `page://${n}${a.hash}`,
    m;
  t[2] === p ? (m = t[3]) : ((m = o(p)), (t[2] = p), (t[3] = m));
  let h = m,
    g;
  if (r === `loading` || (r === `disabled` && i && f)) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(K, { fillParent: !0 })), (t[4] = e))
      : (e = t[4]),
      (g = e));
  } else if (r === `enabled`) {
    let e = h?.kind === `page` ? h.blockId : void 0,
      r;
    if (
      (t[5] !== a.key || t[6] !== n || t[7] !== e
        ? ((r = (0, Y.jsx)(
            et,
            { pageId: n, blockId: e, blockNavigationKey: a.key, viewOnly: !0 },
            n,
          )),
          (t[5] = a.key),
          (t[6] = n),
          (t[7] = e),
          (t[8] = r))
        : (r = t[8]),
      (g = r),
      s.has(`invitation_id`))
    ) {
      let e;
      (t[9] === n
        ? (e = t[10])
        : ((e = { kind: `page`, id: n }), (t[9] = n), (t[10] = e)),
        (g = (0, Y.jsx)(Qe, {
          target: e,
          invitationId: s.get(`invitation_id`),
          viewOnly: !0,
          children: g,
        })));
    }
  } else {
    let e;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(Le, {
          layout: `page`,
          title: (0, Y.jsx)(u, {
            id: `pages.sharedViewer.unavailable`,
            defaultMessage: `This page is unavailable`,
            description: `The signed-in account is not eligible to open this shared Page`,
          }),
        })),
        (t[11] = e))
      : (e = t[11]),
      (g = e));
  }
  let _;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Y.jsx)(ht, {})), (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Y.jsx)(`div`, {
        className: `flex shrink-0 items-center gap-2 p-3`,
        children: (0, Y.jsx)(l, {
          color: `secondary`,
          href: `/`,
          children: (0, Y.jsx)(u, {
            id: `pages.sharedViewer.returnToChatGPT`,
            defaultMessage: `Back to ChatGPT`,
            description: `Leave the shared Page viewer and return to the normal ChatGPT website`,
          }),
        }),
      })),
      (t[13] = v))
    : (v = t[13]);
  let y;
  return (
    t[14] === g
      ? (y = t[15])
      : ((y = (0, Y.jsxs)(`main`, {
          className: `flex h-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden`,
          children: [
            _,
            v,
            (0, Y.jsx)(`div`, {
              className: `relative flex min-h-0 flex-1 flex-col`,
              children: g,
            }),
          ],
        })),
        (t[14] = g),
        (t[15] = y)),
    y
  );
}
var St, Y;
function X() {
  return (X = e(() => {
    ((St = I()),
      D(),
      P(),
      d(),
      y(),
      bt(),
      m(),
      G(),
      R(),
      $e(),
      F(),
      Ze(),
      z(),
      (Y = E()));
  }))();
}
function Ct(e) {
  let t = (0, wt.c)(14),
    { navigationKey: n, options: i, pageId: a } = e,
    o = A(r),
    s = M(),
    c = (0, Z.useRef)(null),
    l;
  t[0] !== s || t[1] !== n || t[2] !== i || t[3] !== a || t[4] !== o
    ? ((l = () => {
        let e = o.get(Se);
        if (e.workspaceId !== a) {
          e.workspaceId != null &&
            q(e.workspaceId) &&
            me.adoptWorkspaceId(o, e, a);
          return;
        }
        if (
          (De.panelOwnsRoute(`page`, a),
          be(s) != null ||
            o.get(H) ||
            e.clientThreadId !== o.value.clientThreadId ||
            o.get(Te) === n ||
            o.get(Be) === n ||
            (o.get(qe)?.clientThreadId === o.value.clientThreadId &&
              o.get(qe)?.navigationKey === n))
        )
          return;
        let t = c.current;
        (t?.key !== n ||
          t.clientThreadId !== o.value.clientThreadId ||
          t.selectionVersion === o.get(B)) &&
          je(o, a, i) &&
          (c.current = {
            key: n,
            clientThreadId: o.value.clientThreadId,
            selectionVersion: o.get(B),
          });
      }),
      (t[0] = s),
      (t[1] = n),
      (t[2] = i),
      (t[3] = a),
      (t[4] = o),
      (t[5] = l))
    : (l = t[5]);
  let u = (0, Z.useEffectEvent)(l),
    d;
  t[6] !== u || t[7] !== a || t[8] !== o
    ? ((d = () =>
        o.watch((e) => {
          let { get: t } = e;
          (t(ze),
            t(W) != null &&
              t(N) &&
              t(Ne) &&
              (!t(H) || t(Se).workspaceId !== a) &&
              u());
        })),
      (t[6] = u),
      (t[7] = a),
      (t[8] = o),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== n || t[11] !== a || t[12] !== o
      ? ((f = [n, a, o]), (t[10] = n), (t[11] = a), (t[12] = o), (t[13] = f))
      : (f = t[13]),
    (0, Z.useLayoutEffect)(d, f),
    null
  );
}
var wt, Z;
function Tt() {
  return (Tt = e(() => {
    ((wt = I()),
      D(),
      (Z = T()),
      y(),
      Oe(),
      ye(),
      F(),
      Ee(),
      We(),
      z(),
      f(),
      Ae(),
      He(),
      fe(),
      Je(),
      we());
  }))();
}
function Et() {
  let e = (0, Q.c)(35),
    { pageId: t } = oe(),
    r = C(U, t ?? ``),
    i = C(xe, t ?? ``),
    a = L(ne),
    o = L(W),
    s = L(k),
    c = L(se),
    l = L(ae),
    d = M(),
    f = C(le, d.pathname),
    p = L(ke),
    m;
  if (
    e[0] !== o ||
    e[1] !== l ||
    e[2] !== s ||
    e[3] !== c ||
    e[4] !== d.hash ||
    e[5] !== d.pathname ||
    e[6] !== d.search ||
    e[7] !== d.state ||
    e[8] !== t ||
    e[9] !== f ||
    e[10] !== a
  ) {
    m = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let r = new URLSearchParams(d.search),
        i = r.get(`account_id`)?.trim();
      if (i) {
        if (!c) {
          let t;
          (e[12] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((t = (0, $.jsx)(K, {})), (e[12] = t))
            : (t = e[12]),
            (m = t));
          break bb0;
        }
        if (i === `personal` && l.status !== `loaded`) {
          let t;
          (e[13] === l.status
            ? (t = e[14])
            : ((t =
                l.status === `loading`
                  ? (0, $.jsx)(K, {})
                  : (0, $.jsx)(Le, {
                      layout: `page`,
                      title: (0, $.jsx)(u, {
                        id: `codex.pages.invitation.accountUnavailable`,
                        defaultMessage: `We couldn’t verify the account for this invitation`,
                        description: `A Page or Space invitation targets a personal account but the signed-in account metadata is unavailable`,
                      }),
                    })),
              (e[13] = l.status),
              (e[14] = t)),
            (m = t));
          break bb0;
        }
        if (
          !(i === `personal`
            ? l.status === `loaded` && l.structure === `personal`
            : i === s) ||
          a == null
        ) {
          m = (0, $.jsx)(Xe, { accountId: i }, JSON.stringify([s, a, i]));
          break bb0;
        }
        (r.delete(`account_id`),
          (m = (0, $.jsx)(n, {
            replace: !0,
            state: d.state,
            to: { pathname: d.pathname, search: r.toString(), hash: d.hash },
          })));
        break bb0;
      }
      if (f && t != null) {
        let n = `${a}:${o}:${t}`,
          r;
        (e[15] !== t || e[16] !== n
          ? ((r = (0, $.jsx)(xt, { pageId: t }, n)),
            (e[15] = t),
            (e[16] = n),
            (e[17] = r))
          : (r = e[17]),
          (m = r));
        break bb0;
      }
      if (r.has(`invitation_id`) && t != null) {
        let n;
        (e[18] === t
          ? (n = e[19])
          : ((n = { kind: `page`, id: t }), (e[18] = t), (e[19] = n)),
          (m = (0, $.jsx)(Qe, {
            target: n,
            invitationId: r.get(`invitation_id`),
          })));
        break bb0;
      }
    }
    ((e[0] = o),
      (e[1] = l),
      (e[2] = s),
      (e[3] = c),
      (e[4] = d.hash),
      (e[5] = d.pathname),
      (e[6] = d.search),
      (e[7] = d.state),
      (e[8] = t),
      (e[9] = f),
      (e[10] = a),
      (e[11] = m));
  } else m = e[11];
  if (m !== Symbol.for(`react.early_return_sentinel`)) return m;
  if (p) {
    let t;
    e[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(ct, {})), (e[20] = t))
      : (t = e[20]);
    let n = `${a}:${o}:${r}`,
      i;
    e[21] === n
      ? (i = e[22])
      : ((i = (0, $.jsx)(Dt, {}, n)), (e[21] = n), (e[22] = i));
    let s;
    e[23] === d
      ? (s = e[24])
      : ((s = he(d) === `space` && (0, $.jsx)(ut, {})),
        (e[23] = d),
        (e[24] = s));
    let c;
    return (
      e[25] !== i || e[26] !== s
        ? ((c = (0, $.jsxs)($.Fragment, { children: [t, i, s] })),
          (e[25] = i),
          (e[26] = s),
          (e[27] = c))
        : (c = e[27]),
      c
    );
  }
  let h = `${a}:${o}`,
    g;
  e[28] !== r || e[29] !== d
    ? ((g = (e) =>
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(ct, {}),
            (0, $.jsx)(Dt, { explorer: e ?? void 0 }, r),
            he(d) === `space` && (0, $.jsx)(ut, {}),
          ],
        })),
      (e[28] = r),
      (e[29] = d),
      (e[30] = g))
    : (g = e[30]);
  let _;
  return (
    e[31] !== i || e[32] !== h || e[33] !== g
      ? ((_ = (0, $.jsx)(nt, { pageId: i, children: g }, h)),
        (e[31] = i),
        (e[32] = h),
        (e[33] = g),
        (e[34] = _))
      : (_ = e[34]),
    _
  );
}
function Dt(e) {
  let t = (0, Q.c)(43),
    { explorer: i } = e,
    a = A(r),
    c = L(ke),
    l = L(s),
    u = L(re),
    d = L(W),
    f = L(ne),
    p = M(),
    { pageId: m } = oe(),
    h;
  t[0] === m ? (h = t[1]) : ((h = () => q(m ?? ``)), (t[0] = m), (t[1] = h));
  let [g] = (0, Ot.useState)(h),
    _ = C(kt, m ?? ``),
    v = L(at),
    y = C(xe, m ?? ``),
    b =
      p.state?.pagePreview?.accountId === d &&
      p.state.pagePreview.userId === f &&
      p.state.pagePreview.pageId === y
        ? p.state.pagePreview
        : void 0,
    x = `page://${y}${p.hash}`,
    w;
  t[2] === x ? (w = t[3]) : ((w = o(x)), (t[2] = x), (t[3] = w));
  let T = w,
    ee = C(Ce, m ?? ``),
    E = C(U, m ?? ``),
    D = C(At, y);
  if (m == null) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(n, { replace: !0, to: `/space` })), (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let O = g ? _?.response : void 0;
  if (D != null && O == null && !u && !l) {
    let e = `/spaces/${D}`,
      r;
    t[5] !== p.hash || t[6] !== p.search || t[7] !== e
      ? ((r = { pathname: e, search: p.search, hash: p.hash }),
        (t[5] = p.hash),
        (t[6] = p.search),
        (t[7] = e),
        (t[8] = r))
      : (r = t[8]);
    let i;
    return (
      t[9] !== p.state || t[10] !== r
        ? ((i = (0, $.jsx)(n, { replace: !0, state: p.state, to: r })),
          (t[9] = p.state),
          (t[10] = r),
          (t[11] = i))
        : (i = t[11]),
      i
    );
  }
  if (q(y) && ee == null) {
    if (
      v.some((e) => e.localPageId === y && e.accountId === d && e.userId === f)
    ) {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(K, {})), (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(n, { replace: !0, to: `/space` })), (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  m !== y && q(m) && De.skipPromotedPageNavigation(y);
  let k;
  t[14] !== y ||
  t[15] !== p.hash ||
  t[16] !== p.search ||
  t[17] !== p.state ||
  t[18] !== m
    ? ((k =
        m !== y &&
        (0, $.jsx)(n, {
          replace: !0,
          state: {
            ...p.state,
            spaceSidebarRootPageId:
              p.state?.spaceSidebarRootPageId === m
                ? y
                : p.state?.spaceSidebarRootPageId,
          },
          to: { pathname: `/space/${y}`, search: p.search, hash: p.hash },
        })),
      (t[14] = y),
      (t[15] = p.hash),
      (t[16] = p.search),
      (t[17] = p.state),
      (t[18] = m),
      (t[19] = k))
    : (k = t[19]);
  let j;
  t[20] !== d || t[21] !== y || t[22] !== p.state
    ? ((j =
        p.state?.pageArtifact?.pageId === y &&
        p.state.pageArtifact.accountId === d &&
        (0, $.jsx)(dt, { pageId: y })),
      (t[20] = d),
      (t[21] = y),
      (t[22] = p.state),
      (t[23] = j))
    : (j = t[23]);
  let N;
  t[24] !== d ||
  t[25] !== y ||
  t[26] !== O ||
  t[27] !== _?.backingType ||
  t[28] !== E ||
  t[29] !== i ||
  t[30] !== l ||
  t[31] !== u ||
  t[32] !== p ||
  t[33] !== m ||
  t[34] !== b ||
  t[35] !== T ||
  t[36] !== a ||
  t[37] !== c
    ? ((N =
        c && O == null
          ? (0, $.jsx)(Ct, {
              navigationKey: p.key,
              options: {
                blockId:
                  T?.kind === `page`
                    ? (T.blockId ?? (p.state?.scrollPageToTop ? null : void 0))
                    : void 0,
                focusTitle: m === y && p.state?.focusPageTitle,
                pagePreview: b,
                navigationTarget: S(p.search, p.key),
              },
              pageId: y,
            })
          : (0, $.jsx)(
              et,
              {
                explorer: i,
                blockId:
                  T?.kind === `page`
                    ? (T.blockId ?? (p.state?.scrollPageToTop ? null : void 0))
                    : void 0,
                blockNavigationKey: p.key,
                focusTitle: m === y && p.state?.focusPageTitle,
                pagePreview: b,
                navigationTarget: S(p.search, p.key),
                onClose: void 0,
                onTitleFocused: () => {
                  te(a, p, {
                    replace: !0,
                    state: {
                      ...p.state,
                      focusPageTitle: !1,
                      scrollPageToTop: !1,
                    },
                  });
                },
                pageId: y,
                space: O?.backing_type === `drive` ? O : void 0,
                spaceBackingType: _?.backingType,
              },
              `${d ?? `anonymous`}:${E}`,
            )),
      (t[24] = d),
      (t[25] = y),
      (t[26] = O),
      (t[27] = _?.backingType),
      (t[28] = E),
      (t[29] = i),
      (t[30] = l),
      (t[31] = u),
      (t[32] = p),
      (t[33] = m),
      (t[34] = b),
      (t[35] = T),
      (t[36] = a),
      (t[37] = c),
      (t[38] = N))
    : (N = t[38]);
  let P;
  return (
    t[39] !== k || t[40] !== j || t[41] !== N
      ? ((P = (0, $.jsxs)($.Fragment, { children: [k, j, N] })),
        (t[39] = k),
        (t[40] = j),
        (t[41] = N),
        (t[42] = P))
      : (P = t[42]),
    P
  );
}
var Q, Ot, $, kt, At;
function jt() {
  return (jt = e(() => {
    ((Q = I()),
      D(),
      v(),
      P(),
      (Ot = T()),
      d(),
      y(),
      ie(),
      j(),
      G(),
      Ye(),
      R(),
      mt(),
      X(),
      Pe(),
      ye(),
      $e(),
      tt(),
      F(),
      Ee(),
      z(),
      c(),
      f(),
      _(),
      _e(),
      Ze(),
      ot(),
      st(),
      Fe(),
      lt(),
      Tt(),
      ($ = E()),
      (kt = p(i, (e, { get: t }) => t(de, e)?.space)),
      (At = p(
        i,
        (e, { get: t }) =>
          t(Ve).data?.items.find(
            (t) => t.backing_type === `drive` && t.root_page_id === e,
          )?.id,
      )));
  }))();
}
jt();
export { Et as SpacePage };
//# sourceMappingURL=space-page-4405f0b70e28.js.map
