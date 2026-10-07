import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  GC as n,
  Hut as r,
  L7t as i,
  Nin as a,
  Oin as o,
  RL as s,
  UC as c,
  Uut as l,
  VL as u,
  W8 as d,
  Wut as f,
  ZA as p,
  _7t as m,
  cfn as h,
  eln as g,
  f7t as _,
  pz as v,
  rz as y,
  sfn as b,
  vA as x,
  vtt as S,
  w6 as C,
  xTt as ee,
  yTt as te,
  zL as ne,
  zPt as w,
} from "./app-shared-122c56612a72.js";
import {
  Fj as T,
  Gjn as E,
  Ij as D,
  Xg as O,
  Yg as k,
  eMn as A,
  iKt as j,
  rKt as M,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as N,
  n as P,
  t as F,
} from "./local-conversation-webmcp-tools-model-fb67ed40a1ae.js";
import {
  a as I,
  i as L,
  n as R,
  r as z,
  t as B,
} from "./local-conversation-summary-panel-sources-model-4b35025d3eda.js";
function V(e) {
  let t = (0, G.c)(12),
    { sources: n, title: r, totalCount: i } = e;
  if (n.length === 0) return null;
  let o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, q.jsx)(d, {})), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] === i
    ? (s = t[2])
    : ((s =
        i == null
          ? null
          : (0, q.jsx)(a, {
              id: `tabThumbnail.localSources.count`,
              defaultMessage: `{count, plural, one {# source} other {# sources}}`,
              description: `Known total number of sources in a Local Sources tab thumbnail`,
              values: { count: i },
            })),
      (t[1] = i),
      (t[2] = s));
  let c;
  if (t[3] !== n || t[4] !== i) {
    let e;
    (t[6] === i
      ? (e = t[7])
      : ((e = (e) => ({
          kind: `block`,
          content: (0, q.jsx)(H, { hasCompleteCounts: i != null, source: e }),
        })),
        (t[6] = i),
        (t[7] = e)),
      (c = n.slice(0, 5).map(e)),
      (t[3] = n),
      (t[4] = i),
      (t[5] = c));
  } else c = t[5];
  let l;
  return (
    t[8] !== s || t[9] !== c || t[10] !== r
      ? ((l = (0, q.jsx)(T, { icon: o, title: r, subtitle: s, sections: c })),
        (t[8] = s),
        (t[9] = c),
        (t[10] = r),
        (t[11] = l))
      : (l = t[11]),
    l
  );
}
function H(e) {
  let t = (0, G.c)(25),
    { hasCompleteCounts: n, source: r } = e,
    i,
    o,
    s;
  bb0: switch (r.kind) {
    case `external`: {
      let e;
      (t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(d, { className: `text-codex-description` })),
          (t[0] = e))
        : (e = t[0]),
        (i = e),
        (o = r.label));
      let n;
      (t[1] === r.activity
        ? (n = t[2])
        : ((n = (0, q.jsx)(U, { activity: r.activity })),
          (t[1] = r.activity),
          (t[2] = n)),
        (s = n));
      break bb0;
    }
    case `file`: {
      let e;
      (t[3] === r.path
        ? (e = t[4])
        : ((e = (0, K.createElement)(c(r.path), {
            className: `icon-sm text-codex-description`,
          })),
          (t[3] = r.path),
          (t[4] = e)),
        (i = e),
        (o = r.label));
      let n;
      (t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, q.jsx)(a, {
            id: `tabThumbnail.localSources.fileAttached`,
            defaultMessage: `Attached`,
            description: `Compact usage label for a file attached to a conversation in a Local Sources tab thumbnail`,
          })),
          (t[5] = n))
        : (n = t[5]),
        (s = n));
      break bb0;
    }
    case `tool`: {
      let e;
      (t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(C, { className: `text-codex-description` })),
          (t[6] = e))
        : (e = t[6]),
        (i = e),
        (o = r.label),
        (s = r.activityLabel));
      break bb0;
    }
    case `web`: {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(d, { className: `text-codex-description` })),
          (t[7] = e))
        : (e = t[7]),
        (i = e));
      let c;
      (t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, q.jsx)(a, {
            id: `codex.localConversation.sources.webSearch`,
            defaultMessage: `Web search`,
            description: `Label for web search in the thread summary side panel sources section`,
          })),
          (t[8] = c))
        : (c = t[8]),
        (o = c));
      let l;
      (t[9] !== n || t[10] !== r.pageCount || t[11] !== r.searchCount
        ? ((l = n
            ? (0, q.jsx)(W, {
                pageCount: r.pageCount,
                searchCount: r.searchCount,
              })
            : (0, q.jsx)(a, {
                id: `tabThumbnail.localSources.searched`,
                defaultMessage: `Searched`,
                description: `Compact usage label for incomplete cached Web search activity in a Local Sources tab thumbnail`,
              })),
          (t[9] = n),
          (t[10] = r.pageCount),
          (t[11] = r.searchCount),
          (t[12] = l))
        : (l = t[12]),
        (s = l));
      break bb0;
    }
    case `webmcp`: {
      let e;
      (t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, q.jsx)(d, { className: `text-codex-description` })),
          (t[13] = e))
        : (e = t[13]),
        (i = e),
        (o = r.label));
      let c;
      (t[14] !== n || t[15] !== r.callCount
        ? ((c = n
            ? (0, q.jsx)(a, {
                id: `tabThumbnail.localSources.webMcpCalls`,
                defaultMessage: `{count, plural, one {# call} other {# calls}}`,
                description: `Known number of WebMCP calls for one hostname in a Local Sources tab thumbnail`,
                values: { count: r.callCount },
              })
            : (0, q.jsx)(a, {
                id: `tabThumbnail.localSources.used`,
                defaultMessage: `Used`,
                description: `Compact usage label for incomplete cached WebMCP activity in a Local Sources tab thumbnail`,
              })),
          (t[14] = n),
          (t[15] = r.callCount),
          (t[16] = c))
        : (c = t[16]),
        (s = c));
    }
  }
  let l;
  t[17] === o
    ? (l = t[18])
    : ((l = (0, q.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: o,
      })),
      (t[17] = o),
      (t[18] = l));
  let u;
  t[19] === s
    ? (u = t[20])
    : ((u =
        s == null
          ? null
          : (0, q.jsx)(`span`, {
              className: `shrink-0 text-xs text-codex-description`,
              children: s,
            })),
      (t[19] = s),
      (t[20] = u));
  let f;
  return (
    t[21] !== i || t[22] !== l || t[23] !== u
      ? ((f = (0, q.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-1.5 text-sm leading-5`,
          children: [i, l, u],
        })),
        (t[21] = i),
        (t[22] = l),
        (t[23] = u),
        (t[24] = f))
      : (f = t[24]),
    f
  );
}
function U(e) {
  let t = (0, G.c)(4),
    { activity: n } = e;
  switch (n) {
    case `created`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(a, {
              id: `tabThumbnail.localSources.created`,
              defaultMessage: `Created`,
              description: `Compact usage label for an external source created during a conversation`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `provided`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(a, {
              id: `tabThumbnail.localSources.provided`,
              defaultMessage: `Provided`,
              description: `Compact usage label for an external source provided in a conversation`,
            })),
            (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `read`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(a, {
              id: `tabThumbnail.localSources.read`,
              defaultMessage: `Read`,
              description: `Compact usage label for an external source read during a conversation`,
            })),
            (t[2] = e))
          : (e = t[2]),
        e
      );
    }
    case `updated`: {
      let e;
      return (
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, q.jsx)(a, {
              id: `tabThumbnail.localSources.updated`,
              defaultMessage: `Updated`,
              description: `Compact usage label for an external source updated during a conversation`,
            })),
            (t[3] = e))
          : (e = t[3]),
        e
      );
    }
    case null:
      return null;
  }
}
function W(e) {
  let t = (0, G.c)(4),
    { pageCount: n, searchCount: r } = e;
  if (r > 0) {
    let e;
    return (
      t[0] === r
        ? (e = t[1])
        : ((e = (0, q.jsx)(a, {
            id: `tabThumbnail.localSources.webSearches`,
            defaultMessage: `{count, plural, one {# search} other {# searches}}`,
            description: `Known search count for Web search in a Local Sources tab thumbnail`,
            values: { count: r },
          })),
          (t[0] = r),
          (t[1] = e)),
      e
    );
  }
  if (n > 0) {
    let e;
    return (
      t[2] === n
        ? (e = t[3])
        : ((e = (0, q.jsx)(a, {
            id: `tabThumbnail.localSources.webPages`,
            defaultMessage: `{count, plural, one {# page} other {# pages}}`,
            description: `Known opened-page count for Web search in a Local Sources tab thumbnail`,
            values: { count: n },
          })),
          (t[2] = n),
          (t[3] = e)),
      e
    );
  }
  return null;
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = b()), (K = h()), o(), D(), S(), n(), (q = g()));
  }))();
}
function Y(e) {
  let t = (0, X.c)(6),
    { conversationId: n, hostId: r, title: i } = e,
    a;
  t[0] !== n || t[1] !== r
    ? ((a = { conversationId: n, hostId: r }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o = m(Q, a),
    s;
  return (
    t[3] !== o || t[4] !== i
      ? ((s = o == null ? null : (0, Z.jsx)(V, { title: i, ...o })),
        (t[3] = o),
        (t[4] = i),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = b()),
      _(),
      p(),
      l(),
      j(),
      A(),
      k(),
      w(),
      y(),
      te(),
      ne(),
      I(),
      N(),
      J(),
      (Z = g()),
      (Q = i(M, ({ conversationId: e, hostId: n }, { scope: i }) => {
        let a = i.get(x, n)?.getConversation(e);
        if (a == null) return null;
        let o = r(a),
          c = i.query.getData(E, n),
          l = i.get(v) === !0,
          { externalSources: d, webSearchSource: p } = L(
            s(o, c ?? [], l).filter(u),
            z(o),
          ),
          m = R(
            o,
            c ?? [],
            i.get(t),
            void 0,
            i.query.getData(ee, n),
            new Set(
              d.flatMap((e) => (e.provider == null ? [] : [e.provider.id])),
            ),
            l,
          ),
          h = new Map();
        if (i.get(O))
          for (let e of P(o))
            e.sourceHostname != null &&
              h.set(e.sourceHostname, (h.get(e.sourceHostname) ?? 0) + 1);
        for (let e of d) {
          let t = F(e.url);
          t != null && e.title === t && h.delete(t);
        }
        let g = [
          ...B(o).map((e) => ({
            kind: `file`,
            label: e.label,
            path: e.fsPath || e.path || e.label,
          })),
          ...d.map((e) => ({
            kind: `external`,
            activity: e.activities.at(-1) ?? null,
            label: e.title,
          })),
          ...Array.from(h, ([e, t]) => ({
            kind: `webmcp`,
            callCount: t,
            label: e,
          })),
          ...m.map((e) => ({
            kind: `tool`,
            activityLabel: e.activities[0]?.label ?? null,
            label: e.name.trim() || e.pluginDisplayNames.join(`, `),
          })),
          ...(p == null
            ? []
            : [
                {
                  kind: `web`,
                  pageCount: p.viewedLinks.length,
                  searchCount: p.queryCount,
                },
              ]),
        ];
        return { sources: g, totalCount: c != null && f(a) ? g.length : null };
      })));
  }))();
}
$();
export { Y as RegisteredLocalSourcesThumbnail };
//# sourceMappingURL=registered-sources-b6a5a3633d04.js.map
