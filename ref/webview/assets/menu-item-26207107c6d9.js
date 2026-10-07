import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  FG as n,
  GJt as r,
  J7 as i,
  KJt as a,
  Nin as o,
  Oin as s,
  P3 as c,
  PG as l,
  ZRt as u,
  _7t as d,
  cC as f,
  eln as p,
  f7t as m,
  fOt as h,
  iOt as g,
  m7t as _,
  pC as v,
  sfn as y,
  vtt as b,
} from "./app-shared-122c56612a72.js";
import {
  B0t as x,
  V0t as S,
  jX as C,
  kX as w,
} from "./app-initial-69cd8dbddec5.js";
import { r as T, s as E } from "./workspace-f4d3d9a660a8.js";
import {
  i as D,
  l as O,
  r as k,
  u as A,
} from "./workspace-discovery-a1f3cdfe0ae8.js";
import { n as j, t as M } from "./open-discovery-4b3983d9365b.js";
function N(e) {
  let a = (0, L.c)(15),
    { placement: s, onSelect: l } = e,
    u = _(r),
    { userId: p, accountId: m, authMethod: h } = n(),
    g = p ?? null,
    v = m ?? null,
    y;
  a[0] !== g || a[1] !== v
    ? ((y = { userId: g, accountId: v }), (a[0] = g), (a[1] = v), (a[2] = y))
    : (y = a[2]);
  let { data: b } = d(w, y),
    { data: x } = S(),
    C = T(x).filter(I),
    E = C.length === 1 && C[0]?.isPersonalWorkspace;
  if (
    h !== `chatgpt` ||
    p == null ||
    x == null ||
    x.accounts?.some(F) ||
    (s === `profile`) !== E ||
    !((b != null && O(b)) || (s === `account` && C.some(P)))
  )
    return null;
  let D;
  a[3] === s
    ? (D = a[4])
    : ((D = s === `profile` ? (0, R.jsx)(c, {}) : (0, R.jsx)(i, {})),
      (a[3] = s),
      (a[4] = D));
  let A;
  a[5] !== l || a[6] !== u || a[7] !== p
    ? ((A = () => {
        (l?.(), t(u, k, { location: `expanded_sidebar` }), j(u, p));
      }),
      (a[5] = l),
      (a[6] = u),
      (a[7] = p),
      (a[8] = A))
    : (A = a[8]);
  let M;
  a[9] === s
    ? (M = a[10])
    : ((M =
        s === `profile`
          ? (0, R.jsx)(o, {
              id: `workspaceDiscovery.find`,
              defaultMessage: `Find workspaces`,
              description: `Profile menu item that opens workspace discovery`,
            })
          : (0, R.jsx)(o, {
              id: `workspaceDiscovery.createOrJoin`,
              defaultMessage: `Create or join a workspace`,
              description: `Account submenu item that opens workspace discovery and creation`,
            })),
      (a[9] = s),
      (a[10] = M));
  let N;
  return (
    a[11] !== D || a[12] !== A || a[13] !== M
      ? ((N = (0, R.jsx)(f.Item, { leftIcon: D, onSelect: A, children: M })),
        (a[11] = D),
        (a[12] = A),
        (a[13] = M),
        (a[14] = N))
      : (N = a[14]),
    N
  );
}
function P(e) {
  return !e.isPersonalWorkspace;
}
function F(e) {
  return h(e.plan_type);
}
function I(e) {
  return !e.isDeactivated;
}
var L, R;
function z() {
  return (z = e(() => {
    ((L = y()),
      D(),
      m(),
      s(),
      l(),
      C(),
      x(),
      v(),
      b(),
      u(),
      a(),
      E(),
      g(),
      A(),
      M(),
      (R = p()));
  }))();
}
z();
export { N as WorkspaceDiscoveryMenuItem };
//# sourceMappingURL=menu-item-26207107c6d9.js.map
