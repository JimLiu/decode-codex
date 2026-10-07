import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  FG as n,
  GJt as r,
  GS as i,
  KF as a,
  KJt as o,
  KS as s,
  ME as c,
  Nin as l,
  Oin as u,
  PE as d,
  PG as f,
  Rin as p,
  US as m,
  WF as h,
  WS as g,
  Y5t as _,
  YS as v,
  ZS as y,
  akt as b,
  cfn as x,
  d6 as S,
  eC as C,
  eln as w,
  f7t as T,
  gsn as E,
  i6 as ee,
  i7t as D,
  lkt as te,
  m7t as ne,
  mkt as re,
  n7t as O,
  okt as ie,
  qin as ae,
  set as oe,
  sfn as se,
  tC as k,
  vtt as ce,
  y7t as A,
} from "./app-shared-122c56612a72.js";
import {
  BV as le,
  D5t as j,
  G8 as ue,
  Jen as de,
  LXt as fe,
  RV as pe,
  RXt as M,
  Sz as me,
  W8 as N,
  X$t as P,
  Y$t as he,
  _st as ge,
  az as _e,
  dst as ve,
  h5t as F,
  iz as ye,
  lz as be,
  nz as xe,
  oz as Se,
  rz as Ce,
  sz as we,
  xz as Te,
} from "./app-initial-69cd8dbddec5.js";
import { a as Ee, r as De } from "./use-workspace-users-ee9dc4da333e.js";
import { n as Oe, t as ke } from "./access-list-6a543ca3a14f.js";
import { n as Ae } from "./dialog-utils-21c4d759328d.js";
import { t as je } from "./modal-permission-dropdown-954b1f549c6b.js";
import {
  c as Me,
  n as I,
  o as Ne,
  r as Pe,
  s as Fe,
  t as Ie,
} from "./recipient-picker-3a3675addd8b.js";
import { n as L, r as R, t as Le } from "./permission-dropdown-818e6d64545b.js";
import { c as Re, f as z } from "./model-a47df9af7c52.js";
import { n as ze, t as B } from "./popover-6fa16a00ff7d.js";
function Be(e) {
  let n = (0, V.c)(27),
    { open: r, returnFocusRef: a, onOpenChange: o, onDiscard: u } = e,
    d;
  n[0] === o
    ? (d = n[1])
    : ((d = (e) => {
        (e.preventDefault(), e.stopPropagation(), o(!1));
      }),
      (n[0] = o),
      (n[1] = d));
  let f;
  n[2] === a
    ? (f = n[3])
    : ((f = (e) => {
        (e.preventDefault(), a.current?.focus({ preventScroll: !0 }));
      }),
      (n[2] = a),
      (n[3] = f));
  let p;
  n[4] !== d || n[5] !== f
    ? ((p = { onEscapeKeyDown: d, onCloseAutoFocus: f }),
      (n[4] = d),
      (n[5] = f),
      (n[6] = p))
    : (p = n[6]);
  let h;
  n[7] === u
    ? (h = n[8])
    : ((h = (e) => {
        (e.preventDefault(), u());
      }),
      (n[7] = u),
      (n[8] = h));
  let _;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, H.jsx)(C, {
        children: (0, H.jsx)(l, {
          id: `codex.space.creation.discardTitle`,
          defaultMessage: `Discard changes?`,
          description: `Title of the confirmation dialog before closing a Create Space form with unsaved changes`,
        }),
      })),
      (n[9] = _))
    : (_ = n[9]);
  let v;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, H.jsx)(s, {
        children: (0, H.jsx)(i, {
          title: _,
          subtitle: (0, H.jsx)(t, {
            children: (0, H.jsx)(l, {
              id: `codex.space.creation.discardDescription`,
              defaultMessage: `Your changes will be lost`,
              description: `Warning that closing the Create Space form discards its entered name, icon, and invitation selections`,
            }),
          }),
        }),
      })),
      (n[10] = v))
    : (v = n[10]);
  let b;
  n[11] === o ? (b = n[12]) : ((b = () => o(!1)), (n[11] = o), (n[12] = b));
  let x;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = (0, H.jsx)(l, {
        id: `codex.space.creation.keepEditing`,
        defaultMessage: `Keep editing`,
        description: `Button that returns to the Create Space form while preserving all entered changes`,
      })),
      (n[13] = x))
    : (x = n[13]);
  let S;
  n[14] === b
    ? (S = n[15])
    : ((S = (0, H.jsx)(c, {
        color: `secondary`,
        type: `button`,
        onClick: b,
        children: x,
      })),
      (n[14] = b),
      (n[15] = S));
  let w;
  n[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, H.jsx)(c, {
        color: `danger`,
        type: `submit`,
        children: (0, H.jsx)(l, {
          id: `codex.space.creation.discard`,
          defaultMessage: `Discard changes`,
          description: `Button that discards the unsaved Create Space form and closes it`,
        }),
      })),
      (n[16] = w))
    : (w = n[16]);
  let T;
  n[17] === S
    ? (T = n[18])
    : ((T = (0, H.jsx)(s, { children: (0, H.jsxs)(g, { children: [S, w] }) })),
      (n[17] = S),
      (n[18] = T));
  let E;
  n[19] !== T || n[20] !== h
    ? ((E = (0, H.jsxs)(m, { as: `form`, onSubmit: h, children: [v, T] })),
      (n[19] = T),
      (n[20] = h),
      (n[21] = E))
    : (E = n[21]);
  let ee;
  return (
    n[22] !== o || n[23] !== r || n[24] !== E || n[25] !== p
      ? ((ee = (0, H.jsx)(y, {
          open: r,
          contentProps: p,
          showDialogClose: !1,
          size: `compact`,
          onOpenChange: o,
          children: E,
        })),
        (n[22] = o),
        (n[23] = r),
        (n[24] = E),
        (n[25] = p),
        (n[26] = ee))
      : (ee = n[26]),
    ee
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = se()), u(), d(), k(), v(), (H = w()));
  }))();
}
function W(e) {
  let t = (0, Ke.c)(125),
    { createSpace: i, onStarted: a, onClose: o, onCloseAutoFocus: c } = e,
    u = ne(r),
    d = p(),
    { email: f } = n(),
    m = A(b),
    h = (0, G.useId)(),
    g = (0, G.useId)(),
    _ = (0, G.useRef)(null),
    v;
  t[0] === u ? (v = t[1]) : ((v = () => u.get(de)), (t[0] = u), (t[1] = v));
  let [y] = (0, G.useState)(v),
    x;
  t[2] === u ? (x = t[3]) : ((x = () => u.get(te)), (t[2] = u), (t[3] = x));
  let [C] = (0, G.useState)(x),
    [w, T] = (0, G.useState)(``),
    [D, re] = (0, G.useState)(null),
    [O, ie] = (0, G.useState)(!1),
    [ae, se] = (0, G.useState)(!1),
    [k, ce] = (0, G.useState)(``),
    [j, ue] = (0, G.useState)(!1),
    pe;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = []), (t[4] = pe))
    : (pe = t[4]);
  let [M, N] = (0, G.useState)(pe),
    [P, _e] = (0, G.useState)(`role-library-folder-editor`),
    ve = A(ge),
    F = ve === `available`,
    { data: be, isPending: Ce, isError: Te } = Ee(F && j && !m ? k : ``),
    De;
  t[5] !== P || t[6] !== C || t[7] !== be
    ? ((De = be
        ?.filter((e) => e.account_user_id.split(`__`)[0] !== C?.split(`__`)[0])
        .map((e) => ({
          ...Ae(e),
          isValid: !0,
          roleId: P,
          recipient: {
            recipient_type: `principal`,
            principal_type: `user`,
            principal_id: e.account_user_id,
          },
        }))),
      (t[5] = P),
      (t[6] = C),
      (t[7] = be),
      (t[8] = De))
    : (De = t[8]);
  let Oe = De,
    Me;
  t[9] !== M || t[10] !== P || t[11] !== w || t[12] !== D?.kind
    ? ((Me = () =>
        w !== `` ||
        D?.kind === `icon` ||
        M.length > 0 ||
        P !== `role-library-folder-editor`
          ? (se(!0), `deny`)
          : `allow`),
      (t[9] = M),
      (t[10] = P),
      (t[11] = w),
      (t[12] = D?.kind),
      (t[13] = Me))
    : (Me = t[13]);
  let I = Me,
    Ne = O || ae,
    L;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, K.jsx)(l, {
        id: `codex.space.creation.title`,
        defaultMessage: `Create a space`,
        description: `Title of the dialog for creating a Space with optional people and Team invitations. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      })),
      (t[14] = L))
    : (L = t[14]);
  let R;
  t[15] !== o || t[16] !== I
    ? ((R = () => {
        I() === `allow` && o();
      }),
      (t[15] = o),
      (t[16] = I),
      (t[17] = R))
    : (R = t[17]);
  let Le;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Le = (0, K.jsx)(l, {
        id: `codex.space.sidebar.spaceDialogCancel`,
        defaultMessage: `Cancel`,
        description: `Button that cancels creating a shared Space`,
      })),
      (t[18] = Le))
    : (Le = t[18]);
  let z;
  t[19] !== O || t[20] !== R
    ? ((z = (0, K.jsx)(E, {
        color: `secondary`,
        variant: `outline`,
        size: `xl`,
        disabled: O,
        type: `button`,
        onClick: R,
        children: Le,
      })),
      (t[19] = O),
      (t[20] = R),
      (t[21] = z))
    : (z = t[21]);
  let B;
  t[22] !== F || t[23] !== M || t[24] !== O || t[25] !== w
    ? ((B = w.trim().length === 0 || O || M.some(Ge) || (M.length > 0 && !F)),
      (t[22] = F),
      (t[23] = M),
      (t[24] = O),
      (t[25] = w),
      (t[26] = B))
    : (B = t[26]);
  let V;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, K.jsx)(l, {
        id: `codex.space.creation.submit`,
        defaultMessage: `Create`,
        description: `Button that creates the named team Space and invites the selected people and Teams`,
      })),
      (t[27] = V))
    : (V = t[27]);
  let H;
  t[28] === B
    ? (H = t[29])
    : ((H = (0, K.jsx)(E, {
        color: `primary`,
        size: `xl`,
        disabled: B,
        type: `submit`,
        children: V,
      })),
      (t[28] = B),
      (t[29] = H));
  let U;
  t[30] !== z || t[31] !== H
    ? ((U = (0, K.jsxs)(K.Fragment, { children: [z, H] })),
      (t[30] = z),
      (t[31] = H),
      (t[32] = U))
    : (U = t[32]);
  let W;
  t[33] !== y ||
  t[34] !== F ||
  t[35] !== i ||
  t[36] !== f ||
  t[37] !== M ||
  t[38] !== O ||
  t[39] !== m ||
  t[40] !== a ||
  t[41] !== k ||
  t[42] !== P ||
  t[43] !== u ||
  t[44] !== w ||
  t[45] !== D ||
  t[46] !== C
    ? ((W = () => {
        let e = m
          ? Pe({
              query: k,
              selected: M,
              currentEmail: f ?? void 0,
              existingEmails: new Set(),
            }).selected.map((e) => ({ ...e, roleId: P }))
          : M;
        m && (N(e), ce(``));
        let t = w.trim();
        if (
          t.length === 0 ||
          O ||
          e.some(We) ||
          (e.length > 0 && !F) ||
          y == null ||
          u.get(de) !== y ||
          u.get(te) !== C
        )
          return;
        ie(!0);
        let n = le(u, {
          name: t,
          appearance:
            D?.kind === `icon` ? { emoji: D.value, theme: D.color } : void 0,
          invitations: e.map(Ue),
          createSpace: (e, n) => i(t, e, n),
        });
        a(n);
      }),
      (t[33] = y),
      (t[34] = F),
      (t[35] = i),
      (t[36] = f),
      (t[37] = M),
      (t[38] = O),
      (t[39] = m),
      (t[40] = a),
      (t[41] = k),
      (t[42] = P),
      (t[43] = u),
      (t[44] = w),
      (t[45] = D),
      (t[46] = C),
      (t[47] = W))
    : (W = t[47]);
  let q;
  t[48] === d
    ? (q = t[49])
    : ((q = d.formatMessage({
        id: `codex.space.page.symbol.change`,
        defaultMessage: `Change icon`,
        description: `Accessible label and tooltip for the shared Page and Space symbol picker beside the title`,
      })),
      (t[48] = d),
      (t[49] = q));
  let Je = D?.kind === `icon` ? D.value : null,
    Ye = D?.kind === `icon` ? D.color : null,
    Xe = D?.kind === `icon` ? void 0 : `text-purple`,
    J;
  t[50] === Xe
    ? (J = t[51])
    : ((J = (0, K.jsx)(oe, { className: Xe })), (t[50] = Xe), (t[51] = J));
  let Y;
  t[52] !== Je || t[53] !== Ye || t[54] !== J
    ? ((Y = (0, K.jsx)(he, { icon: Je, color: Ye, defaultIcon: J })),
      (t[52] = Je),
      (t[53] = Ye),
      (t[54] = J),
      (t[55] = Y))
    : (Y = t[55]);
  let X;
  t[56] !== O || t[57] !== q || t[58] !== Y
    ? ((X = (0, K.jsx)(ze.Trigger, {
        children: (0, K.jsx)(E, {
          "aria-label": q,
          color: `secondary`,
          variant: `ghost`,
          size: `sm`,
          uniform: !0,
          disabled: O,
          type: `button`,
          children: Y,
        }),
      })),
      (t[56] = O),
      (t[57] = q),
      (t[58] = Y),
      (t[59] = X))
    : (X = t[59]);
  let Ze;
  t[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ze = [`icon`]), (t[60] = Ze))
    : (Ze = t[60]);
  let Z;
  t[61] !== O || t[62] !== D
    ? ((Z = (0, K.jsx)(ze.Content, {
        children: (0, K.jsx)(fe, {
          disabled: O,
          value: D,
          allowedKinds: Ze,
          defaultKind: `icon`,
          onChange: re,
        }),
      })),
      (t[61] = O),
      (t[62] = D),
      (t[63] = Z))
    : (Z = t[63]);
  let Q;
  t[64] !== X || t[65] !== Z
    ? ((Q = (0, K.jsxs)(ze, { children: [X, Z] })),
      (t[64] = X),
      (t[65] = Z),
      (t[66] = Q))
    : (Q = t[66]);
  let Qe;
  t[67] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = (0, K.jsx)(`span`, {
        "aria-hidden": !0,
        className: `h-6 w-px bg-border-subtle`,
      })),
      (t[67] = Qe))
    : (Qe = t[67]);
  let $e;
  t[68] === Q
    ? ($e = t[69])
    : (($e = (0, K.jsxs)(K.Fragment, { children: [Q, Qe] })),
      (t[68] = Q),
      (t[69] = $e));
  let et;
  t[70] === d
    ? (et = t[71])
    : ((et = d.formatMessage({
        id: `codex.space.sidebar.spaceNameLabel`,
        defaultMessage: `Space name`,
        description: `Accessible label for the input containing a new shared Space's name. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
      })),
      (t[70] = d),
      (t[71] = et));
  let tt;
  t[72] === d
    ? (tt = t[73])
    : ((tt = d.formatMessage({
        id: `codex.space.sidebar.spaceNamePlaceholder`,
        defaultMessage: `Name the topic or group`,
        description: `Placeholder for the input containing a new shared Space's name`,
      })),
      (t[72] = d),
      (t[73] = tt));
  let nt;
  t[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((nt = (e) => T(e.target.value)), (t[74] = nt))
    : (nt = t[74]);
  let rt;
  t[75] !== O || t[76] !== w || t[77] !== $e || t[78] !== et || t[79] !== tt
    ? ((rt = (0, K.jsx)(s, {
        children: (0, K.jsx)(me, {
          ref: _,
          autoFocus: !0,
          size: `xl`,
          pill: !1,
          startAdornment: $e,
          disabled: O,
          "aria-label": et,
          maxLength: 50,
          placeholder: tt,
          value: w,
          onChange: nt,
        }),
      })),
      (t[75] = O),
      (t[76] = w),
      (t[77] = $e),
      (t[78] = et),
      (t[79] = tt),
      (t[80] = rt))
    : (rt = t[80]);
  let $, it;
  t[81] === j
    ? (($ = t[82]), (it = t[83]))
    : (($ = () => ue(!j)),
      (it = j ? (0, K.jsx)(ee, {}) : (0, K.jsx)(S, {})),
      (t[81] = j),
      (t[82] = $),
      (t[83] = it));
  let at;
  t[84] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((at = (0, K.jsx)(l, {
        id: `codex.space.creation.invitePeople`,
        defaultMessage: `Invite people`,
        description: `Disclosure button that reveals invitation controls while creating a Space`,
      })),
      (t[84] = at))
    : (at = t[84]);
  let ot;
  t[85] !== j || t[86] !== g || t[87] !== O || t[88] !== $ || t[89] !== it
    ? ((ot = (0, K.jsx)(s, {
        children: (0, K.jsxs)(E, {
          className: `self-start`,
          "aria-controls": g,
          "aria-expanded": j,
          color: `secondary`,
          variant: `transparent`,
          size: `sm`,
          disabled: O,
          type: `button`,
          onClick: $,
          children: [it, at],
        }),
      })),
      (t[85] = j),
      (t[86] = g),
      (t[87] = O),
      (t[88] = $),
      (t[89] = it),
      (t[90] = ot))
    : (ot = t[90]);
  let st;
  t[91] !== h ||
  t[92] !== y ||
  t[93] !== F ||
  t[94] !== f ||
  t[95] !== d ||
  t[96] !== j ||
  t[97] !== g ||
  t[98] !== M ||
  t[99] !== O ||
  t[100] !== m ||
  t[101] !== Oe ||
  t[102] !== k ||
  t[103] !== P ||
  t[104] !== ve ||
  t[105] !== C ||
  t[106] !== Te ||
  t[107] !== Ce
    ? ((st =
        j &&
        (0, K.jsxs)(`div`, {
          id: g,
          children: [
            (0, K.jsxs)(s, {
              className: `mb-1 gap-2`,
              spacing: `large`,
              children: [
                m && y != null && C != null
                  ? (0, K.jsx)(Ie, {
                      ariaDescribedBy: h,
                      accountId: y,
                      currentPrincipalId: C.split(`__`)[0],
                      currentEmail: f ?? void 0,
                      isWorkspace: !1,
                      canSearchMembers: !1,
                      allowGroups: !1,
                      disabled: O || !F,
                      existingPrincipalKeys: new Set(),
                      existingEmails: new Set(),
                      query: k,
                      onQueryChange: ce,
                      selected: M,
                      onChange: (e) => N(e.map((e) => ({ ...e, roleId: P }))),
                      role: Re(P, `folder`),
                      allowedRoles: [`viewer`, `editor`],
                      onRoleChange: (e) => {
                        let t =
                          e === `viewer`
                            ? `role-library-folder-viewer`
                            : `role-library-folder-editor`;
                        (_e(t), N((e) => e.map((e) => ({ ...e, roleId: t }))));
                      },
                    })
                  : (0, K.jsx)(Fe, {
                      accountId: y,
                      ariaDescribedBy: h,
                      disabled: O || !F,
                      getTeamRecipient: (e) => ({
                        id: `group:${e.id}`,
                        label: e.name,
                        isValid: !0,
                        roleId: P,
                        recipient: {
                          recipient_type: `principal`,
                          principal_type: `group`,
                          principal_id: e.id,
                        },
                      }),
                      isLoading: Ce,
                      searchFailed: Te,
                      loadingLabel: d.formatMessage({
                        id: `codex.space.creation.searchingRecipients`,
                        defaultMessage: `Searching for people or teams`,
                        description: `Status while searching for recipients to invite when creating a Space`,
                      }),
                      emptyMessage: (0, K.jsx)(l, {
                        id: `codex.space.creation.noRecipients`,
                        defaultMessage: `No matching people or teams`,
                        description: `Empty result in the people and Teams search when creating a Space`,
                      }),
                      query: k,
                      options: Oe,
                      placeholder: {
                        people: d.formatMessage({
                          id: `codex.space.creation.peoplePlaceholder`,
                          defaultMessage: `People`,
                          description: `Placeholder and accessible label for the person invitation search when creating a Space without Team discovery`,
                        }),
                        peopleAndTeams: d.formatMessage({
                          id: `codex.space.creation.peopleAndTeamsPlaceholder`,
                          defaultMessage: `People or teams`,
                          description: `Placeholder and accessible label for the people and Teams invitation search when creating a Space`,
                        }),
                      },
                      getRemoveLabel: (e) =>
                        d.formatMessage(
                          {
                            id: `shareDialog.removeInvitee`,
                            defaultMessage: `Remove {name} from the invitation`,
                            description: `Accessible label for removing a selected person or group from a sharing invitation; name is the recipient's display name`,
                          },
                          { name: e.label },
                        ),
                      selectedOptions: M,
                      selectionDisplay: `external`,
                      trailingContent: (0, K.jsx)(je, {
                        disabled: O || !F,
                        options: qe,
                        value: P,
                        variant: `inline`,
                        renderLabel: He,
                        onChange: _e,
                      }),
                      onQueryChange: ce,
                      onChange: N,
                    }),
                (0, K.jsx)(`p`, {
                  id: h,
                  className: `text-xs text-secondary select-none`,
                  children: (0, K.jsx)(l, {
                    id: `codex.space.driveSharing.subtitle`,
                    defaultMessage: `Access applies to every page in this space`,
                    description: `Explanation in the Space sharing dialog that collaborators inherit access to all its Pages. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  }),
                }),
                !F &&
                  (0, K.jsx)(`p`, {
                    className: `text-sm text-secondary`,
                    role: `status`,
                    children:
                      ve === `loading`
                        ? (0, K.jsx)(l, {
                            id: `codex.space.creation.loadingInvitations`,
                            defaultMessage: `Loading invitation options…`,
                            description: `Status while checking whether people and Teams can be invited to a new Space`,
                          })
                        : (0, K.jsx)(l, {
                            id: `codex.space.creation.invitationsUnavailable`,
                            defaultMessage: `Invitations are unavailable right now. You can create the space and share it later`,
                            description: `Shown when invitation permissions cannot be loaded or the account does not support sharing; creation without invitations is still available. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                          }),
                  }),
              ],
            }),
            !m &&
              M.length > 0 &&
              (0, K.jsx)(ye, {
                variant: `selection`,
                title: (0, K.jsx)(l, {
                  id: `codex.space.creation.invitedRecipients`,
                  defaultMessage: `People and teams`,
                  description: `Heading above people and Teams selected for invitation to a new Space`,
                }),
                children: (0, K.jsx)(ke, {
                  entries: M.map((e) => ({
                    id: e.id,
                    label: e.label,
                    isTeam:
                      e.recipient.recipient_type === `principal` &&
                      e.recipient.principal_type === `group`,
                    row: (0, K.jsx)(xe, {
                      label: e.label,
                      avatar: e.avatar,
                      secondaryLabel: e.secondaryLabel,
                      trailingContent: (0, K.jsx)(je, {
                        disabled: O,
                        options: qe,
                        value: e.roleId,
                        variant: `inline`,
                        renderLabel: Ve,
                        onChange: (t) =>
                          N((n) =>
                            n.map((n) =>
                              n.id === e.id ? { ...n, roleId: t } : n,
                            ),
                          ),
                        removeLabel: (0, K.jsx)(l, {
                          id: `codex.space.creation.removeInvitation`,
                          defaultMessage: `Remove invitation`,
                          description: `Menu action that removes a selected person or Team before creating the Space`,
                        }),
                        onRemoveAccess: () =>
                          N((t) => t.filter((t) => t.id !== e.id)),
                      }),
                    }),
                  })),
                }),
              }),
          ],
        })),
      (t[91] = h),
      (t[92] = y),
      (t[93] = F),
      (t[94] = f),
      (t[95] = d),
      (t[96] = j),
      (t[97] = g),
      (t[98] = M),
      (t[99] = O),
      (t[100] = m),
      (t[101] = Oe),
      (t[102] = k),
      (t[103] = P),
      (t[104] = ve),
      (t[105] = C),
      (t[106] = Te),
      (t[107] = Ce),
      (t[108] = st))
    : (st = t[108]);
  let ct;
  t[109] !== I ||
  t[110] !== U ||
  t[111] !== W ||
  t[112] !== rt ||
  t[113] !== ot ||
  t[114] !== st ||
  t[115] !== Ne
    ? ((ct = (0, K.jsxs)(Se, {
        isDismissalDisabled: Ne,
        onRequestClose: I,
        title: L,
        footer: U,
        onSubmit: W,
        children: [rt, ot, st],
      })),
      (t[109] = I),
      (t[110] = U),
      (t[111] = W),
      (t[112] = rt),
      (t[113] = ot),
      (t[114] = st),
      (t[115] = Ne),
      (t[116] = ct))
    : (ct = t[116]);
  let lt;
  t[117] !== ae || t[118] !== o
    ? ((lt = (0, K.jsx)(Be, {
        returnFocusRef: _,
        open: ae,
        onOpenChange: se,
        onDiscard: o,
      })),
      (t[117] = ae),
      (t[118] = o),
      (t[119] = lt))
    : (lt = t[119]);
  let ut;
  return (
    t[120] !== o || t[121] !== c || t[122] !== ct || t[123] !== lt
      ? ((ut = (0, K.jsxs)(we, {
          onClose: o,
          onCloseAutoFocus: c,
          children: [ct, lt],
        })),
        (t[120] = o),
        (t[121] = c),
        (t[122] = ct),
        (t[123] = lt),
        (t[124] = ut))
      : (ut = t[124]),
    ut
  );
}
function Ve(e) {
  return (0, K.jsx)(L, { permission: Re(e, `folder`) });
}
function He(e) {
  return (0, K.jsx)(L, { permission: Re(e, `folder`) });
}
function Ue(e) {
  let { recipient: t, label: n, secondaryLabel: r, roleId: i } = e;
  return { recipient: t, label: n, secondaryLabel: r, roleId: i };
}
function We(e) {
  return !e.isValid;
}
function Ge(e) {
  return !e.isValid;
}
var Ke, G, K, qe;
function q() {
  return (q = e(() => {
    ((Ke = se()),
      ae(),
      Te(),
      B(),
      T(),
      (G = x()),
      u(),
      re(),
      f(),
      v(),
      ce(),
      ve(),
      z(),
      I(),
      Ne(),
      pe(),
      j(),
      P(),
      De(),
      o(),
      Oe(),
      be(),
      Ce(),
      _e(),
      Le(),
      Me(),
      R(),
      M(),
      U(),
      (K = w()),
      (qe = [
        { value: `role-library-folder-editor` },
        { value: `role-library-folder-viewer` },
      ]));
  }))();
}
function Je(e) {
  let t = (0, Ye.c)(17),
    { onClose: n, onCloseAutoFocus: i } = e,
    o = ne(r),
    s = D(),
    c = O(),
    l = A(de),
    u = A(te),
    d = A(ie),
    f = A(a);
  if (l == null) return null;
  let p = `${u}:${l}:${d}`,
    m;
  t[0] === o
    ? (m = t[1])
    : ((m = (e, t, n) =>
        o.get(F).mutateAsync({
          requestBody: { name: e },
          signal: t,
          localPageId: n,
        })),
      (t[0] = o),
      (t[1] = m));
  let h;
  t[2] !== l ||
  t[3] !== f ||
  t[4] !== c ||
  t[5] !== s ||
  t[6] !== n ||
  t[7] !== o
    ? ((h = (e) => {
        (n(`create`),
          f
            ? s(`/spaces/new?creation=${encodeURIComponent(e)}`, {
                replace: c.pathname === `/spaces/new`,
                state: { sidebarArea: `space`, spaceSidebarAccountId: l },
              })
            : ue(o, s, c, l, e));
      }),
      (t[2] = l),
      (t[3] = f),
      (t[4] = c),
      (t[5] = s),
      (t[6] = n),
      (t[7] = o),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === n ? (g = t[10]) : ((g = () => n(`cancel`)), (t[9] = n), (t[10] = g));
  let _;
  return (
    t[11] !== i || t[12] !== p || t[13] !== m || t[14] !== h || t[15] !== g
      ? ((_ = (0, Xe.jsx)(
          W,
          { onCloseAutoFocus: i, createSpace: m, onStarted: h, onClose: g },
          p,
        )),
        (t[11] = i),
        (t[12] = p),
        (t[13] = m),
        (t[14] = h),
        (t[15] = g),
        (t[16] = _))
      : (_ = t[16]),
    _
  );
}
var Ye, Xe;
function J() {
  return (J = e(() => {
    ((Ye = se()), T(), _(), re(), o(), h(), N(), j(), q(), (Xe = w()));
  }))();
}
export { J as n, Je as t };
//# sourceMappingURL=new-space-dialog-8310b8e4eb98.js.map
