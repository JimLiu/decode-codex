import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $ft as n,
  ADt as r,
  Am as i,
  B8 as a,
  FE as o,
  FG as s,
  GJt as c,
  Gq as l,
  HMt as u,
  IE as d,
  J7 as f,
  JC as p,
  JGt as m,
  K6 as h,
  KF as g,
  KJt as _,
  ME as v,
  MKt as y,
  NE as b,
  Nin as x,
  Oin as S,
  PE as C,
  PG as w,
  QT as T,
  Rin as ee,
  UPt as E,
  Uq as D,
  VV as O,
  WF as k,
  WMt as A,
  XT as j,
  Y5t as M,
  YC as N,
  YPt as te,
  YV as P,
  ZRt as F,
  _7t as I,
  _E as L,
  a3 as R,
  a6 as z,
  bR as B,
  cC as V,
  cfn as H,
  dYt as U,
  d_ as ne,
  eln as W,
  ept as G,
  f7t as K,
  f_ as q,
  hE as re,
  i3 as J,
  i6 as ie,
  jm as Y,
  kDt as X,
  lS as ae,
  m7t as Z,
  mv as oe,
  n7t as Q,
  oC as se,
  pC as ce,
  pv as le,
  sfn as ue,
  t7t as de,
  uS as fe,
  uYt as pe,
  vV as me,
  vtt as he,
  y7t as ge,
  z8 as _e,
  zDt as ve,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as ye,
  A$t as be,
  B0t as xe,
  J6 as Se,
  QJ as Ce,
  ZJ as we,
  bHt as Te,
  bLt as Ee,
  k$t as De,
  ps as Oe,
  q0t as ke,
  q6 as Ae,
  rIt as je,
  xHt as Me,
  yLt as Ne,
} from "./app-initial-69cd8dbddec5.js";
import { n as Pe, t as Fe } from "./toolbar-breadcrumb-fa1d5e0274d8.js";
import {
  r as Ie,
  t as Le,
} from "./workspace-plugin-permissions-e9e7b942befd.js";
import { n as Re, t as ze } from "./prepare-plugin-creator-ec2aedd5c693.js";
function Be(e) {
  let t = (0, We.c)(82),
    n = ee(),
    r = de(`/settings/plugins-settings`);
  if (e.mode === `manage`) {
    let r = e.marketplaceUpgradeAction,
      a;
    t[0] === e.onExitManageMode
      ? (a = t[1])
      : ((a =
          e.onExitManageMode == null
            ? []
            : [
                {
                  id: `plugins`,
                  label: (0, $.jsx)(x, {
                    id: `skills.appsPage.breadcrumb.root`,
                    defaultMessage: `Plugins`,
                    description: `Breadcrumb root label for the manage mode header on the Skills & Apps page`,
                  }),
                  to: `/plugins`,
                  onClick: (t) => Oe(t, e.onExitManageMode),
                },
              ]),
        (t[0] = e.onExitManageMode),
        (t[1] = a));
    let s;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(x, {
          id: `skills.appsPage.breadcrumb.manage`,
          defaultMessage: `Manage`,
          description: `Breadcrumb label for manage mode on the Skills & Apps page`,
        })),
        (t[2] = s))
      : (s = t[2]);
    let c;
    t[3] === a
      ? (c = t[4])
      : ((c = (0, $.jsx)(Fe, { ancestors: a, current: s })),
        (t[3] = a),
        (t[4] = c));
    let l = e.hostSelector,
      u = e.searchInput,
      d;
    t[5] !== e.canCreatePlugin ||
    t[6] !== e.canCreateSkill ||
    t[7] !== e.isCreatingPlugin ||
    t[8] !== e.isPluginCreatorDisabledByAdmin ||
    t[9] !== e.isWorkspacePluginUseDenied ||
    t[10] !== e.onCreatePlugin ||
    t[11] !== e.onCreateSkill ||
    t[12] !== e.recordSkillAction
      ? ((d = (0, $.jsx)(Ve, {
          mode: `manage`,
          canCreatePlugin: e.canCreatePlugin,
          canCreateSkill: e.canCreateSkill,
          isCreatingPlugin: e.isCreatingPlugin,
          isPluginCreatorDisabledByAdmin: e.isPluginCreatorDisabledByAdmin,
          isWorkspacePluginUseDenied: e.isWorkspacePluginUseDenied,
          recordSkillAction: e.recordSkillAction,
          onCreatePlugin: e.onCreatePlugin,
          onCreateSkill: e.onCreateSkill,
        })),
        (t[5] = e.canCreatePlugin),
        (t[6] = e.canCreateSkill),
        (t[7] = e.isCreatingPlugin),
        (t[8] = e.isPluginCreatorDisabledByAdmin),
        (t[9] = e.isWorkspacePluginUseDenied),
        (t[10] = e.onCreatePlugin),
        (t[11] = e.onCreateSkill),
        (t[12] = e.recordSkillAction),
        (t[13] = d))
      : (d = t[13]);
    let f;
    t[14] === n
      ? (f = t[15])
      : ((f = n.formatMessage({
          id: `skills.appsPage.actionsMenu`,
          defaultMessage: `Page actions`,
          description: `Aria label for the actions dropdown trigger in the Skills & Apps page header`,
        })),
        (t[14] = n),
        (t[15] = f));
    let p;
    t[16] === f
      ? (p = t[17])
      : ((p = (0, $.jsx)(i, {
          pill: !0,
          label: f,
          className: `hidden md:inline-flex`,
          iconSize: `lg`,
        })),
        (t[16] = f),
        (t[17] = p));
    let m = e.isRefreshingPage ? o : Ne,
      h;
    t[18] === e
      ? (h = t[19])
      : ((h = (t) => {
          (t.preventDefault(), e.onRefreshPage());
        }),
        (t[18] = e),
        (t[19] = h));
    let g;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = (0, $.jsx)(x, {
          id: `skills.page.refreshSkills`,
          defaultMessage: `Refresh`,
          description: `Button label for reloading skills list`,
        })),
        (t[20] = g))
      : (g = t[20]);
    let _;
    t[21] !== e.isRefreshDisabled || t[22] !== m || t[23] !== h
      ? ((_ = (0, $.jsx)(V.Item, {
          LeftIcon: m,
          leftIconClassName: `icon-sm`,
          disabled: e.isRefreshDisabled,
          onSelect: h,
          children: g,
        })),
        (t[21] = e.isRefreshDisabled),
        (t[22] = m),
        (t[23] = h),
        (t[24] = _))
      : (_ = t[24]);
    let v;
    t[25] !== n || t[26] !== r
      ? ((v = r
          ? (0, $.jsx)(V.Item, {
              LeftIcon: r.isUpgrading ? o : ne,
              leftIconClassName: `icon-sm`,
              disabled: r.disabled,
              onSelect: r.onUpgrade,
              tooltipText: n.formatMessage({
                id: `skills.appsPage.marketplace.upgradeAll.tooltip`,
                defaultMessage: `Upgrade all marketplaces`,
                description: `Tooltip for the Marketplace page action that upgrades all configured marketplaces`,
              }),
              children: (0, $.jsx)(x, {
                id: `skills.appsPage.marketplace.upgradeAll`,
                defaultMessage: `Upgrade`,
                description: `Dropdown item label for upgrading all configured marketplaces`,
              }),
            })
          : null),
        (t[25] = n),
        (t[26] = r),
        (t[27] = v))
      : (v = t[27]);
    let y;
    t[28] !== _ || t[29] !== v || t[30] !== p
      ? ((y = (0, $.jsxs)(se, {
          align: `end`,
          contentWidth: `icon`,
          triggerButton: p,
          children: [_, v],
        })),
        (t[28] = _),
        (t[29] = v),
        (t[30] = p),
        (t[31] = y))
      : (y = t[31]);
    let b;
    t[32] !== e.hostSelector ||
    t[33] !== e.searchInput ||
    t[34] !== y ||
    t[35] !== d
      ? ((b = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 items-center gap-2`,
          children: [l, u, d, y],
        })),
        (t[32] = e.hostSelector),
        (t[33] = e.searchInput),
        (t[34] = y),
        (t[35] = d),
        (t[36] = b))
      : (b = t[36]);
    let S;
    return (
      t[37] !== b || t[38] !== c
        ? ((S = (0, $.jsxs)(Te.HeaderToolbar, { children: [c, b] })),
          (t[37] = b),
          (t[38] = c),
          (t[39] = S))
        : (S = t[39]),
      S
    );
  }
  let s;
  t[40] === n
    ? (s = t[41])
    : ((s = n.formatMessage({
        id: `skills.appsPage.managePlugins`,
        defaultMessage: `Manage`,
        description: `Label for managing plugins from the Skills & Apps page header`,
      })),
      (t[40] = n),
      (t[41] = s));
  let c = s,
    l = e.showRefreshAction !== !1,
    u = e.breadcrumb ?? e.navigation,
    d;
  t[42] !== e.isRefreshDisabled ||
  t[43] !== e.isRefreshingPage ||
  t[44] !== e.needsSkillsRefresh ||
  t[45] !== e.onRefreshPage ||
  t[46] !== l
    ? ((d =
        l && e.needsSkillsRefresh
          ? (0, $.jsxs)(v, {
              radius: `full`,
              color: `ghost`,
              size: `toolbar`,
              className: `hidden shrink-0 md:inline-flex`,
              disabled: e.isRefreshDisabled,
              onClick: e.onRefreshPage,
              children: [
                e.isRefreshingPage
                  ? (0, $.jsx)(o, { className: `icon-xs text-info` })
                  : (0, $.jsx)(`span`, {
                      className: `icon-xs relative scale-50`,
                      children: (0, $.jsx)(`span`, {
                        className: `absolute inset-0 rounded-full`,
                        style: { backgroundColor: `var(--color-text-info)` },
                      }),
                    }),
                (0, $.jsx)(x, {
                  id: `skills.page.refreshSkillsToUseNew`,
                  defaultMessage: `Refresh to use new skill(s)`,
                  description: `Button label shown when newly installed skills require a refresh before they can be used in the composer`,
                }),
              ],
            })
          : null),
      (t[42] = e.isRefreshDisabled),
      (t[43] = e.isRefreshingPage),
      (t[44] = e.needsSkillsRefresh),
      (t[45] = e.onRefreshPage),
      (t[46] = l),
      (t[47] = d))
    : (d = t[47]);
  let f;
  t[48] !== n ||
  t[49] !== e.isRefreshDisabled ||
  t[50] !== e.isRefreshingPage ||
  t[51] !== e.onRefreshPage ||
  t[52] !== l
    ? ((f = l
        ? (0, $.jsx)(j, {
            tooltipContent: (0, $.jsx)(x, {
              id: `skills.page.refreshSkills`,
              defaultMessage: `Refresh`,
              description: `Button label for reloading skills list`,
            }),
            children: (0, $.jsx)(v, {
              radius: `full`,
              "aria-label": n.formatMessage({
                id: `skills.page.refreshSkills`,
                defaultMessage: `Refresh`,
                description: `Button label for reloading skills list`,
              }),
              color: `ghost`,
              size: `toolbar`,
              className: `hidden md:inline-flex`,
              disabled: e.isRefreshDisabled,
              uniform: !0,
              onClick: e.onRefreshPage,
              children: e.isRefreshingPage
                ? (0, $.jsx)(o, { className: `icon-sm` })
                : (0, $.jsx)(re, { icon: { 16: J, 20: R } }),
            }),
          })
        : null),
      (t[48] = n),
      (t[49] = e.isRefreshDisabled),
      (t[50] = e.isRefreshingPage),
      (t[51] = e.onRefreshPage),
      (t[52] = l),
      (t[53] = f))
    : (f = t[53]);
  let p;
  t[54] !== r || t[55] !== c || t[56] !== e.onManage
    ? ((p =
        e.onManage == null
          ? null
          : (0, $.jsx)(j, {
              tooltipContent: c,
              children: (0, $.jsx)(b, {
                radius: `full`,
                href: r,
                "aria-label": c,
                color: `ghost`,
                size: `toolbar`,
                uniform: !0,
                onClick: (t) => Oe(t, e.onManage),
                children: (0, $.jsx)(re, { icon: { 16: _e, 20: a } }),
              }),
            })),
      (t[54] = r),
      (t[55] = c),
      (t[56] = e.onManage),
      (t[57] = p))
    : (p = t[57]);
  let m;
  t[58] !== e.canCreatePlugin ||
  t[59] !== e.canCreateSkill ||
  t[60] !== e.currentBrowseTab ||
  t[61] !== e.hostedCreateAction ||
  t[62] !== e.isCreatingPlugin ||
  t[63] !== e.isPluginCreatorDisabledByAdmin ||
  t[64] !== e.isWorkspacePluginUseDenied ||
  t[65] !== e.onAddMarketplace ||
  t[66] !== e.onCreatePlugin ||
  t[67] !== e.onCreateSkill ||
  t[68] !== e.recordSkillAction
    ? ((m = (0, $.jsx)(Ve, {
        mode: `browse`,
        canCreatePlugin: e.canCreatePlugin,
        canCreateSkill: e.canCreateSkill,
        isCreatingPlugin: e.isCreatingPlugin,
        isPluginCreatorDisabledByAdmin: e.isPluginCreatorDisabledByAdmin,
        isWorkspacePluginUseDenied: e.isWorkspacePluginUseDenied,
        currentBrowseTab: e.currentBrowseTab,
        hostedCreateAction: e.hostedCreateAction,
        recordSkillAction: e.recordSkillAction,
        onAddMarketplace: e.onAddMarketplace,
        onCreatePlugin: e.onCreatePlugin,
        onCreateSkill: e.onCreateSkill,
      })),
      (t[58] = e.canCreatePlugin),
      (t[59] = e.canCreateSkill),
      (t[60] = e.currentBrowseTab),
      (t[61] = e.hostedCreateAction),
      (t[62] = e.isCreatingPlugin),
      (t[63] = e.isPluginCreatorDisabledByAdmin),
      (t[64] = e.isWorkspacePluginUseDenied),
      (t[65] = e.onAddMarketplace),
      (t[66] = e.onCreatePlugin),
      (t[67] = e.onCreateSkill),
      (t[68] = e.recordSkillAction),
      (t[69] = m))
    : (m = t[69]);
  let h;
  t[70] !== e.hostSelector ||
  t[71] !== d ||
  t[72] !== f ||
  t[73] !== p ||
  t[74] !== m
    ? ((h = (0, $.jsxs)(`div`, {
        className: `ms-auto flex min-w-0 items-center justify-end gap-2`,
        children: [d, e.hostSelector, f, p, m],
      })),
      (t[70] = e.hostSelector),
      (t[71] = d),
      (t[72] = f),
      (t[73] = p),
      (t[74] = m),
      (t[75] = h))
    : (h = t[75]);
  let g;
  t[76] !== u || t[77] !== h
    ? ((g = (0, $.jsxs)($.Fragment, { children: [u, h] })),
      (t[76] = u),
      (t[77] = h),
      (t[78] = g))
    : (g = t[78]);
  let _ = g,
    y;
  return (
    t[79] !== _ || t[80] !== e.inline
      ? ((y = e.inline
          ? (0, $.jsx)(`div`, {
              className: `flex min-w-0 items-center justify-end gap-2`,
              children: _,
            })
          : (0, $.jsx)(Te.HeaderToolbar, { children: _ })),
        (t[79] = _),
        (t[80] = e.inline),
        (t[81] = y))
      : (y = t[81]),
    y
  );
}
function Ve(e) {
  let t = (0, We.c)(70),
    {
      canCreatePlugin: n,
      canCreateSkill: r,
      isPluginCreatorDisabledByAdmin: i,
      isWorkspacePluginUseDenied: a,
      currentBrowseTab: o,
      hostedCreateAction: s,
      isCreatingPlugin: c,
      mode: l,
      onAddMarketplace: u,
      onAddMcpServer: d,
      onCreatePlugin: m,
      onCreateSkill: _,
      recordSkillAction: y,
    } = e,
    b = c !== void 0 && c,
    S = ee(),
    C = ge(g),
    w = l === `browse` && C,
    T = !n,
    E;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, $.jsx)(x, {
        id: `skills.appsPage.createPlugin`,
        defaultMessage: `Create plugin`,
        description: `Label for creating a new plugin on the Skills & Apps page`,
      })),
      (t[0] = E))
    : (E = t[0]);
  let D;
  t[1] !== n || t[2] !== i
    ? ((D =
        !n && i
          ? (0, $.jsx)(x, {
              id: `plugins.create.creatorDisabledByAdmin`,
              defaultMessage: `You do not have permission to create a plugin via conversation. Contact your admin to enable Plugin Creator`,
              description: `Tooltip for the disabled Create plugin menu item when the workspace administrator has disabled Plugin Creator. Explains why conversation-based plugin creation is unavailable and who can enable it. No placeholders.`,
            })
          : void 0),
      (t[1] = n),
      (t[2] = i),
      (t[3] = D))
    : (D = t[3]);
  let O;
  t[4] !== m || t[5] !== T || t[6] !== D
    ? ((O = {
        disabled: T,
        Icon: ae,
        id: `plugin`,
        label: E,
        onSelect: m,
        tooltipText: D,
      }),
      (t[4] = m),
      (t[5] = T),
      (t[6] = D),
      (t[7] = O))
    : (O = t[7]);
  let k = O,
    A = !r,
    M;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, $.jsx)(x, {
        id: `skills.appsPage.createSkill`,
        defaultMessage: `Create skill`,
        description: `Label for creating a new skill on the Skills & Apps page`,
      })),
      (t[8] = M))
    : (M = t[8]);
  let N;
  t[9] !== _ || t[10] !== A
    ? ((N = { disabled: A, Icon: p, id: `skill`, label: M, onSelect: _ }),
      (t[9] = _),
      (t[10] = A),
      (t[11] = N))
    : (N = t[11]);
  let te = l === `browse` && o === `skills` ? N : k,
    P;
  if (
    t[12] !== o ||
    t[13] !== s ||
    t[14] !== l ||
    t[15] !== u ||
    t[16] !== d ||
    t[17] !== te
  ) {
    if (((P = [te]), u != null && (l === `manage` || o === `plugins`))) {
      let e;
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(x, {
            id: `skills.appsPage.addMarketplace`,
            defaultMessage: `Add a marketplace`,
            description: `Label for adding a plugin marketplace on the Skills & Apps page`,
          })),
          (t[19] = e))
        : (e = t[19]);
      let n;
      (t[20] === u
        ? (n = t[21])
        : ((n = {
            disabled: !1,
            Icon: we,
            id: `marketplace`,
            label: e,
            onSelect: u,
          }),
          (t[20] = u),
          (t[21] = n)),
        P.push(n));
    }
    if (l === `browse` && o === `plugins`) {
      if (s?.canUploadArchive) {
        let e;
        t[22] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `plugins.create.uploadArchiveAction`,
              defaultMessage: `Upload plugin archive`,
              description: `Open the hosted plugin archive upload dialog`,
            })),
            (t[22] = e))
          : (e = t[22]);
        let n;
        (t[23] === s
          ? (n = t[24])
          : ((n = {
              disabled: !1,
              Icon: h,
              id: `archive`,
              label: e,
              onSelect: () => s.onCreate(`archive`),
            }),
            (t[23] = s),
            (t[24] = n)),
          P.push(n));
      }
      if (s?.canCreateMcpApp) {
        let e;
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(x, {
              id: `plugins.create.mcpApp`,
              defaultMessage: `Create MCP App`,
              description: `Open the hosted MCP app creation form`,
            })),
            (t[25] = e))
          : (e = t[25]);
        let n;
        (t[26] === s
          ? (n = t[27])
          : ((n = {
              disabled: !1,
              Icon: De,
              id: `hosted-mcp`,
              label: e,
              onSelect: () => s.onCreate(`mcp`),
            }),
            (t[26] = s),
            (t[27] = n)),
          P.push(n));
      }
    }
    if (l === `manage` && d != null) {
      let e;
      t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(x, {
            id: `settings.mcp.addServerFromPluginsMenu`,
            defaultMessage: `Add MCP server`,
            description: `Menu item for adding an MCP server from the Plugins settings Add dropdown`,
          })),
          (t[28] = e))
        : (e = t[28]);
      let n;
      (t[29] === d
        ? (n = t[30])
        : ((n = { disabled: !1, Icon: De, id: `mcp`, label: e, onSelect: d }),
          (t[29] = d),
          (t[30] = n)),
        P.push(n));
    }
    ((t[12] = o),
      (t[13] = s),
      (t[14] = l),
      (t[15] = u),
      (t[16] = d),
      (t[17] = te),
      (t[18] = P));
  } else P = t[18];
  let F = l === `browse` && o === `skills`,
    I = P.every(Ue);
  if (!b && F && I && y == null) {
    let e;
    return (
      t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)($.Fragment, {})), (t[31] = e))
        : (e = t[31]),
      e
    );
  }
  let L = !b && !F && I && y?.disabled !== !1,
    R = P.length === 1 && y == null ? P[0] : void 0,
    B;
  t[32] === S
    ? (B = t[33])
    : ((B = S.formatMessage({
        id: `skills.appsPage.add`,
        defaultMessage: `Add`,
        description: `Label for adding plugins, marketplaces, or skills from the Skills & Apps page`,
      })),
      (t[32] = S),
      (t[33] = B));
  let H = B,
    U = L || void 0,
    ne = R?.onSelect,
    W = w ? `browser:max-md:hidden` : void 0,
    G;
  t[34] !== H || t[35] !== W
    ? ((G = (0, $.jsx)(`span`, { className: W, children: H })),
      (t[34] = H),
      (t[35] = W),
      (t[36] = G))
    : (G = t[36]);
  let K;
  t[37] !== w || t[38] !== b || t[39] !== R
    ? ((K =
        !b && R == null
          ? (0, $.jsx)(re, {
              className: w ? `browser:max-md:hidden` : void 0,
              "aria-hidden": !1,
              icon: { 16: ie, 20: z },
            })
          : null),
      (t[37] = w),
      (t[38] = b),
      (t[39] = R),
      (t[40] = K))
    : (K = t[40]);
  let q;
  t[41] !== w || t[42] !== b
    ? ((q =
        w && !b
          ? (0, $.jsx)(f, { className: `hidden browser:max-md:block` })
          : null),
      (t[41] = w),
      (t[42] = b),
      (t[43] = q))
    : (q = t[43]);
  let J;
  t[44] !== H ||
  t[45] !== w ||
  t[46] !== L ||
  t[47] !== b ||
  t[48] !== U ||
  t[49] !== ne ||
  t[50] !== G ||
  t[51] !== K ||
  t[52] !== q
    ? ((J = (0, $.jsxs)(v, {
        radius: `full`,
        "aria-label": H,
        "aria-busy": b,
        "aria-hidden": U,
        color: `primary`,
        disabled: L,
        loading: b,
        size: `toolbar`,
        uniformAtMobile: w,
        onClick: ne,
        children: [G, K, q],
      })),
      (t[44] = H),
      (t[45] = w),
      (t[46] = L),
      (t[47] = b),
      (t[48] = U),
      (t[49] = ne),
      (t[50] = G),
      (t[51] = K),
      (t[52] = q),
      (t[53] = J))
    : (J = t[53]);
  let Y = J;
  if (L) {
    let e;
    if (a) {
      let n;
      (t[54] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(x, {
            id: `plugins.create.addDisabledByWorkspaceUsePermission`,
            defaultMessage: `You don’t have permission to use plugins. Contact your workspace admin.`,
            description: `Tooltip for the disabled Add button when the user lacks workspace permission to use plugins and no other creation action is available. Explains the permission restriction and directs the user to their workspace admin. No placeholders.`,
          })),
          (t[54] = n))
        : (n = t[54]),
        (e = n));
    } else if (i) {
      let n;
      (t[55] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsx)(x, {
            id: `plugins.create.addDisabledByAdmin`,
            defaultMessage: `You do not have permission to add plugins. Contact your admin to enable Plugin Creator or plugin uploads`,
            description: `Tooltip for the disabled Add button when all plugin creation actions are unavailable and the workspace administrator has disabled Plugin Creator. Asks the user to contact their admin to enable conversational creation or archive uploads. No placeholders.`,
          })),
          (t[55] = n))
        : (n = t[55]),
        (e = n));
    }
    let n;
    t[56] !== Y || t[57] !== H
      ? ((n = (0, $.jsx)(`span`, {
          className: `inline-flex`,
          "aria-disabled": `true`,
          "aria-label": H,
          role: `button`,
          tabIndex: 0,
          children: Y,
        })),
        (t[56] = Y),
        (t[57] = H),
        (t[58] = n))
      : (n = t[58]);
    let r;
    return (
      t[59] !== n || t[60] !== e
        ? ((r = (0, $.jsx)(j, { tooltipContent: e, children: n })),
          (t[59] = n),
          (t[60] = e),
          (t[61] = r))
        : (r = t[61]),
      r
    );
  }
  if (b || R != null) return Y;
  let X;
  t[62] === P ? (X = t[63]) : ((X = P.map(He)), (t[62] = P), (t[63] = X));
  let Z;
  t[64] === y
    ? (Z = t[65])
    : ((Z =
        y == null
          ? null
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)(V.Separator, {}),
                (0, $.jsx)(V.Item, {
                  leftIconAsset: oe,
                  disabled: y.disabled,
                  onSelect: y.onSelect,
                  children: (0, $.jsx)(x, {
                    id: `skills.appsPage.recordSkill`,
                    defaultMessage: `Record a skill`,
                    description: `Label for recording a workflow and turning it into a skill on the Skills & Apps page`,
                  }),
                }),
              ],
            })),
      (t[64] = y),
      (t[65] = Z));
  let Q;
  return (
    t[66] !== Y || t[67] !== X || t[68] !== Z
      ? ((Q = (0, $.jsxs)(se, {
          align: `end`,
          contentWidth: `icon`,
          triggerButton: Y,
          children: [X, Z],
        })),
        (t[66] = Y),
        (t[67] = X),
        (t[68] = Z),
        (t[69] = Q))
      : (Q = t[69]),
    Q
  );
}
function He(e) {
  return (0, $.jsx)(
    V.Item,
    {
      LeftIcon: e.Icon,
      disabled: e.disabled,
      focusableWhenDisabled: e.tooltipText != null,
      onSelect: e.onSelect,
      tooltipText: e.tooltipText,
      children: e.label,
    },
    e.id,
  );
}
function Ue(e) {
  return e.disabled;
}
var We, $;
function Ge() {
  return (Ge = e(() => {
    ((We = ue()),
      le(),
      K(),
      S(),
      M(),
      Me(),
      C(),
      ce(),
      he(),
      Y(),
      d(),
      L(),
      Pe(),
      T(),
      fe(),
      q(),
      be(),
      Ce(),
      Ee(),
      N(),
      k(),
      ($ = W()));
  }))();
}
function Ke(e) {
  let n = (0, qe.c)(32),
    {
      canCreatePlugin: r,
      children: i,
      getConversation: a,
      hostId: o,
      logSkillCreationEvent: u,
    } = e,
    d = u === void 0 || u,
    f = Z(c),
    p = ee(),
    h = Q(),
    { accountId: g, userId: _ } = s(),
    v = ge(G),
    y = A(`1663164947`),
    b = r && y && g != null && g === v,
    x = b ? g : null,
    S;
  n[0] === x
    ? (S = n[1])
    : ((S = Ae(`connector_openai_plugin_creator`, x)), (n[0] = x), (n[1] = S));
  let { data: C } = U(S),
    w =
      b &&
      C?.plugin_id != null &&
      C.plugin?.installation_policy !== `NOT_AVAILABLE` &&
      C.plugin?.disabled_reason == null &&
      C.plugin?.status !== `DISABLED_BY_ADMIN`,
    T =
      b &&
      (C?.plugin?.disabled_reason === `disabled_by_admin` ||
        (C?.plugin?.disabled_reason == null &&
          C?.plugin?.status === `DISABLED_BY_ADMIN`)),
    E = ge(O),
    [D, k] = (0, Je.useState)(null),
    j = je(),
    M;
  n[2] === D
    ? (M = n[3])
    : ((M = () => () => D?.abort()), (n[2] = D), (n[3] = M));
  let N = C?.plugin_id,
    P;
  (n[4] !== g ||
  n[5] !== w ||
  n[6] !== o ||
  n[7] !== h.key ||
  n[8] !== D ||
  n[9] !== v ||
  n[10] !== N ||
  n[11] !== _
    ? ((P = [g, _, v, h.key, o, w, N, D]),
      (n[4] = g),
      (n[5] = w),
      (n[6] = o),
      (n[7] = h.key),
      (n[8] = D),
      (n[9] = v),
      (n[10] = N),
      (n[11] = _),
      (n[12] = P))
    : (P = n[12]),
    (0, Je.useEffect)(M, P));
  let F;
  n[13] !== E ||
  n[14] !== w ||
  n[15] !== C ||
  n[16] !== a ||
  n[17] !== o ||
  n[18] !== p ||
  n[19] !== d ||
  n[20] !== D ||
  n[21] !== f ||
  n[22] !== j
    ? ((F = () => {
        if (!w || C?.plugin_id == null || !E || D != null) return;
        let e = a();
        if (e == null) return;
        let n = {
            ...e,
            prefillPrompt: p.formatMessage(
              {
                id: `plugins.create.withCreatorPrompt`,
                defaultMessage: `{pluginCreator} help me create a plugin`,
                description: `Editable, unsent prompt in a new task, Work, or Chat conversation after the user selects Create plugin in the Plugins Add menu. The pluginCreator placeholder is the Plugin Creator mention chip; preserve it. The user can describe their plugin before sending.`,
              },
              { pluginCreator: l(`@Plugin Creator`, me(C.plugin_id)) },
            ),
          },
          r = new AbortController();
        (k(r),
          d && t(f, m, {}),
          Re(f, r.signal, {
            hostId: o,
            postInstallComposerPrefill: n.prefillPrompt,
            postInstallNewConversation: {
              activeProject: n.activeProject,
              codexAppMode: n.codexAppMode,
              onNavigate: n.onNavigate,
              startInSidebar: n.startInSidebar,
              signal: r.signal,
            },
          })
            .then((e) => {
              e?.setupStarted ||
                (k(null), !(e == null || r.signal.aborted) && j(n));
            })
            .catch(() => {
              (k(null),
                r.signal.aborted ||
                  f.get(te).danger(
                    p.formatMessage({
                      id: `plugins.create.creatorSetupFailed`,
                      defaultMessage: `Couldn’t set up Plugin Creator. Try again`,
                      description: `Error shown after Create plugin in the Plugins Add menu cannot prepare Plugin Creator or its app connection. No task has been opened; the user can retry the menu action. No placeholders.`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `plugins.create.creatorSetupFailed`,
                      },
                    },
                  ));
            }));
      }),
      (n[13] = E),
      (n[14] = w),
      (n[15] = C),
      (n[16] = a),
      (n[17] = o),
      (n[18] = p),
      (n[19] = d),
      (n[20] = D),
      (n[21] = f),
      (n[22] = j),
      (n[23] = F))
    : (F = n[23]);
  let I = F,
    L = w && E && D == null,
    R = D != null,
    z;
  n[24] !== i || n[25] !== I || n[26] !== T || n[27] !== L || n[28] !== R
    ? ((z = i({
        canCreatePlugin: L,
        isCreatingPlugin: R,
        isPluginCreatorDisabledByAdmin: T,
        onCreatePlugin: I,
      })),
      (n[24] = i),
      (n[25] = I),
      (n[26] = T),
      (n[27] = L),
      (n[28] = R),
      (n[29] = z))
    : (z = n[29]);
  let B;
  return (
    n[30] === z
      ? (B = n[31])
      : ((B = (0, Ye.jsx)(Ye.Fragment, { children: z })),
        (n[30] = z),
        (n[31] = B)),
    B
  );
}
var qe, Je, Ye;
function Xe() {
  return (Xe = e(() => {
    ((qe = ue()),
      y(),
      pe(),
      K(),
      (Je = H()),
      S(),
      M(),
      n(),
      w(),
      B(),
      D(),
      E(),
      ye(),
      P(),
      ze(),
      Se(),
      F(),
      _(),
      u(),
      (Ye = W()));
  }))();
}
function Ze(e) {
  let t = (0, $e.c)(16),
    {
      children: n,
      currentBrowseTab: r,
      enabled: i,
      logSkillCreationEvent: a,
      mode: o,
      onNavigate: l,
    } = e,
    u = i === void 0 || i,
    d = Z(c),
    { accountId: f } = s(),
    p;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = { preview: !1 }), (t[0] = p))
    : (p = t[0]);
  let { data: m } = ke(void 0, p),
    h = f != null && m?.id === f,
    g = m?.structure === `workspace`,
    _ = Ie(m, A(`1355972088`)),
    { data: v } = I(X, f ?? ``, { enabled: h && g && _ }),
    y = Le(m, _, v?.permissions),
    b = u && h && (!g || y),
    x = h && g && v != null && !y,
    S;
  t[1] !== l || t[2] !== d
    ? ((S = () => ({
        activeProject: null,
        codexAppMode: d.get(ve).status === `allowed` ? `work` : `chat`,
        startInSidebar: !0,
        onNavigate: l,
      })),
      (t[1] = l),
      (t[2] = d),
      (t[3] = S))
    : (S = t[3]);
  let C;
  t[4] !== n ||
  t[5] !== r ||
  t[6] !== h ||
  t[7] !== g ||
  t[8] !== x ||
  t[9] !== o
    ? ((C = (e) => {
        let t = {
          ...e,
          isPluginCreatorDisabledByAdmin:
            h && g && e.isPluginCreatorDisabledByAdmin,
          isWorkspacePluginUseDenied: x,
          canCreateSkill: !1,
          onCreateSkill: Qe,
          recordSkillAction: void 0,
        };
        return n == null
          ? (0, et.jsx)(Ve, { mode: o, currentBrowseTab: r, ...t })
          : n(t);
      }),
      (t[4] = n),
      (t[5] = r),
      (t[6] = h),
      (t[7] = g),
      (t[8] = x),
      (t[9] = o),
      (t[10] = C))
    : (C = t[10]);
  let w;
  return (
    t[11] !== b || t[12] !== a || t[13] !== S || t[14] !== C
      ? ((w = (0, et.jsx)(Ke, {
          canCreatePlugin: b,
          logSkillCreationEvent: a,
          getConversation: S,
          children: C,
        })),
        (t[11] = b),
        (t[12] = a),
        (t[13] = S),
        (t[14] = C),
        (t[15] = w))
      : (w = t[15]),
    w
  );
}
function Qe() {}
var $e, et;
function tt() {
  return (tt = e(() => {
    (($e = ue()), K(), r(), w(), xe(), _(), Ge(), u(), Xe(), (et = W()));
  }))();
}
export { Ve as a, Xe as i, tt as n, Be as o, Ke as r, Ge as s, Ze as t };
//# sourceMappingURL=hosted-plugin-creation-actions-49881e8cf4b3.js.map
