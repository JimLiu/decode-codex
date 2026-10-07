import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  KJt as a,
  R7t as o,
  T7t as s,
  Wjt as c,
  ckt as l,
  dkt as u,
  f7t as d,
  ikt as f,
  k7t as p,
  mkt as m,
} from "./app-shared-122c56612a72.js";
import {
  Apn as h,
  Dpn as g,
  Ipn as _,
  Npn as v,
  Opn as y,
  Ppn as b,
} from "./app-initial-69cd8dbddec5.js";
import { r as x, t as S } from "./chatgpt-project-sources-62bd00777b24.js";
import { n as C, t as w } from "./source-queries-f74ca73d934c.js";
function T(e, t, n) {
  let r = e.query.getData(g, t),
    i = e.get(u),
    a =
      i.accountStructure === `personal`
        ? i.accountUserId?.split(`__`)[0]
        : i.accountUserId;
  return {
    projectId: t,
    saveId: n.save_id?.trim() ?? ``,
    isSharedProject:
      r != null &&
      (r.gizmo.share_recipient !== `private` ||
        (r.gizmo.sharing?.subjects.length ?? 0) > 0),
    actorIsSaveOwner:
      a == null || n.creator_id == null ? void 0 : n.creator_id === a,
  };
}
function E() {
  return (E = e(() => {
    (m(), y());
  }))();
}
function D(e, t, n) {
  return {
    additionalHeaders: t == null ? void 0 : { "ChatGPT-Account-ID": t },
    expectedIdentity:
      t == null || n == null ? void 0 : { accountId: t, userId: n },
    assertRequestCurrent: () => {
      if (
        t == null ||
        n == null ||
        e.get(O) !== `ready` ||
        e.get(f) !== t ||
        e.get(l) !== n
      )
        throw new DOMException(
          `The project save account changed`,
          `AbortError`,
        );
    },
  };
}
var O, k, A;
function j() {
  return (j = e(() => {
    (d(),
      m(),
      a(),
      r(),
      b(),
      y(),
      x(),
      i(),
      C(),
      (O = o(n, ({ get: e }) => {
        let { authLoading: t, accountLoading: n } = e(u);
        return t
          ? `loading`
          : e(f) != null && e(l) != null
            ? `ready`
            : n
              ? `loading`
              : `unavailable`;
      })),
      (k = p(n, (e, { get: n, scope: r }) => {
        let i = n(f),
          a = n(l),
          o = D(r, i, a);
        return {
          queryKey: [
            ...(e == null ? [`chatgpt-project-saves`, null] : v(e)),
            `all`,
            i,
            a,
          ],
          enabled: e != null && n(O) === `ready`,
          staleTime: c.ONE_MINUTE,
          refetchOnWindowFocus: !0,
          queryFn: async ({ signal: n }) => {
            if ((o.assertRequestCurrent(), e == null))
              throw new DOMException(
                `The project is unavailable`,
                `AbortError`,
              );
            let r = await w(n, (r) =>
              t.safeGet(`/projects/{project_id}/saves`, {
                ...o,
                parameters: { path: { project_id: e }, query: r },
                signal: n,
              }),
            );
            return (o.assertRequestCurrent(), r);
          },
        };
      })),
      (A = s(n, (e, { get: n, scope: r }) => {
        let i = n(f),
          a = n(l),
          o = D(r, i, a);
        return {
          mutationFn: (n) =>
            r.queryClient
              .getMutationCache()
              .build(r.queryClient, {
                scope: h(e),
                mutationFn: async () => {
                  (o.assertRequestCurrent(),
                    await Promise.all([
                      r.query.cancel(k, e),
                      r.query.cancel(g, e),
                    ]),
                    o.assertRequestCurrent());
                  let s = null;
                  switch (n.type) {
                    case `create`:
                      s = await t.safePost(`/projects/{project_id}/saves`, {
                        ...o,
                        parameters: { path: { project_id: e } },
                        requestBody: {
                          conversation_id: n.conversationId,
                          message_id: n.messageId,
                        },
                      });
                      break;
                    case `rename`:
                      s = await t.safePatch(
                        `/projects/{project_id}/saves/{save_id}`,
                        {
                          ...o,
                          parameters: {
                            path: { project_id: e, save_id: n.saveId },
                          },
                          requestBody: { title: n.title },
                        },
                      );
                      break;
                    case `delete`:
                      await t.safeDelete(
                        `/projects/{project_id}/saves/{save_id}`,
                        {
                          ...o,
                          parameters: {
                            path: { project_id: e, save_id: n.saveId },
                          },
                        },
                      );
                  }
                  o.assertRequestCurrent();
                  let c = s;
                  if (
                    (r.query.setData(k, e, (e) =>
                      n.type === `delete`
                        ? e?.filter((e) => e.id !== n.saveId)
                        : c == null
                          ? e
                          : e?.some((e) => e.id === c.id)
                            ? e.map((e) => (e.id === c.id ? c : e))
                            : [c, ...(e ?? [])],
                    ),
                    n.type === `delete`)
                  ) {
                    let t = r.query.getData(g, e);
                    t != null &&
                      _(r.queryClient, {
                        ...t,
                        files: t.files.filter(
                          (e) => S(e)?.save_id !== n.saveId,
                        ),
                      });
                  }
                  if (n.type === `create` && c?.title.trim() === ``)
                    for (let t of [1e4, 3e4])
                      setTimeout(() => {
                        r.get(f) === i &&
                          r.get(l) === a &&
                          r.query
                            .getData(k, e)
                            ?.find((e) => e.id === c.id)
                            ?.title.trim() === `` &&
                          r.query.invalidate(k, e);
                      }, t);
                  return c;
                },
                onSettled: () => {
                  r.get(f) === i &&
                    r.get(l) === a &&
                    Promise.all([
                      r.queryClient.invalidateQueries({ queryKey: v(e) }),
                      r.query.invalidate(g, e),
                    ]);
                },
              })
              .execute(void 0),
        };
      })));
  }))();
}
export { T as a, k as i, O as n, E as o, A as r, j as t };
//# sourceMappingURL=data-d2f59844a463.js.map
