import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A_t as n,
  Bvt as r,
  ED as i,
  GJt as a,
  Gvt as o,
  Hdn as s,
  Hgt as c,
  KJt as l,
  M_t as u,
  Ndn as d,
  OD as f,
  P_t as p,
  Rdn as m,
  Rgt as h,
  S0t as g,
  _dn as _,
  cD as v,
  cfn as y,
  f7t as b,
  ikt as x,
  k_t as S,
  lD as C,
  lkt as w,
  m7t as T,
  mkt as E,
  sfn as D,
  skt as O,
  udn as k,
  ukt as A,
  vYt as j,
  zgt as M,
} from "./app-shared-122c56612a72.js";
import { ejt as N } from "./app-initial-69cd8dbddec5.js";
function P(e) {
  let t = (0, I.c)(3),
    i = T(a),
    o,
    s;
  return (
    t[0] === i
      ? ((o = t[1]), (s = t[2]))
      : ((o = () =>
          i.watch((e) => {
            let { get: t } = e,
              a = t(x),
              o = t(w);
            if (a == null || o == null || !t(O) || t(A).status !== `allowed`)
              return;
            let s = new Set(),
              l = (0, L.default)(
                () => {
                  for (let e of s)
                    i.queryClient.invalidateQueries({
                      queryKey: [`team-cloud-tasks`, a, e],
                    });
                  s.clear();
                },
                500,
                { leading: !1 },
              ),
              d = (0, L.default)(
                () => {
                  (f(i, a), C(i, a));
                },
                500,
                { leading: !1 },
              ),
              p = (0, L.default)(
                () => {
                  (d(), c(i, a, o));
                },
                500,
                { leading: !1 },
              ),
              m = u(
                `resource-updates`,
                () =>
                  r
                    .safeGet(`/celsius/ws/user`, {
                      additionalHeaders: { [g]: a },
                    })
                    .then(F),
                JSON.stringify([a, o]),
              ),
              _ = m.onMessage((e) => {
                h(i, a, o, e);
                let t = z.safeParse(e);
                t.success &&
                  (t.data.payload.resource_type === `team-tasks`
                    ? (s.add(t.data.payload.resource_id), l())
                    : d());
              }),
              v = m.onSubscribed(p),
              y = m.onPotentialMissedMessages(p);
            m.subscribe();
            let b = n({
              accountId: a,
              userId: o,
              onUpdate: (e) => {
                e.type === `room` && e.aeonId != null && c(i, a, o, e.aeonId);
              },
            });
            return () => {
              (b(),
                d.cancel(),
                l.cancel(),
                p.cancel(),
                _(),
                v(),
                y(),
                m.unsubscribe());
            };
          })),
        (s = [i]),
        (t[0] = i),
        (t[1] = o),
        (t[2] = s)),
    (0, R.useEffect)(o, s),
    null
  );
}
function F(e) {
  return e.websocket_url;
}
var I, L, R, z;
function B() {
  return (B = e(() => {
    ((I = D()),
      (L = t(N(), 1)),
      b(),
      j(),
      (R = y()),
      k(),
      E(),
      v(),
      p(),
      o(),
      S(),
      M(),
      l(),
      i(),
      (z = m({
        type: d(`resource-updated`),
        payload: m({
          resource_type: _([`team`, `team-tasks`, `automation`]),
          resource_id: s(),
        }),
      })));
  }))();
}
B();
export { P as ResourceUpdatesBridge };
//# sourceMappingURL=resource-updates-bridge-fd80818c74ad.js.map
