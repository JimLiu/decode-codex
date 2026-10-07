const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./request-screen-bc5aa08af38c.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./requests-state-95d3a12da301.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  $un as r,
  Ay as i,
  BD as a,
  ED as o,
  Ey as s,
  Fy as c,
  GS as l,
  H7 as u,
  HD as d,
  J7 as f,
  KS as p,
  ME as ee,
  Nin as m,
  Ny as te,
  Oin as h,
  PE as g,
  QMt as _,
  Qun as v,
  Rin as y,
  TE as b,
  Ty as x,
  US as ne,
  WD as re,
  WS as ie,
  YS as S,
  ZS as C,
  _7t as w,
  _tt as T,
  cfn as ae,
  dYt as E,
  eC as D,
  eln as O,
  f7t as k,
  gC as A,
  kD as oe,
  mC as se,
  qG as ce,
  sfn as j,
  tC as le,
  uYt as M,
  vtt as N,
  wE as ue,
} from "./app-shared-122c56612a72.js";
import {
  OLt as de,
  XS as P,
  ZS as fe,
  iO as pe,
  kLt as me,
  nZt as he,
  rO as ge,
  tZt as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as _e,
  c as ve,
  f as I,
  h as ye,
  i as be,
  l as xe,
  n as L,
  r as Se,
  s as R,
  t as Ce,
} from "./plugins-state-909dd7d227cb.js";
import {
  r as z,
  t as we,
} from "./plugin-connected-account-links-adb50c29349b.js";
import { n as Te, t as Ee } from "./plugins-loading-state-e053b5e54e0b.js";
import {
  a as B,
  i as De,
  n as Oe,
  r as V,
  t as ke,
} from "./plugin-required-apps-91832edda41f.js";
import { i as Ae, t as H } from "./requests-state-95d3a12da301.js";
function je(e) {
  let t = (0, U.c)(40),
    n,
    r,
    i,
    a,
    o,
    s;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]), (o = t[5]), (s = t[6]))
    : (({ appId: n, ownerPlugin: a, onManage: i, ...r } = e),
      (o = E),
      (s = V(r.accountId, n)),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s));
  let { data: c, error: l, isLoading: u, refetch: d } = o(s),
    { data: f, error: p, refetch: h } = w(_e, r),
    { data: g, error: _, refetch: v } = w(xe, r);
  if (l != null || p != null || _ != null) {
    let e, n;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(m, {
          id: `settings.teams.plugins.connections.requiredAppLoadError`,
          defaultMessage: `Required plugin could not be loaded`,
          description: `Error loading a required app's connection options for a team plugin`,
        })),
        (n = (0, W.jsx)(m, { ...re.retry })),
        (t[7] = e),
        (t[8] = n))
      : ((e = t[7]), (n = t[8]));
    let r;
    return (
      t[9] !== d || t[10] !== h || t[11] !== v
        ? ((r = (0, W.jsx)(F, {
            type: `error`,
            content: e,
            primaryCtaText: n,
            onPrimaryCtaClick: () => {
              (d(), h(), v());
            },
          })),
          (t[9] = d),
          (t[10] = h),
          (t[11] = v),
          (t[12] = r))
        : (r = t[12]),
      r
    );
  }
  if (u || f == null || g == null) {
    let e;
    return (
      t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, W.jsx)(ge, {})), (t[13] = e))
        : (e = t[13]),
      e
    );
  }
  let y = c?.plugin ?? a,
    b = c?.connector,
    x = b?.id,
    ne =
      y.status === `DISABLED_BY_ADMIN` ||
      y.installation_policy === `NOT_AVAILABLE` ||
      b?.status === `DISABLED_BY_ADMIN`,
    ie;
  t[14] !== x || t[15] !== f
    ? ((ie = x == null ? [] : we(f.links, x)),
      (t[14] = x),
      (t[15] = f),
      (t[16] = ie))
    : (ie = t[16]);
  let S = ie,
    C,
    T;
  t[17] !== x || t[18] !== f || t[19] !== g
    ? ((C = x == null || !g.available ? [] : Oe(x, g.links)),
      (T = x != null && B(x, f.links, C)),
      (t[17] = x),
      (t[18] = f),
      (t[19] = g),
      (t[20] = C),
      (t[21] = T))
    : ((C = t[20]), (T = t[21]));
  let ae = T,
    D;
  if (ne) {
    let e;
    (t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(m, {
          id: `settings.teams.plugins.disabled`,
          defaultMessage: `Disabled by admin`,
          description: `Explanation for a plugin disabled by the workspace administrator`,
        })),
        (t[22] = e))
      : (e = t[22]),
      (D = e));
  } else if (x == null) {
    let e;
    (t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(m, {
          id: `settings.teams.plugins.connections.requiredAppUnavailable`,
          defaultMessage: `Unavailable`,
          description: `Status when a required app has no connection target available to the team`,
        })),
        (t[23] = e))
      : (e = t[23]),
      (D = e));
  } else if (ae) {
    let e;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(m, {
          id: `settings.teams.plugins.connections.connected`,
          defaultMessage: `Connected`,
          description: `Status when a required app has a usable connection for this team`,
        })),
        (t[24] = e))
      : (e = t[24]),
      (D = e));
  } else if (c?.requiresConnection) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(m, {
          id: `settings.teams.shared.plugins.notConnected`,
          defaultMessage: `Needs connection`,
          description: `Status for a team plugin that requires a connection and has no usable team connection`,
        })),
        (t[25] = e))
      : (e = t[25]),
      (D = e));
  } else {
    let e;
    (t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(m, {
          id: `settings.teams.plugins.connections.authFree`,
          defaultMessage: `No connection required`,
          description: `Status for a required app that supports use without authentication`,
        })),
        (t[26] = e))
      : (e = t[26]),
      (D = e));
  }
  let O = c?.plugin?.release.display_name ?? b?.name ?? n,
    k;
  t[27] !== c?.requiresConnection ||
  t[28] !== b ||
  t[29] !== x ||
  t[30] !== ne ||
  t[31] !== S ||
  t[32] !== i ||
  t[33] !== y ||
  t[34] !== C
    ? ((k =
        x != null &&
        ye({ ...y, connector_id: x }) &&
        !ne &&
        (c?.requiresConnection || S.length > 0 || C.length > 0)
          ? (0, W.jsx)(ee, {
              color: `secondary`,
              size: `toolbar`,
              onClick: () => i({ plugin: y, connectorId: x, connector: b }),
              children: (0, W.jsx)(m, {
                id: `settings.teams.plugins.connections.manageRequiredApp`,
                defaultMessage: `Manage`,
                description: `Action to manage an app connection required by a team plugin`,
              }),
            })
          : void 0),
      (t[27] = c?.requiresConnection),
      (t[28] = b),
      (t[29] = x),
      (t[30] = ne),
      (t[31] = S),
      (t[32] = i),
      (t[33] = y),
      (t[34] = C),
      (t[35] = k))
    : (k = t[35]);
  let A;
  return (
    t[36] !== D || t[37] !== O || t[38] !== k
      ? ((A = (0, W.jsx)(te, { label: O, description: D, control: k })),
        (t[36] = D),
        (t[37] = O),
        (t[38] = k),
        (t[39] = A))
      : (A = t[39]),
    A
  );
}
var U, W;
function Me() {
  return (Me = e(() => {
    ((U = j()),
      M(),
      k(),
      h(),
      he(),
      g(),
      z(),
      pe(),
      c(),
      I(),
      De(),
      L(),
      R(),
      d(),
      (W = O()));
  }))();
}
function Ne(e) {
  let r = (0, Re.c)(35),
    {
      accountId: i,
      teamId: o,
      serviceAccountId: s,
      target: c,
      onClose: d,
      onConnect: f,
      embedded: h,
      onManage: g,
      onSavingChange: _,
      hidden: v,
    } = e,
    b = h !== void 0 && h,
    S = v !== void 0 && v,
    ae = y(),
    E;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = {}), (r[0] = E))
    : (E = r[0]);
  let [O, k] = (0, G.useState)(E),
    A;
  r[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = {}), (r[1] = A))
    : (A = r[1]);
  let [j, le] = (0, G.useState)(A),
    M;
  r[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = []), (r[2] = M))
    : (M = r[2]);
  let [N, ue] = (0, G.useState)(M),
    [fe, pe] = (0, G.useState)(!1),
    [me, he] = (0, G.useState)(null),
    ge = w(Ae, i),
    I = null;
  `plugin` in c ? (I = c.plugin) : `release` in c && (I = c);
  let L = `plugin` in c ? c.connectorId : I?.connector_id,
    R = `plugin` in c ? c.connector : null,
    z;
  r[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, K.jsx)(u, { className: `text-secondary` })), (r[3] = z))
    : (z = r[3]);
  let Te = (0, K.jsx)(de, {
      alt: ``,
      connectorId: L ?? (`connector_id` in c ? c.connector_id : null),
      logoUrl: R?.logo_url ?? I?.release.interface.logo_url,
      logoDarkUrl: R?.logo_url_dark ?? I?.release.interface.logo_url_dark,
      fallback: z,
      size: 20,
    }),
    [B, De] = (0, G.useState)(null),
    V;
  r[4] !== i || r[5] !== s || r[6] !== o
    ? ((V = { accountId: i, teamId: o, serviceAccountId: s }),
      (r[4] = i),
      (r[5] = s),
      (r[6] = o),
      (r[7] = V))
    : (V = r[7]);
  let H = V,
    U = w(a, i),
    W = w(t, `2008787352`),
    { mutateAsync: Me, isPending: Be, error: Ve } = w(Se, H),
    { data: He, error: q, isLoading: Ue, refetch: We } = w(xe, H),
    { data: J, error: Y, refetch: Ge } = w(_e, H),
    { mutateAsync: Ke, isPending: qe, error: Je } = w(ve, H),
    { mutateAsync: Ye, isPending: Xe, error: Ze } = w(be, H),
    Qe;
  r[8] !== U || r[9] !== q || r[10] !== Y
    ? ((Qe = (!U && !0) || oe(q) || oe(Y)),
      (r[8] = U),
      (r[9] = q),
      (r[10] = Y),
      (r[11] = Qe))
    : (Qe = r[11]);
  let X = Qe,
    $e = He?.available && !X ? He.links : [],
    Z;
  if (`plugin` in c) Z = Oe(c.connectorId, $e);
  else if (`release` in c) Z = Ce(c, $e);
  else {
    let e;
    (r[12] === c
      ? (e = r[13])
      : ((e = (e) => ce(e.connector_id) === ce(c.connector_id)),
        (r[12] = c),
        (r[13] = e)),
      (Z = $e.filter(e)));
  }
  let et = J != null && L != null && !X ? we(J.links, L) : [],
    Q =
      I?.status === `DISABLED_BY_ADMIN` ||
      I?.installation_policy === `NOT_AVAILABLE` ||
      R?.status === `DISABLED_BY_ADMIN`,
    tt = !X && I != null && L != null && ye({ ...I, connector_id: L }) && !Q,
    nt =
      !X &&
      !Q &&
      I != null &&
      L == null &&
      ye(I) &&
      J != null &&
      Y == null &&
      !J.plugins.items.some((e) => e.id === I.id && e.enabled),
    rt = I == null || `plugin` in c ? [] : ke(I).flat(),
    it = I?.id ?? (`canonical_plugin_id` in c ? c.canonical_plugin_id : null),
    at =
      I?.release.display_name ??
      (`connector_name` in c ? c.connector_name : ``),
    ot =
      (ge || !1) &&
      !X &&
      !Q &&
      it != null &&
      (I == null ||
        (ye({ ...I, connector_id: L }) && (L != null || rt.length > 0))),
    st;
  r[14] === O
    ? (st = r[15])
    : ((st = (e) => {
        let t = O[e.link_id];
        return t != null && t !== e.enabled
          ? [{ linkId: e.link_id, enabled: t }]
          : [];
      }),
      (r[14] = O),
      (r[15] = st));
  let ct = Z.flatMap(st),
    lt;
  r[16] === N
    ? (lt = r[17])
    : ((lt = (e) => N.includes(e.id)), (r[16] = N), (r[17] = lt));
  let ut = et.filter(lt),
    dt;
  r[18] === N
    ? (dt = r[19])
    : ((dt = (e) => !N.includes(e.id)), (r[18] = N), (r[19] = dt));
  let ft = et.filter(dt),
    pt;
  r[20] === j
    ? (pt = r[21])
    : ((pt = (e) => {
        let t = j[e.id];
        return t != null && t !== (e.is_read_only === !0)
          ? [{ linkId: e.id, readOnly: t }]
          : [];
      }),
      (r[20] = j),
      (r[21] = pt));
  let mt = ft.flatMap(pt),
    ht = ct.length + ut.length + mt.length > 0,
    $ = fe || qe || Xe || Be,
    gt =
      R?.name ??
      I?.release.display_name ??
      (`connector_name` in c ? c.connector_name : ``),
    _t = function () {
      (pe(!0),
        _?.(!0),
        (async () => {
          for (let e of ct) await Ke(e);
          for (let e of mt) await Me(e);
          (I != null &&
            (ut.length > 0 &&
              (await Ye({ pluginId: I.id, enabled: !1, linkIds: ut.map(Fe) })),
            nt && (await Ye({ pluginId: I.id, enabled: !0 }))),
            d());
        })()
          .catch(Pe)
          .finally(() => {
            (pe(!1), _?.(!1));
          }));
    };
  if (B != null) {
    let e;
    r[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => De(null)), (r[22] = e))
      : (e = r[22]);
    let t;
    return (
      r[23] !== b ||
      r[24] !== S ||
      r[25] !== H ||
      r[26] !== f ||
      r[27] !== _ ||
      r[28] !== B
        ? ((t = (0, K.jsx)(Ne, {
            ...H,
            embedded: b,
            hidden: S,
            target: B,
            onClose: e,
            onConnect: f,
            onSavingChange: _,
          })),
          (r[23] = b),
          (r[24] = S),
          (r[25] = H),
          (r[26] = f),
          (r[27] = _),
          (r[28] = B),
          (r[29] = t))
        : (t = r[29]),
      t
    );
  }
  if (S) return null;
  let vt =
      me != null && ot && it != null
        ? (0, K.jsx)(ze, {
            accountId: i,
            teamId: o,
            pluginId: it,
            pluginName: at,
            originUrl: me,
            onBack: () => he(null),
          })
        : (0, K.jsxs)(ne, {
            as: `form`,
            className: `select-none`,
            size: `viewport`,
            onSubmit: (e) => {
              (e.preventDefault(), !$ && !X && (ht || nt) && _t());
            },
            children: [
              (0, K.jsx)(p, {
                children: (0, K.jsx)(l, {
                  titleSize: `base`,
                  subtitleSize: `sm`,
                  subtitle:
                    tt || ot
                      ? (0, K.jsx)(n, {
                          children: (0, K.jsx)(m, {
                            id: `settings.teams.plugins.connections.description`,
                            defaultMessage: `Let your team use {pluginName} without each person signing in. Use a connection provided by your workspace admin or set one up for your team.`,
                            description: `Explains that the named plugin can use an admin-provided workspace connection or a connection set up specifically for the team`,
                            values: { pluginName: gt },
                          }),
                        })
                      : void 0,
                  title: (0, K.jsx)(D, {
                    asChild: !0,
                    children: (0, K.jsx)(`h2`, {
                      ref: Ie,
                      className: `outline-none`,
                      tabIndex: -1,
                      children:
                        !Q && (L != null || `connector_name` in c)
                          ? (0, K.jsx)(m, {
                              id: `settings.teams.plugins.connections.title`,
                              defaultMessage: `Add a {pluginName} connection`,
                              description: `Title of the dialog for choosing shared or team connections for the named plugin`,
                              values: { pluginName: gt },
                            })
                          : gt,
                    }),
                  }),
                }),
              }),
              (0, K.jsxs)(p, {
                children: [
                  X ? (0, K.jsx)(m, { ...re.unavailable }) : null,
                  !X && Ue ? (0, K.jsx)(Ee, {}) : null,
                  !X &&
                    He != null &&
                    J != null &&
                    q == null &&
                    Y == null &&
                    Z.length === 0 &&
                    et.length === 0 &&
                    rt.length === 0 &&
                    !tt &&
                    !nt &&
                    (Q
                      ? (0, K.jsx)(m, {
                          id: `settings.teams.plugins.disabled`,
                          defaultMessage: `Disabled by admin`,
                          description: `Explanation for a plugin disabled by the workspace administrator`,
                        })
                      : (0, K.jsx)(m, {
                          id: `settings.teams.plugins.connections.empty`,
                          defaultMessage: `No connections available to manage`,
                          description: `Empty state when the team's plugin has no manageable connections and does not support adding one`,
                        })),
                  !X && q != null
                    ? (0, K.jsx)(F, {
                        type: `error`,
                        content: (0, K.jsx)(m, {
                          id: `settings.teams.plugins.connections.loadError`,
                          defaultMessage: `Workspace connections could not be loaded`,
                          description: `Error loading workspace connections for a team's plugin`,
                        }),
                        primaryCtaText: (0, K.jsx)(m, { ...re.retry }),
                        onPrimaryCtaClick: () => void We(),
                      })
                    : null,
                  !X && Y != null
                    ? (0, K.jsx)(F, {
                        type: `error`,
                        content: (0, K.jsx)(m, {
                          id: `settings.teams.plugins.loadError`,
                          defaultMessage: `Plugins could not be loaded`,
                          description: `Error when loading the team's service-account plugins`,
                        }),
                        primaryCtaText: (0, K.jsx)(m, { ...re.retry }),
                        onPrimaryCtaClick: () => void Ge(),
                      })
                    : null,
                  Z.length > 0 || ot
                    ? (0, K.jsxs)(P, {
                        children: [
                          (0, K.jsx)(P.Header, {
                            size: `compact`,
                            title: (0, K.jsx)(m, {
                              id: `settings.teams.plugins.connections.shared`,
                              defaultMessage: `Workspace connections`,
                              description: `Heading for workspace connections available to this team's plugin`,
                            }),
                          }),
                          (0, K.jsx)(P.Content, {
                            children: (0, K.jsxs)(x, {
                              variant: `outlined`,
                              children: [
                                Z.map((e) =>
                                  (0, K.jsx)(
                                    te,
                                    {
                                      size: `compact`,
                                      label: e.name,
                                      description: e.owner_profile_name?.trim(),
                                      icon: Te,
                                      control: (t) =>
                                        (0, K.jsx)(se, {
                                          ...t,
                                          checked: O[e.link_id] ?? e.enabled,
                                          disabled: e.can_manage !== !0 || $,
                                          onChange: (t) =>
                                            k((n) => ({
                                              ...n,
                                              [e.link_id]: t,
                                            })),
                                        }),
                                    },
                                    e.link_id,
                                  ),
                                ),
                                ot
                                  ? (0, K.jsx)(Le, {
                                      empty: Z.length === 0,
                                      disabled: $,
                                      label: (0, K.jsx)(m, {
                                        id: `settings.teams.connectionRequest.open`,
                                        defaultMessage: `Request workspace connection`,
                                        description: `Opens a request to workspace administrators for a connection`,
                                      }),
                                      emptyLabel: (0, K.jsx)(m, {
                                        id: `settings.teams.connectionRequest.empty`,
                                        defaultMessage: `Request a workspace connection from an admin`,
                                        description: `Empty state action for requesting a connection from a workspace administrator`,
                                      }),
                                      onClick: () => {
                                        he(
                                          window.location.protocol === `https:`
                                            ? window.location.href
                                            : new URL(
                                                `/settings/teams/${encodeURIComponent(o)}?tab=shared`,
                                                `https://chatgpt.com`,
                                              ).href,
                                        );
                                      },
                                    })
                                  : null,
                              ],
                            }),
                          }),
                        ],
                      })
                    : null,
                  Je == null
                    ? null
                    : (0, K.jsx)(F, {
                        type: `error`,
                        content: (0, K.jsx)(m, {
                          id: `settings.teams.plugins.connections.saveError`,
                          defaultMessage: `Could not update this workspace connection`,
                          description: `Error saving a workspace connection change; pending changes remain available to retry`,
                        }),
                      }),
                ],
              }),
              !X && !Q && I != null && rt.length > 0
                ? (0, K.jsx)(p, {
                    children: (0, K.jsxs)(P, {
                      children: [
                        (0, K.jsx)(P.Header, {
                          title: (0, K.jsx)(m, {
                            id: `settings.teams.plugins.connections.requiredApps`,
                            defaultMessage: `Plugin connections`,
                            description: `Heading for connections that can satisfy a team plugin’s required apps, including alternative instances`,
                          }),
                        }),
                        (0, K.jsx)(P.Content, {
                          children: (0, K.jsx)(x, {
                            children: rt.map((e) =>
                              (0, K.jsx)(
                                je,
                                {
                                  ...H,
                                  appId: e,
                                  ownerPlugin: I,
                                  onManage: g ?? De,
                                },
                                e,
                              ),
                            ),
                          }),
                        }),
                      ],
                    }),
                  })
                : null,
              !X && (et.length > 0 || tt)
                ? (0, K.jsx)(p, {
                    children: (0, K.jsxs)(P, {
                      children: [
                        (0, K.jsx)(P.Header, {
                          size: `compact`,
                          title: (0, K.jsx)(m, {
                            id: `settings.teams.plugins.connections.owned`,
                            defaultMessage: `Team connections`,
                            description: `Heading for connections owned by this team`,
                          }),
                        }),
                        (0, K.jsxs)(P.Content, {
                          children: [
                            (0, K.jsxs)(x, {
                              variant: `outlined`,
                              children: [
                                I == null
                                  ? null
                                  : ft.map((e) =>
                                      (0, K.jsxs)(
                                        G.Fragment,
                                        {
                                          children: [
                                            (0, K.jsx)(te, {
                                              size: `compact`,
                                              label: e.name,
                                              description:
                                                J?.ownerIdentityByLinkId[
                                                  e.id
                                                ] == null
                                                  ? void 0
                                                  : (0, K.jsx)(`span`, {
                                                      className: `select-text`,
                                                      children:
                                                        J.ownerIdentityByLinkId[
                                                          e.id
                                                        ],
                                                    }),
                                              icon: Te,
                                              control: (0, K.jsx)(ee, {
                                                "aria-label": ae.formatMessage(
                                                  {
                                                    id: `settings.teams.plugins.connections.removeLabel`,
                                                    defaultMessage: `Remove {connectionName}`,
                                                    description: `Accessible action to remove a named team-owned connection`,
                                                  },
                                                  { connectionName: e.name },
                                                ),
                                                color: `ghost`,
                                                size: `toolbar`,
                                                disabled: $,
                                                onClick: () =>
                                                  ue((t) => [...t, e.id]),
                                                children: (0, K.jsx)(T, {}),
                                              }),
                                            }),
                                            W
                                              ? (0, K.jsx)(te, {
                                                  label: (0, K.jsx)(m, {
                                                    id: `settings.teams.plugins.connections.readOnly`,
                                                    defaultMessage: `Read only`,
                                                    description: `Switch label limiting one team-owned app connection to read-only actions`,
                                                  }),
                                                  description: (0, K.jsx)(m, {
                                                    id: `settings.teams.plugins.connections.readOnlyDescription`,
                                                    defaultMessage: `When off, this connection allows read and write actions, subject to plugin and workspace permissions`,
                                                    description: `Explains the off state of a team connection's read-only switch; the setting applies to everyone on the team`,
                                                  }),
                                                  control: (t) =>
                                                    (0, K.jsx)(se, {
                                                      ...t,
                                                      "aria-labelledby": void 0,
                                                      "aria-label":
                                                        ae.formatMessage(
                                                          {
                                                            id: `settings.teams.plugins.connections.readOnlyLabel`,
                                                            defaultMessage: `Read only for {connectionName}`,
                                                            description: `Accessible switch label identifying the team-owned connection being restricted to read-only actions`,
                                                          },
                                                          {
                                                            connectionName:
                                                              e.name,
                                                          },
                                                        ),
                                                      checked:
                                                        j[e.id] ??
                                                        e.is_read_only === !0,
                                                      disabled: $,
                                                      onChange: (t) =>
                                                        le((n) => ({
                                                          ...n,
                                                          [e.id]: t,
                                                        })),
                                                    }),
                                                })
                                              : null,
                                          ],
                                        },
                                        e.id,
                                      ),
                                    ),
                                tt
                                  ? (0, K.jsx)(Le, {
                                      empty: ft.length === 0,
                                      disabled: $,
                                      label: (0, K.jsx)(m, {
                                        id: `settings.teams.plugins.connections.add`,
                                        defaultMessage: `Add team connection`,
                                        description: `Opens sign-in to add a connection for the whole team`,
                                      }),
                                      emptyLabel: (0, K.jsx)(m, {
                                        id: `settings.teams.plugins.connections.addEmpty`,
                                        defaultMessage: `Add a team connection`,
                                        description: `Empty state action to add the team's first connection for this plugin`,
                                      }),
                                      onClick: () => {
                                        I != null &&
                                          L != null &&
                                          f({
                                            plugin: I,
                                            connectorId: L,
                                            connector: R,
                                          });
                                      },
                                    })
                                  : null,
                              ],
                            }),
                            Ve == null
                              ? null
                              : (0, K.jsx)(F, {
                                  type: `error`,
                                  content: (0, K.jsx)(m, {
                                    id: `settings.teams.plugins.connections.readOnlyError`,
                                    defaultMessage: `Could not update connection access. Try again`,
                                    description: `Error saving a team connection's read-only setting; pending changes remain available to retry`,
                                  }),
                                }),
                          ],
                        }),
                      ],
                    }),
                  })
                : null,
              Ze == null
                ? null
                : (0, K.jsx)(p, {
                    children: (0, K.jsx)(F, {
                      type: `error`,
                      content: (0, K.jsx)(m, {
                        id: `settings.teams.plugins.saveError`,
                        defaultMessage: `Could not update this plugin`,
                        description: `Error when installing or uninstalling a plugin for the team's service account`,
                      }),
                    }),
                  }),
              (0, K.jsx)(p, {
                children: (0, K.jsxs)(ie, {
                  children: [
                    (0, K.jsx)(ee, {
                      color: `secondary`,
                      disabled: $,
                      onClick: d,
                      children: (0, K.jsx)(m, {
                        id: `settings.teams.dialog.cancel`,
                        defaultMessage: `Cancel`,
                        description: `Button that closes a team or membership dialog without saving`,
                      }),
                    }),
                    (0, K.jsx)(ee, {
                      color: `primary`,
                      type: `submit`,
                      disabled: $ || X || (!ht && !nt),
                      loading: fe,
                      children: nt
                        ? (0, K.jsx)(m, {
                            id: `settings.teams.plugins.connections.addPlugin`,
                            defaultMessage: `Add plugin`,
                            description: `Button in the team plugin manager to install a plugin that does not have its own connection flow`,
                          })
                        : (0, K.jsx)(m, {
                            id: `settings.teams.plugins.connections.save`,
                            defaultMessage: `Save changes`,
                            description: `Saves the pending workspace switches, read-only settings, and team connection removals`,
                          }),
                    }),
                  ],
                }),
              }),
            ],
          }),
    yt;
  return (
    r[30] !== $ || r[31] !== vt || r[32] !== b || r[33] !== d
      ? ((yt = b
          ? vt
          : (0, K.jsx)(C, {
              open: !0,
              size: `large`,
              shouldIgnoreClickOutside: $,
              showDialogClose: !$,
              onOpenChange: (e) => {
                !e && !$ && d();
              },
              children: vt,
            })),
        (r[30] = $),
        (r[31] = vt),
        (r[32] = b),
        (r[33] = d),
        (r[34] = yt))
      : (yt = r[34]),
    yt
  );
}
function Pe() {}
function Fe(e) {
  return e.id;
}
function Ie(e) {
  e?.focus({ preventScroll: !0 });
}
function Le(e) {
  let t = (0, Re.c)(6),
    { empty: n, label: r, emptyLabel: a, disabled: o, onClick: s } = e,
    c = n ? `empty` : `nested`,
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, K.jsx)(f, {})), (t[0] = l))
    : (l = t[0]);
  let u = n ? a : r,
    d;
  return (
    t[1] !== o || t[2] !== s || t[3] !== c || t[4] !== u
      ? ((d = (0, K.jsx)(i, {
          variant: c,
          edgeRounding: `surface`,
          icon: l,
          label: u,
          disabled: o,
          onClick: s,
        })),
        (t[1] = o),
        (t[2] = s),
        (t[3] = c),
        (t[4] = u),
        (t[5] = d))
      : (d = t[5]),
    d
  );
}
var Re, G, K, ze;
function Be() {
  return (Be = e(() => {
    ((Re = j()),
      k(),
      (G = ae()),
      h(),
      me(),
      he(),
      g(),
      le(),
      S(),
      N(),
      ue(),
      A(),
      z(),
      fe(),
      c(),
      s(),
      _(),
      I(),
      Me(),
      De(),
      Te(),
      L(),
      H(),
      R(),
      d(),
      o(),
      (K = O()),
      r(),
      (ze = b(() =>
        v(
          () =>
            import(`./request-screen-bc5aa08af38c.js`).then(
              (e) => e.TeamConnectionRequestScreen,
            ),
          __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
          import.meta.url,
        ),
      )));
  }))();
}
Be();
export { Ne as TeamPluginConnectionsModal };
//# sourceMappingURL=plugins-connections-modal-7acc83b8086f.js.map
