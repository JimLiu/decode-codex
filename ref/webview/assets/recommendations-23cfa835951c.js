import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  $Rt as r,
  DCt as i,
  FG as a,
  GJt as o,
  Hcn as s,
  J7 as c,
  KJt as l,
  LE as u,
  ME as ee,
  Nin as te,
  OCt as d,
  Oin as f,
  PE as ne,
  PG as p,
  QMt as m,
  Qpt as h,
  R7t as g,
  RE as _,
  Rin as re,
  Ucn as v,
  ZRt as y,
  _7t as ie,
  ajt as ae,
  cdn as oe,
  cfn as b,
  cjt as x,
  d6 as se,
  eln as S,
  f7t as C,
  gtt as ce,
  i6 as le,
  ikt as ue,
  j7t as w,
  ld as T,
  ldn as de,
  lkt as fe,
  m7t as pe,
  mkt as E,
  nMt as D,
  sfn as O,
  ud as k,
  ukt as A,
  vtt as j,
  y7t as M,
} from "./app-shared-122c56612a72.js";
import {
  BAn as N,
  Q7 as me,
  t9 as P,
  zAn as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as I,
  n as he,
  r as L,
  s as R,
} from "./chatgpt_tasks-da186264c842.js";
import { t as z } from "./shuffle-fbd6fc6eef6d.js";
function ge(e) {
  return [
    {
      suggested_automation_type: `scheduled_landing_meal_plan`,
      announcement_id: `scheduled_landing_meal_plan`,
      emoji: `🥗`,
      system_hint: null,
      title: e.formatMessage({
        id: `scheduled.landing.example.meal.title`,
        defaultMessage: `Weekly meal plan`,
        description: `Suggested task for weekly meal and grocery planning`,
      }),
      description: e.formatMessage({
        id: `scheduled.landing.example.meal.description`,
        defaultMessage: `Plan meals for the week and make a grocery list.`,
        description: `Description of the weekly meal plan suggestion`,
      }),
      user_message: e.formatMessage({
        id: `scheduled.landing.example.meal.prompt`,
        defaultMessage: `Help me set up a weekly meal plan with a grocery list. Ask about my dietary preferences, household size, and when I’d like to receive it before scheduling.`,
        description: `Initial prompt sent when selecting the meal plan example`,
      }),
    },
    {
      suggested_automation_type: `scheduled_landing_finances`,
      announcement_id: `scheduled_landing_finances`,
      emoji: `💰`,
      system_hint: null,
      title: e.formatMessage({
        id: `scheduled.landing.example.finance.title`,
        defaultMessage: `Weekly finances update`,
        description: `Suggested task for a weekly personal finance review`,
      }),
      description: e.formatMessage({
        id: `scheduled.landing.example.finance.description`,
        defaultMessage: `Review my recent spending, and anything that needs attention.`,
        description: `Description of the weekly finances suggestion`,
      }),
      user_message: e.formatMessage({
        id: `scheduled.landing.example.finance.prompt`,
        defaultMessage: `Help me set up a weekly review of my recent spending, recurring charges, and anything that needs attention. Ask which financial information I want to use and what day and time works for me before scheduling.`,
        description: `Initial prompt sent when selecting the finance example`,
      }),
    },
    {
      suggested_automation_type: `scheduled_landing_sleep`,
      announcement_id: `scheduled_landing_sleep`,
      emoji: `😴`,
      system_hint: null,
      title: e.formatMessage({
        id: `scheduled.landing.example.sleep.title`,
        defaultMessage: `Sleep coaching`,
        description: `Suggested task for improving sleep habits`,
      }),
      description: e.formatMessage({
        id: `scheduled.landing.example.sleep.description`,
        defaultMessage: `Track my sleep quality and help me improve my habits.`,
        description: `Description of the sleep coaching suggestion`,
      }),
      user_message: e.formatMessage({
        id: `scheduled.landing.example.sleep.prompt`,
        defaultMessage: `Help me set up a regular sleep check-in. Ask about my sleep goals, the information I’m comfortable sharing, and when I’d like to check in before scheduling.`,
        description: `Initial prompt sent when selecting the sleep example`,
      }),
    },
    {
      suggested_automation_type: `scheduled_landing_flights`,
      announcement_id: `scheduled_landing_flights`,
      emoji: `🛩`,
      system_hint: `search`,
      title: e.formatMessage({
        id: `scheduled.landing.example.flights.title`,
        defaultMessage: `Find flights for a trip`,
        description: `Suggested task for watching flight prices`,
      }),
      description: e.formatMessage({
        id: `scheduled.landing.example.flights.description`,
        defaultMessage: `Find the best deal on flights for an upcoming trip.`,
        description: `Description of the flight price suggestion`,
      }),
      user_message: e.formatMessage({
        id: `scheduled.landing.example.flights.prompt`,
        defaultMessage: `Help me set up a flight price watch for an upcoming trip. Ask where I’m flying from and to, my dates, budget, and how often to check. Notify me when there’s a good match.`,
        description: `Initial prompt sent when selecting the flight watch example`,
      }),
    },
    {
      suggested_automation_type: `scheduled_landing_email`,
      announcement_id: `scheduled_landing_email`,
      emoji: `✉️`,
      system_hint: null,
      title: e.formatMessage({
        id: `scheduled.landing.example.email.title`,
        defaultMessage: `Email monitor`,
        description: `Suggested task for noticing important emails`,
      }),
      description: e.formatMessage({
        id: `scheduled.landing.example.email.description`,
        defaultMessage: `Scan my emails and let me know anything that needs my attention.`,
        description: `Description of the email monitor suggestion`,
      }),
      user_message: e.formatMessage({
        id: `scheduled.landing.example.email.prompt`,
        defaultMessage: `Help me set up an email monitor that flags messages needing my attention. Ask which inbox or senders to watch, what counts as important, and how often to check before scheduling. Help me connect email if needed.`,
        description: `Initial prompt sent when selecting the email example`,
      }),
    },
  ];
}
var B, V;
function H() {
  return (H = e(() => {
    (b(),
      (B = S()),
      (V = (e) =>
        (0, B.jsxs)(`svg`, {
          width: 728,
          height: 17,
          viewBox: `0 0 728 17`,
          fill: `none`,
          preserveAspectRatio: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, B.jsx)(`defs`, {
              children: (0, B.jsx)(`pattern`, {
                id: `task-group-divider-wave`,
                width: 16,
                height: 17,
                patternUnits: `userSpaceOnUse`,
                children: (0, B.jsx)(`path`, {
                  d: `M0 6.5C2.66667 9.83333 5.33333 9.83333 8 6.5C10.6667 3.16667 13.3333 3.16667 16 6.5`,
                  stroke: `currentColor`,
                  strokeOpacity: 0.06,
                  strokeWidth: 1.5,
                  strokeLinecap: `round`,
                }),
              }),
            }),
            (0, B.jsx)(`rect`, {
              width: 728,
              height: 17,
              fill: `url(#task-group-divider-wave)`,
            }),
          ],
        })));
  }))();
}
function _e() {
  let e = (0, U.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, W.jsx)(`div`, {
          className: `mx-4 my-2 text-default`,
          "aria-hidden": !0,
          children: (0, W.jsx)(V, { className: `block w-full` }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = O()), H(), (W = S()));
  }))();
}
function K(e) {
  let t = (0, Ce.c)(87),
    {
      active: i,
      conversationId: l,
      disabled: u,
      emptyState: d,
      hasTaskRows: f,
      layout: ne,
      onSelect: p,
      visible: m,
    } = e,
    h = ne === void 0 ? `page` : ne,
    g = pe(o),
    _ = re(),
    { email: v } = a(),
    y = M(X),
    ae = M(A),
    oe = M(Te),
    b;
  t[0] === i ? (b = t[1]) : ((b = { enabled: i }), (t[0] = i), (t[1] = b));
  let { data: x } = M(Z, b),
    S;
  t[2] !== _ || t[3] !== h
    ? ((S = () => (h === `landing` ? (0, we.default)(ge(_).map(ye)) : [])),
      (t[2] = _),
      (t[3] = h),
      (t[4] = S))
    : (S = t[4]);
  let [C] = (0, J.useState)(S),
    ue = h === `landing` && y != null && ae.status === `allowed`,
    w;
  bb0: {
    if (!ue || (x?.length ?? 0) >= 6) {
      w = x;
      break bb0;
    }
    let e;
    if (t[5] !== C || t[6] !== _ || t[7] !== x) {
      let n = x ?? [],
        r = ge(_),
        i = new Set(n.map(ve)),
        a;
      t[9] === i
        ? (a = t[10])
        : ((a = (e) => !i.has(e.title.trim().toLocaleLowerCase())),
          (t[9] = i),
          (t[10] = a));
      let o = C.map((e) => r[e]).filter(a);
      ((e = [...n, ...o].slice(0, 6)),
        (t[5] = C),
        (t[6] = _),
        (t[7] = x),
        (t[8] = e));
    } else e = t[8];
    w = e;
  }
  let T = w,
    de = ie(n, `2220834113`),
    fe = ie(n, `834565546`),
    E = ie(n, `3092648596`),
    D = de || fe,
    O = (y == null ? void 0 : oe[y]) ?? !0,
    k;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = new Set()), (t[11] = k))
    : (k = t[11]);
  let j = (0, J.useRef)(k),
    N;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = new Set()), (t[12] = N))
    : (N = t[12]);
  let P = (0, J.useRef)(N),
    F;
  t[13] === v
    ? (F = t[14])
    : ((F = v?.endsWith(`@openai.com`)), (t[13] = v), (t[14] = F));
  let I = F === !0,
    R;
  t[15] !== l || t[16] !== I || t[17] !== g
    ? ((R = (e, t) => {
        Se(g, {
          action: `impression`,
          conversationId: l,
          isInternal: I,
          position: t,
          suggestion: e,
        });
      }),
      (t[15] = l),
      (t[16] = I),
      (t[17] = g),
      (t[18] = R))
    : (R = t[18]);
  let z = (0, J.useEffectEvent)(R),
    B;
  t[19] !== i ||
  t[20] !== l ||
  t[21] !== D ||
  t[22] !== O ||
  t[23] !== h ||
  t[24] !== z ||
  t[25] !== g ||
  t[26] !== T ||
  t[27] !== m
    ? ((B = () => {
        i &&
          m &&
          T != null &&
          T.length !== 0 &&
          (j.current.has(l) ||
            (j.current.add(l),
            r(g, he, {
              conversationId: l,
              type: L.CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_AUTOMATIONS_SECTION_IMPRESSION,
            })),
          (h !== `page` || !D || O) &&
            T.forEach((e, t) => {
              let n = l + `:` + e.suggested_automation_type;
              P.current.has(n) || (P.current.add(n), z(e, t));
            }));
      }),
      (t[19] = i),
      (t[20] = l),
      (t[21] = D),
      (t[22] = O),
      (t[23] = h),
      (t[24] = z),
      (t[25] = g),
      (t[26] = T),
      (t[27] = m),
      (t[28] = B))
    : (B = t[28]);
  let V;
  if (
    (t[29] !== i ||
    t[30] !== l ||
    t[31] !== D ||
    t[32] !== O ||
    t[33] !== h ||
    t[34] !== g ||
    t[35] !== T ||
    t[36] !== m
      ? ((V = [i, l, D, O, h, g, T, m]),
        (t[29] = i),
        (t[30] = l),
        (t[31] = D),
        (t[32] = O),
        (t[33] = h),
        (t[34] = g),
        (t[35] = T),
        (t[36] = m),
        (t[37] = V))
      : (V = t[37]),
    (0, J.useEffect)(B, V),
    !i || !m || T == null || T.length === 0)
  ) {
    let e;
    return (
      t[38] === d
        ? (e = t[39])
        : ((e = d == null ? null : (0, Y.jsx)(Y.Fragment, { children: d })),
          (t[38] = d),
          (t[39] = e)),
      e
    );
  }
  let H;
  t[40] !== l || t[41] !== I || t[42] !== p || t[43] !== g
    ? ((H = (e, t) => {
        (Se(g, {
          action: `selection`,
          conversationId: l,
          isInternal: I,
          position: t,
          suggestion: e,
        }),
          p(e));
      }),
      (t[40] = l),
      (t[41] = I),
      (t[42] = p),
      (t[43] = g),
      (t[44] = H))
    : (H = t[44]);
  let U = H;
  if (h === `landing`) {
    let e;
    if (t[45] !== u || t[46] !== U || t[47] !== T) {
      let n;
      (t[49] !== u || t[50] !== U
        ? ((n = (e, t) =>
            (0, Y.jsx)(
              `li`,
              {
                "data-automation-card": ``,
                children: (0, Y.jsxs)(ee, {
                  unstyled: !0,
                  size: `surveyCard`,
                  className: `min-h-27 w-full gap-4 rounded-[24px] border border-dashed border-default p-5 text-start not-disabled:hover:bg-primary-ghost-hover`,
                  disabled: u,
                  onClick: () => U(e, t),
                  children: [
                    (0, Y.jsx)(`span`, {
                      className: `flex size-6 shrink-0 items-center justify-center text-tertiary`,
                      children: (0, Y.jsx)(be, {
                        emojiPresentation: !0,
                        suggestion: e,
                      }),
                    }),
                    (0, Y.jsxs)(`span`, {
                      className: `flex min-w-0 flex-1 flex-col gap-0.5`,
                      children: [
                        (0, Y.jsx)(`span`, {
                          className: `line-clamp-1 text-[16px] leading-[26px] font-normal tracking-[-0.02em] text-default`,
                          children: e.title,
                        }),
                        (0, Y.jsx)(`span`, {
                          className: `line-clamp-2 text-[14px] leading-5 font-normal text-tertiary`,
                          children: e.description,
                        }),
                      ],
                    }),
                  ],
                }),
              },
              e.suggested_automation_type,
            )),
          (t[49] = u),
          (t[50] = U),
          (t[51] = n))
        : (n = t[51]),
        (e = T.map(n)),
        (t[45] = u),
        (t[46] = U),
        (t[47] = T),
        (t[48] = e));
    } else e = t[48];
    let n;
    return (
      t[52] === e
        ? (n = t[53])
        : ((n = (0, Y.jsx)(`ul`, {
            className: `grid w-full grid-cols-1 gap-5 @min-[39rem]:grid-cols-2`,
            children: e,
          })),
          (t[52] = e),
          (t[53] = n)),
      n
    );
  }
  let W;
  t[54] === f
    ? (W = t[55])
    : ((W = f ? (0, Y.jsx)(_e, {}) : null), (t[54] = f), (t[55] = W));
  let G;
  t[56] !== y || t[57] !== D || t[58] !== O || t[59] !== g
    ? ((G = D
        ? (0, Y.jsxs)(ee, {
            "aria-expanded": O,
            color: `ghostSecondary`,
            size: `medium`,
            type: `button`,
            onClick: () => {
              y != null && g.set(Te, (e) => ({ ...e, [y]: !O }));
            },
            children: [
              (0, Y.jsx)(te, {
                id: `automations.scheduled.suggested.section.label`,
                defaultMessage: `Recommended`,
                description: `Heading button on the Scheduled page that expands or collapses the recommended tasks`,
              }),
              O ? (0, Y.jsx)(le, {}) : (0, Y.jsx)(se, {}),
            ],
          })
        : null),
      (t[56] = y),
      (t[57] = D),
      (t[58] = O),
      (t[59] = g),
      (t[60] = G))
    : (G = t[60]);
  let K = D && !O,
    q;
  if (
    t[61] !== l ||
    t[62] !== u ||
    t[63] !== D ||
    t[64] !== _ ||
    t[65] !== I ||
    t[66] !== E ||
    t[67] !== g ||
    t[68] !== U ||
    t[69] !== T
  ) {
    let e;
    (t[71] !== l ||
    t[72] !== u ||
    t[73] !== D ||
    t[74] !== _ ||
    t[75] !== I ||
    t[76] !== E ||
    t[77] !== g ||
    t[78] !== U
      ? ((e = (e, t) =>
          (0, Y.jsx)(
            `li`,
            {
              "data-automation-card": ``,
              children: (0, Y.jsx)(me, {
                ariaLabel: e.title,
                hasInteractiveContent: !D,
                isDisabled: u,
                isSelected: !1,
                title: e.title,
                onSelect: () => U(e, t),
                children: (0, Y.jsxs)(`div`, {
                  className: s(
                    `flex min-w-0 gap-4`,
                    D ? `items-center` : `items-start`,
                  ),
                  children: [
                    (0, Y.jsx)(`span`, {
                      className: `flex size-6 shrink-0 items-center justify-center text-tertiary group-focus-within:text-secondary group-hover:text-secondary`,
                      children: (0, Y.jsx)(be, {
                        emojiPresentation: D,
                        suggestion: e,
                      }),
                    }),
                    (0, Y.jsxs)(`div`, {
                      className: `min-w-0 flex-1`,
                      children: [
                        (0, Y.jsxs)(`div`, {
                          className: `truncate text-base leading-6 font-medium text-default`,
                          children: [
                            !D && e.emoji
                              ? (0, Y.jsxs)(`span`, {
                                  "aria-hidden": `true`,
                                  children: [e.emoji, ` `],
                                })
                              : null,
                            e.title,
                          ],
                        }),
                        (0, Y.jsx)(`div`, {
                          className: `mt-0.5 truncate text-base leading-6 text-tertiary`,
                          children: e.description,
                        }),
                      ],
                    }),
                    D
                      ? (0, Y.jsx)(c, {
                          className: `text-tertiary group-focus-within:text-secondary group-hover:text-secondary`,
                        })
                      : (0, Y.jsx)(ee, {
                          "aria-label": E
                            ? _.formatMessage(
                                {
                                  id: `automations.routines.suggested.dismiss.aria_label`,
                                  defaultMessage: `Dismiss suggested routine {title}`,
                                  description: `Accessible label for dismissing one recommended routine on the Routines page without starting it; title is the recommendation title`,
                                },
                                { title: e.title },
                              )
                            : _.formatMessage(
                                {
                                  id: `automations.scheduled.suggested.dismiss.aria_label`,
                                  defaultMessage: `Dismiss suggested task {title}`,
                                  description: `Accessible label for dismissing one recommended task on the Scheduled page without starting it; title is the recommendation title`,
                                },
                                { title: e.title },
                              ),
                          className: `pointer-events-auto`,
                          color: `ghost`,
                          disabled: u,
                          size: `iconCircle`,
                          type: `button`,
                          onClick: () => {
                            (Se(g, {
                              action: `dismissal`,
                              conversationId: l,
                              isInternal: I,
                              position: t,
                              suggestion: e,
                            }),
                              xe(g, e));
                          },
                          children: (0, Y.jsx)(ce, {}),
                        }),
                  ],
                }),
              }),
            },
            e.suggested_automation_type,
          )),
        (t[71] = l),
        (t[72] = u),
        (t[73] = D),
        (t[74] = _),
        (t[75] = I),
        (t[76] = E),
        (t[77] = g),
        (t[78] = U),
        (t[79] = e))
      : (e = t[79]),
      (q = T.map(e)),
      (t[61] = l),
      (t[62] = u),
      (t[63] = D),
      (t[64] = _),
      (t[65] = I),
      (t[66] = E),
      (t[67] = g),
      (t[68] = U),
      (t[69] = T),
      (t[70] = q));
  } else q = t[70];
  let Q;
  t[80] !== K || t[81] !== q
    ? ((Q = (0, Y.jsx)(`ul`, { hidden: K, children: q })),
      (t[80] = K),
      (t[81] = q),
      (t[82] = Q))
    : (Q = t[82]);
  let $;
  return (
    t[83] !== W || t[84] !== G || t[85] !== Q
      ? (($ = (0, Y.jsxs)(`section`, {
          className: `select-none`,
          children: [W, G, Q],
        })),
        (t[83] = W),
        (t[84] = G),
        (t[85] = Q),
        (t[86] = $))
      : ($ = t[86]),
    $
  );
}
function ve(e) {
  return e.title.trim().toLocaleLowerCase();
}
function ye(e, t) {
  return t;
}
function q(e) {
  if (!e) return null;
  try {
    let t = new URL(e);
    if (t.username || t.password || t.search || t.hash) return null;
    let n =
        t.origin === `https://openaiassets.z19.web.core.windows.net` &&
        /^\/scheduled-task-emojis\/v1\/[a-z0-9_-]+\.svg$/.test(t.pathname),
      r =
        t.origin === `https://openaiassets.blob.core.windows.net` &&
        /^\/\$web\/tasks\/[a-z0-9_-]+\.(svg|png)$/.test(t.pathname);
    return n || r ? t.href : null;
  } catch {
    return null;
  }
}
function be(e) {
  let t = (0, Ce.c)(10),
    { emojiPresentation: n, suggestion: r } = e,
    [i, a] = (0, J.useState)(null),
    o;
  t[0] === r.icon_url
    ? (o = t[1])
    : ((o = q(r.icon_url)), (t[0] = r.icon_url), (t[1] = o));
  let s = o;
  if (s && s !== i) {
    let e;
    t[2] === s ? (e = t[3]) : ((e = () => a(s)), (t[2] = s), (t[3] = e));
    let n;
    return (
      t[4] !== s || t[5] !== e
        ? ((n = (0, Y.jsx)(`img`, {
            className: `size-6 object-contain`,
            alt: ``,
            "aria-hidden": `true`,
            src: s,
            referrerPolicy: `no-referrer`,
            onError: e,
          })),
          (t[4] = s),
          (t[5] = e),
          (t[6] = n))
        : (n = t[6]),
      n
    );
  }
  if (n && r.emoji) {
    let e;
    return (
      t[7] === r.emoji
        ? (e = t[8])
        : ((e = (0, Y.jsx)(`span`, {
            className: `text-2xl leading-none text-default`,
            "aria-hidden": `true`,
            children: r.emoji,
          })),
          (t[7] = r.emoji),
          (t[8] = e)),
      e
    );
  }
  let c;
  return (
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((c = (0, Y.jsx)(u, { asset: k })), (t[9] = c))
      : (c = t[9]),
    c
  );
}
async function xe(e, t) {
  let n = e.get(X);
  if ((await e.query.cancel(Z), n != null && n === e.get(X))) {
    e.query.setData(Z, (e) =>
      e?.filter(({ announcement_id: e }) => e !== t.announcement_id),
    );
    try {
      await ae.safePost(`/settings/announcement_viewed`, {
        parameters: { query: { announcement_id: t.announcement_id } },
      });
    } catch {
      de.warning(`Failed to dismiss a scheduled task recommendation`);
    } finally {
      n === e.get(X) && (await e.query.invalidate(Z));
    }
  }
}
function Se(
  e,
  { action: t, conversationId: n, isInternal: i, position: a, suggestion: o },
) {
  let s = o.analytics_template_id;
  r(e, he, {
    conversationId: n,
    type: Q[t],
    source: I.CHATGPT_TASKS_INTERACTION_SOURCE_SUGGESTED_TASK_CARD,
    suggestedAutomationPosition: D(a),
    suggestedAutomationType: s
      ? `personalized_` + s
      : o.suggested_automation_type,
    suggestionId: s ? o.suggested_automation_type : void 0,
  });
  let c = e.get(A);
  e.get(F).count(`default`, `automations.scheduled_page.suggestion_` + t, {
    is_internal: String(i),
    plan_type: c.status === `allowed` && `plan` in c ? c.plan : `unknown`,
    position: String(a),
    suggestion_source: s ? `personalized` : `static_fallback`,
    template_id: s ?? o.suggested_automation_type,
  });
}
var Ce, we, J, Y, X, Te, Z, Q;
function $() {
  return ($ = e(() => {
    ((Ce = O()),
      h(),
      R(),
      T(),
      v(),
      (we = t(z(), 1)),
      C(),
      (J = b()),
      f(),
      N(),
      E(),
      p(),
      ne(),
      _(),
      j(),
      P(),
      y(),
      l(),
      m(),
      oe(),
      i(),
      x(),
      G(),
      (Y = S()),
      (X = g(o, ({ get: e }) => {
        let t = e(ue),
          n = e(fe);
        return t != null && n != null ? JSON.stringify([t, n]) : null;
      })),
      (Te = d(`scheduled-task-recommendations-expanded`, {})),
      (Z = w(o, ({ get: e }) => {
        let t = e(X);
        return {
          enabled: t != null && e(A).status === `allowed`,
          queryKey: [`suggested-automations`, t],
          queryFn: ({ signal: e }) =>
            ae.safeGet(`/suggested_automations`, {
              additionalHeaders: {
                "X-OpenAI-Task-Suggestions-Surface": `scheduled_page`,
              },
              signal: e,
            }),
          gcTime: 3e5,
          staleTime: 0,
          refetchOnMount: `always`,
        };
      })),
      (Q = {
        impression: L.CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_IMPRESSION,
        selection: L.CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_SELECTED,
        dismissal: L.CHATGPT_TASKS_EVENT_TYPE_SUGGESTED_TASK_DISMISSED,
      }));
  }))();
}
export { G as i, $ as n, _e as r, K as t };
//# sourceMappingURL=recommendations-23cfa835951c.js.map
