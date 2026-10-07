import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $ft as t,
  BPt as n,
  Hpt as r,
  JH as i,
  Vpt as a,
  W$t as o,
  YH as s,
  Zft as c,
  ckt as l,
  lkt as u,
  mkt as d,
  vYt as f,
  zPt as p,
} from "./app-shared-122c56612a72.js";
import {
  Akn as m,
  FEt as h,
  MEt as g,
  Mdn as _,
  Ndn as v,
  Ubn as y,
  Wxn as b,
  ait as x,
  iit as S,
  j1t as C,
  k1t as w,
  kCn as T,
  kbn as E,
} from "./app-initial-69cd8dbddec5.js";
import { i as D, n as O, r as k, t as A } from "./target-ee6188f9174f.js";
import { n as j, t as M } from "./plugin-suggestion-lifecycle-715660ec5c9e.js";
async function N(e, t, n, r) {
  let o = e.get(c),
    s = e.get(u),
    d = e.get(l);
  if (o == null || s == null || d == null) return null;
  let f = await i(
    e,
    {
      accountId: o,
      hostId: t,
      roots: void 0,
      productContext: r?.productContext,
    },
    `other`,
  );
  if (
    o !== e.get(c) ||
    s !== e.get(u) ||
    d !== e.get(l) ||
    (r?.hostedAccountId != null && r.hostedAccountId !== o)
  )
    return null;
  let p = f.find((e) => e.plugin.remotePluginId === n),
    m = p?.onboardingSkill;
  if (p == null || m == null) return null;
  let h = r?.postInstallPluginSuggestion;
  if (h != null && (h.accountId !== o || h.userId !== s || h.pluginId !== n))
    return null;
  let g =
      r?.conversation?.type === `chatgpt`
        ? r.conversation.conversationId
        : h?.conversationId,
    _ =
      t === `durable` &&
      r?.conversation?.type !== `chatgpt` &&
      r?.productContext !== `chatgpt`;
  return {
    plugin: p,
    skill: {
      name: m.name,
      path: _
        ? `skill://${encodeURIComponent(n)}/${encodeURIComponent(m.name)}`
        : w(m.id, { accountId: o, userId: s }),
    },
    target: _
      ? {
          type: `app-server`,
          hostId: t,
          conversationId:
            r?.conversation?.type === `app-server`
              ? r.conversation.conversationId
              : r?.pendingElicitationReply?.conversationId,
          pendingElicitationReply: r?.pendingElicitationReply,
          account: { accountId: o, userId: s },
        }
      : {
          type: `chatgpt`,
          account: { accountId: o, userId: s, requestUserId: d },
          pluginId: n,
          skillId: m.id,
          conversationId: g == null ? void 0 : a(g),
        },
  };
}
async function P(e, t, r) {
  let i = () =>
      e.get(c) === t.account.accountId &&
      e.get(u) === t.account.userId &&
      e.get(l) === t.account.requestUserId,
    a = {
      status: `failed`,
      message: e.get(n).formatMessage({
        id: `plugins.onboarding.startFailed`,
        defaultMessage: `Couldn’t start setup. Please try again`,
        description: `Error when starting a plugin setup conversation fails`,
      }),
    };
  if (!i()) return a;
  let s = { selected_hazelnuts: [t.skillId] },
    d = [`plugin:${t.pluginId}`],
    f = e.get(m, t.conversationId ?? null);
  if (t.conversationId != null && f == null) return a;
  let p = e.get(j);
  try {
    let n;
    if (f != null) {
      if (
        (await e.query.getOrFetch(E, f),
        !i() ||
          !e.get(D, t) ||
          !(await x(e, {
            conversationId: f,
            prompt: r,
            messageMetadata: s,
            systemHints: d,
            isSubmissionCurrent: i,
            requireDispatchAcceptance: !0,
          })))
      )
        return a;
      n = f;
    } else {
      if ((await e.query.getOrFetch(T), !i() || !A(e, t))) return a;
      let o = e.get(_, `tpp`),
        c = await h(e, {
          conversationOrigin: `tpp`,
          projectId: null,
          prompt: r,
          messageMetadata: s,
          systemHints: d,
          model: o.slug,
          thinkingEffort: o.thinkingEffort,
          tppExecutionTarget: null,
          isSubmissionCurrent: i,
          requireDispatchAcceptance: !0,
        });
      if (c == null) return a;
      n = c.serverConversationId ?? c.conversationId;
    }
    return (
      p?.accountId === t.account.accountId &&
        p.userId === t.account.userId &&
        p.pluginId === t.pluginId &&
        (f == null || p.conversationId === f) &&
        e.get(j) === p &&
        e.set(j, null),
      { status: `started`, route: O(t, n) }
    );
  } catch (e) {
    return { status: `failed`, message: o(e) };
  }
}
function F() {
  return (F = e(() => {
    (f(), t(), d(), y(), S(), v(), r(), b(), g(), M(), C(), p(), s(), k());
  }))();
}
F();
export { N as loadHostedPluginOnboarding, P as startChatGptPluginOnboarding };
//# sourceMappingURL=hosted-1b3d6d1445cb.js.map
