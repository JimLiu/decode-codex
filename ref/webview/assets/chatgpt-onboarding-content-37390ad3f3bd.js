import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BPt as n,
  GJt as r,
  KJt as i,
  L7t as a,
  QMt as o,
  ZRt as s,
  Zft as c,
  _7t as l,
  aAt as u,
  cNt as d,
  cft as f,
  dDt as p,
  eln as m,
  f7t as h,
  iFt as g,
  iOt as _,
  lkt as v,
  m7t as y,
  mDt as b,
  mkt as x,
  oAt as ee,
  pDt as S,
  rFt as C,
  rNt as w,
  rkt as T,
  sMt as E,
  sNt as D,
  sfn as te,
  tFt as O,
  tNt as ne,
  ukt as re,
  zPt as ie,
} from "./app-shared-122c56612a72.js";
import {
  FEt as ae,
  MEt as k,
  Qet as A,
  Zet as j,
} from "./app-initial-69cd8dbddec5.js";
import {
  Fs as M,
  Is as N,
  Ns as P,
  Ps as F,
} from "./app-primary-1a9a7a89414a.js";
import {
  a as I,
  i as L,
  o as R,
  r as z,
  s as B,
} from "./chatgpt_conversational_onboarding-f7deb0d60fff.js";
import { n as V, t as H } from "./chatgpt-onboarding-dialog-645682f78850.js";
function U(e, t) {
  if (!G(e, t) || e.get(w)) return null;
  let n = e.get(ne);
  if (n == null) return null;
  let r = n.getLayer(`4200615758`).get(`variant`, `empty_thread`);
  switch ((n.flush().catch(() => {}), r)) {
    case `personalized`:
    case `generic`:
    case `interview`:
    case `use_case_pills`:
    case `use_case_pills_interactive`:
    case `use_case_inline_followups`:
    case `resurrected_use_case_pills_interactive`:
    case `imagegen_waiting_cta`:
      return r;
    default:
      return `empty_thread`;
  }
}
function W(e, t) {
  return !b(t.search) && G(e, t);
}
function G(e, t) {
  return K(e, t) === `eligible`;
}
function K(e, { accountId: t, pathname: n, search: r }) {
  let i = e.get(re);
  return i.status !== `allowed` ||
    `debugOverride` in i ||
    i.accountId !== t ||
    i.plan !== E.FREE ||
    e.get(c) !== t ||
    e.get(v) == null ||
    e.get(P, t) !== `eligible` ||
    u(`oai-scao`) === `true` ||
    j(n, r)
    ? `ineligible`
    : e.get(T).status === `loading`
      ? `loading`
      : i.accountStructure === `personal`
        ? `eligible`
        : `ineligible`;
}
function q() {
  return (q = e(() => {
    (x(), f(), S(), o(), ee(), _(), M(), A());
  }))();
}
async function oe(e, r) {
  if (e.get(J, r) != null) return;
  let { pathname: i = `/`, search: a = `` } = e.get(O),
    o = e.get(v);
  if (
    o == null ||
    K(e, { accountId: r, pathname: i, search: a }) === `ineligible`
  )
    return;
  e.set(J, r, {
    userId: o,
    status: `starting`,
    serverThreadId: null,
    variant: null,
  });
  let s = () => {
      let t = e.get(O);
      return (
        e.get(v) === o &&
        W(e, {
          accountId: r,
          pathname: t.pathname ?? `/`,
          search: t.search ?? ``,
        })
      );
    },
    l = () => {
      let t = e.get(J, r);
      t?.userId === o && e.set(J, r, { ...t, status: `settled` });
    };
  if (
    (await e.when((e) => {
      if (e.get(c) !== r || e.get(v) !== o) return !0;
      let { pathname: t = `/`, search: n = `` } = e.get(O),
        i = K(e, { accountId: r, pathname: t, search: n });
      return i === `ineligible` || (i === `eligible` && !e.get(w));
    }),
    e.get(c) !== r || e.get(v) !== o)
  ) {
    l();
    return;
  }
  let u = e.get(O),
    d = U(e, {
      accountId: r,
      pathname: u.pathname ?? `/`,
      search: u.search ?? ``,
    });
  if (
    (e.set(J, r, {
      userId: o,
      status: `starting`,
      serverThreadId: null,
      variant: d,
    }),
    d == null || d === `empty_thread`)
  ) {
    (d === `empty_thread` &&
      t(e, L, {
        reason: `empty_thread`,
        redirectTarget: `empty_thread`,
        variant: d,
      }),
      l());
    return;
  }
  if (b(u.search ?? ``)) {
    (t(e, L, {
      reason: `history_disabled`,
      redirectTarget: `none`,
      variant: d,
    }),
      l());
    return;
  }
  t(e, I, { redirectTarget: `empty_thread_autostart`, variant: d });
  let f = null,
    p = !1,
    m = (n) => {
      if ((l(), p || e.get(c) !== r || e.get(v) !== o)) return;
      p = !0;
      let i = f == null ? `missing_conversation_id` : `success`;
      (n !== `completed` &&
        (i = f == null ? `error` : `stream_error_after_conversation_id`),
        t(e, z, {
          conversationId: f ?? void 0,
          redirectTarget: `empty_thread_autostart`,
          status: i,
          variant: d,
        }));
    },
    h =
      d === `resurrected_use_case_pills_interactive`
        ? `oai/apps/resurrectedUserOnboardingAutostartCreated/v1/${o}`
        : `oai/apps/conversationalOnboardingAutostartCreated/v1/${o}`,
    g = async () => {
      if (!s()) {
        l();
        return;
      }
      try {
        if (localStorage.getItem(h) === `true`) {
          l();
          return;
        }
      } catch {}
      let t = e.get(n),
        i =
          d === `interview`
            ? t.formatMessage({
                id: `chatgpt.new-onboarding.conversational-onboarding.conversation.title.interview`,
                defaultMessage: `Customize ChatGPT`,
                description: `Title for the ChatGPT conversation created during the interview variant of conversational onboarding for new users.`,
              })
            : t.formatMessage({
                id: `chatgpt.new-onboarding.conversational-onboarding.conversation.title`,
                defaultMessage: `Welcome to ChatGPT`,
                description: `Default title for the ChatGPT conversation created during conversational onboarding for new users. Used for all variants except the interview variant.`,
              });
      try {
        ((await ae(e, {
          prompt: t.formatMessage({
            id: `chatgpt.new-onboarding.conversational-onboarding.bootstrap.kickoff-prompt`,
            defaultMessage: `Write the first assistant message for this onboarding conversation.`,
            description: `Hidden user message sent programmatically to start a new user's conversational onboarding conversation. It instructs ChatGPT to write the first assistant reply and is not shown in the conversation UI.`,
          }),
          realAuthor: `onboarding`,
          messageMetadata: {
            is_visually_hidden_from_conversation: !0,
            onboarding: { conversation_title: i, system_hint_variant: d },
          },
          isOnboardingConversation: !0,
          conversationMode: `primary_assistant`,
          systemHints: [`onboarding`],
          isSubmissionCurrent: s,
          onServerThreadIdChange: (t) => {
            f = t;
            try {
              localStorage.setItem(h, `true`);
            } catch {}
            e.set(J, r, {
              userId: o,
              status: `settled`,
              serverThreadId: f,
              variant: d,
            });
          },
          onCompletion: m,
        })) ?? m(`completed`),
          await e.when(({ get: e }) => e(J, r)?.status !== `starting`));
      } catch {
        m(`failed`);
      }
    };
  navigator.locks == null
    ? g()
    : navigator.locks
        .request(
          d === `resurrected_use_case_pills_interactive`
            ? `chatgpt-conversational-onboarding-autostart:resurrected:${o}`
            : `chatgpt-conversational-onboarding-autostart:${o}`,
          { ifAvailable: !0 },
          (e) => (e == null ? l() : g()),
        )
        .catch(l);
}
async function se(e, n) {
  if (!e.get(Y, n)) {
    e.set(Y, n, !0);
    try {
      await e.when(
        ({ get: e }) =>
          e(J, n)?.status !== `starting` ||
          e(c) !== n ||
          (e(J, n)?.variant != null && b(e(O).search ?? ``)) ||
          e(v) !== e(J, n)?.userId,
      );
      let { pathname: r = `/`, search: i = `` } = e.get(O),
        a = e.get(J, n),
        o = a?.variant,
        s =
          o != null &&
          a?.userId === e.get(v) &&
          (o === `empty_thread` || !b(i)) &&
          G(e, { accountId: n, pathname: r, search: i });
      (s &&
        t(e, R, {
          redirectTarget:
            o === `empty_thread` ? `empty_thread` : `empty_thread_autostart`,
          variant: o,
        }),
        F(e, n),
        s && g(e, a.serverThreadId == null ? `/` : p(a.serverThreadId)));
    } finally {
      e.set(Y, n, !1);
    }
  }
}
var J, Y;
function X() {
  return (X = e(() => {
    (B(),
      h(),
      C(),
      x(),
      f(),
      k(),
      S(),
      ie(),
      s(),
      i(),
      o(),
      q(),
      M(),
      (J = a(r, (e) => null)),
      (Y = a(r, (e) => !1)));
  }))();
}
function ce(e) {
  let t = (0, Z.c)(9),
    { accountId: n } = e,
    i = y(r),
    a = l(Y, n),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = D().statsigContext.country ?? null), (t[0] = o))
    : (o = t[0]);
  let s, c;
  t[1] !== n || t[2] !== i
    ? ((s = () => {
        (N(i, n), oe(i, n));
      }),
      (c = () => {
        se(i, n);
      }),
      (t[1] = n),
      (t[2] = i),
      (t[3] = s),
      (t[4] = c))
    : ((s = t[3]), (c = t[4]));
  let u;
  return (
    t[5] !== a || t[6] !== s || t[7] !== c
      ? ((u = (0, Q.jsx)(H, {
          country: o,
          isContinuing: a,
          onShown: s,
          onContinue: c,
        })),
        (t[5] = a),
        (t[6] = s),
        (t[7] = c),
        (t[8] = u))
      : (u = t[8]),
    u
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = te()), h(), d(), i(), X(), V(), M(), (Q = m()));
  }))();
}
$();
export { ce as ChatGptOnboardingContent };
//# sourceMappingURL=chatgpt-onboarding-content-37390ad3f3bd.js.map
