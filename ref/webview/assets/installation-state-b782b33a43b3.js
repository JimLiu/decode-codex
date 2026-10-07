import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $ft as n,
  BH as r,
  Bvt as i,
  DCt as a,
  EH as o,
  FH as s,
  GJt as c,
  Gvt as l,
  Hdn as u,
  KJt as d,
  L7t as f,
  OCt as p,
  P7t as m,
  QMt as h,
  S0t as g,
  Sdn as _,
  TH as v,
  XH as y,
  YH as b,
  ZH as x,
  Zft as S,
  f7t as C,
  ikt as w,
  lkt as T,
  mkt as E,
  qG as D,
  udn as O,
  vYt as k,
} from "./app-shared-122c56612a72.js";
import {
  $jn as A,
  Gjn as j,
  eMn as M,
  vjn as N,
  yjn as P,
} from "./app-initial-69cd8dbddec5.js";
async function F(e, { accountId: n, hostId: r, pluginId: i }) {
  let a = e.query.snapshot(y, { accountId: n, hostId: r, roots: void 0 });
  await a.invalidate({ refetchType: `none` });
  let [o, s] = await Promise.all([
      a.getOrFetch(),
      A({
        scope: e,
        accountId: n,
        hostId: r,
        queryClient: e.queryClient,
        shouldUseNewAppLifecycle: e.get(t, `403472035`),
      }),
    ]),
    c = o.find(({ plugin: e }) => e.remotePluginId === i);
  return c == null || !I(o, s).has(i)
    ? !1
    : (
        await v({
          scope: e,
          authPolicy: c.plugin.authPolicy,
          codexHome: void 0,
          hostId: r,
          plugin: c,
          queryClient: e.queryClient,
          windowType: `electron`,
        })
      ).length === 0;
}
function I(e, t) {
  let n = new Set(
      t.filter((e) => e.isAccessible && e.isEnabled).map((e) => D(e.id)),
    ),
    r = (e) => n.has(D(e));
  return new Set(
    e.flatMap(({ plugin: e, canonicalAppId: t, servicePlugin: n }) => {
      let i = n == null ? null : s(n),
        a = i?.apps.map(({ id: e }) => e) ?? [];
      return (
        a.length === 0 && t != null && a.push(t),
        e.installed &&
        e.enabled &&
        e.availability === `AVAILABLE` &&
        e.remotePluginId != null &&
        a.every(r) &&
        (i?.appTemplates ?? []).every(
          (e) =>
            e.materializedAppIds.some(r) ||
            (e.canonicalConnectorId != null && r(e.canonicalConnectorId)),
        )
          ? [e.remotePluginId]
          : []
      );
    }),
  );
}
var L;
function R() {
  return (R = e(() => {
    (C(),
      M(),
      n(),
      E(),
      o(),
      r(),
      b(),
      d(),
      h(),
      (L = m(c, (e, { get: t }) => {
        if (e == null) return;
        let { accountId: n, hostId: r } = e;
        if (t(w) !== n || t(S) !== n || !x(r)) return;
        let { data: i } = t(y, { accountId: n, hostId: r, roots: void 0 }),
          { data: a } = t(j, r);
        if (i != null && a != null) return I(i, a);
      })));
  }))();
}
async function z(e, t) {
  let n = () => e.get(w) === t.accountId && e.get(T) === t.userId;
  if (!n() || !x(t.hostId)) return;
  let r = `${t.accountId}:${t.userId}:${t.notificationId}`,
    a = P.safeParse(t.pluginSuggestionReference).data,
    o =
      a == null
        ? void 0
        : JSON.stringify([t.accountId, t.userId, a, t.pluginId]),
    s = o == null ? void 0 : `acknowledged:${o}`,
    c = () => s != null && e.get(H).includes(s),
    l = (t = !1) => {
      let n = o == null ? [r] : [r, o];
      (s != null && (t || c()) && n.push(s),
        e.set(H, (e) => [
          ...e.filter((e) => !n.includes(e)).slice(-(64 - n.length)),
          ...n,
        ]));
    };
  if (e.get(H).includes(r)) {
    (o != null && !e.get(H).includes(o) && l(),
      B(e, t, c() ? `connected` : `notification_failed`));
    return;
  }
  let u = await F(e, t).catch(() => !1);
  if (!n() || e.get(H).includes(r)) return;
  if (!u) {
    B(e, t, `failed`);
    return;
  }
  B(e, t, `connected`);
  let d = c() || (o != null && e.get(H).includes(o));
  if ((l(), a == null || d)) {
    B(e, t, c() ? `connected` : `notification_failed`);
    return;
  }
  try {
    if (
      (await i.safePost(`/messaging/plugin-suggestions/{reference}/continue`, {
        parameters: { path: { reference: a } },
        requestBody: { connected_plugin_ids: [t.pluginId] },
        additionalHeaders: { [g]: t.accountId },
        expectedIdentity: { accountId: t.accountId, userId: t.userId },
        retry: `never`,
        expectedErrorStatuses: [400, 403, 404, 424, 502],
      }),
      !n())
    )
      return;
    (l(!0), B(e, t, `connected`));
  } catch {
    B(e, t, c() ? `connected` : `notification_failed`);
  }
}
function B(e, t, n) {
  let { accountId: r, userId: i, widgetId: a } = t;
  e.get(w) === r &&
    e.get(T) === i &&
    e.set(V, { accountId: r, userId: i, widgetId: a }, (e) => ({
      ...e,
      plugins: { ...e.plugins, [t.pluginId]: n },
    }));
}
var V, H;
function U() {
  return (U = e(() => {
    (C(),
      k(),
      O(),
      E(),
      l(),
      b(),
      d(),
      a(),
      R(),
      N(),
      (V = f(c, (e) => ({ plugins: {} }))),
      (H = p(`aeon-plugin-suggestion-receipts-v1`, [], {
        coerceStoredValue: (e) => _(u()).safeParse(e).data ?? [],
      })));
  }))();
}
export { L as a, B as i, U as n, R as o, V as r, z as t };
//# sourceMappingURL=installation-state-b782b33a43b3.js.map
