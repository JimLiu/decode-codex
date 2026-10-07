import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FE as n,
  GJt as r,
  IE as i,
  KJt as a,
  LE as ee,
  La as o,
  ME as s,
  Nin as c,
  Oin as l,
  PE as u,
  Q3 as te,
  RE as ne,
  Ra as re,
  Rin as ie,
  Ry as d,
  _7t as f,
  cC as p,
  cfn as m,
  eln as h,
  f7t as g,
  i6 as ae,
  iG as _,
  kAt as v,
  m7t as oe,
  oC as se,
  pC as y,
  pQ as b,
  q7 as x,
  rG as S,
  sfn as C,
  vtt as w,
  y7t as T,
  zy as E,
} from "./app-shared-122c56612a72.js";
import {
  $d as D,
  CNn as ce,
  GFn as O,
  HNn as k,
  Mqt as A,
  ONn as j,
  TNn as M,
  _rn as le,
  a2t as N,
  crn as ue,
  d9 as de,
  ef as P,
  eyn as F,
  f9 as I,
  grn as L,
  hrn as R,
  jqt as fe,
  lrn as z,
  o2t as pe,
  qFn as me,
  tyn as he,
  wNn as ge,
  zNn as _e,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as ve,
  t as ye,
} from "./github-connection-empty-state-e999b2d3e4b3.js";
import { n as be, t as xe } from "./plugin-settings-url-89f796802bc8.js";
function Se(e) {
  let t = (0, B.c)(72),
    {
      connectorId: n,
      disabled: i,
      installation: a,
      linkId: ee,
      onChange: o,
    } = e,
    l = oe(r),
    u = ie(),
    [ne, re] = (0, V.useState)(!1),
    d;
  t[0] !== n || t[1] !== ee
    ? ((d = { connectorId: n, linkId: ee }),
      (t[0] = n),
      (t[1] = ee),
      (t[2] = d))
    : (d = t[2]);
  let m = !i,
    h;
  t[3] === m ? (h = t[4]) : ((h = { enabled: m }), (t[3] = m), (t[4] = h));
  let { data: g, isError: _, isPending: v, refetch: y } = f(ce, d, h),
    b,
    S,
    C,
    w,
    T,
    E,
    D,
    O,
    k,
    A,
    j;
  if (
    t[5] !== n ||
    t[6] !== g?.app_installation_url ||
    t[7] !== g?.memberships ||
    t[8] !== g?.other ||
    t[9] !== i ||
    t[10] !== a ||
    t[11] !== u ||
    t[12] !== o ||
    t[13] !== ne
  ) {
    let e = (0, Ce.default)(
      [...(g?.memberships ?? []), ...(g?.other ?? [])],
      `id`,
    );
    S =
      g?.app_installation_url ??
      (n === `connector_76869538009648d5b282a4bb21c3d157`
        ? `https://github.com/apps/chatgpt-codex-connector/installations/select_target`
        : null);
    let r;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, H.jsx)(c, {
          id: `restricted.environmentSetup.repositoryPicker.organization.all`,
          defaultMessage: `All repositories`,
          description: `Shows repositories from every connected GitHub organization and personal account in the Cloud environment repository filter`,
        })),
        (t[25] = r))
      : (r = t[25]);
    let ee = r;
    ((b = se),
      (E = `end`),
      (D = `list`),
      (O = `menu`),
      (k = i),
      (A = ne),
      (j = re));
    let l;
    t[26] !== a || t[27] !== u
      ? ((l =
          a == null
            ? u.formatMessage({
                id: `restricted.environmentSetup.repositoryPicker.organization.allSelectionLabel`,
                defaultMessage: `GitHub account: All repositories`,
                description: `Accessible label for the Cloud repository organization filter when all connected organizations and personal accounts are selected`,
              })
            : u.formatMessage(
                {
                  id: `restricted.environmentSetup.repositoryPicker.organization.selectedAccountLabel`,
                  defaultMessage: `GitHub account: {account}`,
                  description: `Accessible label for the Cloud repository filter; account is the selected GitHub organization or personal account name`,
                },
                { account: a.account_login },
              )),
        (t[26] = a),
        (t[27] = u),
        (t[28] = l))
      : (l = t[28]);
    let ie = a?.account_login ?? ee,
      d;
    t[29] === ie
      ? (d = t[30])
      : ((d = (0, H.jsx)(`span`, { className: `truncate`, children: ie })),
        (t[29] = ie),
        (t[30] = d));
    let f;
    (t[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, H.jsx)(ae, {})), (t[31] = f))
      : (f = t[31]),
      t[32] !== i || t[33] !== l || t[34] !== d
        ? ((C = (0, H.jsxs)(s, {
            className: `max-w-full`,
            allowShrink: !0,
            "aria-label": l,
            color: `ghostActive`,
            disabled: i,
            size: `dialogGhost`,
            children: [d, f],
          })),
          (t[32] = i),
          (t[33] = l),
          (t[34] = d),
          (t[35] = C))
        : (C = t[35]));
    let m = a == null ? te : void 0,
      h;
    (t[36] === o
      ? (h = t[37])
      : ((h = () => o(null)), (t[36] = o), (t[37] = h)),
      t[38] !== m || t[39] !== h
        ? ((w = (0, H.jsx)(p.Item, {
            RightIcon: m,
            onSelect: h,
            children: ee,
          })),
          (t[38] = m),
          (t[39] = h),
          (t[40] = w))
        : (w = t[40]));
    let _;
    (t[41] !== a?.id || t[42] !== o
      ? ((_ = (e) =>
          (0, H.jsx)(
            p.Item,
            {
              RightIcon: e.id === a?.id ? te : void 0,
              onSelect: () => o(e),
              children: e.account_login,
            },
            e.id,
          )),
        (t[41] = a?.id),
        (t[42] = o),
        (t[43] = _))
      : (_ = t[43]),
      (T = e.map(_)),
      (t[5] = n),
      (t[6] = g?.app_installation_url),
      (t[7] = g?.memberships),
      (t[8] = g?.other),
      (t[9] = i),
      (t[10] = a),
      (t[11] = u),
      (t[12] = o),
      (t[13] = ne),
      (t[14] = b),
      (t[15] = S),
      (t[16] = C),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E),
      (t[20] = D),
      (t[21] = O),
      (t[22] = k),
      (t[23] = A),
      (t[24] = j));
  } else
    ((b = t[14]),
      (S = t[15]),
      (C = t[16]),
      (w = t[17]),
      (T = t[18]),
      (E = t[19]),
      (D = t[20]),
      (O = t[21]),
      (k = t[22]),
      (A = t[23]),
      (j = t[24]));
  let M;
  t[44] === v
    ? (M = t[45])
    : ((M = v
        ? (0, H.jsx)(p.Message, {
            compact: !0,
            children: (0, H.jsx)(c, {
              id: `restricted.environmentSetup.repositoryPicker.organization.loading`,
              defaultMessage: `Loading organizations…`,
              description: `Shown while loading the connected GitHub organizations for the Cloud environment repository filter`,
            }),
          })
        : null),
      (t[44] = v),
      (t[45] = M));
  let N;
  t[46] !== _ || t[47] !== y
    ? ((N = _
        ? (0, H.jsx)(p.Item, {
            onSelect: () => void y(),
            children: (0, H.jsx)(c, {
              id: `restricted.environmentSetup.repositoryPicker.organization.retry`,
              defaultMessage: `Retry loading organizations`,
              description: `Retries loading connected GitHub organizations after a failure in the Cloud environment repository filter`,
            }),
          })
        : null),
      (t[46] = _),
      (t[47] = y),
      (t[48] = N))
    : (N = t[48]);
  let ue;
  t[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = (0, H.jsx)(p.Separator, {})), (t[49] = ue))
    : (ue = t[49]);
  let de;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((de = (0, H.jsx)(x, {})), (t[50] = de))
    : (de = t[50]);
  let P = S == null,
    F;
  t[51] !== S || t[52] !== l
    ? ((F = (e) => {
        S != null &&
          (re(!1),
          he({
            event: e,
            href: S,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          }),
          le(l, `none`));
      }),
      (t[51] = S),
      (t[52] = l),
      (t[53] = F))
    : (F = t[53]);
  let I;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, H.jsx)(c, {
        id: `restricted.environmentSetup.repositoryPicker.connection.connectOrganization`,
        defaultMessage: `Connect GitHub org`,
        description: `Opens GitHub in the system browser to grant access to repositories in another organization`,
      })),
      (t[54] = I))
    : (I = t[54]);
  let L;
  t[55] !== P || t[56] !== F
    ? ((L = (0, H.jsx)(p.Item, {
        leftIcon: de,
        disabled: P,
        onClick: F,
        children: I,
      })),
      (t[55] = P),
      (t[56] = F),
      (t[57] = L))
    : (L = t[57]);
  let R;
  return (
    t[58] !== b ||
    t[59] !== C ||
    t[60] !== w ||
    t[61] !== T ||
    t[62] !== M ||
    t[63] !== N ||
    t[64] !== L ||
    t[65] !== E ||
    t[66] !== D ||
    t[67] !== O ||
    t[68] !== k ||
    t[69] !== A ||
    t[70] !== j
      ? ((R = (0, H.jsxs)(b, {
          align: E,
          contentMaxHeight: D,
          contentWidth: O,
          disabled: k,
          open: A,
          onOpenChange: j,
          triggerButton: C,
          children: [w, T, M, N, ue, L],
        })),
        (t[58] = b),
        (t[59] = C),
        (t[60] = w),
        (t[61] = T),
        (t[62] = M),
        (t[63] = N),
        (t[64] = L),
        (t[65] = E),
        (t[66] = D),
        (t[67] = O),
        (t[68] = k),
        (t[69] = A),
        (t[70] = j),
        (t[71] = R))
      : (R = t[71]),
    R
  );
}
var B, Ce, V, H;
function U() {
  return (U = e(() => {
    ((B = C()),
      (Ce = t(v(), 1)),
      g(),
      (V = m()),
      l(),
      b(),
      u(),
      y(),
      F(),
      w(),
      a(),
      j(),
      L(),
      (H = h()));
  }))();
}
function we(e) {
  let t = (0, ke.c)(77),
    {
      disabled: i,
      selectedRepositories: a,
      header: l,
      onChange: u,
      preferredConnectorId: ne,
      selectionMode: re,
    } = e,
    m = re === void 0 ? `multiple` : re,
    h = oe(r),
    g = ie(),
    [_, v] = (0, je.useState)(``),
    [y, b] = (0, je.useState)(null),
    [x, C] = (0, je.useState)(null),
    w;
  t[0] === _ ? (w = t[1]) : ((w = _.trim()), (t[0] = _), (t[1] = w));
  let E = pe(w, 200),
    k;
  t[2] === _ ? (k = t[3]) : ((k = _.trim()), (t[2] = _), (t[3] = k));
  let A = E !== k,
    { data: j, isError: N, isPending: P, refetch: F } = T(ue),
    I =
      j?.find((e) => {
        let { id: t, linkId: n } = e;
        return t === y?.connectorId && n === y?.linkId;
      }) ??
      j?.find((e) => e.id === ne && R(e).status === `connected`) ??
      j?.find(Oe) ??
      j?.find(De) ??
      j?.[0],
    L = I?.id ?? `connector_76869538009648d5b282a4bb21c3d157`,
    z = I?.linkId,
    { status: me, reconnect: ve } = R(I),
    xe = j?.some((e) => e.id === L && e.linkId != null && e.linkId !== z),
    B = (N && !j?.length) || me === `error`,
    Ce = me === `disabled`,
    V = me === `connected`,
    H = !i && V && z == null,
    U;
  t[4] === H ? (U = t[5]) : ((U = { enabled: H }), (t[4] = H), (t[5] = U));
  let {
      data: we,
      isError: Me,
      isPending: Ne,
    } = f(M, { connectorId: L, linkId: z }, U),
    Pe = z == null ? we : I?.link?.owner_profile?.nickname?.trim(),
    Fe = !i && V,
    Ie;
  t[6] === Fe
    ? (Ie = t[7])
    : ((Ie = { enabled: Fe }), (t[6] = Fe), (t[7] = Ie));
  let { data: G } = f(ce, { connectorId: L, linkId: z }, Ie),
    K = x?.installation ?? null;
  x != null &&
    (x.connectorId !== L || x.linkId !== z
      ? (K = null)
      : G != null &&
        (K =
          [...G.memberships, ...G.other].find((e) => {
            let { id: t } = e;
            return t === x.installation.id;
          }) ?? null),
    K ?? C(null));
  let Le = !i && !B && V,
    Re;
  t[8] === Le
    ? (Re = t[9])
    : ((Re = { enabled: Le }), (t[8] = Le), (t[9] = Re));
  let {
      data: ze,
      error: Be,
      fetchNextPage: Ve,
      hasNextPage: He,
      isError: Ue,
      isFetching: q,
      isFetchingNextPage: We,
      isFetchNextPageError: Ge,
      isPending: Ke,
      refetch: qe,
    } = f(ge, { connectorId: L, linkId: z, installation: K, query: E }, Re),
    Je = ze == null ? void 0 : (0, Ae.default)(ze.pages.flatMap(Ee), `id`),
    Ye =
      !Je?.length &&
      Be instanceof Error &&
      S(Be)?.type === `missing_github_connector_link`,
    J = V && !Ye && !B,
    Y = (e) => {
      (he({
        event: e,
        href: be({ appId: L, installUrl: null, remotePluginId: null }),
        initiator: `open_in_browser_bridge`,
        openTarget: `external-browser`,
      }),
        le(h, `none`));
    },
    Xe;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Xe = (0, W.jsx)(c, {
        id: `restricted.environmentSetup.repositoryPicker.openSettings`,
        defaultMessage: `Open GitHub settings`,
        description: `Opens the selected GitHub plugin's connection and repository access settings`,
      })),
      (t[10] = Xe))
    : (Xe = t[10]);
  let Ze;
  t[11] !== i || t[12] !== Y
    ? ((Ze = (0, W.jsx)(s, {
        color: `accent`,
        disabled: i,
        onClick: Y,
        size: `dialog`,
        children: Xe,
      })),
      (t[11] = i),
      (t[12] = Y),
      (t[13] = Ze))
    : (Ze = t[13]);
  let Qe = Ze,
    X = null,
    $e,
    et = B ? `error` : me,
    tt =
      B || Ce || (!P && (!V || Ye))
        ? (0, W.jsx)(ye, {
            connectorId: L,
            connectionMessage:
              ve || Ye
                ? (0, W.jsx)(c, {
                    id: `restricted.environmentSetup.repositoryPicker.reconnect`,
                    defaultMessage: `Reconnect GitHub to load your repositories`,
                    description: `The user's GitHub authorization needs to be renewed`,
                  })
                : (0, W.jsx)(c, {
                    id: `restricted.environmentSetup.repositoryPicker.connect`,
                    defaultMessage: `Connect GitHub to see your repositories`,
                    description: `Invites the user to connect their GitHub account before choosing repositories`,
                  }),
            connectionAction: z != null && xe && (ve || Ye) ? Qe : void 0,
            disabled: i,
            reconnect: ve || Ye,
            status: et === `connected` ? `connect` : et,
            onRetry: () => void F(),
          })
        : null;
  if (Ue && !Je?.length) {
    let e;
    (t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(c, {
          id: `restricted.environmentSetup.repositoryPicker.loadError`,
          defaultMessage: `Repositories couldn’t load`,
          description: `Error when the GitHub repository list cannot be loaded`,
        })),
        (t[14] = e))
      : (e = t[14]),
      (X = e));
    let n;
    t[15] === qe
      ? (n = t[16])
      : ((n = () => void qe()), (t[15] = qe), (t[16] = n));
    let r;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, W.jsx)(c, {
          id: `restricted.environmentSetup.repositoryPicker.retryRepositories`,
          defaultMessage: `Try again`,
          description: `Retries loading GitHub repositories`,
        })),
        (t[17] = r))
      : (r = t[17]);
    let a;
    (t[18] !== i || t[19] !== n
      ? ((a = (0, W.jsx)(s, {
          color: `accent`,
          disabled: i,
          onClick: n,
          size: `dialog`,
          children: r,
        })),
        (t[18] = i),
        (t[19] = n),
        (t[20] = a))
      : (a = t[20]),
      ($e = a));
  } else if (!A && K == null && E === `` && Je?.length === 0) {
    let e;
    (t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, W.jsx)(c, {
          id: `restricted.environmentSetup.repositoryPicker.noAccess`,
          defaultMessage: `No repositories are available to this connection`,
          description: `GitHub is connected but repository discovery returned no repositories`,
        })),
        (t[21] = e))
      : (e = t[21]),
      (X = e),
      ($e = Qe));
  }
  let nt;
  t[22] !== tt || t[23] !== $e || t[24] !== X
    ? ((nt =
        tt ??
        (X == null
          ? null
          : (0, W.jsx)(fe, {
              className: `flex-1 select-none`,
              title: null,
              description: X,
              actions: $e,
            }))),
      (t[22] = tt),
      (t[23] = $e),
      (t[24] = X),
      (t[25] = nt))
    : (nt = t[25]);
  let rt = nt,
    it;
  t[26] === g
    ? (it = t[27])
    : ((it = g.formatMessage({
        id: `restricted.environmentSetup.repositoryPicker.search`,
        defaultMessage: `Search repositories`,
        description: `Accessible label for searching repositories in the cloud environment creation dialog`,
      })),
      (t[26] = g),
      (t[27] = it));
  let at = it,
    Z = J && (z != null || !Me) && !!Pe,
    ot = P || (J && z == null && Ne),
    st;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((st = (0, W.jsx)(ee, { asset: o, className: `shrink-0` })), (t[28] = st))
    : (st = t[28]);
  let ct;
  t[29] !== ot || t[30] !== Z
    ? ((ct =
        !Z && ot
          ? (0, W.jsx)(O, {
              as: `span`,
              className: `w-64 max-w-full`,
              size: `sm`,
            })
          : null),
      (t[29] = ot),
      (t[30] = Z),
      (t[31] = ct))
    : (ct = t[31]);
  let lt;
  t[32] === j
    ? (lt = t[33])
    : ((lt = j != null && j.length > 1 ? (0, W.jsx)(ae, {}) : null),
      (t[32] = j),
      (t[33] = lt));
  let ut = (0, W.jsxs)(W.Fragment, {
      children: [
        st,
        (0, W.jsxs)(`span`, {
          id: `cloud-environment-github-account`,
          className: `flex h-5 min-w-0 items-center`,
          role: Z ? `group` : void 0,
          "aria-label": Z
            ? g.formatMessage(
                {
                  id: `restricted.environmentSetup.repositoryPicker.connection.browsingAs`,
                  defaultMessage: `Browsing GitHub as @{handle}`,
                  description: `Identifies the GitHub user signed in to the selected connection in the Cloud environment repository picker`,
                },
                { handle: Pe },
              )
            : void 0,
          children: [
            Z
              ? (0, W.jsx)(`span`, {
                  className: `truncate`,
                  children: (0, W.jsx)(c, {
                    id: `restricted.environmentSetup.repositoryPicker.connection.connectedAs`,
                    defaultMessage: `Connected to {connection} as {handle}`,
                    description: `Identifies the GitHub connection and signed-in username above the cloud environment repository picker. The connection placeholder is the provider name and handle is the exact GitHub username.`,
                    values: { connection: I?.name, handle: Pe },
                  }),
                })
              : null,
            ct,
            !Z && !ot
              ? (0, W.jsx)(`span`, {
                  className: `truncate`,
                  children:
                    I?.accountLabel ??
                    (0, W.jsx)(c, {
                      id: `restricted.environmentSetup.repositoryPicker.connection.defaultName`,
                      defaultMessage: `GitHub`,
                      description: `Default GitHub provider name shown before cloud repository connection discovery completes`,
                    }),
                })
              : null,
          ],
        }),
        lt,
      ],
    }),
    dt =
      j != null && j.length > 1
        ? (0, W.jsxs)(se, {
            align: `end`,
            contentMaxHeight: `list`,
            contentWidth: `menu`,
            disabled: i,
            triggerButton: (0, W.jsx)(s, {
              className: `max-w-full`,
              allowShrink: !0,
              "aria-describedby": Z
                ? `cloud-environment-github-account`
                : void 0,
              "aria-label": g.formatMessage(
                {
                  id: `restricted.environmentSetup.repositoryPicker.connection.selectionLabel`,
                  defaultMessage: `GitHub connection: {connection}`,
                  description: `Accessible label for choosing a connected GitHub account; connection is the selected account identity or connection name`,
                },
                { connection: I?.accountLabel ?? `` },
              ),
              color: `ghostSecondary`,
              disabled: i,
              size: `settingsAction`,
              radius: `full`,
              children: ut,
            }),
            children: [
              (0, W.jsx)(p.SectionLabel, {
                children: (0, W.jsx)(c, {
                  id: `environmentSetup.repositoryPicker.connection.menuLabel`,
                  defaultMessage: `GitHub connection`,
                  description: `Menu heading explaining that the choices are GitHub connections used to find repositories`,
                }),
              }),
              j.map((e) =>
                (0, W.jsx)(
                  p.Item,
                  {
                    RightIcon: e.id === L && e.linkId === z ? te : void 0,
                    SubText:
                      e.accountLabel === e.name
                        ? null
                        : (0, W.jsx)(W.Fragment, { children: e.name }),
                    onSelect: () => {
                      (b({ connectorId: e.id, linkId: e.linkId }),
                        (e.id !== L || e.linkId !== z) && C(null));
                    },
                    children: e.accountLabel,
                  },
                  `${e.id}:${e.linkId ?? ``}`,
                ),
              ),
            ],
          })
        : (0, W.jsx)(`div`, {
            className: `flex min-w-0 items-center gap-1 text-base text-secondary`,
            children: ut,
          }),
    ft;
  t[34] === dt
    ? (ft = t[35])
    : ((ft = (0, W.jsx)(`div`, {
        className: `flex max-w-full min-w-0 justify-center`,
        children: dt,
      })),
      (t[34] = dt),
      (t[35] = ft));
  let pt;
  t[36] !== l || t[37] !== ft
    ? ((pt = (0, W.jsxs)(`div`, {
        className: `flex flex-col items-center gap-2 text-center select-none`,
        children: [l, ft],
      })),
      (t[36] = l),
      (t[37] = ft),
      (t[38] = pt))
    : (pt = t[38]);
  let Q;
  t[39] === m
    ? (Q = t[40])
    : ((Q = (0, W.jsx)(`span`, {
        className: `min-w-0 truncate text-base font-medium select-none`,
        children:
          m === `single`
            ? (0, W.jsx)(c, {
                id: `environmentSetup.repositoryPicker.single.label`,
                defaultMessage: `Select a repository`,
                description: `Label for selecting one repository for a cloud environment`,
              })
            : (0, W.jsx)(c, {
                id: `restricted.environmentSetup.create.repositories.label`,
                defaultMessage: `Select repositories`,
                description: `Label for the repositories to include in the new cloud environment`,
              }),
      })),
      (t[39] = m),
      (t[40] = Q));
  let mt;
  t[41] !== J ||
  t[42] !== L ||
  t[43] !== P ||
  t[44] !== i ||
  t[45] !== K ||
  t[46] !== z
    ? ((mt =
        J || P
          ? (0, W.jsx)(`div`, {
              className: `max-w-1/2 min-w-0`,
              children: (0, W.jsx)(Se, {
                connectorId: L,
                disabled: i || P,
                installation: K,
                linkId: z,
                onChange: (e) =>
                  C(
                    e == null
                      ? null
                      : { connectorId: L, linkId: z, installation: e },
                  ),
              }),
            })
          : null),
      (t[41] = J),
      (t[42] = L),
      (t[43] = P),
      (t[44] = i),
      (t[45] = K),
      (t[46] = z),
      (t[47] = mt))
    : (mt = t[47]);
  let ht;
  t[48] !== Q || t[49] !== mt
    ? ((ht = (0, W.jsxs)(`div`, {
        className: `flex min-w-0 items-center justify-between gap-4`,
        children: [Q, mt],
      })),
      (t[48] = Q),
      (t[49] = mt),
      (t[50] = ht))
    : (ht = t[50]);
  let gt;
  t[51] !== J ||
  t[52] !== tt ||
  t[53] !== X ||
  t[54] !== g ||
  t[55] !== A ||
  t[56] !== _ ||
  t[57] !== q ||
  t[58] !== at
    ? ((gt =
        tt == null && (X == null || J)
          ? (0, W.jsx)(de, {
              id: `cloud-environment-repository-search`,
              className: `min-w-0 shrink-0`,
              autoFocus: !0,
              variant: `toolbar`,
              label: at,
              onSearchQueryChange: v,
              placeholder: g.formatMessage({
                id: `restricted.environmentSetup.repositoryPicker.search.placeholder`,
                defaultMessage: `Search`,
                description: `Placeholder for searching repositories in the cloud environment creation dialog`,
              }),
              searchQuery: _,
              trailingControl:
                _.trim() !== `` && (q || A)
                  ? (0, W.jsx)(n, { className: `icon-2xs` })
                  : void 0,
            })
          : null),
      (t[51] = J),
      (t[52] = tt),
      (t[53] = X),
      (t[54] = g),
      (t[55] = A),
      (t[56] = _),
      (t[57] = q),
      (t[58] = at),
      (t[59] = gt))
    : (gt = t[59]);
  let _t =
      rt ??
      (0, W.jsxs)(`div`, {
        className: `h-60 shrink-0 overflow-y-auto border-x border-b border-default border-x-transparent`,
        children: [
          N
            ? (0, W.jsx)(s, {
                color: `ghostActive`,
                onClick: () => void F(),
                children: (0, W.jsx)(c, {
                  id: `restricted.environmentSetup.repositoryPicker.connections.retry`,
                  defaultMessage: `Retry loading GitHub connections`,
                  description: `Retries loading GitHub connections for the Cloud v2 repository picker`,
                }),
              })
            : null,
          A || Ke
            ? (0, W.jsxs)(`div`, {
                role: `status`,
                className: `select-none`,
                children: [
                  (0, W.jsx)(`div`, {
                    className: `sr-only`,
                    children: (0, W.jsx)(c, {
                      id: `restricted.environmentSetup.repositoryPicker.repositories.loading`,
                      defaultMessage: `Loading repositories…`,
                      description: `Loading state while fetching repositories for the Cloud v2 repository picker`,
                    }),
                  }),
                  [`w-24`, `w-32`, `w-28`, `w-36`, `w-20`, `w-16`].map(Te),
                ],
              })
            : null,
          Ue && !Ge
            ? (0, W.jsx)(s, {
                color: `ghostActive`,
                onClick: () => void qe(),
                children: (0, W.jsx)(c, {
                  id: `restricted.environmentSetup.repositoryPicker.repositories.retry`,
                  defaultMessage: `Retry loading repositories`,
                  description: `Retries a failed GitHub repository page or search in the Cloud v2 repository picker`,
                }),
              })
            : null,
          !A && !Ue && Je?.length === 0
            ? (0, W.jsx)(D, {
                layout: `settings-row`,
                children:
                  E === ``
                    ? (0, W.jsx)(c, {
                        id: `restricted.environmentSetup.repositoryPicker.repositories.empty`,
                        defaultMessage: `No repositories found`,
                        description: `Empty state when no repositories match the Cloud v2 repository picker search`,
                      })
                    : (0, W.jsx)(c, {
                        id: `restricted.environmentSetup.repositoryPicker.noMatches`,
                        defaultMessage: `No repositories match “{query}”`,
                        description: `No repositories match the user's search text`,
                        values: { query: E },
                      }),
              })
            : null,
          A
            ? null
            : Je?.map((e) => {
                let t = { connectorId: _e(e.id) ?? L, repository: e },
                  n = (0, W.jsxs)(`span`, {
                    className: `truncate`,
                    children: [
                      (0, W.jsx)(`span`, {
                        className: `text-secondary`,
                        children: e.repository_full_name.slice(
                          0,
                          e.repository_full_name.lastIndexOf(`/`) + 1,
                        ),
                      }),
                      e.repository_full_name.slice(
                        e.repository_full_name.lastIndexOf(`/`) + 1,
                      ),
                    ],
                  });
                return m === `single`
                  ? (0, W.jsx)(
                      s,
                      {
                        className: `w-full gap-3 rounded-lg px-3 py-2 text-start text-base hover:bg-primary-ghost-hover`,
                        disabled: i,
                        unstyled: !0,
                        onClick: () => u([t]),
                        type: `button`,
                        children: n,
                      },
                      e.id,
                    )
                  : (0, W.jsxs)(
                      `label`,
                      {
                        className: `flex cursor-interaction items-center gap-3 rounded-lg px-3 py-2 text-base select-none hover:bg-primary-ghost-hover`,
                        htmlFor: `cloud-environment-repository-${e.id}`,
                        children: [
                          (0, W.jsx)(`span`, {
                            className: `relative flex`,
                            children: (0, W.jsx)(d, {
                              variant: `secondary`,
                              checked: a.some((t) => t.repository.id === e.id),
                              disabled: i,
                              id: `cloud-environment-repository-${e.id}`,
                              onCheckedChange: (n) => {
                                u(
                                  n
                                    ? [...a, t]
                                    : a.filter((t) => t.repository.id !== e.id),
                                );
                              },
                            }),
                          }),
                          n,
                        ],
                      },
                      e.id,
                    );
              }),
          !A && (He || Ge) && (!Ue || Ge)
            ? (0, W.jsx)(D, {
                layout: `settings-row`,
                children: (0, W.jsxs)(s, {
                  color: `secondary`,
                  disabled: i || q,
                  loading: We,
                  size: `dialog`,
                  onClick: () => void Ve(),
                  children: [
                    We &&
                      (0, W.jsx)(c, {
                        id: `restricted.environmentSetup.repositoryPicker.repositories.loadingMore`,
                        defaultMessage: `Loading more…`,
                        description: `Button label while loading another page of GitHub repositories in the cloud environment setup dialog`,
                      }),
                    !We &&
                      Ge &&
                      (0, W.jsx)(c, {
                        id: `restricted.environmentSetup.repositoryPicker.repositories.retry`,
                        defaultMessage: `Retry loading repositories`,
                        description: `Retries a failed GitHub repository page or search in the Cloud v2 repository picker`,
                      }),
                    !We &&
                      !Ge &&
                      (0, W.jsx)(c, {
                        id: `restricted.environmentSetup.repositoryPicker.repositories.loadMore`,
                        defaultMessage: `Load more repositories`,
                        description: `Loads another page of GitHub repositories in the Cloud v2 repository picker`,
                      }),
                  ],
                }),
              })
            : null,
        ],
      }),
    vt;
  t[60] !== J ||
  t[61] !== L ||
  t[62] !== i ||
  t[63] !== K ||
  t[64] !== G?.app_installation_url ||
  t[65] !== Y ||
  t[66] !== q ||
  t[67] !== h
    ? ((vt = J
        ? (0, W.jsxs)(`div`, {
            className: `flex items-center justify-between gap-2 text-sm text-secondary`,
            children: [
              (0, W.jsx)(s, {
                color: `ghostMuted`,
                size: `inline`,
                type: `button`,
                disabled: i,
                onClick: (e) => {
                  let t =
                    K?.html_url ??
                    G?.app_installation_url ??
                    (L === `connector_76869538009648d5b282a4bb21c3d157`
                      ? `https://github.com/apps/chatgpt-codex-connector/installations/select_target`
                      : null);
                  if (t == null) {
                    Y(e);
                    return;
                  }
                  (he({
                    event: e,
                    href: t,
                    initiator: `open_in_browser_bridge`,
                    openTarget: `external-browser`,
                  }),
                    le(h, `none`));
                },
                children: (0, W.jsx)(c, {
                  id: `environmentSetup.repositoryPicker.configureAccess`,
                  defaultMessage: `Missing a repository? Configure access`,
                  description: `Opens GitHub repository permissions for the selected organization, or installation setup when browsing all repositories`,
                }),
              }),
              (0, W.jsx)(s, {
                color: `ghostMuted`,
                size: `inline`,
                type: `button`,
                disabled: i || q,
                onClick: () => void le(h),
                children: (0, W.jsx)(c, {
                  id: `environmentSetup.repositoryPicker.refresh`,
                  defaultMessage: `Refresh`,
                  description: `Reloads GitHub connections, organizations, and repositories after repository access changes`,
                }),
              }),
            ],
          })
        : null),
      (t[60] = J),
      (t[61] = L),
      (t[62] = i),
      (t[63] = K),
      (t[64] = G?.app_installation_url),
      (t[65] = Y),
      (t[66] = q),
      (t[67] = h),
      (t[68] = vt))
    : (vt = t[68]);
  let $;
  t[69] !== ht || t[70] !== gt || t[71] !== _t || t[72] !== vt
    ? (($ = (0, W.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col gap-2`,
        children: [ht, gt, _t, vt],
      })),
      (t[69] = ht),
      (t[70] = gt),
      (t[71] = _t),
      (t[72] = vt),
      (t[73] = $))
    : ($ = t[73]);
  let yt;
  return (
    t[74] !== pt || t[75] !== $
      ? ((yt = (0, W.jsxs)(`div`, {
          className: `flex min-h-0 flex-col gap-8`,
          children: [pt, $],
        })),
        (t[74] = pt),
        (t[75] = $),
        (t[76] = yt))
      : (yt = t[76]),
    yt
  );
}
function Te(e) {
  return (0, W.jsxs)(
    `div`,
    {
      "aria-hidden": !0,
      className: `flex h-10 items-center gap-3 px-3`,
      children: [
        (0, W.jsx)(`div`, {
          className: `size-4 shrink-0`,
          children: (0, W.jsx)(O, { size: `fill` }),
        }),
        (0, W.jsx)(O, { className: e, size: `sm` }),
      ],
    },
    e,
  );
}
function Ee(e) {
  return e.repositories;
}
function De(e) {
  let { status: t } = e;
  return t !== `DISABLED_BY_ADMIN`;
}
function Oe(e) {
  return R(e).status === `connected`;
}
var ke, Ae, je, W;
function Me() {
  return (Me = e(() => {
    ((ke = C()),
      re(),
      (Ae = t(v(), 1)),
      g(),
      (je = m()),
      l(),
      b(),
      u(),
      E(),
      y(),
      F(),
      ne(),
      w(),
      P(),
      A(),
      I(),
      me(),
      i(),
      xe(),
      a(),
      k(),
      j(),
      _(),
      N(),
      L(),
      z(),
      ve(),
      U(),
      (W = h()));
  }))();
}
export { Me as n, we as t };
//# sourceMappingURL=repository-picker-47b96b9a556b.js.map
