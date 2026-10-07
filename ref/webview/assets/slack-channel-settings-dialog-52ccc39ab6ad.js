import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  Din as r,
  Ey as i,
  Fy as a,
  GJt as o,
  GS as s,
  KJt as c,
  KS as ee,
  ME as te,
  Nin as l,
  Ny as u,
  Oin as d,
  PE as f,
  QMt as p,
  Ty as ne,
  US as re,
  WS as ie,
  YS as m,
  ZS as h,
  _7t as g,
  cC as _,
  cfn as v,
  dkt as y,
  eC as ae,
  eln as b,
  f7t as x,
  m7t as S,
  mkt as C,
  oC as w,
  pC as T,
  sfn as E,
  tC as D,
  y7t as O,
} from "./app-shared-122c56612a72.js";
import {
  G7 as k,
  GD as A,
  HD as j,
  Jln as oe,
  Y7 as M,
  Yln as N,
  nZt as P,
  tZt as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  T as se,
  a as ce,
  c as le,
  f as ue,
  g as I,
  m as de,
  x as fe,
} from "./query-41763ed4c2a9.js";
import {
  a as L,
  n as pe,
  s as me,
  t as he,
  u as R,
} from "./slack-channel-analytics-bf997afb94c8.js";
import { n as z, r as B } from "./query-f16843bfe7c7.js";
function V(e) {
  let t = (0, _e.c)(106),
    {
      deployment: r,
      canEdit: i,
      showReplyReview: a,
      notice: o,
      onClose: c,
      onSave: u,
      onInteraction: d,
    } = e,
    f = (0, ve.useId)(),
    [p, m] = (0, ve.useState)(r.slack_trigger),
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A;
  if (t[0] !== i || t[1] !== r || t[2] !== u || t[3] !== p) {
    let e = me(r);
    ((b = i && !!p.link.id),
      (S = p.webhook_name === `mention` ? `mention` : `message`),
      (A =
        p.params?.thread_followup_mode === `all_replies`
          ? `all_replies`
          : `mentions`),
      (x =
        p.params?.review_replies_before_posting === !0
          ? `review`
          : `immediate`),
      (y = re),
      (D = `form`),
      (O = `viewport`),
      t[20] !== b || t[21] !== r || t[22] !== u || t[23] !== p
        ? ((k = (e) => {
            (e.preventDefault(),
              e.stopPropagation(),
              b && u({ ...r, slack_trigger: p }));
          }),
          (t[20] = b),
          (t[21] = r),
          (t[22] = u),
          (t[23] = p),
          (t[24] = k))
        : (k = t[24]),
      (v = ee),
      (_ = s),
      (g = ae),
      (h = l),
      (w = `workspaceAgents.builder.slack.editTitle`),
      (T = `Configure {channelName}`),
      (E = `Title of the settings dialog for a Slack channel connected to a Workspace Agent. channelName is the channel name including its leading # symbol.`),
      (C = e.name.startsWith(`#`) ? e.name : `#${e.name}`),
      (t[0] = i),
      (t[1] = r),
      (t[2] = u),
      (t[3] = p),
      (t[4] = h),
      (t[5] = g),
      (t[6] = _),
      (t[7] = v),
      (t[8] = y),
      (t[9] = b),
      (t[10] = x),
      (t[11] = S),
      (t[12] = C),
      (t[13] = w),
      (t[14] = T),
      (t[15] = E),
      (t[16] = D),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A));
  } else
    ((h = t[4]),
      (g = t[5]),
      (_ = t[6]),
      (v = t[7]),
      (y = t[8]),
      (b = t[9]),
      (x = t[10]),
      (S = t[11]),
      (C = t[12]),
      (w = t[13]),
      (T = t[14]),
      (E = t[15]),
      (D = t[16]),
      (O = t[17]),
      (k = t[18]),
      (A = t[19]));
  let j;
  t[25] === C
    ? (j = t[26])
    : ((j = { channelName: C }), (t[25] = C), (t[26] = j));
  let M;
  t[27] !== h || t[28] !== w || t[29] !== T || t[30] !== E || t[31] !== j
    ? ((M = (0, U.jsx)(h, {
        id: w,
        defaultMessage: T,
        description: E,
        values: j,
      })),
      (t[27] = h),
      (t[28] = w),
      (t[29] = T),
      (t[30] = E),
      (t[31] = j),
      (t[32] = M))
    : (M = t[32]);
  let N;
  t[33] !== g || t[34] !== M
    ? ((N = (0, U.jsx)(g, { children: M })),
      (t[33] = g),
      (t[34] = M),
      (t[35] = N))
    : (N = t[35]);
  let P;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, U.jsx)(n, {
        children: (0, U.jsx)(l, {
          id: `workspaceAgents.builder.slack.settingsDraftNotice`,
          defaultMessage: `Save and publish the agent draft to make channel changes live`,
          description: `Explains that applying Slack channel settings updates the agent draft, which must then be saved and published.`,
        }),
      })),
      (t[36] = P))
    : (P = t[36]);
  let F;
  t[37] !== _ || t[38] !== N
    ? ((F = (0, U.jsx)(_, { title: N, subtitle: P })),
      (t[37] = _),
      (t[38] = N),
      (t[39] = F))
    : (F = t[39]);
  let se = !i,
    ce;
  t[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ce = (0, U.jsx)(l, {
        id: `workspaceAgents.builder.slack.responsePrompt`,
        defaultMessage: `When should your agent respond?`,
        description: `Label for choosing when a Workspace Agent responds to top-level messages in a Slack channel.`,
      })),
      (t[40] = ce))
    : (ce = t[40]);
  let le;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((le = { message: W.relevantMessages, mention: W.mentions }),
      (t[41] = le))
    : (le = t[41]);
  let I;
  t[42] !== i ||
  t[43] !== r.deployment_id ||
  t[44] !== d ||
  t[45] !== S ||
  t[46] !== p
    ? ((I = (e) => {
        if (!i || e === S || (e !== `message` && e !== `mention`)) return;
        let t = { ...p.params };
        (e === `message`
          ? (t.only_initial_message = !0)
          : delete t.only_initial_message,
          m({ ...p, webhook_name: e, params: t }),
          d?.({
            actionType:
              ue.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SLACK_RESPONSE_MODE_CHANGE,
            slack: {
              slackDeploymentId: r.deployment_id,
              responseMode:
                e === `message`
                  ? fe.CHATGPT_AGENT_BUILDER_SLACK_RESPONSE_MODE_ALL_MESSAGES
                  : fe.CHATGPT_AGENT_BUILDER_SLACK_RESPONSE_MODE_MENTIONS,
            },
          }));
      }),
      (t[42] = i),
      (t[43] = r.deployment_id),
      (t[44] = d),
      (t[45] = S),
      (t[46] = p),
      (t[47] = I))
    : (I = t[47]);
  let L;
  t[48] !== S || t[49] !== se || t[50] !== I
    ? ((L = (0, U.jsx)(ge, {
        disabled: se,
        label: ce,
        value: S,
        options: le,
        onChange: I,
      })),
      (t[48] = S),
      (t[49] = se),
      (t[50] = I),
      (t[51] = L))
    : (L = t[51]);
  let pe = !i,
    he;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, U.jsx)(l, {
        id: `workspaceAgents.builder.slack.followupPrompt`,
        defaultMessage: `When should your agent follow up in threads?`,
        description: `Label for choosing when a Workspace Agent replies to later messages in a Slack thread.`,
      })),
      (t[52] = he))
    : (he = t[52]);
  let R;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = { all_replies: W.relevantReplies, mentions: W.mentionedReplies }),
      (t[53] = R))
    : (R = t[53]);
  let z;
  t[54] !== i || t[55] !== p
    ? ((z = (e) => {
        i &&
          (e === `all_replies` || e === `mentions`) &&
          m({ ...p, params: { ...p.params, thread_followup_mode: e } });
      }),
      (t[54] = i),
      (t[55] = p),
      (t[56] = z))
    : (z = t[56]);
  let B;
  t[57] !== pe || t[58] !== z || t[59] !== A
    ? ((B = (0, U.jsx)(ge, {
        disabled: pe,
        label: he,
        value: A,
        options: R,
        onChange: z,
      })),
      (t[57] = pe),
      (t[58] = z),
      (t[59] = A),
      (t[60] = B))
    : (B = t[60]);
  let V;
  t[61] !== i || t[62] !== x || t[63] !== a || t[64] !== p
    ? ((V = a
        ? (0, U.jsx)(ge, {
            disabled: !i,
            label: (0, U.jsx)(l, {
              id: `workspaceAgents.builder.slack.reviewPrompt`,
              defaultMessage: `Should agent replies be reviewed before posting?`,
              description: `Label for choosing whether the person who triggered a Workspace Agent in Slack reviews its reply before it is posted.`,
            }),
            value: x,
            options: { immediate: W.immediateReplies, review: W.reviewReplies },
            onChange: (e) => {
              if (i && (e === `review` || e === `immediate`)) {
                let t = { ...p.params };
                (e === `review`
                  ? (t.review_replies_before_posting = !0)
                  : delete t.review_replies_before_posting,
                  m({ ...p, params: t }));
              }
            },
          })
        : null),
      (t[61] = i),
      (t[62] = x),
      (t[63] = a),
      (t[64] = p),
      (t[65] = V))
    : (V = t[65]);
  let H;
  t[66] !== L || t[67] !== B || t[68] !== V
    ? ((H = (0, U.jsxs)(ne, { children: [L, B, V] })),
      (t[66] = L),
      (t[67] = B),
      (t[68] = V),
      (t[69] = H))
    : (H = t[69]);
  let G;
  t[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, U.jsx)(l, {
        id: `workspaceAgents.builder.slack.instructions`,
        defaultMessage: `Channel instructions`,
        description: `Label for instructions that apply only when a Workspace Agent runs in this Slack channel.`,
      })),
      (t[70] = G))
    : (G = t[70]);
  let K;
  t[71] === f
    ? (K = t[72])
    : ((K = (0, U.jsx)(`label`, {
        htmlFor: f,
        className: `text-sm font-medium select-none`,
        children: G,
      })),
      (t[71] = f),
      (t[72] = K));
  let ye = !i,
    q = p.instructions ?? ``,
    J;
  t[73] !== i || t[74] !== r.deployment_id || t[75] !== d || t[76] !== p
    ? ((J = (e) => {
        i &&
          (m({ ...p, instructions: e.target.value }),
          d?.({
            actionType:
              ue.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SLACK_CHANNEL_INSTRUCTIONS_EDIT,
            slack: { slackDeploymentId: r.deployment_id },
            editor: {
              field:
                de.CHATGPT_AGENT_BUILDER_EDITABLE_FIELD_SLACK_CHANNEL_INSTRUCTIONS,
            },
          }));
      }),
      (t[73] = i),
      (t[74] = r.deployment_id),
      (t[75] = d),
      (t[76] = p),
      (t[77] = J))
    : (J = t[77]);
  let Y;
  t[78] !== f || t[79] !== ye || t[80] !== q || t[81] !== J
    ? ((Y = (0, U.jsx)(oe, {
        id: f,
        name: `slackChannelInstructions`,
        rows: 6,
        disabled: ye,
        value: q,
        onChange: J,
      })),
      (t[78] = f),
      (t[79] = ye),
      (t[80] = q),
      (t[81] = J),
      (t[82] = Y))
    : (Y = t[82]);
  let X;
  t[83] !== v ||
  t[84] !== o ||
  t[85] !== F ||
  t[86] !== H ||
  t[87] !== K ||
  t[88] !== Y
    ? ((X = (0, U.jsxs)(v, { children: [F, o, H, K, Y] })),
      (t[83] = v),
      (t[84] = o),
      (t[85] = F),
      (t[86] = H),
      (t[87] = K),
      (t[88] = Y),
      (t[89] = X))
    : (X = t[89]);
  let be;
  t[90] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, U.jsx)(l, {
        id: `workspaceAgents.builder.slack.cancelSettings`,
        defaultMessage: `Cancel`,
        description: `Button that closes Slack channel settings and discards changes made in the dialog.`,
      })),
      (t[90] = be))
    : (be = t[90]);
  let Z;
  t[91] === c
    ? (Z = t[92])
    : ((Z = (0, U.jsx)(te, {
        color: `secondary`,
        type: `button`,
        onClick: c,
        children: be,
      })),
      (t[91] = c),
      (t[92] = Z));
  let xe = !b,
    Se;
  t[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, U.jsx)(l, {
        id: `workspaceAgents.builder.slack.applySettings`,
        defaultMessage: `Apply to draft`,
        description: `Button that copies the edited Slack channel settings to the agent draft. The agent must still be saved and published.`,
      })),
      (t[93] = Se))
    : (Se = t[93]);
  let Q;
  t[94] === xe
    ? (Q = t[95])
    : ((Q = (0, U.jsx)(te, {
        color: `primary`,
        type: `submit`,
        disabled: xe,
        children: Se,
      })),
      (t[94] = xe),
      (t[95] = Q));
  let $;
  t[96] !== Z || t[97] !== Q
    ? (($ = (0, U.jsxs)(ie, { children: [Z, Q] })),
      (t[96] = Z),
      (t[97] = Q),
      (t[98] = $))
    : ($ = t[98]);
  let Ce;
  return (
    t[99] !== y ||
    t[100] !== X ||
    t[101] !== $ ||
    t[102] !== D ||
    t[103] !== O ||
    t[104] !== k
      ? ((Ce = (0, U.jsxs)(y, {
          as: D,
          size: O,
          onSubmit: k,
          children: [X, $],
        })),
        (t[99] = y),
        (t[100] = X),
        (t[101] = $),
        (t[102] = D),
        (t[103] = O),
        (t[104] = k),
        (t[105] = Ce))
      : (Ce = t[105]),
    Ce
  );
}
function ge(e) {
  let t = (0, _e.c)(8),
    { disabled: n, label: r, value: i, options: a, onChange: o } = e,
    s;
  t[0] !== n || t[1] !== o || t[2] !== a || t[3] !== i
    ? ((s = (e) =>
        (0, U.jsx)(w, {
          align: `end`,
          contentWidth: `menuWide`,
          disabled: n,
          triggerButton: (0, U.jsx)(j, {
            ...e,
            disabled: n,
            children: (0, U.jsx)(l, { ...a[i] }),
          }),
          children: (0, U.jsx)(_.RadioGroup, {
            value: i,
            onValueChange: o,
            children: Object.entries(a).map(H),
          }),
        })),
      (t[0] = n),
      (t[1] = o),
      (t[2] = a),
      (t[3] = i),
      (t[4] = s))
    : (s = t[4]);
  let c;
  return (
    t[5] !== r || t[6] !== s
      ? ((c = (0, U.jsx)(u, { variant: `stacked`, label: r, control: s })),
        (t[5] = r),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function H(e) {
  let [t, n] = e;
  return (0, U.jsx)(
    _.RadioItem,
    { value: t, children: (0, U.jsx)(l, { ...n }) },
    t,
  );
}
var _e, ve, U, W;
function G() {
  return (G = e(() => {
    ((_e = E()),
      se(),
      (ve = v()),
      d(),
      f(),
      D(),
      m(),
      T(),
      N(),
      a(),
      A(),
      i(),
      R(),
      (U = b()),
      (W = r({
        relevantMessages: {
          id: `workspaceAgents.builder.slack.relevantMessages`,
          defaultMessage: `To relevant messages in the channel`,
          description: `Option allowing a Workspace Agent to respond to relevant top-level Slack messages without an explicit mention.`,
        },
        mentions: {
          id: `workspaceAgents.builder.slack.mentions`,
          defaultMessage: `Only when @mentioned`,
          description: `Option requiring a direct mention before a Workspace Agent responds to a top-level Slack message. Keep the @ symbol.`,
        },
        relevantReplies: {
          id: `workspaceAgents.builder.slack.relevantReplies`,
          defaultMessage: `To relevant replies`,
          description: `Option allowing a Workspace Agent to follow up on relevant later messages in a Slack thread without another mention.`,
        },
        mentionedReplies: {
          id: `workspaceAgents.builder.slack.mentionedReplies`,
          defaultMessage: `Only to replies with an @mention`,
          description: `Option requiring later messages in a Slack thread to mention the Workspace Agent before it replies. Keep the @ symbol.`,
        },
        immediateReplies: {
          id: `workspaceAgents.builder.slack.immediateReplies`,
          defaultMessage: `Post replies immediately`,
          description: `Option allowing a Workspace Agent to post a Slack reply without waiting for human review.`,
        },
        reviewReplies: {
          id: `workspaceAgents.builder.slack.reviewReplies`,
          defaultMessage: `Review replies before posting`,
          description: `Option asking the Slack user who triggered a Workspace Agent to review its reply before it is posted.`,
        },
      })));
  }))();
}
function K(e) {
  let n = (0, ye.c)(35),
    {
      agentId: r,
      isPublished: i,
      canManage: a,
      deployment: s,
      onClose: c,
      onSave: ee,
    } = e,
    u = S(o),
    d = O(y).accountUserId,
    f = O(M),
    { data: p, error: ne, refetch: re } = g(le, r),
    { data: ie, error: m, refetch: _ } = g(z, r),
    v = g(t, `hermes-slack-ephemeral-messages`),
    ae = a && f === !0 && p?.agent.viewer_capability === `hermes_admin`,
    b = p?.agent.creator_id,
    x;
  n[0] !== s || n[1] !== ae || n[2] !== b || n[3] !== ie || n[4] !== d
    ? ((x = L({
        deployment: s,
        canManage: ae,
        userId: d,
        creatorId: b,
        triggers: ie,
      })),
      (n[0] = s),
      (n[1] = ae),
      (n[2] = b),
      (n[3] = ie),
      (n[4] = d),
      (n[5] = x))
    : (x = n[5]);
  let C = x,
    w;
  if (!C) {
    if (m != null || ne != null) {
      let e;
      n[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(l, {
            id: `workspaceAgents.builder.slack.settingsLoadError`,
            defaultMessage: `Couldn’t check channel permissions`,
            description: `Error shown when the agent or schedules needed to check whether a user can edit a Slack channel could not load.`,
          })),
          (n[6] = e))
        : (e = n[6]);
      let t;
      n[7] !== _ || n[8] !== re
        ? ((t = () => {
            (re(), _());
          }),
          (n[7] = _),
          (n[8] = re),
          (n[9] = t))
        : (t = n[9]);
      let r;
      n[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, q.jsx)(l, {
            id: `workspaceAgents.builder.slack.retrySettings`,
            defaultMessage: `Retry`,
            description: `Button to retry loading the permissions needed to edit a Slack channel.`,
          })),
          (n[10] = r))
        : (r = n[10]);
      let i;
      (n[11] === t
        ? (i = n[12])
        : ((i = (0, q.jsxs)(q.Fragment, {
            children: [
              e,
              (0, q.jsx)(te, {
                color: `secondary`,
                type: `button`,
                onClick: t,
                children: r,
              }),
            ],
          })),
          (n[11] = t),
          (n[12] = i)),
        (w = i));
    } else if (f == null || p == null || ie == null) {
      let e;
      (n[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(l, {
            id: `workspaceAgents.builder.slack.settingsLoading`,
            defaultMessage: `Checking channel permissions…`,
            description: `Status shown while the agent and automation data needed to edit a Slack channel is loading.`,
          })),
          (n[13] = e))
        : (e = n[13]),
        (w = e));
    } else {
      let e;
      (n[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(l, {
            id: `workspaceAgents.builder.slack.settingsUnavailable`,
            defaultMessage: `Channel settings are available to owners with sharing permission. Channels with automations can only be changed by the agent’s creator.`,
            description: `Explains why Slack channel settings are read-only when the viewer cannot manage the channel. The creator is the person who originally created the agent.`,
          })),
          (n[14] = e))
        : (e = n[14]),
        (w = e));
    }
  }
  let T;
  n[15] === c
    ? (T = n[16])
    : ((T = (e) => {
        e || c();
      }),
      (n[15] = c),
      (n[16] = T));
  let E;
  n[17] !== r || n[18] !== C || n[19] !== i || n[20] !== u
    ? ((E = (e) =>
        pe(u, r, i, {
          ...e,
          isReadonly: !C,
          page: I.CHATGPT_AGENT_BUILDER_PAGE_CHANNEL_SLACK,
        })),
      (n[17] = r),
      (n[18] = C),
      (n[19] = i),
      (n[20] = u),
      (n[21] = E))
    : (E = n[21]);
  let D;
  n[22] === w
    ? (D = n[23])
    : ((D =
        w == null ? void 0 : (0, q.jsx)(F, { type: `warning`, content: w })),
      (n[22] = w),
      (n[23] = D));
  let k;
  n[24] !== C ||
  n[25] !== s ||
  n[26] !== c ||
  n[27] !== ee ||
  n[28] !== v ||
  n[29] !== E ||
  n[30] !== D
    ? ((k = (0, q.jsx)(V, {
        deployment: s,
        canEdit: C,
        showReplyReview: v,
        onClose: c,
        onSave: ee,
        onInteraction: E,
        notice: D,
      })),
      (n[24] = C),
      (n[25] = s),
      (n[26] = c),
      (n[27] = ee),
      (n[28] = v),
      (n[29] = E),
      (n[30] = D),
      (n[31] = k))
    : (k = n[31]);
  let A;
  return (
    n[32] !== T || n[33] !== k
      ? ((A = (0, q.jsx)(h, { open: !0, onOpenChange: T, children: k })),
        (n[32] = T),
        (n[33] = k),
        (n[34] = A))
      : (A = n[34]),
    A
  );
}
var ye, q;
function J() {
  return (J = e(() => {
    ((ye = E()),
      se(),
      x(),
      d(),
      C(),
      P(),
      f(),
      D(),
      c(),
      p(),
      k(),
      B(),
      ce(),
      R(),
      he(),
      G(),
      (q = b()));
  }))();
}
J();
export { K as WorkspaceAgentSlackChannelSettingsDialog };
//# sourceMappingURL=slack-channel-settings-dialog-52ccc39ab6ad.js.map
