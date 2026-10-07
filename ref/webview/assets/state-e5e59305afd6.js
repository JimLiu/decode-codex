import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $ft as n,
  CTt as r,
  GJt as i,
  Gjt as a,
  KJt as o,
  Ndn as s,
  OSt as c,
  P7t as l,
  QMt as u,
  Rdn as d,
  Wjt as f,
  ept as p,
  f7t as m,
  k7t as h,
  kSt as g,
  udn as _,
  vyt as v,
  yTt as y,
  yyt as b,
} from "./app-shared-122c56612a72.js";
import {
  $Nn as x,
  QNn as S,
  XNn as C,
  YNn as w,
  ZNn as T,
} from "./app-initial-69cd8dbddec5.js";
async function E(e, t, n) {
  let r = e.get(p);
  if (
    (await e.when(
      ({ get: e }) =>
        e(p) !== r || e(k, { hostId: t, pullRequest: n }) !== void 0,
    ),
    e.get(p) !== r)
  )
    return;
  let i = e.get(k, { hostId: t, pullRequest: n });
  i != null && (await e.query.getOrFetch(O, i));
}
var D, O, k, A;
function j() {
  return (j = e(() => {
    (m(),
      _(),
      n(),
      c(),
      S(),
      v(),
      y(),
      o(),
      u(),
      a(),
      (D = d({ _codex_apps: d({ synthetic_link: s(!1).optional() }) })),
      (O = h(i, ({ connection: e, pullRequest: t }, { scope: n }) => ({
        queryKey: [`markdown-github-pr-preview`, e, t],
        meta: { hostId: e.hostId },
        queryFn: async ({ signal: i }) => {
          if (n.get(p) !== e.accountId) return null;
          let a = await x(
            n,
            e.hostId,
            e.server,
            `${t.owner}/${t.repository}`,
            t.number,
            e.target,
          ).catch(() => null);
          i.throwIfAborted();
          let o = n.query
            .getData(r, e.hostId)
            ?.data.find(({ name: t }) => t === e.server);
          if (
            a == null ||
            n.get(p) !== e.accountId ||
            o == null ||
            !g(e.target, C(o, T.pullRequestInfo)) ||
            a.number !== t.number ||
            (a.url != null && !b({ url: a.url }, t))
          )
            return null;
          let s = a.state.toLowerCase();
          return a.merged || s === `merged`
            ? { title: a.title, status: `merged` }
            : s === `closed`
              ? { title: a.title, status: `closed` }
              : { title: a.title, status: a.draft ? `draft` : `open` };
        },
        retry: !1,
        staleTime: f.ONE_MINUTE,
        gcTime: f.FIVE_MINUTES,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }))),
      (k = l(i, ({ hostId: e, pullRequest: n }, { get: i }) => {
        let a = i(p);
        if (a == null || !i(t, `1892621033`)) return null;
        let o = i(r, e);
        if (o.data == null) return o.isPending ? void 0 : null;
        let s = w(o.data.data, `detail`),
          c = o.data.data.find(({ name: e }) => e === s),
          l = c == null ? null : C(c, T.pullRequestInfo);
        return s == null ||
          l?.kind !== `target` ||
          !D.safeParse(c?.tools[T.pullRequestInfo]?._meta).success
          ? null
          : {
              connection: { accountId: a, hostId: e, server: s, target: l },
              pullRequest: {
                ...n,
                owner: n.owner.toLowerCase(),
                repository: n.repository.toLowerCase(),
              },
            };
      })),
      (A = l(i, (e, { get: t }) => {
        let n = t(k, e);
        if (n == null) return n;
        let r = t(O, n);
        return r.isPending ? void 0 : (r.data ?? null);
      })));
  }))();
}
export { E as n, A as r, j as t };
//# sourceMappingURL=state-e5e59305afd6.js.map
