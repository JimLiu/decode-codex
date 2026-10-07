import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  C2 as n,
  D2 as r,
  Din as i,
  GJt as a,
  Hcn as o,
  Hst as s,
  KJt as c,
  LE as l,
  ME as u,
  MS as d,
  N5t as f,
  NS as p,
  Nin as m,
  Oin as h,
  PE as g,
  QT as _,
  RE as v,
  Rin as y,
  Ucn as b,
  Ust as x,
  XT as S,
  ZRt as C,
  cfn as w,
  eln as T,
  f3t as E,
  f7t as D,
  gC as O,
  m7t as ee,
  mC as te,
  sfn as k,
  t8t as A,
  v5t as j,
  vYt as M,
} from "./app-shared-122c56612a72.js";
import {
  Ejn as ne,
  Ir as N,
  OLt as re,
  Tjn as ie,
  Vjn as P,
  XFt as F,
  YFt as ae,
  _i as oe,
  c$t as se,
  gi as I,
  kLt as L,
  l$t as R,
  na as z,
  ra as B,
  vi as ce,
  yi as V,
  zr as H,
} from "./app-initial-69cd8dbddec5.js";
import { a as U, i as W, o as le, r as ue } from "./app-card-ca8ce62b82f2.js";
function de(e) {
  let r = (0, K.c)(99),
    {
      app: i,
      appRestriction: o,
      errorMessage: c,
      events: d,
      isConfigPending: f,
      isLoading: p,
      onOpenChange: h,
      onSetAppEnabled: g,
      showEnableToggle: _,
      onTryInChat: v,
      tools: b,
      updatingAppId: x,
    } = e,
    S = o === void 0 ? null : o,
    C = f !== void 0 && f,
    w = _ === void 0 || _,
    T = ee(a),
    E = y(),
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z;
  if (
    r[0] !== i ||
    r[1] !== S ||
    r[2] !== d ||
    r[3] !== E ||
    r[4] !== C ||
    r[5] !== h ||
    r[6] !== g ||
    r[7] !== v ||
    r[8] !== T ||
    r[9] !== w ||
    r[10] !== b ||
    r[11] !== x
  ) {
    z = ge(b);
    let e, a, o, c, f;
    if (
      r[25] !== i ||
      r[26] !== S ||
      r[27] !== d ||
      r[28] !== E ||
      r[29] !== C ||
      r[30] !== g ||
      r[31] !== w ||
      r[32] !== x
    ) {
      let t = i == null ? null : n(i),
        s = x === i?.id,
        l = s || S?.isUserEditable === !1 || C,
        u = i?.isEnabled === !0 && S == null;
      a = i?.isAccessible === !0 && u && !C;
      let p = u ? X.disableApp : X.enableApp;
      if (((e = null), C)) {
        let t;
        (r[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, J.jsx)(m, { ...X.loadingProjectSettings })), (r[41] = t))
          : (t = r[41]),
          (e = t));
      } else if (S?.isUserEditable === !1) {
        let t;
        (r[42] === S
          ? (t = r[43])
          : ((t = (0, J.jsx)(ue, { restriction: S, surface: `dialog` })),
            (r[42] = S),
            (r[43] = t)),
          (e = t));
      } else if (S == null && i?.isAccessible === !0 && i.isEnabled === !1) {
        let t;
        (r[44] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, J.jsx)(m, { ...X.unattributedDisablement })), (r[44] = t))
          : (t = r[44]),
          (e = t));
      }
      let h;
      (r[45] !== i?.description || r[46] !== d || r[47] !== E
        ? ((h =
            i?.description ??
            E.formatMessage(d.length > 0 ? X.subtitleWithEvents : X.subtitle)),
          (r[45] = i?.description),
          (r[46] = d),
          (r[47] = E),
          (r[48] = h))
        : (h = r[48]),
        (c = h));
      let _ = i?.name ?? ``,
        v;
      r[49] !== i || r[50] !== u
        ? ((v =
            i != null && i.isAccessible && !u
              ? (0, J.jsx)(ae, {
                  variant: `outline`,
                  children: (0, J.jsx)(m, { ...X.disabledBadge }),
                })
              : null),
          (r[49] = i),
          (r[50] = u),
          (r[51] = v))
        : (v = r[51]);
      let y;
      (r[52] !== _ || r[53] !== v
        ? ((y = (0, J.jsx)(ce, { kind: `App`, title: _, badge: v })),
          (r[52] = _),
          (r[53] = v),
          (r[54] = y))
        : (y = r[54]),
        (f = y));
      let b;
      (r[55] !== i ||
      r[56] !== e ||
      r[57] !== E ||
      r[58] !== u ||
      r[59] !== l ||
      r[60] !== s ||
      r[61] !== g ||
      r[62] !== w ||
      r[63] !== p
        ? ((b =
            i != null && w && (i.isAccessible || !i.isEnabled || s)
              ? (0, J.jsx)(`div`, {
                  className: `flex items-center`,
                  children: (0, J.jsx)(W, {
                    "data-state": u ? `checked` : `unchecked`,
                    isControlDisabled: l,
                    isExplanationFocusable: e != null,
                    tooltipContent: e ?? (0, J.jsx)(m, { ...p }),
                    children: (0, J.jsx)(te, {
                      className: `h-token-button-composer`,
                      checked: u,
                      disabled: l,
                      ariaLabel: E.formatMessage(p),
                      onChange: (e) => {
                        g({ appId: i.id, enabled: e });
                      },
                    }),
                  }),
                })
              : null),
          (r[55] = i),
          (r[56] = e),
          (r[57] = E),
          (r[58] = u),
          (r[59] = l),
          (r[60] = s),
          (r[61] = g),
          (r[62] = w),
          (r[63] = p),
          (r[64] = b))
        : (b = r[64]),
        (o = b),
        (D = pe),
        (F = `wide`),
        (I =
          i == null
            ? null
            : (0, J.jsx)(re, {
                alt: i.name,
                className: `icon-md`,
                logoUrl: i.logoUrl,
                logoDarkUrl: i.logoUrlDark,
                fallback:
                  t == null
                    ? (0, J.jsx)(se, { className: `icon-sm text-secondary` })
                    : (0, q.createElement)(t),
              })),
        (r[25] = i),
        (r[26] = S),
        (r[27] = d),
        (r[28] = E),
        (r[29] = C),
        (r[30] = g),
        (r[31] = w),
        (r[32] = x),
        (r[33] = D),
        (r[34] = e),
        (r[35] = a),
        (r[36] = o),
        (r[37] = c),
        (r[38] = F),
        (r[39] = I),
        (r[40] = f));
    } else
      ((D = r[33]),
        (e = r[34]),
        (a = r[35]),
        (o = r[36]),
        (c = r[37]),
        (F = r[38]),
        (I = r[39]),
        (f = r[40]));
    ((L = f),
      (R = i?.name),
      (O = o),
      (k = c),
      (A = i != null),
      (j = h),
      r[65] !== i ||
      r[66] !== e ||
      r[67] !== S?.isUserEditable ||
      r[68] !== a ||
      r[69] !== E ||
      r[70] !== v ||
      r[71] !== T
        ? ((M =
            i == null
              ? null
              : (0, J.jsx)(`div`, {
                  className: `flex w-full items-center justify-end gap-2`,
                  children: (0, J.jsx)(W, {
                    isControlDisabled: !a,
                    isExplanationFocusable:
                      e != null || S?.isUserEditable === !0,
                    tooltipContent: a
                      ? null
                      : (e ??
                        (0, J.jsx)(m, {
                          id: `skills.appsPage.toolsDialog.tryInChatDisabled`,
                          defaultMessage: `Enable and connect this app to try it now`,
                          description: `Tooltip shown when the selected app cannot be used in task yet`,
                        })),
                    children: (0, J.jsxs)(u, {
                      "aria-label": E.formatMessage({
                        id: `skills.appsPage.toolsDialog.tryInChat`,
                        defaultMessage: `Try now`,
                        description: `Footer action label to start a task with the selected app`,
                      }),
                      color: `primary`,
                      size: `toolbar`,
                      disabled: !a,
                      onClick: () => {
                        a &&
                          (t(T, ie, {
                            name: ne.CHATGPT_APP_CLICK_TARGET_START_CHAT,
                            connectorId: i.id,
                          }),
                          v(i));
                      },
                      children: [
                        (0, J.jsx)(l, { "aria-hidden": !1, asset: s }),
                        (0, J.jsx)(m, {
                          id: `skills.appsPage.toolsDialog.tryInChat`,
                          defaultMessage: `Try now`,
                          description: `Footer action label to start a task with the selected app`,
                        }),
                      ],
                    }),
                  }),
                })),
          (r[65] = i),
          (r[66] = e),
          (r[67] = S?.isUserEditable),
          (r[68] = a),
          (r[69] = E),
          (r[70] = v),
          (r[71] = T),
          (r[72] = M))
        : (M = r[72]),
      (P = `flex h-full min-h-0 flex-col`),
      (N =
        i != null && b.length > 0
          ? (0, J.jsx)(`div`, {
              className: `shrink-0 text-base text-secondary`,
              children: (0, J.jsx)(m, {
                id: `skills.appsPage.toolsDialog.summary`,
                defaultMessage: `The {appName} app contains {totalActions} tools ({actionTypes})`,
                description: `Summary shown above the app tool sections in the app tools dialog. Terminology update: 'tool(s)' replaces 'action(s)' for callable app capabilities. Preserve the existing translation where appropriate, changing the term and any required grammar; meaning and placeholders are unchanged.`,
                values: {
                  appName: i.name,
                  totalActions: b.length,
                  actionTypes: z.map(fe).join(`, `),
                },
              }),
            })
          : null),
      (r[0] = i),
      (r[1] = S),
      (r[2] = d),
      (r[3] = E),
      (r[4] = C),
      (r[5] = h),
      (r[6] = g),
      (r[7] = v),
      (r[8] = T),
      (r[9] = w),
      (r[10] = b),
      (r[11] = x),
      (r[12] = D),
      (r[13] = O),
      (r[14] = k),
      (r[15] = A),
      (r[16] = j),
      (r[17] = M),
      (r[18] = N),
      (r[19] = P),
      (r[20] = F),
      (r[21] = I),
      (r[22] = L),
      (r[23] = R),
      (r[24] = z));
  } else
    ((D = r[12]),
      (O = r[13]),
      (k = r[14]),
      (A = r[15]),
      (j = r[16]),
      (M = r[17]),
      (N = r[18]),
      (P = r[19]),
      (F = r[20]),
      (I = r[21]),
      (L = r[22]),
      (R = r[23]),
      (z = r[24]));
  let B;
  r[73] === N
    ? (B = r[74])
    : ((B = (0, J.jsx)(J.Fragment, { children: N })), (r[73] = N), (r[74] = B));
  let V;
  r[75] !== i ||
  r[76] !== S ||
  r[77] !== c ||
  r[78] !== d ||
  r[79] !== p ||
  r[80] !== z ||
  r[81] !== b
    ? ((V = (0, J.jsx)(oe, {
        className: `flex-1`,
        surfaceClassName: `bg-transparent`,
        children: p
          ? (0, J.jsx)(`div`, {
              className: `flex h-full min-h-32 items-center justify-center text-base text-secondary`,
              children: (0, J.jsx)(m, {
                id: `skills.appsPage.toolsDialog.loading`,
                defaultMessage: `Loading tools…`,
                description: `Loading label in the app tools dialog`,
              }),
            })
          : c == null
            ? b.length === 0 && d.length === 0
              ? (0, J.jsx)(`div`, {
                  className: `flex h-full min-h-32 items-center justify-center text-base text-secondary`,
                  children: (0, J.jsx)(m, {
                    id: `skills.appsPage.toolsDialog.empty`,
                    defaultMessage: `No tools available for this app.`,
                    description: `Empty state when no tools are available for the selected app`,
                  }),
                })
              : (0, J.jsx)(me, {
                  appId: i?.id ?? null,
                  events: d,
                  isAppDisabledWithoutRestriction:
                    i?.isAccessible === !0 && i.isEnabled === !1 && S == null,
                  toolSections: z,
                })
            : (0, J.jsx)(`div`, {
                className: `flex h-full min-h-32 items-center justify-center text-base text-secondary`,
                children: (0, J.jsxs)(`div`, {
                  children: [
                    (0, J.jsx)(`div`, {
                      children: (0, J.jsx)(m, {
                        id: `skills.appsPage.toolsDialog.error`,
                        defaultMessage: `Unable to load tools for this app.`,
                        description: `Error state shown when connector actions could not be loaded for the selected app`,
                      }),
                    }),
                    (0, J.jsx)(`div`, { children: c }),
                  ],
                }),
              }),
      })),
      (r[75] = i),
      (r[76] = S),
      (r[77] = c),
      (r[78] = d),
      (r[79] = p),
      (r[80] = z),
      (r[81] = b),
      (r[82] = V))
    : (V = r[82]);
  let H;
  r[83] !== B || r[84] !== V || r[85] !== P
    ? ((H = (0, J.jsxs)(`div`, { className: P, children: [B, V] })),
      (r[83] = B),
      (r[84] = V),
      (r[85] = P),
      (r[86] = H))
    : (H = r[86]);
  let U;
  return (
    r[87] !== D ||
    r[88] !== O ||
    r[89] !== k ||
    r[90] !== A ||
    r[91] !== j ||
    r[92] !== M ||
    r[93] !== H ||
    r[94] !== F ||
    r[95] !== I ||
    r[96] !== L ||
    r[97] !== R
      ? ((U = (0, J.jsx)(D, {
          size: F,
          icon: I,
          title: L,
          titleText: R,
          headerActions: O,
          description: k,
          isOpen: A,
          onOpenChange: j,
          footer: M,
          children: H,
        })),
        (r[87] = D),
        (r[88] = O),
        (r[89] = k),
        (r[90] = A),
        (r[91] = j),
        (r[92] = M),
        (r[93] = H),
        (r[94] = F),
        (r[95] = I),
        (r[96] = L),
        (r[97] = R),
        (r[98] = U))
      : (U = r[98]),
    U
  );
}
function fe(e) {
  return `${e.tools.length} ${e.title.toLowerCase()}`;
}
function pe(e) {
  let t = (0, K.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, J.jsxs)(J.Fragment, {
          children: [
            null,
            (0, J.jsx)(J.Fragment, { children: (0, J.jsx)(I, { ...e }) }),
          ],
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function me(e) {
  let t = (0, K.c)(16),
    {
      appId: n,
      events: r,
      isAppDisabledWithoutRestriction: i,
      toolSections: a,
    } = e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = {}), (t[0] = s))
    : (s = t[0]);
  let [c, l] = (0, q.useState)(s),
    u;
  if (t[1] !== n || t[2] !== c || t[3] !== i || t[4] !== a) {
    let e;
    (t[6] !== n || t[7] !== c || t[8] !== i
      ? ((e = (e) => {
          let t = c[e.title] === !0;
          return (0, J.jsxs)(
            `div`,
            {
              className: `border-b border-border/70 last:border-b-0`,
              children: [
                (0, J.jsxs)(`button`, {
                  type: `button`,
                  className: `sticky top-0 z-10 flex w-full items-center justify-between bg-surface-secondary p-2.5 text-start text-base text-default`,
                  "aria-expanded": !t,
                  onClick: () => {
                    l((n) => ({ ...n, [e.title]: !t }));
                  },
                  children: [
                    (0, J.jsxs)(`span`, {
                      children: [
                        e.title,
                        (0, J.jsx)(`span`, {
                          className: `ms-2 text-tertiary`,
                          children: e.tools.length,
                        }),
                      ],
                    }),
                    (0, J.jsx)(d, {
                      className: t
                        ? `icon-xs shrink-0 -rotate-90 text-tertiary transition-transform`
                        : `icon-xs shrink-0 text-tertiary transition-transform`,
                    }),
                  ],
                }),
                t
                  ? null
                  : (0, J.jsx)(`div`, {
                      className: `divide-y divide-border/70`,
                      children: e.tools.map((e) =>
                        (0, J.jsxs)(
                          `div`,
                          {
                            className: o(
                              `grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-x-3 p-2.5`,
                              (e.disabledReason === `disabled_by_admin` ||
                                e.configRestriction != null ||
                                e.isEnabled === !1) &&
                                `opacity-60`,
                            ),
                            children: [
                              (0, J.jsxs)(`div`, {
                                className: `min-w-0 text-default`,
                                children: [
                                  (0, J.jsx)(G, { name: e.name }),
                                  (0, J.jsx)(U, {
                                    appId: n,
                                    isAppDisabledWithoutRestriction: i,
                                    tool: e,
                                  }),
                                ],
                              }),
                              (0, J.jsx)(`div`, {
                                className: `text-base text-secondary`,
                                children: (0, J.jsx)(H, {
                                  className: `text-base`,
                                  components: { a: Y },
                                  cwd: null,
                                  children: e.description,
                                }),
                              }),
                            ],
                          },
                          e.name,
                        ),
                      ),
                    }),
              ],
            },
            e.title,
          );
        }),
        (t[6] = n),
        (t[7] = c),
        (t[8] = i),
        (t[9] = e))
      : (e = t[9]),
      (u = a.map(e)),
      (t[1] = n),
      (t[2] = c),
      (t[3] = i),
      (t[4] = a),
      (t[5] = u));
  } else u = t[5];
  let f;
  t[10] !== r || t[11] !== a.length
    ? ((f =
        r.length > 0
          ? (0, J.jsxs)(`div`, {
              className: o(`border-b border-border/70`, a.length > 0 && `mt-4`),
              children: [
                (0, J.jsx)(`div`, {
                  className: `bg-surface-secondary p-2.5 text-base text-default`,
                  children: (0, J.jsx)(m, {
                    id: `skills.appsPage.toolsDialog.events`,
                    defaultMessage: `Events`,
                    description: `Heading for the events listed in the app tools dialog`,
                  }),
                }),
                (0, J.jsx)(`div`, {
                  className: `divide-y divide-border/70`,
                  children: r.map(he),
                }),
              ],
            })
          : null),
      (t[10] = r),
      (t[11] = a.length),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== u || t[14] !== f
      ? ((p = (0, J.jsxs)(`div`, {
          className: `flex flex-col`,
          children: [u, f],
        })),
        (t[13] = u),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
function he(e) {
  return (0, J.jsxs)(
    `div`,
    {
      className: `grid grid-cols-[minmax(0,220px)_minmax(0,1fr)] gap-x-3 p-2.5`,
      children: [
        (0, J.jsx)(`div`, {
          className: `min-w-0 text-default`,
          children: (0, J.jsx)(G, { name: e.name }),
        }),
        (0, J.jsx)(`div`, {
          className: `text-base text-secondary`,
          children: (0, J.jsx)(H, {
            className: `text-base`,
            components: { a: Y },
            cwd: null,
            children: e.description,
          }),
        }),
      ],
    },
    e.name,
  );
}
function G(e) {
  let t = (0, K.c)(5),
    { name: n } = e,
    r;
  t[0] === n
    ? (r = t[1])
    : ((r = (0, J.jsx)(`div`, {
        className: `truncate text-base`,
        children: n,
      })),
      (t[0] = n),
      (t[1] = r));
  let i;
  return (
    t[2] !== n || t[3] !== r
      ? ((i = (0, J.jsx)(S, {
          tooltipContent: n,
          openWhen: `trigger-overflows`,
          children: r,
        })),
        (t[2] = n),
        (t[3] = r),
        (t[4] = i))
      : (i = t[4]),
    i
  );
}
function ge(e) {
  let t = e.filter((e) => e.accessBadges.includes(`READ`));
  return [
    {
      title: `Write`,
      tools: e.filter((e) => !e.accessBadges.includes(`READ`)),
    },
    { title: `Read`, tools: t },
  ].flatMap((e) => (e.tools.length === 0 ? [] : [e]));
}
var K, q, J, Y, X;
function Z() {
  return (Z = e(() => {
    ((K = k()),
      P(),
      x(),
      b(),
      D(),
      (q = w()),
      h(),
      r(),
      L(),
      F(),
      g(),
      v(),
      O(),
      _(),
      p(),
      R(),
      N(),
      B(),
      C(),
      c(),
      V(),
      le(),
      (J = T()),
      (Y = z({
        conversationId: null,
        isBrowserEnabled: !1,
        openFileLinksInSidePanel: !1,
        openTarget: `external-browser`,
      })),
      (X = i({
        disableApp: {
          id: `skills.appsPage.toolsDialog.disableApp`,
          defaultMessage: `Disable app`,
          description: `Tooltip label for disabling an app from the app tools modal`,
        },
        enableApp: {
          id: `skills.appsPage.toolsDialog.enableApp`,
          defaultMessage: `Enable app`,
          description: `Tooltip label for enabling an app from the app tools modal`,
        },
        unattributedDisablement: {
          id: `skills.appsPage.toolsDialog.unattributedDisablement`,
          defaultMessage: `This app is disabled`,
          description: `Neutral explanation when the server disables an app without exposing the responsible configuration or actor`,
        },
        loadingProjectSettings: {
          id: `skills.appsPage.toolsDialog.loadingProjectSettings`,
          defaultMessage: `Loading project settings…`,
          description: `Tooltip shown while effective app configuration is loading`,
        },
        disabledBadge: {
          id: `skills.appsPage.toolsDialog.disabledBadge`,
          defaultMessage: `Disabled`,
          description: `Badge shown when the selected app is disabled in the app tools modal`,
        },
        subtitle: {
          id: `skills.appsPage.toolsDialog.subtitle`,
          defaultMessage: `Tools for this app`,
          description: `Fallback subtitle in the app tools dialog when the app has no description`,
        },
        subtitleWithEvents: {
          id: `skills.appsPage.toolsDialog.subtitleWithEvents`,
          defaultMessage: `Tools and events for this app`,
          description: `Fallback subtitle in the app tools dialog when the app has events and no description`,
        },
      })));
  }))();
}
function _e(e) {
  let t = A(e);
  return t == null || (!j(t) && t !== `openai-primary-runtime`)
    ? null
    : `${Q}/${e}`;
}
var Q;
function $() {
  return ($ = e(() => {
    (M(), (Q = `${new URL(f).origin}/plugins/share`));
  }))();
}
function ve({ localVersion: e, shareContext: t }) {
  return (
    e != null &&
    t?.remotePluginId != null &&
    t.remoteVersion != null &&
    E(e, t.remoteVersion) > 0
  );
}
function ye() {
  return (ye = e(() => {
    M();
  }))();
}
export { de as a, $ as i, ye as n, Z as o, _e as r, ve as t };
//# sourceMappingURL=plugin-share-version-bfb50b9d2585.js.map
