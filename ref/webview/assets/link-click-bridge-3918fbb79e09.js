import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  CEt as t,
  D$ as n,
  M$ as r,
  NPt as i,
  P$ as a,
  PPt as o,
  SEt as s,
  cfn as c,
  f7t as l,
  fZt as u,
  m7t as d,
  pZt as f,
  sfn as p,
  xEt as m,
} from "./app-shared-122c56612a72.js";
import {
  C6 as h,
  DPn as g,
  EPn as _,
  F6 as v,
  Ggn as y,
  Ivn as b,
  L6 as x,
  Lvn as S,
  S6 as C,
  _on as w,
  bat as T,
  cA as E,
  e_n as D,
  eyn as O,
  iyn as k,
  lA as A,
  oA as j,
  ryn as M,
  sA as N,
  uA as P,
  von as F,
  xat as I,
} from "./app-initial-69cd8dbddec5.js";
function L() {
  let e = (0, z.c)(9),
    t = d(n),
    i,
    a;
  (e[0] === t
    ? ((i = e[1]), (a = e[2]))
    : ((i = () =>
        k((e) => {
          let { href: n } = e;
          if (t.get(F) !== `codex` || r(t.value) == null || !o(t)) return;
          let i = x(n);
          i == null ||
            (i.provider === `github` &&
              !P(t, i.pullRequest.hostname, t.get(D))) ||
            g(t, {
              type: `navigation`,
              provider: i.provider,
              source: `task_link`,
              destination: i.provider,
            });
        })),
      (a = [t]),
      (e[0] = t),
      (e[1] = i),
      (e[2] = a)),
    (0, B.useEffect)(i, a));
  let c, l;
  (e[3] === t
    ? ((c = e[4]), (l = e[5]))
    : ((c = () => t.watch(R)), (l = [t]), (e[3] = t), (e[4] = c), (e[5] = l)),
    (0, B.useEffect)(c, l));
  let f, p;
  return (
    e[6] === t
      ? ((f = e[7]), (p = e[8]))
      : ((f = () =>
          M((e) => {
            let { href: n, hostId: i } = e;
            if (t.get(F) !== `codex` || r(t.value) == null || !t.get(b))
              return !1;
            let a = i ?? t.get(D),
              o = s(t.get) ? m(t.get, u().githubLinkTarget) : void 0;
            if (o != null && o !== `code-review-tab`) return !1;
            let c = x(n);
            if (
              c == null ||
              (c.provider === `github` && !P(t, c.pullRequest.hostname, a)) ||
              (o != null && !A(n, c))
            )
              return !1;
            let l = t.get(T);
            return (
              l != null &&
              N(t, l, {
                originHostId: a,
                pullRequestUrl: n,
                normalizedTarget: c,
                source: `task_link`,
              })
            );
          })),
        (p = [t]),
        (e[6] = t),
        (e[7] = f),
        (e[8] = p)),
    (0, B.useEffect)(f, p),
    null
  );
}
function R(e) {
  let { get: t } = e;
  if (t(F) !== `codex`) return;
  let n = u();
  if ((m(t, n.githubLinkTarget), m(t, n.gitHostingProvider) === `gitlab`)) {
    let e = t(T);
    e != null && t(h, { provider: `gitlab-connector`, hostId: e.hostId });
  }
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = p()),
      l(),
      f(),
      (B = c()),
      O(),
      i(),
      C(),
      a(),
      y(),
      t(),
      w(),
      S(),
      j(),
      I(),
      E(),
      v(),
      _());
  }))();
}
V();
export { L as CodeReviewLinkBridge };
//# sourceMappingURL=link-click-bridge-3918fbb79e09.js.map
