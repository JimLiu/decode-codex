import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A5 as t,
  ADt as n,
  BPt as r,
  Bvt as i,
  FE as a,
  GJt as ee,
  Gq as o,
  Gvt as s,
  IE as c,
  KJt as l,
  KS as te,
  ME as u,
  N3 as ne,
  Nin as d,
  Oin as f,
  PE as re,
  Rin as ie,
  Uq as p,
  YS as m,
  _7t as ae,
  cfn as h,
  eln as oe,
  f7t as g,
  m7t as se,
  q3 as ce,
  sfn as le,
  vtt as _,
  w5 as ue,
  y7t as de,
  zDt as fe,
  zPt as v,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as y,
  B0t as b,
  GR as x,
  WR as pe,
  Xwn as me,
  _Et as he,
  gEt as ge,
  j1t as _e,
  k1t as ve,
  nIt as ye,
  nz as be,
  q0t as xe,
  rz as S,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Se,
  t as Ce,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import {
  a as we,
  i as Te,
  r as C,
} from "./use-workspace-users-ee9dc4da333e.js";
import { n as w, t as Ee } from "./dialog-shell-a08fd04a0163.js";
import {
  a as T,
  i as De,
  o as E,
  r as Oe,
  s as ke,
} from "./policy-7a95f76d2f92.js";
import {
  a as D,
  c as O,
  d as k,
  i as Ae,
  n as A,
  o as je,
  p as Me,
  r as Ne,
  s as j,
  u as M,
} from "./state-e2a682c3e7b0.js";
import { a as N, o as P } from "./files-a18daeb5122b.js";
import {
  i as F,
  n as I,
  r as Pe,
  t as Fe,
} from "./access-section-8b19511c5199.js";
async function Ie(e, t) {
  if (t.id === `system_699a14cbc6e4819181b9a89478de1733`) return P(e);
  let n = e.get(k),
    i = e.get(fe).status === `allowed` && ke(t, `tpp`) ? `tpp` : `chat`;
  return n == null ||
    e.get(j) !== !0 ||
    T(t, e.get(D)) != null ||
    !ke(t, i) ||
    !Oe(t, e.get(O)) ||
    (!(
      t.enabled || e.query.getData(M, `installed`)?.some((e) => e.id === t.id)
    ) &&
      !(await Ne(e, t, !0))) ||
    e.get(k)?.accountId !== n.accountId ||
    e.get(k)?.userId !== n.userId
    ? !1
    : (ye(e, {
        codexAppMode: i === `tpp` ? `work` : `chat`,
        prefillChatGptSystemHints: [`reason`],
        prefillPrompt:
          o(`@${De(t)}`, ve(t.id, n)) +
          ` ` +
          e.get(r).formatMessage(
            {
              id: `browserSkills.tryPrompt`,
              defaultMessage: `I just added the “{name}” skill. Let's explore what it does with an example. Make up a realistic user prompt and then use the full Skill end to end.`,
              description: `Prompt prefilled when the user tries a skill in a new conversation`,
            },
            { name: De(t) },
          ),
      }),
      !0);
}
async function L(e, t) {
  let n = e.get(k);
  if (
    n == null ||
    e.get(j) !== !0 ||
    !t.sediment_id ||
    t.permissions?.can_export === !1
  )
    return;
  let r = await (
    await i.getResponse(`/hazelnuts/{hazelnut_id}/export`, {
      additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
      parameters: { path: { hazelnut_id: t.id } },
    })
  ).blob();
  e.get(k)?.accountId === n.accountId &&
    e.get(k)?.userId === n.userId &&
    me(r, `${t.name}.zip`);
}
async function R(e, t) {
  let n = e.get(k);
  if (
    n == null ||
    e.get(j) !== !0 ||
    !(
      t.permissions?.can_delete === !0 ||
      (n.userId != null && t.creator_id === n.userId)
    )
  )
    throw Error(`Skill deletion is unavailable`);
  await i.safeDelete(`/hazelnuts/{hazelnut_id}`, {
    additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
    parameters: { path: { hazelnut_id: t.id } },
  });
  let r = [`browser-skills`, n.accountId, n.userId];
  (await e.queryClient.cancelQueries({ queryKey: r }),
    e.queryClient.setQueriesData({ queryKey: [...r, `collection`] }, (e) =>
      e?.filter((e) => e.id !== t.id),
    ),
    e.queryClient.removeQueries({ queryKey: [...r, `detail`, t.id] }));
}
function z() {
  return (z = e(() => {
    (n(), s(), _e(), p(), y(), v(), N(), E(), A());
  }))();
}
function B(e) {
  let n = (0, He.c)(87),
    { skill: r, onClose: o } = e,
    s = se(ee),
    c = ie(),
    l = de(k),
    f = de(Me),
    { data: re } = xe(),
    { data: p, isError: m, refetch: h } = ae(je, r.id),
    { data: oe } = ae(Ae, r.id),
    g;
  n[0] !== p?.principals ||
  n[1] !== r.creator_id ||
  n[2] !== r.creator_name ||
  n[3] !== oe?.creator_name
    ? ((g =
        p?.principals.find(
          (e) => e.principal_type === `user` && e.principal_id === r.creator_id,
        )?.name ||
        oe?.creator_name ||
        r.creator_name),
      (n[0] = p?.principals),
      (n[1] = r.creator_id),
      (n[2] = r.creator_name),
      (n[3] = oe?.creator_name),
      (n[4] = g))
    : (g = n[4]);
  let le = g,
    [_, fe] = (0, V.useState)(``),
    v;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = []), (n[5] = v))
    : (v = n[5]);
  let [y, b] = (0, V.useState)(v),
    [x, me] = (0, V.useState)(!1),
    [he, _e] = (0, V.useState)(!1),
    [ve, ye] = (0, V.useState)(!1),
    [S, Ce] = (0, V.useState)(null),
    C = p?.workspace_access_state ?? `restricted`,
    w = f.individuals && r.permissions?.can_share === !0,
    T = f.workspace && r.permissions?.can_share_workspace === !0,
    E = f.enableWorkspace && r.permissions?.can_enable_share === !0,
    Oe = w && C === `restricted` ? _ : ``,
    { data: ke, isError: D } = we(Oe),
    { data: O, isError: A } = Te(Oe),
    { data: Ne, isError: M } =
      ae(Se, l?.accountId ?? ``, { enabled: w && C === `restricted` }) ?? {},
    N = re?.id === l?.accountId ? re?.name : void 0,
    P =
      ke == null && O == null && Ne == null
        ? void 0
        : [
            ...(ke?.map(Ve) ?? []),
            ...(O?.map(Be) ?? []),
            ...(w && C === `restricted` && !M
              ? (Ne ?? [])
                  .filter(
                    (e) =>
                      !O?.some((t) => t.id === e.id) &&
                      e.name
                        .toLocaleLowerCase()
                        .includes(Oe.trim().toLocaleLowerCase()),
                  )
                  .map(ze)
              : []),
          ].filter(
            (e) =>
              !y.some((t) => t.id === e.id) &&
              (e.target.principal_type !== `user` ||
                e.target.principal_id !== r.creator_id) &&
              !p?.principals.some(
                (t) =>
                  t.principal_type === e.target.principal_type &&
                  t.principal_id === e.target.principal_id,
              ),
          ),
    F;
  n[6] !== l || n[7] !== x || n[8] !== s
    ? ((F = async (e) => {
        if (
          !(
            x ||
            l == null ||
            s.get(j) !== !0 ||
            s.get(k)?.accountId !== l.accountId ||
            s.get(k)?.userId !== l.userId
          )
        ) {
          (me(!0), _e(!1));
          try {
            await e();
          } catch {
            _e(!0);
          }
          me(!1);
        }
      }),
      (n[6] = l),
      (n[7] = x),
      (n[8] = s),
      (n[9] = F))
    : (F = n[9]);
  let I = F,
    Ie = l?.accountId ?? ``,
    L;
  n[10] === Ie
    ? (L = n[11])
    : ((L = { "ChatGPT-Account-ID": Ie }), (n[10] = Ie), (n[11] = L));
  let R = L,
    z;
  n[12] === r.id
    ? (z = n[13])
    : ((z = { hazelnut_id: r.id }), (n[12] = r.id), (n[13] = z));
  let B = z,
    U;
  n[14] !== C ||
  n[15] !== w ||
  n[16] !== R ||
  n[17] !== B ||
  n[18] !== h ||
  n[19] !== I ||
  n[20] !== y
    ? ((U = () => {
        w &&
          C === `restricted` &&
          y.length !== 0 &&
          I(async () => {
            let e = await i.safePost(`/hazelnuts/{hazelnut_id}/share`, {
              additionalHeaders: R,
              parameters: { path: B },
              requestBody: { targets: y.map(Re) },
            });
            await h();
            let t = e.attempts.filter(Le);
            if (
              (b(
                y.filter((e) =>
                  t.some(
                    (t) =>
                      t.principal_type === e.target.principal_type &&
                      t.principal_id === e.target.principal_id,
                  ),
                ),
              ),
              t.length > 0)
            )
              throw Error(`Some skill invitations failed`);
          });
      }),
      (n[14] = C),
      (n[15] = w),
      (n[16] = R),
      (n[17] = B),
      (n[18] = h),
      (n[19] = I),
      (n[20] = y),
      (n[21] = U))
    : (U = n[21]);
  let W = U,
    G;
  n[22] === N
    ? (G = n[23])
    : ((G = (e) =>
        e === `restricted`
          ? (0, H.jsx)(d, {
              id: `browserSkills.sharing.invited`,
              defaultMessage: `Only those invited`,
              description: `Skill sharing access option limiting access to invited people or groups`,
            })
          : e === `enabled`
            ? N
              ? (0, H.jsx)(d, {
                  id: `browserSkills.sharing.enabled`,
                  defaultMessage: `Installed for everyone at {workspaceName}`,
                  description: `Skill sharing scope that installs the skill for all workspace members; workspaceName is the active workspace display name`,
                  values: { workspaceName: N },
                })
              : (0, H.jsx)(d, {
                  id: `browserSkills.sharing.enabledFallback`,
                  defaultMessage: `Installed for everyone in your workspace`,
                  description: `Skill sharing scope that installs the skill for all members when the workspace name is unavailable`,
                })
            : N
              ? (0, H.jsx)(d, {
                  id: `browserSkills.sharing.workspace`,
                  defaultMessage: `Anyone at {workspaceName}`,
                  description: `Skill sharing option making the skill discoverable by all members; workspaceName is the active workspace display name`,
                  values: { workspaceName: N },
                })
              : (0, H.jsx)(d, {
                  id: `browserSkills.sharing.workspaceFallback`,
                  defaultMessage: `Anyone in your workspace`,
                  description: `Skill sharing option making the skill discoverable by all members when the workspace name is unavailable`,
                })),
      (n[22] = N),
      (n[23] = G));
  let Ue = G,
    K;
  n[24] === r ? (K = n[25]) : ((K = De(r)), (n[24] = r), (n[25] = K));
  let q;
  n[26] === K
    ? (q = n[27])
    : ((q = (0, H.jsx)(d, {
        id: `browserSkills.sharing.namedSkillTitle`,
        defaultMessage: `Share {name}`,
        description: `Title of the dialog for managing who can access a skill; name is the skill's display name`,
        values: { name: K },
      })),
      (n[26] = K),
      (n[27] = q));
  let We;
  n[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, H.jsx)(d, {
        id: `browserSkills.sharing.cancel`,
        defaultMessage: `Cancel`,
        description: `Close the skill sharing dialog without sending selected invitations`,
      })),
      (n[28] = We))
    : (We = n[28]);
  let J;
  n[29] !== o || n[30] !== x
    ? ((J = (0, H.jsx)(
        u,
        {
          type: `button`,
          color: `secondary`,
          size: `detailAction`,
          disabled: x,
          onClick: o,
          children: We,
        },
        `cancel`,
      )),
      (n[29] = o),
      (n[30] = x),
      (n[31] = J))
    : (J = n[31]);
  let Y;
  n[32] !== C ||
  n[33] !== w ||
  n[34] !== ve ||
  n[35] !== p ||
  n[36] !== m ||
  n[37] !== x ||
  n[38] !== I ||
  n[39] !== y.length ||
  n[40] !== r.id
    ? ((Y =
        y.length > 0
          ? (0, H.jsx)(
              u,
              {
                type: `submit`,
                color: `primary`,
                size: `detailAction`,
                loading: x,
                disabled: !w || C !== `restricted` || p == null || m,
                children: (0, H.jsx)(d, {
                  id: `browserSkills.sharing.invite`,
                  defaultMessage: `Invite`,
                  description: `Submit the selected people and groups for skill sharing`,
                }),
              },
              `invite`,
            )
          : (0, H.jsxs)(
              u,
              {
                type: `button`,
                color: `primary`,
                size: `detailAction`,
                disabled: x,
                onClick: () =>
                  void I(async () => {
                    let e = new URL(`/skills`, window.location.origin);
                    if (
                      (e.searchParams.set(`skill_id`, r.id),
                      !(await ge(e.toString())))
                    )
                      throw Error(`Could not copy skill link`);
                    ye(!0);
                  }),
                children: [
                  (0, H.jsx)(ue, {}),
                  ve
                    ? (0, H.jsx)(d, {
                        id: `browserSkills.sharing.copied`,
                        defaultMessage: `Link copied`,
                        description: `Skill share link copied confirmation`,
                      })
                    : (0, H.jsx)(d, {
                        id: `browserSkills.sharing.copy`,
                        defaultMessage: `Copy link`,
                        description: `Copy a link to the skill without changing its access permissions`,
                      }),
                ],
              },
              `copy-link`,
            )),
      (n[32] = C),
      (n[33] = w),
      (n[34] = ve),
      (n[35] = p),
      (n[36] = m),
      (n[37] = x),
      (n[38] = I),
      (n[39] = y.length),
      (n[40] = r.id),
      (n[41] = Y))
    : (Y = n[41]);
  let X;
  n[42] !== J || n[43] !== Y
    ? ((X = [J, Y]), (n[42] = J), (n[43] = Y), (n[44] = X))
    : (X = n[44]);
  let Z;
  n[45] !== he || n[46] !== m || n[47] !== h
    ? ((Z =
        he || m
          ? (0, H.jsxs)(te, {
              children: [
                (0, H.jsx)(`p`, {
                  role: `alert`,
                  children: (0, H.jsx)(d, {
                    id: `browserSkills.sharing.error`,
                    defaultMessage: `Couldn't update or load sharing. Please try again.`,
                    description: `Skill sharing failed to load or save; the user can retry`,
                  }),
                }),
                m
                  ? (0, H.jsx)(u, {
                      onClick: () => void h(),
                      children: (0, H.jsx)(d, {
                        id: `browserSkills.retry`,
                        defaultMessage: `Retry`,
                        description: `Retry a failed skills request`,
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (n[45] = he),
      (n[46] = m),
      (n[47] = h),
      (n[48] = Z))
    : (Z = n[48]);
  let Q;
  n[49] !== p || n[50] !== m
    ? ((Q =
        p == null && !m
          ? (0, H.jsx)(te, { children: (0, H.jsx)(a, {}) })
          : null),
      (n[49] = p),
      (n[50] = m),
      (n[51] = Q))
    : (Q = n[51]);
  let $;
  n[52] !== C ||
  n[53] !== E ||
  n[54] !== w ||
  n[55] !== T ||
  n[56] !== le ||
  n[57] !== p ||
  n[58] !== A ||
  n[59] !== R ||
  n[60] !== l?.accountId ||
  n[61] !== l?.userId ||
  n[62] !== c ||
  n[63] !== m ||
  n[64] !== P ||
  n[65] !== B ||
  n[66] !== x ||
  n[67] !== S ||
  n[68] !== _ ||
  n[69] !== h ||
  n[70] !== Ue ||
  n[71] !== I ||
  n[72] !== s ||
  n[73] !== y ||
  n[74] !== r.creator_id ||
  n[75] !== M ||
  n[76] !== D
    ? (($ =
        p != null && !m
          ? (0, H.jsxs)(H.Fragment, {
              children: [
                (0, H.jsx)(te, {
                  children: (0, H.jsx)(pe, {
                    ariaLabel: c.formatMessage({
                      id: `browserSkills.sharing.people`,
                      defaultMessage: `Add people or groups`,
                      description: `Accessible label and placeholder for skill sharing recipient search`,
                    }),
                    placeholder: c.formatMessage({
                      id: `browserSkills.sharing.people`,
                      defaultMessage: `Add people or groups`,
                      description: `Accessible label and placeholder for skill sharing recipient search`,
                    }),
                    emptyMessage: (0, H.jsx)(d, {
                      id: `browserSkills.sharing.noMatches`,
                      defaultMessage: `No people or groups found`,
                      description: `No skill sharing recipients matched the search`,
                    }),
                    disabled: !w || x || C !== `restricted`,
                    query: _,
                    options: P,
                    searchFailed: D || A || M,
                    selectedOptions: y,
                    portalContainer: S,
                    onQueryChange: fe,
                    onSelectOption: (e) => b([...y, e]),
                    onRemoveOption: (e) => b(y.filter((t) => t.id !== e.id)),
                    getRemoveLabel: (e) =>
                      c.formatMessage(
                        {
                          id: `browserSkills.sharing.removeRecipient`,
                          defaultMessage: `Remove {name}`,
                          description: `Accessible label to remove a selected skill sharing recipient before inviting them`,
                        },
                        { name: e.label },
                      ),
                  }),
                }),
                (0, H.jsxs)(Fe, {
                  children: [
                    (0, H.jsx)(Pe, {
                      disabled: x || (!T && !E),
                      value: C,
                      renderLabel: Ue,
                      options: [
                        {
                          value: `restricted`,
                          icon: (0, H.jsx)(t, {}),
                          disabled: !T && C !== `restricted`,
                        },
                        {
                          value: `discoverable`,
                          icon: (0, H.jsx)(ne, {}),
                          disabled: !T,
                        },
                        {
                          value: `enabled`,
                          icon: (0, H.jsx)(ce, {}),
                          hidden: !E,
                        },
                      ],
                      onChange: (e) => {
                        (e === `enabled` && !E) ||
                          (e !== `enabled` && !T) ||
                          I(async () => {
                            (await i.safePost(
                              `/hazelnuts/{hazelnut_id}/workspace-access`,
                              {
                                additionalHeaders: R,
                                parameters: { path: B },
                                requestBody: { state: e },
                              },
                            ),
                              e !== `restricted` && b([]),
                              await Promise.all([
                                h(),
                                s.queryClient.invalidateQueries({
                                  queryKey: [
                                    `browser-skills`,
                                    l?.accountId,
                                    l?.userId,
                                    `collection`,
                                  ],
                                }),
                              ]));
                          });
                      },
                    }),
                    !w && !T && !E
                      ? (0, H.jsx)(`p`, {
                          className: `text-sm text-codex-description`,
                          children: (0, H.jsx)(d, {
                            id: `browserSkills.sharing.disabled`,
                            defaultMessage: `Sharing is disabled by workspace settings`,
                            description: `Explains why the skill sharing controls are read only`,
                          }),
                        })
                      : null,
                    (0, H.jsx)(be, {
                      colorKey: r.creator_id,
                      label: le || r.creator_id,
                      secondaryLabel: (0, H.jsx)(d, {
                        id: `browserSkills.sharing.owner`,
                        defaultMessage: `Owner`,
                        description: `Skill owner role in sharing access list`,
                      }),
                      trailingContent: null,
                    }),
                    p.principals
                      .filter(
                        (e) =>
                          (e.principal_type === `user` ||
                            e.principal_type === `group`) &&
                          (e.principal_type !== `user` ||
                            e.principal_id !== r.creator_id),
                      )
                      .map((e) =>
                        (0, H.jsx)(
                          be,
                          {
                            colorKey:
                              e.principal_type === `user`
                                ? e.principal_id
                                : void 0,
                            label: e.name,
                            trailingContent: w
                              ? (0, H.jsx)(u, {
                                  color: `ghost`,
                                  disabled: x,
                                  onClick: () => {
                                    let t = e.principal_type;
                                    (t === `user` || t === `group`) &&
                                      I(async () => {
                                        if (
                                          !(
                                            await i.safeDelete(
                                              `/hazelnuts/{hazelnut_id}/share`,
                                              {
                                                additionalHeaders: R,
                                                parameters: { path: B },
                                                requestBody: {
                                                  principal_type: t,
                                                  principal_id: e.principal_id,
                                                },
                                              },
                                            )
                                          ).success
                                        )
                                          throw Error(
                                            `Could not remove skill access`,
                                          );
                                        await h();
                                      });
                                  },
                                  children: (0, H.jsx)(d, {
                                    id: `browserSkills.sharing.remove`,
                                    defaultMessage: `Remove`,
                                    description: `Remove an existing person's or group's access to the skill`,
                                  }),
                                })
                              : null,
                          },
                          `${e.principal_type}:${e.principal_id}`,
                        ),
                      ),
                  ],
                }),
              ],
            })
          : null),
      (n[52] = C),
      (n[53] = E),
      (n[54] = w),
      (n[55] = T),
      (n[56] = le),
      (n[57] = p),
      (n[58] = A),
      (n[59] = R),
      (n[60] = l?.accountId),
      (n[61] = l?.userId),
      (n[62] = c),
      (n[63] = m),
      (n[64] = P),
      (n[65] = B),
      (n[66] = x),
      (n[67] = S),
      (n[68] = _),
      (n[69] = h),
      (n[70] = Ue),
      (n[71] = I),
      (n[72] = s),
      (n[73] = y),
      (n[74] = r.creator_id),
      (n[75] = M),
      (n[76] = D),
      (n[77] = $))
    : ($ = n[77]);
  let Ge;
  return (
    n[78] !== W ||
    n[79] !== o ||
    n[80] !== x ||
    n[81] !== q ||
    n[82] !== X ||
    n[83] !== Z ||
    n[84] !== Q ||
    n[85] !== $
      ? ((Ge = (0, H.jsxs)(Ee, {
          title: q,
          onClose: o,
          onPortalContainerChange: Ce,
          isDismissalDisabled: x,
          onSubmit: W,
          footer: X,
          children: [Z, Q, $],
        })),
        (n[78] = W),
        (n[79] = o),
        (n[80] = x),
        (n[81] = q),
        (n[82] = X),
        (n[83] = Z),
        (n[84] = Q),
        (n[85] = $),
        (n[86] = Ge))
      : (Ge = n[86]),
    Ge
  );
}
function Le(e) {
  return !e.success;
}
function Re(e) {
  return e.target;
}
function ze(e) {
  return {
    id: `group:${e.id}`,
    label: e.name,
    target: { principal_type: `group`, principal_id: e.id },
  };
}
function Be(e) {
  return {
    id: `group:${e.id}`,
    label: e.name,
    target: { principal_type: `group`, principal_id: e.id },
  };
}
function Ve(e) {
  return {
    id: `user:${e.account_user_id}`,
    colorKey: e.account_user_id,
    label: e.name || e.email || e.account_user_id,
    secondaryLabel: e.email ?? void 0,
    target: { principal_type: `user`, principal_id: e.account_user_id },
  };
}
var He, V, H;
function U() {
  return (U = e(() => {
    ((He = le()),
      g(),
      (V = h()),
      f(),
      Ce(),
      s(),
      b(),
      re(),
      m(),
      _(),
      c(),
      C(),
      l(),
      F(),
      I(),
      w(),
      x(),
      S(),
      he(),
      E(),
      A(),
      (H = oe()));
  }))();
}
function W(e, t) {
  let n = new Map([[``, []]]);
  for (let t of e) {
    let e = t.path.split(`/`),
      r = ``;
    for (let t = 0; t < e.length - 1; t++) {
      let i = e[t],
        a = r ? `${r}/${i}` : i;
      (n.has(a) ||
        (n.set(a, []),
        n.get(r)?.push({ kind: `folder`, path: a, name: i, depth: t })),
        (r = a));
    }
    n.get(r)?.push({ kind: `file`, file: t, depth: e.length - 1 });
  }
  let r = [],
    i = (e) => {
      let a = n.get(e);
      a?.sort((e, t) => {
        if (e.kind !== t.kind) return e.kind === `folder` ? -1 : 1;
        let n = e.kind === `folder` ? e.name : e.file.path,
          r = t.kind === `folder` ? t.name : t.file.path;
        return n.localeCompare(r, void 0, { numeric: !0, sensitivity: `base` });
      });
      for (let e of a ?? [])
        (r.push(e), e.kind === `folder` && !t.has(e.path) && i(e.path));
    };
  return (i(``), r);
}
function G() {
  return (G = e(() => {}))();
}
export { R as a, Ie as c, U as i, G as n, L as o, B as r, z as s, W as t };
//# sourceMappingURL=file-rows-5d020d0d4409.js.map
