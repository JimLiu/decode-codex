import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GAt as t,
  Hdn as n,
  KAt as r,
  Ldn as i,
  Pkt as a,
  Rdn as o,
  ajt as s,
  cNt as c,
  cjt as l,
  jjt as u,
  kjt as d,
  sNt as f,
  udn as p,
  zkt as m,
} from "./app-shared-122c56612a72.js";
import { n as h, t as g } from "./session-e9f705bab8a2.js";
async function _(e) {
  let t = await m();
  if (!t) return !0;
  try {
    let n = x.parse(r(t.accessToken));
    return (
      !n.pwd_auth_time ||
      Date.now() - n.pwd_auth_time > 24e4 ||
      (e && n[`https://api.openai.com/mfa`]?.required !== `yes`)
    );
  } catch {
    return !0;
  }
}
async function v(e, t) {
  let n = await h(e, f().auth.reauthenticationParams, t);
  return !n.ok || t?.aborted ? !1 : (window.location.assign(n.url), !0);
}
function y(e) {
  return (
    e instanceof d &&
    (e.status === 401 ||
      e.errorCode === `recent_auth_required` ||
      e.errorCode === `reauth_required`)
  );
}
function b(e) {
  return {
    queryKey: [`browser-mfa-info`, e],
    queryFn: ({ signal: e }) => s.safeGet(`/accounts/mfa_info`, { signal: e }),
    staleTime: 0,
    gcTime: 0,
    retry: !1,
    refetchOnWindowFocus: !1,
  };
}
var x;
function S() {
  return (S = e(() => {
    (t(),
      p(),
      a(),
      c(),
      l(),
      u(),
      g(),
      (x = o({
        pwd_auth_time: i().optional(),
        "https://api.openai.com/mfa": o({ required: n() }).optional(),
      })));
  }))();
}
export { v as a, _ as i, S as n, y as r, b as t };
//# sourceMappingURL=session-f0cd1a4fc4ca.js.map
