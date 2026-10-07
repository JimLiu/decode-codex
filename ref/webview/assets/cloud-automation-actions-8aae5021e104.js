import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Am as t,
  Dit as n,
  Eit as r,
  FE as i,
  Fm as a,
  GJt as o,
  Gct as s,
  IE as c,
  Im as l,
  KJt as u,
  Lm as d,
  ME as f,
  Mm as ee,
  Nin as p,
  Nm as m,
  Oin as h,
  PE as g,
  Pm as _,
  Rin as te,
  Rm as ne,
  Rtn as v,
  Rtt as y,
  UPt as b,
  Wct as x,
  YPt as S,
  ZD as re,
  aD as ie,
  cC as C,
  cD as w,
  cO as T,
  cfn as E,
  clt as D,
  dD as O,
  eln as k,
  f7t as A,
  fD as ae,
  iO as j,
  jm as M,
  llt as N,
  m7t as P,
  mD as F,
  mg as I,
  oC as L,
  pC as R,
  pg as z,
  sfn as B,
  tO as oe,
  y7t as V,
  zm as H,
  ztn as se,
  ztt as ce,
} from "./app-shared-122c56612a72.js";
import {
  $m as le,
  Qm as U,
  Zm as ue,
  eh as W,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as G,
  t as de,
} from "./automation-delete-confirmation-dialog-5d587f3c39c0.js";
function K(e) {
  let r = (0, fe.c)(59),
    {
      deleteAction: a,
      editAction: o,
      isCompleted: s,
      isPaused: c,
      isStatusPending: u,
      openConversationAction: d,
      pauseAction: m,
      pauseResumeInMenu: h,
      resetAction: g,
      resumeAction: v,
      retrySaveAction: y,
      runNowAction: b,
      runNowIcon: S,
      trailingMenuItems: re,
      additionalMenuItems: ie,
      statusFirst: w,
      menuProps: T,
      onMenuOpenChange: E,
    } = e,
    O = s !== void 0 && s,
    k = u !== void 0 && u,
    A = h !== void 0 && h,
    ae = w !== void 0 && w,
    j = te(),
    [M, N] = (0, pe.useState)(!1),
    P;
  r[0] === E
    ? (P = r[1])
    : ((P = () => {
        (N(!1), E?.(!1));
      }),
      (r[0] = E),
      (r[1] = P));
  let F = P,
    R;
  r[2] !== O ||
  r[3] !== c ||
  r[4] !== k ||
  r[5] !== T?.size ||
  r[6] !== m ||
  r[7] !== A ||
  r[8] !== v
    ? ((R =
        !O &&
        A &&
        (c
          ? (0, q.jsx)(C.Item, {
              "aria-busy": k || void 0,
              disabled: v.disabled,
              focusableWhenDisabled: k,
              leftIconAsset: T?.size === `action` ? ee : l,
              rightIcon: k ? (0, q.jsx)(i, { className: `icon-xs` }) : void 0,
              onSelect: (e) => {
                (e.preventDefault(), v.onSelect());
              },
              children: (0, q.jsx)(p, {
                id: `inbox.automations.resumeTooltip`,
                defaultMessage: `Resume`,
                description: `Tooltip label for resuming an automation`,
              }),
            })
          : (0, q.jsx)(C.Item, {
              "aria-busy": k || void 0,
              disabled: m.disabled,
              focusableWhenDisabled: k,
              leftIconAsset: T?.size === `action` ? _ : ne,
              rightIcon: k ? (0, q.jsx)(i, { className: `icon-xs` }) : void 0,
              onSelect: (e) => {
                (e.preventDefault(), m.onSelect());
              },
              children: (0, q.jsx)(p, {
                id: `inbox.automations.pauseTooltip`,
                defaultMessage: `Pause`,
                description: `Tooltip label for pausing an automation`,
              }),
            }))),
      (r[2] = O),
      (r[3] = c),
      (r[4] = k),
      (r[5] = T?.size),
      (r[6] = m),
      (r[7] = A),
      (r[8] = v),
      (r[9] = R))
    : (R = r[9]);
  let z = R,
    B;
  r[10] === y
    ? (B = r[11])
    : ((B =
        y == null
          ? null
          : (0, q.jsx)(f, {
              color: `primary`,
              disabled: y.disabled,
              loading: y.disabled,
              size: `toolbar`,
              onClick: y.onSelect,
              children: (0, q.jsx)(p, {
                id: `settings.automations.saveRetry`,
                defaultMessage: `Retry save`,
                description: `Button label for retrying a failed automation save`,
              }),
            })),
      (r[10] = y),
      (r[11] = B));
  let oe = c ? `paused` : `active`,
    V = T?.contentWidth ?? `xs`,
    H = b?.onSelectAsync == null ? void 0 : M,
    U;
  r[12] === E
    ? (U = r[13])
    : ((U = (e) => {
        (N(e), E?.(e));
      }),
      (r[12] = E),
      (r[13] = U));
  let W;
  r[14] === j
    ? (W = r[15])
    : ((W = j.formatMessage({
        id: `settings.automations.actionsAria`,
        defaultMessage: `Scheduled task actions`,
        description: `Accessible label for the scheduled task actions menu`,
      })),
      (r[14] = j),
      (r[15] = W));
  let G;
  r[16] === W
    ? (G = r[17])
    : ((G = (0, q.jsx)(t, { label: W })), (r[16] = W), (r[17] = G));
  let de = ae ? z : null,
    K;
  r[18] === o
    ? (K = r[19])
    : ((K =
        o == null
          ? null
          : (0, q.jsx)(C.Item, {
              disabled: o.disabled,
              leftIconAsset: n,
              onSelect: o.onSelect,
              children: (0, q.jsx)(p, {
                id: `settings.automations.edit`,
                defaultMessage: `Edit`,
                description: `Menu item for editing a scheduled task`,
              }),
            })),
      (r[18] = o),
      (r[19] = K));
  let J;
  r[20] !== F || r[21] !== b || r[22] !== S
    ? ((J =
        b == null
          ? null
          : (0, q.jsx)(C.Item, {
              "aria-busy": b.isPending || void 0,
              disabled: b.disabled,
              focusableWhenDisabled: b.isPending,
              leftIcon: S,
              leftIconAsset: I,
              rightIcon: b.isPending
                ? (0, q.jsx)(i, { className: `icon-xs` })
                : void 0,
              tooltipText: b.tooltipText,
              onSelect: (e) => {
                b.onSelectAsync == null
                  ? b.onSelect()
                  : (e.preventDefault(), b.onSelectAsync().then(F, F));
              },
              children:
                b.label ??
                (0, q.jsx)(p, {
                  id: `settings.automations.runNow`,
                  defaultMessage: `Run now`,
                  description: `Button label for running an automation immediately`,
                }),
            })),
      (r[20] = F),
      (r[21] = b),
      (r[22] = S),
      (r[23] = J))
    : (J = r[23]);
  let Y;
  r[24] === d
    ? (Y = r[25])
    : ((Y =
        d == null
          ? null
          : (0, q.jsx)(C.Item, {
              disabled: d.disabled,
              leftIconAsset: x,
              onSelect: d.onSelect,
              children: (0, q.jsx)(p, {
                id: `inbox.automations.cloud.openChat`,
                defaultMessage: `Open chat`,
                description: `Menu item for opening a cloud scheduled task chat`,
              }),
            })),
      (r[24] = d),
      (r[25] = Y));
  let X;
  r[26] === g
    ? (X = r[27])
    : ((X =
        g == null
          ? null
          : (0, q.jsx)(C.Item, {
              disabled: g.disabled,
              leftIconAsset: D,
              tooltipText: g.isUsingDefaults
                ? (0, q.jsx)(p, {
                    id: `settings.automations.resetToPluginDefaults.alreadyDefault`,
                    defaultMessage: `Already using plugin defaults`,
                    description: `Tooltip shown when a scheduled task already matches its plugin template defaults`,
                  })
                : void 0,
              onSelect: g.onSelect,
              children: (0, q.jsx)(p, {
                id: `settings.automations.resetToPluginDefaults`,
                defaultMessage: `Reset to plugin defaults`,
                description: `Menu item for resetting a scheduled task to its plugin template defaults`,
              }),
            })),
      (r[26] = g),
      (r[27] = X));
  let he = ae ? null : z,
    Z;
  r[28] !== a || r[29] !== T?.size
    ? ((Z =
        a == null
          ? null
          : (0, q.jsx)(C.Item, {
              className: `!text-danger`,
              disabled: a.disabled,
              leftIconAsset: T?.size === `action` ? ce : se,
              onSelect: a.onSelect,
              children: (0, q.jsx)(p, {
                id: `settings.automations.delete`,
                defaultMessage: `Delete`,
                description: `Menu item for deleting a scheduled task`,
              }),
            })),
      (r[28] = a),
      (r[29] = T?.size),
      (r[30] = Z))
    : (Z = r[30]);
  let Q;
  r[31] !== ie ||
  r[32] !== T ||
  r[33] !== H ||
  r[34] !== U ||
  r[35] !== G ||
  r[36] !== de ||
  r[37] !== K ||
  r[38] !== J ||
  r[39] !== Y ||
  r[40] !== X ||
  r[41] !== he ||
  r[42] !== Z ||
  r[43] !== oe ||
  r[44] !== V ||
  r[45] !== re
    ? ((Q = (0, me.createElement)(
        L,
        {
          ...T,
          key: oe,
          align: `end`,
          contentWidth: V,
          open: H,
          onOpenChange: U,
          triggerButton: G,
        },
        de,
        K,
        J,
        Y,
        X,
        he,
        ie,
        Z,
        re,
      )),
      (r[31] = ie),
      (r[32] = T),
      (r[33] = H),
      (r[34] = U),
      (r[35] = G),
      (r[36] = de),
      (r[37] = K),
      (r[38] = J),
      (r[39] = Y),
      (r[40] = X),
      (r[41] = he),
      (r[42] = Z),
      (r[43] = oe),
      (r[44] = V),
      (r[45] = re),
      (r[46] = Q))
    : (Q = r[46]);
  let $;
  r[47] !== j ||
  r[48] !== O ||
  r[49] !== c ||
  r[50] !== k ||
  r[51] !== m ||
  r[52] !== A ||
  r[53] !== v
    ? (($ =
        !O &&
        !A &&
        (c
          ? (0, q.jsx)(f, {
              "aria-label": j.formatMessage({
                id: `settings.automations.resumeAria`,
                defaultMessage: `Resume scheduled task`,
                description: `Aria label for resuming a scheduled task`,
              }),
              color: `ghost`,
              disabled: v.disabled,
              loading: k,
              size: `toolbar`,
              uniform: !0,
              onClick: v.onSelect,
              children: (0, q.jsx)(ue, { className: `icon-sm` }),
            })
          : (0, q.jsx)(f, {
              "aria-label": j.formatMessage({
                id: `settings.automations.pauseAria`,
                defaultMessage: `Pause scheduled task`,
                description: `Aria label for pausing a scheduled task`,
              }),
              color: `ghost`,
              disabled: m.disabled,
              loading: k,
              size: `toolbar`,
              uniform: !0,
              onClick: m.onSelect,
              children: (0, q.jsx)(le, { className: `icon-sm` }),
            }))),
      (r[47] = j),
      (r[48] = O),
      (r[49] = c),
      (r[50] = k),
      (r[51] = m),
      (r[52] = A),
      (r[53] = v),
      (r[54] = $))
    : ($ = r[54]);
  let ge;
  return (
    r[55] !== Q || r[56] !== $ || r[57] !== B
      ? ((ge = (0, q.jsxs)(`div`, {
          className: `flex items-center gap-2`,
          children: [B, Q, $],
        })),
        (r[55] = Q),
        (r[56] = $),
        (r[57] = B),
        (r[58] = ge))
      : (ge = r[58]),
    ge
  );
}
var fe, pe, q, me;
function J() {
  return (J = e(() => {
    ((fe = B()),
      N(),
      s(),
      H(),
      a(),
      d(),
      m(),
      r(),
      z(),
      v(),
      y(),
      (pe = E()),
      h(),
      g(),
      R(),
      M(),
      c(),
      W(),
      U(),
      (q = k()),
      (me = E()));
  }))();
}
function Y(e) {
  let t = (0, X.c)(47),
    {
      item: n,
      onDeleted: r,
      onDeleteRequested: i,
      onPaused: a,
      onResumed: s,
      onStatusChanged: c,
      onEdit: l,
      onOpenConversation: u,
      trailingMenuItems: d,
      renderActions: f,
      status: ee,
      statusMutation: m,
    } = e,
    h = P(o),
    g = te(),
    _ = V(m ?? F),
    ne = V(ae),
    v = V(ie),
    y = V(O),
    [b, x] = (0, he.useState)(!1),
    { automation: C, teamId: w } = n,
    T;
  t[0] === C ? (T = t[1]) : ((T = oe(C)), (t[0] = C), (t[1] = T));
  let { canManage: E, canDelete: D } = T,
    k = E && C.executor !== `local`,
    A;
  t[2] !== C || t[3] !== ee
    ? ((A = ee ?? j(C)), (t[2] = C), (t[3] = ee), (t[4] = A))
    : (A = t[4]);
  let M = A,
    N = M === `completed`,
    I = _.isPending || ne.isPending || v.isPending || y.isPending;
  if ((!E && !D) || (!k && N && !D)) return null;
  let L;
  t[5] !== C ||
  t[6] !== g ||
  t[7] !== a ||
  t[8] !== s ||
  t[9] !== c ||
  t[10] !== h ||
  t[11] !== _
    ? ((L = (e) => {
        _.mutate(
          { automationId: C.id, isEnabled: e },
          {
            onSuccess: (t) => {
              (c?.(t), e ? s?.() : a?.());
            },
            onError: (e) => {
              h.get(S).danger(
                g.formatMessage({
                  id: `inbox.automations.cloud.updateError`,
                  defaultMessage: `Could not update cloud scheduled task`,
                  description: `Toast title when updating a cloud scheduled task fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `inbox.automations.cloud.updateError`,
                  },
                  description: e instanceof Error ? e.message : void 0,
                },
              );
            },
          },
        );
      }),
      (t[5] = C),
      (t[6] = g),
      (t[7] = a),
      (t[8] = s),
      (t[9] = c),
      (t[10] = h),
      (t[11] = _),
      (t[12] = L))
    : (L = t[12]);
  let R = L,
    z;
  if (
    t[13] !== C ||
    t[14] !== D ||
    t[15] !== E ||
    t[16] !== k ||
    t[17] !== N ||
    t[18] !== I ||
    t[19] !== i ||
    t[20] !== l ||
    t[21] !== u ||
    t[22] !== f ||
    t[23] !== y ||
    t[24] !== R ||
    t[25] !== M ||
    t[26] !== w ||
    t[27] !== d ||
    t[28] !== _.isPending ||
    t[29] !== _.variables?.automationId
  ) {
    let e;
    t[31] === R ? (e = t[32]) : ((e = () => R(!1)), (t[31] = R), (t[32] = e));
    let n;
    t[33] === R ? (n = t[34]) : ((n = () => R(!0)), (t[33] = R), (t[34] = n));
    let r = {
      deleteAction: D ? { disabled: I, onSelect: i ?? (() => x(!0)) } : void 0,
      editAction: E && !N && l != null ? { disabled: I, onSelect: l } : void 0,
      isCompleted: N,
      isPaused: M === `paused`,
      isStatusPending: _.isPending && _.variables?.automationId === C.id,
      openConversationAction:
        w == null && D && u != null ? { disabled: I, onSelect: u } : void 0,
      pauseAction: { disabled: !E || I, onSelect: e },
      pauseResumeInMenu: !0,
      resumeAction: { disabled: !E || I, onSelect: n },
      runNowAction: k
        ? {
            disabled: I,
            tooltipText: (0, Z.jsx)(p, {
              id: `inbox.automations.cloud.runNowTooltip`,
              defaultMessage: `Run the saved instructions once`,
              description: `Tooltip for the cloud scheduled task Run now action. The run uses the task's saved instructions and does not save edits from the detail panel.`,
            }),
            onSelect: () => {
              y.mutate({
                automationId: C.id,
                requestBody: { idempotency_key: crypto.randomUUID() },
              });
            },
          }
        : void 0,
      trailingMenuItems: d,
    };
    ((z = f ? f(r) : (0, Z.jsx)(K, { ...r })),
      (t[13] = C),
      (t[14] = D),
      (t[15] = E),
      (t[16] = k),
      (t[17] = N),
      (t[18] = I),
      (t[19] = i),
      (t[20] = l),
      (t[21] = u),
      (t[22] = f),
      (t[23] = y),
      (t[24] = R),
      (t[25] = M),
      (t[26] = w),
      (t[27] = d),
      (t[28] = _.isPending),
      (t[29] = _.variables?.automationId),
      (t[30] = z));
  } else z = t[30];
  let B;
  t[35] !== C ||
  t[36] !== D ||
  t[37] !== v ||
  t[38] !== g ||
  t[39] !== b ||
  t[40] !== n ||
  t[41] !== r ||
  t[42] !== h
    ? ((B =
        D && b
          ? (0, Z.jsx)(de, {
              isPending: v.isPending,
              name: re(n),
              open: !0,
              onCancel: () => x(!1),
              onConfirm: () => {
                v.mutate(
                  { automationId: C.id },
                  {
                    onSuccess: () => {
                      (x(!1), r?.());
                    },
                    onError: (e) => {
                      (x(!1),
                        h.get(S).danger(
                          g.formatMessage({
                            id: `inbox.automations.cloud.deleteError`,
                            defaultMessage: `Could not delete cloud scheduled task`,
                            description: `Toast title when deleting a cloud scheduled task fails`,
                          }),
                          {
                            errorAnalytics: {
                              toastId: `inbox.automations.cloud.deleteError`,
                            },
                            description:
                              e instanceof Error ? e.message : void 0,
                          },
                        ));
                    },
                  },
                );
              },
            })
          : null),
      (t[35] = C),
      (t[36] = D),
      (t[37] = v),
      (t[38] = g),
      (t[39] = b),
      (t[40] = n),
      (t[41] = r),
      (t[42] = h),
      (t[43] = B))
    : (B = t[43]);
  let H;
  return (
    t[44] !== z || t[45] !== B
      ? ((H = (0, Z.jsxs)(Z.Fragment, { children: [z, B] })),
        (t[44] = z),
        (t[45] = B),
        (t[46] = H))
      : (H = t[46]),
    H
  );
}
var X, he, Z;
function Q() {
  return (Q = e(() => {
    ((X = B()), A(), (he = E()), h(), b(), u(), J(), G(), T(), w(), (Z = k()));
  }))();
}
export { J as i, Q as n, K as r, Y as t };
//# sourceMappingURL=cloud-automation-actions-8aae5021e104.js.map
