import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as n,
  EJt as r,
  L7t as i,
  Lun as a,
  P$ as o,
  P7t as s,
  W7t as c,
  f7t as l,
  gyt as ee,
  hyt as te,
  kJt as u,
  rJt as ne,
  tJt as re,
  vyt as ie,
} from "./app-shared-122c56612a72.js";
import {
  $Jt as ae,
  LJt as oe,
  QJt as se,
  RJt as ce,
  XJt as d,
  Zut as f,
  nYt as p,
  tYt as m,
  zJt as le,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as h,
  n as ue,
  t as de,
} from "./virtualized-file-diff-line-position-ea3c74ff65e3.js";
import {
  _ as fe,
  h as g,
  n as _,
  t as pe,
  v,
} from "./pull-request-actions-f432cd136d63.js";
import {
  a as y,
  n as me,
} from "./pull-request-revision-queries-9731f46e9594.js";
function b(e, t, n) {
  let r = S(e, t, n);
  r != null && e.set(E, t, r);
}
function x(e, t, n) {
  e.set(D, t, n);
}
function he(e, t, n) {
  e.set(O, t, n);
}
function ge(e, t, n) {
  e.set(k, t, n);
}
function _e(e, t, n, r, i) {
  let a = S(e, t, n);
  if (a == null) return;
  let o = e.get(A, { path: a, request: t }),
    s = fe({ currentComments: o, nextComments: r }),
    c =
      i == null
        ? void 0
        : e
            .get(j, { path: a, request: t })
            .find(
              (n) =>
                e.get(_, { request: t, submissionKey: n }).variables
                  ?.comment === i.previous,
            );
  (e.set(A, { path: a, request: t }, r), ye(e, t, a, r));
  let l = e.get(N, t);
  if (l.data?.status === `success`)
    for (let n of s) {
      let r = n === i?.updated ? c : void 0,
        o = g(r?.revision ?? l.data.headRevision, n),
        s = e.get(j, { path: a, request: t });
      s.some((e) => (0, T.default)(e, o)) ||
        (e.set(j, { path: a, request: t }, [...s, o]), C(e, t, a, o, n));
    }
}
function ve(e, t, n, r) {
  let i = S(e, t, n);
  if (i == null) return;
  let a = e
    .get(A, { path: i, request: t })
    .find((e) => g(r.revision, e).commentKey === r.commentKey);
  if (a == null) {
    w(e, t, i, r);
    return;
  }
  e.get(_, { request: t, submissionKey: r }).isPending || C(e, t, i, r, a);
}
function S(e, t, n) {
  let r = u(n);
  return e.get(F, t).find((e) => e.path === r)?.path ?? null;
}
function ye(e, t, n, r) {
  let i = new Set(r.map((e) => g(``, e).commentKey));
  e.set(
    j,
    { path: n, request: t },
    e
      .get(j, { path: n, request: t })
      .filter(
        (n) =>
          i.has(n.commentKey) ||
          e.get(_, { request: t, submissionKey: n }).isPending,
      ),
  );
}
function C(e, t, n, r, i) {
  let a = () => {
    (e.set(
      A,
      { path: n, request: t },
      e
        .get(A, { path: n, request: t })
        .filter((e) => !(0, T.default)(g(r.revision, e), r)),
    ),
      w(e, t, n, r));
  };
  e.get(_, { request: t, submissionKey: r }).mutate(
    { comment: i, onSuccess: a },
    i.replyToReviewThreadId == null ? void 0 : { onSuccess: a },
  );
}
function w(e, t, n, r) {
  e.set(
    j,
    { path: n, request: t },
    e.get(j, { path: n, request: t }).filter((e) => !(0, T.default)(e, r)),
  );
}
var T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B, V, H, U;
function W() {
  return (W = e(() => {
    ((T = t(a(), 1)),
      l(),
      m(),
      se(),
      o(),
      r(),
      pe(),
      oe(),
      v(),
      me(),
      (E = i(n, (e) => null)),
      (D = i(n, (e) => ``)),
      (O = i(n, (e) => !1)),
      (k = i(n, (e) => 0)),
      (A = i(n, (e) => [], { isEqual: T.default })),
      (j = i(n, (e) => [], { isEqual: T.default })),
      (M = s(n, (e, { get: t }) =>
        t(ce, { request: e, source: `pull_requests_page` }),
      )),
      (N = s(n, (e, { get: t }) => {
        if (`comparison` in e) return t(y, e);
        let n = t(M, e).data?.headRevision ?? null,
          r = t(le, { headRevision: n, request: e }),
          i = t(ae, d(e, `diff`));
        return n != null && i.source === `loading`
          ? { ...r, isLoading: !0 }
          : r;
      })),
      (P = s(n, (e, { get: t }) => {
        let n = t(N, e);
        return n.data?.status === `success` ? p(n.data.unifiedDiff) : void 0;
      })),
      (F = s(
        n,
        (e, { get: t }) =>
          (t(P, e) ?? []).map((e) => {
            let t = u(e.metadata.name);
            return {
              additions: e.additions,
              changeKind: f(e.metadata.type),
              deletions: e.deletions,
              displayPath: t,
              path: t,
            };
          }),
        { isEqual: T.default },
      )),
      (I = s(
        n,
        (e, { get: t }) => {
          let n = t(D, e).trim().toLowerCase(),
            r = t(F, e);
          return n.length === 0
            ? r
            : r.filter((e) => e.displayPath.toLowerCase().includes(n));
        },
        { isEqual: T.default },
      )),
      (L = s(n, (e, { get: t }) => {
        let n = t(E, e),
          r = t(I, e);
        return r.find((e) => e.path === n)?.path ?? r[0]?.path ?? null;
      })),
      (R = s(n, (e, { get: t }) => {
        let n = t(M, e).data;
        if (n == null) return;
        let r = new Map();
        for (let e of n.activityItems)
          e.type === `review_comment` &&
            e.reviewThreadId != null &&
            r.set(e.reviewThreadId, e);
        return r;
      })),
      (z = s(n, ({ request: e, threadId: t }, { get: n }) =>
        t == null ? void 0 : n(R, e)?.get(t),
      )),
      (B = s(
        n,
        ({ path: e, request: t }, { get: n }) => {
          if (`comparison` in t) return;
          let r = u(e),
            i = n(M, t).data;
          if (i == null) return;
          let a = n(R, t),
            o = i.commentAttachments
              .filter((e) => u(e.position.path) === r)
              .map((e) => {
                let t =
                  e.reviewThreadId == null ? void 0 : a?.get(e.reviewThreadId);
                return t == null
                  ? e
                  : { ...e, createdAt: t.createdAt, replies: t.replies };
              }),
            s = new Set(
              o.flatMap((e) =>
                e.reviewThreadId == null ? [] : [e.reviewThreadId],
              ),
            ),
            c = i.activityItems.flatMap((e) => {
              if (
                e.type !== `review_comment` ||
                e.reviewThreadId == null ||
                s.has(e.reviewThreadId) ||
                e.path == null ||
                u(e.path) !== r ||
                e.line == null ||
                e.side == null
              )
                return [];
              let t = [e, ...(e.replies ?? [])];
              return [
                {
                  authorAvatarUrl: e.authorAvatarUrl,
                  authorLogin: e.authorLogin,
                  createdAt: e.createdAt,
                  content: [
                    {
                      content_type: `text`,
                      text: t.map((e) =>
                        e.authorLogin == null
                          ? e.body
                          : `@${e.authorLogin}:\n${e.body}`,
                      ).join(`

`),
                    },
                  ],
                  isResolved: e.isResolved,
                  position: {
                    line: e.line,
                    path: e.path,
                    side: e.side,
                    start_line: e.startLine ?? void 0,
                    start_side: e.startSide ?? void 0,
                  },
                  replies: e.replies,
                  reviewThreadId: e.reviewThreadId,
                  type: `comment`,
                  url: e.url,
                  viewerCanResolve: e.viewerCanResolve,
                  viewerCanUnresolve: e.viewerCanUnresolve,
                },
              ];
            });
          return [...o, ...c];
        },
        { isEqual: T.default },
      )),
      (V = s(
        n,
        (e, { get: t }) =>
          new Map(
            t(F, e).map((n) => [
              n.path,
              (t(B, { path: n.path, request: e }) ?? []).length,
            ]),
          ),
        { isEqual: T.default },
      )),
      (H = s(
        n,
        ({ path: e, request: t }, { get: n }) =>
          new Set(
            n(j, { path: u(e), request: t }).flatMap((e) =>
              n(_, { request: t, submissionKey: e }).isPending
                ? [e.commentKey]
                : [],
            ),
          ),
        { isEqual: T.default },
      )),
      (U = s(
        n,
        ({ path: e, request: t }, { get: n }) =>
          n(j, { path: u(e), request: t }).flatMap((e) => {
            let r = n(_, { request: t, submissionKey: e }).error;
            return r == null ? [] : [{ error: r, submissionKey: e }];
          }),
        { isEqual: T.default },
      )));
  }))();
}
function be(e, t, n) {
  let r = e.get(Q),
    i = r == null ? null : J(e, r);
  i != null && h(i, null);
  let a = { position: n, request: t };
  (e.set(Q, a),
    x(e, t, ``),
    b(e, t, n.path),
    requestAnimationFrame(() => {
      G(e, a, X);
    }));
}
function G(e, t, n) {
  if (e.get(Q) === t) {
    if (!K(e, t)) {
      q(e, t, n);
      return;
    }
    requestAnimationFrame(() => {
      e.get(Q) === t && (K(e, t) || q(e, t, n));
    });
  }
}
function K(e, t) {
  let n = J(e, t);
  if (n == null) return !1;
  n.querySelector(re.reviewFileToggleCollapsed)?.click();
  let { position: r } = t,
    i = de(n, r.line, r.side === `left` ? `deletions` : `additions`),
    a = n.closest(`[data-pull-request-code-scroll]`);
  return i == null || a == null
    ? (n.scrollIntoView({ behavior: `auto`, block: `start` }), !1)
    : (a.scrollTo({
        behavior: `auto`,
        top: Math.max(0, i.top - (a.clientHeight - i.height) / 2),
      }),
      h(n, {
        start: r.line,
        end: r.line,
        side: r.side === `left` ? `deletions` : `additions`,
      }),
      !0);
}
function q(e, t, n) {
  if (n <= 1) {
    e.set(Q, null);
    return;
  }
  window.setTimeout(() => {
    G(e, t, n - 1);
  }, Z);
}
function J(e, { position: t, request: n }) {
  let r = u(t.path),
    i = e
      .get(P, n)
      ?.find(
        (e) =>
          u(e.metadata.name) === r || (t.side === `left` && u(e.oldPath) === r),
      ),
    a = i == null ? r : u(i.metadata.name);
  return (b(e, n, a), document.getElementById(Y(e, n, a)));
}
function Y(e, t, n) {
  return `pull-request-file-${encodeURIComponent(JSON.stringify([e.value.pathname, te(t.account), ee(t.pullRequest), ...(`comparison` in t ? [t.comparison.baseRevision, t.comparison.headRevision] : []), n]))}`;
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    (l(),
      ne(),
      ue(),
      o(),
      r(),
      ie(),
      W(),
      (X = 200),
      (Z = 50),
      (Q = c(n, null)));
  }))();
}
export {
  _e as C,
  he as S,
  I as _,
  V as a,
  b,
  D as c,
  B as d,
  L as f,
  H as g,
  U as h,
  W as i,
  O as l,
  k as m,
  $ as n,
  N as o,
  z as p,
  be as r,
  A as s,
  Y as t,
  P as u,
  ve as v,
  x,
  ge as y,
};
//# sourceMappingURL=pull-request-code-review-navigation-ff70a8a1db12.js.map
