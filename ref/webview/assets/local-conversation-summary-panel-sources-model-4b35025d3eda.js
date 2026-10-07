import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CL as t,
  EJt as n,
  FIt as r,
  HL as i,
  LL as a,
  MIt as o,
  NIt as s,
  QLt as c,
  QR as l,
  S1 as u,
  SL as d,
  XR as f,
  ZLt as p,
  c1t as m,
  cW as h,
  d2 as g,
  f4t as _,
  fMt as v,
  l4t as y,
  o2 as b,
  oCt as x,
  pMt as S,
  sCt as C,
  sW as w,
  t2 as T,
  u2 as E,
  vYt as D,
  wJt as O,
  x1 as k,
  x5t as A,
  xL as j,
  zL as M,
} from "./app-shared-122c56612a72.js";
import { GN as N, TTn as P, WN as F } from "./app-initial-69cd8dbddec5.js";
import { a as I, t as L } from "./mcp-tool-activity-label-4ef22769737d.js";
import { t as R } from "./mcp-app-analytics-7a30d3890ba8.js";
function z(e) {
  let t = [],
    n = new Set(),
    a = (e, i) => {
      for (let a of [
        ...o({ attachments: e, input: i }),
        ...i.flatMap((e) =>
          e.type === `localImage`
            ? [{ label: O(e.path) || e.path, path: e.path, fsPath: e.path }]
            : [],
        ),
        ...e.filter(
          (e) =>
            e.isImageAttachment &&
            !i.some((t) => t.type === `localImage` && y(t.path, e.fsPath)),
        ),
      ]) {
        let e = r(a);
        n.has(e) || (n.add(e), t.push(a));
      }
    };
  for (let t = e.length - 1; t >= 0; --t) {
    let n = e[t],
      r = i(n.items);
    for (let e = r.length - 1; e >= 0; --e) {
      let t = r[e];
      t.type === `steeringUserMessage`
        ? a(t.attachments, t.input)
        : t.type === `userMessage` &&
          a(t.attachments ?? p(t.content), t.content);
    }
    a(n.params.attachments ?? [], n.params.input);
  }
  return t;
}
function B(e, t, n, r, a, o, s = !1, c) {
  let l = [],
    p = new Map(),
    h = d(a);
  for (let a = e.length - 1; a >= 0; --a) {
    let d = e[a],
      g = i(d.items);
    for (let e = g.length - 1; e >= 0; --e) {
      let i = g[e];
      if (
        i.type !== `mcpToolCall` ||
        (s && f(i) != null) ||
        A(i.server) ||
        j(i.server) === `plugin-runtime`
      )
        continue;
      let a = E({
          appContext: i.appContext,
          apps: t,
          functionName: `${i.server}__${i.tool}`,
          serverName: i.server,
          toolName: i.tool,
        }),
        _ = U(i, a, h, c, n);
      if (o?.has(_.id) === !0) continue;
      let v = m(i.id),
        y = r?.has(v) === !0 ? v : void 0,
        b = p.get(_.id),
        x = u(d, i),
        S = L({
          appContext: i.appContext,
          completed: x.completed,
          intl: n,
          matchingApp: a,
          serverName: i.server,
          toolArguments: void 0,
          toolName: i.tool,
        });
      if (b != null) {
        let e = b.activities.find((e) => e.label === S);
        (e == null
          ? b.activities.push({ calls: [x], label: S })
          : e.calls.push(x),
          b.mcpAppId == null && y != null && (b.mcpAppId = y));
        continue;
      }
      (y != null && (_.mcpAppId = y),
        _.activities.push({ calls: [x], label: S }),
        p.set(_.id, _),
        l.push(_));
    }
  }
  return l;
}
function V(e) {
  let t = !1,
    n = 0,
    r = [],
    a = [],
    o = new Set(),
    s = new Set(),
    c = (e) => {
      let t = e.trim();
      t.length !== 0 && ((n += 1), !o.has(t) && (o.add(t), r.push(t)));
    },
    l = (e) => {
      let t = P({ url: e });
      t == null || s.has(t.url) || (s.add(t.url), a.push(t));
    };
  for (let n = e.length - 1; n >= 0; --n) {
    let r = e[n],
      a = i(r.items);
    for (let e = a.length - 1; e >= 0; --e) {
      let n = a[e];
      if (n.type !== `webSearch`) continue;
      t = !0;
      let r = n.action;
      if (r == null) c(n.query);
      else if (r.type === `search`) {
        let e =
          r.queries == null || r.queries.length === 0 ? [r.query] : r.queries;
        for (let t of e) t != null && c(t);
      } else
        r.type === `openPage` || r.type === `findInPage`
          ? r.url != null && l(r.url)
          : c(n.query);
    }
  }
  return t ? { queries: r, queryCount: n, viewedLinks: a } : null;
}
function H(e, t) {
  if (t == null) return { externalSources: e, webSearchSource: null };
  let n = new Set(
      t.viewedLinks.flatMap((e) => {
        let t = a(e.url);
        return t == null ? [] : [t];
      }),
    ),
    r = e.filter(
      (e) =>
        !(
          e.provider == null &&
          e.activities.length === 1 &&
          e.activities[0] === `read` &&
          n.has(e.key)
        ),
    ),
    i = new Set(r.map((e) => e.key)),
    o = {
      ...t,
      viewedLinks: t.viewedLinks.filter((e) => {
        let t = a(e.url);
        return t == null || !i.has(t);
      }),
    };
  return {
    externalSources: r,
    webSearchSource:
      o.queryCount === 0 && o.viewedLinks.length === 0 ? null : o,
  };
}
function U(e, t, n, r, i) {
  let a = j(e.server),
    o = a === `computer-use` ? T : null;
  if (t != null)
    return {
      id: o ?? t.id,
      name:
        t.id === `connector_openai_pages`
          ? i.formatMessage(N.navigation)
          : t.name,
      pluginDisplayNames: t.pluginDisplayNames ?? [],
      logoUrl: t.logoUrl,
      logoUrlDark: t.logoUrlDark,
      activities: [],
      trustedAnalyticsAppName: R(t),
    };
  if (e.appContext != null)
    return {
      id: o ?? e.appContext.connectorId,
      name:
        e.appContext.connectorId === `connector_openai_pages`
          ? i.formatMessage(N.navigation)
          : (e.appContext.appName ?? e.appContext.connectorId),
      pluginDisplayNames: [],
      logoUrl: null,
      logoUrlDark: null,
      activities: [],
    };
  let s = n.get(a),
    c =
      e.pluginId == null || S(e.server)
        ? void 0
        : r?.find(
            ({ plugin: t }) => t.id === e.pluginId || w(t) === e.pluginId,
          );
  return {
    id: o ?? e.pluginId ?? `mcp-server:${e.server}`,
    name: s?.name ?? x(e.server),
    pluginDisplayNames: [],
    logoUrl: s?.logoUrl ?? c?.composerIconPath ?? c?.logoPath ?? null,
    logoUrlDark:
      s?.logoUrlDark ??
      c?.composerIconPath ??
      c?.logoDarkPath ??
      c?.logoPath ??
      null,
    activities: [],
  };
}
function W() {
  return (W = e(() => {
    (D(),
      _(),
      C(),
      h(),
      c(),
      s(),
      v(),
      k(),
      I(),
      g(),
      t(),
      b(),
      l(),
      F(),
      n(),
      M());
  }))();
}
export { W as a, H as i, B as n, V as r, z as t };
//# sourceMappingURL=local-conversation-summary-panel-sources-model-4b35025d3eda.js.map
