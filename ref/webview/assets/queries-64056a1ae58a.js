import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bvt as n,
  E7t as r,
  Eft as i,
  Ejt as a,
  GJt as o,
  Gvt as s,
  Hdn as c,
  KJt as l,
  Ndn as u,
  P7t as ee,
  QMt as te,
  Qpt as ne,
  Rdn as d,
  Sdn as f,
  ZRt as p,
  _dn as m,
  cft as re,
  f7t as h,
  k7t as g,
  kjt as ie,
  nMt as _,
  oA as v,
  oft as y,
  sA as b,
  sYt as x,
  tNt as ae,
  udn as oe,
} from "./app-shared-122c56612a72.js";
import {
  bxt as se,
  kon as ce,
  xon as S,
  yxt as le,
} from "./app-initial-69cd8dbddec5.js";
import {
  db as C,
  fb as ue,
  ib as de,
  lb as fe,
  ob as pe,
  rb as w,
  sb as T,
} from "./app-primary-1a9a7a89414a.js";
import {
  O as E,
  S as D,
  T as me,
  a as he,
  b as ge,
  l as _e,
  v as ve,
  x as O,
  y as ye,
} from "./chatgpt_tpp-f471c7c8ab7d.js";
import { r as k, t as be } from "./state-56fce5fd92b1.js";
import {
  c as A,
  f as j,
  g as M,
  n as N,
  o as xe,
  r as Se,
  x as Ce,
} from "./queries-8bb75661675a.js";
import { a as we, i as Te, o as P } from "./cards-459201b8271a.js";
function F(e, { durationMs: n, ...r }) {
  t(e, _e, { ...r, durationMs: n == null ? void 0 : _(Math.round(n)) });
}
function Ee(e, n) {
  (t(e, me, { onboardingVersion: `3` }),
    t(e, ve, { onboardingPresentation: `welcome`, sourceAttributionId: n }));
}
function De(e, { roleCount: n, ...r }) {
  t(e, ge, { ...r, roleCount: _(n) });
}
function Oe(e, { position: n, ...r }) {
  t(e, ye, { ...r, position: _(n) });
}
function ke(e, { sourceAttributionId: n, writingStyleEnabled: r }) {
  for (let [i, a] of [
    {
      cardId: `mock-setup-calendar`,
      category: `automation`,
      section: `quick_tasks`,
      taskKey: `calendar_conflicts`,
      action: `submit_prompt`,
    },
    {
      cardId: `mock-setup-writing-style`,
      category: `skill`,
      section: `customization`,
      taskKey: `writing_style`,
      action: r ? `writing_style_setup` : `submit_prompt`,
    },
  ].entries())
    (t(e, D, {
      cardId: a.cardId,
      category: a.category,
      flow: `personalization`,
      position: _(i + 1),
      source: `static`,
      sourceAttributionId: n,
      taskKey: a.taskKey,
    }),
      e.get(v).count(`default`, `tpp_onboarding_suggestion_impression`, {
        action: a.action,
        card_id: a.cardId,
        category: a.category,
        position: String(i + 1),
        section: a.section,
        source: `static`,
        surface: `onboarding`,
        task_key: a.taskKey,
        task_type: `none`,
      }));
}
function Ae(e, n) {
  (t(e, O, {
    cardId: `mock-setup-writing-style`,
    category: `skill`,
    flow: `personalization`,
    position: _(2),
    source: `static`,
    sourceAttributionId: n,
    taskKey: `writing_style`,
  }),
    e.get(v).count(`default`, `tpp_onboarding_suggestion_clicked`, {
      action: `writing_style_setup`,
      card_id: `mock-setup-writing-style`,
      category: `skill`,
      position: `2`,
      section: `customization`,
      source: `static`,
      surface: `onboarding`,
      task_key: `writing_style`,
      task_type: `none`,
    }));
}
function je(
  e,
  n,
  {
    card: r,
    position: i,
    flow: a,
    sourceAttributionId: o,
    surface: s = `onboarding`,
  },
) {
  let c =
    n === `clicked` && r.kind === `prompt`
      ? (r.taskId ?? r.taskKey)
      : r.taskKey;
  ((n === `clicked` || s === `onboarding`) &&
    t(e, n === `clicked` ? O : D, {
      cardId: r.id,
      cardLayout: `rows`,
      category: r.category,
      flow: s === `onboarding` ? a : void 0,
      position: s === `onboarding` ? _(i) : void 0,
      source: r.source,
      sourceAttributionId: o,
      taskKey: s === `onboarding` ? c : void 0,
    }),
    e
      .get(v)
      .count(
        `default`,
        n === `clicked`
          ? `tpp_onboarding_suggestion_clicked`
          : `tpp_onboarding_suggestion_impression`,
        {
          action: `submit_prompt`,
          card_id: r.id,
          category: r.category,
          position: String(i),
          section: `general`,
          source: r.source,
          surface: s,
          task_key: c ?? `none`,
          task_type: `none`,
        },
      ));
}
function I() {
  return (I = e(() => {
    (ne(), E(), b(), p());
  }))();
}
async function Me(e, { identity: t, action: n }) {
  if (!T(e, t)) return;
  let r = L[n];
  await e
    .get(R)
    .mutateAsync({ identity: t, announcement: r, generation: e.get(C, t) });
}
async function Ne(
  e,
  {
    identity: n,
    source: r,
    skipSource: i,
    sourceAttributionId: a,
    personalizationAvailable: o = !0,
  },
) {
  if (!T(e, n)) return;
  let s = e.query.getData(y)?.seenAnnouncements;
  s?.[`oai/apps/hasCompletedTppOnboarding`] == null &&
    (r !== `suggestion` ||
      (o ? Object.values(L) : [L.showcase]).every((e) => s?.[e] != null)) &&
    (await e.get(R).mutateAsync({
      identity: n,
      announcement: `oai/apps/hasCompletedTppOnboarding`,
      generation: e.get(C, n),
    })) &&
    (n.userId,
    new Date().toISOString(),
    t(e, he, {
      onboardingPresentation: `welcome`,
      source: r,
      skipSource: i,
      sourceAttributionId: a,
    }),
    e.get(v).count(`default`, `tpp_onboarding_completed`, {
      source: r,
      ...(i == null ? {} : { skip_source: i }),
    }));
}
var L, R;
function z() {
  return (z = e(() => {
    (E(),
      h(),
      b(),
      s(),
      re(),
      p(),
      l(),
      i(),
      k(),
      (L = {
        personalization: `oai/apps/hasPersonalizedTppOnboarding`,
        showcase: `oai/apps/hasSeenTppOnboardingPossibilities`,
      }),
      (R = r(o, ({ scope: e }) => ({
        mutationKey: [`enterprise-work-onboarding-announcement`],
        scope: { id: be },
        mutationFn: async ({ identity: t, announcement: r, generation: i }) => {
          if (!T(e, t) || e.get(C, t) !== i) return !1;
          let a = e.query.snapshot(y);
          return (
            await n.safePost(`/settings/announcement_viewed`, {
              additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
              parameters: { query: { announcement_id: r } },
            }),
            a.setData((e) =>
              e == null
                ? e
                : {
                    ...e,
                    seenAnnouncements: { ...e.seenAnnouncements, [r]: 1 },
                    eligibleAnnouncements: e.eligibleAnnouncements?.filter(
                      (e) => e !== r,
                    ),
                  },
            ),
            T(e, t) && e.get(C, t) === i
          );
        },
      }))));
  }))();
}
async function Pe(e, t, n) {
  n.phase === `welcome` ||
    n.resumedFromAppConnect ||
    (F(e, {
      flow: n.phase,
      phase: `started`,
      sourceAttributionId: n.sourceAttributionId,
    }),
    await Me(e, {
      identity: t,
      action: n.phase,
      sourceAttributionId: n.sourceAttributionId,
    }));
}
function Fe(e, t) {
  let n = e.get(fe);
  if (n != null) {
    let r = w(t ? `personalization` : `welcome`);
    (ue(e, n, r),
      t &&
        F(e, {
          flow: `personalization`,
          phase: `clicked`,
          sourceAttributionId: r.sourceAttributionId,
        }),
      e.set(de, { identity: n, id: crypto.randomUUID(), direct: t }));
  }
}
function B() {
  return (B = e(() => {
    (pe(), I(), z());
  }))();
}
async function Ie(e, t) {
  await e.queryClient.prefetchQuery(e.query.getOptions(V, t));
  let n = e.query.getOptions(H, t);
  n.enabled === !0 && (await e.queryClient.prefetchQuery(n));
}
var V, H, U;
function W() {
  return (W = e(() => {
    (h(),
      se(),
      l(),
      Ce(),
      N(),
      A(),
      (V = g(o, (e) => ({
        ...Se(e, M),
        staleTime: 6e5,
        gcTime: 6e5,
        select: (e) =>
          e.filter(
            (e) =>
              e.status !== `DISABLED_BY_ADMIN` &&
              e.installation_policy !== `NOT_AVAILABLE`,
          ),
      }))),
      (H = g(o, (e, { get: t }) => {
        let { data: n } = t(V, e);
        return {
          ...le({
            ...e,
            appIds: [...new Set(n?.flatMap(j))],
            enabled: n != null,
          }),
          staleTime: 6e5,
          gcTime: 6e5,
        };
      })),
      (U = ee(o, (e, { get: t }) => {
        let n = t(V, e),
          r = t(H, e),
          i = n.data?.some((e) => j(e).length > 0) === !0;
        return {
          ready: n.isError || (n.isSuccess && (!i || r.isSuccess || r.isError)),
          count: n.isSuccess && (!i || r.isSuccess) ? xe(n.data, r.data) : null,
        };
      })));
  }))();
}
function Le(e, t) {
  return x({
    queryKey: [`merged-web-enterprise-onboarding-prewarm`, e, t],
    staleTime: 6e4,
    retry: !1,
    queryFn: async ({ signal: r }) => (
      t === `temporal`
        ? await n.safePost(`/onboarding/recommendations`, {
            additionalHeaders: {
              "ChatGPT-Account-ID": e.accountId,
              "x-openai-use-sheep": `1`,
            },
            requestBody: { provider_id: `work-onboarding` },
            signal: r,
          })
        : await n.safePost(`/tpp/onboarding/suggestions`, {
            additionalHeaders: { "ChatGPT-Account-ID": e.accountId },
            signal: r,
          }),
      null
    ),
  });
}
async function Re(e, t, r) {
  T(e, t) &&
    (await n
      .safePost(`/wham/onboarding/role`, {
        additionalHeaders: { "ChatGPT-Account-ID": t.accountId },
        requestBody: { role: r },
      })
      .catch(() => void 0));
}
function G(e) {
  return e.length === 4 &&
    !e.includes(`something_else`) &&
    new Set(e).size === 4
    ? e
    : [];
}
var K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (h(),
      oe(),
      b(),
      s(),
      ce(),
      l(),
      te(),
      a(),
      P(),
      k(),
      (K = d({
        work_mode_description: c().optional(),
        description: c().optional(),
        suggested_roles: f(m(S)).optional(),
      })),
      (q = d({ category: u(`suggested_roles`), suggestedRoles: f(m(S)) })),
      (J = c().trim().min(1)),
      (Y = d({ headline: J, prompt: J })),
      (X = m([
        `artifact`,
        `apps`,
        `browser`,
        `website`,
        `email`,
        `messaging`,
        `automation`,
        `skill`,
        `other`,
      ])),
      (Z = d({
        mode: m([`default`, `few_connectors_available`]),
        intro: d({ headline: J, body: J }),
        quick_tasks: d({
          headline: J,
          send_message: Y,
          calendar_conflicts: Y,
          visualize_usage: Y,
          news_digest: Y,
        }),
        customization: d({
          headline: J,
          choose_pet: Y,
          connect_tools: d({ headline: J }),
          writing_style: Y,
        }),
        ambitious_tasks: d({
          headline: J,
          tasks: f(
            d({ headline: J, description: J.optional(), prompt: J, type: X }),
          ).min(1),
          other: Y,
        }),
      })),
      (Q = g(o, (e, { get: t, scope: r }) => {
        let i =
          t(ae)
            ?.getLayer(`328151391`)
            .get(`recommendation_source`, `legacy`) === `temporal`
            ? `temporal`
            : `legacy`;
        return x({
          queryKey: [`merged-web-enterprise-onboarding-content`, e, i],
          staleTime: 6e4,
          retry: !1,
          refetchOnWindowFocus: !1,
          refetchInterval: (e) => e.state.data?.status === `pending` && 2e3,
          queryFn: async ({ signal: t }) => {
            let a = Date.now(),
              o = r.get(v),
              s = (e) => {
                (o.count(`default`, `tpp_onboarding_content_request_result`, {
                  source: i,
                  ...e,
                }),
                  o.hist(
                    `default`,
                    `tpp_onboarding_content_request_latency_ms`,
                    { source: i, ...e },
                    Date.now() - a,
                  ));
              };
            try {
              let r = { "ChatGPT-Account-ID": e.identity.accountId };
              if (i === `temporal`) {
                let i = await n.safeGet(`/onboarding/recommendations`, {
                    additionalHeaders: { ...r, "x-openai-use-sheep": `1` },
                    parameters: {
                      query: {
                        provider_id: `work-onboarding`,
                        role: e.role ?? void 0,
                      },
                    },
                    signal: t,
                  }),
                  a = Object.values(i.tasks).flatMap((e) => {
                    let t = q.safeParse(e);
                    return t.success ? t.data.suggestedRoles : [];
                  });
                return (
                  s({
                    mode: `unknown`,
                    response_format: `raw_json`,
                    result: `success`,
                  }),
                  {
                    description: null,
                    suggestedRoles: G(a),
                    cards: we(i.tasks),
                    status: i.status,
                  }
                );
              }
              let a = await n.safeGet(`/tpp/onboarding/suggestions`, {
                  additionalHeaders: r,
                  signal: t,
                }),
                c = a.raw_json;
              if (typeof c == `string`)
                try {
                  c = JSON.parse(c);
                } catch {
                  c = void 0;
                }
              let l = K.safeParse(c),
                u = Z.safeParse(c).data;
              if (
                (s({
                  mode: u?.mode ?? `unknown`,
                  response_format: a.raw_json == null ? `legacy` : `raw_json`,
                  result: `success`,
                }),
                u != null)
              ) {
                o.count(`default`, `tpp_onboarding_raw_payload_received`, {
                  mode: u.mode,
                });
                for (let e of X.options)
                  o.hist(
                    `default`,
                    `tpp_onboarding_generated_task_count`,
                    { mode: u.mode, task_type: e },
                    u.ambitious_tasks.tasks.filter((t) => t.type === e).length,
                  );
              }
              return {
                description:
                  (l.success
                    ? (l.data.work_mode_description ?? l.data.description)
                    : null) ??
                  a.description ??
                  null,
                suggestedRoles: G(
                  l.success ? (l.data.suggested_roles ?? []) : [],
                ),
                cards: Te(a),
                status: a.status ?? `ready`,
              };
            } catch (e) {
              throw (
                s({
                  mode: `unknown`,
                  response_format: `unknown`,
                  result: (
                    e instanceof ie
                      ? e.status === 408 ||
                        e.status === 504 ||
                        e.errorCode === `request_timeout`
                      : e instanceof Error &&
                        (e.name === `AbortError` ||
                          e.name === `TimeoutError` ||
                          (`code` in e &&
                            (e.code === `ETIMEDOUT` ||
                              e.code === `ECONNABORTED`)))
                  )
                    ? `request_timeout`
                    : `request_error`,
                }),
                e
              );
            }
          },
        });
      })));
  }))();
}
export {
  De as _,
  U as a,
  Ae as b,
  B as c,
  Ne as d,
  z as f,
  Oe as g,
  ke as h,
  Re as i,
  Pe as l,
  F as m,
  $ as n,
  W as o,
  I as p,
  Q as r,
  Ie as s,
  Le as t,
  Fe as u,
  je as v,
  Ee as y,
};
//# sourceMappingURL=queries-64056a1ae58a.js.map
