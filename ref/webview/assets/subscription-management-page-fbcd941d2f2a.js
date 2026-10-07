import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  FG as n,
  HMt as r,
  PG as i,
  QJt as a,
  Y5t as o,
  ZJt as s,
  cfn as c,
  d7t as l,
  dYt as u,
  eln as d,
  n7t as f,
  qMt as p,
  sfn as m,
  t7t as h,
  uYt as g,
} from "./app-shared-122c56612a72.js";
import {
  $qt as _,
  Qqt as v,
  lWt as y,
  oWt as b,
} from "./app-initial-69cd8dbddec5.js";
import { i as x, o as S, s as C, u as w } from "./workspace-f4d3d9a660a8.js";
import { i as T, n as E } from "./queries-b1b92c41449e.js";
function D() {
  let e = (0, k.c)(6),
    [n] = l(),
    r,
    i;
  e[0] === n
    ? ((r = e[1]), (i = e[2]))
    : ((r = n.getAll(`account_id`)),
      (i = r[0]?.trim()),
      (e[0] = n),
      (e[1] = r),
      (e[2] = i));
  let a = i;
  if (r.length !== 1 || !a) {
    let n;
    return (
      e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, j.jsx)(t, { to: `/`, replace: !0 })), (e[3] = n))
        : (n = e[3]),
      n
    );
  }
  let o;
  return (
    e[4] === a
      ? (o = e[5])
      : ((o = (0, j.jsx)(O, { accountId: a }, a)), (e[4] = a), (e[5] = o)),
    o
  );
}
function O(e) {
  let r = (0, k.c)(23),
    { accountId: i } = e,
    { accountId: o } = n(),
    s;
  r[0] === i ? (s = r[1]) : ((s = E(i)), (r[0] = i), (r[1] = s));
  let { data: c, isPending: l, isFetching: d, isError: m } = u(s),
    g = p(),
    _ = f(),
    y = h(_),
    C;
  r[2] === _.search
    ? (C = r[3])
    : ((C = new URLSearchParams(_.search).get(`refresh_account`)),
      (r[2] = _.search),
      (r[3] = C));
  let T = C === `true`,
    D = c?.account,
    O = D != null && (o !== i || c?.can_access_with_session === !1),
    M =
      m ||
      D == null ||
      D.account_id !== i ||
      D.is_deactivated === !0 ||
      (D.structure !== `personal` && D.structure !== `workspace`),
    N = (0, A.useRef)(!1),
    P;
  r[4] !== D || r[5] !== i || r[6] !== y || r[7] !== g || r[8] !== c
    ? ((P = {
        networkMode: `always`,
        retry: !1,
        mutationFn: async () => {
          if (c == null || D == null) return;
          let e = new URL(y, window.location.origin);
          e.searchParams.set(`refresh_account`, `true`);
          let { willRedirect: t } = await w(
            {
              workspaceAccountId: i,
              workspaceName: D.name ?? null,
              workspaceImageUrl: D.profile_picture_url ?? null,
              isPersonalWorkspace: D.structure === `personal`,
              isDeactivated: D.is_deactivated,
              accountResidencyRegion: D.account_residency_region,
              isFedrampCompliantWorkspace: D.is_fedramp_compliant_workspace,
              canAccessWithSession: c.can_access_with_session,
              ssoConnectionName: c.sso_connection_name,
            },
            x(g),
            e.href,
          );
          t || (await S(e.href));
        },
      }),
      (r[4] = D),
      (r[5] = i),
      (r[6] = y),
      (r[7] = g),
      (r[8] = c),
      (r[9] = P))
    : (P = r[9]);
  let { mutate: F, isError: I } = a(P),
    L,
    R;
  if (
    (r[10] !== D ||
    r[11] !== d ||
    r[12] !== l ||
    r[13] !== O ||
    r[14] !== T ||
    r[15] !== F ||
    r[16] !== M
      ? ((L = () => {
          l ||
            d ||
            M ||
            N.current ||
            (O
              ? T || ((N.current = !0), F())
              : D.structure === `workspace` &&
                ((N.current = !0), window.location.replace(`/admin/billing`)));
        }),
        (R = [D, d, l, O, T, F, M]),
        (r[10] = D),
        (r[11] = d),
        (r[12] = l),
        (r[13] = O),
        (r[14] = T),
        (r[15] = F),
        (r[16] = M),
        (r[17] = L),
        (r[18] = R))
      : ((L = r[17]), (R = r[18])),
    (0, A.useEffect)(L, R),
    I || (!l && !d && (M || (O && T))))
  ) {
    let e;
    return (
      r[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, j.jsx)(t, { to: `/`, replace: !0 })), (r[19] = e))
        : (e = r[19]),
      e
    );
  }
  if (l || d || D == null || O || D.structure !== `personal`) {
    let e;
    return (
      r[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, j.jsx)(v, {})), (r[20] = e))
        : (e = r[20]),
      e
    );
  }
  if (b(D.plan_type) == null) {
    let e;
    return (
      r[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, j.jsx)(t, { to: `/settings/account`, replace: !0 })),
          (r[21] = e))
        : (e = r[21]),
      e
    );
  }
  let z;
  return (
    r[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((z = (0, j.jsx)(t, { to: `/settings/billing`, replace: !0 })),
        (r[22] = z))
      : (z = r[22]),
    z
  );
}
var k, A, j;
function M() {
  return (M = e(() => {
    ((k = m()),
      s(),
      g(),
      (A = c()),
      o(),
      i(),
      T(),
      y(),
      _(),
      C(),
      r(),
      (j = d()));
  }))();
}
M();
export { D as SubscriptionManagementPage };
//# sourceMappingURL=subscription-management-page-fbcd941d2f2a.js.map
