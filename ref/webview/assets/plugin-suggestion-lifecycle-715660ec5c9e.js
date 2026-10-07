import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  APt as n,
  GJt as r,
  HSt as i,
  KJt as a,
  LSt as o,
  NPt as s,
  P7t as c,
  W7t as l,
  f7t as u,
  mkt as d,
} from "./app-shared-122c56612a72.js";
import {
  BP as f,
  Gbn as p,
  IP as m,
  Kkn as h,
  MOn as g,
  POn as _,
  Ubn as v,
  VP as y,
  Wxn as b,
  Zv as x,
  kbn as S,
  lcn as C,
  mAn as w,
  nEn as T,
  pAn as E,
  rAn as D,
  ucn as O,
  zkn as k,
} from "./app-initial-69cd8dbddec5.js";
function A(e) {
  let t = e.metadata.attribution_id;
  return (
    e.metadata.html_asset_pointer ===
      `internal://plugin-management-suggestions` &&
    e.metadata.distribution_channel === `openai` &&
    t === `connector_openai_plugin_management` &&
    e.metadata.resolved_pineapple_uri === `connectors://${t}` &&
    e.toolResult.isError !== !0
  );
}
function j(e, t) {
  let n = o(e),
    r = n.findIndex((e) => i(e) === t);
  if (r < 0) return !0;
  let a = (e) =>
      w(e) && e.metadata?.is_visually_hidden_from_conversation !== !0,
    s = n.findLast(a),
    c = n.slice(0, r + 1).findLast(a);
  if (
    s === c &&
    n.findLast(w)?.metadata?.is_visually_hidden_from_conversation === !0
  )
    return !1;
  let l = T(n).get(t);
  return l == null ? s != null && c != null && s !== c : !l;
}
async function M(e, t) {
  let r = e.get(n)?.key,
    i = () => !1;
  if (!i()) return !1;
  if (e.get(h, t.conversationId) == null)
    try {
      await e.query.fetch(S, t.conversationId);
    } catch {
      return !1;
    }
  if (!i() || e.get(D, t.conversationId) != null) return !1;
  let a = e.get(h, t.conversationId),
    o = a?.[t.messageId]?.message,
    s = o == null ? null : g(o, void 0);
  if (a == null || s == null || !A(s)) return !1;
  let c = y
      .safeParse(s.toolResult.structuredContent)
      .data?.suggestions.find((e) => e.plugin_id === t.pluginId),
    l = C(e, t.conversationId, t.messageId, s.metadata),
    u = f.safeParse(l?.getState(e) ?? {});
  if (c == null || l == null || !u.success) return !1;
  if (u.data.connectedPluginIds?.includes(t.pluginId)) return !0;
  let d = {
      ...u.data,
      connectedPluginIds: [...(u.data.connectedPluginIds ?? []), t.pluginId],
    },
    m = await l.save(d, !0, { optimistic: !1 });
  if (!i() || !m.ok || l.getState(e) !== d) return !1;
  let _ = e.get(n);
  return (
    _ != null &&
      _.key === r &&
      p(e, t.conversationId) &&
      !e.get(P, { conversationId: t.conversationId, messageId: t.messageId }) &&
      e.set(N, { ...t, pluginName: c.display_name, locationKey: _.key }),
    !0
  );
}
var N, P;
function F() {
  return (F = e(() => {
    (u(),
      x(),
      t(),
      d(),
      m(),
      s(),
      a(),
      v(),
      b(),
      E(),
      O(),
      _(),
      (N = l(r, () => null)),
      (P = c(r, (e, { get: t }) => {
        if (e == null) return !1;
        let { conversationId: n, messageId: r } = e,
          i = t(h, n);
        return i != null && j({ mapping: i, current_node: t(k, n) }, r);
      })));
  }))();
}
export { P as a, j as i, N as n, M as o, A as r, F as t };
//# sourceMappingURL=plugin-suggestion-lifecycle-715660ec5c9e.js.map
