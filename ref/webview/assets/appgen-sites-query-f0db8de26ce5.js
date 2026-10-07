import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ut as t,
  Bvt as n,
  Ejt as r,
  Gjt as i,
  Gvt as a,
  Hdn as o,
  Ldn as s,
  Ldt as c,
  Rdn as l,
  Rdt as u,
  Sdn as d,
  Tdn as f,
  Wjt as p,
  _dn as m,
  adt as h,
  cjt as g,
  edt as _,
  mdt as v,
  ndt as y,
  sYt as b,
  sjt as x,
  udn as S,
  wdt as C,
  wjt as w,
} from "./app-shared-122c56612a72.js";
import { o as T, r as E } from "./appgen-access-e71011dbf77a.js";
async function D(e, t) {
  let r = await n.safeGet(`/websites/{project_id}`, {
    parameters: { path: { project_id: e } },
    signal: t,
  });
  return N.parse({ ...r, current_user_role: r.current_user_role ?? `owner` });
}
function O(e) {
  return {
    queryKey: [..._, e],
    queryFn: ({ signal: t }) => D(e, t),
    retry: !1,
    staleTime: p.FIVE_MINUTES,
  };
}
function k(e) {
  return {
    queryKey: e === `owned` ? t : h,
    initialPageParam: e === `shared` ? `sites-shared-projects:` : null,
    queryFn: async ({ pageParam: t, signal: r }) => {
      let i = await n.safeGet(`/websites`, {
        parameters: {
          query: { limit: 20, after: t, include_editable: e === `shared` },
        },
        signal: r,
        expectedErrorStatuses:
          e === `shared` && t === `sites-shared-projects:` ? [400] : void 0,
      });
      return { ...i, items: i.items.map((e) => N.parse(e)) };
    },
    getNextPageParam: (e) => e.cursor ?? null,
    select: (e) => e.pages.flatMap((e) => e.items),
    staleTime: p.FIVE_MINUTES,
    retry: !1,
  };
}
function A(e, t) {
  let n = e.getQueriesData({ queryKey: y });
  for (let [, e] of n)
    for (let n of e?.pages ?? []) {
      let e = n.items.find((e) => e.id === t);
      if (e != null) return `live_url` in e ? e : M(e);
    }
}
function j(e) {
  return {
    queryKey: [...y, `shared-search`, e],
    initialPageParam: null,
    queryFn: async ({ pageParam: t, signal: n }) => {
      e !== `` &&
        t == null &&
        (await new Promise((e) => setTimeout(e, 300)), n.throwIfAborted());
      let r = new URLSearchParams({ limit: `20` });
      (e !== `` && r.set(`query`, e), t != null && r.set(`after`, t));
      let { body: i } = await w
        .getInstance()
        .get(`/websites/shared?${r}`, x(), n);
      return P.parse(i);
    },
    getNextPageParam: (e) => e.cursor ?? null,
    select: (e) => e.pages.flatMap((e) => e.items),
    staleTime: p.THIRTY_SECONDS,
    retry: !1,
  };
}
function M(e) {
  return {
    id: e.id,
    title: e.title,
    description: e.description,
    slug: e.slug,
    status: e.status,
    live_url: e.current_live_url,
    latest_edit_context: e.latest_edit_context,
    screenshot_url: e.screenshot_url,
    disabled_by: e.disabled_by,
    current_user_role: e.current_user_role,
    owner: e.access_policy?.allowed_users?.find((e) => e.role === `owner`),
    sharing: E(e.access_policy),
    updated_at: e.updated_at,
  };
}
var N, P, F, I, L, R;
function z() {
  return (z = e(() => {
    (S(),
      a(),
      i(),
      g(),
      r(),
      T(),
      u(),
      C(),
      (N = l({
        id: o(),
        title: o(),
        description: o().nullish(),
        slug: o(),
        status: m([`active`, `archived`, `suspended`, `deleting`]),
        live_url: o().nullable(),
        hosted_url: o().nullish(),
        latest_edit_context: v,
        screenshot_url: o().nullable(),
        disabled_by: m([`workspace_admin`, `openai`]).nullish(),
        current_user_role: m([`owner`, `editor`]).nullish(),
        owner: l({ name: o().nullable(), email: o().nullable() }).nullish(),
        sharing: l({
          access_mode: c,
          user_count: s(),
          group_count: s(),
        }).transform((e) => ({
          accessMode: e.access_mode,
          userCount: e.user_count,
          groupCount: e.group_count,
        })),
        updated_at: o(),
      })),
      (P = l({ items: d(N), cursor: o().nullish() })),
      (F = l({
        enabled: f(),
        supports_workspace_listing: f().default(!1),
        supports_editable_listing: f().default(!1),
      })),
      (I = k(`owned`)),
      (L = k(`shared`)),
      (R = b({
        queryKey: [`appgen`, `sites-access`],
        queryFn: async ({ signal: e }) => {
          let { body: t } = await w
            .getInstance()
            .get(`/websites/access`, x(), e);
          return F.parse(t);
        },
        staleTime: p.THIRTY_SECONDS,
        retry: !1,
      })));
  }))();
}
export {
  z as a,
  j as c,
  A as i,
  R as l,
  M as n,
  I as o,
  D as r,
  L as s,
  O as t,
};
//# sourceMappingURL=appgen-sites-query-f0db8de26ce5.js.map
