import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Ey as n,
  FG as r,
  Fy as i,
  NE as a,
  Nin as o,
  Ny as s,
  Oin as c,
  PE as l,
  PG as u,
  Ty as d,
  cfn as f,
  eln as p,
  f7t as m,
  iOt as h,
  lB as g,
  lOt as _,
  mkt as v,
  sMt as y,
  sfn as b,
  tkt as x,
  uB as S,
  y7t as C,
  zT as w,
} from "./app-shared-122c56612a72.js";
import {
  B0t as T,
  GY as E,
  KY as D,
  iO as O,
  q0t as k,
  rO as A,
} from "./app-initial-69cd8dbddec5.js";
import { Xl as j, Yl as M } from "./app-primary-1a9a7a89414a.js";
import { n as N, t as P } from "./billing-analytics-5aae9385f43f.js";
function F(e) {
  let n = (0, L.c)(23),
    { isPolling: i } = e,
    a = i === void 0 || i,
    { accountId: o, email: s, isLoading: c } = r(),
    { data: l } = k(),
    u = C(x),
    { data: d } = C(S),
    {
      canViewCreditSettings: f,
      isUsageSettingsAccessLoading: p,
      plan: m,
    } = j(d?.credits?.balance != null),
    h = t(),
    g;
  n[0] === m
    ? (g = n[1])
    : ((g = D(m) || m === y.ENT26), (n[0] = m), (n[1] = g));
  let v = g,
    b = `consumer`;
  v ? (b = `workspace`) : _(m) && (b = `business`);
  let w;
  n[2] !== o || n[3] !== l || n[4] !== s || n[5] !== c || n[6] !== u
    ? ((n[2] = o), (n[3] = l), (n[4] = s), (n[5] = c), (n[6] = u), (n[7] = w))
    : (w = n[7]);
  let T;
  n[8] !== w || n[9] !== a
    ? ((T = () => {
        a && w != null && window.location.replace(w);
      }),
      (n[8] = w),
      (n[9] = a),
      (n[10] = T))
    : (T = n[10]);
  let E;
  if (
    (n[11] !== w || n[12] !== a
      ? ((E = [w, a]), (n[11] = w), (n[12] = a), (n[13] = E))
      : (E = n[13]),
    (0, R.useEffect)(T, E),
    m == null && p)
  ) {
    let e;
    return (
      n[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, z.jsx)(A, {})), (n[14] = e))
        : (e = n[14]),
      e
    );
  }
  if (w != null) {
    let e;
    return (
      n[15] === w
        ? (e = n[16])
        : ((e = (0, z.jsx)(I, { adminConsoleUrl: w })),
          (n[15] = w),
          (n[16] = e)),
      e
    );
  }
  let O = v || f,
    M = m === y.ENT26,
    N;
  return (
    n[17] !== a || n[18] !== h || n[19] !== b || n[20] !== O || n[21] !== M
      ? ((N = (0, z.jsx)(P, {
          isPolling: a,
          canViewCreditSettings: O,
          isUsdWorkspace: M,
          reduceMotion: h,
          scope: b,
        })),
        (n[17] = a),
        (n[18] = h),
        (n[19] = b),
        (n[20] = O),
        (n[21] = M),
        (n[22] = N))
      : (N = n[22]),
    N
  );
}
function I(e) {
  let t = (0, L.c)(5),
    { adminConsoleUrl: n } = e,
    r,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, z.jsx)(o, {
        id: `codex.analytics.adminConsoleRedirect.title`,
        defaultMessage: `Analytics has moved`,
        description: `Heading in Settings Analytics for Enterprise and Education workspace members, explaining that their analytics are now available in the Admin Console`,
      })),
      (i = (0, z.jsx)(o, {
        id: `codex.analytics.adminConsoleRedirect.body`,
        defaultMessage: `View your Codex and Work analytics in the Admin Console`,
        description: `Settings Analytics notice for Enterprise and Education members. Admin Console is the destination product name; Work refers to ChatGPT Work mode`,
      })),
      (t[0] = r),
      (t[1] = i))
    : ((r = t[0]), (i = t[1]));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, z.jsx)(o, {
        id: `codex.analytics.adminConsoleRedirect.link.label`,
        defaultMessage: `Open analytics`,
        description: `Button in Settings Analytics that opens the current Enterprise or Education workspace's Codex and Work analytics in the Admin Console`,
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  return (
    t[3] === n
      ? (l = t[4])
      : ((l = (0, z.jsx)(d, {
          children: (0, z.jsx)(s, {
            label: r,
            description: i,
            control: (0, z.jsx)(a, {
              href: n,
              color: `secondary`,
              children: c,
            }),
          }),
        })),
        (t[3] = n),
        (t[4] = l)),
    l
  );
}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = b()),
      m(),
      (R = f()),
      c(),
      v(),
      u(),
      T(),
      l(),
      M(),
      g(),
      w(),
      O(),
      i(),
      n(),
      E(),
      h(),
      N(),
      (z = p()));
  }))();
}
B();
export { F as UsageAnalyticsSettings };
//# sourceMappingURL=analytics-settings-3322d8b81c3e.js.map
