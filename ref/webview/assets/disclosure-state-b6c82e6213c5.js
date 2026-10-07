import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  Bvt as n,
  GJt as r,
  Gvt as i,
  KJt as a,
  NPt as o,
  S0t as s,
  W7t as c,
  Zft as l,
  cft as u,
  f7t as d,
  ikt as f,
  lkt as p,
  mkt as m,
  vYt as h,
} from "./app-shared-122c56612a72.js";
function g(e, n) {
  if (
    (e.set(x, n == null ? null : { ...n, ready: !1, presented: !1 }), n == null)
  )
    return;
  let r = e.get(t)?.key,
    i;
  e.when(({ get: a }) => {
    let o = a(x),
      s = a(t);
    if (
      (i == null &&
        s?.state?.initialChatGptConversationId === n.conversationId &&
        (i = s.key),
      o?.conversationId !== n.conversationId)
    )
      return !0;
    let c =
      a(p) !== n.userId ||
      a(f) !== n.accountId ||
      a(l) !== n.accountId ||
      (s?.key !== r && s?.key !== i) ||
      (i != null && s?.key !== i);
    return (c && e.set(x, null), c);
  });
}
function _(e, t, n) {
  let r = e.get(x);
  if (r?.conversationId !== t) return;
  let i = { ...r, disclosure: n ?? void 0, ready: !0 },
    a = b(i),
    o = e.get(S);
  (n?.viewed === !0 && e.set(S, new Set([...o, ...a])),
    e.set(x, n?.viewed === !0 || a.some((e) => o.has(e)) ? null : i));
}
function v(e, t) {
  e.get(x)?.conversationId === t && e.set(x, null);
}
function y(e, t) {
  let r = e.get(x);
  r?.conversationId === t &&
    r.ready &&
    !r.presented &&
    e.get(p) === r.userId &&
    e.get(f) === r.accountId &&
    e.get(l) === r.accountId &&
    (e.set(x, { ...r, presented: !0 }),
    e.set(S, (e) => new Set([...e, ...b(r)])),
    r.disclosure != null &&
      n
        .safePost(`/gizmos/business-agents/disclosures/viewed`, {
          additionalHeaders: {
            "ChatGPT-Account-ID": r.accountId,
            [s]: r.accountId,
          },
          requestBody: {
            advertiser_id: r.disclosure.advertiser_id,
            version: r.disclosure.version,
          },
        })
        .catch(() => {}));
}
function b(e) {
  let t = [JSON.stringify([e.userId, `fallback`, e.advertiserId])];
  return (
    e.disclosure != null &&
      t.push(
        JSON.stringify([
          e.userId,
          e.disclosure.advertiser_id,
          e.disclosure.version,
        ]),
      ),
    t
  );
}
var x, S;
function C() {
  return (C = e(() => {
    (d(),
      h(),
      m(),
      o(),
      a(),
      i(),
      u(),
      (x = c(r, null, {
        onMount: (e) => {
          let t = () => e(null);
          return (
            window.addEventListener(`pagehide`, t),
            () => window.removeEventListener(`pagehide`, t)
          );
        },
      })),
      (S = c(r, () => new Set())));
  }))();
}
export { g as a, C as i, x as n, _ as o, v as r, y as t };
//# sourceMappingURL=disclosure-state-b6c82e6213c5.js.map
