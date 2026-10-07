import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FG as t,
  Gjt as n,
  MOt as r,
  NOt as i,
  PG as a,
  QJt as o,
  Wjt as s,
  ZJt as c,
  _Yt as l,
  ajt as u,
  cjt as d,
  dYt as f,
  gYt as p,
  sfn as m,
  uYt as h,
} from "./app-shared-122c56612a72.js";
function g(e, t) {
  return [`cloud-preferences-config`, e, t];
}
function _(e) {
  return [`cloud-user-preferences`, e];
}
function v() {
  let e = (0, D.c)(5),
    { userId: n } = t(),
    r;
  e[0] === n ? (r = e[1]) : ((r = _(n)), (e[0] = n), (e[1] = r));
  let i = n != null,
    a;
  return (
    e[2] !== r || e[3] !== i
      ? ((a = {
          queryKey: r,
          queryFn: y,
          enabled: i,
          retry: !1,
          staleTime: s.FIVE_MINUTES,
        }),
        (e[2] = r),
        (e[3] = i),
        (e[4] = a))
      : (a = e[4]),
    f(a)
  );
}
function y(e) {
  let { signal: t } = e;
  return u.safeGet(`/wham/settings/user`, { signal: t });
}
function b() {
  let e = (0, D.c)(6),
    { accountId: n, userId: r } = t(),
    i;
  e[0] !== n || e[1] !== r
    ? ((i = g(n, r)), (e[0] = n), (e[1] = r), (e[2] = i))
    : (i = e[2]);
  let a = n != null && r != null,
    o;
  return (
    e[3] !== i || e[4] !== a
      ? ((o = {
          queryKey: i,
          queryFn: x,
          enabled: a,
          retry: !1,
          staleTime: s.FIVE_MINUTES,
        }),
        (e[3] = i),
        (e[4] = a),
        (e[5] = o))
      : (o = e[5]),
    f(o)
  );
}
function x() {
  return u.safeGet(`/wham/settings/configs/user-preferences`);
}
function S() {
  let e = (0, D.c)(7),
    { userId: n } = t(),
    i = l(),
    a;
  e[0] === n
    ? (a = e[1])
    : ((a = () => ({ queryKey: _(n) })), (e[0] = n), (e[1] = a));
  let s;
  e[2] === i
    ? (s = e[3])
    : ((s = (e, t, n) => {
        n != null &&
          (i.setQueryData(n.queryKey, e),
          t.custom_instructions !== void 0 && r(n.queryKey));
      }),
      (e[2] = i),
      (e[3] = s));
  let c;
  return (
    e[4] !== a || e[5] !== s
      ? ((c = { mutationFn: C, onMutate: a, onSuccess: s }),
        (e[4] = a),
        (e[5] = s),
        (e[6] = c))
      : (c = e[6]),
    o(c)
  );
}
function C(e) {
  return u.safePatch(`/wham/settings/user`, { requestBody: e });
}
function w(e, t, n) {
  let r = (e.match(/{/g) ?? []).length;
  if (r !== (e.match(/}/g) ?? []).length) return `bracket-mismatch`;
  if (r === 0) return `missing-pattern`;
  let i = n.map((e) => e.value);
  if ((e.match(/{([^}]+)}/g) ?? []).some((e) => !i.includes(e)))
    return `invalid-pattern`;
  let a = E(e, n, (e) => `x`.repeat(e.char_count));
  return a.length > t
    ? `too-long`
    : a.startsWith(`/`)
      ? `leading-slash`
      : /^[a-zA-Z0-9./\-_]+$/.test(a)
        ? null
        : `invalid-characters`;
}
function T(e, t) {
  return E(e, t, (e) => e.example);
}
function E(e, t, n) {
  let r = e;
  for (let e of t) r = r.replaceAll(e.value, n(e));
  return r;
}
var D;
function O() {
  return (O = e(() => {
    ((D = m()), c(), h(), p(), a(), i(), n(), d());
  }))();
}
export { v as a, b as i, w as n, S as o, O as r, T as t };
//# sourceMappingURL=cloud-preferences-4c392290418b.js.map
