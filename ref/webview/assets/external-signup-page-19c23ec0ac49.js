import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bjt as t,
  Hdn as n,
  Pkt as r,
  Rdn as i,
  Vjt as a,
  Y5t as o,
  dYt as s,
  eln as c,
  kkt as l,
  n7t as u,
  sfn as d,
  uYt as f,
  udn as p,
} from "./app-shared-122c56612a72.js";
import { FD as m } from "./app-initial-69cd8dbddec5.js";
import { n as h, t as g } from "./session-e9f705bab8a2.js";
import { n as _, t as v } from "./auth-handoff-page-ff09f68112ae.js";
function y(e) {
  let n = (0, b.c)(9),
    { refresh: r } = e,
    i = u(),
    a;
  n[0] !== i.search || n[1] !== r
    ? ((a = {
        queryKey: [`browser-external-signup`, r, i.search],
        queryFn: async (e) => {
          let { signal: n } = e,
            a = new URLSearchParams(i.search),
            o = new URL(m(a.get(`next`))),
            s = o.pathname + o.search + o.hash;
          if (!r) {
            let e = new URL(
              `/auth/ext_callback_refresh`,
              window.location.origin,
            );
            return (
              e.searchParams.set(`next`, s),
              h(e.toString(), { "ext-oai-did": t() }, n, `external-signup`)
            );
          }
          try {
            let e = await fetch(`/api/auth/session`, {
              credentials: `same-origin`,
              cache: `no-store`,
              signal: AbortSignal.any([n, AbortSignal.timeout(15e3)]),
            });
            if (!e.ok) return { ok: !1 };
            let t = S.safeParse(await e.json());
            if (!t.success) return { ok: !1 };
            if (t.data.user && t.data.error == null)
              return { ok: !0, url: o.toString() };
            let r = l(`login`);
            return (
              r.searchParams.set(`next`, s),
              { ok: !0, url: r.toString() }
            );
          } catch {
            return { ok: !1 };
          }
        },
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
      }),
      (n[0] = i.search),
      (n[1] = r),
      (n[2] = a))
    : (a = n[2]);
  let { data: o, isError: c, isFetching: d, refetch: f } = s(a),
    p = d || (o == null && !c),
    g;
  n[3] === f
    ? (g = n[4])
    : ((g = () => {
        f({ cancelRefetch: !1 });
      }),
      (n[3] = f),
      (n[4] = g));
  let _;
  return (
    n[5] !== o || n[6] !== p || n[7] !== g
      ? ((_ = (0, x.jsx)(v, { result: o, pending: p, onRetry: g })),
        (n[5] = o),
        (n[6] = p),
        (n[7] = g),
        (n[8] = _))
      : (_ = n[8]),
    _
  );
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = d()),
      f(),
      o(),
      p(),
      r(),
      a(),
      _(),
      g(),
      (x = c()),
      (S = i({
        user: i({ id: n().min(1) }).nullish(),
        error: n().optional(),
      })));
  }))();
}
C();
export { y as BrowserExternalSignupPage };
//# sourceMappingURL=external-signup-page-19c23ec0ac49.js.map
