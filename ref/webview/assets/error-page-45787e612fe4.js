import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  KJt as r,
  Y5t as i,
  ZRt as a,
  _dn as o,
  cfn as s,
  d7t as c,
  eln as l,
  f7t as u,
  m7t as d,
  sfn as f,
  udn as p,
} from "./app-shared-122c56612a72.js";
import { l as m, o as h } from "./chatgpt_account-601c16ad3a65.js";
import { n as g, r as _, s as v, t as y } from "./view-a98a05eef3fc.js";
function b(e) {
  let r = (0, S.c)(11),
    i = d(n),
    [a] = c(),
    o;
  r[0] === a ? (o = r[1]) : ((o = a.get(`reason`)), (r[0] = a), (r[1] = o));
  let s = o,
    l;
  r[2] !== s || r[3] !== i
    ? ((l = () => {
        t(i, h, { reason: T.parse(s) });
      }),
      (r[2] = s),
      (r[3] = i),
      (r[4] = l))
    : (l = r[4]);
  let u = (0, C.useEffectEvent)(l),
    f;
  r[5] === u
    ? (f = r[6])
    : ((f = () => {
        u();
        let e = setTimeout(x, 5e3);
        return () => clearTimeout(e);
      }),
      (r[5] = u),
      (r[6] = f));
  let p;
  (r[7] === s ? (p = r[8]) : ((p = [s]), (r[7] = s), (r[8] = p)),
    (0, C.useEffect)(f, p));
  let m;
  return (
    r[9] === s
      ? (m = r[10])
      : ((m = (0, w.jsx)(y, { state: `error`, errorCode: s })),
        (r[9] = s),
        (r[10] = m)),
    m
  );
}
function x() {
  window.location.href = _;
}
var S, C, w, T;
function E() {
  return (E = e(() => {
    ((S = f()),
      m(),
      u(),
      (C = s()),
      i(),
      p(),
      a(),
      r(),
      v(),
      g(),
      (w = l()),
      (T = o([
        ``,
        `invalid_proof`,
        `account_already_linked`,
        `external_account_already_linked`,
        `unsupported_platform`,
        `unsupported_plan_type`,
        `user_session_expired`,
        `unknown`,
      ]).catch(`unknown`)));
  }))();
}
E();
export { b as WhatsAppAccountLinkErrorPage };
//# sourceMappingURL=error-page-45787e612fe4.js.map
