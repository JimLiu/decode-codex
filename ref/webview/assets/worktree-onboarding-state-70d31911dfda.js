import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DCt as t,
  GJt as n,
  HMt as r,
  KJt as i,
  KNt as a,
  OCt as o,
  R7t as s,
  WMt as c,
  _7t as l,
  cfn as u,
  f7t as d,
  m7t as f,
  qNt as p,
  sfn as m,
  y7t as h,
} from "./app-shared-122c56612a72.js";
import {
  $In as g,
  HIn as _,
  Qzt as v,
  Zzt as y,
  cin as b,
  fQt as x,
  sQt as S,
  uin as C,
  zQt as w,
} from "./app-initial-69cd8dbddec5.js";
import { n as T, t as E } from "./use-codex-worktrees-c8780d364ca5.js";
function D(e, t, n) {
  t.hostId === `local` &&
    (t.isCodexWorktree || n) &&
    e.get(M) === `eligible` &&
    e.set(M, `succeeded`);
}
function O({ prompt: e }) {
  return /\b(?:worktrees?|parallel|another task|separate task|isolat(?:e|ed|ion)|keep my changes|without disturbing)\b/i.test(
    e.trim(),
  );
}
function k(e) {
  let t = (0, A.c)(12),
    { enabled: r, entryPoint: i, isLocalModeRemote: a } = e,
    o = a !== void 0 && a,
    s = f(n),
    u = h(v),
    d = h(M),
    m = p(u.hostId),
    g;
  t[0] !== u.cwd || t[1] !== u.hostId
    ? ((g = b({ cwd: u.cwd, hostId: u.hostId })),
      (t[0] = u.cwd),
      (t[1] = u.hostId),
      (t[2] = g))
    : (g = t[2]);
  let _ = l(S, g),
    y = h(N),
    x = c(`2634243883`),
    C = c(`505458`),
    w = r && d === `eligible` && x && y,
    E;
  t[3] === w ? (E = t[4]) : ((E = { enabled: w }), (t[3] = w), (t[4] = E));
  let { data: O } = T(m, `home_page`, E),
    k = O != null && O.worktrees.length > 0,
    P,
    F;
  (t[5] !== k || t[6] !== u || t[7] !== s
    ? ((P = () => {
        D(s, u, k);
      }),
      (F = [k, u, s]),
      (t[5] = k),
      (t[6] = u),
      (t[7] = s),
      (t[8] = P),
      (t[9] = F))
    : ((P = t[8]), (F = t[9])),
    (0, j.useEffect)(P, F));
  let I =
      w &&
      C &&
      u.kind === `git` &&
      _ === `local` &&
      O != null &&
      !k &&
      i === `codex` &&
      u.hostId === `local` &&
      !o,
    L;
  return (
    t[10] === I
      ? (L = t[11])
      : ((L = { isEligible: I }), (t[10] = I), (t[11] = L)),
    L
  );
}
var A, j, M, N;
function P() {
  return (P = e(() => {
    ((A = m()),
      d(),
      (j = u()),
      E(),
      y(),
      i(),
      g(),
      a(),
      r(),
      t(),
      C(),
      w(),
      (M = o(`worktree-onboarding-state-v1`, `eligible`)),
      (N = s(_, ({ get: e }) => O({ prompt: e(x) }))));
  }))();
}
export { k as n, M as r, P as t };
//# sourceMappingURL=worktree-onboarding-state-70d31911dfda.js.map
