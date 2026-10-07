import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Nin as n,
  Oin as r,
  Rin as i,
  Ucn as a,
  _7t as o,
  eln as s,
  f7t as c,
  sfn as l,
} from "./app-shared-122c56612a72.js";
import {
  Akn as u,
  Wxn as d,
  avn as f,
  fwn as p,
  iAn as m,
  ivn as h,
  ngn as g,
  pwn as _,
  tgn as v,
  uAn as y,
  uwn as b,
} from "./app-initial-69cd8dbddec5.js";
import { n as x, t as S } from "./chatgpt-markdown-view-fb5dea5e8060.js";
import { n as C, r as w, t as T } from "./subagent-panel-d27c2c58ea7d.js";
import {
  n as E,
  t as D,
} from "./chatgpt-subagent-final-response-query-d70bf714bf9b.js";
function O(e) {
  let t = (0, L.c)(26),
    { conversationId: r, onSelect: a, renderSlots: s, selectedThreadId: c } = e,
    l = i(),
    d = o(v, r),
    f = o(m, r),
    p = o(u, r),
    g = o(h, r),
    _;
  t[0] === f ? (_ = t[1]) : ((_ = y(f)), (t[0] = f), (t[1] = _));
  let x = _,
    S;
  t[2] !== x || t[3] !== d
    ? ((S = d == null ? null : b(d, { isTurnLive: x })),
      (t[2] = x),
      (t[3] = d),
      (t[4] = S))
    : (S = t[4]);
  let C = S,
    w = C?.subagents ?? z,
    E;
  if (
    t[5] !== C?.activationIdByThreadId ||
    t[6] !== l ||
    t[7] !== x ||
    t[8] !== a ||
    t[9] !== s ||
    t[10] !== c ||
    t[11] !== p ||
    t[12] !== g ||
    t[13] !== w
  ) {
    E = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e =
        c == null
          ? null
          : (w.find((e) => {
              let { threadId: t } = e;
              return t === c;
            }) ?? null);
      if (c != null) {
        let r;
        t[15] === l
          ? (r = t[16])
          : ((r = l.formatMessage({
              id: `chatgptConversations.subagents.panel.back`,
              defaultMessage: `Back to subagents`,
              description: `Accessible label for a button in the Work subagents right side panel that returns from one agent's detail view to the agent list.`,
            })),
            (t[15] = l),
            (t[16] = r));
        let i;
        (t[17] === a
          ? (i = t[18])
          : ((i = () => a(null)), (t[17] = a), (t[18] = i)),
          (E = s({
            headerRows: [
              {
                id: `subagent-detail`,
                content: (0, R.jsx)(T, {
                  backAriaLabel: r,
                  label:
                    e?.displayName ??
                    (0, R.jsx)(n, {
                      id: `chatgptConversations.subagents.nameFallback`,
                      defaultMessage: `Subagent`,
                      description: `Short fallback name shown in Work subagent activity chips and side panel rows when the backend did not provide a display name.`,
                    }),
                  seed: c,
                  onBack: i,
                }),
              },
            ],
            content:
              e?.status === `done`
                ? (0, R.jsx)(k, {
                    activationId:
                      C?.activationIdByThreadId.get(e.threadId) ??
                      `initial:${e.threadId}`,
                    conversationId: p,
                    isTurnLive: x,
                    shouldBlockExternalEgress: g,
                    subagent: e,
                  })
                : (0, R.jsx)(P, {
                    conversationId: p,
                    finalResponse: e?.statusMessage ?? null,
                    finalResponseStatus:
                      e?.status === `failed` ? `unavailable` : null,
                    shouldBlockExternalEgress: g,
                    subagent: e,
                  }),
          })));
        break bb0;
      }
    }
    ((t[5] = C?.activationIdByThreadId),
      (t[6] = l),
      (t[7] = x),
      (t[8] = a),
      (t[9] = s),
      (t[10] = c),
      (t[11] = p),
      (t[12] = g),
      (t[13] = w),
      (t[14] = E));
  } else E = t[14];
  if (E !== Symbol.for(`react.early_return_sentinel`)) return E;
  let D;
  if (t[19] !== a || t[20] !== s || t[21] !== w) {
    let e;
    (t[23] !== a || t[24] !== w
      ? ((e = (0, R.jsx)(A, { subagents: w, onSelect: a })),
        (t[23] = a),
        (t[24] = w),
        (t[25] = e))
      : (e = t[25]),
      (D = s({ headerRows: [], content: e })),
      (t[19] = a),
      (t[20] = s),
      (t[21] = w),
      (t[22] = D));
  } else D = t[22];
  return D;
}
function k(e) {
  let t = (0, L.c)(11),
    {
      activationId: n,
      conversationId: r,
      isTurnLive: i,
      shouldBlockExternalEgress: a,
      subagent: s,
    } = e,
    c;
  t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== s.threadId
    ? ((c = {
        activationId: n,
        conversationId: r,
        isTurnLive: i,
        threadId: s.threadId,
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = s.threadId),
      (t[4] = c))
    : (c = t[4]);
  let l = o(D, c),
    u = l.data ?? s.statusMessage,
    d =
      l.data != null || s.statusMessage != null
        ? null
        : l.isError
          ? `unavailable`
          : `loading`,
    f;
  return (
    t[5] !== r || t[6] !== a || t[7] !== s || t[8] !== u || t[9] !== d
      ? ((f = (0, R.jsx)(P, {
          conversationId: r,
          finalResponse: u,
          finalResponseStatus: d,
          shouldBlockExternalEgress: a,
          subagent: s,
        })),
        (t[5] = r),
        (t[6] = a),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d),
        (t[10] = f))
      : (f = t[10]),
    f
  );
}
function A(e) {
  let t = (0, L.c)(25),
    { subagents: r, onSelect: i } = e,
    a,
    o,
    s,
    c,
    l,
    u;
  if (t[0] !== r) {
    let e = r.filter(M);
    ((o = r.filter(j)), (a = C));
    let i;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, R.jsx)(n, {
          id: `chatgptConversations.subagents.panel.noActive`,
          defaultMessage: `No active subagents`,
          description: `Empty-state text in the Active section of the Work subagents right side panel when no delegated agents are currently working.`,
        })),
        (t[7] = i))
      : (i = t[7]);
    let d = e.map(N),
      f;
    (t[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, R.jsx)(n, {
          id: `chatgptConversations.subagents.panel.active`,
          defaultMessage: `Active`,
          description: `Short section heading in the Work subagents right side panel for delegated agents that are waiting or working. The sibling section is Done.`,
        })),
        (t[8] = f))
      : (f = t[8]),
      t[9] === d
        ? (u = t[10])
        : ((u = {
            emptyState: i,
            id: `active`,
            items: d,
            title: f,
            visibleItemLimit: 4,
          }),
          (t[9] = d),
          (t[10] = u)),
      (s = `mt-6`),
      (c = `done`),
      (l = o.map(N)),
      (t[0] = r),
      (t[1] = a),
      (t[2] = o),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u));
  } else
    ((a = t[1]), (o = t[2]), (s = t[3]), (c = t[4]), (l = t[5]), (u = t[6]));
  let d;
  t[11] === o.length
    ? (d = t[12])
    : ((d = (0, R.jsx)(n, {
        id: `chatgptConversations.subagents.panel.done`,
        defaultMessage: `Done · {count}`,
        description: `Short section heading in the Work subagents right side panel for completed or failed delegated agents. The count placeholder is the number of agents in this section. The sibling section is Active.`,
        values: { count: o.length },
      })),
      (t[11] = o.length),
      (t[12] = d));
  let f;
  t[13] !== s || t[14] !== c || t[15] !== l || t[16] !== d
    ? ((f = { className: s, id: c, items: l, title: d, visibleItemLimit: 10 }),
      (t[13] = s),
      (t[14] = c),
      (t[15] = l),
      (t[16] = d),
      (t[17] = f))
    : (f = t[17]);
  let p;
  t[18] !== u || t[19] !== f
    ? ((p = [u, f]), (t[18] = u), (t[19] = f), (t[20] = p))
    : (p = t[20]);
  let m;
  return (
    t[21] !== a || t[22] !== i || t[23] !== p
      ? ((m = (0, R.jsx)(a, { sections: p, onSelect: i })),
        (t[21] = a),
        (t[22] = i),
        (t[23] = p),
        (t[24] = m))
      : (m = t[24]),
    m
  );
}
function j(e) {
  let { status: t } = e;
  return !_(t);
}
function M(e) {
  let { status: t } = e;
  return _(t);
}
function N(e) {
  let r = e.statusMessage ?? (_(e.status) ? e.prompt : null);
  return {
    avatarSeed: e.threadId,
    id: e.threadId,
    label:
      e.displayName ??
      (0, R.jsx)(n, {
        id: `chatgptConversations.subagents.nameFallback`,
        defaultMessage: `Subagent`,
        description: `Short fallback name shown in Work subagent activity chips and side panel rows when the backend did not provide a display name.`,
      }),
    preview:
      r ??
      (_(e.status)
        ? null
        : e.status === `done`
          ? (0, R.jsx)(n, {
              id: `chatgptConversations.subagents.panel.preview.finished`,
              defaultMessage: `Finished`,
              description: `Short fallback preview in the Work subagents side panel when a completed agent's final response is still loading or unavailable.`,
            })
          : (0, R.jsx)(n, {
              id: `chatgptConversations.subagents.panel.preview.stopped`,
              defaultMessage: `Stopped`,
              description: `Short fallback preview in the Work subagents side panel when a failed agent did not provide a final response.`,
            })),
    previewLineCount: 2,
    trailing: (0, R.jsx)(`span`, {
      className: t(e.status === `failed` && `text-chart-red`),
      children: (0, R.jsx)(I, { status: e.status }),
    }),
  };
}
function P(e) {
  let r = (0, L.c)(6),
    {
      conversationId: i,
      finalResponse: a,
      finalResponseStatus: o,
      shouldBlockExternalEgress: s,
      subagent: c,
    } = e,
    l;
  return (
    r[0] !== i || r[1] !== a || r[2] !== o || r[3] !== s || r[4] !== c
      ? ((l = (0, R.jsx)(`div`, {
          className: `h-full min-h-0 overflow-y-auto px-4 py-5`,
          children:
            c == null
              ? (0, R.jsx)(`div`, {
                  className: `text-sm text-secondary`,
                  children: (0, R.jsx)(n, {
                    id: `chatgptConversations.subagents.panel.unavailable`,
                    defaultMessage: `This subagent is no longer available on the current branch.`,
                    description: `Body text in the Work subagents right side panel when the selected delegated agent is absent after the user switches conversation branches.`,
                  }),
                })
              : (0, R.jsxs)(R.Fragment, {
                  children: [
                    (0, R.jsx)(F, {
                      title: (0, R.jsx)(n, {
                        id: `chatgptConversations.subagents.panel.status`,
                        defaultMessage: `Status`,
                        description: `Short section heading in a Work subagent detail view above the agent's current Waiting, Working, Done, or Failed status.`,
                      }),
                      children: (0, R.jsx)(`span`, {
                        className: t(c.status === `failed` && `text-chart-red`),
                        children: (0, R.jsx)(I, { status: c.status }),
                      }),
                    }),
                    c.prompt == null
                      ? null
                      : (0, R.jsx)(F, {
                          title: (0, R.jsx)(n, {
                            id: `chatgptConversations.subagents.panel.delegatedTask`,
                            defaultMessage: `Delegated task`,
                            description: `Section heading in a Work subagent detail view above the prompt that the parent task delegated to this agent.`,
                          }),
                          children: (0, R.jsx)(`p`, {
                            className: `whitespace-pre-wrap`,
                            children: c.prompt,
                          }),
                        }),
                    a == null
                      ? null
                      : (0, R.jsx)(F, {
                          title: (0, R.jsx)(n, {
                            id: `chatgptConversations.subagents.panel.response`,
                            defaultMessage: `Final response`,
                            description: `Section heading in a Work subagent detail view above the agent's completed response to its delegated task.`,
                          }),
                          children: (0, R.jsx)(S, {
                            className: `[&>*:last-child]:mb-0 [&>ol:first-child]:mt-0 [&>ul:first-child]:mt-0`,
                            conversationId: i,
                            externalResourcePolicy: s ? `restricted` : `allow`,
                            isStreaming: !1,
                            textStyle: { kind: `assistant-message` },
                            children: a,
                          }),
                        }),
                    o == null
                      ? null
                      : (0, R.jsx)(F, {
                          title: (0, R.jsx)(n, {
                            id: `chatgptConversations.subagents.panel.response`,
                            defaultMessage: `Final response`,
                            description: `Section heading in a Work subagent detail view above the agent's completed response to its delegated task.`,
                          }),
                          children: (0, R.jsx)(`span`, {
                            className: `text-secondary`,
                            children:
                              o === `loading`
                                ? (0, R.jsx)(n, {
                                    id: `chatgptConversations.subagents.panel.response.loading`,
                                    defaultMessage: `Loading the final response…`,
                                    description: `Loading message in a Work subagent detail view while the completed child task's final response is being retrieved.`,
                                  })
                                : (0, R.jsx)(n, {
                                    id: `chatgptConversations.subagents.panel.response.unavailable`,
                                    defaultMessage: `No final response is available.`,
                                    description: `Fallback message in a Work subagent detail view when a stopped child task did not provide a final response or retrieval failed.`,
                                  }),
                          }),
                        }),
                  ],
                }),
        })),
        (r[0] = i),
        (r[1] = a),
        (r[2] = o),
        (r[3] = s),
        (r[4] = c),
        (r[5] = l))
      : (l = r[5]),
    l
  );
}
function F(e) {
  let t = (0, L.c)(7),
    { children: n, title: r } = e,
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = (0, R.jsx)(`h2`, {
        className: `mb-2 text-sm font-medium text-tertiary`,
        children: r,
      })),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] === n
    ? (a = t[3])
    : ((a = (0, R.jsx)(`div`, {
        className: `text-sm leading-6 text-default`,
        children: n,
      })),
      (t[2] = n),
      (t[3] = a));
  let o;
  return (
    t[4] !== i || t[5] !== a
      ? ((o = (0, R.jsxs)(`section`, {
          className: `mb-6 last:mb-0`,
          children: [i, a],
        })),
        (t[4] = i),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function I(e) {
  let t = (0, L.c)(4),
    { status: r } = e;
  switch (r) {
    case `waiting`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, R.jsx)(n, {
              id: `chatgptConversations.subagents.status.waiting`,
              defaultMessage: `Waiting`,
              description: `Short status label in the Work subagents right side panel for a delegated agent waiting to start. Sibling statuses are Working, Done, and Failed.`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `working`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, R.jsx)(n, {
              id: `chatgptConversations.subagents.status.working`,
              defaultMessage: `Working`,
              description: `Short status label in the Work subagents right side panel for a delegated agent currently working. Sibling statuses are Waiting, Done, and Failed.`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `done`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, R.jsx)(n, {
              id: `chatgptConversations.subagents.status.done`,
              defaultMessage: `Done`,
              description: `Short status label in the Work subagents right side panel for a delegated agent that stopped normally, was interrupted, or shut down. Sibling statuses are Waiting, Working, and Failed.`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `failed`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, R.jsx)(n, {
              id: `chatgptConversations.subagents.status.failed`,
              defaultMessage: `Failed`,
              description: `Short status label in the Work subagents right side panel for a delegated agent that ended with an error. Sibling statuses are Waiting, Working, and Done.`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
  }
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = l()),
      a(),
      c(),
      r(),
      w(),
      g(),
      x(),
      E(),
      d(),
      f(),
      p(),
      (R = s()),
      (z = []));
  }))();
}
B();
export { O as ChatGptSubagentsPanelTab };
//# sourceMappingURL=chatgpt-subagents-panel-13cf7e1a298d.js.map
