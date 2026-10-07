import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  $dn as r,
  ADt as i,
  Bvt as a,
  Ejt as o,
  FG as s,
  Fk as c,
  GDt as l,
  GJt as u,
  Gvt as d,
  HE as f,
  Ik as p,
  JDt as ee,
  KJt as m,
  ME as te,
  Ndn as h,
  Nin as g,
  Oin as _,
  PE as v,
  PG as y,
  Rdn as b,
  Rin as ne,
  UPt as x,
  US as re,
  VE as ie,
  Y5t as S,
  YPt as ae,
  YS as C,
  ZRt as w,
  ZS as oe,
  _7t as T,
  cfn as E,
  eC as se,
  eOt as ce,
  eln as D,
  f7t as O,
  i7t as k,
  kjt as A,
  m7t as le,
  rOt as j,
  sfn as M,
  tC as ue,
  udn as N,
  y7t as P,
  zDt as F,
} from "./app-shared-122c56612a72.js";
import {
  A6t as de,
  BWt as fe,
  O6t as pe,
  Sfn as I,
  YLn as L,
  aGt as R,
  eyn as z,
  hfn as me,
  k6t as he,
  nyn as ge,
  p8t as B,
  tRn as V,
} from "./app-initial-69cd8dbddec5.js";
import { Jb as H, Yb as U } from "./app-primary-1a9a7a89414a.js";
function W(e) {
  let r = (0, ye.c)(70),
    { account: i, accountId: o, userId: c, onClose: l, onSwitchToWork: d } = e,
    f = le(u),
    p = ne(),
    { email: m } = s(),
    [h, _] = (0, G.useState)(),
    v = (0, G.useRef)(!0),
    y,
    b;
  (r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = () => (
        (v.current = !0),
        () => {
          v.current = !1;
        }
      )),
      (b = []),
      (r[0] = y),
      (r[1] = b))
    : ((y = r[0]), (b = r[1])),
    (0, G.useEffect)(y, b));
  let x = i.account.account_user_role === `account-owner`,
    ie = i.account.account_user_role === `account-admin`,
    S = i.entitlement.has_active_subscription === !0,
    C = (x || ie) && S,
    w = x || C,
    T;
  r[2] !== C || r[3] !== x
    ? ((T =
        de.CHATGPT_USAGE_BASED_WORKSPACE_ACCESS_MODAL_PRIMARY_CTA_TYPE_REQUEST_CHANGE),
      C
        ? (T =
            de.CHATGPT_USAGE_BASED_WORKSPACE_ACCESS_MODAL_PRIMARY_CTA_TYPE_UPDATE_DIRECTLY)
        : x &&
          (T =
            de.CHATGPT_USAGE_BASED_WORKSPACE_ACCESS_MODAL_PRIMARY_CTA_TYPE_GO_TO_WORKSPACE_AND_UPDATE),
      (r[2] = C),
      (r[3] = x),
      (r[4] = T))
    : (T = r[4]);
  let E;
  r[5] !== i.account.account_user_role || r[6] !== T || r[7] !== S || r[8] !== f
    ? ((E = (e, n) => {
        t(f, pe, {
          actionType: e,
          ctaType: n !== void 0 && n ? T : void 0,
          userRole: i.account.account_user_role ?? void 0,
          hasPaidSubscription: S,
        });
      }),
      (r[5] = i.account.account_user_role),
      (r[6] = T),
      (r[7] = S),
      (r[8] = f),
      (r[9] = E))
    : (E = r[9]);
  let D = E,
    O;
  r[10] === l
    ? (O = r[11])
    : ((O = () => {
        (l(),
          ge({
            href: new URL(`/codex/cloud`, fe).toString(),
            initiator: `open_in_browser_bridge`,
          }));
      }),
      (r[10] = l),
      (r[11] = O));
  let k = O,
    A;
  r[12] !== i.account.subscription_seat_pools_enabled ||
  r[13] !== o ||
  r[14] !== k ||
  r[15] !== C ||
  r[16] !== m ||
  r[17] !== p ||
  r[18] !== x ||
  r[19] !== D ||
  r[20] !== l ||
  r[21] !== d ||
  r[22] !== h ||
  r[23] !== f ||
  r[24] !== c
    ? ((A = async () => {
        if (h !== `requesting`) {
          if (
            (D(
              he.CHATGPT_USAGE_BASED_WORKSPACE_ACCESS_MODAL_ACTION_TYPE_PRIMARY_CTA_CLICKED,
              !0,
            ),
            x && !C)
          ) {
            let e = new URL(`/admin/members`, fe);
            (e.searchParams.set(`account_id`, o),
              m && e.searchParams.set(`search`, m),
              l(),
              ge({ href: e.toString(), initiator: `open_in_browser_bridge` }));
            return;
          }
          _(`requesting`);
          try {
            if (C) {
              if (
                (i.account.subscription_seat_pools_enabled
                  ? await a.safePost(
                      `/accounts/{account_id}/users/{user_id}/seat/update`,
                      {
                        parameters: { path: { account_id: o, user_id: c } },
                        requestBody: {
                          operation: `switch`,
                          seat_type: `default`,
                        },
                        isExpectedError: _e,
                      },
                    )
                  : await a.safePatch(
                      `/accounts/{account_id}/users/{user_id}`,
                      {
                        parameters: { path: { account_id: o, user_id: c } },
                        additionalHeaders: {
                          "X-OpenAI-Account-User-Update-Source": `web_usage_based_workspace_access_modal`,
                        },
                        requestBody: { seat_type: `default` },
                      },
                    ),
                !v.current)
              )
                return;
              (me(f),
                await ee(`accounts-check`),
                await Promise.all([
                  f.query.invalidate(ce, o),
                  f.queryClient.invalidateQueries({
                    queryKey: [`accounts`, `check`],
                  }),
                ]),
                v.current && l());
            } else {
              if (
                (await a.safePost(`/accounts/{account_id}/invites/request`, {
                  parameters: { path: { account_id: o } },
                }),
                !v.current)
              )
                return;
              (d ? (l(), d()) : k(),
                f.get(ae).success(
                  p.formatMessage({
                    id: `UsageBasedWorkspaceAccessModal.accessRequestSubmittedToast`,
                    defaultMessage: `Access request submitted`,
                    description: `Success toast shown after requesting ChatGPT access from the modal`,
                  }),
                ));
            }
          } catch (e) {
            let t = e;
            v.current && _(ve(t) ?? `error`);
          }
        }
      }),
      (r[12] = i.account.subscription_seat_pools_enabled),
      (r[13] = o),
      (r[14] = k),
      (r[15] = C),
      (r[16] = m),
      (r[17] = p),
      (r[18] = x),
      (r[19] = D),
      (r[20] = l),
      (r[21] = d),
      (r[22] = h),
      (r[23] = f),
      (r[24] = c),
      (r[25] = A))
    : (A = r[25]);
  let j = A,
    M;
  r[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, K.jsx)(g, {
        id: `UsageBasedWorkspaceAccessModal.chatWork.title`,
        defaultMessage: `You don’t have access to Chat on this plan`,
        description: `Title of the seat access explanation on the Chat surface. Chat is a product name.`,
      })),
      (r[26] = M))
    : (M = r[26]);
  let ue = M,
    N;
  r[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, K.jsx)(g, {
        id: `UsageBasedWorkspaceAccessModal.chatWork.message`,
        defaultMessage: `You are assigned Work access only. Reach out to your admin to request access to ChatGPT.`,
        description: `Explanation for workspace members who need admin approval for ChatGPT access`,
      })),
      (r[27] = N))
    : (N = r[27]);
  let P = N;
  if (w) {
    let e;
    (r[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(g, {
          id: `UsageBasedWorkspaceAccessModal.chatWork.ownerMessage`,
          defaultMessage: `Your current seat is Work-only. Update your seat type in Workspace settings to start using ChatGPT.`,
          description: `Explanation for workspace owners and paid admins who can update their seat to get ChatGPT access`,
        })),
        (r[28] = e))
      : (e = r[28]),
      (P = e));
  } else if (ie) {
    let e;
    (r[29] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, K.jsx)(g, {
          id: `UsageBasedWorkspaceAccessModal.chatWork.adminMessage`,
          defaultMessage: `You are assigned Work access only. Ask your workspace owner to buy ChatGPT seats, then update your seat type in Workspace settings.`,
          description: `Explanation for unpaid workspace admins who need an owner to buy ChatGPT seats`,
        })),
        (r[29] = e))
      : (e = r[29]),
      (P = e));
  }
  let F;
  r[30] !== D || r[31] !== l
    ? ((F = (e) => {
        e ||
          (D(he.CHATGPT_USAGE_BASED_WORKSPACE_ACCESS_MODAL_ACTION_TYPE_CLOSED),
          l());
      }),
      (r[30] = D),
      (r[31] = l),
      (r[32] = F))
    : (F = r[32]);
  let I;
  r[33] === j
    ? (I = r[34])
    : ((I = (e) => {
        (e.preventDefault(), j());
      }),
      (r[33] = j),
      (r[34] = I));
  let L;
  r[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, K.jsx)(se, {
        className: `heading-lg font-semibold`,
        children: ue,
      })),
      (r[35] = L))
    : (L = r[35]);
  let R;
  r[36] === P
    ? (R = r[37])
    : ((R = (0, K.jsxs)(`div`, {
        className: `flex w-full max-w-md flex-col gap-4`,
        children: [
          L,
          (0, K.jsx)(n, {
            className: `text-lg leading-6 text-secondary`,
            children: P,
          }),
        ],
      })),
      (r[36] = P),
      (r[37] = R));
  let z = h === `requesting`,
    B = h === `requesting`,
    V;
  r[38] === w
    ? (V = r[39])
    : ((V = w
        ? (0, K.jsx)(g, {
            id: `UsageBasedWorkspaceAccessModal.updateSeatButton`,
            defaultMessage: `Update seat`,
            description: `Updates the current user's seat to include ChatGPT`,
          })
        : (0, K.jsx)(g, {
            id: `UsageBasedWorkspaceAccessModal.requestAccessButton`,
            defaultMessage: `Request access`,
            description: `Requests ChatGPT access from a workspace administrator`,
          })),
      (r[38] = w),
      (r[39] = V));
  let H;
  r[40] !== z || r[41] !== B || r[42] !== V
    ? ((H = (0, K.jsx)(te, {
        autoFocus: !0,
        className: `w-full`,
        size: `auth`,
        type: `submit`,
        loading: z,
        disabled: B,
        children: V,
      })),
      (r[40] = z),
      (r[41] = B),
      (r[42] = V),
      (r[43] = H))
    : (H = r[43]);
  let U;
  r[44] !== k || r[45] !== D || r[46] !== l || r[47] !== d
    ? ((U = () => {
        d
          ? (l(), d())
          : (D(
              he.CHATGPT_USAGE_BASED_WORKSPACE_ACCESS_MODAL_ACTION_TYPE_BACK_TO_CODEX_CLICKED,
            ),
            k());
      }),
      (r[44] = k),
      (r[45] = D),
      (r[46] = l),
      (r[47] = d),
      (r[48] = U))
    : (U = r[48]);
  let W;
  r[49] === d
    ? (W = r[50])
    : ((W = d
        ? (0, K.jsx)(g, {
            id: `UsageBasedWorkspaceAccessModal.chatWork.switchToWorkButton`,
            defaultMessage: `Switch to Work`,
            description: `Switches from the Chat access explanation to the available Work surface`,
          })
        : (0, K.jsx)(g, {
            id: `UsageBasedWorkspaceAccessModal.backToCodexButton`,
            defaultMessage: `Back to Codex`,
            description: `Returns to Codex from the Chat access explanation`,
          })),
      (r[49] = d),
      (r[50] = W));
  let q;
  r[51] !== U || r[52] !== W
    ? ((q = (0, K.jsx)(te, {
        className: `w-full`,
        color: `outlineGhost`,
        size: `auth`,
        onClick: U,
        children: W,
      })),
      (r[51] = U),
      (r[52] = W),
      (r[53] = q))
    : (q = r[53]);
  let J;
  r[54] !== H || r[55] !== q
    ? ((J = (0, K.jsxs)(`div`, {
        className: `flex w-full max-w-xs flex-col gap-3`,
        children: [H, q],
      })),
      (r[54] = H),
      (r[55] = q),
      (r[56] = J))
    : (J = r[56]);
  let Y;
  r[57] !== p || r[58] !== h
    ? ((Y =
        h != null && h !== `requesting`
          ? (0, K.jsx)(`p`, {
              className: `text-sm text-secondary`,
              role: `alert`,
              children:
                h === `error`
                  ? (0, K.jsx)(g, {
                      id: `UsageBasedWorkspaceAccessModal.errorMessage`,
                      defaultMessage: `Could not request access. Please contact your workspace administrator to grant ChatGPT access.`,
                      description: `Error after a seat update or access request fails. The primary action can be retried.`,
                    })
                  : (0, K.jsx)(g, {
                      id: `businessSeatRenewal.wait`,
                      defaultMessage: `Seat changes are temporarily unavailable. Please try again after {time}.`,
                      description: `Error during a Business seat change when billing has not caught up. time is the suggested retry date and time in the user's locale and time zone, not a guaranteed completion time.`,
                      values: {
                        time: p.formatDate(h.retry_at, {
                          dateStyle: `medium`,
                          timeStyle: `short`,
                        }),
                      },
                    }),
            })
          : null),
      (r[57] = p),
      (r[58] = h),
      (r[59] = Y))
    : (Y = r[59]);
  let X;
  r[60] !== R || r[61] !== J || r[62] !== Y
    ? ((X = (0, K.jsxs)(`div`, {
        className: `flex flex-col items-center gap-8 p-10 text-center`,
        children: [R, J, Y],
      })),
      (r[60] = R),
      (r[61] = J),
      (r[62] = Y),
      (r[63] = X))
    : (X = r[63]);
  let Z;
  r[64] !== X || r[65] !== I
    ? ((Z = (0, K.jsx)(re, {
        as: `form`,
        className: `select-none`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: I,
        children: X,
      })),
      (r[64] = X),
      (r[65] = I),
      (r[66] = Z))
    : (Z = r[66]);
  let Q;
  return (
    r[67] !== Z || r[68] !== F
      ? ((Q = (0, K.jsx)(oe, {
          open: !0,
          size: `wide`,
          variant: `chatgpt`,
          onOpenChange: F,
          children: Z,
        })),
        (r[67] = Z),
        (r[68] = F),
        (r[69] = Q))
      : (Q = r[69]),
    Q
  );
}
function _e(e) {
  return ve(e) != null;
}
function ve(e) {
  if (e instanceof A && e.status === 409)
    try {
      let t = b({
        detail: b({
          operation: h(`switch`),
          error_type: h(`stale_state`),
          retry: b({ reason: h(`renewal_in_progress`), retry_at: r() }),
        }),
      }).safeParse(JSON.parse(e.message));
      return t.success ? t.data.detail.retry : void 0;
    } catch {
      return;
    }
}
var ye, G, K;
function q() {
  return (q = e(() => {
    ((ye = M()),
      B(),
      O(),
      (G = E()),
      _(),
      N(),
      l(),
      j(),
      y(),
      d(),
      I(),
      R(),
      v(),
      ue(),
      C(),
      z(),
      x(),
      w(),
      m(),
      o(),
      (K = D()));
  }))();
}
function J(e) {
  let t = (0, Z.c)(9),
    { modeToggle: n, onSwitchToWork: r } = e,
    i = le(u),
    a = P(c),
    o = P(F),
    s = k();
  if (a.status !== `restricted`) return null;
  let l = `${a.accountId}:${a.userId}`,
    d;
  t[0] !== s || t[1] !== r || t[2] !== i || t[3] !== o.status
    ? ((d =
        o.status === `allowed`
          ? (r ??
            (() => {
              (V(i, `work`), s(`/`));
            }))
          : void 0),
      (t[0] = s),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o.status),
      (t[4] = d))
    : (d = t[4]);
  let f;
  return (
    t[5] !== n || t[6] !== l || t[7] !== d
      ? ((f = (0, $.jsx)(Y, { modeToggle: n, onSwitchToWork: d }, l)),
        (t[5] = n),
        (t[6] = l),
        (t[7] = d),
        (t[8] = f))
      : (f = t[8]),
    f
  );
}
function Y(e) {
  let t = (0, Z.c)(13),
    { modeToggle: n, onSwitchToWork: r } = e,
    i = P(c),
    [a, o] = (0, Q.useState)(!1);
  if (i.status !== `restricted`) return null;
  let s;
  t[0] === n
    ? (s = t[1])
    : ((s = n == null ? null : (0, $.jsx)(H, { children: n })),
      (t[0] = n),
      (t[1] = s));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, $.jsx)(`h1`, {
        className: `heading-xl font-normal text-default`,
        children: (0, $.jsx)(g, {
          id: `UsageBasedWorkspaceAccessModal.chatWork.title`,
          defaultMessage: `You don’t have access to Chat on this plan`,
          description: `Title of the seat access explanation on the Chat surface. Chat is a product name.`,
        }),
      })),
      (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(`main`, {
        className: `flex h-full min-h-0 flex-1 items-center justify-center px-panel`,
        children: (0, $.jsxs)(`div`, {
          className: `flex w-full max-w-3xl flex-col items-center gap-8 text-center select-none`,
          children: [
            l,
            (0, $.jsx)(te, {
              onClick: () => o(!1),
              children: (0, $.jsx)(g, {
                id: `chatSeatAccess.reviewAccess`,
                defaultMessage: `Review access options`,
                description: `Reopens the Chat seat access dialog after dismissal`,
              }),
            }),
          ],
        }),
      })),
      (t[3] = u))
    : (u = t[3]);
  let d;
  t[4] !== a ||
  t[5] !== r ||
  t[6] !== i.account ||
  t[7] !== i.accountId ||
  t[8] !== i.userId
    ? ((d = a
        ? null
        : (0, $.jsx)(W, {
            account: i.account,
            accountId: i.accountId,
            userId: i.userId,
            onClose: () => o(!0),
            onSwitchToWork: r,
          })),
      (t[4] = a),
      (t[5] = r),
      (t[6] = i.account),
      (t[7] = i.accountId),
      (t[8] = i.userId),
      (t[9] = d))
    : (d = t[9]);
  let f;
  return (
    t[10] !== s || t[11] !== d
      ? ((f = (0, $.jsxs)($.Fragment, { children: [s, u, d] })),
        (t[10] = s),
        (t[11] = d),
        (t[12] = f))
      : (f = t[12]),
    f
  );
}
function X(e) {
  let t = (0, Z.c)(4),
    { children: n, enabled: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { name: `chatgpt.seat-access` }), (t[0] = i))
    : (i = t[0]);
  let a = T(ie, i);
  if (!r) return n;
  if (a.isLoading) return null;
  let o;
  return (
    t[1] !== a.isCapable || t[2] !== n
      ? ((o = a.isCapable ? (0, $.jsx)(J, {}) : n),
        (t[1] = a.isCapable),
        (t[2] = n),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
var Z, Q, $;
function be() {
  return (be = e(() => {
    ((Z = M()),
      O(),
      (Q = E()),
      _(),
      S(),
      f(),
      i(),
      L(),
      v(),
      U(),
      m(),
      q(),
      p(),
      ($ = D()));
  }))();
}
export { J as n, be as r, X as t };
//# sourceMappingURL=screen-2d905fa38b27.js.map
