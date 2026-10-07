import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as n,
  Hcn as r,
  Isn as i,
  Nin as a,
  Oin as o,
  Psn as s,
  Rin as c,
  S7 as l,
  Ucn as u,
  _7t as d,
  cfn as f,
  eln as p,
  f7t as m,
  fOt as h,
  iOt as g,
  kAt as _,
  kDt as v,
  kdn as y,
  sfn as b,
  udn as x,
  vtt as S,
} from "./app-shared-122c56612a72.js";
import {
  B0t as C,
  GR as w,
  V0t as T,
  WR as ee,
  bX as E,
  yX as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as O,
  r as k,
  t as A,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import { a as te, r as j } from "./use-workspace-users-ee9dc4da333e.js";
import { n as M, t as ne } from "./team-avatar-fef5b0ac6318.js";
import { t as re } from "./modal-permission-dropdown-954b1f549c6b.js";
import {
  n as ie,
  r as N,
  t as ae,
} from "./permission-dropdown-818e6d64545b.js";
import { f as oe, h as P } from "./model-a47df9af7c52.js";
var F, se, I, L, ce, R, le, z;
function ue() {
  return (ue = e(() => {
    ((F = `_Avatar_1yh1v_1`),
      (se = `_AvatarImageContainer_1yh1v_114`),
      (I = `_AvatarImage_1yh1v_114`),
      (L = `_AvatarInitial_1yh1v_146`),
      (ce = `_AvatarOverflowCount_1yh1v_151`),
      (R = `_AvatarOverflowCountSymbol_1yh1v_174`),
      (le = `_AvatarIcon_1yh1v_180`),
      (z = {
        Avatar: F,
        AvatarImageContainer: se,
        AvatarImage: I,
        AvatarInitial: L,
        AvatarOverflowCount: ce,
        AvatarOverflowCountSymbol: R,
        AvatarIcon: le,
      }));
  }))();
}
var B, V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (u(),
      (B = f()),
      s(),
      ue(),
      (V = f()),
      (H = p()),
      (U = [`blue`, `red`, `green`, `light-blue`, `yellow`, `gray`, `orange`]),
      (W = (e) => {
        let t = K(e.imageUrl);
        return (0, V.createElement)(G, { ...e, imageUrl: t, key: t });
      }),
      (G = (e) => {
        let {
            className: t,
            size: n,
            overflowCount: a,
            name: o,
            color: s = `secondary`,
            colorFrom: c,
            variant: l = `soft`,
            imageUrl: u,
            Icon: d,
            tooltipComponent: f,
            ...p
          } = e,
          [m, h] = (0, B.useState)(),
          g = !!(p.onPointerDown || p.onClick),
          _ = g ? `button` : `span`,
          v =
            c == null
              ? void 0
              : U[
                  c.split(``).reduce((e, t) => e + t.charCodeAt(0), 0) %
                    U.length
                ],
          y = (0, H.jsx)(_, {
            className: r(z.Avatar, t),
            style: i({
              "avatar-size": n,
              "avatar-background-color":
                v == null ? void 0 : `var(--color-avatar-${v})`,
              "avatar-text-color":
                v == null ? void 0 : `var(--color-avatar-foreground)`,
            }),
            role: g ? void 0 : `presentation`,
            "aria-label": g ? o : void 0,
            "data-color": s,
            "data-variant": l,
            type: g ? `button` : void 0,
            ...p,
            children:
              u && m !== `error`
                ? (0, H.jsx)(q, {
                    status: m,
                    url: u,
                    onError: () => h(`error`),
                    onLoad: () => h(`loaded`),
                  })
                : d
                  ? (0, H.jsx)(d, { className: z.AvatarIcon })
                  : a
                    ? (0, H.jsx)(J, { count: a })
                    : (0, H.jsx)(`span`, {
                        className: z.AvatarInitial,
                        children: o?.charAt(0).toUpperCase(),
                      }),
          });
        return !o || !f ? y : (0, H.jsx)(f, { content: o, children: y });
      }),
      (K = (e) => {
        if (e && !(e.includes(`gravatar.com`) && e.includes(`cdn.auth0.com`)))
          return e;
      }),
      (q = ({ url: e, status: t, onLoad: n, onError: r }) =>
        (0, H.jsx)(`span`, {
          className: z.AvatarImageContainer,
          children: (0, H.jsx)(`img`, {
            src: e,
            className: z.AvatarImage,
            "data-loaded": t === `loaded` ? `` : void 0,
            onLoad: n,
            onError: r,
            alt: ``,
            role: `presentation`,
          }),
        })),
      (J = ({ count: e }) => {
        let t = new Intl.NumberFormat(`en`, {
          notation: `compact`,
          compactDisplay: `short`,
          maximumFractionDigits: 0,
        })
          .format(e)
          .toLocaleLowerCase();
        return (0, H.jsxs)(`span`, {
          className: z.AvatarOverflowCount,
          "data-letter-count": t.length,
          children: [
            (0, H.jsx)(`span`, {
              className: z.AvatarOverflowCountSymbol,
              children: `+`,
            }),
            t,
          ],
        });
      }));
  }))();
}
function X() {
  return (X = e(() => {
    Y();
  }))();
}
function de(e, t, n) {
  let r = e.structure === `workspace`,
    i = h(e.plan_type),
    a =
      r &&
      (!i ||
        e.account_user_role === `account-owner` ||
        e.account_user_role === `account-admin` ||
        (!n &&
          t?.permissions?.includes(`chatgpt.workspace.member.role.view`) ===
            !0));
  return {
    isWorkspace: r,
    canSearchMembers: a,
    allowGroups: i && a,
    allowScimGroups:
      !n &&
      t?.beta_settings?.allow_scim_group_sharing_for_projects_and_gpts !== !1,
  };
}
function Z() {
  return (Z = e(() => {
    g();
  }))();
}
function fe(e) {
  let t = (0, ge.c)(25),
    {
      accountId: n,
      ariaDescribedBy: r,
      disabled: i,
      emptyMessage: a,
      getRemoveLabel: o,
      getTeamRecipient: s,
      isLoading: l,
      loadingLabel: u,
      options: f,
      placeholder: p,
      query: m,
      searchFailed: h,
      selectionDisplay: g,
      selectedOptions: _,
      trailingContent: y,
      onChange: b,
      onQueryChange: x,
    } = e,
    S = g === void 0 ? `input` : g,
    C = c(),
    [w, E] = (0, ve.useState)(null),
    { data: D } = T(),
    A = D?.accounts?.find((e) => e.id === n),
    te = d(k, n ?? ``),
    j = te && s != null,
    M;
  t[0] === j ? (M = t[1]) : ((M = { enabled: j }), (t[0] = j), (t[1] = M));
  let { data: re, isError: ie } = d(v, n ?? ``, M),
    N = te && s != null && A != null && de(A, re, ie).canSearchMembers,
    {
      data: ae,
      isError: oe,
      isLoading: P,
    } = d(O, n ?? ``, { enabled: N && !i }) ?? {},
    F;
  t[2] !== N || t[3] !== C || t[4] !== p?.people || t[5] !== p?.peopleAndTeams
    ? ((F = N
        ? (p?.peopleAndTeams ??
          C.formatMessage({
            id: `shareRecipientPicker.peopleAndTeamsLabel`,
            defaultMessage: `Add people or teams`,
            description: `Placeholder and accessible label for a sharing picker that can invite workspace people and teams`,
          }))
        : (p?.people ??
          C.formatMessage({
            id: `shareRecipientPicker.peopleLabel`,
            defaultMessage: `Add people`,
            description: `Placeholder and accessible label for a sharing picker that can invite people only because team discovery is unavailable`,
          }))),
      (t[2] = N),
      (t[3] = C),
      (t[4] = p?.people),
      (t[5] = p?.peopleAndTeams),
      (t[6] = F))
    : (F = t[6]);
  let se = F,
    I = m.trim().toLocaleLowerCase(),
    L;
  t[7] === _ ? (L = t[8]) : ((L = new Set(_.map(me))), (t[7] = _), (t[8] = L));
  let ce = L,
    R =
      N && !oe
        ? (ae ?? [])
            .filter((e) => e.name.toLocaleLowerCase().includes(I))
            .map((e) => ({
              ...s(e),
              avatar: (0, Q.jsx)(ne, { avatar: e.avatar, size: `small` }),
            }))
            .filter((e) => {
              let { id: t, accessStatus: n } = e;
              return (I !== `` || n == null) && !ce.has(t);
            })
        : [],
    le = new Set(R.map(pe)),
    z =
      I === ``
        ? []
        : (f ?? []).filter((e) => {
            let { id: t } = e;
            return !le.has(t) && !ce.has(t);
          }),
    ue =
      R.length === 0
        ? void 0
        : [
            ...(z.length === 0
              ? []
              : [
                  {
                    id: `directory`,
                    label: C.formatMessage({
                      id: `shareRecipientPicker.people`,
                      defaultMessage: `People`,
                      description: `Heading for people matching the workspace directory alongside Teams in the sharing recipient picker`,
                    }),
                    options: z.map(he),
                  },
                ]),
            {
              id: `teams`,
              label:
                I === ``
                  ? C.formatMessage({
                      id: `shareRecipientPicker.yourTeams`,
                      defaultMessage: `Your teams`,
                      description: `Heading for the user's Teams suggested in the empty Library, Page, or Space sharing recipient picker`,
                    })
                  : C.formatMessage({
                      id: `shareRecipientPicker.teams`,
                      defaultMessage: `Teams`,
                      description: `Heading for matching Teams in Library, Page, or Space sharing search results`,
                    }),
              options: R.map(he),
            },
          ],
    B = h && I !== ``,
    V = N && oe,
    H = B || V,
    U = (I !== `` && l) || (N && P),
    W = a;
  U ? (W = u) : (l || H) && (W = null);
  let G;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (e) => {
        E(e?.closest(`[role="dialog"]`) ?? null);
      }),
      (t[9] = G))
    : (G = t[9]);
  let K;
  t[10] !== _ || t[11] !== S
    ? ((K = S === `external` ? [] : _.map(he)),
      (t[10] = _),
      (t[11] = S),
      (t[12] = K))
    : (K = t[12]);
  let q;
  t[13] === o
    ? (q = t[14])
    : ((q = (e) => {
        let { recipient: t } = e;
        return o(t);
      }),
      (t[13] = o),
      (t[14] = q));
  let J, Y;
  t[15] !== b || t[16] !== _
    ? ((J = (e) => {
        let { recipient: t } = e;
        b((0, _e.default)([..._, t], `id`));
      }),
      (Y = (e) => {
        let { id: t } = e;
        b(_.filter((e) => e.id !== t));
      }),
      (t[15] = b),
      (t[16] = _),
      (t[17] = J),
      (t[18] = Y))
    : ((J = t[17]), (Y = t[18]));
  let X;
  t[19] !== u || t[20] !== U
    ? ((X = U
        ? (0, Q.jsx)(`span`, {
            className: `sr-only`,
            role: `status`,
            "aria-label": u,
            children: u,
          })
        : null),
      (t[19] = u),
      (t[20] = U),
      (t[21] = X))
    : (X = t[21]);
  let Z;
  return (
    t[22] !== X || t[23] !== y
      ? ((Z = (0, Q.jsxs)(Q.Fragment, { children: [X, y] })),
        (t[22] = X),
        (t[23] = y),
        (t[24] = Z))
      : (Z = t[24]),
    (0, Q.jsx)(`div`, {
      ref: G,
      className: `flex min-w-0 flex-1 flex-col gap-2`,
      children: (0, Q.jsx)(ee, {
        ariaLabel: se,
        ariaDescribedBy: r,
        searchStatus: { peopleError: B, teamsError: V },
        disabled: i,
        selectedOptions: K,
        getRemoveLabel: q,
        options: z.map(he),
        optionSections: ue,
        portalContainer: w,
        query: m,
        onQueryChange: x,
        showLoadingDropdown: !1,
        showSuggestionsOnFocus: N,
        onSelectOption: J,
        onRemoveOption: Y,
        placeholder: se,
        trailingContent: Z,
        emptyMessage: W,
      }),
    })
  );
}
function pe(e) {
  let { id: t } = e;
  return t;
}
function me(e) {
  let { id: t } = e;
  return t;
}
function he(e) {
  let t;
  return (
    e.accessStatus === `pending`
      ? (t = (0, Q.jsx)(a, {
          id: `shareRecipientPicker.invitationPending`,
          defaultMessage: `Invitation pending`,
          description: `Disabled sharing search result for a person or group with an invitation awaiting acceptance`,
        }))
      : e.accessStatus === `existing` &&
        (t = (0, Q.jsx)(a, {
          id: `shareRecipientPicker.alreadyHasAccess`,
          defaultMessage: `Already has access`,
          description: `Disabled sharing search result for an owner or existing person or group collaborator`,
        })),
    {
      id: e.id,
      label: e.label,
      secondaryLabel: e.secondaryLabel,
      avatar: (0, Q.jsx)(`span`, {
        "aria-hidden": `true`,
        children:
          e.avatar ??
          (e.Icon == null
            ? (0, Q.jsx)(D, {
                alt: ``,
                colorKey: e.colorKey,
                name: e.label,
                size: `sm`,
                src: null,
              })
            : (0, Q.jsx)(W, { name: e.label, colorFrom: e.id, Icon: e.Icon })),
      }),
      disabledReason: t,
      recipient: e,
    }
  );
}
var ge, _e, ve, Q;
function ye() {
  return (ye = e(() => {
    ((ge = b()),
      X(),
      (_e = t(_(), 1)),
      m(),
      (ve = f()),
      o(),
      A(),
      n(),
      C(),
      E(),
      w(),
      M(),
      Z(),
      (Q = p()));
  }))();
}
function be({ query: e, selected: t, currentEmail: n, existingEmails: r }) {
  let i = [...t],
    a = new Set([...r, n ?? ``].map((e) => e.trim().toLowerCase())),
    o = new Set(t.map((e) => e.id)),
    s = !1;
  for (let t of e.split(Ce)) {
    let e = t.trim().toLowerCase();
    if (e === ``) continue;
    let n = `email:${e}`;
    if (a.has(e) || o.has(n)) {
      s = !0;
      continue;
    }
    (o.add(n),
      i.push({
        id: n,
        label: e,
        recipient: { recipient_type: `email`, email: e },
        isValid: we.safeParse(e).success,
      }));
  }
  return { selected: i, rejectedExisting: s };
}
function xe(e, t, n) {
  return e.some(({ recipient: e, secondaryLabel: r }) =>
    e.recipient_type === `email`
      ? t.has(e.email.trim().toLowerCase())
      : n.has(`${e.principal_type ?? `user`}:${e.principal_id}`) ||
        (r != null && t.has(r.trim().toLowerCase())),
  );
}
function Se(e, t, n) {
  return {
    existingPrincipalKeys: new Set([
      P(e.owner.principal),
      P(e.viewer.principal),
      ...(t?.shares.flatMap((e) =>
        e.recipient.recipient_type === `principal`
          ? [
              `${e.recipient.principal_type ?? `user`}:${e.recipient.principal_id}`,
            ]
          : [],
      ) ?? []),
      ...(n?.collaborators.map(({ principal: e }) => P(e)) ?? []),
    ]),
    existingEmails: new Set(
      [
        e.owner.email,
        e.viewer.email,
        ...(t?.shares.map((e) =>
          e.recipient.recipient_type === `email`
            ? e.recipient.email
            : e.recipient_email,
        ) ?? []),
        ...(n?.collaborators.map(({ email: e }) => e) ?? []),
      ].flatMap((e) => (e == null ? [] : [e.trim().toLowerCase()])),
    ),
  };
}
var Ce, we;
function Te() {
  return (Te = e(() => {
    (x(), oe(), (Ce = /[\s,;]+/), (we = y()));
  }))();
}
function Ee(e) {
  let t = (0, Re.c)(5);
  if (e.isWorkspace && e.canSearchMembers) {
    let n = `${e.accountId}:${e.allowGroups}`,
      r;
    return (
      t[0] !== e || t[1] !== n
        ? ((r = (0, $.jsx)(De, { ...e }, n)),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r))
        : (r = t[2]),
      r
    );
  }
  let n;
  return (
    t[3] === e
      ? (n = t[4])
      : ((n = (0, $.jsx)(Me, { ...e })), (t[3] = e), (t[4] = n)),
    n
  );
}
function De(e) {
  let t = (0, Re.c)(30),
    {
      data: n,
      isFetching: r,
      isPending: i,
      isError: a,
    } = te(e.disabled ? `` : e.query),
    o = `user:${e.currentPrincipalId}`,
    s;
  t[0] !== e.existingPrincipalKeys || t[1] !== o
    ? ((s = new Set([...e.existingPrincipalKeys, o])),
      (t[0] = e.existingPrincipalKeys),
      (t[1] = o),
      (t[2] = s))
    : (s = t[2]);
  let c = s,
    l = e.currentEmail ?? ``,
    u;
  t[3] !== e.existingEmails || t[4] !== l
    ? ((u = new Set([...e.existingEmails, l].map(je))),
      (t[3] = e.existingEmails),
      (t[4] = l),
      (t[5] = u))
    : (u = t[5]);
  let d = u,
    f;
  t[6] === e.selected
    ? (f = t[7])
    : ((f = new Set(e.selected.map(Ae))), (t[6] = e.selected), (t[7] = f));
  let p = f,
    m;
  t[8] === e.selected
    ? (m = t[9])
    : ((m = new Set(e.selected.flatMap(ke))), (t[8] = e.selected), (t[9] = m));
  let h = m,
    g,
    _;
  if (
    t[10] !== d ||
    t[11] !== c ||
    t[12] !== e.shares?.shares ||
    t[13] !== h ||
    t[14] !== p ||
    t[15] !== n
  ) {
    let r = e.shares?.shares.filter(Oe);
    ((g = (e, t) => {
      let n;
      return (
        c.has(`group:${e}`) &&
          (n = r?.some(
            (t) =>
              t.recipient.recipient_type === `principal` &&
              t.recipient.principal_type === `group` &&
              t.recipient.principal_id === e,
          )
            ? `pending`
            : `existing`),
        {
          id: `group:${e}`,
          label: t,
          accessStatus: n,
          recipient: {
            recipient_type: `principal`,
            principal_type: `group`,
            principal_id: e,
          },
          isValid: !0,
        }
      );
    }),
      (_ = []));
    for (let e of n ?? []) {
      let t = `user:${e.account_user_id}`;
      if (p.has(t) || (e.email != null && h.has(e.email.trim().toLowerCase())))
        continue;
      let n;
      ((c.has(t) || (e.email != null && d.has(e.email.trim().toLowerCase()))) &&
        (n = r?.some((t) =>
          t.recipient.recipient_type === `principal`
            ? (t.recipient.principal_type ?? `user`) === `user` &&
              t.recipient.principal_id === e.account_user_id
            : t.recipient.email.trim().toLowerCase() ===
              e.email?.trim().toLowerCase(),
        )
          ? `pending`
          : `existing`),
        _.push({
          id: t,
          colorKey: e.account_user_id,
          label: e.name || e.email || e.account_user_id,
          secondaryLabel: e.email ?? void 0,
          accessStatus: n,
          recipient: {
            recipient_type: `principal`,
            principal_type: `user`,
            principal_id: e.account_user_id,
          },
          isValid: !0,
        }));
    }
    ((t[10] = d),
      (t[11] = c),
      (t[12] = e.shares?.shares),
      (t[13] = h),
      (t[14] = p),
      (t[15] = n),
      (t[16] = g),
      (t[17] = _));
  } else ((g = t[16]), (_ = t[17]));
  let v;
  t[18] === g
    ? (v = t[19])
    : ((v = (e) => g(e.id, e.name)), (t[18] = g), (t[19] = v));
  let y = i || r,
    b;
  t[20] !== e.query || t[21] !== h
    ? ((b = e.query.trim() !== `` && h.has(e.query.trim().toLowerCase())),
      (t[20] = e.query),
      (t[21] = h),
      (t[22] = b))
    : (b = t[22]);
  let x;
  return (
    t[23] !== _ ||
    t[24] !== e ||
    t[25] !== v ||
    t[26] !== y ||
    t[27] !== b ||
    t[28] !== a
      ? ((x = (0, $.jsx)(Me, {
          ...e,
          getTeamRecipient: v,
          options: _,
          isLoading: y,
          queryAlreadyAdded: b,
          searchFailed: a,
        })),
        (t[23] = _),
        (t[24] = e),
        (t[25] = v),
        (t[26] = y),
        (t[27] = b),
        (t[28] = a),
        (t[29] = x))
      : (x = t[29]),
    x
  );
}
function Oe(e) {
  return e.status === `pending`;
}
function ke(e) {
  return e.secondaryLabel == null
    ? []
    : [e.secondaryLabel.trim().toLowerCase()];
}
function Ae(e) {
  return e.id;
}
function je(e) {
  return e.trim().toLowerCase();
}
function Me(e) {
  let t = (0, Re.c)(31),
    {
      getTeamRecipient: n,
      options: r,
      queryAlreadyAdded: i,
      searchFailed: o,
      isLoading: s,
      ...l
    } = e,
    u = i !== void 0 && i,
    d = o !== void 0 && o,
    f = s !== void 0 && s,
    p = c(),
    m = (0, ze.useId)(),
    [h, g] = (0, ze.useState)(!1),
    _ = l.selected.some(Le),
    v = l.disabled || (l.isWorkspace && !l.canSearchMembers),
    y = (e) => {
      let t = be({
        query: e,
        selected: l.selected,
        currentEmail: l.currentEmail,
        existingEmails: l.existingEmails,
      });
      (l.onChange(t.selected), l.onQueryChange(``), g(t.rejectedExisting));
    },
    b = null;
  if (_) {
    let e;
    (t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(a, {
          id: `librarySharing.invite.invalidEmails`,
          defaultMessage: `Remove invalid email addresses before inviting`,
          description: `Inline error in the Library sharing dialog after invalid email addresses have become selected tokens; the user must remove those tokens before sending invitations`,
        })),
        (t[0] = e))
      : (e = t[0]),
      (b = e));
  } else if (h || u) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(a, {
          id: `librarySharing.invite.alreadyAdded`,
          defaultMessage: `This person already has access or is selected`,
          description: `Inline feedback in the Library sharing dialog when an entered email belongs to the owner, an existing collaborator, or an already selected invitee`,
        })),
        (t[1] = e))
      : (e = t[1]),
      (b = e));
  }
  let x =
      [l.ariaDescribedBy, b == null ? void 0 : m].filter(Ie).join(` `) ||
      void 0,
    S = null;
  l.selected.length > 0 &&
    l.role != null &&
    l.allowedRoles != null &&
    (S =
      l.allowedRoles.length > 1
        ? (0, $.jsx)(re, {
            indicatorVariant: `checkmark`,
            variant: `inline`,
            renderLabel: Fe,
            disabled: v,
            options: l.allowedRoles.map(Pe),
            value: l.role,
            onChange: l.onRoleChange,
          })
        : (0, $.jsx)(ie, { permission: l.role }));
  let C;
  t[2] === p
    ? (C = t[3])
    : ((C = p.formatMessage({
        id: `librarySharing.invite.personalPlaceholder`,
        defaultMessage: `Add emails`,
        description: `Placeholder and accessible label in the Library sharing recipient input for personal accounts; users can enter one or multiple email addresses`,
      })),
      (t[2] = p),
      (t[3] = C));
  let w = C,
    T;
  t[4] === p
    ? (T = t[5])
    : ((T = (e) =>
        p.formatMessage(
          {
            id: `librarySharing.invite.removeSelection`,
            defaultMessage: `Remove {name} from the invitation`,
            description: `Accessible label of a selected Library sharing recipient's remove button; name is the person's display name, group name, or email address`,
          },
          { name: e.label },
        )),
      (t[4] = p),
      (t[5] = T));
  let E = T,
    D;
  t[6] !== x ||
  t[7] !== y ||
  t[8] !== v ||
  t[9] !== w ||
  t[10] !== E ||
  t[11] !== n ||
  t[12] !== p ||
  t[13] !== _ ||
  t[14] !== f ||
  t[15] !== r ||
  t[16] !== l ||
  t[17] !== S ||
  t[18] !== d ||
  t[19] !== g
    ? ((D = l.isWorkspace
        ? (0, $.jsx)(fe, {
            accountId: l.accountId,
            getTeamRecipient: n,
            ariaDescribedBy: x,
            disabled: v,
            selectedOptions: l.selected,
            getRemoveLabel: E,
            options: r?.map(Ne),
            onChange: (e) => {
              (g(!1), l.onChange(e));
            },
            query: l.query,
            onQueryChange: (e) => {
              (g(!1), l.onQueryChange(e));
            },
            isLoading: f,
            searchFailed: d,
            loadingLabel: p.formatMessage({
              id: `librarySharing.invite.searching`,
              defaultMessage: `Searching workspace members`,
              description: `Accessible status while the Library sharing picker searches the current workspace for recipients`,
            }),
            emptyMessage: (0, $.jsx)(a, {
              id: `librarySharing.invite.noWorkspaceMatches`,
              defaultMessage: `No matching people or teams`,
              description: `Empty search result in the Library sharing dialog; only members and eligible groups of the current workspace can be invited`,
            }),
            trailingContent: S,
          })
        : (0, $.jsx)(ee, {
            selectedOptions: l.selected,
            showLoadingDropdown: !1,
            emptyMessage: null,
            onSelectOption: (e) => l.onChange([...l.selected, e]),
            getOptionError: (e) =>
              e.isValid
                ? void 0
                : p.formatMessage({
                    id: `librarySharing.invite.invalidEmail`,
                    defaultMessage: `Invalid email address`,
                    description: `Validation message attached to an invalid email token in the Library sharing dialog`,
                  }),
            getRemoveLabel: E,
            onRemoveOption: (e) => {
              (g(!1), l.onChange(l.selected.filter((t) => t.id !== e.id)));
            },
            trailingContent: S,
            ariaLabel: w,
            ariaDescribedBy: x,
            ariaInvalid: _ || void 0,
            disabled: v,
            placeholder: w,
            query: l.query,
            onBlur: (e) => {
              (e.relatedTarget instanceof Node &&
                e.currentTarget.parentElement?.parentElement?.contains(
                  e.relatedTarget,
                )) ||
                (l.query.trim() !== `` && y(l.query));
            },
            onKeyDown: (e) => {
              e.nativeEvent.isComposing ||
                e.metaKey ||
                e.ctrlKey ||
                e.altKey ||
                (l.query.trim() !== `` &&
                  [`Enter`, `Tab`, `,`, `;`, ` `].includes(e.key) &&
                  (e.key !== `Tab` && e.preventDefault(), y(l.query)));
            },
            onPaste: (e) => {
              e.preventDefault();
              let t = e.currentTarget;
              y(
                l.query.slice(0, t.selectionStart ?? l.query.length) +
                  e.clipboardData.getData(`text`) +
                  l.query.slice(t.selectionEnd ?? l.query.length),
              );
            },
            onQueryChange: (e) => {
              if ((g(!1), Ce.test(e))) {
                let t = e.split(Ce),
                  n = t.pop() ?? ``;
                (y(t.join(` `)), l.onQueryChange(n));
              } else l.onQueryChange(e);
            },
          })),
      (t[6] = x),
      (t[7] = y),
      (t[8] = v),
      (t[9] = w),
      (t[10] = E),
      (t[11] = n),
      (t[12] = p),
      (t[13] = _),
      (t[14] = f),
      (t[15] = r),
      (t[16] = l),
      (t[17] = S),
      (t[18] = d),
      (t[19] = g),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] !== b || t[22] !== m
    ? ((O =
        b == null
          ? null
          : (0, $.jsx)(`p`, {
              id: m,
              className: `text-sm text-danger`,
              role: `alert`,
              children: b,
            })),
      (t[21] = b),
      (t[22] = m),
      (t[23] = O))
    : (O = t[23]);
  let k;
  t[24] !== l.canSearchMembers || t[25] !== l.isWorkspace
    ? ((k =
        l.isWorkspace && !l.canSearchMembers
          ? (0, $.jsx)(`p`, {
              className: `text-sm text-codex-description`,
              children: (0, $.jsx)(a, {
                id: `librarySharing.invite.searchRestricted`,
                defaultMessage: `Your workspace doesn't allow searching for members`,
                description: `Explanation below the disabled recipient input in the Library sharing dialog when workspace policy prevents member search`,
              }),
            })
          : null),
      (t[24] = l.canSearchMembers),
      (t[25] = l.isWorkspace),
      (t[26] = k))
    : (k = t[26]);
  let A;
  return (
    t[27] !== D || t[28] !== O || t[29] !== k
      ? ((A = (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-2`,
          children: [D, O, k],
        })),
        (t[27] = D),
        (t[28] = O),
        (t[29] = k),
        (t[30] = A))
      : (A = t[30]),
    A
  );
}
function Ne(e) {
  return {
    ...e,
    Icon:
      e.recipient.recipient_type === `principal` &&
      e.recipient.principal_type === `group`
        ? l
        : void 0,
  };
}
function Pe(e) {
  return { value: e };
}
function Fe(e) {
  return (0, $.jsx)(ie, { permission: e });
}
function Ie(e) {
  return e != null;
}
function Le(e) {
  return !e.isValid;
}
var Re, ze, $;
function Be() {
  return (Be = e(() => {
    ((Re = b()),
      (ze = f()),
      o(),
      S(),
      j(),
      w(),
      ae(),
      ye(),
      N(),
      Te(),
      ($ = p()));
  }))();
}
export {
  xe as a,
  ye as c,
  X as d,
  W as f,
  Se as i,
  de as l,
  Be as n,
  Te as o,
  Y as p,
  be as r,
  fe as s,
  Ee as t,
  Z as u,
};
//# sourceMappingURL=recipient-picker-3a3675addd8b.js.map
