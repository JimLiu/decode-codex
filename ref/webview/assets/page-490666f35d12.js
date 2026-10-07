import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dqt as t,
  GJt as n,
  KJt as r,
  Lun as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  cfn as l,
  dYt as u,
  eln as d,
  f7t as f,
  kqt as p,
  m7t as m,
  sfn as h,
  uYt as g,
  vYt as _,
  wE as v,
} from "./app-shared-122c56612a72.js";
import {
  AP as y,
  Cd as b,
  Sd as x,
  kP as S,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  r as D,
  t as O,
} from "./card-7d318b0c6878.js";
import { n as k, t as A } from "./status-8681de474177.js";
import { n as j, t as M } from "./page-layout-7737b945e937.js";
function N(e) {
  let r = (0, P.c)(62),
    {
      accountId: i,
      accountUserId: s,
      userId: c,
      threadId: l,
      requestId: d,
      roomId: f,
      messageId: p,
    } = e,
    h = m(n),
    g;
  r[0] !== i || r[1] !== s || r[2] !== h || r[3] !== c
    ? ((g = () => S({ scope: h, accountId: i, accountUserId: s, userId: c })),
      (r[0] = i),
      (r[1] = s),
      (r[2] = h),
      (r[3] = c),
      (r[4] = g))
    : (g = r[4]);
  let [_] = (0, F.useState)(g),
    [v, y] = (0, F.useState)(null),
    b;
  r[5] !== i ||
  r[6] !== p ||
  r[7] !== d ||
  r[8] !== f ||
  r[9] !== l ||
  r[10] !== c
    ? ((b = [`messaging-elicitation-page`, i, c, l, d, f, p]),
      (r[5] = i),
      (r[6] = p),
      (r[7] = d),
      (r[8] = f),
      (r[9] = l),
      (r[10] = c),
      (r[11] = b))
    : (b = r[11]);
  let w;
  r[12] !== _ || r[13] !== p || r[14] !== f
    ? ((w = (e) => {
        let { signal: t } = e;
        return _.elicitations.read(f, p, t);
      }),
      (r[12] = _),
      (r[13] = p),
      (r[14] = f),
      (r[15] = w))
    : (w = r[15]);
  let T;
  r[16] !== b || r[17] !== w
    ? ((T = { queryKey: b, queryFn: w, staleTime: 0, retry: !1 }),
      (r[16] = b),
      (r[17] = w),
      (r[18] = T))
    : (T = r[18]);
  let { data: E, isPending: k, isError: j, isFetching: N, refetch: L } = u(T),
    R = E?.elicitation,
    z = v != null && v === E?.request_fingerprint,
    B;
  r[19] !== j || r[20] !== R || r[21] !== d || r[22] !== l || r[23] !== z
    ? ((B =
        (!j || z) &&
        R != null &&
        (l === void 0 || R.thread_id === l) &&
        (d === void 0 || R.request_id === d)
          ? C(R)
          : null),
      (r[19] = j),
      (r[20] = R),
      (r[21] = d),
      (r[22] = l),
      (r[23] = z),
      (r[24] = B))
    : (B = r[24]);
  let V = B;
  if (V == null || R == null || E == null) {
    let e = k ? `connecting` : `unavailable`,
      t;
    r[25] !== j || r[26] !== N || r[27] !== L
      ? ((t = j
          ? (0, I.jsx)(a, {
              color: `secondary`,
              disabled: N,
              onClick: () => void L(),
              children: (0, I.jsx)(o, {
                id: `elicitation.page.retry`,
                defaultMessage: `Check again`,
                description: `Button to reconnect and look for the same pending request without starting a new agent turn`,
              }),
            })
          : null),
        (r[25] = j),
        (r[26] = N),
        (r[27] = L),
        (r[28] = t))
      : (t = r[28]);
    let n;
    return (
      r[29] !== e || r[30] !== t
        ? ((n = (0, I.jsx)(M, {
            children: (0, I.jsx)(A, { status: e, children: t }),
          })),
          (r[29] = e),
          (r[30] = t),
          (r[31] = n))
        : (n = r[31]),
      n
    );
  }
  if (V.kind === `walletEnrollment`) {
    let e;
    return (
      r[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, I.jsx)(A, { status: `unavailable` })), (r[32] = e))
        : (e = r[32]),
      e
    );
  }
  let H = V.kind === `browserAuth` ? `form` : `existing`,
    U;
  r[49] !== i ||
  r[50] !== _.browserAuth ||
  r[51] !== _.elicitations ||
  r[52] !== V ||
  r[53] !== p ||
  r[54] !== R ||
  r[55] !== f ||
  r[56] !== E ||
  r[57] !== c
    ? ((U = (0, I.jsx)(x.Provider, {
        value: !1,
        children:
          V.kind === `browserAuth`
            ? (0, I.jsx)(
                D,
                {
                  client: _.browserAuth,
                  elicitations: _.elicitations,
                  accountId: i,
                  userId: c,
                  hostId: t,
                  roomId: f,
                  messageId: p,
                  request: R,
                  auth: V,
                  presentation: `page`,
                },
                E.request_fingerprint,
              )
            : (0, I.jsx)(O, {
                client: _.elicitations,
                roomId: f,
                messageId: p,
                request: R,
              }),
      })),
      (r[49] = i),
      (r[50] = _.browserAuth),
      (r[51] = _.elicitations),
      (r[52] = V),
      (r[53] = p),
      (r[54] = R),
      (r[55] = f),
      (r[56] = E),
      (r[57] = c),
      (r[58] = U))
    : (U = r[58]);
  let W;
  return (
    r[59] !== H || r[60] !== U
      ? ((W = (0, I.jsx)(M, { presentation: H, children: U })),
        (r[59] = H),
        (r[60] = U),
        (r[61] = W))
      : (W = r[61]),
    W
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = h()),
      g(),
      i(),
      f(),
      _(),
      (F = l()),
      s(),
      b(),
      c(),
      v(),
      j(),
      k(),
      r(),
      p(),
      w(),
      y(),
      T(),
      E(),
      (I = d()));
  }))();
}
export { L as n, N as t };
//# sourceMappingURL=page-490666f35d12.js.map
