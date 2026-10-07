import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $ft as n,
  ADt as r,
  Bvt as i,
  GJt as a,
  Gvt as o,
  Hdn as s,
  KJt as c,
  Ldn as l,
  QMt as u,
  R7t as d,
  Wdn as f,
  dkt as p,
  ept as m,
  f7t as h,
  k7t as g,
  kDt as _,
  mkt as v,
  rNt as y,
  tNt as b,
  udn as x,
} from "./app-shared-122c56612a72.js";
async function S(e, t, n) {
  let r = e.get(T);
  if (r == null || e.get(E) !== !0 || (!n && t.id.startsWith(`system_`)))
    return !1;
  let a = n && t.permissions == null ? await e.query.getOrFetch(M, t.id) : t;
  await i.safePost(`/hazelnuts/{hazelnut_id}/status`, {
    additionalHeaders: { "ChatGPT-Account-ID": r.accountId },
    parameters: { path: { hazelnut_id: t.id } },
    requestBody: { enabled: n },
  });
  let o = [`browser-skills`, r.accountId, r.userId];
  return (
    await e.queryClient.cancelQueries({ queryKey: o }),
    e.queryClient.setQueriesData({ queryKey: [...o, `collection`] }, (e) =>
      e?.map((e) => (e.id === t.id ? { ...e, enabled: n } : e)),
    ),
    e.queryClient.setQueryData([...o, `collection`, `installed`], (e) =>
      n
        ? [...(e?.filter((e) => e.id !== t.id) ?? []), { ...a, enabled: n }]
        : e?.filter((e) => e.id !== t.id),
    ),
    e.queryClient.setQueryData([...o, `detail`, t.id], (e) =>
      e == null ? void 0 : { ...e, enabled: n },
    ),
    e.get(T)?.accountId === r.accountId && e.get(T)?.userId === r.userId
  );
}
async function C(e, t) {
  let n = e.get(T);
  if (n == null || e.get(E) !== !0) return;
  let r = await i.safePatch(`/hazelnuts/{hazelnut_id}`, {
      additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
      parameters: { path: { hazelnut_id: t.id } },
      requestBody: { safety_check_status: `approved` },
    }),
    a = [`browser-skills`, n.accountId, n.userId];
  (await e.queryClient.cancelQueries({ queryKey: a }),
    e.queryClient.setQueriesData({ queryKey: [...a, `collection`] }, (e) =>
      e?.map((e) => (e.id === t.id ? r : e)),
    ),
    e.queryClient.setQueryData([...a, `detail`, t.id], r));
}
var w, T, E, D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (h(),
      x(),
      n(),
      v(),
      r(),
      o(),
      c(),
      u(),
      (w = d(a, ({ get: e }) =>
        e(y) ? null : (e(b)?.getDynamicConfig(`3553340571`) ?? null),
      )),
      (T = d(a, ({ get: e }) => {
        let t = e(p),
          n = e(m);
        return t.authLoading ||
          t.accountLoading ||
          t.authMethod !== `chatgpt` ||
          n == null ||
          t.accountId !== n ||
          t.authenticatedAccountId !== n
          ? null
          : {
              accountId: n,
              userId: t.userId,
              isWorkspace: t.accountStructure === `workspace`,
            };
      })),
      (E = d(a, ({ get: e }) => {
        let n = e(w),
          r = e(T);
        if (n == null || r == null) return null;
        if (!n.get(`enable_api`, !1)) return !1;
        if (!r.isWorkspace) return !0;
        let i = e(t, `1355972088`);
        if (i && !n.get(`skills_rbac_enabled`, !1)) return !0;
        let { data: a, isLoading: o, isError: s } = e(_, r.accountId);
        return o
          ? null
          : i
            ? s || a == null
              ? !1
              : a.permissions?.includes(`chatgpt.workspace.skills.access`) ===
                !0
            : (a?.beta_settings.skills ?? !0);
      })),
      (D = d(a, ({ get: e }) => {
        let t = e(w),
          n = f([l(), s()]).transform(Number).pipe(l());
        return {
          enabledFrom: t?.get(`enable_safety_filter_date`, ``) ?? ``,
          warningScore: n
            .catch(2)
            .parse(t?.get(`hazelnut_min_warning_safety_score`)),
          blockedScore: n
            .catch(5)
            .parse(t?.get(`hazelnut_min_blocked_safety_score`)),
        };
      })),
      (O = d(a, ({ get: e }) => {
        if (e(E) !== !0) return !1;
        let n = e(T),
          r = e(w);
        return (
          !n?.isWorkspace ||
          !e(t, `1355972088`) ||
          !r?.get(`skills_rbac_enabled`, !1) ||
          !e(t, `2711242789`) ||
          e(_, n.accountId).data?.permissions?.includes(
            `chatgpt.workspace.skills.create`,
          ) === !0
        );
      })),
      (k = d(a, ({ get: e }) => {
        if (e(E) !== !0) return !1;
        let n = e(T),
          r = e(w);
        return (
          !n?.isWorkspace ||
          !r?.get(`enable_additional_rbac_permissions`, !1) ||
          !e(t, `1355972088`) ||
          !r.get(`skills_rbac_enabled`, !1) ||
          e(_, n.accountId).data?.permissions?.includes(
            `chatgpt.workspace.skills.upload`,
          ) === !0
        );
      })),
      (A = d(
        a,
        ({ get: e }) =>
          e(T)?.isWorkspace === !0 &&
          e(w)?.get(`skills_rbac_enabled`, !1) === !0,
      )),
      (j = g(a, (e, { get: t }) => {
        let n = t(T),
          r = e === `workspace-shared` || e === `shared-personal`;
        return {
          queryKey: [
            `browser-skills`,
            n?.accountId,
            n?.userId,
            `collection`,
            e,
          ],
          enabled:
            t(E) === !0 &&
            n != null &&
            (!r || n.isWorkspace) &&
            (e !== `shared-personal` || t(A)),
          staleTime: 3e5,
          queryFn: async () => {
            if (n == null) throw Error(`Skills account unavailable`);
            return (
              await i.safeGet(`/hazelnuts`, {
                additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
                parameters: {
                  query: {
                    scope: e,
                    include_permissions: e !== `workspace-shared`,
                  },
                },
              })
            ).hazelnuts;
          },
        };
      })),
      (M = g(a, (e, { get: t }) => {
        let n = t(T);
        return {
          queryKey: [`browser-skills`, n?.accountId, n?.userId, `detail`, e],
          enabled: t(E) === !0 && n != null,
          staleTime: 3e5,
          refetchOnMount: !0,
          queryFn: () => {
            if (n == null) throw Error(`Skills account unavailable`);
            return i.safeGet(`/hazelnuts/{hazelnut_id}`, {
              additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
              expectedErrorStatuses: [403, 404],
              parameters: {
                path: { hazelnut_id: e },
                query: { include_permissions: !0 },
              },
            });
          },
        };
      })),
      (N = d(a, ({ get: e }) => {
        let n = e(T),
          r = e(w),
          i = e(t, `1355972088`),
          a = n?.isWorkspace ? e(_, n.accountId).data?.permissions : void 0,
          o = !i || a?.includes(`chatgpt.workspace.skills.share`) === !0,
          s =
            o &&
            (!i ||
              !r?.get(`enable_additional_rbac_permissions`, !1) ||
              a?.includes(`chatgpt.workspace.skills.share_workspace`) === !0);
        return {
          individuals:
            n?.isWorkspace === !0 &&
            r?.get(`skills_rbac_enabled`, !1) === !0 &&
            o,
          workspace: n?.isWorkspace === !0 && s,
          enableWorkspace:
            n?.isWorkspace === !0 &&
            s &&
            (!i || a?.includes(`chatgpt.workspace.skills.access_share`) === !0),
        };
      })),
      (P = g(a, (e, { get: t }) => {
        let n = t(T);
        return {
          queryKey: [`browser-skills`, n?.accountId, n?.userId, `shares`, e],
          enabled: n?.isWorkspace === !0 && t(E) === !0,
          staleTime: 6e4,
          queryFn: () => {
            if (n == null) throw Error(`Skills account unavailable`);
            return i.safeGet(`/hazelnuts/{hazelnut_id}/share`, {
              additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
              parameters: { path: { hazelnut_id: e } },
            });
          },
        };
      })));
  }))();
}
export {
  D as a,
  O as c,
  T as d,
  A as f,
  M as i,
  k as l,
  F as n,
  P as o,
  N as p,
  S as r,
  E as s,
  C as t,
  j as u,
};
//# sourceMappingURL=state-e2a682c3e7b0.js.map
