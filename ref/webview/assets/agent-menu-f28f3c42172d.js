import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A7 as t,
  Am as n,
  BS as r,
  C5 as i,
  GJt as a,
  H$ as o,
  K$ as s,
  KJt as c,
  Nin as l,
  Oin as u,
  Rin as d,
  UPt as f,
  VS as p,
  YPt as m,
  _7t as h,
  cC as g,
  cfn as _,
  eln as v,
  f7t as y,
  jm as b,
  m7t as x,
  ntt as S,
  oC as C,
  pC as w,
  sfn as T,
  vtt as E,
} from "./app-shared-122c56612a72.js";
import { _Y as D, gY as O, hY as k } from "./app-initial-69cd8dbddec5.js";
import { n as A, t as j } from "./link-copied-toast-6adfe4dfed19.js";
import { i as M, t as N } from "./workspace-agent-detail-query-681e725e96bc.js";
import {
  a as P,
  i as F,
  o as I,
  r as L,
  t as R,
} from "./duplicate-agent-55845fa867c2.js";
function z(e) {
  let s = (0, V.c)(34),
    { agent: c, isPublished: u, onDeleted: f, onPinError: p } = e,
    _ = x(a),
    v = d(),
    y = h(D, c.id),
    [b, S] = (0, H.useState)(!1),
    [w, T] = (0, H.useState)(null),
    [E, k] = (0, H.useState)(!1),
    j;
  s[0] === v
    ? (j = s[1])
    : ((j = v.formatMessage({
        id: `workspaceAgents.index.moreActions`,
        defaultMessage: `More actions`,
        description: `Accessible label for an agent row action menu`,
      })),
      (s[0] = v),
      (s[1] = j));
  let M;
  s[2] === j
    ? (M = s[3])
    : ((M = (0, U.jsx)(n, { label: j })), (s[2] = j), (s[3] = M));
  let N;
  s[4] !== c.icon ||
  s[5] !== c.id ||
  s[6] !== c.name ||
  s[7] !== v ||
  s[8] !== y ||
  s[9] !== u ||
  s[10] !== p ||
  s[11] !== E ||
  s[12] !== _
    ? ((N = u
        ? (0, U.jsxs)(U.Fragment, {
            children: [
              (0, U.jsx)(g.Item, {
                LeftIcon: i,
                onSelect: () => {
                  r(o(c.id)).then((e) => {
                    e && A(_);
                  });
                },
                children: (0, U.jsx)(l, {
                  id: `workspaceAgents.index.copyLink`,
                  defaultMessage: `Copy link`,
                  description: `Action that copies an agent link`,
                }),
              }),
              (0, U.jsx)(g.Item, {
                disabled: y == null || E,
                LeftIcon: t,
                onSelect: () => {
                  y == null ||
                    E ||
                    (p?.(!1),
                    k(!0),
                    O(_, { id: c.id, name: c.name, icon: c.icon }, !y)
                      .catch(() => {
                        p == null
                          ? _.get(m).danger(
                              v.formatMessage({
                                id: `workspaceAgents.index.pinFailed`,
                                defaultMessage: `Couldn’t update agent pin`,
                                description: `Error message when an agent pin cannot be updated`,
                              }),
                              {
                                errorAnalytics: {
                                  toastId: `workspaceAgents.index.pinFailed`,
                                },
                              },
                            )
                          : p(!0);
                      })
                      .finally(() => k(!1)));
                },
                children: y
                  ? (0, U.jsx)(l, {
                      id: `workspaceAgents.index.unpin`,
                      defaultMessage: `Unpin from sidebar`,
                      description: `Action that removes an agent from the sidebar`,
                    })
                  : (0, U.jsx)(l, {
                      id: `workspaceAgents.index.pin`,
                      defaultMessage: `Pin to sidebar`,
                      description: `Action that pins an agent to the sidebar`,
                    }),
              }),
            ],
          })
        : null),
      (s[4] = c.icon),
      (s[5] = c.id),
      (s[6] = c.name),
      (s[7] = v),
      (s[8] = y),
      (s[9] = u),
      (s[10] = p),
      (s[11] = E),
      (s[12] = _),
      (s[13] = N))
    : (N = s[13]);
  let F;
  s[14] !== c.id || s[15] !== b
    ? ((F = b
        ? (0, U.jsxs)(U.Fragment, {
            children: [
              (0, U.jsx)(L, { agentId: c.id, onSelect: () => T(`duplicate`) }),
              (0, U.jsx)(B, { agentId: c.id, onSelect: () => T(`delete`) }),
            ],
          })
        : null),
      (s[14] = c.id),
      (s[15] = b),
      (s[16] = F))
    : (F = s[16]);
  let I;
  s[17] !== b || s[18] !== M || s[19] !== N || s[20] !== F
    ? ((I = (0, U.jsxs)(C, {
        align: `end`,
        contentWidth: `xs`,
        open: b,
        onOpenChange: S,
        triggerButton: M,
        children: [N, F],
      })),
      (s[17] = b),
      (s[18] = M),
      (s[19] = N),
      (s[20] = F),
      (s[21] = I))
    : (I = s[21]);
  let z;
  s[22] !== c.id || s[23] !== w || s[24] !== f
    ? ((z =
        w === `delete`
          ? (0, U.jsx)(P, {
              agentId: c.id,
              onClose: () => T(null),
              onDeleted: f,
            })
          : null),
      (s[22] = c.id),
      (s[23] = w),
      (s[24] = f),
      (s[25] = z))
    : (z = s[25]);
  let W;
  s[26] !== c.id || s[27] !== c.name || s[28] !== w
    ? ((W =
        w === `duplicate`
          ? (0, U.jsx)(R, {
              agentId: c.id,
              agentName: c.name,
              onClose: () => T(null),
            })
          : null),
      (s[26] = c.id),
      (s[27] = c.name),
      (s[28] = w),
      (s[29] = W))
    : (W = s[29]);
  let G;
  return (
    s[30] !== I || s[31] !== z || s[32] !== W
      ? ((G = (0, U.jsxs)(U.Fragment, { children: [I, z, W] })),
        (s[30] = I),
        (s[31] = z),
        (s[32] = W),
        (s[33] = G))
      : (G = s[33]),
    G
  );
}
function B(e) {
  let t = (0, V.c)(4),
    { agentId: n, onSelect: r } = e,
    { data: i, error: a } = h(M, n),
    o;
  return (
    t[0] !== i?.agent || t[1] !== a || t[2] !== r
      ? ((o =
          a == null && i?.agent.viewer_capability === `hermes_admin`
            ? (0, U.jsx)(g.Item, {
                LeftIcon: S,
                tone: `danger`,
                onSelect: r,
                children: (0, U.jsx)(l, {
                  id: `workspaceAgents.management.delete`,
                  defaultMessage: `Delete`,
                  description: `Button that permanently deletes a Workspace Agent`,
                }),
              })
            : null),
        (t[0] = i?.agent),
        (t[1] = a),
        (t[2] = r),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = T()),
      y(),
      (H = _()),
      u(),
      w(),
      E(),
      b(),
      f(),
      c(),
      j(),
      p(),
      I(),
      F(),
      s(),
      N(),
      k(),
      (U = v()));
  }))();
}
export { W as n, z as t };
//# sourceMappingURL=agent-menu-f28f3c42172d.js.map
