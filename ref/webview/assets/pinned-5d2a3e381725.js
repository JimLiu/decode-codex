import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  E$ as t,
  E8t as n,
  GJt as r,
  KJt as i,
  O$ as a,
  O5t as o,
  O6t as s,
  P$ as c,
  T$ as l,
  U_t as u,
  W_t as d,
  _7t as f,
  b7t as p,
  cEt as m,
  cfn as h,
  eln as g,
  f7t as _,
  fV as v,
  ikt as y,
  lEt as b,
  m7t as x,
  mkt as S,
  p4t as C,
  sfn as w,
  skt as T,
  vYt as E,
  y7t as D,
} from "./app-shared-122c56612a72.js";
import {
  Dj as O,
  Ej as k,
  Ian as A,
  Oj as j,
  Ran as M,
  Uan as N,
  Wan as P,
  _in as F,
  aon as I,
  gin as L,
  iKt as R,
  kj as z,
  lon as B,
  rKt as V,
  son as H,
} from "./app-initial-69cd8dbddec5.js";
import { n as U, t as W } from "./format-468b1fa8d89e.js";
import { i as G, n as K, r as q, t as J } from "./queries-efc82da14bf1.js";
import { n as Y, t as ee } from "./registered-c02bb70d55b3.js";
function te(e) {
  let t = (0, X.c)(10),
    { presentation: n, fallback: i } = e,
    c = x(r),
    { pin: l, tab: u } = n,
    d = D(y),
    p = D(F),
    m = D(N),
    h = f(M, l.tabKind),
    g;
  t[0] === l.threadId
    ? (g = t[1])
    : ((g = o(l.threadId)), (t[0] = l.threadId), (t[1] = g));
  let _ = H(f(B, g)),
    v = _?.routes.find((e) => e.tabId === l.tabId && e.kind === l.tabKind),
    b = a({ pathname: l.routePath, routeTemplate: s, search: l.routeSearch }),
    S = v == null ? null : j(v);
  if (
    S == null ||
    b.routeKind !== `local-thread` ||
    b.conversationId !== l.threadId ||
    (b.hostId != null && b.hostId !== l.hostId) ||
    !p.includes(l.id) ||
    (l.accountId != null && l.accountId !== d) ||
    h?.durableRoute?.version !== v?.payloadVersion ||
    h?.isAvailableInApp?.(c) === !1 ||
    m.some(
      (e) => e.sourceThreadId === l.clientThreadId && e.tabId === l.tabId,
    ) ||
    !(
      _?.topology.right.tabIds.includes(l.tabId) ||
      _?.topology.bottom.tabIds.includes(l.tabId)
    )
  ) {
    let e;
    return (
      t[2] !== i || t[3] !== l || t[4] !== u
        ? ((e =
            u == null ? i : (0, Q.jsx)(k, { owner: l, tab: u, fallback: i })),
          (t[2] = i),
          (t[3] = l),
          (t[4] = u),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let C = `${S.hostId}:${S.path}`,
    w;
  return (
    t[6] !== S || t[7] !== n || t[8] !== C
      ? ((w = (0, Q.jsx)(ne, { file: S, presentation: n }, C)),
        (t[6] = S),
        (t[7] = n),
        (t[8] = C),
        (t[9] = w))
      : (w = t[9]),
    w
  );
}
function ne(e) {
  let t = (0, X.c)(35),
    { file: r, presentation: i } = e,
    { pin: a, tab: o, chrome: s } = i,
    c = D(T),
    u = f(m, r.hostId),
    h;
  t[0] !== c || t[1] !== r.hostId || t[2] !== r.path || t[3] !== u
    ? ((h = c && !d(r.hostId) && u.id === r.hostId && C(r.path)),
      (t[0] = c),
      (t[1] = r.hostId),
      (t[2] = r.path),
      (t[3] = u),
      (t[4] = h))
    : (h = t[4]);
  let g = h,
    _;
  t[5] === g ? (_ = t[6]) : ((_ = { enabled: g }), (t[5] = g), (t[6] = _));
  let { data: v } = f(K, r, _),
    y;
  t[7] !== g || t[8] !== v
    ? ((y = g && v?.isFile === !0 && (v.sizeBytes == null || !n(v.sizeBytes))),
      (t[7] = g),
      (t[8] = v),
      (t[9] = y))
    : (y = t[9]);
  let b = y,
    x = v?.contentKind,
    S;
  t[10] !== r.path || t[11] !== x
    ? ((S = W({ path: r.path, contentKind: x })),
      (t[10] = r.path),
      (t[11] = x),
      (t[12] = S))
    : (S = t[12]);
  let w = S,
    E = b && w !== `image` && v?.contentKind === `text`,
    O;
  t[13] === E ? (O = t[14]) : ((O = { enabled: E }), (t[13] = E), (t[14] = O));
  let { data: A } = f(q, r, O),
    j = b && w === `image`,
    M;
  t[15] === j ? (M = t[16]) : ((M = { enabled: j }), (t[15] = j), (t[16] = M));
  let { data: N } = f(J, r, M),
    P;
  t[17] === a.id
    ? (P = t[18])
    : ((P = { dndId: a.id }), (t[17] = a.id), (t[18] = P));
  let F = o?.icon ?? s?.icon,
    I = o?.title ?? a.title,
    L = a.tabId === l.PLAN,
    R;
  t[19] !== r.hostId ||
  t[20] !== r.path ||
  t[21] !== F ||
  t[22] !== I ||
  t[23] !== L
    ? ((R = (0, Q.jsx)(ee, {
        hostId: r.hostId,
        path: r.path,
        icon: F,
        title: I,
        hideFilePath: L,
      })),
      (t[19] = r.hostId),
      (t[20] = r.path),
      (t[21] = F),
      (t[22] = I),
      (t[23] = L),
      (t[24] = R))
    : (R = t[24]);
  let z;
  t[25] !== P || t[26] !== R
    ? ((z = (0, Q.jsx)(p, { scope: V, value: P, children: R })),
      (t[25] = P),
      (t[26] = R),
      (t[27] = z))
    : (z = t[27]);
  let B = z,
    H = `${v != null}:${A != null}:${N?.contentsBase64 != null}`,
    U;
  t[28] !== B || t[29] !== a || t[30] !== o
    ? ((U = o == null ? B : (0, Q.jsx)(k, { owner: a, tab: o, fallback: B })),
      (t[28] = B),
      (t[29] = a),
      (t[30] = o),
      (t[31] = U))
    : (U = t[31]);
  let G;
  return (
    t[32] !== H || t[33] !== U
      ? ((G = (0, Q.jsx)(Z.Fragment, { children: U }, H)),
        (t[32] = H),
        (t[33] = U),
        (t[34] = G))
      : (G = t[34]),
    G
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = w()),
      _(),
      E(),
      (Z = h()),
      u(),
      v(),
      P(),
      L(),
      R(),
      O(),
      A(),
      S(),
      i(),
      c(),
      b(),
      t(),
      I(),
      U(),
      G(),
      Y(),
      z(),
      (Q = g()));
  }))();
}
$();
export { te as PinnedFileThumbnail };
//# sourceMappingURL=pinned-5d2a3e381725.js.map
