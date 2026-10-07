import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  EBt as n,
  MKt as r,
  Nin as i,
  Oin as a,
  Rin as o,
  ZRt as s,
  eln as c,
  f7t as l,
  m7t as u,
  nC as d,
  rC as f,
  sfn as p,
  y7t as m,
} from "./app-shared-122c56612a72.js";
import {
  $In as h,
  Fgt as g,
  HIn as _,
  Pgt as v,
  Qzt as y,
  Xin as b,
  Zzt as x,
  aGt as S,
  cin as C,
  eyn as w,
  oQt as T,
  rGt as E,
  ran as D,
  tyn as O,
  uin as k,
  zQt as A,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ld as j,
  Mc as M,
  My as N,
  Nc as P,
  Ny as F,
  Rd as I,
  vl as L,
  yl as R,
} from "./app-primary-1a9a7a89414a.js";
import { r as z, t as B } from "./worktree-onboarding-state-70d31911dfda.js";
function V(e) {
  let t = (0, H.c)(18),
    { onDismiss: n, onLearnMore: r, onNewWorktree: a } = e,
    s = o(),
    c,
    l,
    u,
    f;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, U.jsx)(i, {
        id: `composer.worktreeOnboardingBanner.title`,
        defaultMessage: `Start another task without disturbing your work`,
        description: `Title for the worktree onboarding banner`,
      })),
      (l = (0, U.jsx)(i, {
        id: `composer.worktreeOnboardingBanner.description`,
        defaultMessage: `A Git worktree gives your task its own workspace`,
        description: `Description explaining how a Git worktree isolates a task`,
      })),
      (u = (0, U.jsx)(v, { className: `icon-sm` })),
      (f = (0, U.jsx)(i, {
        id: `composer.worktreeOnboardingBanner.newWorktree`,
        defaultMessage: `New worktree`,
        description: `Action to select a new Git worktree for the current draft`,
      })),
      (t[0] = c),
      (t[1] = l),
      (t[2] = u),
      (t[3] = f))
    : ((c = t[0]), (l = t[1]), (u = t[2]), (f = t[3]));
  let p;
  t[4] === a
    ? (p = t[5])
    : ((p = { label: f, onClick: a }), (t[4] = a), (t[5] = p));
  let m;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, U.jsx)(i, {
        id: `composer.worktreeOnboardingBanner.help`,
        defaultMessage: `Learn more`,
        description: `Action to open documentation about Git worktrees`,
      })),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] === r
    ? (h = t[8])
    : ((h = { label: m, onClick: r }), (t[7] = r), (t[8] = h));
  let g;
  t[9] === s
    ? (g = t[10])
    : ((g = s.formatMessage({
        id: `composer.worktreeOnboardingBanner.dismissLabel`,
        defaultMessage: `Dismiss worktree suggestion`,
        description: `Accessible label for dismissing the worktree suggestion`,
      })),
      (t[9] = s),
      (t[10] = g));
  let _;
  t[11] !== n || t[12] !== g
    ? ((_ = { ariaLabel: g, icon: d, onClick: n }),
      (t[11] = n),
      (t[12] = g),
      (t[13] = _))
    : (_ = t[13]);
  let y;
  return (
    t[14] !== p || t[15] !== h || t[16] !== _
      ? ((y = (0, U.jsx)(N, {
          title: c,
          description: l,
          leadingVisual: u,
          primaryAction: p,
          secondaryAction: h,
          dismissAction: _,
        })),
        (t[14] = p),
        (t[15] = h),
        (t[16] = _),
        (t[17] = y))
      : (y = t[17]),
    y
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = p()), a(), F(), g(), f(), (U = c()));
  }))();
}
function G() {
  let e = (0, q.c)(9),
    r = u(_),
    i = m(y),
    a;
  e[0] === r
    ? (a = e[1])
    : ((a = () => {
        r.set(z, `dismissed`);
      }),
      (e[0] = r),
      (e[1] = a));
  let o;
  e[2] !== i.cwd || e[3] !== i.hostId || e[4] !== r
    ? ((o = () => {
        let e = r.get(T);
        (I(r, e, `worktree`, `onboarding-banner`),
          r.get(R, i.hostId) === `worktree` && t(r, n, { mode: `worktree` }),
          P(r, C({ cwd: i.cwd, hostId: i.hostId }), `worktree`),
          b());
      }),
      (e[2] = i.cwd),
      (e[3] = i.hostId),
      (e[4] = r),
      (e[5] = o))
    : (o = e[5]);
  let s;
  return (
    e[6] !== a || e[7] !== o
      ? ((s = (0, J.jsx)(V, {
          onDismiss: a,
          onLearnMore: K,
          onNewWorktree: o,
        })),
        (e[6] = a),
        (e[7] = o),
        (e[8] = s))
      : (s = e[8]),
    s
  );
}
function K(e) {
  O({ event: e, href: E, initiator: `open_in_browser_bridge` });
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = p()),
      r(),
      l(),
      S(),
      w(),
      s(),
      x(),
      h(),
      k(),
      A(),
      D(),
      W(),
      B(),
      j(),
      L(),
      M(),
      (J = c()));
  }))();
}
Y();
export { G as WorktreeOnboardingBannerController };
//# sourceMappingURL=worktree-onboarding-banner-controller-e170c91de8c8.js.map
