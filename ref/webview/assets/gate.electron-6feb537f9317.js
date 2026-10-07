import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $k as n,
  B5t as r,
  Bvt as i,
  Dqt as a,
  Ef as o,
  Ejt as s,
  FE as c,
  FG as l,
  GJt as u,
  Gvt as d,
  IE as f,
  KJt as p,
  KNt as m,
  LE as ee,
  ME as h,
  NG as g,
  Nin as _,
  Oin as v,
  PE as y,
  PG as b,
  RE as x,
  S0t as S,
  Tf as C,
  UJt as w,
  US as T,
  WJt as E,
  Y5t as D,
  YS as O,
  ZS as k,
  _7t as te,
  ajt as ne,
  bE as re,
  cC as A,
  cfn as ie,
  cjt as j,
  d6 as M,
  d9t as ae,
  dYt as oe,
  eA as N,
  eC as P,
  eln as F,
  f7t as se,
  f9t as ce,
  i6 as le,
  i7t as ue,
  iOt as de,
  ijt as fe,
  jG as I,
  kjt as pe,
  lOt as me,
  m7t as he,
  n7t as ge,
  njt as _e,
  oC as ve,
  pC as ye,
  rjt as L,
  sfn as R,
  tC as z,
  uYt as B,
  vYt as V,
  vtt as H,
  x7 as U,
  xE as W,
  y7t as be,
} from "./app-shared-122c56612a72.js";
import {
  $qt as xe,
  Q7 as Se,
  Qqt as Ce,
  bX as we,
  eyn as Te,
  hWt as Ee,
  mWt as De,
  nyn as G,
  t9 as K,
  yX as q,
} from "./app-initial-69cd8dbddec5.js";
import { Ds as J, Es as Y } from "./app-primary-1a9a7a89414a.js";
import {
  _ as Oe,
  a as ke,
  g as Ae,
  m as je,
} from "./business-checkout-a788e1236aa6.js";
import { n as Me, t as Ne } from "./session-e6eaf158b339.js";
function Pe(e) {
  let t = e?.account;
  return t?.structure !== `workspace` ||
    t.is_deactivated !== !0 ||
    t.account_user_role !== `account-owner` ||
    !me(t.plan_type) ||
    t.eligible_for_reactivation !== !0 ||
    e?.can_access_with_session === !1
    ? null
    : e?.entitlement.has_active_subscription === !0
      ? `customer_portal`
      : `checkout`;
}
function Fe() {
  return (Fe = e(() => {
    de();
  }))();
}
async function Ie({ workspace: e, cancelUrl: t, appearance: n, signal: r }) {
  let a = e.account.account_id;
  if (a == null || Pe(e) !== `checkout`)
    throw Error(`Workspace is not eligible for reactivation checkout`);
  return Ne({
    accountId: a,
    appearance: n,
    cancelUrl: t,
    purchaseAttemptId: crypto.randomUUID(),
    signal: r,
    requestBody: i
      .safeGet(`/accounts/{account_id}/users/seat_type_counts`, {
        parameters: { path: { account_id: a } },
        additionalHeaders: { "ChatGPT-Account-ID": a, [S]: a },
        signal: r,
      })
      .then((t) => {
        let n = t.seat_type_counts?.default ?? 0,
          r = t.seat_type_counts?.prolite ?? 0,
          i = n + r,
          o = Math.max(Ae(), i > 0 ? i : je());
        return {
          entry_point: `team_workspace_purchase_modal`,
          plan_name: `chatgptteamplan`,
          checkout_ui_mode: `custom`,
          team_plan_data: {
            workspace_name: e.account.name ?? ``,
            existing_workspace_id: a,
            checkout_action: `reactivate`,
            price_interval: ke.FLEXIBLE,
            seat_quantity: o,
            seat_quantities:
              r > 0
                ? [
                    { seat_type: `default`, quantity: o - r },
                    { seat_type: `prolite`, quantity: r },
                  ]
                : void 0,
          },
          billing_details: {
            currency: e.entitlement.billing_currency ?? `USD`,
          },
        };
      }),
  });
}
function Le() {
  return (Le = e(() => {
    (Oe(), V(), d(), Me(), Fe());
  }))();
}
function Re(e) {
  let n = (0, X.c)(10),
    r;
  n[0] === e.isDeactivated
    ? (r = n[1])
    : ((r = (0, Z.jsx)(P, {
        className: `text-lg font-normal`,
        children: (0, Z.jsx)(Be, { isDeactivated: e.isDeactivated }),
      })),
      (n[0] = e.isDeactivated),
      (n[1] = r));
  let i;
  n[2] === e.isDeactivated
    ? (i = n[3])
    : ((i = (0, Z.jsx)(t, {
        className: `sr-only`,
        children: e.isDeactivated
          ? (0, Z.jsx)(_, {
              id: `workspaceRecovery.description`,
              defaultMessage: `Choose how to continue after this workspace was deactivated`,
              description: `Screen-reader description of the blocking workspace recovery dialog`,
            })
          : (0, Z.jsx)(_, {
              id: `workspaceRecovery.checkingDescription`,
              defaultMessage: `Your workspace must be checked before you can continue`,
              description: `Screen-reader description while workspace access is being checked`,
            }),
      })),
      (n[2] = e.isDeactivated),
      (n[3] = i));
  let a;
  n[4] === e
    ? (a = n[5])
    : ((a = (0, Z.jsx)(ze, { ...e })), (n[4] = e), (n[5] = a));
  let o;
  return (
    n[6] !== r || n[7] !== i || n[8] !== a
      ? ((o = (0, Z.jsx)(k, {
          open: !0,
          showDialogClose: !1,
          shouldIgnoreClickOutside: !0,
          size: `compact`,
          variant: `chatgpt`,
          children: (0, Z.jsxs)(T, {
            className: `gap-4 p-4 select-none`,
            size: `viewport`,
            variant: `chatgpt`,
            children: [r, i, a],
          }),
        })),
        (n[6] = r),
        (n[7] = i),
        (n[8] = a),
        (n[9] = o))
      : (o = n[9]),
    o
  );
}
function ze(e) {
  let t = (0, X.c)(42),
    {
      activeWorkspaces: n,
      recoveryWorkspaces: r,
      error: i,
      invoiceContext: a,
      isDeactivated: o,
      loading: s,
      onChooseWorkspace: l,
      onPersonal: u,
      onRecover: d,
      onSelectWorkspace: f,
      pending: p,
      userLabel: m,
      workspace: g,
    } = e,
    v;
  t[0] === g ? (v = t[1]) : ((v = Pe(g)), (t[0] = g), (t[1] = v));
  let y = v,
    b = s || p != null,
    x;
  t[2] !== n.length || t[3] !== o || t[4] !== u || t[5] !== p
    ? ((x = (e) => {
        (e.preventDefault(), o && n.length === 0 && p == null && u?.());
      }),
      (t[2] = n.length),
      (t[3] = o),
      (t[4] = u),
      (t[5] = p),
      (t[6] = x))
    : (x = t[6]);
  let S;
  t[7] !== y ||
  t[8] !== a ||
  t[9] !== o ||
  t[10] !== d ||
  t[11] !== f ||
  t[12] !== p ||
  t[13] !== r ||
  t[14] !== g
    ? ((S = o
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              g != null &&
                (r.some((e) => e.account.account_id !== g.account.account_id)
                  ? (0, Z.jsx)(ve, {
                      disabled: p != null,
                      surface: `chatgpt`,
                      triggerButton: (0, Z.jsxs)(h, {
                        color: `ghost`,
                        size: `dialog`,
                        disabled: p != null,
                        children: [
                          (0, Z.jsx)(We, { workspace: g }),
                          (0, Z.jsx)(`span`, {
                            className: `truncate`,
                            children: (0, Z.jsx)(Ue, { workspace: g }),
                          }),
                          (0, Z.jsx)(le, {}),
                        ],
                      }),
                      children: r.map((e) =>
                        (0, Z.jsx)(
                          A.Item,
                          {
                            disabled:
                              p != null ||
                              e.account.account_id === g.account.account_id,
                            onSelect: () => f(e),
                            children: (0, Z.jsx)(Ue, { workspace: e }),
                          },
                          e.account.account_id,
                        ),
                      ),
                    })
                  : (0, Z.jsxs)(`div`, {
                      className: `flex items-center gap-2 text-base`,
                      children: [
                        (0, Z.jsx)(We, { workspace: g }),
                        (0, Z.jsx)(`span`, {
                          className: `truncate`,
                          children: (0, Z.jsx)(Ue, { workspace: g }),
                        }),
                      ],
                    })),
              (0, Z.jsxs)(`ul`, {
                className: `flex list-disc flex-col gap-1 ps-5 text-sm`,
                children: [
                  (0, Z.jsx)(`li`, {
                    children: (0, Z.jsx)(_, {
                      id: `workspaceRecovery.historyUnavailable`,
                      defaultMessage: `Your chat history and settings will not be available`,
                      description: `Explains to users of a deactivated workspace that its history and settings cannot be accessed`,
                    }),
                  }),
                  (0, Z.jsx)(`li`, {
                    children: (0, Z.jsx)(_, {
                      id: `workspaceRecovery.otherWorkspaces`,
                      defaultMessage: `You will still be able to use ChatGPT with the other workspaces associated with this email address`,
                      description: `Reassures users of a deactivated workspace that their other workspaces are still available`,
                    }),
                  }),
                ],
              }),
              y == null
                ? null
                : (0, Z.jsxs)(`div`, {
                    className: `flex flex-col gap-2`,
                    children: [
                      (0, Z.jsx)(`p`, {
                        className: `text-sm`,
                        children: (0, Z.jsx)(Ve, {
                          action: y,
                          invoiceContext: a,
                        }),
                      }),
                      (0, Z.jsx)(h, {
                        className: `w-full justify-center`,
                        color: `outlineGhost`,
                        disabled: p != null,
                        loading: p === `recover`,
                        radius: `full`,
                        size: `dialog`,
                        onClick: d,
                        children:
                          y === `customer_portal`
                            ? (0, Z.jsx)(_, {
                                id: `workspaceRecovery.manageSubscription`,
                                defaultMessage: `Manage subscription`,
                                description: `Button that opens payment repair for the deactivated workspace`,
                              })
                            : (0, Z.jsx)(_, {
                                id: `workspaceRecovery.purchaseSubscriptionButton`,
                                defaultMessage: `Purchase subscription`,
                                description: `Button that opens existing-workspace reactivation checkout`,
                              }),
                      }),
                    ],
                  }),
            ],
          })
        : null),
      (t[7] = y),
      (t[8] = a),
      (t[9] = o),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = r),
      (t[14] = g),
      (t[15] = S))
    : (S = t[15]);
  let w;
  t[16] === i
    ? (w = t[17])
    : ((w = i
        ? (0, Z.jsx)(`p`, {
            className: `text-sm text-secondary`,
            role: `alert`,
            children: (0, Z.jsx)(_, {
              id: `workspaceRecovery.error`,
              defaultMessage: `We couldn’t complete that request`,
              description: `Failure while loading workspace recovery or performing a recovery action`,
            }),
          })
        : null),
      (t[16] = i),
      (t[17] = w));
  let T;
  t[18] === o
    ? (T = t[19])
    : ((T = o ? (0, Z.jsx)(`hr`, { className: `border-default` }) : null),
      (t[18] = o),
      (t[19] = T));
  let E;
  t[20] !== n || t[21] !== f || t[22] !== p
    ? ((E =
        n.length > 0
          ? (0, Z.jsxs)(`section`, {
              "aria-labelledby": `workspace-recovery-select-workspace`,
              className: `flex flex-col gap-2`,
              children: [
                (0, Z.jsx)(`h3`, {
                  className: `text-base font-normal`,
                  id: `workspace-recovery-select-workspace`,
                  children: (0, Z.jsx)(_, {
                    id: `workspaceRecovery.selectWorkspace`,
                    defaultMessage: `Select a workspace to continue`,
                    description: `Heading above active workspaces available from the deactivated workspace dialog`,
                  }),
                }),
                (0, Z.jsx)(`div`, {
                  className: `flex w-full flex-col gap-2`,
                  children: n.map((e) => {
                    let t = e.account.account_id;
                    return (0, Z.jsx)(
                      Se,
                      {
                        density: `compact`,
                        icon:
                          e.account.structure === `personal`
                            ? (0, Z.jsx)(U, {})
                            : (0, Z.jsx)(We, { workspace: e }),
                        isDisabled: p != null,
                        isSelected: !1,
                        rightText:
                          p === t ? (0, Z.jsx)(c, {}) : (0, Z.jsx)(M, {}),
                        title:
                          e.account.structure === `personal`
                            ? (0, Z.jsx)(_, {
                                id: `workspaceRecovery.personalAccount`,
                                defaultMessage: `Personal account`,
                                description: `Label for the user's existing personal account in workspace recovery`,
                              })
                            : (0, Z.jsx)(Ue, { workspace: e }),
                        onSelect: () => f(e),
                      },
                      t,
                    );
                  }),
                }),
              ],
            })
          : null),
      (t[20] = n),
      (t[21] = f),
      (t[22] = p),
      (t[23] = E))
    : (E = t[23]);
  let D;
  t[24] !== n.length || t[25] !== o || t[26] !== u || t[27] !== p || t[28] !== m
    ? ((D =
        o && n.length === 0 && u != null
          ? (0, Z.jsxs)(`section`, {
              className: `flex flex-col gap-6 text-sm`,
              children: [
                (0, Z.jsxs)(`div`, {
                  className: `flex flex-col gap-2`,
                  children: [
                    (0, Z.jsx)(`h3`, {
                      className: `text-base font-normal`,
                      children: (0, Z.jsx)(_, {
                        id: `workspaceRecovery.createPersonalTitle`,
                        defaultMessage: `Create a personal workspace to continue`,
                        description: `Heading above the Personal workspace escape action`,
                      }),
                    }),
                    (0, Z.jsx)(_, {
                      id: `workspaceRecovery.createPersonalExplanation`,
                      defaultMessage: `Because your workspace has been deactivated, you need to create a personal workspace to continue using ChatGPT`,
                      description: `Explains why a user with no active workspaces needs a Personal workspace`,
                    }),
                  ],
                }),
                (0, Z.jsxs)(`div`, {
                  className: `flex items-center justify-between gap-4`,
                  children: [
                    (0, Z.jsx)(`span`, {
                      className: `min-w-0 truncate`,
                      children:
                        m ??
                        (0, Z.jsx)(_, {
                          id: `workspaceRecovery.personalAccountFallback`,
                          defaultMessage: `Personal account`,
                          description: `Fallback identity label beside the create Personal workspace action`,
                        }),
                    }),
                    (0, Z.jsx)(h, {
                      color: `primary`,
                      disabled: p != null,
                      loading: p === `personal`,
                      radius: `full`,
                      size: `dialog`,
                      type: `submit`,
                      children: (0, Z.jsx)(_, {
                        id: `workspaceRecovery.createPersonal`,
                        defaultMessage: `Create a personal workspace`,
                        description: `Creates a Personal workspace from the deactivated workspace dialog`,
                      }),
                    }),
                  ],
                }),
              ],
            })
          : null),
      (t[24] = n.length),
      (t[25] = o),
      (t[26] = u),
      (t[27] = p),
      (t[28] = m),
      (t[29] = D))
    : (D = t[29]);
  let O;
  t[30] !== l || t[31] !== p
    ? ((O =
        l == null
          ? null
          : (0, Z.jsx)(Se, {
              density: `compact`,
              icon: (0, Z.jsx)(ee, { className: `rtl:-scale-x-100`, asset: C }),
              isDisabled: p != null,
              isSelected: !1,
              rightText:
                p === `choose-workspace`
                  ? (0, Z.jsx)(c, {})
                  : (0, Z.jsx)(M, {}),
              title: (0, Z.jsx)(_, {
                id: `workspaceRecovery.signInToAnotherWorkspace`,
                defaultMessage: `Sign in to another workspace`,
                description: `Signs out of the deactivated desktop workspace and opens sign-in so the user can select another workspace`,
              }),
              onSelect: l,
            })),
      (t[30] = l),
      (t[31] = p),
      (t[32] = O))
    : (O = t[32]);
  let k;
  return (
    t[33] !== b ||
    t[34] !== x ||
    t[35] !== S ||
    t[36] !== w ||
    t[37] !== T ||
    t[38] !== E ||
    t[39] !== D ||
    t[40] !== O
      ? ((k = (0, Z.jsxs)(`form`, {
          "aria-busy": b,
          className: `flex w-full flex-col gap-4 text-start select-none`,
          onSubmit: x,
          children: [S, w, T, E, D, O],
        })),
        (t[33] = b),
        (t[34] = x),
        (t[35] = S),
        (t[36] = w),
        (t[37] = T),
        (t[38] = E),
        (t[39] = D),
        (t[40] = O),
        (t[41] = k))
      : (k = t[41]),
    k
  );
}
function Be(e) {
  let t = (0, X.c)(2),
    { isDeactivated: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = n
          ? (0, Z.jsx)(_, {
              id: `workspaceRecovery.title`,
              defaultMessage: `Your workspace has been deactivated`,
              description: `Title of the blocking workspace recovery surface`,
            })
          : (0, Z.jsx)(_, {
              id: `workspaceRecovery.unavailableTitle`,
              defaultMessage: `Workspace unavailable`,
              description: `Title when the workspace status could not be checked`,
            })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function Ve(e) {
  let t = (0, X.c)(5),
    { action: n, invoiceContext: r } = e;
  if (n === `checkout`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `workspaceRecovery.purchaseSubscription`,
            defaultMessage: `Purchase a new subscription to reactivate your workspace`,
            description: `Owner guidance when a deactivated Business workspace can buy a replacement subscription`,
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (r?.available && r.invoice_kind === `renewal`) {
    let e;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(_, {
            id: `workspaceRecovery.renewalPayment`,
            defaultMessage: `Payment failed when we tried to renew your subscription. Resolve the outstanding payment to reactivate your workspace.`,
            description: `Owner guidance when a Business workspace was deactivated after a failed subscription renewal`,
          })),
          (t[1] = e))
        : (e = t[1]),
      e
    );
  }
  if (r?.available && r.invoice_kind === `true_up`) {
    let e;
    return (
      t[2] === r.additional_paid_seats
        ? (e = t[3])
        : ((e = (0, Z.jsx)(_, {
            id: `workspaceRecovery.seatIncreasePayment`,
            defaultMessage: `{additionalPaidSeats, plural, one {<b># seat</b> was} other {<b># seats</b> were}} recently added to your organization, and payment failed when we tried to charge you. Resolve the outstanding payment to reactivate your workspace.`,
            description: `Owner guidance when a Business workspace was deactivated after a failed invoice for recently added paid seats`,
            values: { additionalPaidSeats: r.additional_paid_seats, b: He },
          })),
          (t[2] = r.additional_paid_seats),
          (t[3] = e)),
      e
    );
  }
  let i;
  return (
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Z.jsx)(_, {
          id: `workspaceRecovery.outstandingPayment`,
          defaultMessage: `Resolve the outstanding payment to reactivate your workspace`,
          description: `Fallback owner guidance when a deactivated Business workspace still has an active paid subscription`,
        })),
        (t[4] = i))
      : (i = t[4]),
    i
  );
}
function He(e) {
  return (0, Z.jsx)(`strong`, { children: e });
}
function Ue(e) {
  let t = (0, X.c)(2),
    { workspace: n } = e,
    r;
  return (
    t[0] === n.account.name
      ? (r = t[1])
      : ((r =
          n.account.name ||
          (0, Z.jsx)(_, {
            id: `workspaceRecovery.unnamedWorkspace`,
            defaultMessage: `Unnamed workspace`,
            description: `Fallback label for a workspace whose name is missing in workspace recovery`,
          })),
        (t[0] = n.account.name),
        (t[1] = r)),
    r
  );
}
function We(e) {
  let t = (0, X.c)(3),
    { workspace: n } = e,
    r = n.account.name ?? null,
    i = n.account.profile_picture_url ?? null,
    a;
  return (
    t[0] !== r || t[1] !== i
      ? ((a = (0, Z.jsx)(q, { alt: ``, name: r, src: i })),
        (t[0] = r),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var X, Z;
function Ge() {
  return (Ge = e(() => {
    ((X = R()),
      o(),
      v(),
      we(),
      y(),
      z(),
      O(),
      ye(),
      x(),
      H(),
      K(),
      f(),
      Fe(),
      (Z = F()));
  }))();
}
function Ke(e) {
  let t = (0, Xe.c)(96),
    { actions: n, children: i } = e,
    a = he(u),
    o = l(),
    s = ge(),
    c;
  t[0] === s.pathname
    ? (c = t[1])
    : ((c =
        s.pathname.startsWith(`/checkout/`) ||
        s.pathname === `/payments/success` ||
        s.pathname === `/payments/success-team`),
      (t[0] = s.pathname),
      (t[1] = c));
  let d = c,
    f = be(J),
    p = f?.userId === o.userId ? f : null,
    m = p?.accountId ?? o.accountId,
    ee;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = { enabled: !1 }), (t[2] = ee))
    : (ee = t[2]);
  let { error: h } = te(_e, o.accountId, ee),
    g;
  t[3] !== o.accountId || t[4] !== h
    ? ((g = fe(h, o.accountId)), (t[3] = o.accountId), (t[4] = h), (t[5] = g))
    : (g = t[5]);
  let v = g,
    y =
      (o.authMethod === `chatgpt` || o.authMethod === `chatgptAuthTokens`) &&
      o.userId != null &&
      m != null &&
      !d,
    b;
  t[6] !== o.accountId || t[7] !== o.userId || t[8] !== a || t[9] !== m
    ? ((b = async (e) => {
        let { signal: t } = e,
          n = await ne.safeGet(`/accounts/check/{version}`, {
            parameters: { path: { version: Ze } },
            signal: t,
          });
        if ((t.throwIfAborted(), m != null && o.userId != null)) {
          let e = n.accounts[m]?.account,
            t = a.get(J);
          e?.is_deactivated === !0 && m === o.accountId
            ? a.set(J, { accountId: m, userId: o.userId })
            : e?.is_deactivated === !1 &&
              t?.accountId === m &&
              t.userId === o.userId &&
              (a.set(J, null),
              a.queryClient.invalidateQueries({
                queryKey: [`accounts`, `check`],
              }));
        }
        return n;
      }),
      (t[6] = o.accountId),
      (t[7] = o.userId),
      (t[8] = a),
      (t[9] = m),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] !== o.userId || t[12] !== m
    ? ((x = [`workspace-recovery`, `accounts-check`, o.userId, m]),
      (t[11] = o.userId),
      (t[12] = m),
      (t[13] = x))
    : (x = t[13]);
  let S;
  t[14] !== y || t[15] !== b || t[16] !== x
    ? ((S = {
        enabled: y,
        queryFn: b,
        queryKey: x,
        refetchOnMount: `always`,
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 0,
      }),
      (t[14] = y),
      (t[15] = b),
      (t[16] = x),
      (t[17] = S))
    : (S = t[17]);
  let {
      data: C,
      error: w,
      isFetching: T,
      isFetchedAfterMount: E,
      refetch: D,
    } = oe(S),
    O = m == null ? void 0 : C?.accounts[m],
    k = o.accountId === m && O?.account.is_deactivated === !0,
    re = E && w == null && O != null,
    A = p != null || (v && m === o.accountId) || (m != null && (!re || k)),
    ie;
  t[18] === O ? (ie = t[19]) : ((ie = Pe(O)), (t[18] = O), (t[19] = ie));
  let j = ie,
    M = !d && A && j === `customer_portal` && m != null,
    N;
  t[20] === m
    ? (N = t[21])
    : ((N = (e) => {
        let { signal: t } = e;
        return ne.safeGet(
          `/subscriptions/deactivated_workspace_invoice_context`,
          { parameters: { query: { account_id: m ?? `` } }, signal: t },
        );
      }),
      (t[20] = m),
      (t[21] = N));
  let P;
  t[22] !== o.userId || t[23] !== m
    ? ((P = [`workspace-recovery`, `invoice-context`, o.userId, m]),
      (t[22] = o.userId),
      (t[23] = m),
      (t[24] = P))
    : (P = t[24]);
  let F;
  t[25] !== N || t[26] !== P || t[27] !== M
    ? ((F = {
        enabled: M,
        queryFn: N,
        queryKey: P,
        refetchOnWindowFocus: !1,
        retry: !1,
        staleTime: 0,
      }),
      (t[25] = N),
      (t[26] = P),
      (t[27] = M),
      (t[28] = F))
    : (F = t[28]);
  let { data: se } = oe(F),
    [ce, le] = (0, Q.useState)(null),
    [ue, de] = (0, Q.useState)(!1),
    I = (0, Q.useRef)(null),
    [ve, ye] = (0, Q.useState)(null),
    L;
  t[29] !== A || t[30] !== d || t[31] !== ce || t[32] !== D
    ? ((L = () => {
        A && ce == null && !d && D();
      }),
      (t[29] = A),
      (t[30] = d),
      (t[31] = ce),
      (t[32] = D),
      (t[33] = L))
    : (L = t[33]);
  let R = (0, Q.useEffectEvent)(L),
    z;
  t[34] !== A || t[35] !== R
    ? ((z = () => {
        if (!A) return;
        let e = ae.subscribe((e) => {
            e && R();
          }),
          t = (e) => {
            e.persisted && R();
          };
        return (
          window.addEventListener(`pageshow`, t),
          () => {
            (e(), window.removeEventListener(`pageshow`, t));
          }
        );
      }),
      (t[34] = A),
      (t[35] = R),
      (t[36] = z))
    : (z = t[36]);
  let B;
  (t[37] === A ? (B = t[38]) : ((B = [A]), (t[37] = A), (t[38] = B)),
    (0, Q.useEffect)(z, B));
  let V, H;
  if (
    (t[39] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((V = () => () => I.current?.abort()),
        (H = []),
        (t[39] = V),
        (t[40] = H))
      : ((V = t[39]), (H = t[40])),
    (0, Q.useEffect)(V, H),
    !A)
  ) {
    let e;
    return (
      t[41] !== i || t[42] !== s.pathname
        ? ((e =
            s.pathname === Qe
              ? (0, $.jsx)(r, { replace: !0, to: `/` })
              : (0, $.jsx)($.Fragment, { children: i })),
          (t[41] = i),
          (t[42] = s.pathname),
          (t[43] = e))
        : (e = t[43]),
      e
    );
  }
  if (s.pathname !== Qe && !d) {
    let e;
    return (
      t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(r, { replace: !0, to: Qe })), (t[44] = e))
        : (e = t[44]),
      e
    );
  }
  if (d) {
    let e;
    return (
      t[45] === i
        ? (e = t[46])
        : ((e = (0, $.jsx)($.Fragment, { children: i })),
          (t[45] = i),
          (t[46] = e)),
      e
    );
  }
  if (!E) {
    let e;
    t[47] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Ce, { debugName: `workspace-recovery` })), (t[47] = e))
      : (e = t[47]);
    let n;
    return (
      t[48] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsxs)($.Fragment, {
            children: [
              e,
              (0, $.jsx)(`span`, {
                className: `sr-only select-none`,
                role: `status`,
                children: (0, $.jsx)(_, {
                  id: `workspaceRecovery.checkingTitle`,
                  defaultMessage: `Checking workspace…`,
                  description: `Status announced while checking whether the workspace is available`,
                }),
              }),
            ],
          })),
          (t[48] = n))
        : (n = t[48]),
      n
    );
  }
  let U, W, xe;
  if (
    t[49] !== n.switchWorkspace ||
    t[50] !== o.accountId ||
    t[51] !== C ||
    t[52] !== w ||
    t[53] !== v
  ) {
    let e =
        n.switchWorkspace == null || w != null
          ? []
          : C?.account_ordering.flatMap((e) => {
              let t = C.accounts[e];
              return t == null ? [] : [t];
            }),
      r;
    (t[57] !== o.accountId || t[58] !== v
      ? ((r = (e) =>
          e.account.account_id != null &&
          (!v || e.account.account_id !== o.accountId) &&
          e.account.is_deactivated !== !0 &&
          e.can_access_with_session !== !1),
        (t[57] = o.accountId),
        (t[58] = v),
        (t[59] = r))
      : (r = t[59]),
      (U = (e ?? []).filter(r)),
      (W = (e ?? []).filter(Ye)),
      (xe = (e ?? []).some(Je)),
      (t[49] = n.switchWorkspace),
      (t[50] = o.accountId),
      (t[51] = C),
      (t[52] = w),
      (t[53] = v),
      (t[54] = U),
      (t[55] = W),
      (t[56] = xe));
  } else ((U = t[54]), (W = t[55]), (xe = t[56]));
  let Se = xe,
    we;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = async (e, t) => {
        if (I.current != null) return;
        let n = new AbortController();
        ((I.current = n), le({ controller: n, id: e }), de(!1));
        try {
          await t(n.signal);
        } catch {
          n.signal.aborted || de(!0);
        }
        I.current === n && ((I.current = null), le(null));
      }),
      (t[60] = we))
    : (we = t[60]);
  let Te = we,
    Ee = p != null || O?.account.is_deactivated === !0,
    De = ce?.id ?? null,
    G;
  t[61] === n
    ? (G = t[62])
    : ((G =
        n.chooseWorkspace == null
          ? void 0
          : () => {
              Te(`choose-workspace`, async () => {
                await n.chooseWorkspace?.();
              });
            }),
      (t[61] = n),
      (t[62] = G));
  let K;
  t[63] !== n ||
  t[64] !== ve ||
  t[65] !== C ||
  t[66] !== w ||
  t[67] !== Se ||
  t[68] !== D ||
  t[69] !== a
    ? ((K =
        n.switchWorkspace != null && C != null && w == null && !Se
          ? () => {
              Te(`personal`, async (e) => {
                let t = await D();
                if ((e.throwIfAborted(), t.isError)) throw t.error;
                let r = t.data?.account_ordering
                    .map((e) => t.data.accounts[e])
                    .find(qe),
                  i =
                    ve ??
                    r?.account.account_id ??
                    (await ne.safePost(`/accounts/personal`, { signal: e })).id;
                (ye(i), e.throwIfAborted());
                let o = await D();
                if ((e.throwIfAborted(), o.isError)) throw o.error;
                let s = o.data?.accounts[i];
                if (s == null || !(await n.switchWorkspace?.(s, e)))
                  throw Error(`Personal workspace switch did not complete`);
                (e.throwIfAborted(), a.set(J, null));
              });
            }
          : void 0),
      (t[63] = n),
      (t[64] = ve),
      (t[65] = C),
      (t[66] = w),
      (t[67] = Se),
      (t[68] = D),
      (t[69] = a),
      (t[70] = K))
    : (K = t[70]);
  let q;
  t[71] !== j ||
  t[72] !== n ||
  t[73] !== o.userId ||
  t[74] !== D ||
  t[75] !== m ||
  t[76] !== O
    ? ((q = () => {
        Te(`recover`, async (e) => {
          let t = o.userId;
          if (m == null || O == null || j == null) return;
          if (t == null || !(await n.isCurrentAccount(m, t)))
            throw Error(`Authenticated workspace changed during recovery`);
          if ((e.throwIfAborted(), j === `customer_portal`)) {
            let t = await ne.safeGet(`/payments/customer_portal`, {
              parameters: { query: { account_id: m } },
              signal: e,
            });
            (e.throwIfAborted(), n.openCustomerPortal(t.url));
            return;
          }
          let r = async () => {
              let r = await D();
              if ((e.throwIfAborted(), !(await n.isCurrentAccount(m, t))))
                throw Error(`Authenticated workspace changed during recovery`);
              if ((e.throwIfAborted(), r.isError)) return O;
              let i = r.data?.accounts[m];
              if (
                i == null ||
                i.account.structure !== `workspace` ||
                i.account.account_user_role !== `account-owner` ||
                !me(i.account.plan_type) ||
                i.can_access_with_session === !1
              )
                throw Error(`Unable to verify the reactivation workspace`);
              return (e.throwIfAborted(), i);
            },
            i = await r();
          if (i.account.is_deactivated !== !1)
            try {
              await n.openCheckout(i, e);
            } catch (e) {
              let t = e;
              if (
                t instanceof pe &&
                t.status === 400 &&
                t.errorCode === `workspace_reactivation_not_allowed` &&
                (await r()).account.is_deactivated === !1
              )
                return;
              throw t;
            }
        });
      }),
      (t[71] = j),
      (t[72] = n),
      (t[73] = o.userId),
      (t[74] = D),
      (t[75] = m),
      (t[76] = O),
      (t[77] = q))
    : (q = t[77]);
  let Y;
  t[78] !== n || t[79] !== o.userId || t[80] !== a
    ? ((Y = (e) => {
        let t = e.account.account_id;
        t != null &&
          Te(t, async (r) => {
            if (!(await n.switchWorkspace?.(e, r)))
              throw Error(`Workspace switch did not complete`);
            (r.throwIfAborted(),
              a.set(
                J,
                e.account.is_deactivated === !0 && o.userId != null
                  ? { accountId: t, userId: o.userId }
                  : null,
              ));
          });
      }),
      (t[78] = n),
      (t[79] = o.userId),
      (t[80] = a),
      (t[81] = Y))
    : (Y = t[81]);
  let Oe;
  return (
    t[82] !== ue ||
    t[83] !== U ||
    t[84] !== o.email ||
    t[85] !== se ||
    t[86] !== T ||
    t[87] !== W ||
    t[88] !== Ee ||
    t[89] !== De ||
    t[90] !== G ||
    t[91] !== K ||
    t[92] !== q ||
    t[93] !== Y ||
    t[94] !== O
      ? ((Oe = (0, $.jsx)(Re, {
          activeWorkspaces: U,
          recoveryWorkspaces: W,
          error: ue,
          isDeactivated: Ee,
          invoiceContext: se,
          loading: T,
          pending: De,
          userLabel: o.email,
          workspace: O,
          onChooseWorkspace: G,
          onPersonal: K,
          onRecover: q,
          onSelectWorkspace: Y,
        })),
        (t[82] = ue),
        (t[83] = U),
        (t[84] = o.email),
        (t[85] = se),
        (t[86] = T),
        (t[87] = W),
        (t[88] = Ee),
        (t[89] = De),
        (t[90] = G),
        (t[91] = K),
        (t[92] = q),
        (t[93] = Y),
        (t[94] = O),
        (t[95] = Oe))
      : (Oe = t[95]),
    Oe
  );
}
function qe(e) {
  return e?.account.structure === `personal`;
}
function Je(e) {
  return e.account.structure === `personal`;
}
function Ye(e) {
  return e.account.account_id != null && Pe(e) != null;
}
var Xe, Q, $, Ze, Qe;
function $e() {
  return ($e = e(() => {
    ((Xe = R()),
      ce(),
      B(),
      se(),
      (Q = ie()),
      v(),
      D(),
      b(),
      L(),
      xe(),
      p(),
      j(),
      de(),
      s(),
      Ge(),
      Fe(),
      Y(),
      ($ = F()),
      (Ze = `v4-2023-04-27`),
      (Qe = `/workspace/deactivated`));
  }))();
}
function et(e) {
  let t = (0, nt.c)(14),
    { children: r } = e,
    i = he(u),
    { refetch: o } = g(),
    s = ue(),
    c = W(),
    l;
  t[0] !== s || t[1] !== i
    ? ((l = async () => {
        (await w(i, a).logout(),
          await s(`/login?workspaceRecovery=true`, { replace: !0 }));
      }),
      (t[0] = s),
      (t[1] = i),
      (t[2] = l))
    : (l = t[2]);
  let d;
  t[3] === o
    ? (d = t[4])
    : ((d = async (e, t) => {
        let n = await o();
        return !n.isError && n.data?.accountId === e && n.data.userId === t;
      }),
      (t[3] = o),
      (t[4] = d));
  let f;
  t[5] === c
    ? (f = t[6])
    : ((f = async (e, t) => {
        let r = await n.appInfo.get();
        t.throwIfAborted();
        let i = r.chatGptDesktopAuthOrigin ?? `https://chatgpt.com/codex`,
          a = await Ie({
            workspace: e,
            signal: t,
            cancelUrl: new URL(`/`, i).href,
            appearance: c ? `dark` : `light`,
          });
        if (
          (t.throwIfAborted(),
          `tag` in a && a.tag === `custom_checkout_session`)
        )
          G({
            href: new URL(De(a), i).href,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          });
        else if (a.url != null)
          G({
            href: a.url,
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          });
        else throw Error(`Workspace checkout did not return a destination`);
      }),
      (t[5] = c),
      (t[6] = f));
  let p;
  t[7] !== l || t[8] !== d || t[9] !== f
    ? ((p = {
        chooseWorkspace: l,
        isCurrentAccount: d,
        openCheckout: f,
        openCustomerPortal: tt,
      }),
      (t[7] = l),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p))
    : (p = t[10]);
  let m;
  return (
    t[11] !== r || t[12] !== p
      ? ((m = (0, rt.jsx)(Ke, { actions: p, children: r })),
        (t[11] = r),
        (t[12] = p),
        (t[13] = m))
      : (m = t[13]),
    m
  );
}
function tt(e) {
  G({
    href: e,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
var nt, rt;
function it() {
  return (it = e(() => {
    ((nt = R()),
      se(),
      V(),
      D(),
      E(),
      I(),
      Te(),
      Ee(),
      N(),
      p(),
      m(),
      re(),
      Le(),
      $e(),
      (rt = F()));
  }))();
}
it();
export { et as WorkspaceRecoveryGate };
//# sourceMappingURL=gate.electron-6feb537f9317.js.map
