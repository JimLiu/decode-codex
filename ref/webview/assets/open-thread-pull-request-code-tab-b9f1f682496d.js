const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./pull-request-revision-tab-ab5ad96be2fc.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./pull-request-revision-queries-9731f46e9594.js",
      "./full-content-metadata-3a7ebc655ccd.js",
      "./pull-request-code-review-navigation-ff70a8a1db12.js",
      "./virtualized-file-diff-line-position-ea3c74ff65e3.js",
      "./pull-request-actions-f432cd136d63.js",
      "./pull-request-code-review-493cc3694b88.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./codex-diff-css-4ba7916df144.js",
      "./diff-source-b412b1d28bba.js",
      "./highlight-selectors-8282d4c61f8a.js",
      "./scroll-to-match-f4e09d76da2c.js",
      "./pull-request-readonly-comment-171adbb4c41f.js",
      "./file-diff-e453bdb9267b.js",
      "./file-diff-presentation-eaabd748f5f2.js",
      "./register-pierre-themes-c8b5f9a9419a.js",
      "./diff-comment-card-a726a989d0e5.js",
      "./diff-comment-card-4f973c2b090e.css",
      "./pull-request-comment-61ee9eebcae7.js",
      "./pull-request-detail-model-96f9ca58cc1d.js",
      "./arrow-curved-right-64c583e22ef6.js",
      "./review-file-tree-pane-e3f6f37fad7b.js",
      "./base-file-tree-596f105cb90d.js",
      "./use-target-apps-5013b9db96d7.js",
      "./codex-analytics-attribution-38415e08a301.js",
      "./escape-dd93ffb4780a.js",
      "./review-preferences-model-fd4fc45b7ade.js",
      "./code-diff-240812c87d8e.js",
      "./use-diff-annotations-28f7c73be344.js",
      "./row-62ae68b0e58e.js",
      "./use-code-diff-context-menu-5d7079078956.js",
      "./use-binary-preview-source-2470e488a4ae.js",
      "./surface-741f49179d52.js",
      "./undo-49087e8dc6b7.js",
      "./split-view-34e9cb369d22.js",
      "./pull-request-error-description-f145650b30a0.js",
      "./revision-review-unavailable-message-38adfb09dc4d.js",
      "./registered-b421cc697db1.js",
      "./pull-request-status-label-dc742d3ef8f6.js",
      "./pull-request-checks-summary-76b4694f0fd8.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BPt as n,
  Qun as r,
  Syt as i,
  TE as a,
  byt as o,
  cfn as s,
  e9 as c,
  eln as l,
  myt as u,
  sfn as d,
  vtt as f,
  vyt as p,
  wE as m,
  zPt as h,
} from "./app-shared-122c56612a72.js";
import {
  Gin as g,
  Ian as _,
  Kin as v,
  LJt as y,
  Lan as b,
  RJt as x,
  Uin as S,
  Win as C,
  gan as w,
  van as T,
} from "./app-initial-69cd8dbddec5.js";
function E(e, t, r) {
  let a = {
      ...t.pullRequest,
      hostname: i(t.pullRequest.hostname),
      owner: t.pullRequest.owner.toLowerCase(),
      repository: t.pullRequest.repository.toLowerCase(),
    },
    s = { account: u(t.account), pullRequest: a },
    c = o(a),
    l = `pull-request-code:${encodeURIComponent(t.account.hostId)}|${c}`,
    d = e.get(n).formatMessage(
      {
        id: `thread.sidePanel.pullRequestTab.title`,
        defaultMessage: `PR #{number}`,
        description: `Title for a pull request side-panel tab`,
      },
      { number: a.number },
    ),
    f =
      r ??
      e.get(x, { request: t, source: `pull_requests_page` }).data?.title ??
      ``;
  return {
    id: l,
    props: { request: s },
    title: f.trim() || d,
    tooltip: `${a.hostname}/${a.owner}/${a.repository} #${a.number} — ${f} (${t.account.hostId})`,
  };
}
function D() {
  return (D = e(() => {
    (h(), p(), y());
  }))();
}
function O({ open: e }) {
  return b(`pull-request-code`, k, {
    defaultState: () => ({ snapshot: null, commitSha: null }),
    getIcon: () => (0, M.jsx)(c, {}),
    isAvailable: () => !0,
    open: e,
    renderThumbnail: (e, t) =>
      (0, M.jsx)(P, {
        props: { request: { provider: `github`, ...e.request } },
        title: t.title,
      }),
  });
}
function k(e) {
  let t = (0, A.c)(7),
    n;
  t[0] === e.renderSlots
    ? (n = t[1])
    : ((n = e.renderSlots({ headerRows: [], content: null })),
      (t[0] = e.renderSlots),
      (t[1] = n));
  let r;
  t[2] === e
    ? (r = t[3])
    : ((r = (0, M.jsx)(N, { ...e })), (t[2] = e), (t[3] = r));
  let i;
  return (
    t[4] !== n || t[5] !== r
      ? ((i = (0, M.jsx)(j.Suspense, { fallback: n, children: r })),
        (t[4] = n),
        (t[5] = r),
        (t[6] = i))
      : (i = t[6]),
    i
  );
}
var A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((A = d()),
      (j = s()),
      _(),
      f(),
      m(),
      (M = l()),
      t(),
      (N = a(
        async () => {
          let { PullRequestRevisionTab: e } = await r(
            async () => {
              let { PullRequestRevisionTab: e } = await import(
                `./pull-request-revision-tab-ab5ad96be2fc.js`
              );
              return { PullRequestRevisionTab: e };
            },
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34,
              35, 36, 37, 38, 39, 40, 41, 42,
            ]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0, suspendToParent: !0 },
      )),
      (P = a(
        async () => {
          let { RegisteredPullRequestThumbnail: e } = await r(
            async () => {
              let { RegisteredPullRequestThumbnail: e } = await import(
                `./registered-b421cc697db1.js`
              );
              return { RegisteredPullRequestThumbnail: e };
            },
            __vite__mapDeps([43, 1, 2, 3, 4, 5, 44, 45]),
            import.meta.url,
          );
          return e;
        },
        { propagateLoadError: !0 },
      )));
  }))();
}
function I(e, t, n, r = !1, i = `right`) {
  let a = E(e, t, n),
    o = a.id,
    s = C(e, o),
    c = s ?? (L.dropDestinations.includes(i) ? i : `right`);
  return (
    T(e, L, {
      ...a,
      kind: `pull-request-code`,
      requiresWorkspaceReady: !1,
      target: c,
      revealAndFocus: !0,
    }),
    r && S(c).updateTabState(e, o, () => ({ snapshot: null, commitSha: null })),
    v(e, c),
    { tabId: o, placement: c, status: s == null ? `opened` : `existing` }
  );
}
var L;
function R() {
  return (R = e(() => {
    (w(), D(), F(), g(), (L = O({ open: I })));
  }))();
}
export { I as n, R as t };
//# sourceMappingURL=open-thread-pull-request-code-tab-b9f1f682496d.js.map
