import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  Bvt as n,
  GJt as r,
  Gvt as i,
  KJt as a,
  L7t as o,
  Xft as s,
  eOt as c,
  f7t as l,
  gvt as u,
  ikt as d,
  lkt as f,
  mkt as p,
  mvt as m,
  rOt as h,
  vvt as g,
} from "./app-shared-122c56612a72.js";
function _(e, t) {
  return (
    e.get(u) &&
    e.get(d) === t.accountId &&
    e.get(s) === t.accountId &&
    e.get(f) === t.userId
  );
}
async function v(e, t) {
  let r = e.get(S, t);
  if (!_(e, t) || r.status !== `ready`) return;
  e.set(S, t, { ...r, status: `pending` });
  let { signal: i, assertRequestCurrent: a, dispose: o } = x(e, t);
  try {
    (await n.safePost(`/messaging/plugin-suggestions/{reference}/continue`, {
      parameters: { path: { reference: t.reference } },
      requestBody: { connected_plugin_ids: r.pluginIds },
      signal: i,
      assertRequestCurrent: a,
      expectedIdentity: t,
      retry: `never`,
      additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
      expectedErrorStatuses: [400, 403, 404, 424, 502],
    }),
      a(),
      e.set(S, t, { ...r, status: `success` }));
  } catch {
    e.set(S, t, { ...r, status: `error` });
  } finally {
    o();
  }
}
async function y(e, t, n, r) {
  if (!_(e, t)) return;
  let i = e.get(S, t);
  (e.set(S, t, {
    pluginIds: [...new Set([...i.pluginIds, n])],
    status: i.status === `idle` || i.status === `checking` ? `ready` : i.status,
  }),
    r && (await v(e, t)));
}
async function b(e, { resumePath: t, pluginId: r, accountId: i, userId: a }) {
  let o = new URL(t, window.location.origin),
    l = o.searchParams.get(`bundle`);
  if (
    o.origin !== window.location.origin ||
    o.pathname !== `/plugin-suggestions` ||
    !l ||
    l.length > 4096 ||
    !i ||
    !a ||
    e.get(s) !== i ||
    e.get(d) !== i ||
    e.get(f) !== a
  )
    return;
  let u = { reference: l, accountId: i, userId: a };
  if (
    (e.get(c, i).status === `pending` &&
      (await e.when(
        ({ get: e }) =>
          e(s) !== i ||
          e(d) !== i ||
          e(f) !== a ||
          e(c, i).status !== `pending`,
      )),
    !_(e, u))
  )
    return;
  let p = e.get(S, u);
  p.status === `idle` && e.set(S, u, { ...p, status: `checking` });
  let { signal: m, assertRequestCurrent: h, dispose: g } = x(e, u);
  try {
    let t = await n.safeGet(`/messaging/plugin-suggestions/{reference}`, {
      parameters: { path: { reference: l } },
      additionalHeaders: { "ChatGPT-Account-ID": i },
      expectedErrorStatuses: [403, 404, 424],
      signal: m,
      assertRequestCurrent: h,
      expectedIdentity: u,
    });
    if ((h(), !t.suggestions.some((e) => e.plugin_id === r))) {
      _(e, u) && e.set(S, u, p);
      return;
    }
    await y(e, u, r, t.suggestions.length === 1);
  } catch {
    e.set(S, u, m.aborted ? p : { pluginIds: [r], status: `error` });
  } finally {
    g();
  }
}
function x(e, t) {
  let n = new AbortController(),
    r = e.watch(({ get: r }) => {
      (r(u), r(d), r(s), r(f), _(e, t) || n.abort());
    });
  return {
    signal: n.signal,
    assertRequestCurrent: () => {
      if ((n.signal.throwIfAborted(), g(e), !_(e, t)))
        throw new DOMException(`Orbit access changed`, `AbortError`);
    },
    dispose: r,
  };
}
var S;
function C() {
  return (C = e(() => {
    (l(),
      h(),
      t(),
      p(),
      i(),
      m(),
      a(),
      (S = o(r, (e) => ({ pluginIds: [], status: `idle` }))));
  }))();
}
export { S as a, C as i, y as n, v as r, b as t };
//# sourceMappingURL=continuation-3d2d9bb9467d.js.map
