import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  COt as t,
  EOt as n,
  GJt as r,
  KJt as i,
  P7t as a,
  f7t as o,
  hyt as s,
  k7t as c,
  m0 as l,
  vyt as u,
} from "./app-shared-122c56612a72.js";
import {
  IYt as d,
  LJt as f,
  PJt as p,
  PYt as m,
  RYt as h,
  zYt as g,
} from "./app-initial-69cd8dbddec5.js";
import { r as _, t as v } from "./full-content-metadata-3a7ebc655ccd.js";
function y(e, n, r) {
  let i = {
    ...n,
    basePath: r.oldPath === `/dev/null` ? null : r.oldPath,
    headPath: r.newPath === `/dev/null` ? null : r.newPath,
  };
  return {
    key: JSON.stringify(t(`gh-pr-revision-file`, i)),
    load: async () => {
      let t = e.query.getData(C, i),
        n =
          t != null && t.status !== `error`
            ? t
            : (await e.get(C, i).refetch()).data;
      if (n?.status !== `success`) return { type: n?.status ?? `error` };
      let a = v(
        r.metadata,
        n.baseContent.match(/[^\n]*\n|[^\n]+$/g) ?? [],
        n.headContent.match(/[^\n]*\n|[^\n]+$/g) ?? [],
      );
      return a == null
        ? { type: `unavailable` }
        : { type: `success`, metadata: a };
    },
  };
}
var b, x, S, C;
function w() {
  return (w = e(() => {
    (o(),
      l(),
      _(),
      d(),
      h(),
      i(),
      n(),
      u(),
      f(),
      (b = a(r, (e, { get: t }) => {
        let n = t(m, {
          cwd: null,
          hostId: e.account.hostId,
          hostname: e.pullRequest.hostname,
          operationSource: `pull_requests_page`,
        });
        if (n === `loading`) return `loading`;
        if (n !== `available`) return `cli-required`;
        let r = t(p, {
          hostId: e.account.hostId,
          hostname: e.pullRequest.hostname,
          provider: `github-cli`,
        });
        return r.isPending
          ? `loading`
          : r.data?.status === `success` && s(r.data.account) === s(e.account)
            ? `available`
            : `account-mismatch`;
      })),
      (x = c(r, (e, { get: n }) => ({
        enabled: n(b, e) === `available`,
        queryKey: t(`gh-pr-review-snapshot`, e),
        refetchOnMount: !1,
        refetchOnWindowFocus: !1,
        queryFn: ({ signal: t }) =>
          g(`gh-pr-review-snapshot`, e, {
            signal: t,
            source: `pull_requests_page`,
          }),
        staleTime: 1 / 0,
      }))),
      (S = c(r, (e, { get: n }) => ({
        enabled: n(b, e) === `available`,
        queryKey: t(`gh-pr-revision-diff`, e),
        queryFn: ({ signal: t }) =>
          g(`gh-pr-revision-diff`, e, {
            signal: t,
            source: `pull_requests_page`,
          }),
        staleTime: 1 / 0,
      }))),
      (C = c(r, (e) => ({
        enabled: !1,
        queryKey: t(`gh-pr-revision-file`, e),
        queryFn: ({ signal: t }) =>
          g(`gh-pr-revision-file`, e, {
            signal: t,
            source: `pull_requests_page`,
          }),
        staleTime: 1 / 0,
      }))));
  }))();
}
export { S as a, b as i, w as n, x as r, y as t };
//# sourceMappingURL=pull-request-revision-queries-9731f46e9594.js.map
