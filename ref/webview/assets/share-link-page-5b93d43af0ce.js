import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B5t as n,
  Bvt as r,
  Ejt as i,
  FE as a,
  FG as o,
  GJt as s,
  Gvt as c,
  HMt as l,
  Hdn as u,
  IE as d,
  KJt as f,
  KMt as p,
  ME as m,
  Nin as h,
  Oin as g,
  PE as _,
  PG as v,
  Rdn as y,
  Wdn as b,
  Y5t as x,
  ZRt as S,
  dYt as ee,
  eln as C,
  f7t as w,
  i7t as te,
  kjt as T,
  lY as E,
  m7t as D,
  s7t as ne,
  sfn as O,
  uYt as k,
  udn as A,
} from "./app-shared-122c56612a72.js";
import {
  Mqt as j,
  eyn as M,
  jqt as N,
  tyn as P,
} from "./app-initial-69cd8dbddec5.js";
var F;
function I() {
  return (I = e(() => {
    F = { $type: `protobuf_analytics_events.v1.ChatgptReferralLinkPageEvent` };
  }))();
}
function L(e) {
  let t = (0, R.c)(7),
    { linkId: n } = e,
    r,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, z.jsx)(`h1`, {
        children: (0, z.jsx)(h, {
          id: `chatgpt.referrals.share_link.sign_in.title`,
          defaultMessage: `Accept this referral`,
          description: `Heading asking the recipient to sign in with ChatGPT before claiming a referral`,
        }),
      })),
      (i = (0, z.jsx)(h, {
        id: `chatgpt.referrals.share_link.sign_in.description`,
        defaultMessage: `Sign in with ChatGPT to accept this referral`,
        description: `Explains that a ChatGPT account is required to claim a referral link`,
      })),
      (t[0] = r),
      (t[1] = i))
    : ((r = t[0]), (i = t[1]));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (e) => {
        P({
          event: e,
          href: `https://chatgpt.com/auth/login?${new URLSearchParams({ next: `/refer/${encodeURIComponent(n)}` })}`,
          initiator: `open_in_browser_bridge`,
          openTarget: `external-browser`,
        });
      }),
      (t[2] = n),
      (t[3] = a));
  let o;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, z.jsx)(h, {
        id: `chatgpt.referrals.share_link.sign_in.button`,
        defaultMessage: `Sign in with ChatGPT`,
        description: `Opens ChatGPT sign-in in a browser, then returns to this referral link`,
      })),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] === a
      ? (s = t[6])
      : ((s = (0, z.jsx)(N, {
          layout: `page`,
          title: r,
          description: i,
          actions: (0, z.jsx)(m, { color: `primary`, onClick: a, children: o }),
        })),
        (t[5] = a),
        (t[6] = s)),
    s
  );
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = O()), g(), _(), M(), j(), (z = C()));
  }))();
}
function re(e) {
  let t = (0, V.c)(9),
    { message: n, onGoHome: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, H.jsx)(`h1`, {
        children: (0, H.jsx)(h, {
          id: `chatgpt.referrals.share_link.unavailable.title`,
          defaultMessage: `Referral unavailable`,
          description: `Status heading shown when a ChatGPT referral link cannot be claimed`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === n
    ? (a = t[2])
    : ((a =
        n ??
        (0, H.jsx)(h, {
          id: `chatgpt.referrals.share_link.unavailable.description`,
          defaultMessage: `This referral link is invalid or no longer available`,
          description: `Error shown when a ChatGPT referral link cannot be claimed`,
        })),
      (t[1] = n),
      (t[2] = a));
  let o;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, H.jsx)(h, {
        id: `chatgpt.referrals.share_link.unavailable.home_button`,
        defaultMessage: `Go to ChatGPT`,
        description: `Button that returns to ChatGPT after a referral link cannot be claimed`,
      })),
      (t[3] = o))
    : (o = t[3]);
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s = (0, H.jsx)(m, { color: `primary`, onClick: r, children: o })),
      (t[4] = r),
      (t[5] = s));
  let c;
  return (
    t[6] !== a || t[7] !== s
      ? ((c = (0, H.jsx)(N, {
          layout: `page`,
          title: i,
          description: a,
          actions: s,
        })),
        (t[6] = a),
        (t[7] = s),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = O()), g(), _(), j(), (H = C()));
  }))();
}
function W() {
  let e = (0, J.c)(24),
    i = D(s),
    { linkId: c } = ne(),
    l;
  e[0] === c ? (l = e[1]) : ((l = Z.safeParse(c)), (e[0] = c), (e[1] = l));
  let u = l,
    {
      userId: d,
      accountId: f,
      authMethod: m,
      hasChatGptToken: h,
      isLoading: g,
    } = o(),
    _ = m === `chatgpt` || m === `chatgptAuthTokens`,
    v = !g && _ && h === !0 && d != null && f != null,
    { client: y } = p(),
    b = te(),
    x;
  e[2] !== f || e[3] !== c || e[4] !== d
    ? ((x = [`chatgpt-referral-link-claim`, d, f, c]),
      (e[2] = f),
      (e[3] = c),
      (e[4] = d),
      (e[5] = x))
    : (x = e[5]);
  let S = c != null && v,
    C;
  e[6] !== y || e[7] !== u || e[8] !== i
    ? ((C = async (e) => {
        let { signal: n } = e;
        if (!u.success) return { status: `error`, message: void 0 };
        let a = y.getContext().user.country?.toLowerCase(),
          o = {
            programId: `chatgpt_referral_consumer_free`,
            deviceType: E() ? `mobile` : `desktop`,
            country: a,
          };
        t(i, F, { ...o, action: `shown` });
        try {
          return (
            await r.safePost(`/referrals/link/{link_id}/claim`, {
              parameters: { path: { link_id: encodeURIComponent(u.data) } },
              signal: n,
              isExpectedError: G,
            }),
            n.aborted || t(i, F, { ...o, action: `claim_succeeded` }),
            { status: `claimed` }
          );
        } catch (e) {
          let r = e;
          return (
            n.aborted ||
              t(i, F, {
                ...o,
                action: `backend_error`,
                errorType: r instanceof T ? `request_error` : `unknown_error`,
                errorReason: q(r),
              }),
            { status: `error`, message: K(r) }
          );
        }
      }),
      (e[6] = y),
      (e[7] = u),
      (e[8] = i),
      (e[9] = C))
    : (C = e[9]);
  let w;
  e[10] !== x || e[11] !== S || e[12] !== C
    ? ((w = {
        queryKey: x,
        enabled: S,
        queryFn: C,
        staleTime: 0,
        gcTime: 0,
        retry: !1,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (e[10] = x),
      (e[11] = S),
      (e[12] = C),
      (e[13] = w))
    : (w = e[13]);
  let { data: O, isPending: k, isFetching: A } = ee(w);
  if (g || (_ && h == null)) {
    let t;
    return (
      e[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(N, { layout: `page`, title: (0, Y.jsx)(a, {}) })),
          (e[14] = t))
        : (t = e[14]),
      t
    );
  }
  if (!v && u.success) {
    let t;
    return (
      e[15] === u.data
        ? (t = e[16])
        : ((t = (0, Y.jsx)(L, { linkId: u.data })),
          (e[15] = u.data),
          (e[16] = t)),
      t
    );
  }
  if (v && c != null && (k || A)) {
    let t;
    return (
      e[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(N, { layout: `page`, title: (0, Y.jsx)(a, {}) })),
          (e[17] = t))
        : (t = e[17]),
      t
    );
  }
  if (O?.status === `claimed`) {
    let t;
    return (
      e[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Y.jsx)(n, { to: `/`, replace: !0 })), (e[18] = t))
        : (t = e[18]),
      t
    );
  }
  let j = O?.status === `error` ? O.message : void 0,
    M;
  e[19] === b
    ? (M = e[20])
    : ((M = () => void b(`/`)), (e[19] = b), (e[20] = M));
  let P;
  return (
    e[21] !== j || e[22] !== M
      ? ((P = (0, Y.jsx)(re, { message: j, onGoHome: M })),
        (e[21] = j),
        (e[22] = M),
        (e[23] = P))
      : (P = e[23]),
    P
  );
}
function G() {
  return !0;
}
function K(e) {
  if (!(!(e instanceof T) || (e.status !== 403 && e.status !== 409)))
    try {
      let t = X.safeParse(JSON.parse(e.message));
      return t.success
        ? typeof t.data.detail == `string`
          ? t.data.detail
          : t.data.detail.message
        : void 0;
    } catch {
      return;
    }
}
function q(e) {
  if (!(e instanceof T)) return `unknown_error`;
  if (e.errorKind === `network`) return `transport_error`;
  if (e.errorCode != null && Q.has(e.errorCode)) return e.errorCode;
  switch (e.status) {
    case 404:
      return `link_not_found`;
    case 403:
      return `forbidden`;
    case 409:
      return `conflict`;
    default:
      return e.status >= 500 ? `server_error` : `unclassified_request_error`;
  }
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = O()),
      I(),
      k(),
      w(),
      x(),
      A(),
      v(),
      c(),
      j(),
      d(),
      S(),
      f(),
      l(),
      i(),
      B(),
      U(),
      (Y = C()),
      (X = y({ detail: b([u(), y({ message: u().optional() })]) })),
      (Z = u().regex(/^[a-zA-Z0-9_-]+$/)),
      (Q = new Set([
        `active_referral_exists`,
        `email_required`,
        `link_not_found`,
        `new_account_required`,
        `program_unavailable`,
        `recipient_unavailable`,
        `reward_capacity_reached`,
        `self_referral`,
      ])));
  }))();
}
$();
export { W as ReferralShareLinkPage };
//# sourceMappingURL=share-link-page-5b93d43af0ce.js.map
