import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  Bvt as n,
  FG as r,
  GDt as i,
  GJt as a,
  Gvt as o,
  H7t as s,
  KJt as c,
  PG as l,
  QMt as u,
  S0t as d,
  XDt as f,
  _7t as p,
  _B as m,
  f7t as h,
  k7t as g,
  kDt as _,
  rNt as v,
  sfn as y,
  tNt as b,
  v0t as x,
  vB as S,
  vYt as C,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import { B0t as T, q0t as E } from "./app-initial-69cd8dbddec5.js";
var D;
function O() {
  return (O = e(() => {
    (h(),
      C(),
      i(),
      o(),
      c(),
      (D = g(a, (e, { scope: t }) => ({
        queryKey: [`accounts`, `check`, `v4-2023-04-27`, e],
        staleTime: 0,
        refetchOnWindowFocus: !0,
        queryFn: async ({ signal: r }) => (
          await f(t, r),
          n.safeGet(`/accounts/check/{version}`, {
            parameters: { path: { version: `v4-2023-04-27` } },
            additionalHeaders: { [x]: `1`, [d]: e },
            signal: r,
          })
        ),
        select: (t) => t.accounts[e],
      }))));
  }))();
}
function k(e) {
  let t = (0, A.c)(5),
    { children: n, loadingFallback: i, unavailableFallback: a } = e,
    o = i === void 0 ? null : i,
    s = a === void 0 ? null : a,
    { accountId: c } = r(),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = { preview: !1 }), (t[0] = l))
    : (l = t[0]);
  let { data: u, isError: d } = E(void 0, l),
    f = c != null && u?.id === c && !d,
    m;
  t[1] === f ? (m = t[2]) : ((m = { enabled: f }), (t[1] = f), (t[2] = m));
  let { data: h, isError: g } = p(D, c ?? ``, m),
    y = w(v),
    b = w(M),
    x = p(S, `2826703856`),
    C = !y && b === c,
    T = x?.value.enable_gpt_fe_controls === !0,
    O = u?.id === c && h?.account.structure === `workspace` && C && T,
    k;
  t[3] === O ? (k = t[4]) : ((k = { enabled: O }), (t[3] = O), (t[4] = k));
  let { data: N, isPending: P, isError: F } = p(_, c ?? ``, k);
  return d || g || (O && F)
    ? s
    : u == null ||
        u.id !== c ||
        h == null ||
        h.account.account_id !== c ||
        !C ||
        x == null ||
        (O && P)
      ? o
      : (h.entitlement.has_active_subscription === !0 ||
            j.has(h.account.plan_type ?? `free`) ||
            h.account.plan_type === `free_workspace`) &&
          (!O || N?.permissions?.includes(`chatgpt.workspace.gpt.crud`))
        ? n
        : s;
}
var A, j, M;
function N() {
  return (N = e(() => {
    ((A = y()),
      h(),
      t(),
      l(),
      T(),
      c(),
      m(),
      u(),
      O(),
      (j = new Set([
        `business`,
        `enterprise_cbp_usage_based`,
        `enterprise_cbp_automation`,
        `hc`,
        `finserv`,
        `law`,
        `ent26`,
        `enterprise`,
        `education`,
        `edu_plus`,
        `edu_pro`,
        `edu`,
        `k12`,
        `quorum`,
      ])),
      (M = s(
        a,
        ({ get: e }) => e(b)?.getContext().user.customIDs?.account_id,
        ({ get: e, set: t }) => {
          let n = e(b);
          if (n == null) return;
          let r = () => {
            t(n.getContext().user.customIDs?.account_id);
          };
          return (n.on(`values_updated`, r), () => n.off(`values_updated`, r));
        },
      )));
  }))();
}
export { O as i, N as n, D as r, k as t };
//# sourceMappingURL=gpt-management-access-f0378b9dcda7.js.map
