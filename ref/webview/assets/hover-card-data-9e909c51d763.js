import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as n,
  Dqt as r,
  E$t as i,
  G1t as a,
  Lun as o,
  M$ as s,
  P$ as c,
  P7t as l,
  Syt as u,
  _7t as d,
  f7t as f,
  kqt as p,
  sfn as m,
  vYt as h,
  vyt as g,
} from "./app-shared-122c56612a72.js";
import {
  $Jt as _,
  DK as v,
  EK as y,
  GJt as b,
  Ggn as x,
  HJt as S,
  KJt as C,
  LJt as w,
  PJt as T,
  QJt as E,
  UJt as D,
  e_n as O,
  ecn as k,
  qgn as A,
  tcn as j,
} from "./app-initial-69cd8dbddec5.js";
var M, N;
function P() {
  return (P = e(() => {
    ((M = t(o(), 1)),
      f(),
      h(),
      j(),
      b(),
      S(),
      E(),
      c(),
      x(),
      p(),
      g(),
      w(),
      (N = l(
        n,
        (
          { conversationId: e, hostId: t, pullRequest: n },
          { get: o, scope: c },
        ) => {
          let l = u(n.hostname);
          if (l !== `github.com`) {
            if (s(c.value) !== e) return { kind: `unavailable` };
            let n = o(A);
            if (n == null || o(O) !== t) return { kind: `unavailable` };
            let r = o(k, {
              params: { dirs: [n], hostId: t },
              source: `pull_requests_page`,
            });
            if (r.isPending) return { kind: `loading` };
            let a = r.data?.origins.find((e) => e.dir === n)?.originUrl;
            if (u(i(a ?? ``)?.host ?? ``) !== l) return { kind: `unavailable` };
          }
          let d = l === `github.com` && a(t) ? r : t,
            f = o(_, {
              cwd: null,
              hostId: d,
              operation: `detail`,
              operationSource: `pull_requests_page`,
              repository: { host: l, owner: n.owner, repo: n.repository },
            });
          if (f.source === `loading` || f.source === `unavailable`)
            return { kind: f.source };
          let p = o(T, {
            hostId: d,
            hostname: l,
            provider: f.source,
            source: `pull_requests_page`,
          });
          if (p.data?.status !== `success`)
            return { kind: p.isPending ? `loading` : `unavailable` };
          let m = {
              request: { account: p.data.account, pullRequest: n },
              provider: f.source,
              source: `pull_requests_page`,
              isFallback: f.isFallback,
            },
            h = o(C, m),
            g = o(D, m);
          if (h.data?.status !== `success`)
            return { kind: h.isPending ? `loading` : `unavailable` };
          let b = g.data?.status === `success` ? g.data : null,
            x = b != null && b.headRevision === h.data.headRevision,
            S = y(h.data);
          return {
            kind: `ready`,
            title: h.data.title,
            status: S,
            visualState:
              S == null
                ? null
                : v({
                    status: S,
                    canMerge: h.data.canMerge,
                    ciStatus: h.data.ciStatus,
                    hasMergeConflicts: h.data.mergeBlocker === `conflicts`,
                  }),
            authorLogin: b?.authorLogin ?? null,
            authorAvatarUrl: b?.authorAvatarUrl ?? null,
            additions: x ? b.additions : null,
            deletions: x ? b.deletions : null,
            changedFiles: x ? b.changedFiles : null,
          };
        },
        { isEqual: M.default },
      )));
  }))();
}
function F(e) {
  let t = (0, I.c)(7),
    { children: n, conversationId: r, hostId: i, target: a } = e,
    o;
  t[0] !== r || t[1] !== i || t[2] !== a.pullRequest
    ? ((o = { conversationId: r, hostId: i, pullRequest: a.pullRequest }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = a.pullRequest),
      (t[3] = o))
    : (o = t[3]);
  let s = d(N, o),
    c;
  return (
    t[4] !== n || t[5] !== s
      ? ((c = n(s)), (t[4] = n), (t[5] = s), (t[6] = c))
      : (c = t[6]),
    c
  );
}
var I;
function L() {
  return (L = e(() => {
    ((I = m()), f(), P());
  }))();
}
L();
export { F as PullRequestReviewHoverCardData };
//# sourceMappingURL=hover-card-data-9e909c51d763.js.map
