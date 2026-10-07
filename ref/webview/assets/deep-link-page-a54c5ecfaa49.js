import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $6t as t,
  B5t as n,
  BH as r,
  CTt as i,
  Dqt as a,
  EU as o,
  FG as s,
  G6t as c,
  HH as l,
  K6t as u,
  KNt as d,
  OSt as f,
  PG as p,
  Y5t as m,
  YH as h,
  _7t as g,
  c8t as _,
  cfn as v,
  d8t as y,
  eU as b,
  eln as x,
  f7t as S,
  fMt as C,
  lMt as w,
  n7t as T,
  pMt as E,
  qG as D,
  s7t as O,
  sfn as k,
  t8t as A,
  vYt as j,
  wSt as M,
  wU as N,
  y7t as P,
  yTt as ee,
} from "./app-shared-122c56612a72.js";
import {
  $qt as te,
  Fgn as ne,
  H3 as re,
  Ign as ie,
  J3 as ae,
  Mgn as F,
  Pgn as I,
  Qqt as L,
  Vgn as R,
  xgn as z,
  ygn as B,
} from "./app-initial-69cd8dbddec5.js";
import { i as V, r as H } from "./view-page-f83503e2d20c.js";
import { n as U, t as W } from "./model-71cc142cf9c6.js";
import { n as G, r as K } from "./plugin-detail-page-f48f285ffd66.js";
function q({
  entrypoint: e = `global`,
  pluginId: t,
  plugin: n,
  toolName: r,
  views: i,
}) {
  let a = A(t),
    o = a == null ? t : t.slice(0, -(a.length + 1)),
    s = i.filter((i) => {
      if (i.entrypoint.type !== e) return !1;
      if (E(i.server)) {
        if (i.tool.name === r && w(i) === o) return !0;
        let e = M(i.tool);
        return (
          n != null &&
          e?.actionName === r &&
          i.toolScope != null &&
          n.apps.some((t) => D(t.id) === D(e.connectorId))
        );
      }
      return i.tool.name === r
        ? i.pluginId == null
          ? i.server === o
          : i.pluginId === (n?.summary.id ?? t)
        : !1;
    });
  return s.length === 1
    ? { kind: `found`, view: s[0] }
    : s.length === 0
      ? { kind: `not-found` }
      : { kind: `ambiguous` };
}
function J() {
  return (J = e(() => {
    (j(), C(), f());
  }))();
}
function oe() {
  let e = (0, X.c)(26),
    n = T(),
    { accountId: r, userId: i } = s(),
    { pluginId: o, toolName: c } = O(),
    l = P(z),
    u;
  e[0] === l
    ? (u = e[1])
    : ((u = { enabled: l, hostId: a, roots: void 0, resolveActiveRoots: !0 }),
      (e[0] = l),
      (e[1] = u));
  let { data: d, isLoading: f } = b(u),
    p,
    m,
    h,
    g;
  if (
    e[2] !== r ||
    e[3] !== l ||
    e[4] !== f ||
    e[5] !== n ||
    e[6] !== o ||
    e[7] !== d ||
    e[8] !== c ||
    e[9] !== i
  ) {
    g = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let s =
        o == null || c == null
          ? null
          : y(
              `codex://plugins/${encodeURIComponent(o)}/app/${encodeURIComponent(c)}${n.search}${n.hash}`,
            );
      if (!l || s == null) {
        let t;
        (e[14] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Q.jsx)(H, {})), (e[14] = t))
          : (t = e[14]),
          (g = t));
        break bb0;
      }
      let u = _.safeParse(n.state).data;
      ((m = {
        ...s,
        entrypoint: u?.entrypoint ?? `global`,
        target: u?.mcpAppDeepLink ?? s.target,
      }),
        (p = JSON.stringify([r, i, m.pluginId, m.toolName, m.entrypoint])));
      let v =
        d == null
          ? null
          : re({
              allowUniqueNameFallback: A(m.pluginId) == null,
              plugins: d,
              requestedPluginId: m.pluginId,
            });
      if (ie(`local`) === `app-server`) {
        g = (0, Q.jsx)(
          se,
          { installedPlugin: v, isInventoryLoading: f, link: m },
          p,
        );
        break bb0;
      }
      let b = u?.sourceMcpApp,
        x =
          b == null
            ? d?.filter((e) => e === v)
            : d?.filter((e) =>
                I([e]).some((e) => {
                  let { hostedEntrypoint: t } = e;
                  return t?.app_id === b.appId && t.tool_name === b.toolName;
                }),
              ),
        S =
          m.entrypoint === `global` && x != null
            ? I(x)
                .filter((e) => {
                  let { hostedEntrypoint: t } = e;
                  return (
                    t?.tool_name === m.toolName &&
                    (b == null || t.app_id === b.appId)
                  );
                })
                .map((e) => {
                  let { path: n } = e;
                  return m.target == null ? n : `${n}#${t(m.target)}`;
                })
            : [];
      if (m.entrypoint === `settings` && x != null && r != null)
        for (let e of x) {
          let t = ne(a, r, [e]);
          for (let n of t.filter(
            (e) =>
              e.readTool === m.toolName &&
              (b == null || e.connectorId === b.appId),
          ))
            S.push(
              U(
                e.plugin.remotePluginId ?? e.plugin.id,
                ...(n.connectorId == null ? [] : [`apps`, n.connectorId]),
              ),
            );
        }
      h = new Set(S);
    }
    ((e[2] = r),
      (e[3] = l),
      (e[4] = f),
      (e[5] = n),
      (e[6] = o),
      (e[7] = d),
      (e[8] = c),
      (e[9] = i),
      (e[10] = p),
      (e[11] = m),
      (e[12] = h),
      (e[13] = g));
  } else ((p = e[10]), (m = e[11]), (h = e[12]), (g = e[13]));
  if (g !== Symbol.for(`react.early_return_sentinel`)) return g;
  let v;
  e[15] === h ? (v = e[16]) : ((v = [...h]), (e[15] = h), (e[16] = v));
  let x = v,
    S;
  if (f) {
    let t;
    (e[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = { kind: `loading` }), (e[17] = t))
      : (t = e[17]),
      (S = t));
  } else if (x.length === 1) {
    let t;
    (e[18] === x[0]
      ? (t = e[19])
      : ((t = { kind: `found`, path: x[0] }), (e[18] = x[0]), (e[19] = t)),
      (S = t));
  } else {
    let t = x.length === 0 ? `not-found` : `ambiguous`,
      n;
    (e[20] === t ? (n = e[21]) : ((n = { kind: t }), (e[20] = t), (e[21] = n)),
      (S = n));
  }
  let C;
  return (
    e[22] !== S || e[23] !== p || e[24] !== m
      ? ((C = (0, Q.jsx)(Y, { destination: S, link: m }, p)),
        (e[22] = S),
        (e[23] = p),
        (e[24] = m),
        (e[25] = C))
      : (C = e[25]),
    C
  );
}
function se(e) {
  let t = (0, X.c)(13),
    { installedPlugin: n, isInventoryLoading: r, link: o } = e,
    s = P(F),
    { isPending: d, refetch: f } = g(i, a),
    p =
      n == null ||
      (n.plugin.installed &&
        n.plugin.enabled &&
        n.plugin.availability !== `DISABLED_BY_ADMIN`)
        ? s
        : [],
    m = q({
      entrypoint: o.entrypoint,
      pluginId: n?.plugin.id ?? o.pluginId,
      toolName: o.toolName,
      views: p,
    }),
    h = !r && !d && n != null && m.kind === `not-found`,
    _;
  t[0] === n
    ? (_ = t[1])
    : ((_ = n == null ? {} : N(n)), (t[0] = n), (t[1] = _));
  let v;
  t[2] === _
    ? (v = t[3])
    : ((v = {
        hostId: a,
        marketplacePath: null,
        pluginName: null,
        remoteMarketplaceName: null,
        ..._,
      }),
      (t[2] = _),
      (t[3] = v));
  let y;
  t[4] === h ? (y = t[5]) : ((y = { enabled: h }), (t[4] = h), (t[5] = y));
  let { data: b, isLoading: x } = g(l, v, y),
    S =
      h && b != null
        ? q({
            entrypoint: o.entrypoint,
            pluginId: n?.plugin.id ?? o.pluginId,
            plugin: b,
            toolName: o.toolName,
            views: p,
          })
        : m,
    C;
  if (r || d || (h && x)) {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = { kind: `loading` }), (t[6] = e))
      : (e = t[6]),
      (C = e));
  } else
    C =
      S.kind === `found`
        ? {
            kind: `found`,
            path: (o.entrypoint === `settings` ? u : c)(
              S.view.server,
              S.view.tool.name,
            ),
          }
        : S;
  let w;
  t[7] === f
    ? (w = t[8])
    : ((w = async () => {
        await f();
      }),
      (t[7] = f),
      (t[8] = w));
  let T;
  return (
    t[9] !== C || t[10] !== o || t[11] !== w
      ? ((T = (0, Q.jsx)(Y, { destination: C, link: o, onRefresh: w })),
        (t[9] = C),
        (t[10] = o),
        (t[11] = w),
        (t[12] = T))
      : (T = t[12]),
    T
  );
}
function Y(e) {
  let t = (0, X.c)(17),
    { destination: r, link: i, onRefresh: o } = e,
    s = T(),
    [c, l] = (0, Z.useState)(`idle`);
  if (r.kind === `loading`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(L, {
            debugName: `PluginMcpAppDeepLink`,
            fillParent: !0,
            variant: `blossom`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r.kind === `found`) {
    let e = i.target ?? void 0,
      a;
    t[1] !== i.entrypoint || t[2] !== s.state || t[3] !== e
      ? ((a = { ...s.state, entrypoint: i.entrypoint, mcpAppDeepLink: e }),
        (t[1] = i.entrypoint),
        (t[2] = s.state),
        (t[3] = e),
        (t[4] = a))
      : (a = t[4]);
    let o;
    return (
      t[5] !== r.path || t[6] !== a
        ? ((o = (0, Q.jsx)(n, { replace: !0, to: r.path, state: a })),
          (t[5] = r.path),
          (t[6] = a),
          (t[7] = o))
        : (o = t[7]),
      o
    );
  }
  if (r.kind === `ambiguous` || c === `complete`) {
    let e;
    return (
      t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(H, {})), (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  if (c === `loading`) {
    let e;
    return (
      t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(L, {
            debugName: `PluginMcpAppDeepLinkRetry`,
            fillParent: !0,
            variant: `blossom`,
          })),
          (t[9] = e))
        : (e = t[9]),
      e
    );
  }
  let u;
  t[10] === i.pluginId
    ? (u = t[11])
    : ((u = A(i.pluginId)), (t[10] = i.pluginId), (t[11] = u));
  let d = u == null,
    f;
  t[12] === o
    ? (f = t[13])
    : ((f = async () => {
        (l(`loading`), await o?.().catch(ce), l(`complete`));
      }),
      (t[12] = o),
      (t[13] = f));
  let p;
  return (
    t[14] !== d || t[15] !== f
      ? ((p = (0, Q.jsx)(G, {
          allowUniqueNameFallback: d,
          hostId: a,
          onPluginActivationComplete: f,
        })),
        (t[14] = d),
        (t[15] = f),
        (t[16] = p))
      : (p = t[16]),
    p
  );
}
function ce() {}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = k()),
      S(),
      j(),
      (Z = v()),
      m(),
      p(),
      te(),
      K(),
      ae(),
      r(),
      h(),
      o(),
      ee(),
      W(),
      d(),
      R(),
      J(),
      B(),
      V(),
      (Q = x()));
  }))();
}
$();
export { oe as PluginMcpAppDeepLinkPage };
//# sourceMappingURL=deep-link-page-a54c5ecfaa49.js.map
