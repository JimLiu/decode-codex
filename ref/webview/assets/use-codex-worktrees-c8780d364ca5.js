import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Cht as t,
  Gjt as n,
  Sht as r,
  Wjt as i,
  _7t as a,
  dYt as o,
  f7t as s,
  ght as c,
  sfn as l,
  uYt as u,
} from "./app-shared-122c56612a72.js";
import {
  Aht as d,
  Oht as f,
  vvt as p,
  yvt as m,
} from "./app-initial-69cd8dbddec5.js";
function h(e, n, r) {
  let s = (0, g.c)(13),
    l;
  s[0] === e ? (l = s[1]) : ((l = c(e)), (s[0] = e), (s[1] = l));
  let u = l,
    f = a(d, u),
    m = f?.worktreesRoot ?? null,
    h = f != null && (r?.enabled ?? !0),
    _;
  s[2] !== u || s[3] !== m
    ? ((_ = p(u, m)), (s[2] = u), (s[3] = m), (s[4] = _))
    : (_ = s[4]);
  let v;
  s[5] !== e || s[6] !== n || s[7] !== m
    ? ((v = (r) => {
        let { signal: i } = r;
        return t(`git`).request({
          method: `codex-worktrees`,
          params: { hostConfig: e, operationSource: n, worktreesRoot: m },
          signal: i,
        });
      }),
      (s[5] = e),
      (s[6] = n),
      (s[7] = m),
      (s[8] = v))
    : (v = s[8]);
  let y;
  return (
    s[9] !== h || s[10] !== _ || s[11] !== v
      ? ((y = {
          enabled: h,
          queryKey: _,
          queryFn: v,
          staleTime: i.INFINITE,
          gcTime: 18e5,
        }),
        (s[9] = h),
        (s[10] = _),
        (s[11] = v),
        (s[12] = y))
      : (y = s[12]),
    o(y)
  );
}
var g;
function _() {
  return (_ = e(() => {
    ((g = l()), u(), s(), n(), r(), f(), m());
  }))();
}
export { h as n, _ as t };
//# sourceMappingURL=use-codex-worktrees-c8780d364ca5.js.map
