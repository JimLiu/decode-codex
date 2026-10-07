import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B5t as n,
  Bjt as r,
  Bvt as i,
  Ejt as a,
  FG as o,
  GJt as s,
  Gvt as c,
  KJt as l,
  PG as u,
  Pkt as d,
  QJt as f,
  VAt as p,
  Vjt as m,
  Y5t as h,
  ZJt as g,
  ZRt as _,
  cNt as v,
  cfn as y,
  dYt as ee,
  eln as b,
  f7t as x,
  jkt as te,
  kjt as ne,
  m7t as re,
  n7t as ie,
  s7t as S,
  sNt as ae,
  sfn as C,
  uYt as w,
  zkt as T,
} from "./app-shared-122c56612a72.js";
import { n as E, t as D } from "./session-e9f705bab8a2.js";
import { r as O, t as k } from "./login-analytics-26eda34b7181.js";
import { n as A, t as j } from "./auth-session-cookie-f5a68a4e1bfd.js";
import { n as M, t as N } from "./auth-handoff-page-ff09f68112ae.js";
import {
  a as P,
  c as F,
  i as I,
  l as L,
  r as R,
  s as z,
} from "./chatgpt_account-601c16ad3a65.js";
import {
  a as B,
  i as V,
  n as H,
  o as U,
  r as oe,
  s as W,
  t as G,
} from "./view-a98a05eef3fc.js";
function K(e) {
  let t = (0, J.c)(4),
    { code: r } = S(),
    { accountId: i, userId: a } = o(),
    s;
  return (
    t[0] !== i || t[1] !== r || t[2] !== a
      ? ((s = r
          ? (0, Z.jsx)(
              q,
              { code: r, accountId: i, userId: a },
              `${r}:${i}:${a}`,
            )
          : (0, Z.jsx)(n, { to: `/`, replace: !0 })),
        (t[0] = i),
        (t[1] = r),
        (t[2] = a),
        (t[3] = s))
      : (s = t[3]),
    s
  );
}
function q(e) {
  let a = (0, J.c)(58),
    { code: o, accountId: c, userId: l } = e,
    u = re(s),
    d = ie(),
    p;
  a[0] !== c || a[1] !== o || a[2] !== d.hash || a[3] !== d.search || a[4] !== l
    ? ((p = [`whatsapp-account-link`, o, c, l, d.search, d.hash]),
      (a[0] = c),
      (a[1] = o),
      (a[2] = d.hash),
      (a[3] = d.search),
      (a[4] = l),
      (a[5] = p))
    : (p = a[5]);
  let m;
  a[6] !== o ||
  a[7] !== d.hash ||
  a[8] !== d.pathname ||
  a[9] !== d.search ||
  a[10] !== u
    ? ((m = async (e) => {
        let { signal: n } = e,
          a = U(o);
        if (!a) return { state: `redirect`, to: B(`invalid_proof`, null) };
        let s = await T(),
          c;
        try {
          c = await i.safePost(`/ai/account_linking/pre_check`, {
            requestBody: a,
            signal: n,
            retry: !1,
            isExpectedError: le,
          });
        } catch (e) {
          let t = e;
          c = {
            success: !1,
            error_code:
              t instanceof ne &&
              t.message.includes(
                `Provided authentication token is expired. Please try signing in again.`,
              )
                ? `user_session_expired`
                : null,
          };
        }
        n.throwIfAborted();
        let l = new URL(d.pathname + d.search + d.hash, window.location.origin);
        if (c.entity_id && !l.searchParams.has(`wid`))
          return (
            l.searchParams.set(`wid`, c.entity_id),
            { state: `redirect`, to: l.pathname + l.search + l.hash }
          );
        if (!c.success && c.error_code !== `user_session_expired`)
          return { state: `redirect`, to: B(c.error_code, c.entity_id) };
        if (!s || c.error_code === `user_session_expired`) {
          let e = (0, Y.getCookie)(`oai-asli`),
            i = typeof e == `string` && e !== `` ? e : crypto.randomUUID();
          (A(i), t(u, z, {}), await k(u), n.throwIfAborted());
          let a = await E(
            l.toString(),
            {
              "ext-whatsapp-al-flow": `true`,
              "ext-oai-did": r(),
              auth_session_logging_id: i,
              screen_hint: ae().auth.accountLinkScreenHint ?? `signup`,
            },
            n,
          );
          return (n.throwIfAborted(), { state: `authenticate`, result: a });
        }
        return {
          state: `confirm`,
          ...a,
          entityId: c.entity_id,
          accountId: s.accountId,
          userId: s.userId,
        };
      }),
      (a[6] = o),
      (a[7] = d.hash),
      (a[8] = d.pathname),
      (a[9] = d.search),
      (a[10] = u),
      (a[11] = m))
    : (m = a[11]);
  let h;
  a[12] !== p || a[13] !== m
    ? ((h = {
        queryKey: p,
        queryFn: m,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (a[12] = p),
      (a[13] = m),
      (a[14] = h))
    : (h = a[14]);
  let { data: g, isError: _, isFetching: v, refetch: y } = ee(h),
    b;
  a[15] === g
    ? (b = a[16])
    : ((b = {
        mutationFn: async () => {
          let e = te();
          if (
            g?.state !== `confirm` ||
            e?.accountId == null ||
            e.userId == null ||
            e.accountId !== g.accountId ||
            e.userId !== g.userId
          )
            return { success: !1, error_code: `user_session_expired` };
          try {
            return await i.safePost(`/ai/account_linking`, {
              requestBody: { proof: g.proof, identifier: g.identifier },
              expectedIdentity: { accountId: e.accountId, userId: e.userId },
              retry: !1,
              isExpectedError: ce,
            });
          } catch {
            return { success: !1, error_code: null };
          }
        },
        retry: !1,
      }),
      (a[15] = g),
      (a[16] = b));
  let { mutate: x, data: S, isPending: C } = f(b),
    w;
  a[17] === u
    ? (w = a[18])
    : ((w = () => {
        t(u, F, {});
      }),
      (a[17] = u),
      (a[18] = w));
  let D = (0, X.useEffectEvent)(w),
    O;
  a[19] !== D || a[20] !== S?.success
    ? ((O = () => {
        if (!S?.success) return;
        D();
        let e = setTimeout(se, 2e3);
        return () => clearTimeout(e);
      }),
      (a[19] = D),
      (a[20] = S?.success),
      (a[21] = O))
    : (O = a[21]);
  let j = S?.success,
    M;
  (a[22] === j ? (M = a[23]) : ((M = [j]), (a[22] = j), (a[23] = M)),
    (0, X.useEffect)(O, M));
  let L = g?.state === `confirm` && S == null && !_,
    V;
  a[24] === u
    ? (V = a[25])
    : ((V = () => {
        t(u, P, {});
      }),
      (a[24] = u),
      (a[25] = V));
  let H = (0, X.useEffectEvent)(V),
    W;
  a[26] !== H || a[27] !== L
    ? ((W = () => {
        L && H();
      }),
      (a[26] = H),
      (a[27] = L),
      (a[28] = W))
    : (W = a[28]);
  let K;
  if (
    (a[29] === L ? (K = a[30]) : ((K = [L]), (a[29] = L), (a[30] = K)),
    (0, X.useEffect)(W, K),
    g?.state === `redirect` || _)
  ) {
    let e;
    a[31] === g
      ? (e = a[32])
      : ((e = g?.state === `redirect` ? g.to : B(null, null)),
        (a[31] = g),
        (a[32] = e));
    let t;
    return (
      a[33] === e
        ? (t = a[34])
        : ((t = (0, Z.jsx)(n, { to: e, replace: !0 })),
          (a[33] = e),
          (a[34] = t)),
      t
    );
  }
  if (g?.state === `authenticate`) {
    let e;
    a[35] === y
      ? (e = a[36])
      : ((e = () => {
          y({ cancelRefetch: !1 });
        }),
        (a[35] = y),
        (a[36] = e));
    let t;
    return (
      a[37] !== g.result || a[38] !== v || a[39] !== e
        ? ((t = (0, Z.jsx)(N, { result: g.result, pending: v, onRetry: e })),
          (a[37] = g.result),
          (a[38] = v),
          (a[39] = e),
          (a[40] = t))
        : (t = a[40]),
      t
    );
  }
  if (S?.success) {
    let e;
    return (
      a[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(G, { state: `success` })), (a[41] = e))
        : (e = a[41]),
      e
    );
  }
  if (S) {
    let e = g?.state === `confirm` ? g.entityId : null,
      t;
    a[42] !== S.error_code || a[43] !== e
      ? ((t = B(S.error_code, e)),
        (a[42] = S.error_code),
        (a[43] = e),
        (a[44] = t))
      : (t = a[44]);
    let r;
    return (
      a[45] === t
        ? (r = a[46])
        : ((r = (0, Z.jsx)(n, { to: t, replace: !0 })),
          (a[45] = t),
          (a[46] = r)),
      r
    );
  }
  if (g?.state !== `confirm`) {
    let e;
    return (
      a[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(G, { state: `loading` })), (a[47] = e))
        : (e = a[47]),
      e
    );
  }
  let q;
  a[48] !== x || a[49] !== u
    ? ((q = () => {
        (t(u, R, {}), x());
      }),
      (a[48] = x),
      (a[49] = u),
      (a[50] = q))
    : (q = a[50]);
  let Q;
  a[51] === u
    ? (Q = a[52])
    : ((Q = () => {
        (t(u, I, {}), (window.location.href = oe));
      }),
      (a[51] = u),
      (a[52] = Q));
  let $;
  return (
    a[53] !== g.identifier || a[54] !== C || a[55] !== q || a[56] !== Q
      ? (($ = (0, Z.jsx)(G, {
          state: `confirm`,
          phoneNumber: g.identifier,
          pending: C,
          onAllow: q,
          onCancel: Q,
        })),
        (a[53] = g.identifier),
        (a[54] = C),
        (a[55] = q),
        (a[56] = Q),
        (a[57] = $))
      : ($ = a[57]),
    $
  );
}
function se() {
  window.location.href = V;
}
function ce() {
  return !0;
}
function le() {
  return !0;
}
var J, Y, X, Z;
function Q() {
  return (Q = e(() => {
    ((J = C()),
      L(),
      g(),
      w(),
      (Y = p()),
      x(),
      (X = y()),
      h(),
      d(),
      u(),
      c(),
      v(),
      m(),
      _(),
      l(),
      M(),
      j(),
      O(),
      D(),
      a(),
      W(),
      H(),
      (Z = b()));
  }))();
}
Q();
export { K as WhatsAppAccountLinkPage };
//# sourceMappingURL=link-page-47a4870817ee.js.map
