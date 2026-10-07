import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  Gjt as n,
  PG as r,
  Wjt as i,
  ajt as a,
  cjt as o,
  dYt as s,
  jjt as c,
  kjt as l,
  sfn as u,
  uYt as d,
} from "./app-shared-122c56612a72.js";
import { a2t as f, o2t as p } from "./app-initial-69cd8dbddec5.js";
async function m(e, t) {
  let n = t.trim().toLowerCase();
  return (await g(e, n)).find((e) => e.email?.trim().toLowerCase() === n)
    ?.account_user_id;
}
function h(e, n) {
  let r = (0, y.c)(20),
    a;
  r[0] === n
    ? (a = r[1])
    : ((a = n === void 0 ? {} : n), (r[0] = n), (r[1] = a));
  let { source: o, includeProfilePhotos: c } = a,
    l = o === void 0 ? `account` : o,
    u = c !== void 0 && c,
    { accountId: d, authMethod: f } = t(),
    m;
  r[2] === e ? (m = r[3]) : ((m = e.trim()), (r[2] = e), (r[3] = m));
  let h = m,
    v = p(h, 150),
    b = l === `spaces` ? `space-people` : `workspace-users`,
    x;
  r[4] === u
    ? (x = r[5])
    : ((x = u ? [`profile-photos`] : []), (r[4] = u), (r[5] = x));
  let S;
  r[6] !== d || r[7] !== h || r[8] !== b || r[9] !== x
    ? ((S = [b, d, h, ...x]),
      (r[6] = d),
      (r[7] = h),
      (r[8] = b),
      (r[9] = x),
      (r[10] = S))
    : (S = r[10]);
  let C =
      (f === `chatgpt` || f === `chatgptAuthTokens`) &&
      d != null &&
      h.length > 0 &&
      h === v,
    w;
  r[11] !== d || r[12] !== u || r[13] !== h || r[14] !== l
    ? ((w = async (e) => {
        let { signal: t } = e;
        if (d == null) throw Error(`account id is required`);
        let n = AbortSignal.any([t, AbortSignal.timeout(15e3)]);
        return l === `spaces` ? _(d, h, n) : g(d, h, n, u);
      }),
      (r[11] = d),
      (r[12] = u),
      (r[13] = h),
      (r[14] = l),
      (r[15] = w))
    : (w = r[15]);
  let T;
  return (
    r[16] !== S || r[17] !== C || r[18] !== w
      ? ((T = {
          queryKey: S,
          enabled: C,
          networkMode: `always`,
          refetchOnReconnect: !0,
          retry: !1,
          queryFn: w,
          staleTime: i.ONE_MINUTE,
        }),
        (r[16] = S),
        (r[17] = C),
        (r[18] = w),
        (r[19] = T))
      : (T = r[19]),
    s(T)
  );
}
async function g(e, t, n, r = !1) {
  return (
    await a.safeGet(`/accounts/{account_id}/users`, {
      parameters: {
        path: { account_id: e },
        query: { limit: 10, offset: 0, query: t, include_profile_photos: r },
      },
      signal: n,
    })
  ).items;
}
async function _(e, t, n) {
  try {
    return (
      await a.safeGet(`/spaces/people`, {
        parameters: {
          query: { account_id: e, query: t, limit: 10, offset: 0 },
        },
        signal: n,
      })
    ).items;
  } catch (e) {
    if (!(e instanceof l && e.status === 404)) throw e;
  }
  return g(e, t, n);
}
function v(e) {
  let n = (0, y.c)(12),
    { accountId: r, authMethod: o } = t(),
    c;
  n[0] === e ? (c = n[1]) : ((c = e.trim()), (n[0] = e), (n[1] = c));
  let l = c,
    u = p(l, 150),
    d;
  n[2] !== r || n[3] !== l
    ? ((d = [`workspace-groups`, r, l]), (n[2] = r), (n[3] = l), (n[4] = d))
    : (d = n[4]);
  let f =
      (o === `chatgpt` || o === `chatgptAuthTokens`) &&
      r != null &&
      l.length > 0 &&
      l === u,
    m;
  n[5] !== r || n[6] !== l
    ? ((m = async (e) => {
        let { signal: t } = e;
        if (r == null) throw Error(`account id is required`);
        return (
          await a.safeGet(`/accounts/{account_id}/groups`, {
            parameters: {
              path: { account_id: r },
              query: {
                limit: 10,
                offset: 0,
                query: l,
                include_member_counts: !1,
                include_total: !1,
              },
            },
            signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
          })
        ).items;
      }),
      (n[5] = r),
      (n[6] = l),
      (n[7] = m))
    : (m = n[7]);
  let h;
  return (
    n[8] !== d || n[9] !== f || n[10] !== m
      ? ((h = {
          queryKey: d,
          enabled: f,
          networkMode: `always`,
          refetchOnReconnect: !0,
          retry: !1,
          queryFn: m,
          staleTime: i.ONE_MINUTE,
        }),
        (n[8] = d),
        (n[9] = f),
        (n[10] = m),
        (n[11] = h))
      : (h = n[11]),
    s(h)
  );
}
var y;
function b() {
  return (b = e(() => {
    ((y = u()), d(), r(), n(), o(), f(), c());
  }))();
}
export { h as a, v as i, m as n, b as r, _ as t };
//# sourceMappingURL=use-workspace-users-ee9dc4da333e.js.map
