import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bdn as t,
  Bvt as n,
  DCt as r,
  Gdn as i,
  Gvt as a,
  Hdn as o,
  Ldn as s,
  OCt as c,
  Rdn as l,
  S0t as u,
  Sdn as d,
  Tdn as f,
  Zft as p,
  _qt as m,
  aqt as h,
  cft as g,
  fqt as _,
  ikt as v,
  lkt as y,
  mkt as b,
  qdn as x,
  rqt as S,
  udn as C,
  ukt as w,
  vYt as T,
} from "./app-shared-122c56612a72.js";
import { XDn as E, YDn as D } from "./app-initial-69cd8dbddec5.js";
function O(e, t, n) {
  let r = JSON.stringify([n.userId, n.accountId, t]);
  try {
    return (
      _(j, {
        entries: {
          [r]: { value: I.parse({ ...n, expiresAt: Date.now() + N }) },
        },
        maxEntries: M,
      }),
      e.set(P, S(j)),
      !0
    );
  } catch {
    return !1;
  }
}
function k(e, t) {
  let n = F.safeParse(S(j));
  if (!n.success) return;
  let r = {};
  for (let [i, a] of Object.entries(n.data)) {
    let n = I.safeParse(a);
    n.success &&
      n.data.userId === e.get(y) &&
      n.data.accountId === e.get(p) &&
      n.data.context.interactionId === t &&
      (r[i] = null);
  }
  Object.keys(r).length > 0 && (_(j, { entries: r }), e.set(P, S(j)));
}
async function A(e, t, r) {
  await Promise.all([m(), e.when((e) => e.get(w).status !== `loading`)]);
  let i = e.get(w),
    a = e.get(p),
    o = e.get(y);
  if (
    i.status !== `allowed` ||
    !(`accountId` in i) ||
    a == null ||
    i.accountId !== a ||
    e.get(v) !== a ||
    o == null
  )
    throw new DOMException(`Business Agent account unavailable`, `AbortError`);
  let s = F.parse(e.get(P) ?? S(j)),
    c = I.parse(s[JSON.stringify([o, a, t])]);
  if (
    c.userId !== o ||
    c.accountId !== a ||
    c.context.gizmoId !== r ||
    c.expiresAt <= Date.now()
  )
    throw new DOMException(`Business Agent draft unavailable`, `AbortError`);
  let l = !1,
    d = e.watch(({ get: e }) => {
      l = l || e(y) !== o || e(p) !== a || e(v) !== a;
    });
  try {
    let t = D.parse(
      await n.safePost(
        `/gizmos/business-agents/{business_agent_id}/interactions`,
        {
          parameters: {
            path: { business_agent_id: c.context.businessAgentId },
          },
          additionalHeaders: {
            "ChatGPT-Account-ID": a,
            [u]: a,
            "x-openai-business-agent-interaction-id": c.context.interactionId,
          },
        },
      ),
    );
    if (
      l ||
      e.get(y) !== o ||
      e.get(p) !== a ||
      e.get(v) !== a ||
      t.business_agent_id !== c.context.businessAgentId ||
      t.underlying_gizmo_id !== r ||
      t.interaction_id !== c.context.interactionId
    )
      throw new DOMException(`Business Agent identity changed`, `AbortError`);
    return {
      accountId: a,
      userId: o,
      status: `ready`,
      context: {
        ...c.context,
        privacyPolicyUrl: t.privacy_policy_url,
        animateDisclosure: !1,
      },
    };
  } finally {
    d();
  }
}
var j, M, N, P, F, I;
function L() {
  return (L = e(() => {
    (T(),
      C(),
      b(),
      h(),
      r(),
      a(),
      g(),
      E(),
      (j = `chatgpt-business-agent-drafts-v1`),
      (M = 100),
      (N = 864e5),
      (P = c(j, void 0)),
      (F = t(o(), i())),
      (I = l({
        userId: o().min(1),
        accountId: o().min(1),
        expiresAt: s(),
        context: l({
          businessAgentId: o().min(1),
          gizmoId: o().min(1),
          interactionId: x(),
          businessName: o().optional(),
          logoUrl: o().optional(),
          notice: o().optional(),
          headerColor: o().optional(),
          conversationStarters: d(o()).max(4).optional(),
          disablePrefill: f().optional(),
          showDisclosureModal: f().optional(),
          showConversationStarters: f(),
        }),
      })));
  }))();
}
export { O as i, A as n, k as r, L as t };
//# sourceMappingURL=draft-state-d31dc80d9957.js.map
