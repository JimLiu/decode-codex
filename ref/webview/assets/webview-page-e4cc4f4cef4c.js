import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  CMt as n,
  FG as r,
  GJt as i,
  HMt as a,
  Hcn as o,
  Hdn as s,
  IKt as c,
  J0t as l,
  KJt as u,
  Kdn as d,
  L7t as f,
  N5t as p,
  PG as m,
  RM as h,
  Rdn as g,
  Ucn as _,
  VKt as v,
  VMt as y,
  XMt as b,
  Y0t as x,
  Y5t as S,
  _7t as C,
  _dn as w,
  cE as T,
  cfn as E,
  d7t as D,
  eln as O,
  f7t as k,
  lE as A,
  m7t as ee,
  n7t as te,
  ndn as ne,
  q0t as j,
  qMt as re,
  sfn as M,
  tdn as N,
  udn as P,
  vYt as F,
  xMt as I,
  y7t as ie,
  zM as L,
} from "./app-shared-122c56612a72.js";
import {
  B0t as R,
  _Wt as ae,
  bSt as z,
  gWt as B,
  hWt as oe,
  q0t as se,
  ySt as V,
} from "./app-initial-69cd8dbddec5.js";
import { n as H, t as ce } from "./surface-59ec0eaa8600.js";
function le() {
  let e = (0, J.c)(6),
    [t] = D(),
    n;
  if (e[0] !== t) {
    n = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = W(t);
      if (e.success) {
        let t = new URL(e.data.url);
        if (q(t) || t.pathname === Q) {
          n = null;
          break bb0;
        }
      }
    }
    ((e[0] = t), (e[1] = n));
  } else n = e[1];
  if (n !== Symbol.for(`react.early_return_sentinel`)) return n;
  let r;
  e[2] === t ? (r = e[3]) : ((r = t.toString()), (e[2] = t), (e[3] = r));
  let i;
  return (
    e[4] === r
      ? (i = e[5])
      : ((i = (0, X.jsx)(me, { search: r })), (e[4] = r), (e[5] = i)),
    i
  );
}
function ue() {
  let e = (0, J.c)(65),
    t = ee(i),
    { data: a, isLoading: s } = ie(h),
    c = a?.chatGptDesktopAuthOrigin ?? Z,
    { authMethod: l, isLoading: u, userId: d } = r(),
    { data: f, isLoading: p } = se(),
    m = te(),
    g = re(),
    _ = b(),
    v;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = { logExposure: !1 }), (e[0] = v))
    : (v = e[0]);
  let x = ae(v),
    S;
  e[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = he()), (e[1] = S))
    : (S = e[1]);
  let w = S,
    T = m.pathname === `/checkout/web` ? m.search : null,
    E;
  if (e[2] !== T) {
    let t = T == null ? null : W(new URLSearchParams(T));
    ((E = t?.success === !0 && q(new URL(t.data.url)) ? T : null),
      (e[2] = T),
      (e[3] = E));
  } else E = e[3];
  let D = E,
    O,
    k;
  (e[4] !== c || e[5] !== s || e[6] !== D
    ? ((O = () => {
        if (s) return;
        let e = D == null ? null : new URLSearchParams(D).get(`url`);
        return (
          ne.dispatchMessage(`checkout-webview-presentation-changed`, {
            partition: w,
            url: de(e, c),
          }),
          () => {
            ne.dispatchMessage(`checkout-webview-presentation-changed`, {
              partition: w,
              url: null,
            });
          }
        );
      }),
      (k = [c, s, w, D]),
      (e[4] = c),
      (e[5] = s),
      (e[6] = D),
      (e[7] = O),
      (e[8] = k))
    : ((O = e[7]), (k = e[8])),
    (0, Y.useLayoutEffect)(O, k));
  let A;
  e[9] !== l ||
  e[10] !== f ||
  e[11] !== x ||
  e[12] !== u ||
  e[13] !== _ ||
  e[14] !== g ||
  e[15] !== d
    ? ((A =
        !n() &&
        l === `chatgpt` &&
        !u &&
        d != null &&
        !_ &&
        f?.structure === `personal` &&
        y(g, He, { disableExposureLog: !0 }).get(`use_embedded_checkout`, !1)
          ? _e({ currentPlan: ye(f.plan_type), url: x() })
          : null),
      (e[9] = l),
      (e[10] = f),
      (e[11] = x),
      (e[12] = u),
      (e[13] = _),
      (e[14] = g),
      (e[15] = d),
      (e[16] = A))
    : (A = e[16]);
  let j = D ?? A,
    M;
  e[17] !== j || e[18] !== d
    ? ((M = j == null ? null : ve(j, d)), (e[17] = j), (e[18] = d), (e[19] = M))
    : (M = e[19]);
  let N = M,
    P = C($, w),
    F;
  e[20] !== P.search || e[21] !== P.userId
    ? ((F = P.search == null ? null : ve(P.search, P.userId)),
      (e[20] = P.search),
      (e[21] = P.userId),
      (e[22] = F))
    : (F = e[22]);
  let I = F,
    L = T != null && D == null,
    R;
  e[23] !== I ||
  e[24] !== P.loadState ||
  e[25] !== P.search ||
  e[26] !== P.state ||
  e[27] !== D ||
  e[28] !== d
    ? ((R =
        D != null &&
        P.search != null &&
        (P.loadState !== `failed` || P.state === `presented`) &&
        P.state !== `discarded` &&
        ve(D, d) === I),
      (e[23] = I),
      (e[24] = P.loadState),
      (e[25] = P.search),
      (e[26] = P.state),
      (e[27] = D),
      (e[28] = d),
      (e[29] = R))
    : (R = e[29]);
  let z = R,
    B;
  e[30] !== P.generation || e[31] !== P.search || e[32] !== t
    ? ((B = (e) => {
        let n = t.get($, w);
        if (
          n.generation !== P.generation ||
          n.search !== P.search ||
          n.loadState === e ||
          (t.set($, w, {
            ...n,
            loadState: e,
            retryCount: e === `ready` ? 0 : n.retryCount,
          }),
          e !== `failed` || n.state === `discarded`)
        )
          return;
        let r = Be[n.retryCount];
        r != null &&
          setTimeout(() => {
            let e = t.get($, w);
            if (
              e.generation !== n.generation ||
              e.search !== n.search ||
              e.state === `discarded` ||
              e.loadState !== `failed`
            )
              return;
            let r = {
              ...e,
              generation: e.generation + 1,
              loadState: `loading`,
              retryCount: e.retryCount + 1,
            };
            t.set($, w, r);
          }, r);
      }),
      (e[30] = P.generation),
      (e[31] = P.search),
      (e[32] = t),
      (e[33] = B))
    : (B = e[33]);
  let oe = B,
    V,
    H;
  if (
    (e[34] !== I ||
    e[35] !== N ||
    e[36] !== j ||
    e[37] !== u ||
    e[38] !== p ||
    e[39] !== z ||
    e[40] !== L ||
    e[41] !== _ ||
    e[42] !== D ||
    e[43] !== t ||
    e[44] !== d
      ? ((V = () => {
          fe(t, w, {
            cachedCacheKey: I,
            desiredCacheKey: N,
            desiredSearch: j,
            hasPricingRoute: D != null,
            isAuthLoading: u,
            isCurrentAccountLoading: p,
            isMatchingCachedPricingRoute: z,
            isNonPricingCheckoutRoute: L,
            isStatsigLoading: _,
            userId: d,
          });
        }),
        (H = [I, N, j, u, p, z, L, _, w, D, t, d]),
        (e[34] = I),
        (e[35] = N),
        (e[36] = j),
        (e[37] = u),
        (e[38] = p),
        (e[39] = z),
        (e[40] = L),
        (e[41] = _),
        (e[42] = D),
        (e[43] = t),
        (e[44] = d),
        (e[45] = V),
        (e[46] = H))
      : ((V = e[45]), (H = e[46])),
    (0, Y.useLayoutEffect)(V, H),
    D != null && !z)
  ) {
    let t;
    e[47] !== D || e[48] !== d
      ? ((t = ve(D, d)), (e[47] = D), (e[48] = d), (e[49] = t))
      : (t = e[49]);
    let n;
    return (
      e[50] !== D || e[51] !== t
        ? ((n = (0, X.jsx)(`div`, {
            className: `fixed inset-0 z-30`,
            children: (0, X.jsx)(me, { partition: w, search: D }, t),
          })),
          (e[50] = D),
          (e[51] = t),
          (e[52] = n))
        : (n = e[52]),
      n
    );
  }
  if (P.search == null) return null;
  let ce = !z,
    le = !z,
    ue = !z && `pointer-events-none invisible`,
    U;
  e[53] === ue
    ? (U = e[54])
    : ((U = o(`fixed inset-0 z-30`, ue)), (e[53] = ue), (e[54] = U));
  let pe = `${I}|${P.generation}`,
    ge = !z,
    G;
  e[55] !== P.search || e[56] !== oe || e[57] !== pe || e[58] !== ge
    ? ((G = (0, X.jsx)(
        me,
        {
          forcePricingRefreshInBackground: ge,
          onPricingWebviewLoadStateChange: oe,
          partition: w,
          search: P.search,
        },
        pe,
      )),
      (e[55] = P.search),
      (e[56] = oe),
      (e[57] = pe),
      (e[58] = ge),
      (e[59] = G))
    : (G = e[59]);
  let K;
  return (
    e[60] !== ce || e[61] !== le || e[62] !== U || e[63] !== G
      ? ((K = (0, X.jsx)(`div`, {
          "aria-hidden": ce,
          inert: le,
          className: U,
          children: G,
        })),
        (e[60] = ce),
        (e[61] = le),
        (e[62] = U),
        (e[63] = G),
        (e[64] = K))
      : (K = e[64]),
    K
  );
}
function U() {
  let e = (0, J.c)(25),
    { data: t, isLoading: i } = ie(h),
    a = t?.chatGptDesktopAuthOrigin ?? Z,
    { authMethod: s, isLoading: c, userId: l } = r(),
    { data: u } = se(),
    d = te(),
    f = re(),
    p = b(),
    m = v(V),
    g;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = ge()), (e[0] = g))
    : (g = e[0]);
  let _ = g,
    x,
    S;
  e[1] !== d.pathname || e[2] !== d.search
    ? ((x =
        d.pathname === `/checkout/web`
          ? W(new URLSearchParams(d.search))
          : null),
      (S = x?.success === !0 && new URL(x.data.url).pathname === Q),
      (e[1] = d.pathname),
      (e[2] = d.search),
      (e[3] = x),
      (e[4] = S))
    : ((x = e[3]), (S = e[4]));
  let C = S,
    w = C ? x.data.url : null,
    T;
  if (e[5] === Symbol.for(`react.memo_cache_sentinel`)) {
    let t = new URL(Q, Z);
    (t.searchParams.set(`source`, `codex_app_embedded`),
      (T = new URLSearchParams({
        url: t.toString(),
        accountId: `personal`,
      }).toString()),
      (e[5] = T));
  } else T = e[5];
  let E = T,
    D;
  e[6] !== C || e[7] !== d.search
    ? ((D = C ? new URLSearchParams(d.search).toString() : E),
      (e[6] = C),
      (e[7] = d.search),
      (e[8] = D))
    : (D = e[8]);
  let O = D,
    k,
    A;
  if (
    (e[9] !== a || e[10] !== w || e[11] !== i
      ? ((k = () => {
          if (!i)
            return (
              ne.dispatchMessage(`checkout-webview-presentation-changed`, {
                partition: _,
                url: de(w, a),
              }),
              () => {
                ne.dispatchMessage(`checkout-webview-presentation-changed`, {
                  partition: _,
                  url: null,
                });
              }
            );
        }),
        (A = [a, w, _, i]),
        (e[9] = a),
        (e[10] = w),
        (e[11] = i),
        (e[12] = k),
        (e[13] = A))
      : ((k = e[12]), (A = e[13])),
    (0, Y.useLayoutEffect)(k, A),
    !C &&
      (n() ||
        s !== `chatgpt` ||
        c ||
        l == null ||
        p ||
        u?.structure !== `personal` ||
        !m ||
        !y(f, He, { disableExposureLog: !0 }).get(
          `use_embedded_credit_checkout`,
          !1,
        )))
  )
    return null;
  let ee = !C,
    j = !C,
    M = !C && `pointer-events-none invisible`,
    N;
  e[14] === M
    ? (N = e[15])
    : ((N = o(`fixed inset-0 z-30`, M)), (e[14] = M), (e[15] = N));
  let P = `${l}|${O}`,
    F = !C,
    I;
  e[16] !== O || e[17] !== P || e[18] !== F
    ? ((I = (0, X.jsx)(me, { isPrewarm: F, partition: _, search: O }, P)),
      (e[16] = O),
      (e[17] = P),
      (e[18] = F),
      (e[19] = I))
    : (I = e[19]);
  let L;
  return (
    e[20] !== I || e[21] !== ee || e[22] !== j || e[23] !== N
      ? ((L = (0, X.jsx)(`div`, {
          "aria-hidden": ee,
          inert: j,
          className: N,
          children: I,
        })),
        (e[20] = I),
        (e[21] = ee),
        (e[22] = j),
        (e[23] = N),
        (e[24] = L))
      : (L = e[24]),
    L
  );
}
function de(e, t) {
  if (e == null) return null;
  let n = new URL(e);
  return new URL(`${n.pathname}${n.search}${n.hash}`, t).toString();
}
function fe(e, t, n) {
  let r = e.get($, t),
    i = pe(r, n);
  i !== r && e.set($, t, i);
}
function pe(e, t) {
  if (t.isNonPricingCheckoutRoute)
    return e.search == null && e.state === `discarded`
      ? e
      : { ...e, loadState: `loading`, search: null, state: `discarded` };
  if (t.hasPricingRoute)
    return t.desiredCacheKey === t.cachedCacheKey
      ? !t.isMatchingCachedPricingRoute || e.state === `presented`
        ? e
        : { ...e, state: `presented` }
      : {
          generation: e.generation + 1,
          loadState: `loading`,
          retryCount: 0,
          search: t.desiredSearch,
          state: `presented`,
          userId: t.userId,
        };
  let n = e.generation,
    r = e.loadState,
    i = e.retryCount,
    a = e.search,
    o = e.state,
    s = e.userId;
  if (o === `presented`) {
    let e = Ge == null ? null : we(Ge);
    ((e == null || !q(e)) && ((n += 1), (r = `loading`), (i = 0)),
      (o = `available`));
  } else o === `discarded` && ((r = `loading`), (i = 0), (o = `available`));
  return (
    t.desiredSearch != null && t.desiredCacheKey !== t.cachedCacheKey
      ? ((r = `loading`),
        (i = 0),
        (a = t.desiredSearch),
        (o = `available`),
        (s = t.userId))
      : t.desiredSearch == null &&
        a != null &&
        !t.isAuthLoading &&
        !t.isCurrentAccountLoading &&
        !t.isStatsigLoading &&
        ((r = `loading`), (i = 0), (a = null), (s = void 0)),
    n === e.generation &&
    r === e.loadState &&
    i === e.retryCount &&
    a === e.search &&
    o === e.state &&
    s === e.userId
      ? e
      : {
          generation: n,
          loadState: r,
          retryCount: i,
          search: a,
          state: o,
          userId: s,
        }
  );
}
function me(e) {
  let n = (0, J.c)(8),
    {
      forcePricingRefreshInBackground: r,
      isPrewarm: i,
      onPricingWebviewLoadStateChange: a,
      partition: o,
      search: s,
    } = e,
    c = r !== void 0 && r,
    l = i !== void 0 && i,
    u = o === void 0 ? j : o,
    { data: d, isLoading: f } = ie(h),
    p = d?.chatGptDesktopAuthOrigin ?? Z,
    [m, g] = (0, Y.useState)(!0),
    [_, v] = (0, Y.useState)(null),
    y = (0, Y.useRef)(!1),
    b = W(new URLSearchParams(s)),
    x = b.success ? Se(b.data.url) : null,
    S = b.success ? q(new URL(b.data.url)) : !1,
    C = b.success && new URL(b.data.url).pathname === Q,
    w = A((e) => {
      let t = Ee(e) ? e : null;
      ((y.current = !1), S && (Ge = t), v(t));
    });
  if (
    ((0, Y.useEffect)(() => {
      if (_ == null) return;
      let e = !1,
        t = 0,
        n = null,
        r = 0,
        i = null,
        o = () => {
          if (!c || n != null || Ce(_)) return;
          let r = Ve[t];
          r != null &&
            (n = setTimeout(() => {
              if (((n = null), !(e || Ce(_)))) {
                if (_.isLoading()) {
                  o();
                  return;
                }
                ((t += 1), _.reloadIgnoringCache(), o());
              }
            }, r));
        },
        s = () => {
          e || (i != null && (clearTimeout(i), (i = null)), g(!1));
        },
        u = () => {
          e || g(!0);
        },
        d = (e) => {
          let t = e;
          if (t.isMainFrame === !1) return !1;
          let n = Te(t.url);
          return n == null || !xe(n, p) ? !1 : (u(), !0);
        },
        f = () => {
          if (y.current) return;
          let e = we(_);
          if (e != null && e.protocol !== `about:` && !xe(e, p)) {
            if (e.pathname === Ie) {
              if (_.isLoading()) return;
              s();
              return;
            }
            if (S) {
              if (!Ce(_)) {
                (a?.(`loading`), o());
                return;
              }
              (a?.(`ready`), s());
              return;
            }
            if (be(e)) {
              if (_.isLoading()) return;
              s();
              return;
            }
            if (x != null) {
              if (e.pathname !== x || _.isLoading()) return;
              s();
              return;
            }
            K(e, p) && !_.isLoading() && s();
          }
        },
        m = () => {
          f();
        },
        h = (e) => {
          let t = e;
          (t.isMainFrame !== !1 && (y.current = !1),
            t.isMainFrame !== !1 && i != null && (clearTimeout(i), (i = null)),
            S && t.isMainFrame !== !1 && a?.(`loading`),
            d(e));
        },
        v = (t) => {
          let n = t;
          if (n.isMainFrame === !1 || n.errorCode === -3) return;
          if (((y.current = !0), S)) {
            (a?.(`failed`), u());
            return;
          }
          if (!C || l || i != null) return;
          let o = Te(n.validatedURL);
          if (o == null || !((o.origin === p && o.pathname === Q) || be(o)))
            return;
          let c = Be[r];
          if (c == null) {
            s();
            return;
          }
          (u(),
            (i = setTimeout(() => {
              i = null;
              let t = we(_);
              e ||
                _.isLoading() ||
                t == null ||
                t.origin !== o.origin ||
                t.pathname !== o.pathname ||
                ((r += 1), _.reloadIgnoringCache());
            }, c)));
        },
        b = (e) => {
          d(e) || f();
        },
        w = () => {
          f();
        };
      return (
        _.addEventListener(`dom-ready`, m),
        _.addEventListener(`did-start-navigation`, h),
        _.addEventListener(`did-fail-load`, v),
        _.addEventListener(`did-navigate-in-page`, b),
        _.addEventListener(`did-finish-load`, w),
        _.addEventListener(`did-stop-loading`, f),
        f(),
        () => {
          ((e = !0),
            n != null && clearTimeout(n),
            i != null && clearTimeout(i),
            _.removeEventListener(`dom-ready`, m),
            _.removeEventListener(`did-start-navigation`, h),
            _.removeEventListener(`did-fail-load`, v),
            _.removeEventListener(`did-navigate-in-page`, b),
            _.removeEventListener(`did-finish-load`, w),
            _.removeEventListener(`did-stop-loading`, f));
        }
      );
    }, [p, x, c, C, l, S, a, _]),
    f)
  )
    return null;
  if (!b.success) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(t, { to: `/pricing-plan`, replace: !0 })),
          (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  let T = new URL(b.data.url);
  if (!K(T, p)) {
    let e;
    return (
      n[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, X.jsx)(t, { to: `/pricing-plan`, replace: !0 })),
          (n[1] = e))
        : (e = n[1]),
      e
    );
  }
  let E = new URL(`about:blank`);
  (E.searchParams.set(`toUrl`, `${T.pathname}${T.search}${T.hash}`),
    b.data.accountId != null &&
      E.searchParams.set(`accountId`, b.data.accountId),
    b.data.currentPlan != null &&
      E.searchParams.set(`currentPlan`, b.data.currentPlan),
    l && E.searchParams.set(`prewarm`, `true`));
  let D = ce,
    O = E.toString(),
    k;
  return (
    n[2] !== D || n[3] !== m || n[4] !== u || n[5] !== w || n[6] !== O
      ? ((k = (0, X.jsx)(D, {
          isLoading: m,
          partition: u,
          src: O,
          webviewRef: w,
        })),
        (n[2] = D),
        (n[3] = m),
        (n[4] = u),
        (n[5] = w),
        (n[6] = O),
        (n[7] = k))
      : (k = n[7]),
    k
  );
}
function W(e) {
  return De.safeParse(Object.fromEntries(e.entries()));
}
function he() {
  return ((Ue ??= `${x}${crypto.randomUUID()}`), Ue);
}
function ge() {
  return ((We ??= `${l}${crypto.randomUUID()}`), We);
}
function _e({ currentPlan: e, url: t }) {
  let n = new URL(t);
  n.searchParams.set(`source`, `codex_app_embedded`);
  let r = new URLSearchParams({ accountId: `personal`, url: n.toString() });
  return (e != null && r.set(`currentPlan`, e), r.toString());
}
function G(e) {
  let t = W(new URLSearchParams(e));
  if (!t.success) return null;
  let n = new URL(t.data.url);
  return q(n)
    ? (n.searchParams.sort(),
      [
        n.origin,
        n.pathname,
        n.search,
        n.hash,
        t.data.accountId ?? ``,
        t.data.currentPlan ?? ``,
      ].join(`|`))
    : null;
}
function ve(e, t) {
  let n = G(e);
  return n == null ? null : `${t ?? ``}|${n}`;
}
function ye(e) {
  switch (e) {
    case `free`:
    case `go`:
    case `plus`:
    case `prolite`:
    case `pro`:
    case `promax`:
      return e;
    default:
      return;
  }
}
function K(e, t) {
  return (
    (e.origin === Z || e.origin === t) &&
    (e.pathname.startsWith(Oe) ||
      e.pathname.startsWith(je) ||
      e.pathname === `/admin/billing` ||
      e.pathname === `/admin/billing/manage_member_usage_limit` ||
      q(e))
  );
}
function be(e) {
  return e.origin === ke && e.pathname.startsWith(Ae);
}
function q(e) {
  return e.pathname === Le || (e.pathname === Re && e.hash === ze);
}
function xe(e, t) {
  return (
    e.origin === t &&
    (e.pathname === Me ||
      e.pathname === Ne ||
      e.pathname === Pe ||
      e.pathname === Fe)
  );
}
function Se(e) {
  try {
    let t = new URL(e).pathname;
    return t.startsWith(je) ? t : null;
  } catch {
    return null;
  }
}
function Ce(e) {
  try {
    let t = we(e);
    return t != null && q(t) && !e.isLoading();
  } catch {
    return !1;
  }
}
function we(e) {
  try {
    return new URL(e.getURL());
  } catch {
    return null;
  }
}
function Te(e) {
  if (e == null) return null;
  try {
    return new URL(e);
  } catch {
    return null;
  }
}
function Ee(e) {
  return (
    e != null &&
    `getURL` in e &&
    typeof e.getURL == `function` &&
    `isLoading` in e &&
    typeof e.isLoading == `function`
  );
}
var J,
  Y,
  X,
  De,
  Z,
  Oe,
  Q,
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
  Be,
  Ve,
  He,
  Ue,
  We,
  Ge,
  $;
function Ke() {
  return (Ke = e(() => {
    ((J = M()),
      _(),
      k(),
      F(),
      (Y = E()),
      S(),
      P(),
      m(),
      R(),
      I(),
      c(),
      H(),
      B(),
      z(),
      L(),
      N(),
      u(),
      a(),
      T(),
      oe(),
      (X = O()),
      (De = g({
        accountId: s().min(1).optional(),
        currentPlan: w([
          `free`,
          `go`,
          `plus`,
          `prolite`,
          `pro`,
          `promax`,
        ]).optional(),
        url: d(),
      })),
      (Z = new URL(p).origin),
      (Oe = `${new URL(p).pathname}/purchase/`),
      (Q = `${Oe}credits`),
      (ke = `https://pay.openai.com`),
      (Ae = `/c/pay/`),
      (je = `/checkout/`),
      (Me = `/payments/success`),
      (Ne = `/payments/success-ind`),
      (Pe = `/payments/success-credit-purchase`),
      (Fe = `/payments/success-rate-limit-reset`),
      (Ie = `/payments/success-team`),
      (Le = `/pricing/`),
      (Re = `/`),
      (ze = `#pricing`),
      (Be = [1e3, 3e3, 1e4]),
      (Ve = [5e3, 1e4, 2e4]),
      (He = `1112993408`),
      (Ue = null),
      (We = null),
      (Ge = null),
      ($ = f(i, (e) => ({
        generation: 0,
        loadState: `loading`,
        retryCount: 0,
        search: null,
        state: `available`,
        userId: void 0,
      }))));
  }))();
}
Ke();
export {
  U as CheckoutCreditWebviewHost,
  ue as CheckoutPricingWebviewHost,
  le as CheckoutWebviewPage,
};
//# sourceMappingURL=webview-page-e4cc4f4cef4c.js.map
