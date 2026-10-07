import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  HB as t,
  Nin as n,
  Oin as r,
  Oun as i,
  PLt as a,
  Rin as o,
  UB as s,
  ZA as c,
  _7t as l,
  eln as u,
  f7t as d,
  fN as f,
  kun as p,
  pFt as m,
  pN as h,
  sfn as g,
  vM as _,
} from "./app-shared-122c56612a72.js";
import {
  $qt as v,
  Qqt as y,
  fX as b,
  kyt as x,
  oHt as S,
  uX as C,
} from "./app-initial-69cd8dbddec5.js";
import {
  $l as w,
  Ql as T,
  nu as E,
  tu as D,
} from "./app-primary-1a9a7a89414a.js";
import { s as O, t as k } from "./local-conversation-thread-f2e68fdfadf8.js";
import { n as A, r as j, t as M } from "./subagent-panel-d27c2c58ea7d.js";
import { n as N, t as P } from "./task-elapsed-time-c18e8af4bf8e.js";
function F(e) {
  let t = (0, G.c)(37),
    {
      hostId: n,
      isLoading: r,
      parentConversationId: i,
      renderSlots: a,
      requestedConversationId: o,
      requestedDisplayName: s,
      onSelect: c,
    } = e,
    u = x(),
    d;
  t[0] !== n || t[1] !== u || t[2] !== i
    ? ((d = u ? { conversationId: i, hostId: n } : null),
      (t[0] = n),
      (t[1] = u),
      (t[2] = i),
      (t[3] = d))
    : (d = t[3]);
  let f = l(T, d);
  if (o != null) {
    let e;
    if (t[4] !== f || t[5] !== o) {
      let n;
      (t[7] === o
        ? (n = t[8])
        : ((n = (e) => {
            let { conversationId: t } = e;
            return t === o;
          }),
          (t[7] = o),
          (t[8] = n)),
        (e = f.find(n)),
        (t[4] = f),
        (t[5] = o),
        (t[6] = e));
    } else e = t[6];
    let i = e,
      l = i?.displayName ?? s ?? ``,
      u;
    t[9] === c
      ? (u = t[10])
      : ((u = () => c(null, null)), (t[9] = c), (t[10] = u));
    let d;
    t[11] !== l || t[12] !== n || t[13] !== o || t[14] !== u
      ? ((d = (0, K.jsx)(B, {
          conversationId: o,
          displayName: l,
          hostId: n,
          onBack: u,
        })),
        (t[11] = l),
        (t[12] = n),
        (t[13] = o),
        (t[14] = u),
        (t[15] = d))
      : (d = t[15]);
    let p;
    if (
      t[16] !== n ||
      t[17] !== r ||
      t[18] !== c ||
      t[19] !== a ||
      t[20] !== o ||
      t[21] !== i?.canInteract ||
      t[22] !== d
    ) {
      let e;
      (t[24] !== n ||
      t[25] !== r ||
      t[26] !== c ||
      t[27] !== o ||
      t[28] !== i?.canInteract
        ? ((e = r
            ? (0, K.jsx)(`div`, {
                className: `relative h-full min-h-0`,
                children: (0, K.jsx)(y, {
                  fillParent: !0,
                  debugName: `Subagent transcript`,
                }),
              })
            : (0, K.jsx)(k, {
                canInteract: i?.canInteract === !0,
                conversationId: o,
                hostId: n,
                onClose: () => c(null, null),
                onOpenBackgroundAgent: (e) =>
                  c(e.conversationId, e.displayName),
              })),
          (t[24] = n),
          (t[25] = r),
          (t[26] = c),
          (t[27] = o),
          (t[28] = i?.canInteract),
          (t[29] = e))
        : (e = t[29]),
        (p = a({
          headerRows: [{ id: `subagent-detail`, content: d }],
          content: e,
        })),
        (t[16] = n),
        (t[17] = r),
        (t[18] = c),
        (t[19] = a),
        (t[20] = o),
        (t[21] = i?.canInteract),
        (t[22] = d),
        (t[23] = p));
    } else p = t[23];
    return p;
  }
  let p;
  if (t[30] !== f || t[31] !== c || t[32] !== a) {
    let e;
    (t[34] !== f || t[35] !== c
      ? ((e = (0, K.jsx)(I, { subagents: f, onSelect: c })),
        (t[34] = f),
        (t[35] = c),
        (t[36] = e))
      : (e = t[36]),
      (p = a({ headerRows: [], content: e })),
      (t[30] = f),
      (t[31] = c),
      (t[32] = a),
      (t[33] = p));
  } else p = t[33];
  return p;
}
function I(e) {
  let t = (0, G.c)(26),
    { subagents: r, onSelect: i } = e,
    a,
    o,
    s,
    c,
    l,
    u,
    d;
  if (t[0] !== r) {
    let e = E(r);
    s = new Map(e.map(z));
    let i = e.filter(R);
    ((o = e.filter(L)), (a = A));
    let f;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, K.jsx)(n, {
          id: `localConversation.subagentsPanel.noActive`,
          defaultMessage: `No active subagents`,
          description: `Empty state for the active subagents section`,
        })),
        (t[8] = f))
      : (f = t[8]),
      (d = {
        emptyState: f,
        id: `active`,
        items: i.map(V),
        title: (0, K.jsx)(n, {
          id: `localConversation.subagentsPanel.active`,
          defaultMessage: `Active · {count}`,
          description: `Heading and count for active subagents in the subagents side panel`,
          values: { count: i.length },
        }),
        titleTrailing: (0, K.jsx)(H, { subagents: i }),
        visibleItemLimit: 4,
      }),
      (c = `mt-6`),
      (l = `done`),
      (u = o.map(V)),
      (t[0] = r),
      (t[1] = a),
      (t[2] = o),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u),
      (t[7] = d));
  } else
    ((a = t[1]),
      (o = t[2]),
      (s = t[3]),
      (c = t[4]),
      (l = t[5]),
      (u = t[6]),
      (d = t[7]));
  let f;
  t[9] === o.length
    ? (f = t[10])
    : ((f = (0, K.jsx)(n, {
        id: `localConversation.subagentsPanel.done`,
        defaultMessage: `Done · {count}`,
        description: `Heading and count for completed subagents in the subagents side panel`,
        values: { count: o.length },
      })),
      (t[9] = o.length),
      (t[10] = f));
  let p;
  t[11] !== c || t[12] !== l || t[13] !== u || t[14] !== f
    ? ((p = { className: c, id: l, items: u, title: f, visibleItemLimit: 10 }),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u),
      (t[14] = f),
      (t[15] = p))
    : (p = t[15]);
  let m;
  t[16] !== d || t[17] !== p
    ? ((m = [d, p]), (t[16] = d), (t[17] = p), (t[18] = m))
    : (m = t[18]);
  let h;
  t[19] !== i || t[20] !== s
    ? ((h = (e) => {
        let t = s.get(e);
        t != null && i(t.conversationId, t.displayName);
      }),
      (t[19] = i),
      (t[20] = s),
      (t[21] = h))
    : (h = t[21]);
  let g;
  return (
    t[22] !== a || t[23] !== m || t[24] !== h
      ? ((g = (0, K.jsx)(a, { sections: m, onSelect: h })),
        (t[22] = a),
        (t[23] = m),
        (t[24] = h),
        (t[25] = g))
      : (g = t[25]),
    g
  );
}
function L(e) {
  let { status: t } = e;
  return t === `done`;
}
function R(e) {
  let { status: t } = e;
  return t !== `done`;
}
function z(e) {
  return [e.conversationId, e];
}
function B(e) {
  let t = (0, G.c)(16),
    { conversationId: r, displayName: i, hostId: a, onBack: c } = e,
    u = o(),
    d;
  t[0] !== r || t[1] !== a
    ? ((d = { hostId: a, threadId: r }), (t[0] = r), (t[1] = a), (t[2] = d))
    : (d = t[2]);
  let f = l(_, d),
    p = null;
  if (f?.model) {
    let e;
    t[3] === f.model
      ? (e = t[4])
      : ((e = S(f.model)), (t[3] = f.model), (t[4] = e));
    let r = e,
      i;
    (t[5] !== r || t[6] !== f.reasoningEffort
      ? ((i = s(f.reasoningEffort)
          ? (0, K.jsx)(n, {
              id: `localConversation.subagentsPanel.modelAndReasoningEffort`,
              defaultMessage: `{model} · {reasoning, select, none {None} minimal {Minimal} low {Light} medium {Medium} high {High} xhigh {Extra High} max {Max} ultra {Ultra} persistent {Persistent} other {Medium}}`,
              description: `Model and reasoning effort shown in a selected subagent's details header. The model is a product name such as GPT-5.4. The reasoning value describes how much computational effort that subagent used.`,
              values: { reasoning: f.reasoningEffort, model: r },
            })
          : r),
        (t[5] = r),
        (t[6] = f.reasoningEffort),
        (t[7] = i))
      : (i = t[7]),
      (p = i));
  }
  let m;
  t[8] === u
    ? (m = t[9])
    : ((m = u.formatMessage({
        id: `localConversation.subagentsPanel.back`,
        defaultMessage: `Back to subagents`,
        description: `Accessible label for returning from a subagent transcript to the subagent list`,
      })),
      (t[8] = u),
      (t[9] = m));
  let h;
  return (
    t[10] !== r || t[11] !== i || t[12] !== p || t[13] !== c || t[14] !== m
      ? ((h = (0, K.jsx)(M, {
          backAriaLabel: m,
          label: i,
          seed: r,
          trailing: p,
          onBack: c,
        })),
        (t[10] = r),
        (t[11] = i),
        (t[12] = p),
        (t[13] = c),
        (t[14] = m),
        (t[15] = h))
      : (h = t[15]),
    h
  );
}
function V(e) {
  let t = e.objective == null ? null : a(h(i(e.objective)), 60);
  return {
    avatarSeed: e.conversationId,
    id: e.conversationId,
    label: e.displayName,
    preview:
      t ??
      e.statusSummary ??
      (e.status === `done`
        ? null
        : (0, K.jsx)(n, {
            id: `localConversation.subagentsPanel.working`,
            defaultMessage: `Working`,
            description: `Fallback preview shown when an active subagent has no objective or response yet`,
          })),
    previewLineCount: 1,
    trailing: (0, K.jsx)(W, { subagent: e }),
  };
}
function H(e) {
  let t = (0, G.c)(4),
    { subagents: r } = e,
    i;
  t[0] === r ? (i = t[1]) : ((i = r.filter(U)), (t[0] = r), (t[1] = i));
  let a = i.length;
  if (a === 0) return null;
  let o;
  return (
    t[2] === a
      ? (o = t[3])
      : ((o = (0, K.jsx)(`span`, {
          className: `flex min-w-0 shrink items-center gap-1.5 truncate text-xs tabular-nums`,
          children: (0, K.jsx)(n, {
            id: `localConversation.subagentsPanel.summary.waiting`,
            defaultMessage: `{count, plural, one {# waiting} other {# waiting}}`,
            description: `Count of currently waiting subagents in the overview header`,
            values: { count: a },
          }),
        })),
        (t[2] = a),
        (t[3] = o)),
    o
  );
}
function U(e) {
  let { status: t } = e;
  return t === `waiting`;
}
function W(e) {
  let t = (0, G.c)(14),
    { subagent: r } = e,
    i = r.lastAssistantMessageAtMs ?? r.recencyAtMs ?? null,
    a;
  t[0] !== i || t[1] !== r.status
    ? ((a =
        r.status !== `done` || i == null ? null : new Date(i).toISOString()),
      (t[0] = i),
      (t[1] = r.status),
      (t[2] = a))
    : (a = t[2]);
  let o = a,
    s;
  t[3] === r.status
    ? (s = t[4])
    : ((s =
        r.status === `waiting`
          ? (0, K.jsx)(n, {
              id: `localConversation.subagentsPanel.status.waiting`,
              defaultMessage: `Waiting`,
              description: `Status label for a subagent awaiting work in the overview`,
            })
          : null),
      (t[3] = r.status),
      (t[4] = s));
  let c;
  t[5] !== r.startedAtMs || t[6] !== r.status
    ? ((c =
        r.status === `done` || r.startedAtMs == null
          ? null
          : (0, K.jsx)(P, { startedAtMs: r.startedAtMs })),
      (t[5] = r.startedAtMs),
      (t[6] = r.status),
      (t[7] = c))
    : (c = t[7]);
  let l;
  t[8] === o
    ? (l = t[9])
    : ((l =
        o == null
          ? null
          : (0, K.jsx)(`time`, {
              dateTime: o,
              children: (0, K.jsx)(n, {
                id: `localConversation.subagentsPanel.status.completedAgo`,
                defaultMessage: `{time} ago`,
                description: `Relative completion time for a finished subagent in the overview`,
                values: {
                  time: (0, K.jsx)(C, { dateString: o }, `completed-at`),
                },
              }),
            })),
      (t[8] = o),
      (t[9] = l));
  let u;
  return (
    t[10] !== s || t[11] !== c || t[12] !== l
      ? ((u = (0, K.jsxs)(`span`, {
          className: `flex items-center gap-3`,
          children: [s, c, l],
        })),
        (t[10] = s),
        (t[11] = c),
        (t[12] = l),
        (t[13] = u))
      : (u = t[13]),
    u
  );
}
var G, K;
function q() {
  return (q = e(() => {
    ((G = g()),
      m(),
      d(),
      t(),
      p(),
      r(),
      c(),
      b(),
      v(),
      f(),
      D(),
      w(),
      j(),
      N(),
      O(),
      (K = u()));
  }))();
}
q();
export { F as LocalConversationSubagentsPanelTab };
//# sourceMappingURL=local-conversation-subagents-panel-tab-1b63b2705858.js.map
