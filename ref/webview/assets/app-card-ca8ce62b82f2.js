import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BC as n,
  Bg as r,
  CW as i,
  Din as a,
  Ea as o,
  FE as s,
  FG as ee,
  FW as c,
  Fct as l,
  GJt as te,
  Gjt as u,
  Hcn as d,
  IE as f,
  KJt as p,
  LE as m,
  ME as ne,
  MG as re,
  MS as ie,
  NS as h,
  Nin as g,
  Oin as _,
  Ott as ae,
  PE as v,
  PG as oe,
  Pct as se,
  QJt as ce,
  QT as le,
  R5t as ue,
  RE as y,
  Rin as b,
  Ta as x,
  Ucn as de,
  VC as fe,
  Wjt as S,
  XT as pe,
  Y5t as C,
  YG as w,
  ZJt as me,
  ZRt as he,
  cC as T,
  cfn as E,
  dYt as ge,
  eln as D,
  f7t as O,
  gC as k,
  jG as A,
  ktt as _e,
  m7t as ve,
  mC as ye,
  oC as be,
  pC as xe,
  sfn as j,
  uYt as M,
  zg as Se,
} from "./app-shared-122c56612a72.js";
import {
  Ejn as Ce,
  Ljn as we,
  Njt as Te,
  OLt as Ee,
  Pjt as N,
  SMn as P,
  Tjn as De,
  Vjn as Oe,
  c$t as ke,
  kLt as Ae,
  l$t as F,
  ps as je,
  wMn as I,
} from "./app-initial-69cd8dbddec5.js";
import {
  r as L,
  t as R,
} from "./plugin-connected-account-links-adb50c29349b.js";
import { n as z, t as B } from "./card-tile-51d14c645725.js";
import { n as Me, t as Ne } from "./plugin-settings-url-89f796802bc8.js";
import { n as V, t as Pe } from "./card-status-indicator-c2e8133ec4fd.js";
var H, Fe;
function U() {
  return (U = e(() => {
    (E(),
      (H = D()),
      (Fe = (e) =>
        (0, H.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, H.jsx)(`path`, {
            d: `M13.3333 4.16663L6.66663 15.8333`,
            stroke: `currentColor`,
            strokeWidth: 1.33,
            strokeLinecap: `round`,
          }),
        })));
  }))();
}
function W(e) {
  let t = (0, K.c)(16),
    n,
    r,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]), (a = t[4]))
    : (({
        children: n,
        isControlDisabled: r,
        isExplanationFocusable: i,
        ...a
      } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a));
  let o = n;
  if (r && a.tooltipContent != null && a.disabled !== !0) {
    if (i) {
      let e =
          n.props.ariaLabel ??
          n.props[`aria-label`] ??
          (typeof n.props.children == `string` ? n.props.children : void 0),
        r;
      t[7] === n
        ? (r = t[8])
        : ((r = (0, q.cloneElement)(n, { "aria-hidden": !0 })),
          (t[7] = n),
          (t[8] = r));
      let i = r,
        a;
      (t[9] !== n.props.checked || t[10] !== i || t[11] !== e
        ? ((a =
            typeof n.props.checked == `boolean`
              ? (0, J.jsx)(`div`, {
                  "aria-checked": n.props.checked,
                  "aria-disabled": `true`,
                  "aria-label": e,
                  role: `switch`,
                  tabIndex: 0,
                  children: i,
                })
              : (0, J.jsx)(`div`, {
                  "aria-disabled": `true`,
                  "aria-label": e,
                  role: `button`,
                  tabIndex: 0,
                  children: i,
                })),
          (t[9] = n.props.checked),
          (t[10] = i),
          (t[11] = e),
          (t[12] = a))
        : (a = t[12]),
        (o = a));
    } else {
      let e;
      (t[5] === n
        ? (e = t[6])
        : ((e = (0, J.jsx)(`div`, { children: n })), (t[5] = n), (t[6] = e)),
        (o = e));
    }
  }
  let s;
  return (
    t[13] !== a || t[14] !== o
      ? ((s = (0, J.jsx)(pe, { ...a, cloneCustomTrigger: !0, children: o })),
        (t[13] = a),
        (t[14] = o),
        (t[15] = s))
      : (s = t[15]),
    s
  );
}
function Ie(e) {
  let t = (0, K.c)(7),
    { restriction: n, surface: r } = e,
    i = n.origin?.name;
  if (i?.type === `project`) {
    if (r === `dialog`) {
      let e;
      return (
        t[0] === n.keyPath
          ? (e = t[1])
          : ((e = (0, J.jsx)(g, {
              id: `skills.appsPage.appDisablement.projectSettingsDialog`,
              defaultMessage: `Set {keyPath} to true in this project’s config.toml to enable this app`,
              description: `App-details tooltip explaining that the app is disabled by project configuration; {keyPath} is the exact project configuration setting that must be changed`,
              values: { keyPath: n.keyPath },
            })),
            (t[0] = n.keyPath),
            (t[1] = e)),
        e
      );
    }
    let e;
    return (
      t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(g, {
            id: `skills.appsPage.appDisablement.projectSettingsCard`,
            defaultMessage: `Disabled by project settings. Update this project’s config.toml to enable this app`,
            description: `App-card tooltip explaining that project configuration disables the app and must be updated to enable it`,
          })),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  if (i?.type === `legacyManagedConfigTomlFromMdm`) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(g, {
            id: `skills.appsPage.appDisablement.legacyDeviceManagement`,
            defaultMessage: `Disabled by device management`,
            description: `App-control tooltip explaining that non-overridable device management disables the app`,
          })),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (i?.type === `legacyManagedConfigTomlFromFile`) {
    let e;
    return (
      t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(g, {
            id: `skills.appsPage.appDisablement.administratorPolicy`,
            defaultMessage: `Disabled by your administrator`,
            description: `App-control tooltip explaining that a non-overridable administrator-managed policy disables the app`,
          })),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  if (i?.type === `sessionFlags`) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsx)(g, {
            id: `skills.appsPage.appDisablement.sessionSettings`,
            defaultMessage: `Disabled by session configuration`,
            description: `App-control tooltip identifying non-overridable session configuration as the reason the app is disabled`,
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let a;
  return (
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, J.jsx)(g, {
          id: `skills.appsPage.appDisablement.otherConfiguration`,
          defaultMessage: `Disabled by configuration`,
          description: `App-control tooltip explaining that configuration disables the app when its specific source is unavailable`,
        })),
        (t[6] = a))
      : (a = t[6]),
    a
  );
}
function G(e) {
  let t = (0, K.c)(21),
    { appId: n, isAppDisabledWithoutRestriction: r, tool: i } = e;
  if (i.disabledReason === `disabled_by_admin`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, J.jsxs)(`div`, {
            className: `mt-1 flex items-center gap-1 text-xs text-secondary`,
            children: [
              (0, J.jsx)(m, {
                className: `shrink-0`,
                "aria-hidden": !1,
                asset: o,
              }),
              (0, J.jsx)(g, { ...Y.disabledByAdminTool }),
            ],
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let a = i.configRestriction;
  if (a == null || r) {
    let e;
    return (
      t[1] !== r || t[2] !== i.isEnabled
        ? ((e =
            i.isEnabled === !1 || r
              ? (0, J.jsx)(`div`, {
                  className: `mt-1 text-xs text-secondary`,
                  children: (0, J.jsx)(g, { ...Y.unavailableTool }),
                })
              : null),
          (t[1] = r),
          (t[2] = i.isEnabled),
          (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  let s = a.origin?.name,
    ee = s?.type ?? `unknown`,
    c;
  t[4] === ee
    ? (c = t[5])
    : ((c = (0, J.jsx)(g, {
        ...Y.configuredDisablementToolSource,
        values: { source: ee },
      })),
      (t[4] = ee),
      (t[5] = c));
  let l = c,
    te = a.keyPath;
  n != null &&
    (te =
      a.kind === `app`
        ? `apps.${n}.enabled`
        : `apps.${n}.tools.${i.name}.enabled`);
  let u;
  t[6] !== a.keyPath || t[7] !== a.kind
    ? ((u = { keyPath: a.keyPath, kind: a.kind }),
      (t[6] = a.keyPath),
      (t[7] = a.kind),
      (t[8] = u))
    : (u = t[8]);
  let d = u,
    f;
  if (a.isUserEditable && s != null) {
    let e;
    (t[9] !== te || t[10] !== d
      ? ((e = (0, J.jsx)(g, {
          ...Y.configuredDisablementToolRecoveryUserConfig,
          values: { ...d, keyPath: te },
        })),
        (t[9] = te),
        (t[10] = d),
        (t[11] = e))
      : (e = t[11]),
      (f = e));
  } else if (s?.type === `project`) {
    let e;
    (t[12] === d
      ? (e = t[13])
      : ((e = (0, J.jsx)(g, {
          ...Y.configuredDisablementToolRecoveryProjectConfig,
          values: d,
        })),
        (t[12] = d),
        (t[13] = e)),
      (f = e));
  } else {
    let e;
    return (
      t[14] === l
        ? (e = t[15])
        : ((e = (0, J.jsx)(`div`, {
            className: `mt-1 text-xs text-secondary`,
            children: l,
          })),
          (t[14] = l),
          (t[15] = e)),
      e
    );
  }
  let p;
  t[16] === l
    ? (p = t[17])
    : ((p = (0, J.jsx)(`button`, {
        type: `button`,
        className: `mt-1 block text-start text-xs text-secondary`,
        children: l,
      })),
      (t[16] = l),
      (t[17] = p));
  let ne;
  return (
    t[18] !== f || t[19] !== p
      ? ((ne = (0, J.jsx)(pe, {
          delayDuration: 0,
          tooltipContent: f,
          children: p,
        })),
        (t[18] = f),
        (t[19] = p),
        (t[20] = ne))
      : (ne = t[20]),
    ne
  );
}
var K, q, J, Y;
function Le() {
  return (Le = e(() => {
    ((K = j()),
      x(),
      (q = E()),
      _(),
      y(),
      le(),
      (J = D()),
      (Y = a({
        disabledByAdminTool: {
          id: `skills.appsPage.toolsDialog.disabledByAdminTool`,
          defaultMessage: `Disabled by admin`,
          description: `Muted label shown on an app tool row when the tool is disabled by a workspace admin`,
        },
        configuredDisablementToolSource: {
          id: `skills.appsPage.toolsDialog.configuredDisablementToolSource`,
          defaultMessage: `{source, select,
      project {Disabled by project settings}
      user {Disabled by your settings}
      enterpriseManaged {Disabled by your organization}
      mdm {Disabled by device management}
      system {Disabled by system configuration}
      sessionFlags {Disabled by session configuration}
      legacyManagedConfigTomlFromFile {Disabled by your administrator}
      legacyManagedConfigTomlFromMdm {Disabled by device management}
      other {Disabled by configuration}
    }`,
          description: `Complete app-action restriction label identifying its directly observed configuration source without implying that the user can change it`,
        },
        configuredDisablementToolRecoveryUserConfig: {
          id: `skills.appsPage.toolsDialog.configuredDisablementToolRecoveryUserConfig`,
          defaultMessage: `Set {keyPath} to true in your user config.toml to enable this {kind, select, app {app} other {tool}}`,
          description: `Tooltip explaining that the user can enable a restricted app or tool by updating the specified setting in their user configuration file. Terminology update: 'tool(s)' replaces 'action(s)' for callable app capabilities. Preserve the existing translation where appropriate, changing the term and any required grammar; meaning and placeholders are unchanged.`,
        },
        configuredDisablementToolRecoveryProjectConfig: {
          id: `skills.appsPage.toolsDialog.configuredDisablementToolRecoveryProjectConfig`,
          defaultMessage: `Set {keyPath} to true in this project’s config.toml to enable this {kind, select, app {app} other {tool}}`,
          description: `Tooltip explaining that a project-restricted app or tool can be enabled by updating the specified setting in the current project’s configuration file. Terminology update: 'tool(s)' replaces 'action(s)' for callable app capabilities. Preserve the existing translation where appropriate, changing the term and any required grammar; meaning and placeholders are unchanged.`,
        },
        unavailableTool: {
          id: `skills.appsPage.toolsDialog.unavailableTool`,
          defaultMessage: `Unavailable`,
          description: `Muted label for a visible app action disabled without an identifiable configuration or workspace-admin restriction`,
        },
      })));
  }))();
}
function Re(e) {
  let n = (0, ze.c)(76),
    {
      app: a,
      children: o,
      canReconnect: c,
      disabled: l,
      hideAppConnectionDropdown: u,
      requiresReauth: d,
      remotePluginId: f,
      onInstallApp: p,
      onDisconnectApp: m,
      onOpenPluginSettingsUrl: h,
    } = e,
    _ = ve(te),
    ae = r(),
    { accountId: v, authMethod: oe, isLoading: le, userId: y } = ee(),
    b = oe === `chatgpt` || oe === `chatgptAuthTokens`,
    x;
  n[0] === a.id ? (x = n[1]) : ((x = i(a.id)), (n[0] = a.id), (n[1] = x));
  let de = !!v && !!y && a.isAccessible && (u || m != null || h != null),
    fe;
  n[2] !== x || n[3] !== de
    ? ((fe = { ...x, enabled: de, retry: !1, staleTime: S.FIVE_MINUTES }),
      (n[2] = x),
      (n[3] = de),
      (n[4] = fe))
    : (fe = n[4]);
  let { data: pe, isError: C, isFetching: me, refetch: he } = ge(fe),
    E = (le || b) && (pe == null || C),
    D;
  n[5] !== a.id || n[6] !== pe || n[7] !== E
    ? ((D = !E && w(a.id, pe)),
      (n[5] = a.id),
      (n[6] = pe),
      (n[7] = E),
      (n[8] = D))
    : (D = n[8]);
  let O = D,
    k;
  n[9] !== v || n[10] !== y
    ? ((k = P({ accountId: v, userId: y })),
      (n[9] = v),
      (n[10] = y),
      (n[11] = k))
    : (k = n[11]);
  let A = k,
    ye = m != null && a.isAccessible && !O && !!v && !!y,
    xe;
  n[12] !== A || n[13] !== ye
    ? ((xe = { ...A, staleTime: A.staleTime, enabled: ye }),
      (n[12] = A),
      (n[13] = ye),
      (n[14] = xe))
    : (xe = n[14]);
  let { data: j, isError: M, isFetching: Se, refetch: we } = ge(xe),
    Te;
  n[15] !== a.id || n[16] !== j
    ? ((Te = j != null && R(j, a.id).length > 1),
      (n[15] = a.id),
      (n[16] = j),
      (n[17] = Te))
    : (Te = n[17]);
  let Ee = le || E || me || (!O && (Te || (b && (j == null || M || Se)))),
    N;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = { enabled: !1 }), (n[18] = N))
    : (N = n[18]);
  let { isError: Oe, isFetching: ke, refetch: Ae } = re(N),
    F = (!v || !y) && Oe,
    I;
  n[19] !== a.id || n[20] !== a.installUrl || n[21] !== f
    ? ((I = Me({ appId: a.id, installUrl: a.installUrl, remotePluginId: f })),
      (n[19] = a.id),
      (n[20] = a.installUrl),
      (n[21] = f),
      (n[22] = I))
    : (I = n[22]);
  let L = I,
    z;
  n[23] !== a ||
  n[24] !== Ee ||
  n[25] !== ae ||
  n[26] !== A ||
  n[27] !== m ||
  n[28] !== _ ||
  n[29] !== b
    ? ((z = {
        mutationFn: async () => {
          if (!Ee) {
            if (
              (t(_, De, {
                name: Ce.CHATGPT_APP_CLICK_TARGET_DISCONNECT,
                connectorId: a.id,
              }),
              b)
            )
              try {
                let e = await _.queryClient.fetchQuery({ ...A, staleTime: 0 });
                if (R(e, a.id).length > 1) return;
              } catch {
                return;
              }
            ae() && (await m?.(a));
          }
        },
      }),
      (n[23] = a),
      (n[24] = Ee),
      (n[25] = ae),
      (n[26] = A),
      (n[27] = m),
      (n[28] = _),
      (n[29] = b),
      (n[30] = z))
    : (z = n[30]);
  let { isPending: B, mutate: Ne } = ce(z);
  if (u && (E || O)) return null;
  if (o != null) return o;
  let V;
  if (B) {
    let e;
    (n[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(g, {
          id: `skills.appsPage.apps.disconnecting`,
          defaultMessage: `Disconnecting…`,
          description: `Connection-menu button label while disconnecting an app and refreshing its connection state. The button is disabled until the operation finishes.`,
        })),
        (n[31] = e))
      : (e = n[31]),
      (V = e));
  } else if (d) {
    let e;
    (n[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(g, {
          id: `plugins.detail.app.reauthRequired`,
          defaultMessage: `Reconnect required`,
          description: `Short connection-menu button label for an included app on the plugin details page. The user's account is still connected, but its authorization has expired; opening the menu lets them reconnect.`,
        })),
        (n[32] = e))
      : (e = n[32]),
      (V = e));
  } else {
    let e;
    (n[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsxs)(X.Fragment, {
          children: [
            (0, X.jsx)(`span`, {
              className: `size-1.5 shrink-0 rounded-full bg-chart-green`,
            }),
            (0, X.jsx)(g, {
              id: `skills.appsPage.apps.connected`,
              defaultMessage: `Connected`,
              description: `Button label shown for an app that is connected`,
            }),
          ],
        })),
        (n[33] = e))
      : (e = n[33]),
      (V = e));
  }
  let Pe = l || B,
    H = l && !B,
    Fe = B || void 0,
    U;
  n[34] === B
    ? (U = n[35])
    : ((U = B && (0, X.jsx)(s, { className: `icon-xxs` })),
      (n[34] = B),
      (n[35] = U));
  let W;
  n[36] === V
    ? (W = n[37])
    : ((W = (0, X.jsx)(`span`, {
        className: `flex items-center gap-1.5`,
        children: V,
      })),
      (n[36] = V),
      (n[37] = W));
  let Ie;
  n[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = (0, X.jsx)(ie, {
        className: `icon-2xs shrink-0 text-codex-description`,
      })),
      (n[38] = Ie))
    : (Ie = n[38]);
  let G;
  n[39] !== H || n[40] !== Fe || n[41] !== U || n[42] !== W
    ? ((G = (0, X.jsxs)(ne, {
        className: `gap-1.5 text-sm`,
        color: `outline`,
        size: `toolbar`,
        disabled: H,
        "aria-busy": Fe,
        children: [U, W, Ie],
      })),
      (n[39] = H),
      (n[40] = Fe),
      (n[41] = U),
      (n[42] = W),
      (n[43] = G))
    : (G = n[43]);
  let K;
  n[44] !== v ||
  n[45] !== F ||
  n[46] !== ke ||
  n[47] !== C ||
  n[48] !== me ||
  n[49] !== M ||
  n[50] !== Se ||
  n[51] !== O ||
  n[52] !== m ||
  n[53] !== Ae ||
  n[54] !== he ||
  n[55] !== we ||
  n[56] !== y ||
  n[57] !== b
    ? ((K =
        b && (F || C || (!O && m != null && M))
          ? (0, X.jsx)(T.Item, {
              leftIconAsset: se,
              disabled: ke || me || Se,
              onSelect: (e) => {
                (e.preventDefault(),
                  !v || !y
                    ? Ae()
                    : Promise.all([he(), !O && m != null ? we() : void 0]));
              },
              children: (0, X.jsx)(g, {
                id: `skills.appsPage.apps.retryConnectionOptions`,
                defaultMessage: `Retry loading connection options`,
                description: `Menu action to retry loading account identity, connector capabilities, or connected accounts after a failed request. Disconnect remains unavailable until the required data is loaded.`,
              }),
            })
          : null),
      (n[44] = v),
      (n[45] = F),
      (n[46] = ke),
      (n[47] = C),
      (n[48] = me),
      (n[49] = M),
      (n[50] = Se),
      (n[51] = O),
      (n[52] = m),
      (n[53] = Ae),
      (n[54] = he),
      (n[55] = we),
      (n[56] = y),
      (n[57] = b),
      (n[58] = K))
    : (K = n[58]);
  let q;
  n[59] !== a || n[60] !== c || n[61] !== p
    ? ((q = c
        ? (0, X.jsx)(T.Item, {
            leftIconAsset: se,
            onSelect: () => {
              p(a);
            },
            children: (0, X.jsx)(g, {
              id: `skills.appsPage.apps.reconnect`,
              defaultMessage: `Reconnect`,
              description: `Menu item label for reconnecting an app`,
            }),
          })
        : null),
      (n[59] = a),
      (n[60] = c),
      (n[61] = p),
      (n[62] = q))
    : (q = n[62]);
  let J;
  n[63] !== Ne ||
  n[64] !== Ee ||
  n[65] !== O ||
  n[66] !== m ||
  n[67] !== h ||
  n[68] !== L
    ? ((J =
        m == null
          ? null
          : (0, X.jsx)(T.Item, {
              leftIconAsset: _e,
              disabled: Ee,
              tone: `danger`,
              asChild: O,
              href: O ? L : void 0,
              onSelect: O ? void 0 : () => Ne(),
              children: O
                ? (0, X.jsx)(ue, {
                    to: L,
                    onClick: (e) => je(e, () => h?.(L)),
                    children: (0, X.jsx)(g, {
                      id: `skills.appsPage.apps.disconnect`,
                      defaultMessage: `Disconnect`,
                      description: `Menu item label for disconnecting an app, or opening its account settings when it supports multiple accounts`,
                    }),
                  })
                : (0, X.jsx)(g, {
                    id: `skills.appsPage.apps.disconnect`,
                    defaultMessage: `Disconnect`,
                    description: `Menu item label for disconnecting an app, or opening its account settings when it supports multiple accounts`,
                  }),
            })),
      (n[63] = Ne),
      (n[64] = Ee),
      (n[65] = O),
      (n[66] = m),
      (n[67] = h),
      (n[68] = L),
      (n[69] = J))
    : (J = n[69]);
  let Y;
  return (
    n[70] !== Pe || n[71] !== G || n[72] !== K || n[73] !== q || n[74] !== J
      ? ((Y = (0, X.jsxs)(be, {
          align: `end`,
          contentWidth: `xs`,
          disabled: Pe,
          triggerButton: G,
          children: [K, q, J],
        })),
        (n[70] = Pe),
        (n[71] = G),
        (n[72] = K),
        (n[73] = q),
        (n[74] = J),
        (n[75] = Y))
      : (Y = n[75]),
    Y
  );
}
var ze, X;
function Be() {
  return (Be = e(() => {
    ((ze = j()),
      Oe(),
      l(),
      ae(),
      me(),
      M(),
      O(),
      _(),
      C(),
      c(),
      I(),
      oe(),
      A(),
      v(),
      xe(),
      f(),
      h(),
      L(),
      Ne(),
      he(),
      p(),
      u(),
      Se(),
      (X = D()));
  }))();
}
function Z(e) {
  let r = (0, qe.c)(88),
    {
      app: i,
      appRestriction: a,
      cardIcon: o,
      cardIconContainer: ee,
      cardIconContainerVariant: c,
      cardIconPlacement: l,
      cardDescriptionPlacement: u,
      badges: f,
      blockedStatusLabel: p,
      connectButtonImpressionSurface: m,
      connectionAction: re,
      disabledTooltip: ie,
      className: h,
      canReconnect: _,
      connectedAccountEmail: ae,
      hideAppConnectionDropdown: v,
      installBlockedReason: oe,
      installedStateAction: se,
      installActionDisabled: ce,
      installActionType: le,
      installActionLabel: ue,
      isConfigPending: y,
      isConnectionUnavailable: x,
      requiresReauth: de,
      manageAction: fe,
      remotePluginId: S,
      presentation: C,
      isConnectingApp: w,
      showInstallAction: me,
      updatingAppId: he,
      onInstallApp: T,
      onOpenAppTools: E,
      onDisconnectApp: ge,
      onOpenPluginSettingsUrl: D,
      onSetAppEnabled: O,
    } = e,
    k = a === void 0 ? null : a,
    A = ee === void 0 || ee,
    _e = _ === void 0 || _,
    be = ae === void 0 ? null : ae,
    xe = v !== void 0 && v,
    j = oe === void 0 ? null : oe,
    M = se === void 0 ? `check` : se,
    Se = ce !== void 0 && ce,
    N = le === void 0 ? `connect` : le,
    P = y !== void 0 && y,
    Oe = x !== void 0 && x,
    Ae = de !== void 0 && de,
    F = fe === void 0 ? `button` : fe,
    je = me === void 0 || me,
    I = ve(te),
    L = (0, Je.useRef)(null),
    R = b(),
    z;
  r[0] !== i || r[1] !== o
    ? ((z =
        o ??
        (0, Q.jsx)(Ee, {
          alt: i.name,
          appInfo: i,
          className: `icon-md`,
          fallback: (0, Q.jsx)(ke, { className: `icon-sm text-secondary` }),
        })),
      (r[0] = i),
      (r[1] = o),
      (r[2] = z))
    : (z = r[2]);
  let Me = z;
  if (ie != null) {
    let e;
    r[3] === i.description
      ? (e = r[4])
      : ((e = i.description ?? (0, Q.jsx)(g, { ...$.noDescription })),
        (r[3] = i.description),
        (r[4] = e));
    let t;
    return (
      r[5] !== i.name ||
      r[6] !== p ||
      r[7] !== u ||
      r[8] !== A ||
      r[9] !== c ||
      r[10] !== l ||
      r[11] !== h ||
      r[12] !== ie ||
      r[13] !== Me ||
      r[14] !== C ||
      r[15] !== e
        ? ((t = (0, Q.jsx)(B, {
            className: h,
            contentClassName: `opacity-60`,
            disabled: !0,
            icon: Me,
            iconContainer: A,
            iconContainerVariant: c,
            iconPlacement: l,
            title: i.name,
            description: e,
            descriptionClassName: `line-clamp-1`,
            descriptionPlacement: u,
            presentation: C,
            actions: p,
            actionsPlacement: `center`,
            tooltip: ie,
          })),
          (r[5] = i.name),
          (r[6] = p),
          (r[7] = u),
          (r[8] = A),
          (r[9] = c),
          (r[10] = l),
          (r[11] = h),
          (r[12] = ie),
          (r[13] = Me),
          (r[14] = C),
          (r[15] = e),
          (r[16] = t))
        : (t = r[16]),
      t
    );
  }
  let Ne;
  r[17] !== ue || r[18] !== R
    ? ((Ne = ue ?? R.formatMessage($.connectApp)),
      (r[17] = ue),
      (r[18] = R),
      (r[19] = Ne))
    : (Ne = r[19]);
  let V = Ne,
    H = i.isEnabled && k == null,
    U = i.appMetadata?.firstPartyRequiresInstall === !1,
    G = k?.isUserEditable === !1,
    K = j === `disabled-by-admin` && !i.isAccessible,
    q = he === i.id,
    J = q || G || P,
    Y = K || Oe || Se || G || P || q || (k != null && O == null),
    Le = w || q || P || Oe,
    ze = !U && xe && F === `menu` && H,
    X;
  r[20] !== i ||
  r[21] !== _e ||
  r[22] !== Le ||
  r[23] !== ge ||
  r[24] !== T ||
  r[25] !== D ||
  r[26] !== S ||
  r[27] !== Ae ||
  r[28] !== ze
    ? ((X = {
        app: i,
        canReconnect: _e,
        disabled: Le,
        hideAppConnectionDropdown: ze,
        requiresReauth: Ae,
        remotePluginId: S,
        onInstallApp: T,
        onDisconnectApp: ge,
        onOpenPluginSettingsUrl: D,
      }),
      (r[20] = i),
      (r[21] = _e),
      (r[22] = Le),
      (r[23] = ge),
      (r[24] = T),
      (r[25] = D),
      (r[26] = S),
      (r[27] = Ae),
      (r[28] = ze),
      (r[29] = X))
    : (X = r[29]);
  let Be = X,
    Z = null;
  if (Oe) {
    let e;
    (r[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(g, {
          id: `plugins.detail.app.unavailable`,
          defaultMessage: `This app is unavailable`,
          description: `Tooltip on a disabled app connection button in plugin details when the server says the app cannot be used or connected. This is a short neutral explanation for the signed-in user.`,
        })),
        (r[30] = e))
      : (e = r[30]),
      (Z = e));
  } else if (P) {
    let e;
    (r[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(g, { ...$.loadingProjectSettings })), (r[31] = e))
      : (e = r[31]),
      (Z = e));
  } else if (k?.isUserEditable === !1) {
    let e;
    (r[32] === k
      ? (e = r[33])
      : ((e = (0, Q.jsx)(Ie, { restriction: k, surface: `card` })),
        (r[32] = k),
        (r[33] = e)),
      (Z = e));
  } else if (k == null && i.isAccessible && !i.isEnabled) {
    let e;
    (r[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(g, { ...$.unattributedDisablement })), (r[34] = e))
      : (e = r[34]),
      (Z = e));
  }
  let Ye;
  r[35] !== be || r[36] !== R
    ? ((Ye = be == null ? null : R.formatMessage($.connectedTo, { email: be })),
      (r[35] = be),
      (r[36] = R),
      (r[37] = Ye))
    : (Ye = r[37]);
  let Xe = Ye,
    Ze;
  r[38] !== f || r[39] !== Xe
    ? ((Ze =
        Xe == null
          ? f
          : [
              (0, Q.jsxs)(
                `span`,
                {
                  className: `inline-flex items-center gap-1`,
                  children: [
                    f,
                    (0, Q.jsx)(pe, {
                      cloneCustomTrigger: !0,
                      tooltipContent: Xe,
                      children: (0, Q.jsx)(ne, {
                        className: `shrink-0`,
                        color: `ghostTertiary`,
                        size: `inline`,
                        "aria-label": Xe,
                        onClick: Ke,
                        children: (0, Q.jsx)(Te, { className: `icon-2xs` }),
                      }),
                    }),
                  ],
                },
                `connected-account-badge`,
              ),
            ]),
      (r[38] = f),
      (r[39] = Xe),
      (r[40] = Ze))
    : (Ze = r[40]);
  let Qe = Ze,
    $e;
  r[41] === h
    ? ($e = r[42])
    : (($e = d(`group justify-center border-none`, h)),
      (r[41] = h),
      (r[42] = $e));
  let et;
  r[43] === i.description
    ? (et = r[44])
    : ((et = i.description ?? (0, Q.jsx)(g, { ...$.noDescription })),
      (r[43] = i.description),
      (r[44] = et));
  let tt;
  r[45] !== i || r[46] !== E
    ? ((tt =
        E == null
          ? void 0
          : () => {
              E(i);
            }),
      (r[45] = i),
      (r[46] = E),
      (r[47] = tt))
    : (tt = r[47]);
  let nt;
  r[48] !== i ||
  r[49] !== Z ||
  r[50] !== k ||
  r[51] !== p ||
  r[52] !== V ||
  r[53] !== m ||
  r[54] !== re ||
  r[55] !== Be ||
  r[56] !== N ||
  r[57] !== M ||
  r[58] !== R ||
  r[59] !== P ||
  r[60] !== G ||
  r[61] !== w ||
  r[62] !== H ||
  r[63] !== U ||
  r[64] !== Y ||
  r[65] !== K ||
  r[66] !== J ||
  r[67] !== q ||
  r[68] !== F ||
  r[69] !== T ||
  r[70] !== O ||
  r[71] !== S ||
  r[72] !== I ||
  r[73] !== je
    ? ((nt =
        (i.isAccessible && !H ? void 0 : re) ??
        (K && p != null
          ? (0, Q.jsx)(`span`, {
              className: `flex h-7 w-7 shrink-0 items-center justify-center text-secondary`,
              children: p,
            })
          : i.isAccessible && M === `toggle`
            ? (0, Q.jsx)(`div`, {
                className: `flex items-center gap-2`,
                children:
                  F === `menu` && !U
                    ? (0, Q.jsx)(`div`, {
                        role: `presentation`,
                        onClick: Ge,
                        onKeyDown: We,
                        children: H
                          ? (0, Q.jsx)(Re, { ...Be })
                          : (0, Q.jsx)(W, {
                              disabled: !J,
                              isControlDisabled: J,
                              isExplanationFocusable: Z != null,
                              tooltipContent: Z,
                              children: (0, Q.jsx)(ne, {
                                "aria-label": V,
                                className: `shrink-0`,
                                color: `outline`,
                                size: `toolbar`,
                                disabled: G || P,
                                loading: q,
                                onClick: () => {
                                  O?.({ appId: i.id, enabled: !0 });
                                },
                                children: V,
                              }),
                            }),
                      })
                    : (0, Q.jsx)(W, {
                        "data-state": H ? `checked` : `unchecked`,
                        isControlDisabled: J,
                        isExplanationFocusable: Z != null,
                        tooltipContent:
                          Z ??
                          (H
                            ? (0, Q.jsx)(g, { ...$.disableToggleTooltip })
                            : (0, Q.jsx)(g, { ...$.enableToggleTooltip })),
                        onClick: Ue,
                        onKeyDown: He,
                        children: (0, Q.jsx)(ye, {
                          checked: H,
                          disabled: J,
                          onChange: (e) => {
                            O?.({ appId: i.id, enabled: e });
                          },
                          ariaLabel: R.formatMessage($.enableToggleAria),
                        }),
                      }),
              })
            : !je || (U && !i.isAccessible)
              ? null
              : (0, Q.jsx)(Re, {
                  ...Be,
                  children: i.isAccessible
                    ? (0, Q.jsx)(Pe, {
                        ariaLabel: R.formatMessage(
                          H ? $.enabledStatus : $.disabledStatus,
                        ),
                        icon: H
                          ? (0, Q.jsx)(n, { className: `icon-sm` })
                          : (0, Q.jsx)(Fe, { className: `icon-sm` }),
                      })
                    : (0, Q.jsx)(W, {
                        disabled: !K && !w && (Z == null || !Y),
                        isControlDisabled: Y,
                        isExplanationFocusable: Z != null,
                        tooltipContent: K
                          ? (0, Q.jsx)(g, {
                              id: `plugins.install.disabledByAdmin`,
                              defaultMessage: `Disabled by admin`,
                              description: `Tooltip shown when plugin install is unavailable because all included connectors are disabled by admin`,
                            })
                          : w
                            ? (0, Q.jsx)(g, { ...$.connectingApp })
                            : (Z ?? V),
                        children: (0, Q.jsx)(ne, {
                          ref: (e) => {
                            if (e == null || S == null || m == null || Y || w)
                              return;
                            let n = `${S}:${i.id}`;
                            L.current !== n &&
                              ((L.current = n),
                              t(I, we, {
                                pluginId: S,
                                connectorId: i.id,
                                surface: m,
                              }));
                          },
                          className: `shrink-0`,
                          color: `outline`,
                          size: `toolbar`,
                          disabled: Y,
                          "aria-label": w
                            ? R.formatMessage($.connectingApp)
                            : V,
                          onClick: (e) => {
                            if ((e.stopPropagation(), !Y)) {
                              if (
                                (N === `connect` &&
                                  t(I, De, {
                                    name: Ce.CHATGPT_APP_CLICK_TARGET_CONNECT,
                                    connectorId: i.id,
                                  }),
                                k == null)
                              ) {
                                T(i);
                                return;
                              }
                              O?.({ appId: i.id, enabled: !0 }).then(
                                () => T(i),
                                Ve,
                              );
                            }
                          },
                          children: w
                            ? (0, Q.jsx)(s, { className: `icon-xxs` })
                            : V,
                        }),
                      }),
                }))),
      (r[48] = i),
      (r[49] = Z),
      (r[50] = k),
      (r[51] = p),
      (r[52] = V),
      (r[53] = m),
      (r[54] = re),
      (r[55] = Be),
      (r[56] = N),
      (r[57] = M),
      (r[58] = R),
      (r[59] = P),
      (r[60] = G),
      (r[61] = w),
      (r[62] = H),
      (r[63] = U),
      (r[64] = Y),
      (r[65] = K),
      (r[66] = J),
      (r[67] = q),
      (r[68] = F),
      (r[69] = T),
      (r[70] = O),
      (r[71] = S),
      (r[72] = I),
      (r[73] = je),
      (r[74] = nt))
    : (nt = r[74]);
  let rt;
  return (
    r[75] !== i.name ||
    r[76] !== Qe ||
    r[77] !== u ||
    r[78] !== A ||
    r[79] !== c ||
    r[80] !== l ||
    r[81] !== Me ||
    r[82] !== C ||
    r[83] !== $e ||
    r[84] !== et ||
    r[85] !== tt ||
    r[86] !== nt
      ? ((rt = (0, Q.jsx)(B, {
          className: $e,
          actionsPlacement: `center`,
          iconContainer: A,
          iconContainerVariant: c,
          iconPlacement: l,
          icon: Me,
          title: i.name,
          badges: Qe,
          description: et,
          descriptionClassName: `line-clamp-1`,
          descriptionPlacement: u,
          presentation: C,
          onClick: tt,
          actions: nt,
        })),
        (r[75] = i.name),
        (r[76] = Qe),
        (r[77] = u),
        (r[78] = A),
        (r[79] = c),
        (r[80] = l),
        (r[81] = Me),
        (r[82] = C),
        (r[83] = $e),
        (r[84] = et),
        (r[85] = tt),
        (r[86] = nt),
        (r[87] = rt))
      : (rt = r[87]),
    rt
  );
}
function Ve() {}
function He(e) {
  e.stopPropagation();
}
function Ue(e) {
  e.stopPropagation();
}
function We(e) {
  e.stopPropagation();
}
function Ge(e) {
  e.stopPropagation();
}
function Ke(e) {
  e.stopPropagation();
}
var qe, Je, Q, $;
function Ye() {
  return (Ye = e(() => {
    ((qe = j()),
      Oe(),
      de(),
      O(),
      (Je = E()),
      _(),
      Ae(),
      v(),
      f(),
      k(),
      le(),
      fe(),
      F(),
      N(),
      U(),
      z(),
      he(),
      p(),
      V(),
      Le(),
      Be(),
      (Q = D()),
      ($ = a({
        noDescription: {
          id: `skills.appsPage.apps.noDescription`,
          defaultMessage: `No description`,
          description: `Fallback description for apps without description text on the Skills & Apps page`,
        },
        disableToggleTooltip: {
          id: `skills.appsPage.apps.disableToggle`,
          defaultMessage: `Disable app`,
          description: `Tooltip label for disabling an app from the Skills & Apps page`,
        },
        enableToggleTooltip: {
          id: `skills.appsPage.apps.enableToggleTooltip`,
          defaultMessage: `Enable app`,
          description: `Tooltip label for enabling an app from the Skills & Apps page`,
        },
        unattributedDisablement: {
          id: `skills.appsPage.apps.unattributedDisablement`,
          defaultMessage: `This app is disabled`,
          description: `Neutral explanation when the server disables an app without exposing the responsible configuration or actor`,
        },
        loadingProjectSettings: {
          id: `skills.appsPage.apps.loadingProjectSettings`,
          defaultMessage: `Loading project settings…`,
          description: `Tooltip shown while the active app configuration is loading`,
        },
        enableToggleAria: {
          id: `skills.appsPage.apps.enableToggle`,
          defaultMessage: `Enable app`,
          description: `Accessible label for toggling whether an installed app is enabled from the Skills & Apps page`,
        },
        connectingApp: {
          id: `skills.appsPage.apps.connecting`,
          defaultMessage: `Continue connecting app`,
          description: `Accessible label for the button shown while an app OAuth flow is still finishing on the Skills & Apps page`,
        },
        connectApp: {
          id: `skills.appsPage.apps.connect`,
          defaultMessage: `Connect`,
          description: `Button label to connect an app from the Skills & Apps page`,
        },
        enabledStatus: {
          id: `skills.appsPage.apps.enabledStatus`,
          defaultMessage: `App enabled`,
          description: `Status label for an installed app that is enabled`,
        },
        disabledStatus: {
          id: `skills.appsPage.apps.disabledStatus`,
          defaultMessage: `App disabled`,
          description: `Status label for an installed app that is disabled`,
        },
        connectedTo: {
          id: `skills.appsPage.apps.connectedTo`,
          defaultMessage: `Connected to {email}`,
          description: `Tooltip shown for an app with the connected account email`,
        },
      })));
  }))();
}
export { G as a, W as i, Ye as n, Le as o, Ie as r, Z as t };
//# sourceMappingURL=app-card-ca8ce62b82f2.js.map
