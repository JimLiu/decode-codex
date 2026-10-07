import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  GJt as n,
  Gjt as r,
  Gvt as i,
  KJt as a,
  T7t as o,
  Tdt as s,
  Wjt as c,
  f7t as l,
  k7t as u,
  wdt as d,
} from "./app-shared-122c56612a72.js";
async function f(e, n, r) {
  let i = r.access_mode ?? n?.access_mode;
  if (i == null || i === `admins_only`)
    throw Error(`Select a sharing mode before updating access`);
  return t.safePost(`/websites/{project_id}/share_access`, {
    parameters: { path: { project_id: e } },
    requestBody: { ...r, access_mode: i },
  });
}
function p(e) {
  let t = w.get(e);
  return (t ?? ((t = new Map()), w.set(e, t)), t);
}
function m(e) {
  return e == null ||
    e.access_mode != null ||
    e.allowed_user_emails != null ||
    e.allowed_workspace_group_ids != null ||
    (e.editor_changes?.add_editor_group_ids?.length ?? 0) > 0 ||
    (e.editor_changes?.remove_editor_group_ids?.length ?? 0) > 0
    ? !1
    : e.viewer_changes != null ||
        (e.editor_changes?.add_editor_account_user_ids?.length ?? 0) > 0 ||
        (e.editor_changes?.remove_editor_account_user_ids?.length ?? 0) > 0;
}
function h(e, t) {
  let n = new Set(t.viewer_changes?.remove_viewer_account_user_ids),
    r = new Set(t.editor_changes?.remove_editor_account_user_ids),
    i = e.users.filter((e) => !n.has(e.account_user_id ?? ``)),
    a = (e.allowed_editors ?? []).filter(
      (e) => !r.has(e.account_user_id) && !n.has(e.account_user_id ?? ``),
    ),
    o = t.optimistic_user;
  return (
    o != null &&
      (o.role === `editor`
        ? a.some((e) => e.account_user_id === o.account_user_id) || a.push(o)
        : i.some((e) => e.account_user_id === o.account_user_id) ||
          i.push({ ...o, role: `viewer`, editable: !0 })),
    {
      ...e,
      users: i,
      ...(e.allowed_editors != null || a.length > 0
        ? { allowed_editors: a }
        : {}),
    }
  );
}
function g(e, t) {
  return t?.pending.reduce((e, { update: t }) => h(e, t), e) ?? e;
}
function _(e, t, n) {
  let r = p(n).get(e);
  return new Promise((i, a) => {
    let o = r ?? { client: n, deferred: [], pending: [] };
    (o.pending.push({ reject: a, resolve: i, update: t }),
      r ?? (p(n).set(e, o), y(e, o)));
  });
}
function v(e, t, n) {
  let r = p(e).get(t),
    i = n.viewer_changes?.remove_viewer_account_user_ids?.[0],
    a = n.editor_changes?.remove_editor_account_user_ids?.[0],
    o = i ?? a;
  if (r == null || o == null) return !1;
  let s = ({ update: e }) =>
      e.viewer_changes?.add_viewer_account_user_ids?.includes(o) === !0,
    c = ({ update: e }) =>
      e.editor_changes?.add_editor_account_user_ids?.some(
        (t) => t === o || e.optimistic_user?.account_user_id === o,
      ) === !0,
    l = r.pending.filter((e) => c(e) || (i != null && s(e)));
  if (l.length === 0 || (i != null && !l.some(s))) return !1;
  r.pending = r.pending.filter((e) => !l.includes(e));
  for (let { reject: e, resolve: t } of l)
    r.deferred.push((n) => {
      n == null ? e(Error(`Site access policy is unavailable`)) : t(n);
    });
  return (
    r.client.setQueryData([...x, t], (e) => (e == null ? e : h(e, n))),
    !0
  );
}
function y(e, t) {
  let n = t.pending.shift();
  if (n == null) {
    p(t.client).delete(e);
    let n = t.lastPolicy ?? t.client.getQueryData([...x, e]);
    for (let e of t.deferred) e(n);
    return;
  }
  let r = [n];
  if (m(n.update))
    for (; t.pending[0] != null && m(t.pending[0].update); ) {
      let e = t.pending.shift();
      e != null && r.push(e);
    }
  let i = b(
    r[0].update,
    r.slice(1).map(({ update: e }) => e),
  );
  f(e, t.lastPolicy ?? t.client.getQueryData([...x, e]), i)
    .then(
      (e) => {
        t.lastPolicy = e;
        for (let { resolve: t } of r) t(e);
      },
      (e) => {
        let n = new Set(
          r.flatMap(
            ({ update: e }) =>
              e.viewer_changes?.add_viewer_account_user_ids ?? [],
          ),
        );
        t.pending = t.pending.filter(({ reject: r, update: i }) => {
          let a =
            i.editor_changes?.add_editor_account_user_ids?.some(
              (e) =>
                n.has(e) ||
                (i.optimistic_user != null &&
                  n.has(i.optimistic_user.account_user_id)),
            ) === !0;
          return (a && t.deferred.push(() => r(e)), !a);
        });
        for (let { reject: t } of r) t(e);
      },
    )
    .finally(() => {
      y(e, t);
    });
}
function b(e, t) {
  if (t.length === 0) {
    let { optimistic_user: t, ...n } = e;
    return n;
  }
  let n = { added: new Set(), removed: new Set() },
    r = { added: new Set(), removed: new Set() },
    i = new Map();
  for (let { editor_changes: a, viewer_changes: o, optimistic_user: s } of [
    e,
    ...t,
  ]) {
    for (let [e, t, i] of [
      [n, o?.add_viewer_account_user_ids, o?.remove_viewer_account_user_ids],
      [r, a?.add_editor_account_user_ids, a?.remove_editor_account_user_ids],
    ]) {
      for (let n of t ?? []) (e.removed.delete(n), e.added.add(n));
      for (let t of i ?? []) e.added.delete(t) || e.removed.add(t);
    }
    if (s != null) {
      let e = i.get(s.account_user_id) ?? new Set();
      for (let t of a?.add_editor_account_user_ids ?? []) e.add(t);
      i.set(s.account_user_id, e);
    }
    for (let e of [
      ...(o?.remove_viewer_account_user_ids ?? []),
      ...(a?.remove_editor_account_user_ids ?? []),
    ]) {
      r.added.delete(e);
      for (let t of i.get(e) ?? []) r.added.delete(t);
    }
  }
  return {
    ...(n.added.size + n.removed.size > 0
      ? {
          viewer_changes: {
            ...(n.added.size > 0
              ? { add_viewer_account_user_ids: [...n.added] }
              : {}),
            ...(n.removed.size > 0
              ? { remove_viewer_account_user_ids: [...n.removed] }
              : {}),
          },
        }
      : {}),
    ...(r.added.size + r.removed.size > 0
      ? {
          editor_changes: {
            ...(r.added.size > 0
              ? { add_editor_account_user_ids: [...r.added] }
              : {}),
            ...(r.removed.size > 0
              ? { remove_editor_account_user_ids: [...r.removed] }
              : {}),
          },
        }
      : {}),
  };
}
var x, S, C, w;
function T() {
  return (T = e(() => {
    (l(),
      i(),
      a(),
      r(),
      d(),
      (x = [`appgen`, `share-access`]),
      (S = u(n, (e) => ({
        queryKey: [...x, e],
        queryFn: ({ signal: n }) =>
          t.safeGet(`/websites/{project_id}/share_access`, {
            parameters: { path: { project_id: e } },
            signal: n,
          }),
        retry: !1,
        staleTime: c.ONE_MINUTE,
      }))),
      (C = o(n, (e) => ({
        mutationKey: [...x, e, `update`],
        mutationFn: (t, { client: n }) => _(e, t, n),
        onMutate: async (t, { client: n }) => {
          let r = [...x, e];
          await n.cancelQueries({ queryKey: r });
          let i = n.getQueryData(r);
          return (
            i != null && n.setQueryData(r, h(i, t)),
            { previous: i, optimistic: n.getQueryData(r) }
          );
        },
        onError: (t, n, r, { client: i }) => {
          if (i.getQueryData([...x, e]) !== r?.optimistic) return;
          let a = p(i).get(e),
            o = a?.lastPolicy ?? r?.previous;
          o != null && i.setQueryData([...x, e], g(o, a));
        },
        onSuccess: (t, n, r, { client: i }) => {
          (i.setQueryData([...x, e], g(t, p(i).get(e))), s(i, [e]));
        },
      }))),
      (w = new WeakMap()));
  }))();
}
export { S as a, m as i, v as n, C as o, T as r, x as t };
//# sourceMappingURL=sites-share-query-fa046e369814.js.map
