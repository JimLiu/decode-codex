import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CTt as t,
  E$t as n,
  GJt as r,
  Gjt as i,
  KJt as a,
  KR as o,
  UTt as s,
  Wjt as c,
  cEt as l,
  f7t as u,
  k7t as d,
  qR as f,
  vYt as p,
  yTt as m,
} from "./app-shared-122c56612a72.js";
import {
  MPn as h,
  ecn as g,
  gq as _,
  hq as v,
  jPn as y,
  lq as b,
  mq as x,
  tcn as S,
  uq as C,
} from "./app-initial-69cd8dbddec5.js";
var w;
function T() {
  return (T = e(() => {
    (u(),
      p(),
      f(),
      S(),
      m(),
      a(),
      s(),
      i(),
      h(),
      v(),
      b(),
      (w = d(r, (e, { get: r, scope: i }) => {
        let a = r(y),
          s = r(o, {
            enabled: a,
            key: `remote.upstream.url`,
            lookup: { cwd: e.cwd, hostConfig: r(l, e.hostId) },
            operationSource: `local_conversation_git_actions`,
            retainRepoWatch: !1,
            scope: `local`,
            staleTime: c.ONE_MINUTE,
          }),
          u = r(g, {
            params: { dirs: [e.cwd], hostId: e.hostId },
            source: `local_conversation_git_actions`,
          }),
          d =
            u.isSuccess && !u.isPlaceholderData
              ? n(u.data.origins[0]?.originUrl ?? ``)
              : null,
          f = null;
        s.isSuccess &&
          !s.isPlaceholderData &&
          (f = s.data?.trim() ? n(s.data) : d);
        let p =
            a && f?.host.toLowerCase() === `gitlab.com` ? r(t, e.hostId) : null,
          m = p?.data == null ? null : x(p.data.data, `create`);
        return {
          enabled:
            a &&
            d?.host.toLowerCase() === `gitlab.com` &&
            f?.host.toLowerCase() === `gitlab.com` &&
            m != null,
          queryKey: [
            `gitlab-creation-target-project`,
            e.hostId,
            e.cwd,
            d,
            f,
            m?.accountLinkId,
          ],
          queryFn: async ({ signal: t }) => {
            if (f == null || m == null) return null;
            (await _(i, m), t.throwIfAborted());
            let n = `${f.owner}/${f.repo}`,
              {
                id: r,
                path_with_namespace: a,
                default_branch: o,
              } = await C(i, e.hostId, m, n);
            if ((t.throwIfAborted(), a.toLowerCase() !== n.toLowerCase()))
              throw Error(
                `The selected GitLab project does not match the task`,
              );
            return { id: r, projectPath: a, defaultBranch: o ?? null };
          },
          staleTime: c.ONE_MINUTE,
          retry: !1,
        };
      })));
  }))();
}
export { T as n, w as t };
//# sourceMappingURL=creation-target-query-2682522536b8.js.map
