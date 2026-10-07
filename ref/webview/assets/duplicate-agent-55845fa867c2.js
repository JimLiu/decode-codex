import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  AOt as n,
  Bg as r,
  GJt as i,
  GS as a,
  K$ as o,
  KJt as s,
  ME as c,
  Nin as l,
  Oin as u,
  P7t as d,
  PE as f,
  Rin as p,
  U$ as m,
  UPt as h,
  US as g,
  WS as ee,
  Y5t as _,
  YPt as v,
  YS as y,
  ZS as b,
  _7t as x,
  ajt as S,
  cC as C,
  cfn as w,
  cjt as T,
  eC as E,
  eln as D,
  f7t as O,
  i7t as k,
  ikt as A,
  kOt as j,
  m7t as te,
  mkt as M,
  pC as N,
  ret as P,
  sfn as F,
  tC as I,
  vtt as L,
  zg as R,
} from "./app-shared-122c56612a72.js";
import { G7 as z, K7 as B, q7 as V } from "./app-initial-69cd8dbddec5.js";
import { i as H, t as U } from "./workspace-agent-detail-query-681e725e96bc.js";
function W(e) {
  let n = (0, q.c)(30),
    { agentId: o, onClose: s, onDeleted: u } = e,
    d = te(i),
    f = p(),
    m = r(),
    h = x(X, o),
    [_, y] = (0, J.useState)(!1),
    S;
  n[0] !== o ||
  n[1] !== f ||
  n[2] !== m ||
  n[3] !== s ||
  n[4] !== u ||
  n[5] !== _ ||
  n[6] !== d
    ? ((S = (e) => {
        if ((e.preventDefault(), _ || !d.get(X, o))) return;
        let t = d.get(A);
        t != null &&
          (y(!0),
          G(d, t, o)
            .then((e) => {
              let t = m();
              (s(),
                e &&
                  (d.get(v).success(
                    f.formatMessage({
                      id: `workspaceAgents.management.deleteSuccess`,
                      defaultMessage: `Agent deleted`,
                      description: `Success message after a Workspace Agent is deleted`,
                    }),
                  ),
                  t && u?.()));
            })
            .catch(() => {
              (s(),
                K(d, t) &&
                  d.get(v).danger(
                    f.formatMessage({
                      id: `workspaceAgents.management.deleteFailed`,
                      defaultMessage: `Failed to delete agent`,
                      description: `Error message when a Workspace Agent could not be deleted`,
                    }),
                    {
                      errorAnalytics: {
                        toastId: `workspaceAgents.management.deleteFailed`,
                      },
                    },
                  ));
            })
            .finally(() => {
              y(!1);
            }));
      }),
      (n[0] = o),
      (n[1] = f),
      (n[2] = m),
      (n[3] = s),
      (n[4] = u),
      (n[5] = _),
      (n[6] = d),
      (n[7] = S))
    : (S = n[7]);
  let C = S,
    w;
  n[8] !== s || n[9] !== _
    ? ((w = (e) => {
        !e && !_ && s();
      }),
      (n[8] = s),
      (n[9] = _),
      (n[10] = w))
    : (w = n[10]);
  let T;
  n[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Y.jsx)(E, {
        children: (0, Y.jsx)(l, {
          id: `workspaceAgents.management.deleteTitle`,
          defaultMessage: `Delete agent?`,
          description: `Title asking the user to confirm deleting a Workspace Agent`,
        }),
      })),
      (n[11] = T))
    : (T = n[11]);
  let D;
  n[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Y.jsx)(a, {
        title: T,
        subtitle: (0, Y.jsx)(t, {
          children: (0, Y.jsx)(l, {
            id: `workspaceAgents.management.deleteDescription`,
            defaultMessage: `Are you sure you want to delete this agent? This action cannot be undone.`,
            description: `Warning that deleting a Workspace Agent is permanent`,
          }),
        }),
      })),
      (n[12] = D))
    : (D = n[12]);
  let O;
  n[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Y.jsx)(l, {
        id: `workspaceAgents.management.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes a Workspace Agent management confirmation dialog`,
      })),
      (n[13] = O))
    : (O = n[13]);
  let k;
  n[14] !== s || n[15] !== _
    ? ((k = (0, Y.jsx)(c, {
        color: `secondary`,
        disabled: _,
        type: `button`,
        onClick: s,
        children: O,
      })),
      (n[14] = s),
      (n[15] = _),
      (n[16] = k))
    : (k = n[16]);
  let j = _ || !h,
    M;
  n[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, Y.jsx)(l, {
        id: `workspaceAgents.management.delete`,
        defaultMessage: `Delete`,
        description: `Button that permanently deletes a Workspace Agent`,
      })),
      (n[17] = M))
    : (M = n[17]);
  let N;
  n[18] !== _ || n[19] !== j
    ? ((N = (0, Y.jsx)(c, {
        color: `danger`,
        disabled: j,
        loading: _,
        type: `submit`,
        children: M,
      })),
      (n[18] = _),
      (n[19] = j),
      (n[20] = N))
    : (N = n[20]);
  let P;
  n[21] !== k || n[22] !== N
    ? ((P = (0, Y.jsxs)(ee, { children: [k, N] })),
      (n[21] = k),
      (n[22] = N),
      (n[23] = P))
    : (P = n[23]);
  let F;
  n[24] !== C || n[25] !== P
    ? ((F = (0, Y.jsxs)(g, { as: `form`, onSubmit: C, children: [D, P] })),
      (n[24] = C),
      (n[25] = P),
      (n[26] = F))
    : (F = n[26]);
  let I;
  return (
    n[27] !== F || n[28] !== w
      ? ((I = (0, Y.jsx)(b, {
          open: !0,
          onOpenChange: w,
          size: `compact`,
          children: F,
        })),
        (n[27] = F),
        (n[28] = w),
        (n[29] = I))
      : (I = n[29]),
    I
  );
}
async function G(e, t, n) {
  try {
    return (
      await S.safeDelete(`/hermes/agent/{agent_id}`, {
        parameters: { path: { agent_id: n } },
      }),
      K(e, t)
    );
  } finally {
    ne(e, t, n);
  }
}
function ne(e, t, r) {
  for (let i of [
    [`workspace-agents`, t],
    [`workspace-agents`, `directory`, t],
    [`workspace-agent-pins`, t],
    ...[
      `detail`,
      `builder`,
      `activity`,
      `memory`,
      `memory-file`,
      `published-versions`,
    ].map((e) => [`workspace-agent`, e, t, r]),
  ])
    n(e.queryClient, i);
}
function K(e, t) {
  return e.get(A) === t;
}
var q, J, Y, X;
function re() {
  return (re = e(() => {
    ((q = F()),
      O(),
      (J = w()),
      u(),
      M(),
      f(),
      I(),
      y(),
      h(),
      j(),
      s(),
      T(),
      R(),
      z(),
      U(),
      (Y = D()),
      (X = d(i, (e, { get: t }) => {
        if (t(B) !== !0) return !1;
        let { data: n, error: r } = t(H, e);
        return r == null && n?.agent.viewer_capability === `hermes_admin`;
      })));
  }))();
}
function ie(e) {
  let t = (0, Z.c)(3),
    { agentId: n, onSelect: r } = e,
    i = x($, n),
    a;
  return (
    t[0] !== i || t[1] !== r
      ? ((a = i ? (0, Q.jsx)(ae, { onSelect: r }) : null),
        (t[0] = i),
        (t[1] = r),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
function ae(e) {
  let t = (0, Z.c)(3),
    { onSelect: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Q.jsx)(l, {
        id: `workspaceAgents.management.duplicate`,
        defaultMessage: `Duplicate`,
        description: `Action that makes a private draft copy of a published Workspace Agent`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, Q.jsx)(C.Item, { LeftIcon: P, onSelect: n, children: r })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function oe(e) {
  let o = (0, Z.c)(39),
    { agentId: s, agentName: u, onClose: d } = e,
    f = te(i),
    h = p(),
    _ = k(),
    y = r(),
    C = x($, s),
    [w, T] = (0, se.useState)(!1),
    D;
  o[0] === u ? (D = o[1]) : ((D = u.trim()), (o[0] = u), (o[1] = D));
  let O = D,
    j;
  o[2] !== s ||
  o[3] !== h ||
  o[4] !== y ||
  o[5] !== O ||
  o[6] !== _ ||
  o[7] !== d ||
  o[8] !== w ||
  o[9] !== f
    ? ((j = async () => {
        let e = f.get(A);
        if (w || e == null || !f.get($, s)) return;
        T(!0);
        let t;
        try {
          t = await S.safePost(`/hermes/agent/{agent_id}/clone`, {
            parameters: { path: { agent_id: s } },
            requestBody: {
              name:
                O.length === 0
                  ? h.formatMessage({
                      id: `workspaceAgents.management.duplicateUnnamedName`,
                      defaultMessage: `Unnamed agent (Copy)`,
                      description: `Default name for a copy of an unnamed Workspace Agent`,
                    })
                  : h.formatMessage(
                      {
                        id: `workspaceAgents.management.duplicateName`,
                        defaultMessage: `{agentName} (Copy)`,
                        description: `Default name for a duplicated Workspace Agent`,
                      },
                      { agentName: O },
                    ),
            },
          });
        } catch {
          (T(!1),
            f.get(A) === e &&
              f.get(v).danger(
                h.formatMessage({
                  id: `workspaceAgents.management.duplicateFailed`,
                  defaultMessage: `Failed to duplicate agent`,
                  description: `Error shown when a Workspace Agent could not be duplicated`,
                }),
                {
                  errorAnalytics: {
                    toastId: `workspaceAgents.management.duplicateFailed`,
                  },
                },
              ));
          return;
        }
        n(f.queryClient, [`workspace-agents`, e, `created`]);
        let r = y() && f.get(A) === e;
        (d(), r && _(m(t.id)));
      }),
      (o[2] = s),
      (o[3] = h),
      (o[4] = y),
      (o[5] = O),
      (o[6] = _),
      (o[7] = d),
      (o[8] = w),
      (o[9] = f),
      (o[10] = j))
    : (j = o[10]);
  let M = j,
    N;
  o[11] !== d || o[12] !== w
    ? ((N = (e) => {
        !e && !w && d();
      }),
      (o[11] = d),
      (o[12] = w),
      (o[13] = N))
    : (N = o[13]);
  let P;
  o[14] === M
    ? (P = o[15])
    : ((P = (e) => {
        (e.preventDefault(), M());
      }),
      (o[14] = M),
      (o[15] = P));
  let F;
  o[16] === O
    ? (F = o[17])
    : ((F = (0, Q.jsx)(E, {
        children:
          O.length === 0
            ? (0, Q.jsx)(l, {
                id: `workspaceAgents.management.duplicateUnnamedTitle`,
                defaultMessage: `Duplicate Unnamed agent?`,
                description: `Confirmation title before duplicating an unnamed Workspace Agent`,
              })
            : (0, Q.jsx)(l, {
                id: `workspaceAgents.management.duplicateTitle`,
                defaultMessage: `Duplicate {agentName}?`,
                description: `Confirmation title before duplicating a Workspace Agent`,
                values: { agentName: O },
              }),
      })),
      (o[16] = O),
      (o[17] = F));
  let I;
  o[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Q.jsx)(t, {
        children: (0, Q.jsx)(l, {
          id: `workspaceAgents.management.duplicateDescription`,
          defaultMessage: `This won't copy channels, automations, or agent-owned app connections`,
          description: `Explains which settings are excluded when duplicating a Workspace Agent`,
        }),
      })),
      (o[18] = I))
    : (I = o[18]);
  let L;
  o[19] === F
    ? (L = o[20])
    : ((L = (0, Q.jsx)(a, { title: F, subtitle: I })),
      (o[19] = F),
      (o[20] = L));
  let R;
  o[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, Q.jsx)(l, {
        id: `workspaceAgents.management.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that closes a Workspace Agent management confirmation dialog`,
      })),
      (o[21] = R))
    : (R = o[21]);
  let z;
  o[22] !== d || o[23] !== w
    ? ((z = (0, Q.jsx)(c, {
        color: `secondary`,
        disabled: w,
        type: `button`,
        onClick: d,
        children: R,
      })),
      (o[22] = d),
      (o[23] = w),
      (o[24] = z))
    : (z = o[24]);
  let B = !C || w,
    V;
  o[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Q.jsx)(l, {
        id: `workspaceAgents.management.duplicate`,
        defaultMessage: `Duplicate`,
        description: `Action that makes a private draft copy of a published Workspace Agent`,
      })),
      (o[25] = V))
    : (V = o[25]);
  let H;
  o[26] !== w || o[27] !== B
    ? ((H = (0, Q.jsx)(c, {
        disabled: B,
        loading: w,
        type: `submit`,
        children: V,
      })),
      (o[26] = w),
      (o[27] = B),
      (o[28] = H))
    : (H = o[28]);
  let U;
  o[29] !== H || o[30] !== z
    ? ((U = (0, Q.jsxs)(ee, { children: [z, H] })),
      (o[29] = H),
      (o[30] = z),
      (o[31] = U))
    : (U = o[31]);
  let W;
  o[32] !== U || o[33] !== P || o[34] !== L
    ? ((W = (0, Q.jsxs)(g, { as: `form`, onSubmit: P, children: [L, U] })),
      (o[32] = U),
      (o[33] = P),
      (o[34] = L),
      (o[35] = W))
    : (W = o[35]);
  let G;
  return (
    o[36] !== W || o[37] !== N
      ? ((G = (0, Q.jsx)(b, {
          open: !0,
          size: `compact`,
          onOpenChange: N,
          children: W,
        })),
        (o[36] = W),
        (o[37] = N),
        (o[38] = G))
      : (G = o[38]),
    G
  );
}
var Z, se, Q, $;
function ce() {
  return (ce = e(() => {
    ((Z = F()),
      O(),
      (se = w()),
      u(),
      _(),
      M(),
      f(),
      I(),
      y(),
      N(),
      L(),
      h(),
      j(),
      s(),
      T(),
      R(),
      z(),
      o(),
      U(),
      (Q = D()),
      ($ = d(i, (e, { get: t }) => {
        if (t(V) !== !0) return !1;
        let { data: n, error: r } = t(H, e),
          i = n?.agent.viewer_capability;
        return (
          r == null &&
          n?.latest_published_version != null &&
          (i === `hermes_admin` ||
            i === `hermes_write` ||
            i === `hermes_read_config`)
        );
      })));
  }))();
}
export { W as a, ce as i, ae as n, re as o, ie as r, oe as t };
//# sourceMappingURL=duplicate-agent-55845fa867c2.js.map
