import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  S as t,
  T as n,
  _ as r,
  g as i,
  l as a,
  u as o,
} from "./query-41763ed4c2a9.js";
function s(e) {
  let t = e.trim();
  return (
    t.match(/(?:^|\/)([CDG][A-Z0-9]{8,})(?:[/?#]|$)/i)?.[1]?.toUpperCase() ?? t
  );
}
function c(e, t = !1) {
  let n = e
    .normalize(`NFKD`)
    .replaceAll(/[\u0300-\u036f]/g, ``)
    .replaceAll(/@/g, ``)
    .trim()
    .toLowerCase()
    .replaceAll(/['’]/g, ``);
  return t
    ? n
        .replaceAll(/[^a-z0-9]+/g, `-`)
        .replaceAll(/-+/g, `-`)
        .replaceAll(/^-+|-+$/g, ``) || `agent`
    : n.replaceAll(/[^a-z0-9_-]+/g, ``);
}
function l(e) {
  let t = e.slack_trigger.params,
    n =
      typeof t?.channel_id == `string` ? t.channel_id.trim().toUpperCase() : ``;
  return {
    id: n,
    name:
      (typeof t?.channel_name == `string` ? t.channel_name.trim() : ``) || n,
  };
}
function u(e) {
  if (e.is_private == null)
    throw Error(`Slack join response is missing its channel visibility`);
  return e.is_private ? `private` : `public`;
}
function d(e, t, n) {
  let r = e ?? [],
    i = t.channel_id.trim().toUpperCase(),
    a = u(t),
    o = t.channel_name?.trim(),
    s = r.find((e) => e.pending_deletion !== !0 && l(e).id === i);
  return s == null
    ? [
        ...r,
        {
          deployment_id: crypto.randomUUID(),
          pending_deletion: !1,
          slack_trigger: {
            type: `CONNECTOR`,
            connector_id: p,
            link: { id: n },
            webhook_name: `mention`,
            enabled: !0,
            required_actions: [
              `send_message`,
              `add_reaction`,
              `remove_reaction`,
              `get_thread`,
              `get_file`,
              `send_file`,
            ],
            params: {
              channel_id: i,
              ...(o ? { channel_name: o } : {}),
              channel_visibility: a,
              thread_followup_mode: `all_replies`,
            },
          },
        },
      ]
    : s.slack_trigger.enabled === !1
      ? r.map((e) =>
          e === s
            ? {
                ...e,
                slack_trigger: {
                  ...e.slack_trigger,
                  enabled: !0,
                  link: { id: n },
                  params: {
                    ...e.slack_trigger.params,
                    channel_name: o || null,
                    channel_visibility: a,
                  },
                },
              }
            : e,
        )
      : r;
}
function f({
  deployment: e,
  canManage: t,
  userId: n,
  creatorId: r,
  triggers: i,
}) {
  return t
    ? (n != null && r === n) ||
        (i != null &&
          !i.some(
            ({ trigger: t }) =>
              t.type === `SCHEDULE` &&
              t.channel_binding?.type === `slack` &&
              t.channel_binding.link_id === e.slack_trigger.link.id &&
              t.channel_binding.channel_id === l(e).id,
          ))
    : !1;
}
var p;
function m() {
  return (m = e(() => {
    p = `connector_OdO9DCSRc2wYX4lGC3Ko7jbg5f7QpNum`;
  }))();
}
function h(e, n, a, s) {
  o(e, {
    ...s,
    agentId: n,
    isPublished: a,
    isReadonly: s.isReadonly ?? !1,
    isPreviewVersion: !1,
    page: s.page ?? i.CHATGPT_AGENT_BUILDER_PAGE_UNKNOWN,
    source: s.source ?? t.CHATGPT_AGENT_BUILDER_SOURCE_SLACK_CHANNEL,
    resourceType:
      s.slack == null
        ? void 0
        : r.CHATGPT_AGENT_BUILDER_RESOURCE_TYPE_SLACK_CHANNEL,
  });
}
function g() {
  return (g = e(() => {
    (n(), a());
  }))();
}
export {
  f as a,
  u as c,
  d as i,
  c as l,
  h as n,
  s as o,
  p as r,
  l as s,
  g as t,
  m as u,
};
//# sourceMappingURL=slack-channel-analytics-bf997afb94c8.js.map
