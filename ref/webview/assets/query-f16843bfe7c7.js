import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AOt as t,
  BPt as n,
  Fin as r,
  GJt as i,
  GO as a,
  Gjt as o,
  KJt as s,
  Oin as c,
  T7t as l,
  VO as u,
  Wjt as d,
  ZO as f,
  ajt as p,
  cjt as m,
  dkt as h,
  f7t as g,
  ikt as ee,
  k7t as te,
  kOt as _,
  lk as v,
  mkt as y,
  tk as b,
  uk as x,
  zPt as S,
} from "./app-shared-122c56612a72.js";
import { G7 as C, K7 as w, Y7 as T } from "./app-initial-69cd8dbddec5.js";
import {
  S as E,
  T as ne,
  _ as re,
  a as ie,
  c as ae,
  d as D,
  f as O,
  g as k,
  l as A,
  p as j,
  u as M,
  v as N,
} from "./query-41763ed4c2a9.js";
import { a as P, o as F } from "./apps-query-c58684db6f80.js";
import { i as I, t as L } from "./workspace-agent-detail-query-681e725e96bc.js";
function R(e, t, n, r, i = `published`) {
  let a = O.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_UPDATE;
  n == null
    ? (a = O.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_DELETE)
    : (r ?? (a = O.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SCHEDULE_CREATE));
  let o = n?.rules[0]?.freq,
    s = N.CHATGPT_AGENT_BUILDER_SCHEDULE_TYPE_CUSTOM;
  o === `hourly`
    ? (s = N.CHATGPT_AGENT_BUILDER_SCHEDULE_TYPE_HOURLY)
    : (o === `daily` || o === `weekly`) &&
      (s = N.CHATGPT_AGENT_BUILDER_SCHEDULE_TYPE_WEEKLY);
  let c =
    n == null
      ? { scheduleTriggerId: r }
      : {
          scheduleTriggerId: r,
          scheduleType: s,
          channelType:
            n.channel_binding?.type === `slack`
              ? j.CHATGPT_AGENT_BUILDER_CHANNEL_TYPE_SLACK
              : j.CHATGPT_AGENT_BUILDER_CHANNEL_TYPE_CHATGPT,
        };
  return z(e, t, { actionType: a, schedule: c }, i);
}
function z(e, t, n, r) {
  let i = Date.now(),
    a = `analytics-id-${crypto.randomUUID()}`,
    o = (o, s) => {
      B(
        e,
        t,
        {
          ...n,
          actionResult: o,
          actionInstanceId: a,
          request: s ? { durationMs: Math.max(0, Date.now() - i) } : void 0,
        },
        r,
      );
    };
  return (
    o(D.CHATGPT_AGENT_BUILDER_ACTION_RESULT_STARTED, !1),
    (e) =>
      o(
        e
          ? D.CHATGPT_AGENT_BUILDER_ACTION_RESULT_SUCCEEDED
          : D.CHATGPT_AGENT_BUILDER_ACTION_RESULT_FAILED,
        !0,
      )
  );
}
function B(e, t, n, r = `published`) {
  M(e, {
    ...n,
    agentId: t,
    page:
      r === `draft`
        ? k.CHATGPT_AGENT_BUILDER_PAGE_EDITOR_INSTRUCTIONS
        : k.CHATGPT_AGENT_BUILDER_PAGE_AGENT_DIRECTORY_DETAIL,
    source: E.CHATGPT_AGENT_BUILDER_SOURCE_SCHEDULES_MODAL,
    resourceType:
      n.schedule == null
        ? void 0
        : re.CHATGPT_AGENT_BUILDER_RESOURCE_TYPE_SCHEDULE,
  });
}
function V() {
  return (V = e(() => {
    (ne(), A());
  }))();
}
function H(e) {
  let t = { freq: J[e.freq], interval: e.interval ?? 1 };
  return (
    e.hour != null && (t.byhour = e.hour),
    e.minute != null && (t.byminute = e.minute),
    e.byweekday != null && (t.byweekday = e.byweekday),
    e.bymonthday != null && (t.bymonthday = e.bymonthday),
    b(new x(t).toString())
  );
}
function U(e) {
  if (e.oneTimeDate != null || e.untilDate != null) return null;
  try {
    let t = x.parseString(u(e));
    if (Object.keys(t).some((e) => !Y.has(e))) return null;
    let n = Object.entries(J).find(([, e]) => e === t.freq)?.[0];
    if (
      n !== `minutely` &&
      n !== `hourly` &&
      n !== `daily` &&
      n !== `weekly` &&
      n !== `monthly`
    )
      return null;
    let r = q(t.byhour),
      i = q(t.byminute),
      a = q(t.bysecond);
    if (r === !1 || i === !1 || a === !1 || (a != null && a !== 0)) return null;
    let o = t.byweekday == null ? null : [t.byweekday].flat();
    if (
      o?.some(
        (e) => typeof e == `string` || (typeof e != `number` && e.n != null),
      )
    )
      return null;
    let s = o?.flatMap((e) =>
        typeof e == `string` ? [] : [typeof e == `number` ? e : e.weekday],
      ),
      c = t.interval ?? 1;
    return !Number.isInteger(c) || c < 1 || (n === `minutely` && c < 15)
      ? null
      : {
          freq: n,
          interval: c,
          hour: r,
          minute: i,
          byweekday: s,
          bymonthday: t.bymonthday == null ? null : [t.bymonthday].flat(),
        };
  } catch {
    return null;
  }
}
function W({
  resource: e,
  userId: t,
  agentCreatorId: n,
  canAccess: r,
  canShare: i,
}) {
  if (!r || t == null || e.trigger.type !== `SCHEDULE`)
    return { canEdit: !1, canDelete: !1 };
  let a = e.owner_user_id === t;
  if (e.trigger.channel_binding?.type !== `slack`)
    return { canEdit: a, canDelete: a };
  let o = i && n === t;
  return { canEdit: o && a, canDelete: o };
}
function G(e) {
  return (e?.config?.deployments?.slack ?? []).flatMap((e) => {
    let { slack_trigger: t } = e,
      n = t.params?.channel_id;
    if (
      e.pending_deletion ||
      t.enabled === !1 ||
      typeof n != `string` ||
      !n ||
      !t.link.id
    )
      return [];
    let r = t.params?.channel_name;
    return [
      {
        id: e.deployment_id,
        label: `#${typeof r == `string` ? r.replace(/^#/, ``) : n}`,
        binding: { type: `slack`, link_id: t.link.id, channel_id: n },
        parentTriggerId: e.materialized_trigger_id ?? void 0,
      },
    ];
  });
}
function K(e, t) {
  return e.find(({ binding: e }) =>
    e.type === `slack`
      ? t?.type === `slack` &&
        e.channel_id === t.channel_id &&
        e.link_id === t.link_id
      : t?.type !== `slack`,
  );
}
function q(e) {
  return e == null ? null : typeof e == `number` ? e : e.length === 1 && e[0];
}
function oe(e, t) {
  let n = r({
      ...t,
      timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    }),
    i = t.formatList(
      e.rules.map(
        (e) =>
          a(H(e), n) ??
          t.formatMessage({
            id: `workspaceAgents.schedules.custom`,
            defaultMessage: `Custom schedule`,
            description: `Fallback name for an agent schedule`,
          }),
      ),
    );
  return t.formatMessage(
    {
      id: `workspaceAgents.schedules.summaryWithTimeZone`,
      defaultMessage: `{schedule} ({timeZone})`,
      description: `An automation schedule followed by the saved time zone in which its times apply`,
    },
    { schedule: i, timeZone: e.tz ?? `UTC` },
  );
}
var J, Y;
function X() {
  return (X = e(() => {
    (c(),
      v(),
      f(),
      (J = {
        minutely: x.MINUTELY,
        hourly: x.HOURLY,
        daily: x.DAILY,
        weekly: x.WEEKLY,
        monthly: x.MONTHLY,
      }),
      (Y = new Set([
        `freq`,
        `interval`,
        `byhour`,
        `byminute`,
        `byweekday`,
        `bymonthday`,
        `bysecond`,
      ])));
  }))();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    (g(),
      y(),
      S(),
      _(),
      s(),
      o(),
      m(),
      C(),
      F(),
      ie(),
      L(),
      V(),
      X(),
      (Z = te(i, (e, { get: t }) => {
        let n = t(ee);
        return {
          enabled: n != null && t(w) === !0,
          queryKey: [`workspace-agent`, `schedules`, n, e],
          queryFn: ({ signal: t }) =>
            p.safeGet(`/hermes/agent/{agent_id}/triggers`, {
              parameters: {
                path: { agent_id: e },
                query: { scope: `all_accessible` },
              },
              signal: t,
            }),
          staleTime: d.ONE_MINUTE,
          retry: !1,
        };
      })),
      (Q = l(i, (e, { scope: r }) => ({
        mutationFn: async (i) => {
          let { accountUserId: a, authenticatedUserId: o } = r.get(h),
            s = () => {
              let e = r.get(h);
              if (
                e.authenticatedAccountId !== i.accountId ||
                e.accountUserId !== a ||
                e.authenticatedUserId !== o ||
                r.get(w) !== !0
              )
                throw Error(
                  r.get(n).formatMessage({
                    id: `workspaceAgents.schedules.errors.accountChanged`,
                    defaultMessage: `Your account or workspace changed. Reopen the agent and try again`,
                    description: `Error when the authenticated user or workspace changes while editing a schedule`,
                  }),
                );
            };
          s();
          let c = i.versionScope ?? `published`,
            l =
              c === `draft`
                ? await r.query.getOrFetch(ae, e)
                : await r.query.getOrFetch(I, e);
          s();
          let u = r.get(T) === !0;
          if (a == null || o == null)
            throw Error(
              r.get(n).formatMessage({
                id: `workspaceAgents.schedules.errors.identityMissing`,
                defaultMessage: `Your workspace identity could not be loaded. Try again`,
                description: `Error when the current workspace user identity is unavailable`,
              }),
            );
          if (i.resource != null) {
            let e = W({
              resource: i.resource,
              userId: a,
              agentCreatorId: l.agent.creator_id,
              canAccess: !0,
              canShare: u,
            });
            if (`delete` in i ? !e.canDelete : !e.canEdit)
              throw Error(
                r.get(n).formatMessage({
                  id: `workspaceAgents.schedules.errors.permission`,
                  defaultMessage: `You do not have permission to change this automation`,
                  description: `Error when the user cannot modify an agent schedule`,
                }),
              );
          }
          if (
            !(`delete` in i) &&
            i.trigger.channel_binding?.type === `slack` &&
            (!u || l.agent.creator_id !== a)
          )
            throw Error(
              r.get(n).formatMessage({
                id: `workspaceAgents.schedules.errors.slackPermission`,
                defaultMessage: `Only the agent owner can manage Slack automations`,
                description: `Error when a user cannot manage an agent schedule in Slack`,
              }),
            );
          if (i.resource == null) {
            if (
              c === `draft` &&
              l.agent.viewer_capability !== `hermes_admin` &&
              l.agent.viewer_capability !== `hermes_write`
            )
              throw Error(
                r.get(n).formatMessage({
                  id: `workspaceAgents.schedules.errors.draftPermission`,
                  defaultMessage: `You do not have permission to configure this agent draft`,
                  description: `Error when creating an automation from an agent draft without editor access`,
                }),
              );
            if (c === `published` && l.latest_published_version == null)
              throw Error(
                r.get(n).formatMessage({
                  id: `workspaceAgents.schedules.errors.unpublished`,
                  defaultMessage: `Publish the agent before adding an automation`,
                  description: `Error when scheduling an agent that has never been published`,
                }),
              );
            let t = await r.queryClient.fetchQuery(
              P({ accountId: i.accountId, agentId: e, versionScope: c }),
            );
            if (
              (s(),
              t.some(
                (e) =>
                  e.auth_type === `PERSONAL` &&
                  [
                    `missing_link`,
                    `missing_actions`,
                    `needs_reconnect`,
                    `scope_upgrade_required`,
                  ].includes(e.link_status),
              ))
            )
              throw Error(
                r.get(n).formatMessage({
                  id: `workspaceAgents.schedules.errors.connections`,
                  defaultMessage: `Connect or reconnect this agent's apps before creating an automation`,
                  description: `Error when required personal app connections prevent schedule creation`,
                }),
              );
          }
          s();
          let d = R(r, e, `delete` in i ? null : i.trigger, i.resource?.id, c),
            f = null;
          try {
            (`delete` in i
              ? await p.safeDelete(
                  `/hermes/agent/{agent_id}/triggers/{trigger_id}`,
                  {
                    assertRequestCurrent: s,
                    expectedIdentity: { accountId: i.accountId, userId: o },
                    parameters: {
                      path: { agent_id: e, trigger_id: i.resource.id },
                    },
                  },
                )
              : (f =
                  i.resource == null
                    ? await p.safePost(`/hermes/agent/{agent_id}/triggers`, {
                        assertRequestCurrent: s,
                        expectedIdentity: { accountId: i.accountId, userId: o },
                        parameters: { path: { agent_id: e } },
                        requestBody: { trigger: i.trigger },
                      })
                    : await p.safePatch(
                        `/hermes/agent/{agent_id}/triggers/{trigger_id}`,
                        {
                          assertRequestCurrent: s,
                          expectedIdentity: {
                            accountId: i.accountId,
                            userId: o,
                          },
                          parameters: {
                            path: { agent_id: e, trigger_id: i.resource.id },
                          },
                          requestBody: { trigger: i.trigger },
                        },
                      )),
              d(!0));
          } catch (e) {
            throw (d(!1), e);
          }
          return (
            await t(r.queryClient, [
              `workspace-agent`,
              `schedules`,
              i.accountId,
              e,
            ]),
            f
          );
        },
      }))));
  }))();
}
export {
  oe as a,
  X as c,
  V as d,
  B as f,
  K as i,
  U as l,
  Z as n,
  W as o,
  z as p,
  $ as r,
  G as s,
  Q as t,
  H as u,
};
//# sourceMappingURL=query-f16843bfe7c7.js.map
