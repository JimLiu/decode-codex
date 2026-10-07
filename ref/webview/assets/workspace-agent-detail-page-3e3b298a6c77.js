import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  H$ as n,
  K$ as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  U$ as c,
  Y5t as l,
  _7t as u,
  eln as d,
  f7t as f,
  jjt as p,
  kjt as m,
  s7t as h,
  sfn as g,
} from "./app-shared-122c56612a72.js";
import {
  $qt as _,
  Mqt as v,
  Qqt as y,
  eyn as b,
  jqt as x,
  m9 as S,
  p9 as C,
  tyn as w,
} from "./app-initial-69cd8dbddec5.js";
import { i as T, t as E } from "./workspace-agent-detail-query-681e725e96bc.js";
function D(e) {
  let n = (0, j.c)(5),
    { useLegacyRoute: r } = e,
    i = r !== void 0 && r,
    { agentId: a } = h();
  if (a == null) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, M.jsx)(t, { to: `/`, replace: !0 })), (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  if (i) {
    let e;
    return (
      n[1] === a
        ? (e = n[2])
        : ((e = (0, M.jsx)(k, { agentId: a })), (n[1] = a), (n[2] = e)),
      e
    );
  }
  let o;
  return (
    n[3] === a
      ? (o = n[4])
      : ((o = (0, M.jsx)(O, { agentId: a })), (n[3] = a), (n[4] = o)),
    o
  );
}
function O(e) {
  let n = (0, j.c)(13),
    { agentId: r } = e,
    { data: i, error: a, isError: o, isPending: s, refetch: l } = u(T, r);
  if (s) {
    let e;
    return (
      n[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, M.jsx)(y, {
            debugName: `WorkspaceAgentDetail`,
            fillParent: !0,
          })),
          (n[0] = e))
        : (e = n[0]),
      e
    );
  }
  if (o || i == null) {
    let e;
    n[1] === l
      ? (e = n[2])
      : ((e = () => {
          l();
        }),
        (n[1] = l),
        (n[2] = e));
    let t;
    return (
      n[3] !== a || n[4] !== e
        ? ((t = (0, M.jsx)(A, { error: a, onRetry: e })),
          (n[3] = a),
          (n[4] = e),
          (n[5] = t))
        : (t = n[5]),
      t
    );
  }
  let { agent: d, latest_published_version: f } = i;
  if (f == null) {
    let e;
    n[6] === d.id ? (e = n[7]) : ((e = c(d.id)), (n[6] = d.id), (n[7] = e));
    let r;
    return (
      n[8] === e
        ? (r = n[9])
        : ((r = (0, M.jsx)(t, { to: e, replace: !0 })), (n[8] = e), (n[9] = r)),
      r
    );
  }
  let p;
  return (
    n[10] !== d.id || n[11] !== f
      ? ((p = (0, M.jsx)(C, { routeProjectId: null, workspaceAgent: f }, d.id)),
        (n[10] = d.id),
        (n[11] = f),
        (n[12] = p))
      : (p = n[12]),
    p
  );
}
function k(e) {
  let t = (0, j.c)(7),
    { agentId: r } = e,
    o,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, M.jsx)(a, {
        id: `workspaceAgents.legacyRoute.title`,
        defaultMessage: `Open this agent in ChatGPT`,
        description: `Title shown when a Workspace Agent deep link must open in the existing ChatGPT web experience`,
      })),
      (s = (0, M.jsx)(a, {
        id: `workspaceAgents.legacyRoute.description`,
        defaultMessage: `Workspace Agents isn't available in Codex yet`,
        description: `Description shown when the native Codex Workspace Agents experience is unavailable`,
      })),
      (t[0] = o),
      (t[1] = s))
    : ((o = t[0]), (s = t[1]));
  let c;
  t[2] === r
    ? (c = t[3])
    : ((c = (e) => {
        w({ event: e, href: n(r), initiator: `open_in_browser_bridge` });
      }),
      (t[2] = r),
      (t[3] = c));
  let l;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, M.jsx)(a, {
        id: `workspaceAgents.legacyRoute.open`,
        defaultMessage: `Open in ChatGPT`,
        description: `Button that opens a Workspace Agent in the existing ChatGPT web experience`,
      })),
      (t[4] = l))
    : (l = t[4]);
  let u;
  return (
    t[5] === c
      ? (u = t[6])
      : ((u = (0, M.jsx)(x, {
          layout: `page`,
          title: o,
          description: s,
          actions: (0, M.jsx)(i, {
            color: `primary`,
            size: `medium`,
            onClick: c,
            children: l,
          }),
        })),
        (t[5] = c),
        (t[6] = u)),
    u
  );
}
function A(e) {
  let t = (0, j.c)(14),
    { error: n, onRetry: r } = e,
    o = n instanceof m ? n.status : null,
    s = o === 404,
    c = o === 401 || o === 403,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, M.jsx)(a, {
        id: `workspaceAgents.detail.error.title`,
        defaultMessage: `Unable to load agent`,
        description: `Title shown when a Workspace Agent cannot be loaded because of a temporary error`,
      })),
      (t[0] = l))
    : (l = t[0]);
  let u = l;
  if (s) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, M.jsx)(a, {
          id: `workspaceAgents.detail.notFound.title`,
          defaultMessage: `Agent not found`,
          description: `Title shown when a Workspace Agent deep link points to an agent that does not exist`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (u = e));
  } else if (c) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, M.jsx)(a, {
          id: `workspaceAgents.detail.forbidden.title`,
          defaultMessage: `You don't have access to this agent`,
          description: `Title shown when the user cannot access a Workspace Agent from a deep link`,
        })),
        (t[2] = e))
      : (e = t[2]),
      (u = e));
  }
  let d;
  t[3] !== c || t[4] !== s
    ? ((d =
        s || c
          ? void 0
          : (0, M.jsx)(a, {
              id: `workspaceAgents.detail.error.description`,
              defaultMessage: `Check your connection and try again`,
              description: `Description shown when a Workspace Agent cannot be loaded because of a temporary error`,
            })),
      (t[3] = c),
      (t[4] = s),
      (t[5] = d))
    : (d = t[5]);
  let f;
  t[6] !== c || t[7] !== s || t[8] !== r
    ? ((f =
        s || c
          ? void 0
          : (0, M.jsx)(i, {
              color: `outline`,
              size: `medium`,
              onClick: r,
              children: (0, M.jsx)(a, {
                id: `workspaceAgents.detail.error.retry`,
                defaultMessage: `Retry`,
                description: `Button label that retries loading a Workspace Agent`,
              }),
            })),
      (t[6] = c),
      (t[7] = s),
      (t[8] = r),
      (t[9] = f))
    : (f = t[9]);
  let p;
  return (
    t[10] !== d || t[11] !== f || t[12] !== u
      ? ((p = (0, M.jsx)(x, {
          layout: `page`,
          title: u,
          description: d,
          actions: f,
        })),
        (t[10] = d),
        (t[11] = f),
        (t[12] = u),
        (t[13] = p))
      : (p = t[13]),
    p
  );
}
var j, M;
function N() {
  return (N = e(() => {
    ((j = g()),
      f(),
      o(),
      l(),
      s(),
      b(),
      v(),
      _(),
      S(),
      p(),
      r(),
      E(),
      (M = d()));
  }))();
}
N();
export { D as WorkspaceAgentDetailPage };
//# sourceMappingURL=workspace-agent-detail-page-3e3b298a6c77.js.map
