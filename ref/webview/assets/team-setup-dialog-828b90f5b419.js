import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bg as t,
  GJt as n,
  KJt as r,
  Nin as i,
  Oin as a,
  US as o,
  YS as s,
  ZS as c,
  _7t as l,
  cfn as u,
  eC as d,
  eln as f,
  f7t as p,
  ikt as m,
  m7t as h,
  mkt as g,
  sfn as _,
  tC as v,
  y7t as y,
  zg as b,
} from "./app-shared-122c56612a72.js";
import {
  D5t as x,
  dst as S,
  iO as C,
  mst as w,
  nZt as T,
  rO as E,
  s7t as D,
  tZt as O,
} from "./app-initial-69cd8dbddec5.js";
import { n as k, r as A } from "./availability-92d422dc61d1.js";
import { n as j, t as M } from "./setup-dialog-f9a35c0c90ef.js";
import { n as N, t as P } from "./add-team-member-dialog-64d003bd0231.js";
function F(e) {
  let r = (0, L.c)(40),
    { accountId: a, team: s, onClose: u } = e,
    f = h(n),
    p = t(),
    g = y(m),
    [_, v] = (0, R.useState)(`members`),
    b = l(A, a),
    x = b.drive,
    S;
  r[0] === x ? (S = r[1]) : ((S = { enabled: x }), (r[0] = x), (r[1] = S));
  let {
      isSuccess: C,
      isFetching: T,
      isStale: k,
      error: j,
      refetch: N,
    } = y(D, S),
    F = (0, R.useEffectEvent)(u),
    B;
  r[2] !== a || r[3] !== F || r[4] !== g
    ? ((B = () => {
        g !== a && F();
      }),
      (r[2] = a),
      (r[3] = F),
      (r[4] = g),
      (r[5] = B))
    : (B = r[5]);
  let V;
  if (
    (r[6] !== a || r[7] !== g
      ? ((V = [a, g]), (r[6] = a), (r[7] = g), (r[8] = V))
      : (V = r[8]),
    (0, R.useEffect)(B, V),
    g !== a)
  )
    return null;
  let H;
  if (
    (r[9] !== a ||
    r[10] !== T ||
    r[11] !== p ||
    r[12] !== k ||
    r[13] !== C ||
    r[14] !== u ||
    r[15] !== N ||
    r[16] !== f
      ? ((H = () => {
          let e = f.get(A, a);
          if (!e.drive && (e.loading || e.error)) {
            (v(`checkingSpaces`),
              f.query
                .fetch(w)
                .catch(I)
                .then(async () => {
                  await f.when((e) => !e.get(A, a).loading);
                  let e = f.get(A, a);
                  p() && f.get(m) === a && (e.drive || !e.error) && H();
                }));
            return;
          }
          if (!e.drive) {
            u();
            return;
          }
          if (C && !T && !k) {
            v(`spaces`);
            return;
          }
          (v(`checkingSpaces`),
            N({ cancelRefetch: !1 }).then((e) => {
              p() &&
                f.get(m) === a &&
                e.isSuccess &&
                (f.get(A, a).drive ? v(`spaces`) : u());
            }));
        }),
        (r[9] = a),
        (r[10] = T),
        (r[11] = p),
        (r[12] = k),
        (r[13] = C),
        (r[14] = u),
        (r[15] = N),
        (r[16] = f),
        (r[17] = H))
      : (H = r[17]),
    _ === `checkingSpaces`)
  ) {
    let e;
    r[18] === u
      ? (e = r[19])
      : ((e = (e) => {
          e || u();
        }),
        (r[18] = u),
        (r[19] = e));
    let t;
    r[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, z.jsx)(d, {
          className: `sr-only`,
          children: (0, z.jsx)(i, {
            id: `teams.spaces.setup.loading`,
            defaultMessage: `Loading Spaces…`,
            description: `Title shown while team setup checks whether there are any Spaces to share. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
          }),
        })),
        (r[20] = t))
      : (t = r[20]);
    let n;
    r[21] !== H ||
    r[22] !== j ||
    r[23] !== T ||
    r[24] !== b.error ||
    r[25] !== b.loading
      ? ((n = (0, z.jsxs)(o, {
          children: [
            t,
            (j != null || b.error) && !T && !b.loading
              ? (0, z.jsx)(O, {
                  type: `error`,
                  content: (0, z.jsx)(i, {
                    id: `teams.spaces.catalog.error`,
                    defaultMessage: `Couldn’t load Spaces`,
                    description: `Error loading selectable Spaces. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  }),
                  primaryCtaText: (0, z.jsx)(i, {
                    id: `teams.spaces.retry`,
                    defaultMessage: `Retry`,
                    description: `Retries loading Spaces`,
                  }),
                  onPrimaryCtaClick: H,
                })
              : (0, z.jsx)(E, {
                  children: (0, z.jsx)(i, {
                    id: `teams.spaces.setup.loading`,
                    defaultMessage: `Loading Spaces…`,
                    description: `Title shown while team setup checks whether there are any Spaces to share. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                  }),
                }),
          ],
        })),
        (r[21] = H),
        (r[22] = j),
        (r[23] = T),
        (r[24] = b.error),
        (r[25] = b.loading),
        (r[26] = n))
      : (n = r[26]);
    let a;
    return (
      r[27] !== e || r[28] !== n
        ? ((a = (0, z.jsx)(c, { open: !0, onOpenChange: e, children: n })),
          (r[27] = e),
          (r[28] = n),
          (r[29] = a))
        : (a = r[29]),
      a
    );
  }
  if (_ === `spaces`) {
    let e;
    return (
      r[30] !== a || r[31] !== u || r[32] !== x || r[33] !== s
        ? ((e = x
            ? (0, z.jsx)(M, { accountId: a, team: s, onClose: u })
            : null),
          (r[30] = a),
          (r[31] = u),
          (r[32] = x),
          (r[33] = s),
          (r[34] = e))
        : (e = r[34]),
      e
    );
  }
  let U = x || b.loading || b.error ? H : void 0,
    W;
  return (
    r[35] !== a || r[36] !== u || r[37] !== U || r[38] !== s.id
      ? ((W = (0, z.jsx)(P, {
          accountId: a,
          teamId: s.id,
          onClose: u,
          onContinue: U,
        })),
        (r[35] = a),
        (r[36] = u),
        (r[37] = U),
        (r[38] = s.id),
        (r[39] = W))
      : (W = r[39]),
    W
  );
}
function I() {}
var L, R, z;
function B() {
  return (B = e(() => {
    ((L = _()),
      p(),
      (R = u()),
      a(),
      g(),
      T(),
      v(),
      s(),
      S(),
      x(),
      r(),
      C(),
      N(),
      k(),
      j(),
      b(),
      (z = f()));
  }))();
}
B();
export { F as TeamSetupDialog };
//# sourceMappingURL=team-setup-dialog-828b90f5b419.js.map
