const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./submit-chatgpt-completion-26b17af7dbdb.js",
      "./app-initial-69cd8dbddec5.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BPt as n,
  QMt as r,
  Qun as i,
  UPt as a,
  YPt as o,
  dDt as s,
  mDt as c,
  pDt as l,
  tNt as u,
  zPt as d,
} from "./app-shared-122c56612a72.js";
import {
  Mdn as f,
  Ndn as p,
  Ubn as m,
  kCn as h,
} from "./app-initial-69cd8dbddec5.js";
import { db as g, lb as _, sb as v } from "./app-primary-1a9a7a89414a.js";
import { o as y, r as b } from "./state-56fce5fd92b1.js";
async function x(e, { flowId: t, conversationTitle: n, completion: r }) {
  let { submitChatGPTCompletion: a } = await i(
      async () => {
        let { submitChatGPTCompletion: e } = await import(
          `./submit-chatgpt-completion-26b17af7dbdb.js`
        );
        return { submitChatGPTCompletion: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
      import.meta.url,
    ),
    o = r.messageMetadata?.onboarding;
  return a(e, {
    ...r,
    messageMetadata: {
      ...r.messageMetadata,
      onboarding: {
        ...(typeof o == `object` && o && !Array.isArray(o) ? o : {}),
        conversation_title: n,
        framework: { state: `kickoff`, flow_id: t },
      },
    },
  });
}
function S() {
  return (S = e(() => {
    t();
  }))();
}
async function C(e, { flowId: t, search: r, navigate: i, signal: a }) {
  let l = e.get(_),
    d = e.get(u);
  if (
    l == null ||
    d == null ||
    c(r) ||
    a?.aborted ||
    (t === `work_setup` &&
      d.getExperiment(`364966874`).get(`new_static_onboarding_flow`, !1)) ||
    !d.getLayer(`1014417540`).get(`use_work_setup_flow`, !1)
  )
    return `legacy`;
  if (e.get(y, l) != null) return `not_started`;
  let f = e.get(g, l),
    p = new AbortController(),
    m = a == null ? p.signal : AbortSignal.any([p.signal, a]),
    b = () => !m.aborted && v(e, l) && e.get(g, l) === f;
  e.set(y, l, t);
  let S = e.watch((e) => {
      (!v(e, l) || e.get(g, l) !== f) && p.abort();
    }),
    C = e.get(n);
  try {
    if ((await e.query.getOrFetch(h), !b())) return `not_started`;
    let n = w(e, t),
      r = await x(e, {
        ...n,
        completion: {
          ...n.completion,
          startupSignal: m,
          requireDispatchAcceptance: !0,
        },
      });
    if (!b()) return `not_started`;
    if (r == null) throw Error(`Work onboarding dispatch was not accepted`);
    return (await i(s(r.serverConversationId ?? r.conversationId)), `started`);
  } catch {
    b() &&
      e.get(o).warning(
        C.formatMessage({
          id: `workOnboarding.submitError`,
          defaultMessage: `Couldn't start task. Please try again`,
          description: `Toast when a Work starter task fails before submission`,
        }),
      );
  } finally {
    (S(), e.get(g, l) === f && e.get(y, l) === t && e.set(y, l, null));
  }
  return `not_started`;
}
function w(e, t) {
  let r = e.get(n),
    i = e.get(f, `tpp`);
  return {
    flowId: t,
    conversationTitle: r.formatMessage({
      id: `chatgpt.tpp.onboarding.conversation.title.default`,
      defaultMessage: `Getting started`,
      description: `Default title for a Work onboarding conversation`,
    }),
    completion: {
      prompt:
        t === `work_setup`
          ? r.formatMessage({
              id: `chatgpt.tpp.onboarding.personalize.setup_prompt`,
              defaultMessage: `@setup my ChatGPT Work`,
              description: `Prompt that starts ChatGPT Work personalization`,
            })
          : r.formatMessage({
              id: `chatgpt.tpp.onboarding.welcome.personalized_preview.example.prompt`,
              defaultMessage: `Show me how ChatGPT Work can help based on my past chats`,
              description: `Prompt that starts a personalized preview of ChatGPT Work`,
            }),
      conversationOrigin: `tpp`,
      conversationMode: `primary_assistant`,
      realAuthor: `onboarding:work`,
      model: i.slug,
      thinkingEffort: i.thinkingEffort,
      messageMetadata: {
        followups_v2_followup_source: `conversational_onboarding_work`,
      },
    },
  };
}
function T() {
  return (T = e(() => {
    (m(), p(), S(), l(), a(), d(), r(), b());
  }))();
}
export { x as a, S as i, T as n, C as r, w as t };
//# sourceMappingURL=sheep-kickoff-83bcda67ad4c.js.map
