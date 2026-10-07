import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $ut as n,
  GJt as r,
  GS as i,
  KJt as a,
  KS as o,
  Lbt as s,
  ME as c,
  Nin as l,
  Obt as u,
  Oin as d,
  PE as f,
  QJt as p,
  Rin as m,
  UPt as h,
  US as ee,
  WS as g,
  Y5t as _,
  YPt as v,
  YS as y,
  ZJt as b,
  ZS as x,
  _Yt as S,
  ajt as te,
  cfn as C,
  cjt as w,
  eC as T,
  edt as E,
  eln as D,
  f7t as O,
  gYt as k,
  i7t as A,
  m7t as j,
  ndt as M,
  rdt as N,
  sfn as P,
  tC as F,
  wdt as I,
} from "./app-shared-122c56612a72.js";
import { GR as L, WR as R } from "./app-initial-69cd8dbddec5.js";
import { a as z, r as B } from "./use-workspace-users-ee9dc4da333e.js";
import { n as V } from "./dialog-utils-21c4d759328d.js";
function H(e) {
  let n = (0, U.c)(64),
    {
      error: r,
      isPending: a,
      onClose: s,
      onQueryChange: u,
      onRetrySearch: d,
      onSelectOwner: f,
      onSubmit: p,
      options: h,
      query: _,
      searchFailed: v,
      selectedOwner: y,
    } = e,
    b = m(),
    [S, te] = (0, W.useState)(null),
    C;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = {
        onOpenAutoFocus: (e) => {
          e.currentTarget instanceof HTMLElement && te(e.currentTarget);
        },
      }),
      (n[0] = C))
    : (C = n[0]);
  let w = !a,
    E;
  n[1] !== a || n[2] !== s
    ? ((E = (e) => {
        !e && !a && s();
      }),
      (n[1] = a),
      (n[2] = s),
      (n[3] = E))
    : (E = n[3]);
  let D;
  n[4] !== a || n[5] !== p || n[6] !== y
    ? ((D = (e) => {
        (e.preventDefault(), y != null && !a && p());
      }),
      (n[4] = a),
      (n[5] = p),
      (n[6] = y),
      (n[7] = D))
    : (D = n[7]);
  let O;
  n[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, G.jsx)(i, {
        title: (0, G.jsx)(T, {
          className: `select-none`,
          children: (0, G.jsx)(l, {
            id: `appgenSettings.transfer.dialogTitle`,
            defaultMessage: `Transfer ownership`,
            description: `Title of the dialog for choosing the new owner of a Site`,
          }),
        }),
      })),
      (n[8] = O))
    : (O = n[8]);
  let k;
  n[9] === b
    ? (k = n[10])
    : ((k = b.formatMessage({
        id: `appgenSettings.transfer.newOwnerLabel`,
        defaultMessage: `New owner`,
        description: `Accessible label for the single workspace member selector in the Site transfer dialog`,
      })),
      (n[9] = b),
      (n[10] = k));
  let A;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, G.jsx)(l, {
        id: `appgenSettings.transfer.noMembers`,
        defaultMessage: `No matching workspace members`,
        description: `Empty search result in the Site ownership transfer member selector`,
      })),
      (n[11] = A))
    : (A = n[11]);
  let j;
  n[12] === b
    ? (j = n[13])
    : ((j = () =>
        b.formatMessage({
          id: `appgenSettings.transfer.removeOwner`,
          defaultMessage: `Clear new owner`,
          description: `Accessible label for removing the selected recipient before a Site ownership transfer`,
        })),
      (n[12] = b),
      (n[13] = j));
  let M;
  n[14] === f ? (M = n[15]) : ((M = () => f(null)), (n[14] = f), (n[15] = M));
  let N = v ? void 0 : h,
    P = !v,
    F;
  n[16] === b
    ? (F = n[17])
    : ((F = b.formatMessage({
        id: `appgenSettings.transfer.searchPlaceholder`,
        defaultMessage: `Search by name or email`,
        description: `Placeholder in the Site transfer dialog. Only members of the current workspace can become owners.`,
      })),
      (n[16] = b),
      (n[17] = F));
  let I;
  n[18] === y
    ? (I = n[19])
    : ((I = y == null ? [] : [y]), (n[18] = y), (n[19] = I));
  let L;
  n[20] !== a ||
  n[21] !== u ||
  n[22] !== f ||
  n[23] !== S ||
  n[24] !== _ ||
  n[25] !== N ||
  n[26] !== P ||
  n[27] !== F ||
  n[28] !== I ||
  n[29] !== k ||
  n[30] !== j ||
  n[31] !== M
    ? ((L = (0, G.jsx)(R, {
        ariaLabel: k,
        disabled: a,
        emptyMessage: A,
        getRemoveLabel: j,
        onQueryChange: u,
        onRemoveOption: M,
        onSelectOption: f,
        options: N,
        showLoadingDropdown: P,
        placeholder: F,
        portalContainer: S,
        query: _,
        selectedOptions: I,
      })),
      (n[20] = a),
      (n[21] = u),
      (n[22] = f),
      (n[23] = S),
      (n[24] = _),
      (n[25] = N),
      (n[26] = P),
      (n[27] = F),
      (n[28] = I),
      (n[29] = k),
      (n[30] = j),
      (n[31] = M),
      (n[32] = L))
    : (L = n[32]);
  let z;
  n[33] !== a || n[34] !== d || n[35] !== v
    ? ((z = v
        ? (0, G.jsxs)(`div`, {
            className: `flex items-center gap-2 text-sm text-danger`,
            role: `alert`,
            children: [
              (0, G.jsx)(l, {
                id: `appgenSettings.transfer.searchError`,
                defaultMessage: `Unable to load workspace members`,
                description: `Inline error when searching for the new Site owner fails`,
              }),
              (0, G.jsx)(c, {
                color: `ghost`,
                size: `compact`,
                disabled: a,
                type: `button`,
                onClick: d,
                children: (0, G.jsx)(l, {
                  id: `appgenSettings.transfer.retrySearch`,
                  defaultMessage: `Retry`,
                  description: `Button that retries a failed search for workspace members in the Site transfer dialog`,
                }),
              }),
            ],
          })
        : null),
      (n[33] = a),
      (n[34] = d),
      (n[35] = v),
      (n[36] = z))
    : (z = n[36]);
  let B;
  n[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, G.jsx)(t, {
        className: `text-sm text-secondary select-none`,
        children: (0, G.jsx)(l, {
          id: `appgenSettings.transfer.dialogDescription`,
          defaultMessage: `You’ll remain an editor. The new owner can manage access, settings, and deletion.`,
          description: `Explains the result of transferring Site ownership: the current owner keeps editing access while the new owner gains management permissions.`,
        }),
      })),
      (n[37] = B))
    : (B = n[37]);
  let V;
  n[38] === r
    ? (V = n[39])
    : ((V =
        r == null
          ? null
          : (0, G.jsx)(`div`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children: r,
            })),
      (n[38] = r),
      (n[39] = V));
  let H;
  n[40] !== L || n[41] !== z || n[42] !== V
    ? ((H = (0, G.jsxs)(o, { className: `gap-3`, children: [L, z, B, V] })),
      (n[40] = L),
      (n[41] = z),
      (n[42] = V),
      (n[43] = H))
    : (H = n[43]);
  let K;
  n[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((K = (0, G.jsx)(l, {
        id: `appgenSettings.transfer.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes the Site ownership transfer dialog without transferring`,
      })),
      (n[44] = K))
    : (K = n[44]);
  let q;
  n[45] !== a || n[46] !== s
    ? ((q = (0, G.jsx)(c, {
        color: `secondary`,
        disabled: a,
        type: `button`,
        onClick: s,
        children: K,
      })),
      (n[45] = a),
      (n[46] = s),
      (n[47] = q))
    : (q = n[47]);
  let J = y == null || a,
    Y;
  n[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, G.jsx)(l, {
        id: `appgenSettings.transfer.confirm`,
        defaultMessage: `Transfer ownership`,
        description: `Confirmation button that immediately transfers the Site to the selected workspace member`,
      })),
      (n[48] = Y))
    : (Y = n[48]);
  let X;
  n[49] !== a || n[50] !== J
    ? ((X = (0, G.jsx)(c, {
        disabled: J,
        loading: a,
        type: `submit`,
        children: Y,
      })),
      (n[49] = a),
      (n[50] = J),
      (n[51] = X))
    : (X = n[51]);
  let Z;
  n[52] !== q || n[53] !== X
    ? ((Z = (0, G.jsxs)(g, { className: `mt-5`, children: [q, X] })),
      (n[52] = q),
      (n[53] = X),
      (n[54] = Z))
    : (Z = n[54]);
  let Q;
  n[55] !== H || n[56] !== Z || n[57] !== D
    ? ((Q = (0, G.jsxs)(ee, { as: `form`, onSubmit: D, children: [O, H, Z] })),
      (n[55] = H),
      (n[56] = Z),
      (n[57] = D),
      (n[58] = Q))
    : (Q = n[58]);
  let $;
  return (
    n[59] !== a || n[60] !== w || n[61] !== Q || n[62] !== E
      ? (($ = (0, G.jsx)(x, {
          open: !0,
          contentOverflow: `visible`,
          contentProps: C,
          size: `compact`,
          shouldIgnoreClickOutside: a,
          showDialogClose: w,
          onOpenChange: E,
          children: Q,
        })),
        (n[59] = a),
        (n[60] = w),
        (n[61] = Q),
        (n[62] = E),
        (n[63] = $))
      : ($ = n[63]),
    $
  );
}
var U, W, G;
function K() {
  return (K = e(() => {
    ((U = P()), (W = C()), d(), f(), F(), y(), L(), (G = D()));
  }))();
}
function q(e) {
  let t = (0, Z.c)(40),
    {
      currentAccountUserId: i,
      onBeforeTransfer: a,
      onClose: o,
      onTransferred: s,
      project: c,
    } = e,
    d = j(r),
    f = S(),
    m = A(),
    [h, ee] = (0, Q.useState)(``),
    [g, _] = (0, Q.useState)(null),
    [y, b] = (0, Q.useState)(!1),
    { data: x, isError: C, refetch: w } = z(h),
    T;
  t[0] !== i || t[1] !== x
    ? ((T = x
        ?.filter(
          (e) =>
            e.account_user_id !== i &&
            !(`deactivated_time` in e && e.deactivated_time != null),
        )
        .map(X)),
      (t[0] = i),
      (t[1] = x),
      (t[2] = T))
    : (T = t[2]);
  let D = T,
    O;
  t[3] === c
    ? (O = t[4])
    : ((O = (e) =>
        te.safePost(`/wham/sites/projects/{project_id}/owner`, {
          parameters: { path: { project_id: c.id } },
          requestBody: { owner_account_user_id: e.accountUserId },
          expectedErrorStatuses: [400, 404, 409],
          retry: !1,
          surface: `appgen`,
        })),
      (t[3] = c),
      (t[4] = O));
  let k;
  t[5] !== m ||
  t[6] !== o ||
  t[7] !== s ||
  t[8] !== c ||
  t[9] !== f ||
  t[10] !== d
    ? ((k = async (e, t) => {
        (await Promise.all([
          f.cancelQueries({ queryKey: M }),
          f.cancelQueries({ queryKey: [...N, c.id] }),
          f.cancelQueries({ queryKey: [...E, c.id] }),
        ]),
          o(),
          s?.(),
          m(`${u}?view=shared`),
          f.setQueryData([...N, c.id], Y),
          f.setQueryData([...E, c.id], J),
          f.setQueryData(n, (e) =>
            e == null
              ? e
              : {
                  ...e,
                  pages: e.pages.map((e) => ({
                    ...e,
                    items: e.items.filter((e) => e.id !== c.id),
                  })),
                },
          ),
          f.setQueryData(M, (e) =>
            e == null
              ? e
              : {
                  ...e,
                  pages: e.pages.map((e) => ({
                    ...e,
                    items: e.items.filter((e) => e.id !== c.id),
                  })),
                },
          ),
          d.get(v).success(
            (0, $.jsx)(l, {
              id: `appgenSettings.transfer.success`,
              defaultMessage: `Ownership transferred to {name}`,
              description: `Success toast after a Site transfer. {name} is the selected new owner's name or email.`,
              values: { name: t.label },
            }),
            {
              description: (0, $.jsx)(l, {
                id: `appgenSettings.transfer.successDescription`,
                defaultMessage: `You still have editing access to {site}`,
                description: `Second line of the Site transfer success toast. {site} is the Site title. The previous owner keeps editor access.`,
                values: { site: c.title },
              }),
            },
          ),
          await Promise.all([
            f.invalidateQueries({ queryKey: M }),
            f.invalidateQueries({
              queryKey: [...N, c.id],
              refetchType: `none`,
            }),
            f.invalidateQueries({
              queryKey: [...E, c.id],
              refetchType: `none`,
            }),
          ]));
      }),
      (t[5] = m),
      (t[6] = o),
      (t[7] = s),
      (t[8] = c),
      (t[9] = f),
      (t[10] = d),
      (t[11] = k))
    : (k = t[11]);
  let P;
  t[12] !== O || t[13] !== k
    ? ((P = { mutationFn: O, onSuccess: k }),
      (t[12] = O),
      (t[13] = k),
      (t[14] = P))
    : (P = t[14]);
  let { isPending: F, isError: I, mutate: L, reset: R } = p(P),
    B = null;
  if (y) {
    let e;
    (t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(l, {
          id: `appgenSettings.transfer.unsavedSettings`,
          defaultMessage: `Save your site settings before transferring ownership. Wait for saving to finish, or cancel to review your changes.`,
          description: `Inline message when ownership transfer is blocked by pending or invalid Site settings. The user can wait for autosave or cancel the transfer dialog to correct their settings; all drafts are preserved.`,
        })),
        (t[15] = e))
      : (e = t[15]),
      (B = e));
  } else if (I) {
    let e;
    (t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(l, {
          id: `appgenSettings.transfer.error`,
          defaultMessage: `We couldn’t transfer ownership. Please try again.`,
          description: `Inline error after a Site ownership transfer request fails. The selected workspace member is retained for retry.`,
        })),
        (t[16] = e))
      : (e = t[16]),
      (B = e));
  }
  let V;
  t[17] === R
    ? (V = t[18])
    : ((V = (e) => {
        (R(), ee(e), e.trim() !== `` && _(null));
      }),
      (t[17] = R),
      (t[18] = V));
  let U;
  t[19] === w ? (U = t[20]) : ((U = () => void w()), (t[19] = w), (t[20] = U));
  let W;
  t[21] === R
    ? (W = t[22])
    : ((W = (e) => {
        (R(), _(e), ee(``));
      }),
      (t[21] = R),
      (t[22] = W));
  let G;
  t[23] !== F || t[24] !== L || t[25] !== a || t[26] !== g
    ? ((G = () => {
        if (g != null && !F) {
          if (!a()) {
            b(!0);
            return;
          }
          (b(!1), L(g));
        }
      }),
      (t[23] = F),
      (t[24] = L),
      (t[25] = a),
      (t[26] = g),
      (t[27] = G))
    : (G = t[27]);
  let K;
  return (
    t[28] !== B ||
    t[29] !== F ||
    t[30] !== o ||
    t[31] !== D ||
    t[32] !== h ||
    t[33] !== C ||
    t[34] !== g ||
    t[35] !== V ||
    t[36] !== U ||
    t[37] !== W ||
    t[38] !== G
      ? ((K = (0, $.jsx)(H, {
          error: B,
          isPending: F,
          onClose: o,
          onQueryChange: V,
          onRetrySearch: U,
          onSelectOwner: W,
          onSubmit: G,
          options: D,
          query: h,
          searchFailed: C,
          selectedOwner: g,
        })),
        (t[28] = B),
        (t[29] = F),
        (t[30] = o),
        (t[31] = D),
        (t[32] = h),
        (t[33] = C),
        (t[34] = g),
        (t[35] = V),
        (t[36] = U),
        (t[37] = W),
        (t[38] = G),
        (t[39] = K))
      : (K = t[39]),
    K
  );
}
function J(e) {
  return e == null ? e : { ...e, current_user_role: `editor` };
}
function Y(e) {
  return e == null ? e : { ...e, current_user_role: `editor` };
}
function X(e) {
  return { ...V(e), accountUserId: e.account_user_id };
}
var Z, Q, $;
function ne() {
  return (ne = e(() => {
    ((Z = P()),
      b(),
      k(),
      O(),
      (Q = C()),
      d(),
      _(),
      h(),
      B(),
      a(),
      w(),
      I(),
      s(),
      K(),
      ($ = D()));
  }))();
}
ne();
export { q as OwnershipTransferDialog };
//# sourceMappingURL=dialog-96061961629e.js.map
