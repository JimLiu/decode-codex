import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Akt as n,
  Ekt as r,
  GS as i,
  HMt as a,
  Hdn as o,
  KS as s,
  Lkt as c,
  ME as l,
  Ndn as u,
  Nin as d,
  Oin as f,
  PE as p,
  Pkt as m,
  Qkt as h,
  Rdn as g,
  US as _,
  YS as v,
  ZS as y,
  cfn as b,
  eC as x,
  eln as S,
  jkt as C,
  qMt as w,
  sfn as T,
  tC as E,
  udn as D,
} from "./app-shared-122c56612a72.js";
import { B0t as O, V0t as k } from "./app-initial-69cd8dbddec5.js";
import { f as A, r as j, s as M } from "./workspace-f4d3d9a660a8.js";
function N(e, t) {
  if (c() || n() !== t || C()?.accountId !== e) return !1;
  let r = h(`_account`);
  return r == null || r === `personal` || r === e;
}
function P() {
  return (P = e(() => {
    (D(),
      m(),
      g({
        detail: g({
          code: u(`invalid_workspace_selected`),
          reason: u(`personal_workspace_access_blocked`),
          workspace_id: o().min(1),
        }),
      }));
  }))();
}
function F(e) {
  let n = (0, I.c)(27),
    {
      workspaces: r,
      isLoading: a,
      hasLoadError: o,
      openingWorkspaceId: c,
      switchError: u,
      onRetry: f,
      onSelect: p,
      onClose: m,
    } = e,
    h;
  n[0] !== m || n[1] !== c
    ? ((h = (e) => {
        !e && c == null && m();
      }),
      (n[0] = m),
      (n[1] = c),
      (n[2] = h))
    : (h = n[2]);
  let g;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, L.jsx)(i, {
        title: (0, L.jsx)(x, {
          children: (0, L.jsx)(d, {
            id: `personalWorkspaceAccessBlocked.title`,
            defaultMessage: `Personal workspace access blocked`,
            description: `Title of the ChatGPT recovery dialog when the user's organization blocks their current personal workspace`,
          }),
        }),
      })),
      (n[3] = g))
    : (g = n[3]);
  let v;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, L.jsx)(t, {
        children: (0, L.jsx)(d, {
          id: `personalWorkspaceAccessBlocked.description`,
          defaultMessage: `Your organization has blocked access to personal ChatGPT workspaces`,
          description: `Explains that an organization policy blocks the current personal ChatGPT workspace; the user is still signed in`,
        }),
      })),
      (n[4] = v))
    : (v = n[4]);
  let b;
  n[5] === a
    ? (b = n[6])
    : ((b =
        a &&
        (0, L.jsx)(`p`, {
          role: `status`,
          children: (0, L.jsx)(d, {
            id: `personalWorkspaceAccessBlocked.loading`,
            defaultMessage: `Loading workspaces…`,
            description: `Status while refreshing managed workspaces in the personal-workspace restriction dialog`,
          }),
        })),
      (n[5] = a),
      (n[6] = b));
  let S;
  n[7] !== o || n[8] !== a || n[9] !== f
    ? ((S =
        !a &&
        o &&
        (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(`p`, {
              role: `alert`,
              children: (0, L.jsx)(d, {
                id: `personalWorkspaceAccessBlocked.loadError`,
                defaultMessage: `Could not load your workspaces. Please try again`,
                description: `Error when refreshing available managed workspaces fails in the personal-workspace restriction dialog`,
              }),
            }),
            (0, L.jsx)(l, {
              onClick: f,
              children: (0, L.jsx)(d, {
                id: `personalWorkspaceAccessBlocked.retry`,
                defaultMessage: `Try again`,
                description: `Reload managed workspaces after an error in the personal-workspace restriction dialog`,
              }),
            }),
          ],
        })),
      (n[7] = o),
      (n[8] = a),
      (n[9] = f),
      (n[10] = S))
    : (S = n[10]);
  let C;
  n[11] !== o || n[12] !== a || n[13] !== p || n[14] !== c || n[15] !== r
    ? ((C =
        !a &&
        !o &&
        r.length > 0 &&
        (0, L.jsxs)(L.Fragment, {
          children: [
            (0, L.jsx)(`p`, {
              children: (0, L.jsx)(d, {
                id: `personalWorkspaceAccessBlocked.chooseWorkspace`,
                defaultMessage: `Choose a managed workspace to continue`,
                description: `Instruction above managed workspace buttons in the personal-workspace restriction dialog; selecting one switches workspace or starts its SSO sign-in`,
              }),
            }),
            (0, L.jsx)(`div`, {
              className: `flex flex-col gap-2`,
              children: r.map((e) =>
                (0, L.jsx)(
                  l,
                  {
                    size: `auth`,
                    disabled: c != null,
                    loading: c === e.workspaceAccountId,
                    onClick: () => p(e.workspaceAccountId),
                    children:
                      e.workspaceName ??
                      (0, L.jsx)(d, {
                        id: `personalWorkspaceAccessBlocked.unnamedWorkspace`,
                        defaultMessage: `Workspace`,
                        description: `Fallback name for an unnamed managed workspace in the personal-workspace restriction dialog`,
                      }),
                  },
                  e.workspaceAccountId,
                ),
              ),
            }),
          ],
        })),
      (n[11] = o),
      (n[12] = a),
      (n[13] = p),
      (n[14] = c),
      (n[15] = r),
      (n[16] = C))
    : (C = n[16]);
  let w;
  n[17] === u
    ? (w = n[18])
    : ((w = u == null ? null : (0, L.jsx)(`p`, { role: `alert`, children: u })),
      (n[17] = u),
      (n[18] = w));
  let T;
  n[19] !== b || n[20] !== S || n[21] !== C || n[22] !== w
    ? ((T = (0, L.jsx)(_, {
        size: `viewport`,
        children: (0, L.jsxs)(s, {
          className: `flex flex-col gap-4`,
          children: [g, v, b, S, C, w],
        }),
      })),
      (n[19] = b),
      (n[20] = S),
      (n[21] = C),
      (n[22] = w),
      (n[23] = T))
    : (T = n[23]);
  let E;
  return (
    n[24] !== h || n[25] !== T
      ? ((E = (0, L.jsx)(y, {
          open: !0,
          variant: `chatgpt`,
          onOpenChange: h,
          children: T,
        })),
        (n[24] = h),
        (n[25] = T),
        (n[26] = E))
      : (E = n[26]),
    E
  );
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = T()), f(), p(), E(), v(), (L = S()));
  }))();
}
function z(e) {
  let t = (0, V.c)(33),
    { workspaceId: n, authGeneration: i, onClose: a } = e,
    { data: o, isFetching: s, isError: c, refetch: l } = k(`always`),
    u = w(),
    [f, p] = (0, H.useState)(null),
    [m, h] = (0, H.useState)(!1),
    g = (0, H.useRef)(!1),
    _;
  t[0] === o ? (_ = t[1]) : ((_ = j(o).filter(B)), (t[0] = o), (t[1] = _));
  let v = _,
    y;
  t[2] !== i || t[3] !== a || t[4] !== n
    ? ((y = () => {
        !g.current && !N(n, i) && a();
      }),
      (t[2] = i),
      (t[3] = a),
      (t[4] = n),
      (t[5] = y))
    : (y = t[5]);
  let b = (0, H.useEffectEvent)(y),
    x;
  t[6] === b
    ? (x = t[7])
    : ((x = () => {
        let e = () => b();
        return (
          window.addEventListener(r, e),
          e(),
          () => {
            window.removeEventListener(r, e);
          }
        );
      }),
      (t[6] = b),
      (t[7] = x));
  let S;
  (t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = []), (t[8] = S))
    : (S = t[8]),
    (0, H.useEffect)(x, S));
  let C;
  t[9] !== o ||
  t[10] !== i ||
  t[11] !== c ||
  t[12] !== s ||
  t[13] !== a ||
  t[14] !== u ||
  t[15] !== n ||
  t[16] !== v
    ? ((C = async (e) => {
        if (!g.current) {
          if (!N(n, i)) {
            a();
            return;
          }
          if (
            !(o == null || s || c || !v.some((t) => t.workspaceAccountId === e))
          ) {
            ((g.current = !0), p(e), h(!1));
            try {
              await A(o, e, u);
            } catch {
              if (!N(n, i)) {
                a();
                return;
              }
              ((g.current = !1), p(null), h(!0));
            }
          }
        }
      }),
      (t[9] = o),
      (t[10] = i),
      (t[11] = c),
      (t[12] = s),
      (t[13] = a),
      (t[14] = u),
      (t[15] = n),
      (t[16] = v),
      (t[17] = C))
    : (C = t[17]);
  let T = C,
    E;
  t[18] === l ? (E = t[19]) : ((E = () => void l()), (t[18] = l), (t[19] = E));
  let D;
  t[20] === T
    ? (D = t[21])
    : ((D = (e) => void T(e)), (t[20] = T), (t[21] = D));
  let O;
  t[22] === m
    ? (O = t[23])
    : ((O = m
        ? (0, U.jsx)(d, {
            id: `personalWorkspaceAccessBlocked.switchError`,
            defaultMessage: `Could not switch workspaces. Please try again`,
            description: `Error after choosing a managed workspace in the personal-workspace restriction dialog; the user can retry the switch without signing out`,
          })
        : null),
      (t[22] = m),
      (t[23] = O));
  let M;
  return (
    t[24] !== c ||
    t[25] !== s ||
    t[26] !== a ||
    t[27] !== f ||
    t[28] !== E ||
    t[29] !== D ||
    t[30] !== O ||
    t[31] !== v
      ? ((M = (0, U.jsx)(F, {
          workspaces: v,
          isLoading: s,
          hasLoadError: c,
          openingWorkspaceId: f,
          onClose: a,
          onRetry: E,
          onSelect: D,
          switchError: O,
        })),
        (t[24] = c),
        (t[25] = s),
        (t[26] = a),
        (t[27] = f),
        (t[28] = E),
        (t[29] = D),
        (t[30] = O),
        (t[31] = v),
        (t[32] = M))
      : (M = t[32]),
    M
  );
}
function B(e) {
  return !e.isPersonalWorkspace && !e.isDeactivated;
}
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = T()), (H = b()), f(), m(), P(), O(), M(), a(), R(), (U = S()));
  }))();
}
W();
export { z as PersonalWorkspaceAccessBlockedDialog };
//# sourceMappingURL=personal-workspace-access-blocked-dialog-f7c65b6b250f.js.map
