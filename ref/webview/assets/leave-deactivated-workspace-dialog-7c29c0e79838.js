import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Dt as t,
  $S as n,
  Bvt as r,
  FE as i,
  GDt as a,
  GJt as o,
  GS as s,
  Gvt as c,
  IE as l,
  JDt as u,
  KJt as d,
  KS as f,
  ME as p,
  Nin as m,
  Oin as h,
  PE as g,
  Pkt as _,
  Rin as ee,
  UPt as v,
  US as te,
  WS as ne,
  YPt as re,
  YS as y,
  ZS as ie,
  cfn as ae,
  dYt as oe,
  eC as se,
  eln as b,
  f7t as ce,
  jjt as x,
  jkt as le,
  kjt as ue,
  m7t as de,
  rOt as fe,
  sfn as S,
  tC as pe,
  uYt as C,
} from "./app-shared-122c56612a72.js";
import {
  XE as w,
  Yln as T,
  bX as E,
  f3 as D,
  p3 as O,
  qln as me,
  yX as k,
} from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./workspace-avatar-fallback-b5b3b6fe1c18.js";
function he(e) {
  let a = (0, ye.c)(105),
    { email: c, expectedIdentity: l, onClose: d, onLeft: h, workspace: g } = e,
    _ = de(o),
    v = ee(),
    [y, ae] = (0, M.useState)(``),
    [b, ce] = (0, M.useState)(!1),
    [x, fe] = (0, M.useState)(!1),
    [S, pe] = (0, M.useState)(!1),
    [C, w] = (0, M.useState)(null),
    T = g.account_user_role === `account-owner`,
    E = !x && !b && !T && c != null && c !== ``,
    D,
    O;
  a[0] !== l || a[1] !== g.id
    ? ((D = [`workspace`, g.id, `owner_count`, l]),
      (O = (e) => {
        let { signal: t } = e;
        return r.safeGet(`/accounts/{account_id}/users/owner_count`, {
          expectedIdentity: l,
          isExpectedError: _e,
          parameters: { path: { account_id: g.id } },
          signal: t,
        });
      }),
      (a[0] = l),
      (a[1] = g.id),
      (a[2] = D),
      (a[3] = O))
    : ((D = a[2]), (O = a[3]));
  let k = T || E,
    A;
  a[4] !== D || a[5] !== O || a[6] !== k
    ? ((A = { queryKey: D, queryFn: O, enabled: k, staleTime: 0 }),
      (a[4] = D),
      (a[5] = O),
      (a[6] = k),
      (a[7] = A))
    : (A = a[7]);
  let { data: j, isError: he } = oe(A),
    P = T && j != null && j.owner_count < 2,
    F = T && he && j == null,
    I = T && j == null && !he,
    L;
  a[8] !== c || a[9] !== C || a[10] !== T || a[11] !== y
    ? ((L =
        !T &&
        c != null &&
        y !== `` &&
        y.toLowerCase() === c.toLowerCase() &&
        C !== `account-changed`),
      (a[8] = c),
      (a[9] = C),
      (a[10] = T),
      (a[11] = y),
      (a[12] = L))
    : (L = a[12]);
  let R = L,
    z;
  a[13] !== R ||
  a[14] !== l ||
  a[15] !== b ||
  a[16] !== v ||
  a[17] !== x ||
  a[18] !== S ||
  a[19] !== h ||
  a[20] !== _ ||
  a[21] !== g.id
    ? ((z = async () => {
        if (S || x || (!b && !R)) return;
        (pe(!0), w(null));
        let e = b;
        try {
          (e ||
            (await r.safeDelete(`/accounts/{account_id}/users/{user_id}`, {
              expectedIdentity: l,
              isExpectedError: ge,
              parameters: { path: { account_id: g.id, user_id: l.userId } },
            }),
            (e = !0),
            ce(!0)),
            await h(),
            l.userId,
            await u(`accounts-check`));
          let n = le();
          (n?.accountId === l.accountId &&
            n.userId === l.userId &&
            (await Promise.all([
              _.queryClient.invalidateQueries(
                { queryKey: [`accounts`] },
                { throwOnError: !0 },
              ),
              _.queryClient.invalidateQueries(
                { queryKey: t },
                { throwOnError: !0 },
              ),
            ])),
            fe(!0));
        } catch (t) {
          let n = t;
          e
            ? w(`refresh`)
            : n instanceof ue && n.errorCode === `account_changed`
              ? w(`account-changed`)
              : _.get(re).danger(
                  v.formatMessage({
                    id: `leaveWorkspaceModal.leaveFailed`,
                    defaultMessage: `Failed to leave workspace`,
                    description: `Error message when user fails to leave workspace`,
                  }),
                  {
                    id: `leave_workspace_modal`,
                    errorAnalytics: { toastId: `leave_workspace_modal` },
                  },
                );
        }
        pe(!1);
      }),
      (a[13] = R),
      (a[14] = l),
      (a[15] = b),
      (a[16] = v),
      (a[17] = x),
      (a[18] = S),
      (a[19] = h),
      (a[20] = _),
      (a[21] = g.id),
      (a[22] = z))
    : (z = a[22]);
  let be = z,
    B;
  if (x) {
    let e;
    (a[23] === g.name
      ? (e = a[24])
      : ((e = (0, N.jsx)(n, {
          asChild: !0,
          children: (0, N.jsx)(`p`, {
            className: `text-sm text-secondary select-text`,
            children: g.name?.trim()
              ? (0, N.jsx)(m, {
                  id: `leaveWorkspaceModal.leftWorkspaceDescription`,
                  defaultMessage: `You have successfully left the {workspaceName} workspace.`,
                  description: `Description of the leave-workspace dialog after the user has left the workspace`,
                  values: { workspaceName: g.name },
                })
              : (0, N.jsx)(m, {
                  id: `codex.leaveDeactivatedWorkspace.successBody`,
                  defaultMessage: `Your membership and access to this workspace have been removed`,
                  description: `Success message shown to a member after leaving a deactivated workspace. The person’s current active workspace remains available.`,
                }),
          }),
        })),
        (a[23] = g.name),
        (a[24] = e)),
      (B = e));
  } else if (b) {
    let e;
    (a[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-secondary select-text`,
          children: (0, N.jsx)(m, {
            id: `codex.leaveDeactivatedWorkspace.membershipRemoved`,
            defaultMessage: `Your membership has been removed`,
            description: `Status shown after a member’s leave request succeeds while the available workspaces are being refreshed or a refresh retry is needed.`,
          }),
        })),
        (a[25] = e))
      : (e = a[25]),
      (B = e));
  } else if (F) {
    let e;
    (a[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(n, {
          asChild: !0,
          children: (0, N.jsx)(`p`, {
            className: `text-sm text-secondary select-text`,
            children: (0, N.jsx)(m, {
              id: `leaveWorkspaceModal.ownerCountError.body`,
              defaultMessage: `We couldn't load the workspace details. Close this dialog and try again.`,
              description: `Body of the Leave workspace error dialog, shown to a workspace member when the request for membership and owner counts fails. Explains that leaving has not started and asks the member to close the dialog and retry.`,
            }),
          }),
        })),
        (a[26] = e))
      : (e = a[26]),
      (B = e));
  } else if (I) {
    let e;
    (a[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(`div`, {
          className: `flex justify-center`,
          children: (0, N.jsx)(i, {}),
        })),
        (a[27] = e))
      : (e = a[27]),
      (B = e));
  } else if (P) {
    let e;
    (a[28] === g.name
      ? (e = a[29])
      : ((e = (0, N.jsx)(n, {
          asChild: !0,
          children: (0, N.jsx)(`p`, {
            className: `text-sm text-secondary select-text`,
            children: g.name?.trim()
              ? (0, N.jsx)(m, {
                  id: `leaveWorkspaceModal.lastOwnerWarning`,
                  defaultMessage: `Because you're the only owner in the {workspaceName} workspace, assign the owner role to another member before leaving.`,
                  description: `Explaining why the user can't leave the workspace`,
                  values: { workspaceName: g.name },
                })
              : (0, N.jsx)(m, {
                  id: `codex.leaveDeactivatedWorkspace.unnamedLastOwnerWarning`,
                  defaultMessage: `Because you're the only owner in this workspace, assign the owner role to another member before leaving`,
                  description: `Explains why the sole owner cannot leave a deactivated workspace when its display name is unavailable.`,
                }),
          }),
        })),
        (a[28] = g.name),
        (a[29] = e)),
      (B = e));
  } else if (T) {
    let e;
    (a[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(`p`, {
          className: `text-sm text-secondary select-text`,
          children: (0, N.jsx)(m, {
            id: `codex.leaveDeactivatedWorkspace.ownerRestriction`,
            defaultMessage: `Workspace owners must reactivate the workspace and transfer ownership as needed before leaving`,
            description: `Explanation shown to an owner who opens Leave workspace for a deactivated workspace. The backend prevents all owners from leaving while the workspace is deactivated, and ownership requirements still apply after reactivation.`,
          }),
        })),
        (a[30] = e))
      : (e = a[30]),
      (B = e));
  } else if (c == null || c === ``) {
    let e;
    (a[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(`p`, {
          className: `text-sm text-secondary select-text`,
          children: (0, N.jsx)(m, {
            id: `codex.leaveDeactivatedWorkspace.emailRequired`,
            defaultMessage: `Add an email address to your account, then try again to leave this workspace`,
            description: `Explanation shown to a member without an email address who opens the leave confirmation for a deactivated workspace. An email address is required for the confirmation step.`,
          }),
        })),
        (a[31] = e))
      : (e = a[31]),
      (B = e));
  } else {
    let e = j?.total_count,
      t;
    a[32] !== e || a[33] !== g
      ? ((t = (0, N.jsx)(ve, { memberCount: e, workspace: g })),
        (a[32] = e),
        (a[33] = g),
        (a[34] = t))
      : (t = a[34]);
    let n;
    a[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, N.jsx)(`h3`, {
          className: `text-sm font-medium`,
          children: (0, N.jsx)(m, {
            id: `leaveWorkspaceModal.leaveAreYouSure`,
            defaultMessage: `Are you sure?`,
            description: `Help text section title for leave workspace dialog`,
          }),
        })),
        (a[35] = n))
      : (n = a[35]);
    let r;
    a[36] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, N.jsxs)(`ul`, {
          className: `flex list-disc flex-col gap-1 ps-5 text-sm text-secondary select-text`,
          children: [
            (0, N.jsx)(`li`, {
              children: (0, N.jsx)(m, {
                id: `leaveWorkspaceModal.leaveWorkspaceWarning1`,
                defaultMessage: `This will remove you from your workspace and you won't be able to access all data, including profile, settings, and chat history.`,
                description: `Help text for leaving workspace, first bullet point.`,
              }),
            }),
            (0, N.jsx)(`li`, {
              children: (0, N.jsx)(m, {
                id: `leaveWorkspaceModal.leaveWorkspaceWarning2`,
                defaultMessage: `You will lose access to all channels and messages in this workspace.`,
                description: `Help text for leaving workspace, second bullet point.`,
              }),
            }),
          ],
        })),
        (a[36] = r))
      : (r = a[36]);
    let i;
    a[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.enterEmailToConfirm`,
          defaultMessage: `Leave Workspace - Enter your email to confirm`,
          description: `Prompt for user to type their email address to confirm leaving the workspace`,
        })),
        (a[37] = i))
      : (i = a[37]);
    let o = S || C === `account-changed`,
      s;
    a[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (e) => ae(e.target.value)), (a[38] = s))
      : (s = a[38]);
    let c;
    a[39] === v
      ? (c = a[40])
      : ((c = v.formatMessage({
          id: `codex.leaveDeactivatedWorkspace.emailPlaceholder`,
          defaultMessage: `abcd@acme.com`,
          description: `Example email address shown in the confirmation input for leaving a deactivated workspace. It is a placeholder, not the member's actual email address. Keep a valid email address format.`,
        })),
        (a[39] = v),
        (a[40] = c));
    let l;
    a[41] !== o || a[42] !== c || a[43] !== y
      ? ((l = (0, N.jsxs)(`label`, {
          className: `flex flex-col gap-1 text-sm font-medium`,
          children: [
            i,
            (0, N.jsx)(me, {
              autoComplete: `off`,
              autoFocus: !0,
              disabled: o,
              name: `leave-workspace-email`,
              onChange: s,
              placeholder: c,
              value: y,
            }),
          ],
        })),
        (a[41] = o),
        (a[42] = c),
        (a[43] = y),
        (a[44] = l))
      : (l = a[44]);
    let u;
    (a[45] !== l || a[46] !== t
      ? ((u = (0, N.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [t, n, r, l],
        })),
        (a[45] = l),
        (a[46] = t),
        (a[47] = u))
      : (u = a[47]),
      (B = u));
  }
  let V = null;
  if (C === `refresh`) {
    let e;
    (a[48] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.refreshFailed`,
          defaultMessage: `You left the workspace, but your available workspaces couldn’t refresh. Try refreshing again`,
          description: `Error shown after a member successfully leaves a deactivated workspace but updating the saved or available workspace list fails. Retrying only refreshes the workspace list.`,
        })),
        (a[48] = e))
      : (e = a[48]),
      (V = e));
  } else if (C === `account-changed`) {
    let e;
    (a[49] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.accountChanged`,
          defaultMessage: `Your account changed. Close this dialog and reopen Leave workspace from the account you want to use`,
          description: `Error shown when the authenticated account changes before a leave request can be sent. The member must reopen the confirmation from the intended account.`,
        })),
        (a[49] = e))
      : (e = a[49]),
      (V = e));
  }
  let H;
  if (x) {
    let e;
    (a[50] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.done`,
          defaultMessage: `Done`,
          description: `Done button to close leave-workspace dialog`,
        })),
        (a[50] = e))
      : (e = a[50]),
      (H = e));
  } else if (P) {
    let e;
    (a[51] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.ok`,
          defaultMessage: `OK`,
          description: `OK button to close leave-workspace dialog`,
        })),
        (a[51] = e))
      : (e = a[51]),
      (H = e));
  } else if (b || T || c == null || c === `` || C === `account-changed`) {
    let e;
    (a[52] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.close`,
          defaultMessage: `Close`,
          description: `Button that closes the leave-workspace dialog after a restriction, account change, or workspace-list refresh failure.`,
        })),
        (a[52] = e))
      : (e = a[52]),
      (H = e));
  } else {
    let e;
    (a[53] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.cancel`,
          defaultMessage: `Cancel`,
          description: `Button that cancels leaving a deactivated workspace and closes the confirmation dialog.`,
        })),
        (a[53] = e))
      : (e = a[53]),
      (H = e));
  }
  let U;
  if (x && g.name?.trim()) {
    let e;
    (a[54] === g.name
      ? (e = a[55])
      : ((e = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.leftWorkspaceTitle`,
          defaultMessage: `Successfully left the {workspaceName} workspace`,
          description: `Title of the leave-workspace dialog after the user has left the workspace`,
          values: { workspaceName: g.name },
        })),
        (a[54] = g.name),
        (a[55] = e)),
      (U = e));
  } else if (x) {
    let e;
    (a[56] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.successTitle`,
          defaultMessage: `You left the workspace`,
          description: `Title of the confirmation dialog after a member successfully leaves a deactivated workspace.`,
        })),
        (a[56] = e))
      : (e = a[56]),
      (U = e));
  } else if (F) {
    let e;
    (a[57] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.leaveFailed`,
          defaultMessage: `Failed to leave workspace`,
          description: `Error message when user fails to leave workspace`,
        })),
        (a[57] = e))
      : (e = a[57]),
      (U = e));
  } else if (P && g.name?.trim()) {
    let e;
    (a[58] === g.name
      ? (e = a[59])
      : ((e = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.cantLeaveWorkspace`,
          defaultMessage: `Couldn't leave the {workspaceName} workspace`,
          description: `User tried to leave workspace but they're the last owner`,
          values: { workspaceName: g.name },
        })),
        (a[58] = g.name),
        (a[59] = e)),
      (U = e));
  } else if (P) {
    let e;
    (a[60] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.unnamedCantLeaveWorkspace`,
          defaultMessage: `Couldn't leave the workspace`,
          description: `Title of the restriction dialog shown to the sole owner of a deactivated workspace when its display name is unavailable.`,
        })),
        (a[60] = e))
      : (e = a[60]),
      (U = e));
  } else if (E && g.name?.trim()) {
    let e;
    (a[61] === g.name
      ? (e = a[62])
      : ((e = (0, N.jsx)(m, {
          id: `leaveWorkspaceModal.leaveWorkspace`,
          defaultMessage: `Leave the {workspaceName} workspace`,
          description: `Leave workspace dialog title, containing name of workspace that user will leave.`,
          values: { workspaceName: g.name },
        })),
        (a[61] = g.name),
        (a[62] = e)),
      (U = e));
  } else {
    let e;
    (a[63] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.title`,
          defaultMessage: `Leave workspace`,
          description: `Title of the confirmation dialog opened from a deactivated workspace’s options in the account switcher.`,
        })),
        (a[63] = e))
      : (e = a[63]),
      (U = e));
  }
  let W;
  a[64] !== S || a[65] !== d
    ? ((W = (e) => {
        !e && !S && d();
      }),
      (a[64] = S),
      (a[65] = d),
      (a[66] = W))
    : (W = a[66]);
  let G;
  a[67] === be
    ? (G = a[68])
    : ((G = (e) => {
        (e.preventDefault(), be());
      }),
      (a[67] = be),
      (a[68] = G));
  let K;
  a[69] === U
    ? (K = a[70])
    : ((K = (0, N.jsx)(se, {
        asChild: !0,
        children: (0, N.jsx)(`span`, { children: U }),
      })),
      (a[69] = U),
      (a[70] = K));
  let q;
  a[71] !== x || a[72] !== E || a[73] !== P || a[74] !== F || a[75] !== g.name
    ? ((q =
        x || P || F || E
          ? void 0
          : (0, N.jsx)(n, {
              children:
                g.name?.trim() ||
                (0, N.jsx)(m, {
                  id: `codex.leaveDeactivatedWorkspace.unnamedWorkspace`,
                  defaultMessage: `Deactivated workspace`,
                  description: `Fallback name shown in the leave confirmation dialog when a deactivated workspace has no display name.`,
                }),
            })),
      (a[71] = x),
      (a[72] = E),
      (a[73] = P),
      (a[74] = F),
      (a[75] = g.name),
      (a[76] = q))
    : (q = a[76]);
  let J;
  a[77] !== q || a[78] !== K
    ? ((J = (0, N.jsx)(f, {
        children: (0, N.jsx)(s, { className: `pe-8`, title: K, subtitle: q }),
      })),
      (a[77] = q),
      (a[78] = K),
      (a[79] = J))
    : (J = a[79]);
  let Y;
  a[80] === V
    ? (Y = a[81])
    : ((Y =
        V == null
          ? null
          : (0, N.jsx)(`p`, {
              role: `alert`,
              className: `mt-3 text-sm text-danger`,
              children: V,
            })),
      (a[80] = V),
      (a[81] = Y));
  let X;
  a[82] !== B || a[83] !== Y
    ? ((X = (0, N.jsxs)(f, { children: [B, Y] })),
      (a[82] = B),
      (a[83] = Y),
      (a[84] = X))
    : (X = a[84]);
  let Z;
  a[85] !== R ||
  a[86] !== H ||
  a[87] !== c ||
  a[88] !== C ||
  a[89] !== b ||
  a[90] !== x ||
  a[91] !== I ||
  a[92] !== T ||
  a[93] !== S ||
  a[94] !== d ||
  a[95] !== F
    ? ((Z =
        !I && !F
          ? (0, N.jsx)(f, {
              children: (0, N.jsxs)(ne, {
                children: [
                  (0, N.jsx)(p, {
                    color: x ? `primary` : `secondary`,
                    disabled: S,
                    onClick: d,
                    type: `button`,
                    children: H,
                  }),
                  !x &&
                  (b ||
                    (!T && c != null && c !== `` && C !== `account-changed`))
                    ? (0, N.jsx)(p, {
                        color: b ? `primary` : `danger`,
                        disabled: S || (!b && !R),
                        loading: S,
                        type: `submit`,
                        children: b
                          ? (0, N.jsx)(m, {
                              id: `codex.leaveDeactivatedWorkspace.refresh`,
                              defaultMessage: `Refresh workspaces`,
                              description: `Button that retries updating the workspace list after the member has already successfully left a deactivated workspace. It does not send another leave request.`,
                            })
                          : (0, N.jsx)(m, {
                              id: `codex.leaveDeactivatedWorkspace.confirm`,
                              defaultMessage: `Leave workspace`,
                              description: `Destructive confirmation button that removes the member from a deactivated workspace after they type their email.`,
                            }),
                      })
                    : null,
                ],
              }),
            })
          : null),
      (a[85] = R),
      (a[86] = H),
      (a[87] = c),
      (a[88] = C),
      (a[89] = b),
      (a[90] = x),
      (a[91] = I),
      (a[92] = T),
      (a[93] = S),
      (a[94] = d),
      (a[95] = F),
      (a[96] = Z))
    : (Z = a[96]);
  let Q;
  a[97] !== J || a[98] !== X || a[99] !== Z || a[100] !== G
    ? ((Q = (0, N.jsxs)(te, { as: `form`, onSubmit: G, children: [J, X, Z] })),
      (a[97] = J),
      (a[98] = X),
      (a[99] = Z),
      (a[100] = G),
      (a[101] = Q))
    : (Q = a[101]);
  let $;
  return (
    a[102] !== Q || a[103] !== W
      ? (($ = (0, N.jsx)(ie, {
          open: !0,
          onOpenChange: W,
          size: `narrow`,
          children: Q,
        })),
        (a[102] = Q),
        (a[103] = W),
        (a[104] = $))
      : ($ = a[104]),
    $
  );
}
function ge() {
  return !0;
}
function _e() {
  return !0;
}
function ve(e) {
  let t = (0, ye.c)(16),
    { memberCount: r, workspace: i } = e,
    a = O(i.profile_picture_url),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, N.jsx)(j, { size: `picker` })), (t[0] = o))
    : (o = t[0]);
  let s = i.name ?? null,
    c;
  t[1] !== a || t[2] !== s
    ? ((c = (0, N.jsx)(k, {
        alt: ``,
        fallback: o,
        name: s,
        referrerPolicy: `no-referrer`,
        size: `picker`,
        src: a,
      })),
      (t[1] = a),
      (t[2] = s),
      (t[3] = c))
    : (c = t[3]);
  let l;
  t[4] === i.name
    ? (l = t[5])
    : ((l =
        i.name?.trim() ||
        (0, N.jsx)(m, {
          id: `codex.leaveDeactivatedWorkspace.unnamedWorkspace`,
          defaultMessage: `Deactivated workspace`,
          description: `Fallback name shown in the leave confirmation dialog when a deactivated workspace has no display name.`,
        })),
      (t[4] = i.name),
      (t[5] = l));
  let u;
  t[6] === l
    ? (u = t[7])
    : ((u = (0, N.jsx)(`p`, {
        className: `text-base font-semibold`,
        children: l,
      })),
      (t[6] = l),
      (t[7] = u));
  let d;
  t[8] === r
    ? (d = t[9])
    : ((d =
        r == null
          ? null
          : (0, N.jsx)(`p`, {
              className: `text-sm text-tertiary`,
              children: (0, N.jsx)(m, {
                id: `leaveWorkspaceModal.memberCount`,
                defaultMessage: `{memberCount, plural,
                  one {1 member}
                  other {{memberCount} members}
                }`,
                description: `Number of members in workspace`,
                values: { memberCount: r },
              }),
            })),
      (t[8] = r),
      (t[9] = d));
  let f;
  t[10] !== u || t[11] !== d
    ? ((f = (0, N.jsxs)(`div`, {
        className: `flex min-w-0 flex-col justify-around`,
        children: [u, d],
      })),
      (t[10] = u),
      (t[11] = d),
      (t[12] = f))
    : (f = t[12]);
  let p;
  return (
    t[13] !== c || t[14] !== f
      ? ((p = (0, N.jsx)(n, {
          asChild: !0,
          children: (0, N.jsxs)(`div`, {
            className: `flex flex-row gap-3`,
            children: [c, f],
          }),
        })),
        (t[13] = c),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
var ye, M, N;
function P() {
  return (P = e(() => {
    ((ye = S()),
      C(),
      ce(),
      (M = ae()),
      h(),
      a(),
      fe(),
      _(),
      D(),
      c(),
      E(),
      g(),
      pe(),
      y(),
      l(),
      T(),
      v(),
      d(),
      A(),
      x(),
      w(),
      (N = b()));
  }))();
}
P();
export { he as LeaveDeactivatedWorkspaceDialog };
//# sourceMappingURL=leave-deactivated-workspace-dialog-7c29c0e79838.js.map
