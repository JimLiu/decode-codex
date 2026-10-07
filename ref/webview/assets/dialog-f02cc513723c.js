import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  ADt as n,
  AOt as r,
  BS as i,
  Bvt as a,
  ED as o,
  Ey as s,
  Fy as c,
  GJt as l,
  GS as u,
  Gjt as d,
  Gvt as ee,
  H$ as f,
  K$ as p,
  KJt as m,
  KS as h,
  Lg as te,
  ME as ne,
  Nin as g,
  Ny as re,
  Oin as _,
  PE as v,
  QT as y,
  Rg as b,
  Rin as ie,
  T7t as x,
  Ty as ae,
  US as oe,
  VD as se,
  VS as S,
  WS as ce,
  Wjt as C,
  XT as w,
  YS as T,
  ZS as le,
  _7t as E,
  cC as ue,
  cfn as D,
  dkt as O,
  eC as de,
  eln as k,
  f7t as A,
  fOt as fe,
  gC as j,
  iOt as M,
  ikt as N,
  k7t as P,
  kDt as pe,
  kOt as F,
  m7t as me,
  mC as he,
  mkt as I,
  oC as ge,
  okt as _e,
  pC as L,
  sfn as R,
  tC as z,
  y7t as ve,
} from "./app-shared-122c56612a72.js";
import {
  B0t as B,
  G7 as V,
  GR as H,
  J7 as ye,
  WR as be,
  Y7 as xe,
  nZt as U,
  nz as Se,
  q0t as Ce,
  rz as we,
  tZt as Te,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as Ee,
  t as De,
} from "./workspace-team-recipient-suggestions-84253aeb11f2.js";
import {
  a as Oe,
  i as ke,
  r as Ae,
} from "./use-workspace-users-ee9dc4da333e.js";
import { n as je, t as W } from "./dialog-shell-a08fd04a0163.js";
import { n as Me, t as Ne } from "./permission-dropdown-7ee77a60d140.js";
import { n as Pe, t as Fe } from "./detail-section-state-29c2010a2f69.js";
import {
  S as G,
  T as Ie,
  a as Le,
  c as Re,
  d as ze,
  f as K,
  g as q,
  l as Be,
  u as J,
  y as Ve,
} from "./query-41763ed4c2a9.js";
import { n as He, t as Ue } from "./read-error-4f7c435c8492.js";
var We, Ge;
function Y() {
  return (Y = e(() => {
    (A(),
      I(),
      ee(),
      F(),
      m(),
      d(),
      M(),
      V(),
      (We = P(l, (e, { get: t }) => {
        let n = t(N),
          r = t(_e),
          i = t(O).authenticatedUserId;
        return {
          queryKey: [`workspace-agent`, `sharing`, n, r, e],
          enabled: n != null && r != null && i != null && t(xe) === !0,
          queryFn: async ({ signal: t }) => {
            if (n == null || i == null)
              throw Error(`Missing authenticated account`);
            return a.safeGet(`/hermes/agent/{agent_id}/permissions`, {
              parameters: { path: { agent_id: e } },
              signal: t,
              expectedIdentity: { accountId: n, userId: i },
            });
          },
          staleTime: C.ONE_MINUTE,
          retry: !1,
        };
      })),
      (Ge = x(
        l,
        (e, { scope: t }) => ({
          scope: { id: `workspace-agent-sharing:` + e },
          mutationKey: [`workspace-agent`, `sharing`, e],
          mutationFn: async ({ accountId: n, accountUserId: i, update: o }) => {
            let s = t.get(O).authenticatedUserId,
              c = () => {
                if (
                  s == null ||
                  t.get(O).authenticatedUserId !== s ||
                  t.get(N) !== n ||
                  t.get(_e) !== i ||
                  t.get(xe) !== !0 ||
                  (o.workspace?.store_visible && t.get(ye) !== !0)
                )
                  throw Error(`Agent sharing identity changed`);
              };
            if ((c(), s == null)) throw Error(`Missing authenticated user`);
            let l = await a.safeGet(`/hermes/agent/{agent_id}/builder-view`, {
              parameters: { path: { agent_id: e } },
              expectedIdentity: { accountId: n, userId: s },
              assertRequestCurrent: c,
            });
            c();
            let u = l.agent.viewer_capability === `hermes_admin`;
            if (
              (!u && l.agent.viewer_capability !== `hermes_write`) ||
              l.agent.latest_published_version_id == null
            )
              throw Error(`Agent sharing is unavailable`);
            if (
              `workspace` in o &&
              (o.workspace == null || !u || o.workspace.workspace_id !== n)
            )
              throw Error(`Workspace sharing is unavailable`);
            if (o.users != null || o.groups != null) {
              let r = await a.safeGet(`/hermes/agent/{agent_id}/permissions`, {
                parameters: { path: { agent_id: e } },
                expectedIdentity: { accountId: n, userId: s },
                assertRequestCurrent: c,
              });
              if ((c(), o.groups != null && !fe(t.get(O).plan)))
                throw Error(`Group sharing is unavailable`);
              for (let e of [`users`, `groups`])
                for (let [t, n] of Object.entries(o[e] ?? {}))
                  if (
                    (e === `users` && t === l.agent.creator_id) ||
                    (n != null &&
                      n !== `hermes_read_config` &&
                      n !== `hermes_write`) ||
                    r[e][t]?.capability === `hermes_admin` ||
                    (!u &&
                      (n === `hermes_write` ||
                        r[e][t]?.capability === `hermes_write`))
                  )
                    throw Error(`Agent access change is unavailable`);
            }
            let d = [`workspace-agent`, `sharing`, n, i, e];
            (await t.queryClient.cancelQueries({ queryKey: d, exact: !0 }),
              c());
            try {
              let r = await a.safePost(`/hermes/agent/{agent_id}/permissions`, {
                parameters: { path: { agent_id: e } },
                requestBody: o,
                expectedIdentity: { accountId: n, userId: s },
                assertRequestCurrent: c,
              });
              return (c(), t.queryClient.setQueryData(d, r), r);
            } finally {
              for (let i of [
                d,
                [`workspace-agents`, n],
                [`workspace-agents`, `directory`, n],
                [`workspace-agent`, `detail`, n, e],
                [`workspace-agent`, `builder`, n, e],
              ])
                r(t.queryClient, i);
            }
          },
        }),
        { autoDispose: !0 },
      )));
  }))();
}
function Ke(e) {
  let n = (0, Ze.c)(95),
    { accountId: r, accountUserId: i, agentId: a, portalContainer: o } = e,
    s = me(l),
    c = ie(),
    d = ve(O),
    ee = ve(xe),
    { data: f } = Ce(),
    { data: p } = E(pe, r),
    { data: m } = E(Re, a),
    { data: te } = E(We, a),
    { mutate: re, isPending: _ } = E(Ge, a),
    [v, y] = (0, Qe.useState)(``),
    b;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (n[0] = b))
    : (b = n[0]);
  let [x, ae] = (0, Qe.useState)(b),
    [S, C] = (0, Qe.useState)(`hermes_read_config`),
    [w, T] = (0, Qe.useState)(null),
    [ue, D] = (0, Qe.useState)(!1),
    k = m?.agent.viewer_capability === `hermes_admin`,
    A =
      ee === !0 &&
      !_ &&
      d.authenticatedAccountId === r &&
      d.accountUserId === i &&
      m?.agent.latest_published_version_id != null &&
      (k || m.agent.viewer_capability === `hermes_write`),
    j;
  n[1] === d.plan
    ? (j = n[2])
    : ((j = fe(d.plan)), (n[1] = d.plan), (n[2] = j));
  let M = j,
    N;
  n[3] !== f ||
  n[4] !== r ||
  n[5] !== A ||
  n[6] !== M ||
  n[7] !== p?.permissions
    ? ((N =
        A &&
        f?.id === r &&
        (f.account_user_role === `account-owner` ||
          f.account_user_role === `account-admin` ||
          !M ||
          p?.permissions?.includes(`chatgpt.workspace.member.role.view`) ===
            !0)),
      (n[3] = f),
      (n[4] = r),
      (n[5] = A),
      (n[6] = M),
      (n[7] = p?.permissions),
      (n[8] = N))
    : (N = n[8]);
  let P = N,
    { data: F, isFetching: he, isError: I, refetch: ge } = Oe(P ? v : ``),
    { data: _e, isFetching: L, isError: R, refetch: z } = ke(P && M ? v : ``),
    { data: B, isLoading: V, isError: H } = E(Ee, r, { enabled: P && M }) ?? {},
    ye = c.formatMessage({
      id: `workspaceAgents.sharing.person`,
      defaultMessage: `Workspace member`,
      description: `Fallback name for a person with access to an agent`,
    }),
    U = c.formatMessage({
      id: `workspaceAgents.sharing.group`,
      defaultMessage: `Workspace group`,
      description: `Fallback name for a group with access to an agent`,
    }),
    we = [
      ...Object.entries(te?.users ?? {})
        .filter((e) => {
          let [t] = e;
          return t !== m?.agent.creator_id;
        })
        .map((e) => {
          let [t, n] = e;
          return {
            id: `users:` + t,
            targetId: t,
            kind: `users`,
            label: n.name?.trim() || n.email?.trim() || ye,
            secondaryLabel: n.email ?? void 0,
            capability: n.capability,
          };
        }),
      ...(M
        ? Object.entries(te?.groups ?? {}).map((e) => {
            let [t, n] = e;
            return {
              id: `groups:` + t,
              targetId: t,
              kind: `groups`,
              label: n.name?.trim() || U,
              secondaryLabel: U,
              capability: n.capability,
            };
          })
        : []),
    ].filter(Ye),
    De = new Set([
      `users:` + i,
      `users:` + m?.agent.creator_id,
      ...we.map(Je),
      ...x.map(qe),
    ]),
    Ae = [
      ...(I
        ? []
        : (F?.map((e) => ({
            id: `users:` + e.account_user_id,
            colorKey: e.account_user_id,
            targetId: e.account_user_id,
            kind: `users`,
            label: e.name?.trim() || e.email?.trim() || ye,
            secondaryLabel: e.email ?? void 0,
          })) ?? [])),
      ...(M && !R
        ? (_e?.map((e) => ({
            id: `groups:` + e.id,
            targetId: e.id,
            kind: `groups`,
            label: e.name || U,
            secondaryLabel: U,
          })) ?? [])
        : []),
      ...(P && M && !H
        ? (B ?? [])
            .filter(
              (e) =>
                (R || !_e?.some((t) => t.id === e.id)) &&
                e.name
                  .toLocaleLowerCase()
                  .includes(v.trim().toLocaleLowerCase()),
            )
            .map((e) => ({
              id: `groups:` + e.id,
              targetId: e.id,
              kind: `groups`,
              label: e.name || U,
              secondaryLabel: U,
            }))
        : []),
    ].filter((e) => !De.has(e.id)),
    je;
  n[9] !== r ||
  n[10] !== i ||
  n[11] !== A ||
  n[12] !== re ||
  n[13] !== k ||
  n[14] !== w
    ? ((je = (e, t, n) => {
        if (!A || (!k && t === `hermes_write`)) return;
        let a = {};
        for (let n of e) {
          let e = a[n.kind] ?? {};
          ((a[n.kind] = e), (e[n.targetId] = t));
        }
        re(
          { accountId: r, accountUserId: i, update: a },
          {
            onSuccess: n,
            onError: () => {
              w != null && D(!0);
            },
          },
        );
      }),
      (n[9] = r),
      (n[10] = i),
      (n[11] = A),
      (n[12] = re),
      (n[13] = k),
      (n[14] = w),
      (n[15] = je))
    : (je = n[15]);
  let W = je,
    Me = I || (M && (R || H)),
    Pe = he || (M && (L || V)),
    Fe;
  n[16] !== S || n[17] !== W || n[18] !== k || n[19] !== x
    ? ((Fe = (e) => {
        (e.preventDefault(),
          x.length > 0 &&
            W(x, k ? S : `hermes_read_config`, () => {
              (ae([]), y(``));
            }));
      }),
      (n[16] = S),
      (n[17] = W),
      (n[18] = k),
      (n[19] = x),
      (n[20] = Fe))
    : (Fe = n[20]);
  let G;
  n[21] === c
    ? (G = n[22])
    : ((G = c.formatMessage({
        id: `workspaceAgents.sharing.inviteSearch`,
        defaultMessage: `Search people and groups`,
        description: `Accessible label for finding people or groups to invite to an agent`,
      })),
      (n[21] = c),
      (n[22] = G));
  let Ie;
  n[23] === c
    ? (Ie = n[24])
    : ((Ie = c.formatMessage({
        id: `workspaceAgents.sharing.invitePlaceholder`,
        defaultMessage: `Add people or groups`,
        description: `Placeholder in the agent invitation search field`,
      })),
      (n[23] = c),
      (n[24] = Ie));
  let Le = !P,
    ze = Pe && Ae.length === 0 ? void 0 : Ae,
    K;
  n[25] !== c || n[26] !== Pe
    ? ((K = Pe
        ? c.formatMessage({
            id: `workspaceAgents.sharing.searching`,
            defaultMessage: `Searching…`,
            description: `Status while finding people and groups in a workspace`,
          })
        : void 0),
      (n[25] = c),
      (n[26] = Pe),
      (n[27] = K))
    : (K = n[27]);
  let q;
  n[28] === Me
    ? (q = n[29])
    : ((q = Me
        ? null
        : (0, X.jsx)(g, {
            id: `workspaceAgents.sharing.noMatches`,
            defaultMessage: `No matches`,
            description: `Shown when no people or groups match the agent invitation search`,
          })),
      (n[28] = Me),
      (n[29] = q));
  let Be;
  n[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Be = (e) => {
        (ae((t) => [...t, e]), y(``));
      }),
      (n[30] = Be))
    : (Be = n[30]);
  let J;
  n[31] === c
    ? (J = n[32])
    : ((J = (e) =>
        c.formatMessage(
          {
            id: `workspaceAgents.sharing.removeInvitee`,
            defaultMessage: `Remove {name}`,
            description: `Accessible label for removing a selected person or group from an unsent agent invitation`,
          },
          { name: e.label },
        )),
      (n[31] = c),
      (n[32] = J));
  let Ve;
  n[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = (e) => ae((t) => t.filter((t) => t.id !== e.id))), (n[33] = Ve))
    : (Ve = n[33]);
  let He;
  n[34] !== o ||
  n[35] !== v ||
  n[36] !== x ||
  n[37] !== Ie ||
  n[38] !== Le ||
  n[39] !== ze ||
  n[40] !== K ||
  n[41] !== q ||
  n[42] !== J ||
  n[43] !== G
    ? ((He = (0, X.jsx)(be, {
        portalContainer: o,
        ariaLabel: G,
        placeholder: Ie,
        disabled: Le,
        query: v,
        selectedOptions: x,
        options: ze,
        loadingLabel: K,
        emptyMessage: q,
        onQueryChange: y,
        onSelectOption: Be,
        getRemoveLabel: J,
        onRemoveOption: Ve,
      })),
      (n[34] = o),
      (n[35] = v),
      (n[36] = x),
      (n[37] = Ie),
      (n[38] = Le),
      (n[39] = ze),
      (n[40] = K),
      (n[41] = q),
      (n[42] = J),
      (n[43] = G),
      (n[44] = He))
    : (He = n[44]);
  let Ue;
  n[45] !== P || n[46] !== _
    ? ((Ue =
        !P && !_
          ? (0, X.jsx)(Te, {
              type: `normal`,
              content: (0, X.jsx)(g, {
                id: `workspaceAgents.sharing.searchUnavailable`,
                defaultMessage: `Your workspace permissions don’t allow searching for people or groups`,
                description: `Explains why the agent invitation picker is unavailable`,
              }),
            })
          : null),
      (n[45] = P),
      (n[46] = _),
      (n[47] = Ue))
    : (Ue = n[47]);
  let Y;
  n[48] !== r ||
  n[49] !== M ||
  n[50] !== R ||
  n[51] !== z ||
  n[52] !== ge ||
  n[53] !== s ||
  n[54] !== Me ||
  n[55] !== H ||
  n[56] !== I
    ? ((Y = Me
        ? (0, X.jsx)(Te, {
            type: `error`,
            content: (0, X.jsx)(g, {
              id: `workspaceAgents.sharing.searchFailed`,
              defaultMessage: `Couldn’t load all search results`,
              description: `Error when one or more sharing recipient lookups fail; successful results remain available`,
            }),
            primaryCtaText: (0, X.jsx)(g, {
              id: `workspaceAgents.sharing.retry`,
              defaultMessage: `Try again`,
              description: `Button that retries searching for people or groups`,
            }),
            onPrimaryCtaClick: () => {
              (I && ge(), M && (R && z(), H && s.query.invalidate(se, r)));
            },
          })
        : null),
      (n[48] = r),
      (n[49] = M),
      (n[50] = R),
      (n[51] = z),
      (n[52] = ge),
      (n[53] = s),
      (n[54] = Me),
      (n[55] = H),
      (n[56] = I),
      (n[57] = Y))
    : (Y = n[57]);
  let Ke;
  n[58] !== S || n[59] !== A || n[60] !== _ || n[61] !== k || n[62] !== x.length
    ? ((Ke =
        x.length > 0
          ? (0, X.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                (0, X.jsx)(Ne, {
                  value: k ? S : `hermes_read_config`,
                  disabled: !A || !k,
                  options: [
                    { value: `hermes_read_config` },
                    { value: `hermes_write` },
                  ],
                  renderLabel: Xe,
                  onChange: C,
                }),
                (0, X.jsx)(ne, {
                  type: `submit`,
                  disabled: !A,
                  loading: _,
                  children: (0, X.jsx)(g, {
                    id: `workspaceAgents.sharing.invite`,
                    defaultMessage: `Invite`,
                    description: `Button that grants the selected people and groups access to an agent`,
                  }),
                }),
              ],
            })
          : null),
      (n[58] = S),
      (n[59] = A),
      (n[60] = _),
      (n[61] = k),
      (n[62] = x.length),
      (n[63] = Ke))
    : (Ke = n[63]);
  let Z;
  n[64] !== He || n[65] !== Ue || n[66] !== Y || n[67] !== Ke || n[68] !== Fe
    ? ((Z = (0, X.jsx)(h, {
        children: (0, X.jsxs)(`form`, {
          onSubmit: Fe,
          className: `flex flex-col gap-3`,
          children: [He, Ue, Y, Ke],
        }),
      })),
      (n[64] = He),
      (n[65] = Ue),
      (n[66] = Y),
      (n[67] = Ke),
      (n[68] = Fe),
      (n[69] = Z))
    : (Z = n[69]);
  let $e = m?.agent.creator_id,
    Q;
  n[70] !== m?.agent.creator_name || n[71] !== ye
    ? ((Q = m?.agent.creator_name?.trim() || ye),
      (n[70] = m?.agent.creator_name),
      (n[71] = ye),
      (n[72] = Q))
    : (Q = n[72]);
  let et;
  n[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((et = (0, X.jsx)(g, {
        id: `workspaceAgents.sharing.owner`,
        defaultMessage: `Owner`,
        description: `Role label for the owner of an agent`,
      })),
      (n[73] = et))
    : (et = n[73]);
  let tt;
  n[74] !== $e || n[75] !== Q
    ? ((tt = (0, X.jsx)(Se, {
        colorKey: $e,
        size: `compact`,
        label: Q,
        trailingContent: et,
      })),
      (n[74] = $e),
      (n[75] = Q),
      (n[76] = tt))
    : (tt = n[76]);
  let $;
  n[77] !== A || n[78] !== W || n[79] !== we || n[80] !== k
    ? (($ = we.map((e) =>
        (0, X.jsx)(
          Se,
          {
            colorKey: e.kind === `users` ? e.targetId : void 0,
            size: `compact`,
            label: e.label,
            secondaryLabel: e.secondaryLabel,
            trailingContent: (0, X.jsx)(Ne, {
              value: e.capability,
              disabled: !A || (!k && e.capability === `hermes_write`),
              options: [
                { value: `hermes_read_config` },
                { value: `hermes_write`, disabled: !k },
              ],
              renderLabel: Xe,
              onChange: (t) => {
                (t === `hermes_read_config` || t === `hermes_write`) &&
                  W([e], t);
              },
              removeLabel: (0, X.jsx)(g, {
                id: `workspaceAgents.sharing.remove`,
                defaultMessage: `Remove access`,
                description: `Action that removes a person or group's explicit access to an agent`,
              }),
              onRemoveAccess: () => {
                (T(e), D(!1));
              },
            }),
          },
          e.id,
        ),
      )),
      (n[77] = A),
      (n[78] = W),
      (n[79] = we),
      (n[80] = k),
      (n[81] = $))
    : ($ = n[81]);
  let nt;
  n[82] !== tt || n[83] !== $
    ? ((nt = (0, X.jsxs)(h, {
        className: `flex flex-col gap-3`,
        children: [tt, $],
      })),
      (n[82] = tt),
      (n[83] = $),
      (n[84] = nt))
    : (nt = n[84]);
  let rt;
  n[85] !== A || n[86] !== W || n[87] !== _ || n[88] !== w || n[89] !== ue
    ? ((rt =
        w == null
          ? null
          : (0, X.jsx)(le, {
              open: !0,
              size: `compact`,
              onOpenChange: (e) => {
                !e && !_ && T(null);
              },
              children: (0, X.jsxs)(oe, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(), W([w], null, () => T(null)));
                },
                children: [
                  (0, X.jsx)(u, {
                    title: (0, X.jsx)(de, {
                      children: (0, X.jsx)(g, {
                        id: `workspaceAgents.sharing.removeTitle`,
                        defaultMessage: `Remove access?`,
                        description: `Title asking to confirm removing explicit agent access`,
                      }),
                    }),
                    subtitle: (0, X.jsx)(t, {
                      children: (0, X.jsx)(g, {
                        id: `workspaceAgents.sharing.removeDescription`,
                        defaultMessage: `Remove direct access for {name}? They may still have access through the workspace or a group`,
                        description: `Confirmation before removing an agent permission. name is the person or group name. Other grants may still provide access.`,
                        values: { name: w.label },
                      }),
                    }),
                  }),
                  ue
                    ? (0, X.jsx)(Te, {
                        type: `error`,
                        content: (0, X.jsx)(g, {
                          id: `workspaceAgents.sharing.removeFailed`,
                          defaultMessage: `Couldn’t remove access. Try again`,
                          description: `Error shown when removing agent access fails`,
                        }),
                      })
                    : null,
                  (0, X.jsxs)(ce, {
                    children: [
                      (0, X.jsx)(ne, {
                        type: `button`,
                        color: `secondary`,
                        disabled: _,
                        onClick: () => T(null),
                        children: (0, X.jsx)(g, {
                          id: `workspaceAgents.sharing.cancel`,
                          defaultMessage: `Cancel`,
                          description: `Button that cancels removal of agent access`,
                        }),
                      }),
                      (0, X.jsx)(ne, {
                        type: `submit`,
                        color: `danger`,
                        disabled: !A,
                        loading: _,
                        children: (0, X.jsx)(g, {
                          id: `workspaceAgents.sharing.remove`,
                          defaultMessage: `Remove access`,
                          description: `Action that removes a person or group's explicit access to an agent`,
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            })),
      (n[85] = A),
      (n[86] = W),
      (n[87] = _),
      (n[88] = w),
      (n[89] = ue),
      (n[90] = rt))
    : (rt = n[90]);
  let it;
  return (
    n[91] !== Z || n[92] !== nt || n[93] !== rt
      ? ((it = (0, X.jsxs)(X.Fragment, { children: [Z, nt, rt] })),
        (n[91] = Z),
        (n[92] = nt),
        (n[93] = rt),
        (n[94] = it))
      : (it = n[94]),
    it
  );
}
function qe(e) {
  return e.id;
}
function Je(e) {
  return e.id;
}
function Ye(e) {
  return (
    e.capability === `hermes_read_config` || e.capability === `hermes_write`
  );
}
function Xe(e) {
  return e === `hermes_write`
    ? (0, X.jsx)(g, {
        id: `workspaceAgents.sharing.canEdit`,
        defaultMessage: `Can edit`,
        description: `Agent permission allowing a person or group to edit it`,
      })
    : (0, X.jsx)(g, {
        id: `workspaceAgents.sharing.canChat`,
        defaultMessage: `Can chat`,
        description: `Agent permission allowing a person or group to chat with it`,
      });
}
var Ze, Qe, X;
function Z() {
  return (Z = e(() => {
    ((Ze = R()),
      A(),
      (Qe = D()),
      _(),
      De(),
      I(),
      n(),
      B(),
      U(),
      v(),
      z(),
      T(),
      Ae(),
      m(),
      H(),
      Me(),
      we(),
      o(),
      M(),
      V(),
      Le(),
      Y(),
      (X = k()));
  }))();
}
function $e(e) {
  let t = (0, et.c)(96),
    { accountId: n, accountUserId: r, agentId: a, onClose: o } = e,
    s = me(l),
    c = ie(),
    [u, d] = (0, tt.useState)(null),
    ee = ve(N),
    p = ve(_e),
    m = ve(xe),
    _ = ve(ye),
    { data: v, error: y } = E(Re, a),
    { data: b, error: x, isFetching: oe } = E(We, a),
    { mutate: se, isPending: S, isError: ce } = E(Ge, a),
    C = n === ee && r === p,
    T =
      C &&
      m === !0 &&
      y == null &&
      v?.agent.viewer_capability === `hermes_admin` &&
      v.agent.latest_published_version_id != null,
    le = b?.workspace,
    D = le?.capability != null,
    O = le?.store_visible === !0,
    de;
  t[0] !== n ||
  t[1] !== r ||
  t[2] !== a ||
  t[3] !== T ||
  t[4] !== S ||
  t[5] !== D ||
  t[6] !== O ||
  t[7] !== se ||
  t[8] !== s
    ? ((de = (e, t) => {
        let i = t !== void 0 && t;
        if (!T || S || (e === D && i === O)) return;
        let o = e
          ? K.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SHARE_ENABLE
          : K.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SHARE_DISABLE;
        e === D &&
          (o = K.CHATGPT_AGENT_BUILDER_ACTION_TYPE_DIRECTORY_LISTING_TOGGLE);
        let c = performance.now(),
          l = {
            actionType: o,
            actionInstanceId: crypto.randomUUID(),
            agentId: a,
            page: q.CHATGPT_AGENT_BUILDER_PAGE_EDITOR_INSTRUCTIONS,
            source: G.CHATGPT_AGENT_BUILDER_SOURCE_SHARE_MODAL,
            isPublished: !0,
            isReadonly: !1,
            isPreviewVersion: !1,
            share: { previousVisibility: Q(D, O), visibility: Q(e, i) },
          };
        (J(s, {
          ...l,
          actionResult: ze.CHATGPT_AGENT_BUILDER_ACTION_RESULT_STARTED,
        }),
          se(
            {
              accountId: n,
              accountUserId: r,
              update: {
                workspace: {
                  workspace_id: n,
                  capability: e ? `hermes_read_config` : null,
                  store_visible: i,
                },
              },
            },
            {
              onSettled: (e, t) => {
                s.get(N) === n &&
                  s.get(_e) === r &&
                  J(s, {
                    ...l,
                    actionResult:
                      t == null
                        ? ze.CHATGPT_AGENT_BUILDER_ACTION_RESULT_SUCCEEDED
                        : ze.CHATGPT_AGENT_BUILDER_ACTION_RESULT_FAILED,
                    request: { durationMs: performance.now() - c },
                  });
              },
            },
          ));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = a),
      (t[3] = T),
      (t[4] = S),
      (t[5] = D),
      (t[6] = O),
      (t[7] = se),
      (t[8] = s),
      (t[9] = de))
    : (de = t[9]);
  let k = de,
    A;
  if (!C || m === !1) {
    let e;
    (t[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Te, {
          type: `warning`,
          content: (0, $.jsx)(g, {
            id: `workspaceAgents.sharing.unavailable`,
            defaultMessage: `Sharing is unavailable for this account. Close this dialog and reopen the agent`,
            description: `Shown when the account changes or no longer has permission to share a Workspace Agent`,
          }),
        })),
        (t[10] = e))
      : (e = t[10]),
      (A = e));
  } else if (x != null || y != null) {
    let e;
    t[11] !== a || t[12] !== s.query
      ? ((e = () => {
          (s.query.invalidate(We, a), s.query.invalidate(Re, a));
        }),
        (t[11] = a),
        (t[12] = s.query),
        (t[13] = e))
      : (e = t[13]);
    let n;
    (t[14] !== oe || t[15] !== e
      ? ((n = (0, $.jsx)(Ue, { loading: oe, onRetry: e })),
        (t[14] = oe),
        (t[15] = e),
        (t[16] = n))
      : (n = t[16]),
      (A = n));
  } else if (b == null || v == null) {
    let e;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Fe, {
          children: (0, $.jsx)(g, {
            id: `workspaceAgents.sharing.loading`,
            defaultMessage: `Loading access…`,
            description: `Status while loading a Workspace Agent's sharing settings`,
          }),
        })),
        (t[17] = e))
      : (e = t[17]),
      (A = e));
  } else {
    let e;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(g, {
          id: `workspaceAgents.sharing.generalAccess`,
          defaultMessage: `General access`,
          description: `Label for the setting controlling workspace-wide access to an agent`,
        })),
        (t[18] = e))
      : (e = t[18]);
    let n = !T || S,
      r;
    t[19] === D
      ? (r = t[20])
      : ((r = D
          ? (0, $.jsx)(g, {
              id: `workspaceAgents.sharing.workspaceLink`,
              defaultMessage: `Anyone in the workspace with the link`,
              description: `Access option allowing members of the owning workspace to use an agent through its link`,
            })
          : (0, $.jsx)(g, {
              id: `workspaceAgents.sharing.invited`,
              defaultMessage: `Only those invited`,
              description: `Access option limiting an agent to its owner and people or groups with explicit access`,
            })),
        (t[19] = D),
        (t[20] = r));
    let i;
    t[21] !== n || t[22] !== r
      ? ((i = (0, $.jsx)(ne, {
          color: `ghostSecondary`,
          disabled: n,
          children: r,
        })),
        (t[21] = n),
        (t[22] = r),
        (t[23] = i))
      : (i = t[23]);
    let a = !T || S,
      o;
    t[24] === k ? (o = t[25]) : ((o = () => k(!1)), (t[24] = k), (t[25] = o));
    let s;
    t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = (0, $.jsx)(g, {
          id: `workspaceAgents.sharing.invited`,
          defaultMessage: `Only those invited`,
          description: `Access option limiting an agent to its owner and people or groups with explicit access`,
        })),
        (t[26] = s))
      : (s = t[26]);
    let l;
    t[27] !== a || t[28] !== o
      ? ((l = (0, $.jsx)(ue.Item, { disabled: a, onSelect: o, children: s })),
        (t[27] = a),
        (t[28] = o),
        (t[29] = l))
      : (l = t[29]);
    let u = !T || S,
      d;
    t[30] !== O || t[31] !== k
      ? ((d = () => k(!0, O)), (t[30] = O), (t[31] = k), (t[32] = d))
      : (d = t[32]);
    let ee;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ee = (0, $.jsx)(g, {
          id: `workspaceAgents.sharing.workspaceLink`,
          defaultMessage: `Anyone in the workspace with the link`,
          description: `Access option allowing members of the owning workspace to use an agent through its link`,
        })),
        (t[33] = ee))
      : (ee = t[33]);
    let f;
    t[34] !== u || t[35] !== d
      ? ((f = (0, $.jsx)(ue.Item, { disabled: u, onSelect: d, children: ee })),
        (t[34] = u),
        (t[35] = d),
        (t[36] = f))
      : (f = t[36]);
    let p;
    t[37] !== f || t[38] !== i || t[39] !== l
      ? ((p = (0, $.jsx)(re, {
          variant: `stacked`,
          label: e,
          control: (0, $.jsxs)(ge, {
            align: `end`,
            triggerButton: i,
            children: [l, f],
          }),
        })),
        (t[37] = f),
        (t[38] = i),
        (t[39] = l),
        (t[40] = p))
      : (p = t[40]);
    let m;
    t[41] !== T ||
    t[42] !== _ ||
    t[43] !== c ||
    t[44] !== S ||
    t[45] !== D ||
    t[46] !== O ||
    t[47] !== k
      ? ((m = D
          ? (0, $.jsx)(re, {
              label: (0, $.jsx)(g, {
                id: `workspaceAgents.sharing.directory`,
                defaultMessage: `List in workspace directory`,
                description: `Setting that makes an agent discoverable in the workspace agent directory`,
              }),
              description: (0, $.jsx)(g, {
                id: `workspaceAgents.sharing.directoryDescription`,
                defaultMessage: `Help people in your workspace find this agent`,
                description: `Description of listing a shared agent in the workspace directory`,
              }),
              control: (0, $.jsx)(w, {
                disabled: O || _ === !0,
                tooltipContent: (0, $.jsx)(g, {
                  id: `workspaceAgents.sharing.directoryPermissionRequired`,
                  defaultMessage: `You don’t have permission to list agents in the workspace directory`,
                  description: `Explains why directory listing is unavailable when the workspace does not grant publishing permission`,
                }),
                children: (0, $.jsx)(he, {
                  checked: O,
                  disabled: !T || S || (!O && _ !== !0),
                  onChange: (e) => k(!0, e),
                  ariaLabel: c.formatMessage({
                    id: `workspaceAgents.sharing.directory`,
                    defaultMessage: `List in workspace directory`,
                    description: `Setting that makes an agent discoverable in the workspace agent directory`,
                  }),
                }),
              }),
            })
          : null),
        (t[41] = T),
        (t[42] = _),
        (t[43] = c),
        (t[44] = S),
        (t[45] = D),
        (t[46] = O),
        (t[47] = k),
        (t[48] = m))
      : (m = t[48]);
    let h;
    (t[49] !== p || t[50] !== m
      ? ((h = (0, $.jsxs)(ae, { children: [p, m] })),
        (t[49] = p),
        (t[50] = m),
        (t[51] = h))
      : (h = t[51]),
      (A = h));
  }
  let fe, j;
  t[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((fe = (0, $.jsx)(g, {
        id: `workspaceAgents.sharing.title`,
        defaultMessage: `Share agent`,
        description: `Title of the dialog for managing access to a Workspace Agent`,
      })),
      (j = (0, $.jsx)(g, {
        id: `workspaceAgents.sharing.description`,
        defaultMessage: `Access changes apply immediately to the published agent`,
        description: `Explains that sharing changes take effect without publishing unsaved agent edits`,
      })),
      (t[52] = fe),
      (t[53] = j))
    : ((fe = t[52]), (j = t[53]));
  let M;
  t[54] === c
    ? (M = t[55])
    : ((M = c.formatMessage({
        id: `workspaceAgents.sharing.copyLink`,
        defaultMessage: `Copy link`,
        description: `Button that copies the link to a published Workspace Agent`,
      })),
      (t[54] = c),
      (t[55] = M));
  let P = !C || v?.agent.latest_published_version_id == null,
    pe;
  t[56] !== a ||
  t[57] !== v?.agent.viewer_capability ||
  t[58] !== D ||
  t[59] !== O ||
  t[60] !== s
    ? ((pe = () => (
        J(s, {
          agentId: a,
          actionType: K.CHATGPT_AGENT_BUILDER_ACTION_TYPE_SHARE_LINK_COPY,
          source: G.CHATGPT_AGENT_BUILDER_SOURCE_SHARE_MODAL,
          page: q.CHATGPT_AGENT_BUILDER_PAGE_EDITOR_INSTRUCTIONS,
          isPublished: !0,
          isReadonly:
            v?.agent.viewer_capability !== `hermes_admin` &&
            v?.agent.viewer_capability !== `hermes_write`,
          isPreviewVersion: !1,
          share: { visibility: Q(D, O) },
        }),
        i(f(a))
      )),
      (t[56] = a),
      (t[57] = v?.agent.viewer_capability),
      (t[58] = D),
      (t[59] = O),
      (t[60] = s),
      (t[61] = pe))
    : (pe = t[61]);
  let F;
  t[62] !== M || t[63] !== P || t[64] !== pe
    ? ((F = (0, $.jsx)(te, { buttonText: M, isDisabled: P, onCopy: pe })),
      (t[62] = M),
      (t[63] = P),
      (t[64] = pe),
      (t[65] = F))
    : (F = t[65]);
  let I;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, $.jsx)(g, {
        id: `workspaceAgents.sharing.done`,
        defaultMessage: `Done`,
        description: `Button that closes a Workspace Agent's sharing settings`,
      })),
      (t[66] = I))
    : (I = t[66]);
  let L;
  t[67] !== S || t[68] !== o
    ? ((L = (0, $.jsx)(ne, {
        color: `secondary`,
        disabled: S,
        onClick: o,
        children: I,
      })),
      (t[67] = S),
      (t[68] = o),
      (t[69] = L))
    : (L = t[69]);
  let R;
  t[70] !== F || t[71] !== L
    ? ((R = (0, $.jsxs)($.Fragment, { children: [F, L] })),
      (t[70] = F),
      (t[71] = L),
      (t[72] = R))
    : (R = t[72]);
  let z;
  t[73] === A
    ? (z = t[74])
    : ((z = (0, $.jsx)(h, { children: A })), (t[73] = A), (t[74] = z));
  let B;
  t[75] !== n ||
  t[76] !== r ||
  t[77] !== a ||
  t[78] !== v ||
  t[79] !== y ||
  t[80] !== m ||
  t[81] !== x ||
  t[82] !== b ||
  t[83] !== u ||
  t[84] !== C
    ? ((B =
        C && m === !0 && b != null && x == null && v != null && y == null
          ? (0, $.jsx)(Ke, {
              accountId: n,
              accountUserId: r,
              agentId: a,
              portalContainer: u,
            })
          : null),
      (t[75] = n),
      (t[76] = r),
      (t[77] = a),
      (t[78] = v),
      (t[79] = y),
      (t[80] = m),
      (t[81] = x),
      (t[82] = b),
      (t[83] = u),
      (t[84] = C),
      (t[85] = B))
    : (B = t[85]);
  let V;
  t[86] !== ce || t[87] !== C
    ? ((V =
        ce && C
          ? (0, $.jsx)(h, {
              children: (0, $.jsx)(Te, {
                type: `error`,
                content: (0, $.jsx)(g, {
                  id: `workspaceAgents.sharing.saveFailed`,
                  defaultMessage: `Couldn’t update access. Check the current settings and try again`,
                  description: `Error when saving an agent's access settings fails`,
                }),
              }),
            })
          : null),
      (t[86] = ce),
      (t[87] = C),
      (t[88] = V))
    : (V = t[88]);
  let H;
  return (
    t[89] !== S ||
    t[90] !== o ||
    t[91] !== R ||
    t[92] !== z ||
    t[93] !== B ||
    t[94] !== V
      ? ((H = (0, $.jsxs)(W, {
          onClose: o,
          isDismissalDisabled: S,
          onPortalContainerChange: d,
          title: fe,
          subtitle: j,
          footer: R,
          children: [z, B, V],
        })),
        (t[89] = S),
        (t[90] = o),
        (t[91] = R),
        (t[92] = z),
        (t[93] = B),
        (t[94] = V),
        (t[95] = H))
      : (H = t[95]),
    H
  );
}
function Q(e, t) {
  return t
    ? Ve.CHATGPT_AGENT_BUILDER_SHARE_VISIBILITY_DIRECTORY
    : e
      ? Ve.CHATGPT_AGENT_BUILDER_SHARE_VISIBILITY_WORKSPACE
      : Ve.CHATGPT_AGENT_BUILDER_SHARE_VISIBILITY_PRIVATE;
}
var et, tt, $;
function nt() {
  return (nt = e(() => {
    ((et = R()),
      Ie(),
      A(),
      (tt = D()),
      _(),
      I(),
      U(),
      v(),
      b(),
      Pe(),
      T(),
      L(),
      j(),
      y(),
      m(),
      c(),
      s(),
      je(),
      S(),
      V(),
      Be(),
      Le(),
      He(),
      p(),
      Z(),
      Y(),
      ($ = k()));
  }))();
}
nt();
export { $e as WorkspaceAgentSharingDialog };
//# sourceMappingURL=dialog-f02cc513723c.js.map
