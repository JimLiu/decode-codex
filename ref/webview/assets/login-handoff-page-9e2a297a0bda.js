import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bjt as t,
  Ekt as n,
  FG as r,
  GJt as i,
  KJt as a,
  Lkt as o,
  PG as s,
  Pkt as c,
  VAt as l,
  Vjt as u,
  X5t as d,
  Y5t as f,
  ZRt as p,
  cNt as m,
  cfn as h,
  dYt as g,
  eln as _,
  f7t as v,
  jkt as y,
  m7t as ee,
  n7t as b,
  nzt as x,
  sNt as S,
  sfn as C,
  t7t as w,
  uYt as T,
} from "./app-shared-122c56612a72.js";
import {
  Ett as E,
  FD as D,
  FT as O,
  ID as k,
  IT as A,
  Ttt as j,
  wtt as M,
} from "./app-initial-69cd8dbddec5.js";
import { n as N, t as P } from "./session-e9f705bab8a2.js";
import { a as F, n as I, r as L } from "./login-analytics-26eda34b7181.js";
import { n as R, t as z } from "./auth-session-cookie-f5a68a4e1bfd.js";
import { n as B, t as V } from "./auth-handoff-page-ff09f68112ae.js";
function H(e, t) {
  let n = e.getAll(`login_hint`),
    r = n[0];
  if (
    n.length !== 1 ||
    r == null ||
    r.length > 4096 ||
    !r.startsWith(`campaign_otp:`) ||
    r !== r.trim()
  )
    return null;
  let i = D(e.get(`callback_path`)),
    a = new URL(i);
  t && !i.includes(`#`) && (a.hash = t);
  let o = new Set(a.searchParams.keys());
  for (let [t, n] of e) j(t) && !o.has(t) && a.searchParams.append(t, n);
  return (E(a.searchParams), a.toString());
}
function U() {
  return (U = e(() => {
    (M(), k());
  }))();
}
function W(e) {
  let t = (0, Y.c)(6),
    { flow: n } = e,
    r = b(),
    i;
  t[0] !== n || t[1] !== r
    ? ((i = n === `login` ? H(new URLSearchParams(r.search), r.hash) : null),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a = i,
    o;
  return (
    t[3] !== a || t[4] !== n
      ? ((o =
          a == null
            ? (0, Q.jsx)(J, { flow: n })
            : (0, Q.jsx)(G, { callbackUrl: a })),
        (t[3] = a),
        (t[4] = n),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function G(e) {
  let t = (0, Y.c)(11),
    { callbackUrl: n } = e,
    { authMethod: i, isLoading: a } = r(),
    s;
  t[0] === i ? (s = t[1]) : ((s = () => i != null), (t[0] = i), (t[1] = s));
  let c = (0, Z.useSyncExternalStore)(q, K, s),
    l = (0, Z.useSyncExternalStore)(q, o, ne);
  if (a || l || c) {
    let e;
    t[2] !== c || t[3] !== n || t[4] !== a || t[5] !== l
      ? ((e = !a && !l && c ? { ok: !0, url: n } : void 0),
        (t[2] = c),
        (t[3] = n),
        (t[4] = a),
        (t[5] = l),
        (t[6] = e))
      : (e = t[6]);
    let r;
    return (
      t[7] === e
        ? (r = t[8])
        : ((r = (0, Q.jsx)(V, {
            result: e,
            pending: !0,
            onRetry: te,
            validateBeforeNavigate: K,
          })),
          (t[7] = e),
          (t[8] = r)),
      r
    );
  }
  let u;
  return (
    t[9] === n
      ? (u = t[10])
      : ((u = (0, Q.jsx)(J, { flow: `login`, campaignCallback: n })),
        (t[9] = n),
        (t[10] = u)),
    u
  );
}
function te() {}
function ne() {
  return !1;
}
function K() {
  return y() != null && !o();
}
function q(e) {
  return (
    window.addEventListener(n, e),
    () => window.removeEventListener(n, e)
  );
}
function J(e) {
  let n = (0, Y.c)(31),
    { flow: a, campaignCallback: o } = e,
    s = ee(i),
    c = (0, Z.useId)(),
    l = b(),
    { authMethod: u, isLoading: f } = r(),
    p = w(`/`),
    m = w(`/u/:username`),
    h = (0, Z.useRef)(null),
    _;
  n[0] === a
    ? (_ = n[1])
    : ((_ = () => {
        let e = (0, X.getCookie)(`oai-asli`);
        return a !== `sso` && typeof e == `string` && e !== ``
          ? e
          : crypto.randomUUID();
      }),
      (n[0] = a),
      (n[1] = _));
  let [v] = (0, Z.useState)(_),
    y;
  n[2] !== c || n[3] !== o
    ? ((y = o == null ? [] : [c]), (n[2] = c), (n[3] = o), (n[4] = y))
    : (y = n[4]);
  let C;
  n[5] !== a || n[6] !== l.hash || n[7] !== l.search || n[8] !== y
    ? ((C = [`browser-login-handoff`, a, l.search, l.hash, ...y]),
      (n[5] = a),
      (n[6] = l.hash),
      (n[7] = l.search),
      (n[8] = y),
      (n[9] = C))
    : (C = n[9]);
  let T;
  n[10] !== u ||
  n[11] !== v ||
  n[12] !== o ||
  n[13] !== a ||
  n[14] !== p ||
  n[15] !== f ||
  n[16] !== l.hash ||
  n[17] !== l.key ||
  n[18] !== l.search ||
  n[19] !== m ||
  n[20] !== s
    ? ((T = async (e) => {
        let { signal: n } = e;
        if (a === `continue-registration` && S().authStatus === `logged_in`)
          return { ok: !0, url: D(p) };
        R(v);
        let r = new URLSearchParams(l.search);
        if (a === `continue-registration`) {
          let e = (r.get(`email`) ?? r.get(`login_hint`))?.trim(),
            i = await N(
              D(p),
              {
                auth_session_logging_id: v,
                "ext-oai-did": t(),
                ...(e ? { login_hint: e } : {}),
              },
              n,
            );
          return (i.ok && !n.aborted && A(null), i);
        }
        let i = r.get(`connection`),
          c = { auth_session_logging_id: v };
        if ((i && (c.connection = i), a === `sso`)) {
          let e = r.get(`accept_wId`);
          if (e) {
            c.accept_wId = e;
            let t = r.get(`login_hint`);
            t && (c.login_hint = t);
          }
          i &&
            (c.connection_provider =
              i.startsWith(`conn_`) || i.startsWith(`oaisaml_`) ? `2` : `1`);
        } else {
          let e = r.get(`login_hint`);
          e && (c.login_hint = e);
          let t = r.get(`screen_hint`);
          ((c.screen_hint =
            t === `signup` || t === `login_or_signup` ? t : `login`),
            r.get(`ext-web-mobile-direct-social-login`) === `true` &&
              [`apple`, `google-oauth2`, `windowslive`].includes(i ?? ``) &&
              (c[`ext-web-mobile-direct-social-login`] = `true`));
        }
        let g = new URL(
          o ??
            (a === `sso`
              ? D(r.get(`next`))
              : D(null, r.get(`callback_path`), `auth-server`)),
        );
        if (
          (a === `sso` && l.hash && (g.hash = l.hash),
          a === `sso` && h.current !== l.key)
        ) {
          h.current = l.key;
          let e = I(g) ?? `none`;
          (F(s, v, e), await s.get(x).flush(1e3).catch(ie));
        }
        let _ = await N(g.toString(), c, n, a, o == null ? void 0 : re);
        return (
          _.ok &&
            !n.aborted &&
            A(
              !f &&
                u == null &&
                g.origin === window.location.origin &&
                d(m, g.pathname) != null
                ? v
                : null,
            ),
          _
        );
      }),
      (n[10] = u),
      (n[11] = v),
      (n[12] = o),
      (n[13] = a),
      (n[14] = p),
      (n[15] = f),
      (n[16] = l.hash),
      (n[17] = l.key),
      (n[18] = l.search),
      (n[19] = m),
      (n[20] = s),
      (n[21] = T))
    : (T = n[21]);
  let E;
  n[22] !== C || n[23] !== T
    ? ((E = {
        queryKey: C,
        queryFn: T,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[22] = C),
      (n[23] = T),
      (n[24] = E))
    : (E = n[24]);
  let { data: O, isError: k, isFetching: j, refetch: M } = g(E),
    P = j || (O == null && !k),
    L;
  n[25] === M
    ? (L = n[26])
    : ((L = () => {
        M({ cancelRefetch: !1 });
      }),
      (n[25] = M),
      (n[26] = L));
  let z;
  return (
    n[27] !== O || n[28] !== P || n[29] !== L
      ? ((z = (0, Q.jsx)(V, { result: O, pending: P, onRetry: L })),
        (n[27] = O),
        (n[28] = P),
        (n[29] = L),
        (n[30] = z))
      : (z = n[30]),
    z
  );
}
function re() {
  return y() == null && !o();
}
function ie() {}
var Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((Y = C()),
      T(),
      (X = l()),
      v(),
      (Z = h()),
      f(),
      c(),
      s(),
      m(),
      u(),
      p(),
      a(),
      B(),
      z(),
      U(),
      L(),
      O(),
      P(),
      (Q = _()));
  }))();
}
export { $ as n, W as t };
//# sourceMappingURL=login-handoff-page-9e2a297a0bda.js.map
