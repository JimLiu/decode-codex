const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./leave-deactivated-workspace-dialog-7c29c0e79838.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./workspace-avatar-fallback-b5b3b6fe1c18.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $un as r,
  Am as i,
  Dkt as a,
  FE as o,
  FG as s,
  GJt as c,
  GS as l,
  Gdn as u,
  HMt as d,
  Hdn as f,
  IE as p,
  IKt as m,
  J7 as h,
  Jkt as g,
  KJt as _,
  KS as v,
  LE as y,
  Ldn as b,
  ME as x,
  Mst as ee,
  Nin as S,
  Nst as C,
  Oin as w,
  PE as T,
  PG as E,
  Pdn as D,
  Pkt as O,
  Q3 as te,
  Qkt as k,
  Qun as A,
  RE as j,
  RKt as M,
  Rin as N,
  Sdn as P,
  TE as F,
  Tdn as ne,
  US as re,
  WMt as ie,
  WS as ae,
  Y5t as oe,
  YS as se,
  ZRt as I,
  ZS as ce,
  cC as L,
  cdn as le,
  cfn as ue,
  d6 as de,
  eC as fe,
  eln as R,
  f7t as pe,
  iOt as z,
  j5 as me,
  jm as B,
  kkt as he,
  lOt as ge,
  ldn as _e,
  ll as ve,
  m7t as ye,
  oC as be,
  pC as xe,
  qMt as Se,
  sfn as Ce,
  t7t as we,
  tC as Te,
  udn as Ee,
  ul as De,
  vtt as V,
  wE as Oe,
  x7 as ke,
  xC as Ae,
  yC as je,
} from "./app-shared-122c56612a72.js";
import {
  DD as Me,
  DE as Ne,
  EE as Pe,
  F4t as H,
  I4t as Fe,
  L4t as U,
  MD as Ie,
  PD as Le,
  R4t as W,
  SD as G,
  TD as Re,
  _D as ze,
  bX as Be,
  f3 as Ve,
  kD as K,
  p3 as He,
  p8t as Ue,
  vD as q,
  xD as We,
  yD as Ge,
  yX as Ke,
} from "./app-initial-69cd8dbddec5.js";
import { Os as qe, js as Je } from "./app-primary-1a9a7a89414a.js";
import { a as Ye, i as Xe } from "./logout-engine-7248d00ed7c0.js";
import {
  a as Ze,
  i as Qe,
  n as $e,
  o as et,
  r as tt,
  s as nt,
  t as rt,
  u as it,
} from "./workspace-f4d3d9a660a8.js";
import {
  i as at,
  n as ot,
  r as st,
  t as ct,
} from "./workspace-type-label-6255ea47a674.js";
import { i as lt, r as ut } from "./login-analytics-26eda34b7181.js";
import { n as dt, t as ft } from "./workspace-avatar-fallback-b5b3b6fe1c18.js";
import {
  i as pt,
  n as mt,
  r as ht,
  t as gt,
} from "./workspace-identifier-7e4ba2f47e89.js";
var _t, vt;
function yt() {
  return (yt = e(() => {
    (ue(),
      (_t = R()),
      (vt = (e) =>
        (0, _t.jsxs)(`svg`, {
          width: 36,
          height: 36,
          viewBox: `0 0 36 36`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, _t.jsx)(`circle`, {
              cx: 18,
              cy: 18,
              r: 16,
              stroke: `currentColor`,
              strokeWidth: 3,
            }),
            (0, _t.jsx)(`path`, {
              fillRule: `evenodd`,
              clipRule: `evenodd`,
              d: `m7.358 14.641 5.056-5.055A2 2 0 0 1 13.828 9h8.343a2 2 0 0 1 1.414.586l5.056 5.055a2 2 0 0 1 .055 2.771l-9.226 9.996a2 2 0 0 1-2.94 0l-9.227-9.996a2 2 0 0 1 .055-2.77Zm6.86-1.939-.426 1.281a2.07 2.07 0 0 1-1.31 1.31l-1.28.426a.296.296 0 0 0 0 .561l1.28.428a2.07 2.07 0 0 1 1.31 1.309l.427 1.28c.09.27.471.27.56 0l.428-1.28a2.07 2.07 0 0 1 1.309-1.31l1.281-.427a.296.296 0 0 0 0-.56l-1.281-.428a2.07 2.07 0 0 1-1.309-1.309l-.427-1.28a.296.296 0 0 0-.561 0z`,
              fill: `currentColor`,
            }),
          ],
        })));
  }))();
}
function bt(e) {
  let t = (0, Z.c)(59),
    {
      currentAccount: n,
      currentAccountLabel: r,
      currentAccounts: l,
      currentEmail: u,
      currentUserId: d,
      currentUserImageUrl: f,
      currentUserName: p,
    } = e,
    m = ye(c),
    _ = N(),
    { accountId: v, userId: b } = s(),
    x = we(`/`),
    C = we(`/workspace/deactivated`),
    w = n?.id ?? null,
    T;
  t[0] === n?.structure
    ? (T = t[1])
    : ((T = n?.structure?.toLowerCase()), (t[0] = n?.structure), (t[1] = T));
  let E = T === `personal`,
    D = n == null || E,
    O = He(D ? f : (n?.profile_picture_url ?? null)),
    te = Se(),
    k = !ie(hn) || Lt(),
    [A, j] = (0, Q.useState)(() => (k && l != null ? J() : [])),
    [P, F] = (0, Q.useState)(null),
    [ne, re] = (0, Q.useState)(!1),
    ae = (0, Q.useRef)(null),
    [oe, se] = (0, Q.useState)(!1),
    [I, ce] = (0, Q.useState)(null),
    [le, ue] = (0, Q.useState)(!1),
    [de, fe] = (0, Q.useState)(null),
    R = l != null,
    pe = tt(l),
    z = R && k && Ht(l),
    B = R
      ? Wt({
          canAddAccountSwitchSession: z,
          currentEmail: u,
          currentSessionToken: P,
          currentUserId: d,
          currentUserImageUrl: f,
          currentUserName: p,
          currentWorkspaces: pe,
          sessions: A,
        })
      : [],
    he = (e, t) => {
      let n = e === void 0 ? pe : e,
        r = t === void 0 ? z : t;
      return !k || !R
        ? Promise.resolve()
        : (se(!0),
          g(async () => {
            let e = await fetch(sn, {
              cache: `no-store`,
              credentials: `include`,
              headers: { [dn]: sn, [fn]: sn },
              signal: AbortSignal.timeout(pn),
            });
            if (!e.ok) return;
            let t = await e.json().catch(Ot),
              i = vn.safeParse(t);
            if (!i.success) return;
            let a = J(),
              o = r ? qt(a, i.data, n, f, p) : Vt(a, i.data);
            (F(i.data.sessionToken), j(o), r && Gt(o));
          })
            .catch(Dt)
            .finally(() => {
              se(!1);
            }));
    },
    xe = (0, Q.useEffectEvent)(() => {
      queueMicrotask(() => {
        he();
      });
    }),
    Ce;
  (t[2] !== z || t[3] !== l || t[4] !== k
    ? ((Ce = [z, l, k]), (t[2] = z), (t[3] = l), (t[4] = k), (t[5] = Ce))
    : (Ce = t[5]),
    (0, Q.useEffect)(() => {
      k && l != null && xe();
    }, Ce));
  let Te;
  t[6] === n?.name
    ? (Te = t[7])
    : ((Te = n?.name?.trim() || null), (t[6] = n?.name), (t[7] = Te));
  let Ee = Te,
    De = (D ? d : n?.id) ?? void 0,
    V;
  t[8] === D
    ? (V = t[9])
    : ((V = D ? void 0 : (0, $.jsx)(vt, { className: `size-5` })),
      (t[8] = D),
      (t[9] = V));
  let Oe = D ? p : Ee,
    Ae;
  t[10] !== O || t[11] !== De || t[12] !== V || t[13] !== Oe
    ? ((Ae = (0, $.jsx)(Ke, {
        alt: ``,
        colorKey: De,
        fallback: V,
        name: Oe,
        size: `response`,
        src: O,
      })),
      (t[10] = O),
      (t[11] = De),
      (t[12] = V),
      (t[13] = Oe),
      (t[14] = Ae))
    : (Ae = t[14]);
  let je = Ae,
    Me = n?.plan_type === `quorum` ? (p ?? Ee) : Ee,
    Ne = D ? (p ?? r) : (Me ?? r),
    Pe = (l?.accounts?.length ?? 0) > 1,
    H;
  t[15] !== n || t[16] !== Pe
    ? ((H = (0, $.jsx)(At, { account: n, hasMultipleWorkspaces: Pe })),
      (t[15] = n),
      (t[16] = Pe),
      (t[17] = H))
    : (H = t[17]);
  let Fe;
  t[18] !== Ne || t[19] !== H || t[20] !== je
    ? ((Fe = { label: Ne, subtitle: H, icon: je }),
      (t[18] = Ne),
      (t[19] = H),
      (t[20] = je),
      (t[21] = Fe))
    : (Fe = t[21]);
  let U = Fe;
  if (!k) {
    let e;
    return (
      t[22] === U
        ? (e = t[23])
        : ((e = (0, $.jsx)(kt, { disabled: !0, workspaceIdentity: U })),
          (t[22] = U),
          (t[23] = e)),
      e
    );
  }
  let Ie;
  t[24] !== u ||
  t[25] !== P ||
  t[26] !== d ||
  t[27] !== w ||
  t[28] !== E ||
  t[29] !== x ||
  t[30] !== C ||
  t[31] !== m ||
  t[32] !== j ||
  t[33] !== te ||
  t[34] !== I
    ? ((Ie = (e, t) => {
        let n = Zt(e, t);
        if (
          I != null ||
          (!t.isDeactivated &&
            t.canAccessWithSession !== !1 &&
            Qt(e, t, P, d, u, w, E))
        )
          return Promise.resolve();
        (ue(!1), fe(null), ce(n));
        let r = Y(e, P, d, u),
          i = r ? `workspace_switcher` : `account_switcher`,
          o = Ze(t.isDeactivated ? C : x);
        if (
          (It({
            scope: m,
            action: `triggered`,
            session: e,
            switchFlow: i,
            workspace: t,
          }),
          r)
        ) {
          let n = Qe(te),
            r = a({ showLoadingScreen: !0 });
          return it(t, n, o)
            .then(async (n) => {
              let { willRedirect: r } = n;
              (It({
                scope: m,
                action: `succeeded`,
                session: e,
                switchFlow: i,
                workspace: t,
              }),
                r || (await et(o)));
            })
            .catch((e) => {
              (_e.error(`Browser workspace switch failed`, {
                safe: { switchFlow: i },
                sensitive: { error: e },
              }),
                e instanceof $e &&
                  fe(
                    `${e.message} Connect to an approved network or contact your workspace admin.`,
                  ),
                ue(!0),
                ce(null));
            })
            .finally(r);
        }
        let s = a({ showLoadingScreen: !0 });
        return Pt(e, t.workspaceAccountId)
          .then(
            () => (
              It({
                scope: m,
                action: `succeeded`,
                session: e,
                switchFlow: i,
                workspace: t,
              }),
              et(o)
            ),
          )
          .catch((e) => {
            (_e.error(`Browser saved account switch failed`, {
              safe: { switchFlow: i },
              sensitive: { error: e },
            }),
              j(J()),
              ue(!0),
              ce(null));
          })
          .finally(s);
      }),
      (t[24] = u),
      (t[25] = P),
      (t[26] = d),
      (t[27] = w),
      (t[28] = E),
      (t[29] = x),
      (t[30] = C),
      (t[31] = m),
      (t[32] = j),
      (t[33] = te),
      (t[34] = I),
      (t[35] = Ie))
    : (Ie = t[35]);
  let Le = Ie,
    W = null;
  if (de != null) {
    let e;
    (t[36] === de
      ? (e = t[37])
      : ((e = (0, $.jsx)(L.Item, { disabled: !0, children: de })),
        (t[36] = de),
        (t[37] = e)),
      (W = e));
  } else if (le) {
    let e;
    (t[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(L.Item, {
          disabled: !0,
          children: (0, $.jsx)(S, {
            id: `codex.profileDropdown.switchAccountFailed`,
            defaultMessage: `Couldn’t switch accounts. Try again`,
            description: `Error shown in the account switcher submenu when changing to another ChatGPT account fails`,
          }),
        })),
        (t[38] = e))
      : (e = t[38]),
      (W = e));
  }
  let G = B.length === 2 && B.every(Et),
    Re = (e, t) => {
      let n = Qt(e, t, P, d, u, w, E),
        r = Zt(e, t),
        a = t.isPersonalWorkspace ? null : t.workspaceName?.trim();
      G && (a = e.name?.trim() || a);
      let s = t.isPersonalWorkspace
          ? (t.workspaceImageUrl ?? e.userImageUrl)
          : t.workspaceImageUrl,
        c = !t.isDeactivated && t.canAccessWithSession === !1,
        f = Y(e, P, d, u)
          ? l?.accounts?.find((e) => e.id === t.workspaceAccountId)
          : void 0,
        p =
          t.isDeactivated === !0 &&
          f?.structure === `workspace` &&
          f.account_user_role === `account-owner` &&
          ge(f.plan_type) &&
          f.can_access_with_session !== !1,
        h = G ? (0, $.jsx)($.Fragment, { children: nn(e) }) : null;
      t.isDeactivated
        ? (h = (0, $.jsx)(S, {
            id: `codex.profileDropdown.deactivatedWorkspace`,
            defaultMessage: `Deactivated`,
            description: `Secondary label for a saved workspace that requires recovery before it can be used`,
          }))
        : c &&
          (h = t.ssoConnectionName
            ? (0, $.jsx)(S, {
                id: `codex.profileDropdown.inaccessibleWorkspaceWithSso`,
                defaultMessage: `Authenticate with SSO to access this workspace`,
                description: `Secondary text under a workspace in the account switcher when the current session cannot access it and the user must authenticate with single sign-on (SSO). Keep concise.`,
              })
            : (0, $.jsx)(S, {
                id: `codex.profileDropdown.inaccessibleWorkspaceWithoutSso`,
                defaultMessage: `Authenticate without SSO to access this workspace`,
                description: `Secondary text under a workspace in the account switcher when the current session cannot access it and the user must authenticate without single sign-on (SSO). Keep concise.`,
              }));
      let g = X(e).filter(Tt).map(wt),
        x =
          !ne || G || t.isPersonalWorkspace || t.isDeactivated
            ? void 0
            : ht(te, t.workspaceAccountId, t.workspaceName?.trim() ?? ``, g);
      x != null &&
        (h = (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(gt, {
              workspaceId: t.workspaceAccountId,
              shortId: x,
              sameNameWorkspaceIds: g
                .filter((e) => e.name === (t.workspaceName?.trim() ?? ``))
                .map(Ct),
              accountId: Y(e, P, d, u) ? w : null,
            }),
            h != null &&
              (0, $.jsxs)($.Fragment, { children: [(0, $.jsx)(`br`, {}), h] }),
          ],
        }));
      let C = t.isDeactivated
          ? (0, $.jsx)(me, {})
          : (0, $.jsx)(jt, {
              colorKey: t.isPersonalWorkspace
                ? (e.userId ?? void 0)
                : t.workspaceAccountId,
              imageUrl: s,
              isPersonalWorkspace: !!t.isPersonalWorkspace,
              name: e.name ?? a ?? nn(e),
            }),
        T = I === r,
        D;
      T
        ? (D = (0, $.jsx)(o, { className: `icon-base` }))
        : c && (D = (0, $.jsx)(y, { asset: ve }));
      let O = (0, $.jsx)(`span`, {
          className: `whitespace-nowrap`,
          children:
            a ||
            (t.isPersonalWorkspace
              ? (0, $.jsx)(S, {
                  id: `codex.profileDropdown.personalAccountTitle`,
                  defaultMessage: `Personal account`,
                  description: `Label for a personal account`,
                })
              : (0, $.jsx)(S, {
                  id: `codex.profileDropdown.defaultAccountTitle`,
                  defaultMessage: `Default account`,
                  description: `Fallback label when a non-personal account has no display name`,
                })),
        }),
        k = D ?? (n ? (0, $.jsx)(y, { asset: ee }) : void 0);
      if (t.isDeactivated) {
        let a = pe.find((e) => e.workspaceAccountId === v),
          o =
            f?.structure.toLowerCase() === `workspace` &&
            v != null &&
            v === w &&
            b != null &&
            b === d &&
            a != null &&
            !a.isDeactivated &&
            !n,
          s = t.workspaceName?.trim()
            ? _.formatMessage(
                {
                  id: `codex.profileDropdown.deactivatedWorkspace.namedOptions`,
                  defaultMessage: `Options for {workspaceName}`,
                  description: `Accessible label for the options button beside a deactivated workspace in the account switcher. workspaceName is the workspace’s display name.`,
                },
                { workspaceName: t.workspaceName.trim() },
              )
            : _.formatMessage({
                id: `codex.profileDropdown.deactivatedWorkspace.options`,
                defaultMessage: `Workspace options`,
                description: `Accessible label for the options button beside a deactivated workspace with no display name in the account switcher.`,
              });
        return (0, $.jsxs)(
          `div`,
          {
            className: `flex items-center pe-2.5`,
            children: [
              (0, $.jsx)(L.Item, {
                className: `min-w-0 flex-1`,
                disabled: !0,
                leftIcon: C,
                rightIcon: k,
                SubText: h,
                children: O,
              }),
              (0, $.jsxs)(be, {
                align: `end`,
                alignOffset: -4,
                contentWidth: `sm`,
                disabled: I != null,
                modal: !0,
                onCloseAutoFocus: (e) => {
                  ae.current === r && (e.preventDefault(), (ae.current = null));
                },
                onInteractOutside: (e) => {
                  e.detail.originalEvent.type === `pointerdown` &&
                    (ae.current = r);
                },
                onOpenChange: (e) => {
                  e && (ae.current = null);
                },
                side: `bottom`,
                sideOffset: 3,
                triggerButton: (0, $.jsx)(L.ItemSlot, {
                  asChild: !0,
                  onPointerMove: St,
                  onSelect: xt,
                  children: (0, $.jsx)(i, {
                    label: s,
                    opticallyAlign: `end`,
                    size: `sm`,
                  }),
                }),
                children: [
                  p
                    ? (0, $.jsx)(L.Item, {
                        onSelect: () => {
                          Le(e, t);
                        },
                        children: (0, $.jsx)(S, {
                          id: `codex.profileDropdown.reactivateWorkspace`,
                          defaultMessage: `Reactivate workspace`,
                          description: `Action in the account switcher that opens recovery for a deactivated Business workspace owned by the signed-in user`,
                        }),
                      })
                    : null,
                  (0, $.jsx)(L.Item, {
                    disabled: !o,
                    focusableWhenDisabled: !0,
                    onSelect: () => {
                      o &&
                        f != null &&
                        v != null &&
                        b != null &&
                        M(m, xn, {
                          email: u,
                          expectedIdentity: { accountId: v, userId: b },
                          onLeft: () => Kt(e, t.workspaceAccountId),
                          workspace: f,
                        });
                    },
                    tone: `destructive`,
                    tooltipText: o
                      ? void 0
                      : (0, $.jsx)(S, {
                          id: `codex.profileDropdown.deactivatedWorkspace.leaveUnavailable`,
                          defaultMessage: `Switch to an active workspace in this account to leave`,
                          description: `Tooltip for the unavailable Leave workspace action beside a deactivated workspace belonging to another saved account or an account without an active workspace session.`,
                        }),
                    children: (0, $.jsx)(S, {
                      id: `codex.profileDropdown.deactivatedWorkspace.leave`,
                      defaultMessage: `Leave workspace`,
                      description: `Destructive menu action that opens confirmation to leave a deactivated workspace in the account switcher.`,
                    }),
                  }),
                ],
              }),
            ],
          },
          r,
        );
      }
      return (0, $.jsx)(
        L.Item,
        {
          disabled: I != null,
          leftIcon: C,
          onSelect: () => {
            Le(e, t);
          },
          rightIcon: k,
          SubText: h,
          subTextAllowWrap: c,
          children: O,
        },
        r,
      );
    },
    ze = kt,
    Be = (e) => {
      (re(e), e && he());
    },
    Ve = B.map((e, t) =>
      (0, $.jsxs)(
        Q.Fragment,
        {
          children: [
            !G &&
              (0, $.jsxs)($.Fragment, {
                children: [
                  t > 0 && (0, $.jsx)(L.Separator, {}),
                  (0, $.jsx)(L.Item, {
                    variant: `label`,
                    leftIcon: (0, $.jsx)(ke, {}),
                    children:
                      nn(e) ||
                      (0, $.jsx)(S, {
                        id: `codex.profileDropdown.unnamedAccount`,
                        defaultMessage: `Account`,
                        description: `Fallback label for a saved ChatGPT account without an email address or display name`,
                      }),
                  }),
                ],
              }),
            X(e).map((t) => Re(e, t)),
          ],
        },
        Xt(e),
      ),
    ),
    K;
  t[39] !== R || t[40] !== oe || t[41] !== B
    ? ((K =
        (oe || !R) && B.length === 0
          ? (0, $.jsx)(L.Item, {
              disabled: !0,
              children: (0, $.jsx)(S, {
                id: `codex.profileDropdown.loadingAccounts`,
                defaultMessage: `Loading accounts…`,
                description: `Temporary account switcher submenu label while saved ChatGPT accounts are loading`,
              }),
            })
          : null),
      (t[39] = R),
      (t[40] = oe),
      (t[41] = B),
      (t[42] = K))
    : (K = t[42]);
  let Ue;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (0, $.jsx)(bn, { placement: `account` })), (t[43] = Ue))
    : (Ue = t[43]);
  let q;
  t[44] !== z ||
  t[45] !== P ||
  t[46] !== m ||
  t[47] !== A ||
  t[48] !== B ||
  t[49] !== j
    ? ((q = z
        ? (0, $.jsxs)($.Fragment, {
            children: [
              B.length > 0 ? (0, $.jsx)(L.Separator, {}) : null,
              (0, $.jsx)(L.Item, {
                leftIcon: (0, $.jsx)(h, {}),
                onSelect: () => {
                  if (A.length < un) {
                    an(m);
                    return;
                  }
                  M(m, Mt, {
                    accounts: A,
                    currentSessionToken: P,
                    onSessionsChanged: () => {
                      j(J());
                    },
                  });
                },
                children: (0, $.jsx)(S, {
                  id: `codex.profileDropdown.addAccount`,
                  defaultMessage: `Add account`,
                  description: `Account switcher submenu item that starts login to add another ChatGPT account`,
                }),
              }),
            ],
          })
        : null),
      (t[44] = z),
      (t[45] = P),
      (t[46] = m),
      (t[47] = A),
      (t[48] = B),
      (t[49] = j),
      (t[50] = q))
    : (q = t[50]);
  let We;
  return (
    t[51] !== ze ||
    t[52] !== W ||
    t[53] !== Be ||
    t[54] !== Ve ||
    t[55] !== K ||
    t[56] !== q ||
    t[57] !== U
      ? ((We = (0, $.jsxs)(ze, {
          workspaceIdentity: U,
          onOpenChange: Be,
          children: [Ve, K, W, Ue, q],
        })),
        (t[51] = ze),
        (t[52] = W),
        (t[53] = Be),
        (t[54] = Ve),
        (t[55] = K),
        (t[56] = q),
        (t[57] = U),
        (t[58] = We))
      : (We = t[58]),
    We
  );
}
function xt(e) {
  return e.preventDefault();
}
function St(e) {
  e.pointerType === `mouse` && e.preventDefault();
}
function Ct(e) {
  return e.id;
}
function wt(e) {
  return { id: e.workspaceAccountId, name: e.workspaceName?.trim() ?? `` };
}
function Tt(e) {
  return !e.isPersonalWorkspace && !e.isDeactivated;
}
function Et(e) {
  return X(e).length === 1;
}
function Dt() {}
function Ot() {
  return null;
}
function kt(e) {
  let t = (0, Z.c)(23),
    {
      children: n,
      disabled: r,
      open: i,
      onOpenChange: a,
      workspaceIdentity: o,
    } = e;
  if (r !== void 0 && r) {
    let e;
    t[0] === o.subtitle
      ? (e = t[1])
      : ((e = (0, $.jsx)($.Fragment, { children: o.subtitle })),
        (t[0] = o.subtitle),
        (t[1] = e));
    let n;
    return (
      t[2] !== e || t[3] !== o.icon || t[4] !== o.label
        ? ((n = (0, $.jsx)(L.Item, {
            className: `opacity-100`,
            disabled: !0,
            leftIcon: o.icon,
            SubText: e,
            children: o.label,
          })),
          (t[2] = e),
          (t[3] = o.icon),
          (t[4] = o.label),
          (t[5] = n))
        : (n = t[5]),
      n
    );
  }
  let s;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, $.jsx)(de, {
        className: `text-tertiary`,
        "data-rtl-flip": ``,
      })),
      (t[6] = s))
    : (s = t[6]);
  let c;
  t[7] === o.label
    ? (c = t[8])
    : ((c = (0, $.jsx)(`span`, { className: `truncate`, children: o.label })),
      (t[7] = o.label),
      (t[8] = c));
  let l;
  t[9] === o.subtitle
    ? (l = t[10])
    : ((l = (0, $.jsx)(`span`, {
        className: `min-w-0 truncate text-xs leading-dense text-tertiary`,
        children: o.subtitle,
      })),
      (t[9] = o.subtitle),
      (t[10] = l));
  let u;
  t[11] !== c || t[12] !== l
    ? ((u = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 flex-1 flex-col`,
        "data-testid": `workspace-switcher-trigger`,
        children: [c, l],
      })),
      (t[11] = c),
      (t[12] = l),
      (t[13] = u))
    : (u = t[13]);
  let d;
  t[14] !== u || t[15] !== o.icon
    ? ((d = (0, $.jsx)(je, {
        leftIcon: o.icon,
        trailingContent: s,
        children: u,
      })),
      (t[14] = u),
      (t[15] = o.icon),
      (t[16] = d))
    : (d = t[16]);
  let f;
  return (
    t[17] !== n ||
    t[18] !== a ||
    t[19] !== i ||
    t[20] !== d ||
    t[21] !== o.label
      ? ((f = (0, $.jsx)(L.FlyoutSubmenuItem, {
          align: `end`,
          contentSurface: `opaque`,
          contentWidth: `panel`,
          label: o.label,
          open: i,
          triggerContent: d,
          onOpenChange: a,
          children: n,
        })),
        (t[17] = n),
        (t[18] = a),
        (t[19] = i),
        (t[20] = d),
        (t[21] = o.label),
        (t[22] = f))
      : (f = t[22]),
    f
  );
}
function At(e) {
  let t = (0, Z.c)(9),
    { account: n, hasMultipleWorkspaces: r } = e;
  if (n == null) return null;
  if (n.structure.toLowerCase() === `personal`) {
    if (r) {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, $.jsx)(S, {
              id: `navigation.switchAccounts.personalAccountWorkspaceName`,
              defaultMessage: `Personal account`,
              description: `Label shown for personal account rows in the switch accounts workspace list`,
            })),
            (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    switch (n.plan_type) {
      case `free`: {
        let e;
        return (
          t[1] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, $.jsx)(S, { ...st.free })), (t[1] = e))
            : (e = t[1]),
          e
        );
      }
      case `go`: {
        let e;
        return (
          t[2] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, $.jsx)(S, { ...st.go })), (t[2] = e))
            : (e = t[2]),
          e
        );
      }
      case `plus`: {
        let e;
        return (
          t[3] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, $.jsx)(S, { ...st.plus })), (t[3] = e))
            : (e = t[3]),
          e
        );
      }
      case `pro`:
      case `promax`:
      case `prolite`: {
        let e;
        return (
          t[4] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, $.jsx)(S, { ...st.pro })), (t[4] = e))
            : (e = t[4]),
          e
        );
      }
      default:
        return null;
    }
  }
  let i;
  t[5] === n ? (i = t[6]) : ((i = ct(n)), (t[5] = n), (t[6] = i));
  let a = i,
    o;
  return (
    t[7] === a
      ? (o = t[8])
      : ((o = a == null ? null : (0, $.jsx)(S, { ...a })),
        (t[7] = a),
        (t[8] = o)),
    o
  );
}
function jt(e) {
  let t = (0, Z.c)(7),
    { colorKey: n, imageUrl: r, isPersonalWorkspace: i, name: a } = e,
    o = He(r),
    s;
  t[0] === i
    ? (s = t[1])
    : ((s = i ? void 0 : (0, $.jsx)(ft, { size: `response` })),
      (t[0] = i),
      (t[1] = s));
  let c;
  return (
    t[2] !== n || t[3] !== a || t[4] !== o || t[5] !== s
      ? ((c = (0, $.jsx)(Ke, {
          alt: ``,
          colorKey: n,
          fallback: s,
          name: a,
          referrerPolicy: `no-referrer`,
          size: `response`,
          src: o,
        })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
function Mt(e) {
  let t = (0, Z.c)(49),
    {
      accounts: r,
      currentSessionToken: i,
      onClose: a,
      onSessionsChanged: o,
    } = e,
    [s, c] = (0, Q.useState)(r[0]?.sessionToken ?? null),
    [u, d] = (0, Q.useState)(!1),
    [f, p] = (0, Q.useState)(!1),
    m;
  if (t[0] !== r || t[1] !== s) {
    let e;
    (t[3] === s
      ? (e = t[4])
      : ((e = (e) => e.sessionToken === s), (t[3] = s), (t[4] = e)),
      (m = r.find(e)),
      (t[0] = r),
      (t[1] = s),
      (t[2] = m));
  } else m = t[2];
  let h = m,
    g;
  t[5] !== i || t[6] !== u || t[7] !== a || t[8] !== o || t[9] !== h
    ? ((g = () =>
        h == null || u
          ? Promise.resolve()
          : (d(!0),
            p(!1),
            Nt({ currentSessionToken: i, session: h })
              .then(() => {
                a();
              })
              .catch(() => {
                (o(), p(!0), d(!1));
              }))),
      (t[5] = i),
      (t[6] = u),
      (t[7] = a),
      (t[8] = o),
      (t[9] = h),
      (t[10] = g))
    : (g = t[10]);
  let _ = g,
    y;
  t[11] !== u || t[12] !== a
    ? ((y = (e) => {
        !e && !u && a();
      }),
      (t[11] = u),
      (t[12] = a),
      (t[13] = y))
    : (y = t[13]);
  let b;
  t[14] === _
    ? (b = t[15])
    : ((b = (e) => {
        (e.preventDefault(), _());
      }),
      (t[14] = _),
      (t[15] = b));
  let ee;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, $.jsx)(fe, {
        asChild: !0,
        children: (0, $.jsx)(`span`, {
          children: (0, $.jsx)(S, {
            id: `codex.profileDropdown.accountSwitcherLogout.title`,
            defaultMessage: `Choose an account to log out`,
            description: `Title of the dialog shown when adding a third saved ChatGPT account`,
          }),
        }),
      })),
      (t[16] = ee))
    : (ee = t[16]);
  let C;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, $.jsx)(v, {
        children: (0, $.jsx)(l, {
          title: ee,
          subtitle: (0, $.jsx)(n, {
            children: (0, $.jsx)(S, {
              id: `codex.profileDropdown.accountSwitcherLogout.description`,
              defaultMessage: `You’re already logged in to two accounts. Log out of one to add a new account.`,
              description: `Description of the dialog shown when adding a third saved ChatGPT account`,
            }),
          }),
        }),
      })),
      (t[17] = C))
    : (C = t[17]);
  let w;
  if (t[18] !== r || t[19] !== u || t[20] !== s) {
    let e;
    (t[22] !== u || t[23] !== s
      ? ((e = (e) => {
          let t = e.sessionToken === s;
          return (0, $.jsxs)(
            x,
            {
              className: `w-full`,
              type: `button`,
              color: t ? `secondary` : `ghostActive`,
              size: `dialog`,
              "aria-pressed": t,
              disabled: u,
              onClick: () => {
                c(e.sessionToken);
              },
              children: [
                (0, $.jsx)(te, { className: t ? void 0 : `invisible` }),
                (0, $.jsx)(`span`, {
                  className: `min-w-0 truncate`,
                  children:
                    nn(e) ??
                    (0, $.jsx)(S, {
                      id: `codex.profileDropdown.unnamedAccount`,
                      defaultMessage: `Account`,
                      description: `Fallback label for a saved ChatGPT account without an email address or display name`,
                    }),
                }),
              ],
            },
            Xt(e),
          );
        }),
        (t[22] = u),
        (t[23] = s),
        (t[24] = e))
      : (e = t[24]),
      (w = r.map(e)),
      (t[18] = r),
      (t[19] = u),
      (t[20] = s),
      (t[21] = w));
  } else w = t[21];
  let T;
  t[25] === w
    ? (T = t[26])
    : ((T = (0, $.jsx)(`div`, {
        className: `flex flex-col gap-1`,
        children: w,
      })),
      (t[25] = w),
      (t[26] = T));
  let E;
  t[27] === f
    ? (E = t[28])
    : ((E = f
        ? (0, $.jsx)(`p`, {
            role: `alert`,
            className: `mt-3 text-sm text-danger`,
            children: (0, $.jsx)(S, {
              id: `codex.profileDropdown.accountSwitcherLogout.failed`,
              defaultMessage: `Couldn’t log out this account. Try again`,
              description: `Error shown when the selected saved account cannot be logged out before adding another account`,
            }),
          })
        : null),
      (t[27] = f),
      (t[28] = E));
  let D;
  t[29] !== T || t[30] !== E
    ? ((D = (0, $.jsxs)(v, { children: [T, E] })),
      (t[29] = T),
      (t[30] = E),
      (t[31] = D))
    : (D = t[31]);
  let O;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, $.jsx)(S, {
        id: `codex.profileDropdown.accountSwitcherLogout.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes the add-account replacement dialog`,
      })),
      (t[32] = O))
    : (O = t[32]);
  let k;
  t[33] !== u || t[34] !== a
    ? ((k = (0, $.jsx)(x, {
        color: `ghost`,
        type: `button`,
        disabled: u,
        onClick: a,
        children: O,
      })),
      (t[33] = u),
      (t[34] = a),
      (t[35] = k))
    : (k = t[35]);
  let A = u || h == null,
    j;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = (0, $.jsx)(S, {
        id: `codex.profileDropdown.accountSwitcherLogout.confirm`,
        defaultMessage: `Log out and continue`,
        description: `Button that logs out the selected saved account before adding another account`,
      })),
      (t[36] = j))
    : (j = t[36]);
  let M;
  t[37] === A
    ? (M = t[38])
    : ((M = (0, $.jsx)(x, {
        color: `danger`,
        type: `submit`,
        disabled: A,
        children: j,
      })),
      (t[37] = A),
      (t[38] = M));
  let N;
  t[39] !== k || t[40] !== M
    ? ((N = (0, $.jsx)(v, { children: (0, $.jsxs)(ae, { children: [k, M] }) })),
      (t[39] = k),
      (t[40] = M),
      (t[41] = N))
    : (N = t[41]);
  let P;
  t[42] !== D || t[43] !== N || t[44] !== b
    ? ((P = (0, $.jsxs)(re, { as: `form`, onSubmit: b, children: [C, D, N] })),
      (t[42] = D),
      (t[43] = N),
      (t[44] = b),
      (t[45] = P))
    : (P = t[45]);
  let F;
  return (
    t[46] !== P || t[47] !== y
      ? ((F = (0, $.jsx)(ce, {
          open: !0,
          onOpenChange: y,
          size: `narrow`,
          children: P,
        })),
        (t[46] = P),
        (t[47] = y),
        (t[48] = F))
      : (F = t[48]),
    F
  );
}
function Nt({ currentSessionToken: e, session: t }) {
  let n = a(),
    r = Rt(t, e);
  return (async () => {
    if (r == null)
      throw Error(`Failed to stage add-account logout continuation.`);
    if (
      (await Xe(),
      !K(r) ||
        (await g(async () => {
          if (!Ie(r))
            throw (
              We(r),
              Error(`Add-account logout continuation was replaced.`)
            );
        }),
        !Me(r)))
    )
      throw (G(r), Error(`Add-account logout continuation was replaced.`));
    if (!(await Le(r, () => Pe(() => {}))))
      throw Error(`Add-account logout continuation was replaced.`);
    let e = new URL(`/auth/logout`, window.location.origin);
    (e.searchParams.set(`account_switch_action`, `logout`),
      window.location.assign(e.toString()));
  })().catch((e) => {
    throw (n(), r != null && G(r), e);
  });
}
async function Pt(e, t = X(e)[0]?.workspaceAccountId) {
  return (
    await Xe(),
    g(async () => {
      try {
        await Ft(e, t);
      } catch (t) {
        throw (Bt(e.sessionToken), t);
      }
    })
  );
}
async function Ft(e, t = X(e)[0]?.workspaceAccountId) {
  let n = await fetch(cn, {
    method: `POST`,
    credentials: `include`,
    headers: {
      "Content-Type": `application/json`,
      [ln]: e.sessionToken,
      [dn]: cn,
      [fn]: cn,
    },
    body: JSON.stringify({ workspaceAccountId: t }),
  });
  if (!n.ok) {
    let e = await n.text();
    throw Error(e || `Failed to switch accounts.`);
  }
}
function It({ scope: e, action: n, session: r, switchFlow: i, workspace: a }) {
  t(e, Fe, {
    actionType:
      n === `triggered`
        ? H.CHATGPT_ACCOUNT_SWITCHER_ACTION_TYPE_SWITCH_TRIGGERED
        : H.CHATGPT_ACCOUNT_SWITCHER_ACTION_TYPE_SWITCH_SUCCEEDED,
    sourceType:
      i === `workspace_switcher`
        ? U.CHATGPT_ACCOUNT_SWITCHER_SOURCE_TYPE_WORKSPACE_SWITCHER
        : U.CHATGPT_ACCOUNT_SWITCHER_SOURCE_TYPE_ACCOUNT_SWITCHER_MENU,
    switchFlowType:
      i === `workspace_switcher`
        ? W.CHATGPT_ACCOUNT_SWITCHER_SWITCH_FLOW_TYPE_WORKSPACE_SWITCHER
        : W.CHATGPT_ACCOUNT_SWITCHER_SWITCH_FLOW_TYPE_ACCOUNT_SWITCHER,
    targetWorkspaceAccountId: a.workspaceAccountId,
    toUserId: r.userId ?? void 0,
  });
}
function Lt() {
  let e = k(ze);
  return (
    e === `logout_switch` ||
    e === `logout_all` ||
    e?.startsWith(`logout_switch_`) === !0 ||
    e?.startsWith(`logout_all_`) === !0
  );
}
function Rt(e, t) {
  let n = e.sessionToken === mn ? t : e.sessionToken;
  if (n == null) return null;
  let r = zt(e),
    i = window.crypto.randomUUID(),
    a = r == null ? `logout_switch` : `logout_switch_` + r,
    o = new URL(window.location.href),
    s = o.pathname + o.search + o.hash,
    c = {
      flowId: i,
      pendingResume: a,
      pendingAction: q,
      pendingCallbackUrl: s,
      storedSessionToken: e.sessionToken,
      selectedSessionToken: n,
      selectedWorkspaceAccountId: X(e)[0]?.workspaceAccountId,
    };
  return Ge(c) ? c : null;
}
function zt(e) {
  if (e.email != null) return e.email;
  if (e.phoneNumber == null) return null;
  let t = e.phoneNumber.replace(/\D/g, ``);
  return t.length > 0 ? t : null;
}
function Bt(e) {
  let t = J().filter((t) => t.sessionToken !== e);
  return (Gt(t), t);
}
function Vt(e, t) {
  let n = e.filter((e) =>
    Y(e, t.sessionToken, t.user?.id ?? null, t.user?.email ?? null),
  );
  return (n.length !== e.length && Gt(n), n);
}
function Ht(e) {
  return !(e?.accounts ?? []).some((e) => {
    if (!Ut(e.plan_type)) return !1;
    let t = yn.safeParse(e);
    return (
      !t.success ||
      (t.data.enable_account_switching ??
        t.data.enableAccountSwitching ??
        !1) === !1
    );
  });
}
function Ut(e) {
  return [
    `business`,
    `enterprise_cbp_usage_based`,
    `enterprise_cbp_automation`,
    `hc`,
    `finserv`,
    `law`,
    `ent26`,
    `enterprise`,
  ].includes(e);
}
function Wt({
  canAddAccountSwitchSession: e,
  currentEmail: t,
  currentSessionToken: n,
  currentUserId: r,
  currentUserImageUrl: i,
  currentUserName: a,
  currentWorkspaces: o,
  sessions: s,
}) {
  let c = s.find((e) => Y(e, n, r, t)),
    l = c;
  o.length > 0 &&
    (l =
      c == null
        ? {
            authProvider: null,
            email: tn(t),
            lastLoggedInAt: null,
            name: a,
            phoneNumber: null,
            sessionToken: mn,
            userId: r,
            userImageUrl: i,
            workspaces: o,
          }
        : {
            ...c,
            name: a ?? c.name,
            userImageUrl: i ?? c.userImageUrl,
            sessionToken: mn,
            workspaces: o,
          });
  let u = s.filter((e) => e !== c);
  return e ? (l == null ? u : [l, ...u]) : l == null ? [] : [l];
}
function J() {
  try {
    let e = window.localStorage.getItem(on);
    if (e == null) return [];
    let t = JSON.parse(e);
    return Array.isArray(t)
      ? Jt(
          t.flatMap((e) => {
            let t = _n.safeParse(e);
            return t.success
              ? [
                  {
                    ...t.data,
                    authProvider: t.data.authProvider ?? null,
                    email: tn(t.data.email),
                    lastLoggedInAt: t.data.lastLoggedInAt ?? null,
                    name: t.data.name ?? null,
                    phoneNumber: t.data.phoneNumber ?? null,
                    sessionToken: t.data.sessionToken,
                    userId: t.data.userId ?? null,
                    userImageUrl: t.data.userImageUrl ?? null,
                    workspaces: en(t.data.workspaces, t.data.userId ?? null),
                  },
                ]
              : [];
          }),
        )
      : [];
  } catch {
    return [];
  }
}
function Gt(e) {
  try {
    window.localStorage.setItem(on, JSON.stringify(Jt(e)));
  } catch {}
}
function Kt(e, t) {
  return g(async () => {
    Gt(
      J().map((n) =>
        Yt(n, e)
          ? {
              ...n,
              workspaces: n.workspaces.filter(
                (e) => e.workspaceAccountId !== t,
              ),
            }
          : n,
      ),
    );
  });
}
function qt(e, t, n, r, i) {
  let a = {
      email: tn(t.user?.email),
      sessionToken: t.sessionToken,
      userId: t.user?.id ?? null,
    },
    o = e.find((e) => Yt(e, a)),
    s = {
      ...o,
      authProvider: t.authProvider ?? o?.authProvider ?? null,
      email: a.email ?? o?.email ?? null,
      lastLoggedInAt: Date.now(),
      name: i ?? t.user?.name ?? o?.name ?? null,
      phoneNumber: t.user?.phone_number ?? o?.phoneNumber ?? null,
      sessionToken: t.sessionToken,
      userId: a.userId ?? o?.userId ?? null,
      userImageUrl: r ?? t.user?.image ?? o?.userImageUrl ?? null,
      workspaces: n.length > 0 ? $t(n) : (o?.workspaces ?? []),
    };
  return Jt([...e.filter((e) => !Yt(e, a)), s]);
}
function Jt(e) {
  let t = [...e].sort(
      (e, t) => (t.lastLoggedInAt ?? -1) - (e.lastLoggedInAt ?? -1),
    ),
    n = [];
  for (let e of t)
    if (!n.some((t) => Yt(t, e)) && (n.push(e), n.length === un)) break;
  return n;
}
function Yt(e, t) {
  return e.sessionToken === t.sessionToken
    ? !0
    : e.userId != null && t.userId != null
      ? e.userId === t.userId
      : e.email != null && t.email != null && e.email === t.email;
}
function Xt(e) {
  return e.userId == null
    ? e.email == null
      ? `token:${e.sessionToken}`
      : `email:${e.email}`
    : `user:${e.userId}`;
}
function Zt(e, t) {
  return `${e.sessionToken}:${t.workspaceAccountId}`;
}
function Y(e, t, n, r) {
  if (e.sessionToken === mn) return !0;
  if (t != null) return e.sessionToken === t;
  if (n != null && e.userId != null) return e.userId === n;
  let i = tn(r);
  return i != null && e.email === i;
}
function Qt(e, t, n, r, i, a, o) {
  return Y(e, n, r, i)
    ? a == null
      ? o && t.isPersonalWorkspace === !0
      : t.workspaceAccountId === a
    : !1;
}
function $t(e) {
  return e.map((e) => ({
    workspaceAccountId: e.workspaceAccountId,
    workspaceName: e.workspaceName,
    workspaceImageUrl: e.workspaceImageUrl,
    isPersonalWorkspace: e.isPersonalWorkspace,
    isDeactivated: e.isDeactivated,
  }));
}
function en(e, t) {
  if (!Array.isArray(e)) return [];
  let n = new Set(),
    r = !1,
    i = [],
    a = [];
  for (let o of e) {
    let e = gn.safeParse(o);
    if (!e.success || n.has(e.data.workspaceAccountId)) continue;
    n.add(e.data.workspaceAccountId);
    let s =
      e.data.isPersonalWorkspace === !0 ||
      e.data.workspaceAccountId === `personal` ||
      (t != null && e.data.workspaceAccountId === t);
    if (s && r) continue;
    let c = {
      isDeactivated: e.data.isDeactivated === !0,
      isPersonalWorkspace: s,
      workspaceAccountId: e.data.workspaceAccountId,
      workspaceImageUrl: e.data.workspaceImageUrl ?? null,
      workspaceName: e.data.workspaceName?.trim() || null,
    };
    s ? ((r = !0), i.push(c)) : a.push(c);
  }
  return [...a, ...i];
}
function X(e) {
  return e.workspaces.length > 0
    ? e.workspaces
    : [
        {
          canAccessWithSession: !0,
          isDeactivated: !1,
          isPersonalWorkspace: !0,
          workspaceAccountId: rt,
          workspaceImageUrl: null,
          workspaceName: null,
        },
      ];
}
function tn(e) {
  return typeof e == `string` && e.trim().length > 0
    ? e.trim().toLowerCase()
    : null;
}
function nn(e) {
  if (e.email != null) return e.email;
  let t = rn(e.phoneNumber);
  return t == null ? e.name : e.name == null ? t : e.name + ` (` + t + `)`;
}
function rn(e) {
  if (e == null) return null;
  let t = e.replace(/\D/g, ``);
  return t.length === 0 ? null : `***` + t.slice(-4).padStart(4, `*`);
}
async function an(e, t = window.location.href) {
  let n = new URL(`/`, window.location.origin);
  try {
    let e = new URL(t, window.location.origin);
    e.origin === window.location.origin && (n = e);
  } catch {}
  (n.searchParams.set(`account_switch`, `true`),
    n.searchParams.set(`account_switch_login`, `add_account`));
  let r = he(`login`);
  (r.searchParams.set(`next`, `${n.pathname}${n.search}${n.hash}`),
    await lt(e),
    window.location.assign(r.toString()));
}
var Z, Q, $, on, sn, cn, ln, un, dn, fn, pn, mn, hn, gn, _n, vn, yn, bn, xn;
function Sn() {
  return (Sn = e(() => {
    ((Z = Ce()),
      qe(),
      Ue(),
      C(),
      De(),
      pe(),
      (Q = ue()),
      w(),
      oe(),
      Ee(),
      O(),
      Ne(),
      E(),
      Ve(),
      Ye(),
      Be(),
      T(),
      Te(),
      se(),
      xe(),
      j(),
      V(),
      Oe(),
      Ae(),
      m(),
      B(),
      p(),
      at(),
      ot(),
      yt(),
      I(),
      _(),
      d(),
      le(),
      z(),
      Re(),
      ut(),
      nt(),
      dt(),
      pt(),
      mt(),
      ($ = R()),
      r(),
      (on = `oai/apps/accountSwitchSessions`),
      (sn = `/api/auth/session`),
      (cn = `/account-switch/switch`),
      (ln = `OAI-Account-Switch-Session-Token`),
      (un = 2),
      (dn = `X-OpenAI-Target-Path`),
      (fn = `X-OpenAI-Target-Route`),
      (pn = 1e4),
      (mn = `__current_account_session__`),
      (hn = `3605919906`),
      (gn = D({
        isDeactivated: ne().optional(),
        isPersonalWorkspace: ne().optional(),
        workspaceAccountId: f().min(1),
        workspaceImageUrl: f().nullable().optional(),
        workspaceName: f().nullable().optional(),
      })),
      (_n = D({
        authProvider: f().nullable().optional(),
        email: f().nullable().optional(),
        lastLoggedInAt: b().nullable().optional(),
        name: f().nullable().optional(),
        phoneNumber: f().nullable().optional(),
        sessionToken: f().min(1),
        userId: f().nullable().optional(),
        userImageUrl: f().nullable().optional(),
        workspaces: P(u()).optional(),
      })),
      (vn = D({
        authProvider: f().nullable().optional(),
        sessionToken: f().min(1),
        user: D({
          email: f().nullable().optional(),
          id: f().optional(),
          image: f().nullable().optional(),
          name: f().nullable().optional(),
          phone_number: f().nullable().optional(),
        })
          .nullable()
          .optional(),
      })),
      (yn = D({
        enable_account_switching: ne().optional(),
        enableAccountSwitching: ne().optional(),
      })),
      (bn = F(Je)),
      (xn = F(
        async () =>
          (
            await A(
              async () => {
                let { LeaveDeactivatedWorkspaceDialog: e } = await import(
                  `./leave-deactivated-workspace-dialog-7c29c0e79838.js`
                );
                return { LeaveDeactivatedWorkspaceDialog: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).LeaveDeactivatedWorkspaceDialog,
      )));
  }))();
}
export { Sn as n, bt as t };
//# sourceMappingURL=browser-account-switcher-menu-item-586428a09467.js.map
