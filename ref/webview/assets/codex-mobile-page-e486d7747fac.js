import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as t,
  GJt as n,
  KJt as r,
  KNt as i,
  Y5t as a,
  _7t as o,
  cfn as s,
  cq as c,
  dYt as l,
  eln as u,
  f7t as d,
  i7t as f,
  m7t as p,
  oq as m,
  sfn as h,
  uYt as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  bHt as v,
  m_n as y,
  p_n as b,
  xHt as x,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as S,
  c as C,
  l as w,
  r as T,
} from "./codex-mobile-setup-dialog-bdb46f38556e.js";
import {
  a as E,
  i as D,
  n as O,
  r as k,
  t as A,
} from "./codex-mobile-setup-flow-f2a9b4b6e91c.js";
function j() {
  let e = (0, N.c)(8),
    r = p(n),
    i = o(c, t),
    a = _(C) ?? `auto`,
    s;
  e[0] === r ? (s = e[1]) : ((s = b(r)), (e[0] = r), (e[1] = s));
  let { data: u, isError: d, isFetching: f, isPending: m } = l(s);
  if (m || i == null) return null;
  let h;
  return (
    e[2] !== d || e[3] !== f || e[4] !== u || e[5] !== i.status || e[6] !== a
      ? ((h = (0, F.jsx)(M, {
          isMfaSetupRequiredError: d,
          isMfaSetupRequiredFetching: f,
          mfaSetupRequired: u,
          remoteControlStatus: i.status,
          setupStepDebugOverride: a,
        })),
        (e[2] = d),
        (e[3] = f),
        (e[4] = u),
        (e[5] = i.status),
        (e[6] = a),
        (e[7] = h))
      : (h = e[7]),
    h
  );
}
function M(e) {
  let t = (0, N.c)(13),
    {
      isMfaSetupRequiredError: n,
      isMfaSetupRequiredFetching: r,
      mfaSetupRequired: i,
      remoteControlStatus: a,
      setupStepDebugOverride: o,
    } = e,
    s = f(),
    [c] = (0, P.useState)(a);
  if (r) return null;
  if (
    E({
      isMfaSetupRequiredError: n,
      mfaSetupRequired: i,
      initialRemoteControlStatus: c,
      remoteControlStatus: a,
      setupStepDebugOverride: o,
    })
  ) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, F.jsx)(v.MainContentLayout, { layout: `full-bleed` })),
        (t[0] = e))
      : (e = t[0]);
    let r;
    t[1] !== n || t[2] !== i || t[3] !== a
      ? ((r = k({
          isMfaSetupRequiredError: n,
          mfaSetupRequired: i,
          remoteControlStatus: a,
        })),
        (t[1] = n),
        (t[2] = i),
        (t[3] = a),
        (t[4] = r))
      : (r = t[4]);
    let o;
    t[5] === s
      ? (o = t[6])
      : ((o = () => {
          s(`/`);
        }),
        (t[5] = s),
        (t[6] = o));
    let c;
    return (
      t[7] !== r || t[8] !== o
        ? ((c = (0, F.jsxs)(F.Fragment, {
            children: [
              e,
              (0, F.jsx)(A, { initialStep: r, onClose: o, variant: `page` }),
            ],
          })),
          (t[7] = r),
          (t[8] = o),
          (t[9] = c))
        : (c = t[9]),
      c
    );
  }
  let l;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, F.jsx)(v.MainContentLayout, { layout: `full-bleed` })),
      (t[10] = l))
    : (l = t[10]);
  let u;
  return (
    t[11] === s
      ? (u = t[12])
      : ((u = (0, F.jsxs)(F.Fragment, {
          children: [
            l,
            (0, F.jsx)(T, {
              onManageConnections: () => {
                s(`/settings/connections`);
              },
            }),
          ],
        })),
        (t[11] = s),
        (t[12] = u)),
    u
  );
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = h()),
      g(),
      d(),
      (P = s()),
      a(),
      m(),
      x(),
      r(),
      i(),
      w(),
      O(),
      y(),
      D(),
      S(),
      (F = u()));
  }))();
}
I();
export { j as CodexMobilePage };
//# sourceMappingURL=codex-mobile-page-e486d7747fac.js.map
