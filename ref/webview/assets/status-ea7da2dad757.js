import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  CEt as r,
  DEt as i,
  GJt as a,
  Gjt as o,
  Hdn as s,
  KJt as c,
  LE as l,
  Ldn as u,
  Lun as ee,
  Mo as te,
  Ndn as ne,
  Nin as re,
  Oin as ie,
  P7t as d,
  QMt as f,
  RE as p,
  Rdn as m,
  Wjt as h,
  _7t as ae,
  a_ as oe,
  ckt as g,
  eln as se,
  f7t as _,
  gtt as ce,
  i9 as v,
  i_ as le,
  ikt as y,
  jo as b,
  k7t as x,
  kEt as S,
  mkt as C,
  o_ as w,
  r9 as T,
  r_ as E,
  sfn as D,
  udn as O,
  vtt as k,
  x6 as A,
} from "./app-shared-122c56612a72.js";
import {
  F6 as j,
  L6 as M,
  QMn as N,
  aNn as P,
  cNn as F,
  eS as ue,
  fA as I,
  nS as L,
  oq as R,
  pA as z,
  rS as B,
  sq as V,
  tS as H,
} from "./app-initial-69cd8dbddec5.js";
var U;
function W() {
  return (W = e(() => {
    (_(),
      C(),
      L(),
      ue(),
      V(),
      c(),
      o(),
      I(),
      (U = x(a, (e, { get: t, scope: n }) => {
        let r = t(y),
          i = t(g);
        return {
          queryKey: [R, i, r, e],
          queryFn: async ({ signal: t }) => {
            let a = () => {
              t.throwIfAborted();
              let a = z(n.get, e.account.hostId, {
                provider: `gitlab`,
                pullRequest: e.pullRequest,
              });
              if (
                r == null ||
                i == null ||
                r !== n.get(y) ||
                i !== n.get(g) ||
                a.status !== `ready` ||
                a.provider !== `gitlab` ||
                a.account.hostId !== e.account.hostId ||
                a.account.hostname !== e.account.hostname ||
                a.account.connectorId !== e.account.connectorId ||
                a.account.accountLinkId !== e.account.accountLinkId
              )
                throw Error(`The selected Code Review account changed`);
            };
            a();
            let o = await B(n, e, t);
            if ((a(), o == null)) return `unavailable`;
            if (o.state === `closed` || o.state === `merged`) return o.state;
            if (o.isDraft) return `draft`;
            let s = await H(n, { ...e, source: `pull_requests_page` }, t);
            if ((a(), Array.isArray(s) || s.isPartial)) return `unavailable`;
            switch (s.reviewStatus) {
              case `approved`:
              case `changes_requested`:
                return s.reviewStatus;
              case `none`:
              case `review_required`:
                return `open`;
            }
          },
          retry: !1,
          staleTime: h.ONE_MINUTE,
          refetchOnMount: !0,
          refetchOnWindowFocus: !0,
          refetchInterval: (e) =>
            e.state.data === `closed`
              ? h.FIVE_MINUTES
              : e.state.data !== `merged` && h.ONE_MINUTE,
          refetchIntervalInBackground: !1,
        };
      })));
  }))();
}
function de(e, t, n, r) {
  let i = r == null ? null : M(r);
  if (i != null && !(0, G.default)(i.pullRequest, n)) return `unavailable`;
  let a = i?.provider;
  if (
    (a == null && n.hostname === `gitlab.com`
      ? (a = `gitlab`)
      : a == null &&
        (n.hostname === `github.com` ||
          n.hostname.endsWith(`.github.com`) ||
          n.hostname.endsWith(`.ghe.com`)) &&
        (a = `github`),
    a == null)
  )
    return `unavailable`;
  let o = z(e, t, { provider: a, pullRequest: n });
  if (o.status !== `ready`) return o.status;
  switch (o.provider) {
    case `github`:
      return fe(e, n);
    case `gitlab`: {
      let t = e(U, { account: o.account, pullRequest: n });
      return t.data ?? (t.error == null ? `loading` : `unavailable`);
    }
  }
}
function fe(e, t) {
  if (!e(n, `223049465`)) return `unavailable`;
  let r = e(N, { hostname: t.hostname }),
    i = r.data?.currentUser;
  if (i?.status === `error`) return `unavailable`;
  if (i?.status !== `success`)
    return r.error == null ? `loading` : `unavailable`;
  let a = { account: i.account, pullRequest: t },
    o = e(P[`gh-pr-summary`], a),
    s = o.data;
  if (s == null) return o.error == null ? `loading` : `unavailable`;
  if (s.status !== `success`) return `unavailable`;
  if (s.state !== `open`) return s.state;
  if (s.isDraft) return `draft`;
  if (s.isInMergeQueue) return `queued`;
  let c = e(P[`gh-pr-reviews`], a);
  if (c.data?.status !== `success` || c.data.isPartial)
    return c.data == null && c.error == null ? `loading` : `unavailable`;
  let l = c.data.reviewStatus;
  return l === `approved` || l === `changes_requested`
    ? l
    : l === `review_required`
      ? `open`
      : `unavailable`;
}
var G;
function K() {
  return (K = e(() => {
    ((G = t(ee(), 1)), f(), F(), j(), I(), W());
  }))();
}
var q, J;
function Y() {
  return (Y = e(() => {
    (_(),
      O(),
      c(),
      r(),
      K(),
      (q = m({
        initialView: ne(`pull_request`),
        pullRequest: m({
          hostname: s().min(1),
          owner: s().min(1),
          repository: s().min(1),
          number: u().int().positive(),
        }),
      })),
      (J = d(a, ({ hostId: e, toolArguments: t, url: n }, { get: r }) => {
        let a = q.safeParse(t);
        return a.success
          ? !r(S) && !r(i)
            ? `loading`
            : de(r, e, a.data.pullRequest, n)
          : null;
      })));
  }))();
}
function X(e) {
  let t = (0, Z.c)(14),
    { hostId: n, toolArguments: r, url: i, label: a } = e,
    o = a !== void 0 && a,
    s;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((s = { hostId: n, toolArguments: r, url: i }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = s))
    : (s = t[3]);
  let c = ae(J, s);
  if (o) {
    let e;
    return (
      t[4] === c
        ? (e = t[5])
        : ((e =
            c == null
              ? null
              : (0, Q.jsx)(re, {
                  id: `codeReview.tab.status`,
                  defaultMessage: `{state, select, queued {Queued} approved {Approved} changes_requested {Changes requested} merged {Merged} closed {Closed} draft {Draft} loading {Loading PR status…} unavailable {PR status unavailable} other {Open}}`,
                  description: `Status in a Code Review pull request tab tooltip and its accessible description. Approved means the review decision is approved, not necessarily ready to merge. Queued means the pull request is in the GitHub merge queue. State is a status key.`,
                  values: { state: c },
                })),
          (t[4] = c),
          (t[5] = e)),
      e
    );
  }
  switch (c) {
    case `queued`: {
      let e;
      return (
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(A, { className: `text-yellow` })), (t[6] = e))
          : (e = t[6]),
        e
      );
    }
    case `approved`: {
      let e;
      return (
        t[7] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, { asset: b, className: `text-green` })),
            (t[7] = e))
          : (e = t[7]),
        e
      );
    }
    case `changes_requested`: {
      let e;
      return (
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(ce, { className: `text-red` })), (t[8] = e))
          : (e = t[8]),
        e
      );
    }
    case `merged`: {
      let e;
      return (
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(T, { className: `text-purple` })), (t[9] = e))
          : (e = t[9]),
        e
      );
    }
    case `closed`: {
      let e;
      return (
        t[10] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, { asset: w, className: `text-red` })),
            (t[10] = e))
          : (e = t[10]),
        e
      );
    }
    case `draft`: {
      let e;
      return (
        t[11] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(l, { asset: le, className: `text-secondary` })),
            (t[11] = e))
          : (e = t[11]),
        e
      );
    }
    case `open`: {
      let e;
      return (
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(v, { className: `text-secondary` })), (t[12] = e))
          : (e = t[12]),
        e
      );
    }
    case null:
    case `loading`:
    case `unavailable`: {
      let e;
      return (
        t[13] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Q.jsx)(v, {})), (t[13] = e))
          : (e = t[13]),
        e
      );
    }
  }
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = D()), te(), oe(), E(), _(), ie(), p(), k(), Y(), (Q = se()));
  }))();
}
$();
export { X as CodeReviewTabStatus };
//# sourceMappingURL=status-ea7da2dad757.js.map
