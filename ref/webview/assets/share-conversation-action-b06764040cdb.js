import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  EAt as t,
  GJt as n,
  KJt as r,
  P7t as i,
  SAt as a,
  f7t as o,
} from "./app-shared-122c56612a72.js";
import {
  $Sn as s,
  AEt as c,
  Akn as l,
  BSn as u,
  BTt as d,
  Dpn as f,
  M4t as p,
  Opn as m,
  Ubn as h,
  Ucn as g,
  Vkn as _,
  Wxn as v,
  Xkn as y,
  Zcn as b,
  jEt as x,
  kbn as S,
  v4t as C,
  zTt as w,
  zkn as T,
} from "./app-initial-69cd8dbddec5.js";
import {
  Qv as E,
  Zv as D,
  dv as O,
  hv as k,
  ny as A,
  ry as j,
  ty as M,
  uv as N,
} from "./app-primary-1a9a7a89414a.js";
function P({
  scope: e,
  allowedModelSlug: t,
  conversationId: n,
  isTemporaryChat: r,
}) {
  return async (i) => {
    let o = i.action_v2;
    if (o.action_enum !== `regenerate` || (t != null && o.model_slug !== t))
      return !1;
    let s = e.get(T, n);
    if (s == null) return !1;
    let c = e.get(E, { conversationId: n, messageId: s }),
      l = e.get(D, n);
    if (c == null) return !1;
    let u = a(l, o.model_slug),
      d = {
        ...M(c.message, l, {
          slug: o.model_slug,
          thinkingEffort: null,
          versionId: u,
        }),
        slug: o.model_slug,
        versionId: u,
      };
    return (
      o.update_model_picker &&
        b(e, n, { slug: o.model_slug, thinkingEffort: null, versionId: u }),
      await j(e, {
        conversationId: n,
        isTemporaryChat: r,
        messageId: s,
        retry: { model: d, source: `beacon` },
      }),
      !0
    );
  };
}
function F() {
  return (F = e(() => {
    (g(), t(), v(), A());
  }))();
}
function I({ scope: e, canShare: t, conversationId: n }) {
  if (t && n != null)
    return (t) => {
      let r = t.action_v2;
      return r.action_enum !== `share_conversation` ||
        r.conversation_id !== n ||
        r.current_node_id.trim().length === 0
        ? !1
        : d(
            e,
            n,
            r.title,
            null,
            r.current_node_id,
            c.CHATGPT_SHARE_FLOW_SOURCE_BEACON,
          );
    };
}
function L(e) {
  return e.some(
    (e) =>
      e.action_v2.action_enum === `share_conversation` ||
      (e.action_v2.action_enum === `dropdown` &&
        e.action_v2.items.some(
          (e) => e.action_v2.action_enum === `share_conversation`,
        )),
  );
}
function R({
  action: e,
  getActionOverride: t,
  shareConversationEligible: n,
  shareConversationOverride: r,
}) {
  return e.action_v2.action_enum === `share_conversation`
    ? n == null
      ? N
      : n && r != null
        ? r
        : O
    : t?.(e);
}
var z;
function B() {
  return (B = e(() => {
    (x(),
      o(),
      k(),
      r(),
      h(),
      w(),
      m(),
      u(),
      v(),
      C(),
      (z = i(n, (e, { get: t }) => {
        let n = t(l, e),
          r = t(_, e),
          i = t(S, n),
          a = i.data;
        if (!r && n != null && a == null && i.isLoading) return;
        let o = t(y, e) ?? (a == null ? null : p(a)),
          c = t(f, o),
          u = c.data;
        if (!(o != null && u == null && c.isLoading))
          return (r || a != null) && (o == null || s(u));
      })));
  }))();
}
export { B as a, L as i, I as n, P as o, R as r, F as s, z as t };
//# sourceMappingURL=share-conversation-action-b06764040cdb.js.map
