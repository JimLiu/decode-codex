const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./plugins-connections-modal-7acc83b8086f.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./plugins-state-909dd7d227cb.js",
      "./plugin-connected-account-links-adb50c29349b.js",
      "./plugins-loading-state-e053b5e54e0b.js",
      "./plugin-required-apps-91832edda41f.js",
      "./requests-state-95d3a12da301.js",
      "./plugins-connect-modal-6c2b2dc0beac.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  A5 as r,
  BD as i,
  Din as a,
  Dqt as o,
  ED as s,
  Ey as c,
  Fy as l,
  GS as u,
  H7 as d,
  HD as f,
  HMt as p,
  J7 as ee,
  KNt as m,
  KS as h,
  ME as g,
  Nin as _,
  Ny as v,
  Oin as y,
  PE as b,
  QT as x,
  Qun as S,
  Rin as te,
  TE as C,
  Ty as w,
  US as T,
  WD as ne,
  WMt as E,
  XT as D,
  YS as O,
  ZS as k,
  _7t as A,
  cfn as j,
  eC as M,
  eln as N,
  f7t as P,
  fYt as F,
  gC as I,
  kAt as L,
  kD as re,
  lW as R,
  mC as ie,
  pYt as z,
  qG as B,
  sfn as V,
  tC as H,
  vtt as U,
  wE as W,
  y7t as ae,
} from "./app-shared-122c56612a72.js";
import {
  $d as oe,
  DMn as se,
  EMn as G,
  OLt as ce,
  XFt as K,
  XS as q,
  YFt as le,
  ZS as ue,
  a2t as de,
  d9 as fe,
  ef as J,
  f9 as Y,
  iO as X,
  kLt as pe,
  lZ as me,
  nZt as he,
  o2t as ge,
  rO as _e,
  tZt as ve,
  uZ as ye,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as be,
  c as xe,
  d as Se,
  f as Ce,
  h as we,
  l as Te,
  m as Ee,
  n as De,
  o as Oe,
  s as ke,
  t as Ae,
} from "./plugins-state-909dd7d227cb.js";
import { n as je, t as Me } from "./card-tile-51d14c645725.js";
import { n as Ne, t as Pe } from "./plugin-listings-pagination-3fdd2869b535.js";
import { r as Fe, t as Ie } from "./messages-f72e9fa3ca82.js";
import { n as Le, r as Re } from "./plugins-query-c10361e9b562.js";
import { n as ze, t as Be } from "./plugins-loading-state-e053b5e54e0b.js";
function Ve(e) {
  let t = (0, Je.c)(102),
    {
      accountId: n,
      teamId: a,
      serviceAccountId: s,
      searchQuery: c,
      onManage: l,
    } = e,
    u = te(),
    f = E(`971852422`),
    p;
  t[0] !== n || t[1] !== s || t[2] !== a
    ? ((p = { accountId: n, teamId: a, serviceAccountId: s }),
      (t[0] = n),
      (t[1] = s),
      (t[2] = a),
      (t[3] = p))
    : (p = t[3]);
  let m = p,
    h;
  t[4] === f ? (h = t[5]) : ((h = { enabled: f }), (t[4] = f), (t[5] = h));
  let { data: v, error: y, isLoading: b, refetch: x } = A(Te, m, h),
    S;
  t[6] === c
    ? (S = t[7])
    : ((S = c.trim().toLocaleLowerCase()), (t[6] = c), (t[7] = S));
  let C = ge(S, 200),
    w = ae(Se),
    T = A(i, n),
    { data: O, error: k, isLoading: j, refetch: M } = A(be, m),
    N;
  t[8] !== m || t[9] !== C
    ? ((N = { ...m, view: `all`, query: C }),
      (t[8] = m),
      (t[9] = C),
      (t[10] = N))
    : (N = t[10]);
  let {
      data: P,
      dataUpdatedAt: F,
      error: I,
      isLoading: L,
      isFetchingNextPage: R,
      isRefetching: ie,
      hasNextPage: z,
      fetchNextPage: V,
      refetch: H,
    } = A(Oe, N),
    U;
  t[11] === T ? (U = t[12]) : ((U = { enabled: T }), (t[11] = T), (t[12] = U));
  let {
      data: W,
      dataUpdatedAt: se,
      error: G,
      isFetchNextPageError: K,
      isLoading: ue,
      isFetchingNextPage: de,
      isRefetching: fe,
      hasNextPage: J,
      fetchNextPage: Y,
      refetch: X,
    } = A(Re, o, U),
    pe;
  t[13] !== T || t[14] !== k || t[15] !== f || t[16] !== y
    ? ((pe = (!T && !0) || re(k) || (f && re(y))),
      (t[13] = T),
      (t[14] = k),
      (t[15] = f),
      (t[16] = y),
      (t[17] = pe))
    : (pe = t[17]);
  let he = pe,
    _e;
  if (
    t[18] !== I ||
    t[19] !== P ||
    t[20] !== F ||
    t[21] !== V ||
    t[22] !== Y ||
    t[23] !== z ||
    t[24] !== J ||
    t[25] !== w ||
    t[26] !== O?.links ||
    t[27] !== O?.plugins.items ||
    t[28] !== k ||
    t[29] !== u ||
    t[30] !== R ||
    t[31] !== de ||
    t[32] !== L ||
    t[33] !== j ||
    t[34] !== ue ||
    t[35] !== b ||
    t[36] !== ie ||
    t[37] !== fe ||
    t[38] !== K ||
    t[39] !== l ||
    t[40] !== C ||
    t[41] !== H ||
    t[42] !== M ||
    t[43] !== X ||
    t[44] !== x ||
    t[45] !== G ||
    t[46] !== W ||
    t[47] !== se ||
    t[48] !== a ||
    t[49] !== he ||
    t[50] !== f ||
    t[51] !== v ||
    t[52] !== y
  ) {
    let e = (0, Xe.default)(
        [
          ...(P ?? []),
          ...(W?.filter(
            (e) =>
              e.teams?.some((e) => e.id === a) &&
              we(e) &&
              !w.has(e.id) &&
              (C.length === 0 ||
                e.release.display_name.toLocaleLowerCase().includes(C) ||
                (e.release.interface.short_description ?? e.release.description)
                  .toLocaleLowerCase()
                  .includes(C)),
          ) ?? []),
        ],
        `id`,
      ),
      n = z || (G == null && J),
      i = de || R,
      o = fe || ie,
      s;
    t[54] === O?.plugins.items
      ? (s = t[55])
      : ((s = new Set(O?.plugins.items.filter(qe).map(Ke))),
        (t[54] = O?.plugins.items),
        (t[55] = s));
    let c = s,
      p;
    t[56] !== O?.links || t[57] !== f || t[58] !== v
      ? ((p = new Set([
          ...(O?.links.map(Ge) ?? []),
          ...(f && v?.available ? v.links.filter(We).map(Ue) : []),
        ])),
        (t[56] = O?.links),
        (t[57] = f),
        (t[58] = v),
        (t[59] = p))
      : (p = t[59]);
    let m = p,
      h;
    t[60] !== m || t[61] !== c || t[62] !== f || t[63] !== v
      ? ((h = (e) =>
          !c.has(e.id) &&
          (e.connector_id == null || !m.has(B(e.connector_id))) &&
          (e.canonical_app_id == null || !m.has(B(e.canonical_app_id))) &&
          !(
            f &&
            v?.available &&
            v.links.some((t) => t.enabled && t.canonical_plugin_id === e.id)
          )),
        (t[60] = m),
        (t[61] = c),
        (t[62] = f),
        (t[63] = v),
        (t[64] = h))
      : (h = t[64]);
    let S = e.filter(h),
      te = C.length === 0 ? (0, Ye.default)(S, Ee) : S,
      T =
        f && v?.available
          ? (0, Xe.default)(
              v.links.filter(
                (e) =>
                  e.canonical_plugin_id == null &&
                  !e.direct_link_conflict &&
                  !m.has(B(e.connector_id)) &&
                  (C.length === 0 ||
                    e.connector_name.toLocaleLowerCase().includes(C) ||
                    e.name.toLocaleLowerCase().includes(C)),
              ),
              He,
            )
          : [],
      E;
    if (he) {
      let e;
      (t[65] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(`div`, {
            className: `text-sm text-secondary`,
            role: `status`,
            children: (0, Z.jsx)(_, {
              id: `settings.teams.plugins.unavailable`,
              defaultMessage: `Plugins are unavailable for this team`,
              description: `Message when the current user cannot manage plugins for the team's service account`,
            }),
          })),
          (t[65] = e))
        : (e = t[65]),
        (E = e));
    } else if (k != null || (f && y != null) || I != null) {
      let e, n;
      t[66] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `settings.teams.plugins.loadError`,
            defaultMessage: `Plugins could not be loaded`,
            description: `Error when loading the team's service-account plugins`,
          })),
          (n = (0, Z.jsx)(_, { ...ne.retry })),
          (t[66] = e),
          (t[67] = n))
        : ((e = t[66]), (n = t[67]));
      let r;
      (t[68] !== H || t[69] !== M || t[70] !== X || t[71] !== x || t[72] !== f
        ? ((r = (0, Z.jsx)(ve, {
            type: `error`,
            content: e,
            primaryCtaText: n,
            onPrimaryCtaClick: () => {
              (M(), f && x(), X(), H());
            },
          })),
          (t[68] = H),
          (t[69] = M),
          (t[70] = X),
          (t[71] = x),
          (t[72] = f),
          (t[73] = r))
        : (r = t[73]),
        (E = r));
    } else if (j || L || ue || (f && b)) {
      let e;
      (t[74] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(Be, {})), (t[74] = e))
        : (e = t[74]),
        (E = e));
    } else {
      let e =
          S.length === 0 && T.length === 0 && !n
            ? (0, Z.jsx)(`div`, {
                className: `py-8`,
                role: `status`,
                children: (0, Z.jsxs)(oe, {
                  children: [
                    C.length > 0
                      ? (0, Z.jsx)(_, {
                          id: `settings.teams.plugins.noMatches`,
                          defaultMessage: `No matching plugins`,
                          description: `Empty search result in the team's service-account plugin directory`,
                        })
                      : null,
                    C.length === 0
                      ? (0, Z.jsx)(_, {
                          id: `settings.teams.plugins.catalogEmpty`,
                          defaultMessage: `No plugins available`,
                          description: `Empty state when no plugins are available to install for the team`,
                        })
                      : null,
                  ],
                }),
              })
            : null,
        a;
      t[75] !== u || t[76] !== l || t[77] !== f || t[78] !== v
        ? ((a = (e) => {
            let t = f && v?.available ? Ae(e, v.links) : [],
              n = Ee(e),
              i = n
                ? Ie({
                    disabledReason: me(e, null).disabledReason,
                    fallback: u.formatMessage({
                      id: `settings.teams.plugins.disabled`,
                      defaultMessage: `Disabled by admin`,
                      description: `Explanation for a plugin disabled by the workspace administrator`,
                    }),
                    intl: u,
                  })
                : void 0;
            return (0, Z.jsx)(
              Me,
              {
                className: n ? `opacity-40` : void 0,
                presentation: `row`,
                descriptionPlacement: `inline`,
                actionsPlacement: `center`,
                title: e.release.display_name,
                disabled: n,
                onClick: n ? void 0 : () => l(e),
                description:
                  e.release.interface.short_description ??
                  e.release.description,
                descriptionClassName: `line-clamp-1 text-codex-description`,
                icon: (0, Z.jsx)(ce, {
                  alt: ``,
                  size: 20,
                  logoDarkUrl: e.release.interface.logo_url_dark,
                  logoUrl: e.release.interface.logo_url,
                  fallback: (0, Z.jsx)(d, { className: `text-secondary` }),
                }),
                iconContainer: !1,
                actions: n
                  ? (0, Z.jsx)(D, {
                      tooltipContent: i,
                      children: (0, Z.jsx)(g, {
                        "aria-disabled": !0,
                        "aria-label": i,
                        color: `ghost`,
                        disabledAppearance: `unchanged`,
                        size: `toolbar`,
                        uniform: !0,
                        children: (0, Z.jsx)(r, {}),
                      }),
                    })
                  : (0, Z.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                        t.length > 0
                          ? (0, Z.jsx)(le, {
                              variant: `outline`,
                              children: (0, Z.jsx)(_, {
                                id: `settings.teams.plugins.workspaceConnections.count`,
                                defaultMessage: `{count, plural, one {# connection} other {# connections}}`,
                                description: `Number of workspace connections available for this plugin in the team plugin picker`,
                                values: { count: t.length },
                              }),
                            })
                          : null,
                        (0, Z.jsx)(g, {
                          "aria-label": u.formatMessage(
                            {
                              id: `settings.teams.plugins.install`,
                              defaultMessage: `Install {pluginName}`,
                              description: `Accessible button label for installing the named plugin on the team's service account`,
                            },
                            { pluginName: e.release.display_name },
                          ),
                          color: `ghost`,
                          size: `toolbar`,
                          uniform: !0,
                          onClick: (t) => {
                            (t.stopPropagation(), l(e));
                          },
                          children: (0, Z.jsx)(ee, {}),
                        }),
                      ],
                    }),
              },
              e.id,
            );
          }),
          (t[75] = u),
          (t[76] = l),
          (t[77] = f),
          (t[78] = v),
          (t[79] = a))
        : (a = t[79]);
      let s = (0, Z.jsx)(`div`, {
          className: `flex flex-col`,
          children: te.map(a),
        }),
        c;
      t[80] !== Y || t[81] !== K || t[82] !== X || t[83] !== G
        ? ((c =
            G == null
              ? null
              : (0, Z.jsx)(ve, {
                  type: `error`,
                  content: (0, Z.jsx)(_, {
                    id: `settings.teams.plugins.sharedPageError`,
                    defaultMessage: `Could not load all Team plugins`,
                    description: `Error shown below loaded Team plugins when another page or refresh could not be loaded`,
                  }),
                  primaryCtaText: (0, Z.jsx)(_, { ...ne.retry }),
                  onPrimaryCtaClick: () =>
                    void (K ? Y({ cancelRefetch: !1 }) : X()),
                })),
          (t[80] = Y),
          (t[81] = K),
          (t[82] = X),
          (t[83] = G),
          (t[84] = c))
        : (c = t[84]);
      let p = `${F}:${se}`,
        m;
      t[85] !== V || t[86] !== Y || t[87] !== z || t[88] !== J || t[89] !== G
        ? ((m = () => {
            (G == null && J && Y({ cancelRefetch: !1 }), z && V());
          }),
          (t[85] = V),
          (t[86] = Y),
          (t[87] = z),
          (t[88] = J),
          (t[89] = G),
          (t[90] = m))
        : (m = t[90]);
      let h;
      t[91] !== n || t[92] !== i || t[93] !== o || t[94] !== p || t[95] !== m
        ? ((h = (0, Z.jsx)(
            Pe,
            {
              hasNextPage: n,
              isFetchingNextPage: i,
              isRefetching: o,
              onLoadNextPage: m,
            },
            p,
          )),
          (t[91] = n),
          (t[92] = i),
          (t[93] = o),
          (t[94] = p),
          (t[95] = m),
          (t[96] = h))
        : (h = t[96]);
      let y;
      (t[97] !== e || t[98] !== s || t[99] !== c || t[100] !== h
        ? ((y = (0, Z.jsxs)(Z.Fragment, { children: [e, s, c, h] })),
          (t[97] = e),
          (t[98] = s),
          (t[99] = c),
          (t[100] = h),
          (t[101] = y))
        : (y = t[101]),
        (E = y));
    }
    ((_e = (0, Z.jsxs)(`div`, {
      className: `flex flex-1 flex-col select-none`,
      children: [
        !he && T.length > 0
          ? (0, Z.jsxs)(q, {
              children: [
                (0, Z.jsx)(q.Header, {
                  title: (0, Z.jsx)(_, {
                    id: `settings.teams.plugins.connections.other`,
                    defaultMessage: `Workspace connections`,
                    description: `Heading for workspace connections available to the team`,
                  }),
                }),
                (0, Z.jsx)(q.Content, {
                  children: T.map((e) =>
                    (0, Z.jsx)(
                      Me,
                      {
                        presentation: `row`,
                        descriptionPlacement: `inline`,
                        actionsPlacement: `center`,
                        title: e.connector_name,
                        description: e.name,
                        icon: (0, Z.jsx)(ce, {
                          alt: ``,
                          size: 20,
                          knownAppId: e.connector_name,
                          logoUrl: `connectors://${e.connector_id}/logo?theme=light`,
                          logoDarkUrl: `connectors://${e.connector_id}/logo?theme=dark`,
                          fallback: (0, Z.jsx)(d, {}),
                        }),
                        iconContainer: !1,
                        onClick: () => l(e),
                        actions: (0, Z.jsx)(g, {
                          "aria-label": u.formatMessage(
                            {
                              id: `settings.teams.connections.add`,
                              defaultMessage: `Add {linkName}`,
                              description: `Accessible button label for enabling a workspace-managed app connection for the team`,
                            },
                            { linkName: e.connector_name },
                          ),
                          color: `ghost`,
                          size: `toolbar`,
                          uniform: !0,
                          onClick: (t) => {
                            (t.stopPropagation(), l(e));
                          },
                          children: (0, Z.jsx)(ee, {}),
                        }),
                      },
                      e.connector_id,
                    ),
                  ),
                }),
              ],
            })
          : null,
        E,
      ],
    })),
      (t[18] = I),
      (t[19] = P),
      (t[20] = F),
      (t[21] = V),
      (t[22] = Y),
      (t[23] = z),
      (t[24] = J),
      (t[25] = w),
      (t[26] = O?.links),
      (t[27] = O?.plugins.items),
      (t[28] = k),
      (t[29] = u),
      (t[30] = R),
      (t[31] = de),
      (t[32] = L),
      (t[33] = j),
      (t[34] = ue),
      (t[35] = b),
      (t[36] = ie),
      (t[37] = fe),
      (t[38] = K),
      (t[39] = l),
      (t[40] = C),
      (t[41] = H),
      (t[42] = M),
      (t[43] = X),
      (t[44] = x),
      (t[45] = G),
      (t[46] = W),
      (t[47] = se),
      (t[48] = a),
      (t[49] = he),
      (t[50] = f),
      (t[51] = v),
      (t[52] = y),
      (t[53] = _e));
  } else _e = t[53];
  return _e;
}
function He(e) {
  return B(e.connector_id);
}
function Ue(e) {
  return B(e.connector_id);
}
function We(e) {
  return e.enabled;
}
function Ge(e) {
  return B(e.connector_id);
}
function Ke(e) {
  return e.id;
}
function qe(e) {
  return e.enabled;
}
var Je, Ye, Xe, Z;
function Ze() {
  return (Ze = e(() => {
    ((Je = V()),
      (Ye = t(R(), 1)),
      (Xe = t(L(), 1)),
      P(),
      y(),
      pe(),
      K(),
      he(),
      b(),
      U(),
      J(),
      x(),
      je(),
      Fe(),
      Le(),
      ye(),
      Ne(),
      ue(),
      m(),
      p(),
      Ce(),
      ze(),
      De(),
      ke(),
      f(),
      s(),
      de(),
      (Z = N()));
  }))();
}
function Qe(e) {
  let t = (0, rt.c)(36),
    {
      accountId: n,
      teamId: r,
      serviceAccountId: a,
      searchQuery: o,
      showHeader: s,
      onlyAdditional: c,
    } = e,
    l = o === void 0 ? `` : o,
    u = s === void 0 || s,
    f = c !== void 0 && c,
    p = te(),
    m;
  t[0] !== n || t[1] !== a || t[2] !== r
    ? ((m = { accountId: n, teamId: r, serviceAccountId: a }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = r),
      (t[3] = m))
    : (m = t[3]);
  let h = m,
    y = A(i, n),
    { data: b, error: x, isLoading: S, refetch: C } = A(Te, h),
    { mutate: T, isPending: E, variables: D, error: O } = A(xe, h),
    k;
  t[4] !== y || t[5] !== b?.available || t[6] !== x
    ? ((k = (!y && !0) || re(x) || b?.available === !1),
      (t[4] = y),
      (t[5] = b?.available),
      (t[6] = x),
      (t[7] = k))
    : (k = t[7]);
  let j = k,
    M = l.trim().toLocaleLowerCase(),
    N;
  t[8] === b?.links
    ? (N = t[9])
    : ((N = new Set(b?.links.filter(nt).map(tt))),
      (t[8] = b?.links),
      (t[9] = N));
  let P = N,
    F = j
      ? void 0
      : b?.links.filter(
          (e) =>
            (!f || !P.has(B(e.connector_id))) &&
            (e.name.toLocaleLowerCase().includes(M) ||
              e.connector_name.toLocaleLowerCase().includes(M)),
        ),
    { data: I } = z(
      G({ accountId: n, appIds: F?.map(et) ?? [], enabled: y && !j }),
    ),
    L;
  t[10] === I
    ? (L = t[11])
    : ((L = new Map(I?.map($e))), (t[10] = I), (t[11] = L));
  let R = L,
    V = null;
  if (j) {
    let e;
    (t[12] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(`div`, {
          className: `text-sm text-secondary`,
          role: `status`,
          children: (0, Q.jsx)(_, { ...it.unavailable }),
        })),
        (t[12] = e))
      : (e = t[12]),
      (V = e));
  } else if (S) {
    let e;
    (t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(_e, {})), (t[13] = e))
      : (e = t[13]),
      (V = e));
  } else if (x != null) {
    let e, n;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(_, { ...it.loadError })),
        (n = (0, Q.jsx)(_, { ...ne.retry })),
        (t[14] = e),
        (t[15] = n))
      : ((e = t[14]), (n = t[15]));
    let r;
    (t[16] === C
      ? (r = t[17])
      : ((r = (0, Q.jsx)(ve, {
          type: `error`,
          content: e,
          primaryCtaText: n,
          onPrimaryCtaClick: () => void C(),
        })),
        (t[16] = C),
        (t[17] = r)),
      (V = r));
  } else if (F?.length === 0) {
    let e =
        M.length > 0
          ? (0, Q.jsx)(_, {
              id: `settings.teams.connections.noMatches`,
              defaultMessage: `No matching workspace connections`,
              description: `Empty search result for workspace connections available to a team`,
            })
          : (0, Q.jsx)(_, {
              id: `settings.teams.connections.empty`,
              defaultMessage: `No workspace connections available`,
              description: `Empty state when no workspace connections are available to the team's service account`,
            }),
      n;
    (t[18] === e
      ? (n = t[19])
      : ((n = (0, Q.jsx)(`div`, {
          className: `text-sm text-secondary`,
          role: `status`,
          children: e,
        })),
        (t[18] = e),
        (t[19] = n)),
      (V = n));
  } else if (F != null) {
    let e;
    (t[20] !== p ||
    t[21] !== E ||
    t[22] !== R ||
    t[23] !== T ||
    t[24] !== D?.linkId
      ? ((e = (e) =>
          (0, Q.jsx)(
            v,
            {
              icon: (0, Q.jsx)(ce, {
                alt: ``,
                connectorId: e.connector_id,
                knownAppId: e.connector_name,
                size: 20,
                logoUrl: R.get(B(e.connector_id))?.light,
                logoDarkUrl: R.get(B(e.connector_id))?.dark,
                fallback: (0, Q.jsx)(d, {}),
              }),
              label: e.name,
              description: e.direct_link_conflict
                ? (0, Q.jsx)(_, {
                    id: `settings.teams.connections.directConflict`,
                    defaultMessage: `This team's service account already has a direct connection to this plugin`,
                    description: `Explains why a workspace connection cannot be enabled when the team's service account already has a direct connection to the same app`,
                  })
                : e.owner_profile_name?.trim() || e.connector_name,
              control: (t) =>
                e.enabled
                  ? (0, Q.jsx)(ie, {
                      ...t,
                      checked: e.enabled,
                      disabled:
                        e.can_manage !== !0 || E || e.direct_link_conflict,
                      onChange: (t) => T({ linkId: e.link_id, enabled: t }),
                    })
                  : (0, Q.jsx)(g, {
                      "aria-describedby": t[`aria-describedby`],
                      "aria-label": p.formatMessage(
                        {
                          id: `settings.teams.connections.add`,
                          defaultMessage: `Add {linkName}`,
                          description: `Accessible button label for enabling a workspace-managed app connection for the team`,
                        },
                        { linkName: e.name },
                      ),
                      color: `ghostActive`,
                      disabled:
                        e.can_manage !== !0 || E || e.direct_link_conflict,
                      loading: E && D?.linkId === e.link_id,
                      radius: `full`,
                      size: `toolbar`,
                      uniform: !0,
                      onClick: () => T({ linkId: e.link_id, enabled: !0 }),
                      children: (0, Q.jsx)(ee, {}),
                    }),
            },
            e.link_id,
          )),
        (t[20] = p),
        (t[21] = E),
        (t[22] = R),
        (t[23] = T),
        (t[24] = D?.linkId),
        (t[25] = e))
      : (e = t[25]),
      (V = (0, Q.jsx)(w, { children: F.map(e) })));
  }
  let H;
  t[26] === u
    ? (H = t[27])
    : ((H = u
        ? (0, Q.jsx)(q.Header, {
            title: (0, Q.jsx)(_, { ...it.title }),
            size: `large`,
            subtitle: (0, Q.jsx)(_, {
              id: `settings.teams.connections.description`,
              defaultMessage: `Workspace connections are managed by your workspace. Contact your workspace administrator to add more`,
              description: `Description of workspace connections available to the team, with guidance to ask an administrator to add more`,
            }),
          })
        : null),
      (t[26] = u),
      (t[27] = H));
  let U;
  t[28] === O
    ? (U = t[29])
    : ((U =
        O == null
          ? null
          : (0, Q.jsx)(ve, {
              type: `error`,
              content: (0, Q.jsx)(_, {
                id: `settings.teams.connections.saveError`,
                defaultMessage: `Could not update this workspace connection`,
                description: `Error shown when enabling or disabling a workspace connection for a team fails`,
              }),
            })),
      (t[28] = O),
      (t[29] = U));
  let W;
  t[30] !== V || t[31] !== U
    ? ((W = (0, Q.jsxs)(q.Content, { children: [V, U] })),
      (t[30] = V),
      (t[31] = U),
      (t[32] = W))
    : (W = t[32]);
  let ae;
  return (
    t[33] !== W || t[34] !== H
      ? ((ae = (0, Q.jsxs)(q, { className: `select-none`, children: [H, W] })),
        (t[33] = W),
        (t[34] = H),
        (t[35] = ae))
      : (ae = t[35]),
    ae
  );
}
function $e(e) {
  return [B(e.id), { light: e.icon_url, dark: e.icon_dark_url }];
}
function et(e) {
  return e.connector_id;
}
function tt(e) {
  return B(e.connector_id);
}
function nt(e) {
  return e.enabled || e.direct_link_conflict;
}
var rt, Q, it;
function at() {
  return (at = e(() => {
    ((rt = V()),
      F(),
      P(),
      y(),
      se(),
      pe(),
      he(),
      b(),
      U(),
      I(),
      ue(),
      X(),
      l(),
      c(),
      ke(),
      f(),
      s(),
      (Q = N()),
      (it = a({
        title: {
          id: `settings.teams.connections.title`,
          defaultMessage: `Workspace connections`,
          description: `Heading for workspace connections available to a team's service account`,
        },
        unavailable: {
          id: `settings.teams.connections.unavailable`,
          defaultMessage: `Workspace connections are unavailable for this team`,
          description: `Message when workspace connections are unavailable to the team or the current user lost access`,
        },
        loadError: {
          id: `settings.teams.connections.loadError`,
          defaultMessage: `Workspace connections could not be loaded`,
          description: `Error when loading workspace connections available to a team`,
        },
      })));
  }))();
}
function ot(e) {
  let t = (0, ct.c)(33),
    {
      accountId: n,
      teamId: r,
      serviceAccountId: i,
      teamName: a,
      onClose: o,
    } = e,
    s = te(),
    c = E(`971852422`),
    l = (0, lt.useId)(),
    [d, f] = (0, lt.useState)(``),
    [p, ee] = (0, lt.useState)(!1),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = []), (t[0] = m))
    : (m = t[0]);
  let [g, v] = (0, lt.useState)(m),
    y = (0, lt.useRef)(null),
    b;
  t[1] === g ? (b = t[2]) : ((b = g.at(-1)), (t[1] = g), (t[2] = b));
  let x = b,
    S;
  t[3] !== n || t[4] !== i || t[5] !== r
    ? ((S = { accountId: n, teamId: r, serviceAccountId: i }),
      (t[3] = n),
      (t[4] = i),
      (t[5] = r),
      (t[6] = S))
    : (S = t[6]);
  let C = S,
    w;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => v(st)), (t[7] = w))
    : (w = t[7]);
  let ne = w,
    D;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (e) => v((t) => [...t, e])), (t[8] = D))
    : (D = t[8]);
  let O = D,
    A = x == null ? `wide` : `large`,
    j = !p,
    N;
  t[9] === x
    ? (N = t[10])
    : ((N = x == null ? { "aria-describedby": void 0 } : void 0),
      (t[9] = x),
      (t[10] = N));
  let P;
  t[11] !== p || t[12] !== o
    ? ((P = (e) => {
        !e && !p && (y.current?.dismiss(), o());
      }),
      (t[11] = p),
      (t[12] = o),
      (t[13] = P))
    : (P = t[13]);
  let F;
  t[14] !== s ||
  t[15] !== C ||
  t[16] !== l ||
  t[17] !== d ||
  t[18] !== x ||
  t[19] !== c
    ? ((F =
        x == null
          ? (0, $.jsxs)(T, {
              size: `scrollable`,
              children: [
                (0, $.jsx)(h, {
                  className: `shrink-0`,
                  children: (0, $.jsx)(u, {
                    titleSize: `base`,
                    title: (0, $.jsx)(M, {
                      children: (0, $.jsx)(_, {
                        id: `settings.teams.plugins.addDialog.title`,
                        defaultMessage: `Add plugins`,
                        description: `Title of the dialog for adding plugins to a team`,
                      }),
                    }),
                  }),
                }),
                (0, $.jsx)(h, {
                  className: `shrink-0`,
                  children: (0, $.jsx)(fe, {
                    id: l,
                    autoFocus: !0,
                    label: s.formatMessage({
                      id: `settings.teams.plugins.addDialog.searchLabel`,
                      defaultMessage: `Search plugins`,
                      description: `Accessible label for search in the dialog for adding team plugins and workspace-managed app connections`,
                    }),
                    placeholder: s.formatMessage({
                      id: `settings.teams.plugins.addDialog.searchPluginsPlaceholder`,
                      defaultMessage: `Search plugins`,
                      description: `Placeholder in the team plugin browser search field. Searches available plugins and workspace connections`,
                    }),
                    searchQuery: d,
                    variant: `catalog-filter`,
                    onSearchQueryChange: f,
                  }),
                }),
                (0, $.jsxs)(h, {
                  className: `min-h-0 flex-1 overflow-y-auto`,
                  children: [
                    (0, $.jsx)(Ve, {
                      ...C,
                      searchQuery: d,
                      onManage: (e) => O({ kind: `manage`, target: e }),
                    }),
                    c
                      ? null
                      : (0, $.jsx)(Qe, {
                          ...C,
                          onlyAdditional: !0,
                          searchQuery: d,
                        }),
                  ],
                }),
              ],
            })
          : null),
      (t[14] = s),
      (t[15] = C),
      (t[16] = l),
      (t[17] = d),
      (t[18] = x),
      (t[19] = c),
      (t[20] = F))
    : (F = t[20]);
  let I;
  t[21] !== C || t[22] !== g || t[23] !== a
    ? ((I = g.map((e, t) =>
        e.kind === `manage`
          ? (0, $.jsx)(
              ut,
              {
                ...C,
                embedded: !0,
                hidden: t !== g.length - 1,
                target: e.target,
                onClose: ne,
                onManage: (e) => O({ kind: `manage`, target: e }),
                onConnect: (e) => O({ kind: `connect`, target: e }),
                onSavingChange: ee,
              },
              t,
            )
          : (0, $.jsx)(
              dt,
              {
                ref: y,
                ...C,
                ...e.target,
                embedded: !0,
                teamName: a,
                onClose: ne,
              },
              t,
            ),
      )),
      (t[21] = C),
      (t[22] = g),
      (t[23] = a),
      (t[24] = I))
    : (I = t[24]);
  let L;
  return (
    t[25] !== p ||
    t[26] !== F ||
    t[27] !== I ||
    t[28] !== A ||
    t[29] !== j ||
    t[30] !== N ||
    t[31] !== P
      ? ((L = (0, $.jsxs)(k, {
          open: !0,
          size: A,
          shouldIgnoreClickOutside: p,
          showDialogClose: j,
          contentProps: N,
          onOpenChange: P,
          children: [F, I],
        })),
        (t[25] = p),
        (t[26] = F),
        (t[27] = I),
        (t[28] = A),
        (t[29] = j),
        (t[30] = N),
        (t[31] = P),
        (t[32] = L))
      : (L = t[32]),
    L
  );
}
function st(e) {
  return e.slice(0, -1);
}
var ct, lt, $, ut, dt;
function ft() {
  return (ft = e(() => {
    ((ct = V()),
      (lt = j()),
      y(),
      H(),
      O(),
      W(),
      Y(),
      p(),
      ze(),
      Ze(),
      at(),
      ($ = N()),
      n(),
      (ut = C(
        () =>
          S(
            () =>
              import(`./plugins-connections-modal-7acc83b8086f.js`).then(
                (e) => e.TeamPluginConnectionsModal,
              ),
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
            import.meta.url,
          ),
        { fallback: (0, $.jsx)(Be, {}) },
      )),
      (dt = C(
        () =>
          S(
            () =>
              import(`./plugins-connect-modal-6c2b2dc0beac.js`).then(
                (e) => e.TeamPluginConnectModal,
              ),
            __vite__mapDeps([11, 1, 2, 3, 4, 5, 6]),
            import.meta.url,
          ),
        { fallback: (0, $.jsx)(Be, {}) },
      )));
  }))();
}
ft();
export { ot as TeamAddPluginsModal };
//# sourceMappingURL=add-plugins-modal-af56a0270646.js.map
