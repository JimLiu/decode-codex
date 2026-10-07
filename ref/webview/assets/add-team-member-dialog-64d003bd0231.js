import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as n,
  C5 as ee,
  CD as te,
  Din as r,
  ED as i,
  Ejt as a,
  GJt as ne,
  KJt as o,
  KS as re,
  ME as ie,
  Nin as s,
  Oin as c,
  PE as ae,
  Q3 as oe,
  QMt as l,
  RD as se,
  Rin as ce,
  YS as u,
  _7t as le,
  cfn as d,
  eln as f,
  f7t as p,
  kAt as m,
  kjt as ue,
  m7t as de,
  qS as fe,
  sfn as h,
  vtt as g,
} from "./app-shared-122c56612a72.js";
import {
  GR as _,
  WR as pe,
  Yln as v,
  _Et as y,
  gEt as me,
  qln as he,
} from "./app-initial-69cd8dbddec5.js";
import { n as b, t as x } from "./profile-avatar-b44e1907dc25.js";
import { a as ge, r as S } from "./use-workspace-users-ee9dc4da333e.js";
import { n as C, r as _e } from "./dialog-utils-21c4d759328d.js";
import { i as w, r as ve } from "./team-dialogs-2232421f0684.js";
var T, ye;
function E() {
  return (E = e(() => {
    (d(),
      (T = f()),
      (ye = (e) =>
        (0, T.jsx)(`svg`, {
          width: 21,
          height: 21,
          viewBox: `0 0 21 21`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, T.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M10.4 2.63049C14.7714 2.63049 18.3151 6.1742 18.3151 10.5455C18.3151 14.9169 14.7714 18.4606 10.4 18.4606C6.02869 18.4606 2.48499 14.9169 2.48499 10.5455C2.48499 6.1742 6.02869 2.63049 10.4 2.63049ZM10.4 13.0455C8.52826 13.0455 6.84344 13.846 5.66858 15.1227C6.86576 16.36 8.54237 17.1305 10.4 17.1305C12.2574 17.1305 13.9333 16.3597 15.1305 15.1227C13.9557 13.8461 12.2716 13.0457 10.4 13.0455ZM10.4 6.37854C9.01942 6.37854 7.9002 7.49798 7.90002 8.87854C7.90002 10.2593 9.01931 11.3785 10.4 11.3785C11.7807 11.3785 12.9 10.2592 12.9 8.87854C12.8998 7.49799 11.7806 6.37855 10.4 6.37854Z`,
            fill: `currentColor`,
          }),
        })));
  }))();
}
function D(e) {
  return `${e.principal_type}:${e.principal_id}`;
}
function O(e, t) {
  if (!(e instanceof ue)) return k.mutationError;
  switch (e.status) {
    case 403:
      return k.permissionError;
    case 404:
      return k.memberNotFound;
    case 409:
      return t === `transfer`
        ? k.transferError
        : t === `add`
          ? k.alreadyMember
          : k.ownerRemoveForbidden;
    case 422:
      return k.invalidMember;
    default:
      return k.mutationError;
  }
}
var k;
function A() {
  return (A = e(() => {
    (c(),
      a(),
      (k = r({
        members: {
          id: `settings.teams.members.title`,
          defaultMessage: `Members`,
          description: `Heading for a workspace team's membership settings`,
        },
        addMember: {
          id: `settings.teams.members.add`,
          defaultMessage: `Add members`,
          description: `Action that adds existing workspace users to a team`,
        },
        batchLimit: {
          id: `settings.teams.members.batchLimit`,
          defaultMessage: `You can add up to 100 members at once`,
          description: `Validation error in the team member dialog when more than 100 people are selected for one batch`,
        },
        refreshMembersError: {
          id: `settings.teams.members.refreshError`,
          defaultMessage: `Unable to refresh team members. Close and reopen this dialog to try again`,
          description: `Error in the add-team-members dialog when current membership cannot be loaded, preventing retries from adding people who are already members`,
        },
        removeMember: {
          id: `settings.teams.members.remove`,
          defaultMessage: `Remove member`,
          description: `Action that removes a user from a workspace team`,
        },
        transferOwnership: {
          id: `settings.teams.members.transferOwnership`,
          defaultMessage: `Transfer ownership`,
          description: `Menu item and confirmation button in team membership settings. Transfers ownership of the team to the selected member, making the current owner a regular member. Keep this action label short.`,
        },
        transferError: {
          id: `settings.teams.members.transferOwnership.error`,
          defaultMessage: `Couldn’t transfer ownership. Please try again.`,
          description: `Error in the team ownership transfer confirmation dialog when the server rejects the transfer because of a conflict. The current owner can retry the action.`,
        },
        user: {
          id: `settings.teams.members.principal.user`,
          defaultMessage: `Person`,
          description: `Label identifying an individual workspace user in team membership settings`,
        },
        permissionError: {
          id: `settings.teams.members.permissionError`,
          defaultMessage: `You don't have permission to make this membership change`,
          description: `Error shown when the server denies a team membership change because the current user lacks the required team permission`,
        },
        ownerLeaveForbidden: {
          id: `settings.teams.members.ownerLeaveForbidden`,
          defaultMessage: `Owners can’t leave while other members remain`,
          description: `Tooltip and validation error explaining why a team owner cannot leave while other people are still members`,
        },
        ownerRemoveForbidden: {
          id: `settings.teams.members.ownerRemoveForbidden`,
          defaultMessage: `The team owner can’t be removed`,
          description: `Tooltip and error explaining why someone cannot remove the owner from a team`,
        },
        alreadyMember: {
          id: `settings.teams.members.alreadyMember`,
          defaultMessage: `This person is already a team member`,
          description: `Explains why an existing team member cannot be added a second time`,
        },
        invalidMember: {
          id: `settings.teams.members.invalidMember`,
          defaultMessage: `Check the member details`,
          description: `Error shown when the team membership API rejects the supplied user details`,
        },
        memberNotFound: {
          id: `settings.teams.members.memberNotFound`,
          defaultMessage: `The team or person could not be found`,
          description: `Error shown when the team membership API cannot find the team, user, or membership being changed`,
        },
        mutationError: {
          id: `settings.teams.members.mutationError`,
          defaultMessage: `Unable to update team membership`,
          description: `Error shown when adding or removing a workspace team member, or transferring team ownership, fails`,
        },
        searchTarget: {
          id: `settings.teams.members.searchTarget`,
          defaultMessage: `Name or email`,
          description: `Label and placeholder for the team member picker, which searches workspace people by name or email`,
        },
        searchingDirectory: {
          id: `settings.teams.members.searchingDirectory`,
          defaultMessage: `Searching the workspace directory…`,
          description: `Accessible loading label while searching for a workspace person to add to a team`,
        },
      })));
  }))();
}
function be(e) {
  let t = new URL(
    `https://chatgpt.com/settings/teams/${encodeURIComponent(e)}`,
  );
  return (t.searchParams.set(`join`, `true`), t.toString());
}
var j;
function M() {
  return (M = e(() => {
    (c(),
      (j = r({
        copy: {
          id: `settings.teams.members.copyJoinLink`,
          defaultMessage: `Copy link`,
          description: `Action that copies a link allowing workspace members to join this team`,
        },
        copied: {
          id: `settings.teams.members.joinLinkCopied`,
          defaultMessage: `Link copied`,
          description: `Confirmation after copying a team join link`,
        },
      })));
  }))();
}
function xe(e) {
  let t = (0, Me.c)(71),
    {
      accountId: r,
      teamId: i,
      onClose: a,
      onContinue: o,
      initialCopyFailed: c,
    } = e,
    ae = c !== void 0 && c,
    l = de(ne),
    u = ce(),
    d = le(n, `1661721647`),
    [f, p] = (0, P.useState)(``),
    [m, ue] = (0, P.useState)(ae ? `failed` : `idle`),
    h;
  t[0] === i ? (h = t[1]) : ((h = be(i)), (t[0] = i), (t[1] = h));
  let g = h,
    _;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = []), (t[2] = _))
    : (_ = t[2]);
  let [v, y] = (0, P.useState)(_),
    b;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (t[3] = b))
    : (b = t[3]);
  let [x, S] = (0, P.useState)(b),
    [C, _e] = (0, P.useState)(null),
    w = !d,
    T;
  t[4] === w
    ? (T = t[5])
    : ((T = { includeProfilePhotos: w }), (t[4] = w), (t[5] = T));
  let { data: E, error: D, isFetching: O } = ge(f, T),
    A;
  t[6] !== r || t[7] !== i
    ? ((A = { accountId: r, teamId: i }), (t[6] = r), (t[7] = i), (t[8] = A))
    : (A = t[8]);
  let { data: M, error: xe } = le(se, A),
    I;
  t[9] === M
    ? (I = t[10])
    : ((I = new Set(M?.map(je))), (t[9] = M), (t[10] = I));
  let L = I,
    R;
  t[11] === M
    ? (R = t[12])
    : ((R = new Set(M?.map(Ae))), (t[11] = M), (t[12] = R));
  let z = R,
    B,
    V;
  if (t[13] !== z || t[14] !== L || t[15] !== v) {
    let e;
    (t[18] !== z || t[19] !== L
      ? ((e = (e) => {
          let { target: t } = e;
          return `principalId` in t ? !L.has(t.principalId) : !z.has(t.email);
        }),
        (t[18] = z),
        (t[19] = L),
        (t[20] = e))
      : (e = t[20]),
      (B = v.filter(e)),
      (V = new Set(B.map(ke))),
      (t[13] = z),
      (t[14] = L),
      (t[15] = v),
      (t[16] = B),
      (t[17] = V));
  } else ((B = t[16]), (V = t[17]));
  let H = V,
    U;
  xe == null
    ? B.length > 100 && (U = k.batchLimit)
    : (U = k.refreshMembersError);
  let W;
  if (
    t[21] !== u ||
    t[22] !== L ||
    t[23] !== f ||
    t[24] !== H ||
    t[25] !== E ||
    t[26] !== D
  ) {
    let e = f.trim(),
      n;
    (t[28] !== L || t[29] !== H
      ? ((n = (e) =>
          !L.has(e.id) &&
          !H.has(`user:${e.id}`) &&
          !H.has(`email:${e.email?.trim().toLowerCase()}`)),
        (t[28] = L),
        (t[29] = H),
        (t[30] = n))
      : (n = t[30]),
      (W = (D == null ? (E ?? []) : []).filter(n).map(Oe)),
      W.length === 0 &&
        e !== `` &&
        !e.includes(`@`) &&
        !H.has(`user:${e}`) &&
        !L.has(e) &&
        W.push({
          id: `user:${e}`,
          Icon: ye,
          chipLabel: e,
          label: u.formatMessage(
            {
              id: `settings.teams.members.useExactUserId`,
              defaultMessage: `Use exact user ID: {id}`,
              description: `Explicit choice to add the typed authentication user ID instead of choosing a workspace directory result`,
            },
            { id: e },
          ),
          secondaryLabel: u.formatMessage({
            id: `settings.teams.members.userIdHint`,
            defaultMessage: `Use the user's authentication ID, not their email address or account-user ID`,
            description: `Explains which kind of user identifier is required by the workspace team membership API`,
          }),
          target: { principalId: e },
        }),
      (t[21] = u),
      (t[22] = L),
      (t[23] = f),
      (t[24] = H),
      (t[25] = E),
      (t[26] = D),
      (t[27] = W));
  } else W = t[27];
  let G, K;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, F.jsx)(s, { ...k.addMember })),
      (K = (0, F.jsx)(s, {
        id: `settings.teams.members.addDescription`,
        defaultMessage: `Add people from your workspace`,
        description: `Description of the dialog for adding existing workspace members to a team`,
      })),
      (t[31] = G),
      (t[32] = K))
    : ((G = t[31]), (K = t[32]));
  let q;
  t[33] === B.length
    ? (q = t[34])
    : ((q = (0, F.jsx)(s, {
        id: `settings.teams.members.addSelected`,
        defaultMessage: `{count, plural, =0 {Add members} one {Add member} other {Add # members}}`,
        description: `Button to add the selected number of workspace members to the team`,
        values: { count: B.length },
      })),
      (t[33] = B.length),
      (t[34] = q));
  let J;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = {
        onOpenAutoFocus: (e) => {
          e.currentTarget instanceof HTMLElement && _e(e.currentTarget);
        },
      }),
      (t[35] = J))
    : (J = t[35]);
  let Y;
  t[36] !== m || t[37] !== g || t[38] !== o
    ? ((Y =
        o == null
          ? (e) =>
              (0, F.jsxs)(ie, {
                className: `me-auto`,
                color: `secondary`,
                type: `button`,
                disabled: e,
                onClick: () => {
                  me(g).then((e) => {
                    ue(e ? `copied` : `failed`);
                  });
                },
                children: [
                  m === `copied` ? (0, F.jsx)(oe, {}) : (0, F.jsx)(ee, {}),
                  m === `copied`
                    ? (0, F.jsx)(s, { ...j.copied })
                    : (0, F.jsx)(s, { ...j.copy }),
                ],
              })
          : void 0),
      (t[36] = m),
      (t[37] = g),
      (t[38] = o),
      (t[39] = Y))
    : (Y = t[39]);
  let X;
  t[40] !== a || t[41] !== o
    ? ((X = (e) => {
        if (e?.unmatchedEmails != null) {
          S(e.unmatchedEmails);
          return;
        }
        (o ?? a)();
      }),
      (t[40] = a),
      (t[41] = o),
      (t[42] = X))
    : (X = t[42]);
  let Z;
  t[43] !== r ||
  t[44] !== M ||
  t[45] !== l ||
  t[46] !== B ||
  t[47] !== i ||
  t[48] !== U
    ? ((Z =
        B.length > 0 && M != null && U == null
          ? () => (
              S([]),
              l
                .get(te, { accountId: r, teamId: i })
                .mutateAsync({ action: `add`, members: B.map(Ee) })
            )
          : void 0),
      (t[43] = r),
      (t[44] = M),
      (t[45] = l),
      (t[46] = B),
      (t[47] = i),
      (t[48] = U),
      (t[49] = Z))
    : (Z = t[49]);
  let Q;
  t[50] !== m ||
  t[51] !== u ||
  t[52] !== O ||
  t[53] !== g ||
  t[54] !== W ||
  t[55] !== C ||
  t[56] !== f ||
  t[57] !== B ||
  t[58] !== x ||
  t[59] !== E ||
  t[60] !== D
    ? ((Q = (e) =>
        (0, F.jsx)(re, {
          children: (0, F.jsxs)(fe, {
            children: [
              (0, F.jsx)(pe, {
                ariaLabel: u.formatMessage(k.searchTarget),
                disabled: e,
                emptyMessage:
                  D == null
                    ? (0, F.jsx)(s, {
                        id: `settings.teams.members.noDirectoryResults`,
                        defaultMessage: `No matching workspace members`,
                        description: `Empty result for the workspace user search used to add team membership`,
                      })
                    : (0, F.jsx)(s, {
                        id: `settings.teams.members.directoryError`,
                        defaultMessage: `Unable to search your workspace`,
                        description: `Error shown when the team member picker cannot search the workspace directory`,
                      }),
                loadingLabel: u.formatMessage(k.searchingDirectory),
                loadingSize: `compact`,
                getRemoveLabel: (e) =>
                  u.formatMessage(
                    {
                      id: `settings.teams.members.clearSelection`,
                      defaultMessage: `Remove {name}`,
                      description: `Accessible label for clearing the selected user from the add-team-member dialog`,
                    },
                    { name: e.chipLabel ?? e.label },
                  ),
                onQueryChange: p,
                onPaste: (e) => {
                  let t = e.clipboardData
                    .getData(`text`)
                    .trim()
                    .toLowerCase()
                    .split(/[,;\s]+/u)
                    .filter(Te);
                  t.some(we) &&
                    (e.preventDefault(),
                    S([]),
                    p(``),
                    y((e) => (0, N.default)([...e, ...t.map(Ce)], Se)));
                },
                onRemoveOption: (e) => {
                  (S([]), y((t) => t.filter((t) => t.id !== e.id)));
                },
                onSelectOption: (e) => {
                  (S([]), y((t) => (0, N.default)([...t, e], `id`)));
                },
                options: O || (E == null && D == null) ? void 0 : W,
                placeholder: u.formatMessage(k.searchTarget),
                portalContainer: C,
                query: f,
                selectedOptions: B,
              }),
              (0, F.jsx)(`div`, {
                className: `text-xs text-secondary select-none`,
                children: (0, F.jsx)(s, {
                  id: `settings.teams.members.pasteHint`,
                  defaultMessage: `You can paste multiple email addresses`,
                  description: `Hint below the team member picker explaining that a list of email addresses can be pasted at once`,
                }),
              }),
              x.length > 0
                ? (0, F.jsx)(`div`, {
                    className: `text-sm text-danger`,
                    role: `alert`,
                    children: (0, F.jsx)(s, {
                      id: `settings.teams.members.unmatchedEmails`,
                      defaultMessage: `Not in your workspace: {emails}`,
                      description: `Error in the team member dialog listing pasted email addresses that do not exactly match any workspace user; no members have been added`,
                      values: { emails: x.join(`, `) },
                    }),
                  })
                : null,
              m === `failed`
                ? (0, F.jsx)(he, {
                    readOnly: !0,
                    value: g,
                    "aria-label": u.formatMessage({
                      id: `settings.teams.members.joinLink`,
                      defaultMessage: `Team join link`,
                      description: `Label for the manually copyable team join URL shown when automatic copying fails`,
                    }),
                  })
                : null,
            ],
          }),
        })),
      (t[50] = m),
      (t[51] = u),
      (t[52] = O),
      (t[53] = g),
      (t[54] = W),
      (t[55] = C),
      (t[56] = f),
      (t[57] = B),
      (t[58] = x),
      (t[59] = E),
      (t[60] = D),
      (t[61] = Q))
    : (Q = t[61]);
  let $;
  return (
    t[62] !== a ||
    t[63] !== o ||
    t[64] !== q ||
    t[65] !== Y ||
    t[66] !== X ||
    t[67] !== Z ||
    t[68] !== Q ||
    t[69] !== U
      ? (($ = (0, F.jsx)(ve, {
          title: G,
          description: K,
          submitLabel: q,
          contentOverflow: `visible`,
          contentProps: J,
          getErrorMessage: De,
          validationError: U,
          onClose: a,
          onSkip: o,
          secondaryAction: Y,
          onSuccess: X,
          onSubmit: Z,
          children: Q,
        })),
        (t[62] = a),
        (t[63] = o),
        (t[64] = q),
        (t[65] = Y),
        (t[66] = X),
        (t[67] = Z),
        (t[68] = Q),
        (t[69] = U),
        (t[70] = $))
      : ($ = t[70]),
    $
  );
}
function Se(e) {
  return e.email ?? e.id;
}
function Ce(e) {
  return { id: `email:${e}`, label: e, email: e, target: { email: e } };
}
function we(e) {
  return e.includes(`@`);
}
function Te(e) {
  return e !== ``;
}
function Ee(e) {
  return e.target;
}
function De(e) {
  return O(e, `add`);
}
function Oe(e) {
  return {
    ...C(e),
    avatar: (0, F.jsx)(`span`, {
      className: `shrink-0 self-center`,
      children: (0, F.jsx)(x, {
        avatarUrl: `profile_picture_url` in e ? e.profile_picture_url : null,
        name: _e(e),
        size: `md`,
      }),
    }),
    id: `user:${e.id}`,
    email: e.email?.trim().toLowerCase(),
    target: { principalId: e.id },
  };
}
function ke(e) {
  return e.id;
}
function Ae(e) {
  return e.email?.trim().toLowerCase();
}
function je(e) {
  return e.principal_id;
}
var Me, N, P, F;
function I() {
  return (I = e(() => {
    ((Me = h()),
      (N = t(m(), 1)),
      p(),
      (P = d()),
      c(),
      b(),
      ae(),
      u(),
      g(),
      v(),
      E(),
      S(),
      o(),
      _(),
      y(),
      l(),
      A(),
      w(),
      M(),
      i(),
      (F = f()));
  }))();
}
export {
  j as a,
  A as c,
  M as i,
  k as l,
  I as n,
  O as o,
  be as r,
  D as s,
  xe as t,
};
//# sourceMappingURL=add-team-member-dialog-64d003bd0231.js.map
