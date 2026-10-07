import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as n,
  IE as r,
  L7t as i,
  Nin as a,
  Oin as o,
  ZA as s,
  _7t as c,
  c7 as l,
  eln as u,
  f7t as d,
  gtt as f,
  h9 as p,
  lW as m,
  sfn as h,
  vA as g,
  vtt as _,
} from "./app-shared-122c56612a72.js";
import {
  Fj as v,
  Ij as y,
  iKt as b,
  rKt as x,
} from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./subagent-row-dbf9cbf69a48.js";
import { n as w, t as T } from "./registered-776636fe87ce.js";
function E(e) {
  let t = (0, A.c)(10),
    {
      parentConversationId: n,
      hostId: r,
      requestedConversationId: i,
      requestedDisplayName: a,
      title: o,
    } = e,
    s = i == null ? n : null,
    l;
  t[0] !== r || t[1] !== s
    ? ((l = { parentConversationId: s, hostId: r }),
      (t[0] = r),
      (t[1] = s),
      (t[2] = l))
    : (l = t[2]);
  let u = c(P, l);
  if (i != null) {
    let e = a ?? o,
      n;
    return (
      t[3] !== r || t[4] !== i || t[5] !== e
        ? ((n = (0, M.jsx)(T, { conversationId: i, hostId: r, title: e })),
          (t[3] = r),
          (t[4] = i),
          (t[5] = e),
          (t[6] = n))
        : (n = t[6]),
      n
    );
  }
  let d;
  return (
    t[7] !== u || t[8] !== o
      ? ((d = u == null ? null : (0, M.jsx)(D, { title: o, agents: u })),
        (t[7] = u),
        (t[8] = o),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
function D(e) {
  let t = (0, A.c)(9),
    { agents: n, title: r } = e;
  if (n.length === 0) return null;
  let i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, M.jsx)(p, {})), (t[0] = i))
    : (i = t[0]);
  let o;
  t[1] === n.length
    ? (o = t[2])
    : ((o = (0, M.jsx)(a, {
        id: `tabThumbnail.subagents.loadedCount`,
        defaultMessage: `{count, plural, one {# loaded agent} other {# loaded agents}}`,
        description: `Number of subagents already loaded in memory, which may be less than the total`,
        values: { count: n.length },
      })),
      (t[1] = n.length),
      (t[2] = o));
  let s;
  t[3] === n
    ? (s = t[4])
    : ((s = (0, j.default)(n, k).slice(0, 4).map(O)), (t[3] = n), (t[4] = s));
  let c;
  return (
    t[5] !== o || t[6] !== s || t[7] !== r
      ? ((c = (0, M.jsx)(v, { icon: i, title: r, subtitle: o, sections: s })),
        (t[5] = o),
        (t[6] = s),
        (t[7] = r),
        (t[8] = c))
      : (c = t[8]),
    c
  );
}
function O(e) {
  return {
    kind: `block`,
    content: (0, M.jsx)(C, {
      avatarSeed: e.id,
      name: e.name || e.agentNickname || e.preview,
      status: (0, M.jsxs)(M.Fragment, {
        children: [
          N[e.status.type],
          (0, M.jsx)(`span`, {
            className: `sr-only`,
            children: (0, M.jsx)(a, {
              id: `tabThumbnail.subagents.runtimeStatus`,
              defaultMessage: `{status, select, active {Working} idle {Idle} systemError {Failed} other {}}`,
              description: `Known runtime status of a cached subagent in a thumbnail`,
              values: { status: e.status.type },
            }),
          }),
        ],
      }),
    }),
  };
}
function k(e) {
  return e.status.type !== `active`;
}
var A, j, M, N, P;
function F() {
  return (F = e(() => {
    ((A = h()),
      (j = t(m(), 1)),
      d(),
      o(),
      s(),
      y(),
      b(),
      _(),
      r(),
      S(),
      w(),
      (M = u()),
      (N = {
        active: (0, M.jsx)(n, { className: `icon-xs text-info`, as: `span` }),
        idle: (0, M.jsx)(l, {}),
        systemError: (0, M.jsx)(f, { className: `text-danger` }),
        notLoaded: null,
      }),
      (P = i(x, ({ parentConversationId: e, hostId: t }, { scope: n }) =>
        e == null
          ? null
          : (n.get(g, t)?.getSubagentDescendantSnapshot(e).descendantThreads ??
            null),
      )));
  }))();
}
F();
export { E as RegisteredSubagentsThumbnail };
//# sourceMappingURL=subagents-80ca8cf09d25.js.map
