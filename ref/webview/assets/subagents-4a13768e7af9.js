import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as n,
  FLt as r,
  IE as i,
  ILt as a,
  L7t as o,
  Nin as s,
  Oin as c,
  Rin as l,
  _7t as u,
  eln as d,
  f7t as f,
  gtt as p,
  h9 as m,
  lW as h,
  q3 as g,
  sfn as _,
  vtt as v,
  x6 as y,
} from "./app-shared-122c56612a72.js";
import {
  Akn as b,
  Fj as x,
  Ij as S,
  Wxn as C,
  fwn as w,
  iAn as T,
  iKt as E,
  ngn as D,
  pwn as O,
  rKt as k,
  tgn as A,
  uAn as j,
  uwn as M,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as N,
  t as P,
} from "./chatgpt-subagent-final-response-query-d70bf714bf9b.js";
import { n as F, t as I } from "./conversation-37f3da4e9058.js";
import { n as L, t as R } from "./subagent-row-dbf9cbf69a48.js";
function z(e) {
  let t = (0, U.c)(13),
    { conversationId: n, selectedThreadId: r, title: i } = e,
    a = l(),
    o;
  t[0] !== n || t[1] !== r
    ? ((o = { conversationId: n, selectedThreadId: r }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o))
    : (o = t[2]);
  let s = u(q, o);
  if (s.subagents == null) return null;
  if (r != null) {
    let e;
    t[3] !== a || t[4] !== s.selectedDisplayName
      ? ((e =
          s.selectedDisplayName ??
          a.formatMessage({
            id: `chatgptConversations.subagents.nameFallback`,
            defaultMessage: `Subagent`,
            description: `Short fallback name shown in Work subagent activity chips and side panel rows when the backend did not provide a display name.`,
          })),
        (t[3] = a),
        (t[4] = s.selectedDisplayName),
        (t[5] = e))
      : (e = t[5]);
    let n;
    return (
      t[6] !== s.responseExcerpt || t[7] !== s.statusState || t[8] !== e
        ? ((n = (0, G.jsx)(I, {
            title: e,
            responseExcerpt: s.responseExcerpt,
            statusState: s.statusState,
          })),
          (t[6] = s.responseExcerpt),
          (t[7] = s.statusState),
          (t[8] = e),
          (t[9] = n))
        : (n = t[9]),
      n
    );
  }
  let c;
  return (
    t[10] !== s.subagents || t[11] !== i
      ? ((c = (0, G.jsx)(B, { title: i, subagents: s.subagents })),
        (t[10] = s.subagents),
        (t[11] = i),
        (t[12] = c))
      : (c = t[12]),
    c
  );
}
function B(e) {
  let t = (0, U.c)(6),
    { subagents: n, title: r } = e;
  if (n.length === 0) return null;
  let i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, G.jsx)(m, {})), (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === n
    ? (a = t[2])
    : ((a = (0, W.default)(n, H).slice(0, 4).map(V)), (t[1] = n), (t[2] = a));
  let o;
  return (
    t[3] !== a || t[4] !== r
      ? ((o = (0, G.jsx)(x, {
          icon: i,
          subtitle: null,
          title: r,
          sections: a,
        })),
        (t[3] = a),
        (t[4] = r),
        (t[5] = o))
      : (o = t[5]),
    o
  );
}
function V(e) {
  return {
    kind: `block`,
    content: (0, G.jsx)(R, {
      avatarSeed: e.threadId,
      name:
        e.displayName ??
        (0, G.jsx)(s, {
          id: `chatgptConversations.subagents.nameFallback`,
          defaultMessage: `Subagent`,
          description: `Short fallback name shown in Work subagent activity chips and side panel rows when the backend did not provide a display name.`,
        }),
      status: (0, G.jsxs)(G.Fragment, {
        children: [
          K[e.status],
          (0, G.jsx)(`span`, {
            className: `sr-only`,
            children: (0, G.jsx)(s, {
              id: `tabThumbnail.chatGptSubagents.status`,
              defaultMessage: `{status, select, waiting {Waiting} working {Working} done {Done} other {Failed}}`,
              description: `Known status of a Work subagent in a tab thumbnail`,
              values: { status: e.status },
            }),
          }),
        ],
      }),
    }),
  };
}
function H(e) {
  return !O(e.status);
}
var U, W, G, K, q;
function J() {
  return (J = e(() => {
    ((U = _()),
      (W = t(h(), 1)),
      f(),
      r(),
      c(),
      F(),
      S(),
      E(),
      v(),
      i(),
      L(),
      D(),
      N(),
      C(),
      w(),
      (G = d()),
      (K = {
        waiting: (0, G.jsx)(y, { className: `text-warning` }),
        working: (0, G.jsx)(n, { className: `icon-xs text-info`, as: `span` }),
        done: (0, G.jsx)(g, { className: `text-success` }),
        failed: (0, G.jsx)(p, { className: `text-danger` }),
      }),
      (q = o(k, ({ conversationId: e, selectedThreadId: t }, { scope: n }) => {
        let r = n.get(A, e),
          i = j(n.get(T, e)),
          o = r == null ? null : M(r, { isTurnLive: i }),
          s = o?.subagents.find((e) => e.threadId === t),
          c =
            s?.status === `done`
              ? n.query.getData(P, {
                  activationId:
                    o?.activationIdByThreadId.get(s.threadId) ??
                    `initial:${s.threadId}`,
                  conversationId: n.get(b, e),
                  isTurnLive: i,
                  threadId: s.threadId,
                })
              : null,
          l = s != null && O(s.status),
          u = { type: l ? `loading` : `idle` };
        s?.status === `failed` && (u.type = `error`);
        let d = c ?? s?.statusMessage ?? (l ? s.prompt : null);
        return {
          subagents: o?.subagents ?? null,
          selectedDisplayName: s?.displayName ?? null,
          responseExcerpt: d == null ? null : a(d.slice(0, 1e3)),
          statusState: u,
        };
      })));
  }))();
}
J();
export { z as RegisteredChatGptSubagentsThumbnail };
//# sourceMappingURL=subagents-4a13768e7af9.js.map
