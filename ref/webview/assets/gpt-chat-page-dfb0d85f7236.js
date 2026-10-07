import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  B5t as t,
  Ejt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  Y5t as s,
  _7t as c,
  a1 as l,
  c1 as u,
  eln as d,
  f1 as f,
  f7t as p,
  kjt as m,
  m1 as h,
  n7t as g,
  p1 as _,
  sfn as v,
} from "./app-shared-122c56612a72.js";
import {
  $qt as y,
  BSn as b,
  Hyt as x,
  IY as S,
  Mqt as C,
  PY as w,
  QSn as T,
  Qqt as E,
  jqt as D,
  m9 as O,
  p9 as k,
  zyt as A,
} from "./app-initial-69cd8dbddec5.js";
function j() {
  let e = (0, M.c)(35),
    { pathname: n, search: a, hash: o, state: s } = g(),
    u;
  e[0] === n ? (u = e[1]) : ((u = _(n)), (e[0] = n), (e[1] = u));
  let { data: d, error: p, refetch: h } = c(A, u);
  if (d == null) {
    if (p != null) {
      let t;
      e[2] === p
        ? (t = e[3])
        : ((t =
            p instanceof m && p.status === 404
              ? (0, N.jsx)(i, {
                  id: `chatgptConversations.gpts.chat.notFound`,
                  defaultMessage: `GPT not found`,
                  description: `Title shown when a direct GPT chat link refers to a missing GPT or one the user cannot access`,
                })
              : (0, N.jsx)(i, {
                  id: `chatgptConversations.gpts.chat.loadError`,
                  defaultMessage: `Couldn't load this GPT`,
                  description: `Error title on a GPT chat entry page when its GPT details could not be loaded`,
                })),
          (e[2] = p),
          (e[3] = t));
      let n;
      e[4] === h ? (n = e[5]) : ((n = () => void h()), (e[4] = h), (e[5] = n));
      let a;
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = (0, N.jsx)(i, {
            id: `chatgptConversations.gpts.chat.retry`,
            defaultMessage: `Try again`,
            description: `Button on a GPT chat entry page that retries loading the GPT after a failed request`,
          })),
          (e[6] = a))
        : (a = e[6]);
      let o;
      e[7] === n
        ? (o = e[8])
        : ((o = (0, N.jsx)(r, {
            color: `secondary`,
            type: `button`,
            onClick: n,
            children: a,
          })),
          (e[7] = n),
          (e[8] = o));
      let s;
      return (
        e[9] !== t || e[10] !== o
          ? ((s = (0, N.jsx)(D, { layout: `page`, title: t, actions: o })),
            (e[9] = t),
            (e[10] = o),
            (e[11] = s))
          : (s = e[11]),
        s
      );
    }
    let t;
    return (
      e[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, N.jsx)(E, { debugName: `GptChat` })), (e[12] = t))
        : (t = e[12]),
      t
    );
  }
  let v;
  e[13] !== d.gizmo.id || e[14] !== d.gizmo.short_url
    ? ((v = d.gizmo.short_url?.trim() || d.gizmo.id),
      (e[13] = d.gizmo.id),
      (e[14] = d.gizmo.short_url),
      (e[15] = v))
    : (v = e[15]);
  let y = v,
    b;
  e[16] === d.gizmo.id
    ? (b = e[17])
    : ((b = T(d.gizmo.id)), (e[16] = d.gizmo.id), (e[17] = b));
  let x = b,
    S = x && !1,
    C;
  e[18] === y ? (C = e[19]) : ((C = f(y)), (e[18] = y), (e[19] = C));
  let O = C;
  if (x) {
    let t;
    (e[20] !== y || e[21] !== S
      ? ((t = S ? `/` : l(y)), (e[20] = y), (e[21] = S), (e[22] = t))
      : (t = e[22]),
      (O = t));
  }
  if (n !== O) {
    let n;
    e[23] !== O || e[24] !== o || e[25] !== a
      ? ((n = { pathname: O, search: a, hash: o }),
        (e[23] = O),
        (e[24] = o),
        (e[25] = a),
        (e[26] = n))
      : (n = e[26]);
    let r;
    e[27] !== d.gizmo.id || e[28] !== s || e[29] !== S
      ? ((r = S ? w(s, d.gizmo.id) : s),
        (e[27] = d.gizmo.id),
        (e[28] = s),
        (e[29] = S),
        (e[30] = r))
      : (r = e[30]);
    let i;
    return (
      e[31] !== n || e[32] !== r
        ? ((i = (0, N.jsx)(t, { replace: !0, to: n, state: r })),
          (e[31] = n),
          (e[32] = r),
          (e[33] = i))
        : (i = e[33]),
      i
    );
  }
  let j;
  return (
    e[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((j = (0, N.jsx)(k, { routeProjectId: null })), (e[34] = j))
      : (j = e[34]),
    j
  );
}
var M, N;
function P() {
  return (P = e(() => {
    ((M = v()),
      p(),
      a(),
      s(),
      o(),
      C(),
      y(),
      O(),
      n(),
      x(),
      S(),
      b(),
      u(),
      h(),
      (N = d()));
  }))();
}
P();
export { j as GptChatPage };
//# sourceMappingURL=gpt-chat-page-dfb0d85f7236.js.map
