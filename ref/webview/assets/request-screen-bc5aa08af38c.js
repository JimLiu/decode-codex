import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bvt as n,
  Ejt as r,
  GJt as i,
  GS as a,
  Gvt as o,
  HD as s,
  KJt as c,
  KS as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  Rin as m,
  US as h,
  WD as g,
  WS as _,
  YS as v,
  _7t as y,
  cfn as b,
  ckt as x,
  eC as S,
  eln as C,
  f7t as w,
  kjt as T,
  m7t as E,
  mkt as D,
  sfn as O,
  tC as k,
  y7t as A,
} from "./app-shared-122c56612a72.js";
import {
  Jln as j,
  Yln as M,
  iO as N,
  nZt as P,
  rO as F,
  tZt as I,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as L,
  n as R,
  r as z,
  t as B,
} from "./requests-state-95d3a12da301.js";
function V(e) {
  let t = (0, q.c)(9),
    n = A(x),
    r;
  t[0] !== e.accountId || t[1] !== e.pluginId || t[2] !== e.teamId || t[3] !== n
    ? ((r = JSON.stringify([e.accountId, n, e.teamId, e.pluginId])),
      (t[0] = e.accountId),
      (t[1] = e.pluginId),
      (t[2] = e.teamId),
      (t[3] = n),
      (t[4] = r))
    : (r = t[4]);
  let i;
  return (
    t[5] !== e || t[6] !== r || t[7] !== n
      ? ((i = (0, Y.jsx)(H, { ...e, userId: n }, r)),
        (t[5] = e),
        (t[6] = r),
        (t[7] = n),
        (t[8] = i))
      : (i = t[8]),
    i
  );
}
function H(e) {
  let t = (0, q.c)(40),
    {
      accountId: n,
      userId: r,
      teamId: i,
      pluginId: a,
      pluginName: o,
      originUrl: s,
      onBack: c,
    } = e,
    f = y(L, n),
    p;
  t[0] !== n || t[1] !== a || t[2] !== r
    ? ((p = { accountId: n, pluginId: a, userId: r }),
      (t[0] = n),
      (t[1] = a),
      (t[2] = r),
      (t[3] = p))
    : (p = t[3]);
  let {
      data: m,
      error: v,
      isFetching: b,
      isFetchedAfterMount: x,
      refetch: S,
    } = y(z, p),
    [C, w] = (0, J.useState)(0),
    [T, E] = (0, J.useState)(!1);
  if ((!T && x && v == null && E(!0), f && T && m != null)) {
    let e = m.request ?? null,
      l;
    t[4] === S
      ? (l = t[5])
      : ((l = () => {
          S().then((e) => {
            e.isSuccess && w(U);
          });
        }),
        (t[4] = S),
        (t[5] = l));
    let u;
    return (
      t[6] !== n ||
      t[7] !== c ||
      t[8] !== s ||
      t[9] !== a ||
      t[10] !== o ||
      t[11] !== e ||
      t[12] !== l ||
      t[13] !== i ||
      t[14] !== r ||
      t[15] !== C
        ? ((u = (0, Y.jsx)(
            W,
            {
              accountId: n,
              userId: r,
              teamId: i,
              pluginId: a,
              pluginName: o,
              originUrl: s,
              request: e,
              onBack: c,
              onReload: l,
            },
            C,
          )),
          (t[6] = n),
          (t[7] = c),
          (t[8] = s),
          (t[9] = a),
          (t[10] = o),
          (t[11] = e),
          (t[12] = l),
          (t[13] = i),
          (t[14] = r),
          (t[15] = C),
          (t[16] = u))
        : (u = t[16]),
      u
    );
  }
  let D;
  t[17] === o
    ? (D = t[18])
    : ((D = (0, Y.jsx)(K, { pluginName: o })), (t[17] = o), (t[18] = D));
  let O;
  t[19] === f
    ? (O = t[20])
    : ((O = f ? null : (0, Y.jsx)(d, { ...g.unavailable })),
      (t[19] = f),
      (t[20] = O));
  let k;
  t[21] !== f || t[22] !== v || t[23] !== b || t[24] !== S
    ? ((k =
        f && v != null
          ? (0, Y.jsx)(I, {
              type: `error`,
              content: (0, Y.jsx)(d, {
                id: `settings.teams.connectionRequest.loadError`,
                defaultMessage: `Couldn't load your request`,
                description: `Error in a team's Request workspace connection dialog when checking this member's existing workspace connection request fails`,
              }),
              primaryCtaText: (0, Y.jsx)(d, { ...g.retry }),
              isPrimaryCtaDisabled: b,
              onPrimaryCtaClick: () => void S(),
            })
          : null),
      (t[21] = f),
      (t[22] = v),
      (t[23] = b),
      (t[24] = S),
      (t[25] = k))
    : (k = t[25]);
  let A;
  t[26] !== f || t[27] !== v
    ? ((A = f && v == null ? (0, Y.jsx)(F, {}) : null),
      (t[26] = f),
      (t[27] = v),
      (t[28] = A))
    : (A = t[28]);
  let j;
  t[29] !== O || t[30] !== k || t[31] !== A
    ? ((j = (0, Y.jsxs)(l, { children: [O, k, A] })),
      (t[29] = O),
      (t[30] = k),
      (t[31] = A),
      (t[32] = j))
    : (j = t[32]);
  let M;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Y.jsx)(d, {
        id: `settings.teams.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes a team or membership dialog without saving`,
      })),
      (t[33] = M))
    : (M = t[33]);
  let N;
  t[34] === c
    ? (N = t[35])
    : ((N = (0, Y.jsx)(l, {
        children: (0, Y.jsx)(_, {
          children: (0, Y.jsx)(u, {
            color: `secondary`,
            onClick: c,
            children: M,
          }),
        }),
      })),
      (t[34] = c),
      (t[35] = N));
  let P;
  return (
    t[36] !== D || t[37] !== j || t[38] !== N
      ? ((P = (0, Y.jsxs)(h, { size: `viewport`, children: [D, j, N] })),
        (t[36] = D),
        (t[37] = j),
        (t[38] = N),
        (t[39] = P))
      : (P = t[39]),
    P
  );
}
function U(e) {
  return e + 1;
}
function W(e) {
  let t = (0, q.c)(41),
    {
      accountId: r,
      userId: a,
      teamId: o,
      pluginId: s,
      pluginName: c,
      originUrl: f,
      request: p,
      onBack: g,
      onReload: v,
    } = e,
    y = E(i),
    b = m(),
    [x] = (0, J.useState)(p),
    S = x?.status === `open` ? x : null,
    [C, w] = (0, J.useState)(S?.reason ?? ``),
    [D] = (0, J.useState)(G),
    [O, k] = (0, J.useState)(`idle`),
    A = O === `saving`,
    M;
  t[0] !== r ||
  t[1] !== D ||
  t[2] !== A ||
  t[3] !== f ||
  t[4] !== S ||
  t[5] !== s ||
  t[6] !== C ||
  t[7] !== y ||
  t[8] !== O ||
  t[9] !== o ||
  t[10] !== a
    ? ((M = (e) => {
        if (
          (e.preventDefault(),
          A || O === `saved` || O === `conflict` || !C.trim())
        )
          return;
        k(`saving`);
        let t = { accountId: r, pluginId: s, userId: a };
        (async () => {
          let e = R(y, t),
            i = await n.safePost(`/admin-requests`, {
              additionalHeaders: { "x-openai-use-sheep": `1` },
              expectedIdentity: { accountId: r, userId: e },
              requestBody: {
                request:
                  S == null
                    ? {
                        operation: `create`,
                        subject: {
                          request_type: `workspace_connection`,
                          target_id: s,
                        },
                        idempotency_key: D,
                        reason: C.trim(),
                        origin_team_id: o,
                        origin_url: f,
                      }
                    : {
                        operation: `update`,
                        request_id: S.id,
                        revision: S.revision,
                        reason: C.trim(),
                      },
              },
              retry: !1,
              assertRequestCurrent: () => R(y, t),
            });
          if ((R(y, t), i.request == null))
            throw Error(`Request response is missing`);
          (await y.query.cancel(z, t),
            R(y, t),
            y.query.setData(z, t, i),
            k(
              i.request.status === `open` && i.request.reason === C.trim()
                ? `saved`
                : `conflict`,
            ));
        })().catch((e) => {
          k(e instanceof T && e.status === 409 ? `conflict` : `error`);
        });
      }),
      (t[0] = r),
      (t[1] = D),
      (t[2] = A),
      (t[3] = f),
      (t[4] = S),
      (t[5] = s),
      (t[6] = C),
      (t[7] = y),
      (t[8] = O),
      (t[9] = o),
      (t[10] = a),
      (t[11] = M))
    : (M = t[11]);
  let N;
  t[12] === c
    ? (N = t[13])
    : ((N = (0, Y.jsx)(K, { pluginName: c })), (t[12] = c), (t[13] = N));
  let P;
  t[14] !== b ||
  t[15] !== A ||
  t[16] !== v ||
  t[17] !== x ||
  t[18] !== S ||
  t[19] !== C ||
  t[20] !== O
    ? ((P =
        O === `saved`
          ? (0, Y.jsx)(l, {
              children: (0, Y.jsx)(I, {
                type: `success`,
                role: `status`,
                content:
                  S == null
                    ? (0, Y.jsx)(d, {
                        id: `settings.teams.connectionRequest.sent`,
                        defaultMessage: `Request sent to your workspace admins`,
                        description: `Success confirmation after a team member's request for a workspace connection has been saved; it does not promise email delivery`,
                      })
                    : (0, Y.jsx)(d, {
                        id: `settings.teams.connectionRequest.updated`,
                        defaultMessage: `Your request has been updated`,
                        description: `Success confirmation after a member saves a new reason on their pending workspace connection request`,
                      }),
              }),
            })
          : (0, Y.jsxs)(Y.Fragment, {
              children: [
                x == null
                  ? null
                  : (0, Y.jsxs)(l, {
                      children: [
                        (0, Y.jsx)(I, {
                          content:
                            S == null
                              ? (0, Y.jsx)(d, {
                                  id: `settings.teams.connectionRequest.closed`,
                                  defaultMessage: `Your previous request was {resolution, select, fulfilled {fulfilled} other {closed}}. You can request another connection below`,
                                  description: `Notice in a team's Request workspace connection dialog when this member's most recent request is closed. {resolution} selects fulfilled if an administrator created the connection, or closed for other outcomes`,
                                  values: { resolution: x.resolution },
                                })
                              : (0, Y.jsx)(d, {
                                  id: `settings.teams.connectionRequest.pending`,
                                  defaultMessage: `You already have a pending request for this connection. You can update your reason below`,
                                  description: `Notice in a team's Request workspace connection dialog when this member already has an open request for the same plugin anywhere in the workspace`,
                                }),
                        }),
                        x.closing_note
                          ? (0, Y.jsx)(`p`, {
                              className: `text-sm whitespace-pre-wrap select-text`,
                              children: x.closing_note,
                            })
                          : null,
                      ],
                    }),
                (0, Y.jsx)(l, {
                  children: (0, Y.jsxs)(`label`, {
                    className: `flex flex-col gap-2 text-sm font-medium text-default`,
                    children: [
                      (0, Y.jsx)(d, {
                        id: `settings.teams.connectionRequest.reason`,
                        defaultMessage: `Why do you need this connection?`,
                        description: `Label for the required reason field in a team's Request workspace connection dialog; the member explains their need to workspace administrators`,
                      }),
                      (0, Y.jsx)(j, {
                        autoFocus: !0,
                        placeholder: b.formatMessage({
                          id: `settings.teams.connectionRequest.reasonPlaceholder`,
                          defaultMessage: `Add a reason`,
                          description: `Placeholder for the reason to request a workspace connection`,
                        }),
                        required: !0,
                        rows: 4,
                        maxLength: 4e3,
                        disabled: A,
                        value: C,
                        onChange: (e) => w(e.target.value),
                      }),
                    ],
                  }),
                }),
                O === `error` || O === `conflict`
                  ? (0, Y.jsx)(l, {
                      children: (0, Y.jsx)(I, {
                        type: `error`,
                        role: `alert`,
                        content:
                          O === `conflict`
                            ? (0, Y.jsx)(d, {
                                id: `settings.teams.connectionRequest.conflict`,
                                defaultMessage: `This request changed while you were editing. Reload to see the latest version; your edits won't be saved`,
                                description: `Conflict error when a workspace connection request was updated or closed elsewhere; the adjacent reload button discards the unsaved reason and loads current data`,
                              })
                            : (0, Y.jsx)(d, {
                                id: `settings.teams.connectionRequest.saveError`,
                                defaultMessage: `Couldn't save your request. Please try again`,
                                description: `Error in a team's Request workspace connection dialog after saving fails; the member's reason is preserved for retry`,
                              }),
                        primaryCtaText:
                          O === `conflict`
                            ? (0, Y.jsx)(d, {
                                id: `settings.teams.connectionRequest.reload`,
                                defaultMessage: `Reload request`,
                                description: `Button in a workspace connection request conflict message that discards unsaved edits and retrieves the current request`,
                              })
                            : void 0,
                        onPrimaryCtaClick: O === `conflict` ? v : void 0,
                      }),
                    })
                  : null,
              ],
            })),
      (t[14] = b),
      (t[15] = A),
      (t[16] = v),
      (t[17] = x),
      (t[18] = S),
      (t[19] = C),
      (t[20] = O),
      (t[21] = P))
    : (P = t[21]);
  let F;
  t[22] === O
    ? (F = t[23])
    : ((F =
        O === `saved`
          ? (0, Y.jsx)(d, {
              id: `settings.teams.connectionRequest.done`,
              defaultMessage: `Done`,
              description: `Button returning to the team's connection settings after successfully saving a workspace connection request`,
            })
          : (0, Y.jsx)(d, {
              id: `settings.teams.dialog.cancel`,
              defaultMessage: `Cancel`,
              description: `Button that closes a team or membership dialog without saving`,
            })),
      (t[22] = O),
      (t[23] = F));
  let L;
  t[24] !== A || t[25] !== g || t[26] !== F
    ? ((L = (0, Y.jsx)(u, {
        color: `secondary`,
        disabled: A,
        onClick: g,
        children: F,
      })),
      (t[24] = A),
      (t[25] = g),
      (t[26] = F),
      (t[27] = L))
    : (L = t[27]);
  let B;
  t[28] !== A || t[29] !== S || t[30] !== C || t[31] !== O
    ? ((B =
        O === `saved`
          ? null
          : (0, Y.jsx)(u, {
              type: `submit`,
              color: `primary`,
              loading: A,
              disabled: A || !C.trim() || O === `conflict`,
              children:
                S == null
                  ? (0, Y.jsx)(d, {
                      id: `settings.teams.connectionRequest.submit`,
                      defaultMessage: `Send`,
                      description: `Primary button submitting a team member's request for an administrator to create a workspace connection`,
                    })
                  : (0, Y.jsx)(d, {
                      id: `settings.teams.connectionRequest.save`,
                      defaultMessage: `Save changes`,
                      description: `Primary button saving the edited reason on a member's existing workspace connection request`,
                    }),
            })),
      (t[28] = A),
      (t[29] = S),
      (t[30] = C),
      (t[31] = O),
      (t[32] = B))
    : (B = t[32]);
  let V;
  t[33] !== L || t[34] !== B
    ? ((V = (0, Y.jsx)(l, { children: (0, Y.jsxs)(_, { children: [L, B] }) })),
      (t[33] = L),
      (t[34] = B),
      (t[35] = V))
    : (V = t[35]);
  let H;
  return (
    t[36] !== M || t[37] !== N || t[38] !== P || t[39] !== V
      ? ((H = (0, Y.jsxs)(h, {
          as: `form`,
          size: `viewport`,
          onSubmit: M,
          children: [N, P, V],
        })),
        (t[36] = M),
        (t[37] = N),
        (t[38] = P),
        (t[39] = V),
        (t[40] = H))
      : (H = t[40]),
    H
  );
}
function G() {
  return crypto.randomUUID();
}
function K(e) {
  let n = (0, q.c)(3),
    { pluginName: r } = e,
    i;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Y.jsx)(S, {
        children: (0, Y.jsx)(d, {
          id: `settings.teams.connectionRequest.title`,
          defaultMessage: `Request workspace connection`,
          description: `Title of the screen where a team member asks their workspace administrators for a connection`,
        }),
      })),
      (n[0] = i))
    : (i = n[0]);
  let o;
  return (
    n[1] === r
      ? (o = n[2])
      : ((o = (0, Y.jsx)(l, {
          children: (0, Y.jsx)(a, {
            titleSize: `base`,
            subtitleSize: `sm`,
            title: i,
            subtitle: (0, Y.jsx)(t, {
              children: (0, Y.jsx)(d, {
                id: `settings.teams.connectionRequest.description`,
                defaultMessage: `Ask a workspace admin to add a {pluginName} workspace connection for your team`,
                description: `Explanation in a team's Request workspace connection dialog; {pluginName} is the untranslated app name, such as GitHub`,
                values: { pluginName: r },
              }),
            }),
          }),
        })),
        (n[1] = r),
        (n[2] = o)),
    o
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = O()),
      w(),
      (J = b()),
      f(),
      D(),
      o(),
      P(),
      p(),
      k(),
      v(),
      M(),
      c(),
      N(),
      B(),
      s(),
      r(),
      (Y = C()));
  }))();
}
X();
export { V as TeamConnectionRequestScreen };
//# sourceMappingURL=request-screen-bc5aa08af38c.js.map
