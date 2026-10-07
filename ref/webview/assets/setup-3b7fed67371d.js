import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bvt as t,
  FE as n,
  Gvt as r,
  IE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  QJt as l,
  Y5t as u,
  ZJt as d,
  cfn as f,
  d7t as p,
  eln as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
import {
  c as g,
  i as _,
  l as v,
  s as y,
  t as b,
  u as x,
} from "./manager-f9d6c05b442c.js";
import { a as S, i as C } from "./setup-layout-8dc29eda19cd.js";
function w(e) {
  let t = (0, D.c)(15),
    {
      accountId: n,
      profileId: r,
      feedId: i,
      profilePicker: s,
      onCreated: c,
      onExit: l,
    } = e,
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, k.jsx)(o, {
        id: `businessProfiles.feeds.allProducts`,
        defaultMessage: `All products`,
        description: `Return from product feed setup to the Products tab, including when loading the profile fails`,
      })),
      (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] === l
    ? (d = t[2])
    : ((d = (0, k.jsx)(`div`, {
        children: (0, k.jsx)(a, { color: `ghost`, onClick: l, children: u }),
      })),
      (t[1] = l),
      (t[2] = d));
  let f;
  t[3] !== n ||
  t[4] !== i ||
  t[5] !== c ||
  t[6] !== l ||
  t[7] !== r ||
  t[8] !== s
    ? ((f = (e) =>
        i == null
          ? (0, k.jsx)(T, {
              accountId: n,
              manager: e,
              profilePicker: s,
              onCreated: c,
              onExit: l,
            })
          : (0, k.jsx)(y, {
              accountId: n,
              profileId: r,
              feedId: i,
              manager: e,
              onExit: l,
            })),
      (t[3] = n),
      (t[4] = i),
      (t[5] = c),
      (t[6] = l),
      (t[7] = r),
      (t[8] = s),
      (t[9] = f))
    : (f = t[9]);
  let p;
  return (
    t[10] !== n || t[11] !== r || t[12] !== d || t[13] !== f
      ? ((p = (0, k.jsx)(`div`, {
          className: `flex h-full min-h-0 min-w-0 flex-col`,
          children: (0, k.jsx)(b, {
            accountId: n,
            profileId: r,
            fallbackAction: d,
            children: f,
          }),
        })),
        (t[10] = n),
        (t[11] = r),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function T(e) {
  let r = (0, D.c)(38),
    { accountId: i, manager: s, profilePicker: c, onCreated: u, onExit: d } = e,
    [, f] = p(),
    [m] = (0, O.useState)(E),
    [h, g] = (0, O.useState)(`choose`),
    _;
  r[0] !== i || r[1] !== s.profile.business_profile_id || r[2] !== m
    ? ((_ = () =>
        t.safePost(`/shopping/business-profiles/{business_profile_id}/feeds`, {
          additionalHeaders: { "ChatGPT-Account-ID": i },
          parameters: {
            path: { business_profile_id: s.profile.business_profile_id },
          },
          requestBody: { create_request_id: m },
          expectedErrorStatuses: [400, 401, 403, 404, 409, 422, 429],
        })),
      (r[0] = i),
      (r[1] = s.profile.business_profile_id),
      (r[2] = m),
      (r[3] = _))
    : (_ = r[3]);
  let y;
  r[4] !== u || r[5] !== _
    ? ((y = { mutationFn: _, onSuccess: u, retry: !1 }),
      (r[4] = u),
      (r[5] = _),
      (r[6] = y))
    : (y = r[6]);
  let { data: b, error: x, isPending: S, mutate: w, mutateAsync: T } = l(y),
    A;
  r[7] !== b || r[8] !== T
    ? ((A = async function () {
        return (b ?? (await T())).feed_id;
      }),
      (r[7] = b),
      (r[8] = T),
      (r[9] = A))
    : (A = r[9]);
  let j = A,
    M;
  r[10] !== b ||
  r[11] !== s.profile.business_profile_id ||
  r[12] !== w ||
  r[13] !== f
    ? ((M = function (e) {
        g(e);
        let t = (t) => {
          f(
            {
              tab: `products`,
              profile: s.profile.business_profile_id,
              feed: t,
              [e]: `1`,
            },
            { replace: !0 },
          );
        };
        b == null
          ? w(void 0, { onSuccess: (e) => t(e.feed_id) })
          : t(b.feed_id);
      }),
      (r[10] = b),
      (r[11] = s.profile.business_profile_id),
      (r[12] = w),
      (r[13] = f),
      (r[14] = M))
    : (M = r[14]);
  let N = M;
  if (h !== `choose`) {
    let e;
    r[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => g(`choose`)), (r[15] = e))
      : (e = r[15]);
    let t;
    r[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, k.jsx)(o, {
          id: `businessProfiles.feeds.uploadBack`,
          defaultMessage: `Back`,
          description: `Cancel the current file selection and return to the prior step`,
        })),
        (r[16] = t))
      : (t = r[16]);
    let i;
    r[17] === S
      ? (i = r[18])
      : ((i = (0, k.jsx)(`div`, {
          children: (0, k.jsx)(a, {
            color: `ghost`,
            onClick: e,
            disabled: S,
            children: t,
          }),
        })),
        (r[17] = S),
        (r[18] = i));
    let s;
    r[19] !== x || r[20] !== h || r[21] !== N
      ? ((s =
          x == null
            ? (0, k.jsx)(n, {})
            : (0, k.jsx)(C, { error: x, onRetry: () => N(h) })),
        (r[19] = x),
        (r[20] = h),
        (r[21] = N),
        (r[22] = s))
      : (s = r[22]);
    let c;
    return (
      r[23] !== i || r[24] !== s
        ? ((c = (0, k.jsxs)(`div`, {
            className: `flex flex-col gap-4 p-6`,
            children: [i, s],
          })),
          (r[23] = i),
          (r[24] = s),
          (r[25] = c))
        : (c = r[25]),
      c
    );
  }
  let P = b == null,
    F = b == null ? c : void 0,
    I,
    L;
  r[26] === N
    ? ((I = r[27]), (L = r[28]))
    : ((I = () => N(`sftp`)),
      (L = () => N(`hosted`)),
      (r[26] = N),
      (r[27] = I),
      (r[28] = L));
  let R;
  return (
    r[29] !== i ||
    r[30] !== j ||
    r[31] !== s ||
    r[32] !== d ||
    r[33] !== P ||
    r[34] !== F ||
    r[35] !== I ||
    r[36] !== L
      ? ((R = (0, k.jsx)(v, {
          accountId: i,
          manager: s,
          getFeedId: j,
          allowManualEntry: P,
          profilePicker: F,
          onClose: d,
          onSubmitted: d,
          onSftp: I,
          onUseHosted: L,
        })),
        (r[29] = i),
        (r[30] = j),
        (r[31] = s),
        (r[32] = d),
        (r[33] = P),
        (r[34] = F),
        (r[35] = I),
        (r[36] = L),
        (r[37] = R))
      : (R = r[37]),
    R
  );
}
function E() {
  return crypto.randomUUID();
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = h()),
      d(),
      (O = f()),
      s(),
      u(),
      r(),
      c(),
      i(),
      _(),
      g(),
      S(),
      x(),
      (k = m()));
  }))();
}
A();
export { w as FeedSetup };
//# sourceMappingURL=setup-3b7fed67371d.js.map
