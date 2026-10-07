import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Bvt as n,
  Dbt as r,
  FG as i,
  Fbt as a,
  Gvt as o,
  HMt as s,
  Hdn as c,
  Lbt as l,
  Ndn as u,
  O$ as d,
  P$ as f,
  PG as p,
  Pkt as m,
  Rdn as h,
  Sdn as g,
  U5t as _,
  Udn as v,
  Ukt as y,
  X5t as b,
  Y5t as x,
  cfn as S,
  dYt as C,
  eln as w,
  jkt as ee,
  n7t as T,
  qMt as E,
  sfn as D,
  t7t as O,
  uYt as k,
  udn as A,
} from "./app-shared-122c56612a72.js";
import {
  $qt as j,
  QN as M,
  Qqt as N,
  Sw as P,
  ZN as F,
  btt as I,
  cE as L,
  sE as R,
  xtt as z,
  xw as B,
} from "./app-initial-69cd8dbddec5.js";
import { d as V, l as H, o as U, s as W } from "./workspace-f4d3d9a660a8.js";
function G(e) {
  let o = (0, J.c)(27),
    {
      accountId: s,
      destination: c,
      reloadOnSelection: l,
      unavailablePath: u,
    } = e,
    f = l !== void 0 && l,
    { userId: p, accountId: m } = i(),
    h = T(),
    g = (0, Y.useContext)(_).matches.at(-1)?.route.children,
    v = O(c),
    x = O(u),
    S = E(),
    w;
  o[0] !== s ||
  o[1] !== v ||
  o[2] !== h.key ||
  o[3] !== f ||
  o[4] !== x ||
  o[5] !== p
    ? ((w = [`workspace-link-account`, h.key, p, s, v, x, f]),
      (o[0] = s),
      (o[1] = v),
      (o[2] = h.key),
      (o[3] = f),
      (o[4] = x),
      (o[5] = p),
      (o[6] = w))
    : (w = o[6]);
  let D;
  o[7] !== s ||
  o[8] !== m ||
  o[9] !== v ||
  o[10] !== h.pathname ||
  o[11] !== h.search ||
  o[12] !== f ||
  o[13] !== S ||
  o[14] !== x
    ? ((D = async (e) => {
        let { signal: t } = e,
          i = await n.safeGet(`/accounts/check/{version}`, {
            parameters: { path: { version: `v4-2023-04-27` } },
            signal: t,
          });
        t.throwIfAborted();
        let o =
            s === `personal`
              ? Object.values(i.accounts).find(K)
              : i.accounts[s],
          c = o?.account;
        if (o == null || c?.account_id == null || c.is_deactivated === !0)
          return f
            ? (H(y(ee()?.accessToken ?? ``)?.accountId ?? void 0),
              await U(x, t),
              `switching`)
            : `unavailable`;
        if (!f && m === c.account_id && o.can_access_with_session !== !1)
          return `selected`;
        let l = b(r, h.pathname)?.params.projectId,
          u = a(new URLSearchParams(h.search));
        if (l != null && u != null && o.can_access_with_session !== !1) {
          try {
            await n.safeGet(`/websites/{project_id}/access_request`, {
              additionalHeaders: { "ChatGPT-Account-ID": c.account_id },
              parameters: { path: { project_id: l }, query: { token: u } },
              signal: t,
            });
          } catch {
            return (t.throwIfAborted(), `selected`);
          }
          t.throwIfAborted();
        }
        return (
          await V(
            {
              workspaceAccountId: c.account_id,
              workspaceName: c.name ?? null,
              workspaceImageUrl: c.profile_picture_url ?? null,
              isPersonalWorkspace: c.structure === `personal`,
              isDeactivated: c.is_deactivated,
              accountResidencyRegion: c.account_residency_region,
              isFedrampCompliantWorkspace: c.is_fedramp_compliant_workspace,
              canAccessWithSession: o.can_access_with_session,
              ssoConnectionName: o.sso_connection_name,
            },
            S,
            v,
          ),
          `switching`
        );
      }),
      (o[7] = s),
      (o[8] = m),
      (o[9] = v),
      (o[10] = h.pathname),
      (o[11] = h.search),
      (o[12] = f),
      (o[13] = S),
      (o[14] = x),
      (o[15] = D))
    : (D = o[15]);
  let k;
  o[16] !== w || o[17] !== D
    ? ((k = {
        queryKey: w,
        queryFn: D,
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (o[16] = w),
      (o[17] = D),
      (o[18] = k))
    : (k = o[18]);
  let { data: A, error: j } = C(k);
  if (j) throw j;
  if (A === `unavailable`) {
    let e;
    return (
      o[19] === u
        ? (e = o[20])
        : ((e = (0, X.jsx)(t, { to: u, replace: !0 })),
          (o[19] = u),
          (o[20] = e)),
      e
    );
  }
  if (A === `selected`) {
    let e;
    return (
      o[21] === c
        ? (e = o[22])
        : ((e = (0, X.jsx)(t, { to: c, replace: !0 })),
          (o[21] = c),
          (o[22] = e)),
      e
    );
  }
  let M = F,
    P = d({ ...h, routeTemplate: g == null ? h.pathname : I(g, h.pathname) }),
    L;
  o[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, X.jsxs)(R, {
        children: [(0, X.jsx)(B, {}), (0, X.jsx)(N, {})],
      })),
      (o[23] = L))
    : (L = o[23]);
  let z;
  return (
    o[24] !== M || o[25] !== P
      ? ((z = (0, X.jsx)(M, { route: P, children: L })),
        (o[24] = M),
        (o[25] = P),
        (o[26] = z))
      : (z = o[26]),
    z
  );
}
function K(e) {
  return e.account.structure === `personal`;
}
function q() {
  let e = (0, J.c)(14),
    n = T(),
    r,
    i,
    a,
    o,
    s;
  if (e[0] !== n.search) {
    s = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let c = new URLSearchParams(n.search),
        l = Q.safeParse({
          source: c.getAll(`source`),
          accountId: c.getAll(`account_id`),
          connectorId: c.getAll(`connector`),
        });
      if (!l.success) {
        let n;
        (e[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((n = (0, X.jsx)(t, {
              to: `/settings/plugins-settings`,
              replace: !0,
            })),
            (e[6] = n))
          : (n = e[6]),
          (s = n));
        break bb0;
      }
      let u = new URLSearchParams({ "product-sku": `CODEX` }),
        d = l.data.connectorId[0];
      (d != null && u.set(`connector`, d),
        (r = G),
        (o = l.data.accountId[0]),
        (i = `/settings/connectors`),
        (a = u.toString()));
    }
    ((e[0] = n.search),
      (e[1] = r),
      (e[2] = i),
      (e[3] = a),
      (e[4] = o),
      (e[5] = s));
  } else ((r = e[1]), (i = e[2]), (a = e[3]), (o = e[4]), (s = e[5]));
  if (s !== Symbol.for(`react.early_return_sentinel`)) return s;
  let c;
  e[7] !== i || e[8] !== a
    ? ((c = { pathname: i, search: a }), (e[7] = i), (e[8] = a), (e[9] = c))
    : (c = e[9]);
  let l;
  return (
    e[10] !== r || e[11] !== o || e[12] !== c
      ? ((l = (0, X.jsx)(r, {
          accountId: o,
          destination: c,
          unavailablePath: `/settings/plugins-settings`,
        })),
        (e[10] = r),
        (e[11] = o),
        (e[12] = c),
        (e[13] = l))
      : (l = e[13]),
    l
  );
}
var J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    ((J = D()),
      k(),
      (Y = S()),
      x(),
      A(),
      z(),
      l(),
      m(),
      p(),
      o(),
      j(),
      L(),
      f(),
      M(),
      W(),
      s(),
      P(),
      (X = w()),
      (Z = c().regex(/^[a-zA-Z0-9_-]{1,255}$/)),
      (Q = h({
        source: v([u(`codex-code-attribution`)]),
        accountId: v([Z]),
        connectorId: g(Z).max(1),
      })));
  }))();
}
$();
export { q as CodeAttributionConnectorAccountRoute, G as WorkspaceLinkRoute };
//# sourceMappingURL=workspace-link-route.browser-f90a780c9273.js.map
