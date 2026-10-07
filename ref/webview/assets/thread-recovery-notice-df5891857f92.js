import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AA as t,
  FE as n,
  Hj as r,
  IE as i,
  Nin as a,
  Oin as o,
  Qj as s,
  Vj as c,
  ZA as l,
  _7t as u,
  eln as d,
  f7t as f,
  kqt as p,
  lFt as m,
  sfn as h,
} from "./app-shared-122c56612a72.js";
function g(e) {
  let t = (0, _.c)(8),
    { status: r } = e,
    i = r === void 0 ? `loading` : r,
    o =
      i === `reconnecting`
        ? `flex items-center justify-center gap-2 px-4 py-1 text-sm text-secondary`
        : `sr-only`,
    s;
  t[0] === i
    ? (s = t[1])
    : ((s =
        i === `reconnecting` ? (0, v.jsx)(n, { className: `icon-xs` }) : null),
      (t[0] = i),
      (t[1] = s));
  let c;
  t[2] === i
    ? (c = t[3])
    : ((c =
        i === `reconnecting`
          ? (0, v.jsx)(a, {
              id: `localConversation.reconnectingToCodex`,
              defaultMessage: `Reconnecting to ChatGPT…`,
              description: `Status shown above the composer while reconnecting to the Codex app server`,
            })
          : (0, v.jsx)(a, {
              id: `localConversation.loadingTask`,
              defaultMessage: `Loading task…`,
              description: `Status announced to assistive technology while loading a task`,
            })),
      (t[2] = i),
      (t[3] = c));
  let l;
  return (
    t[4] !== o || t[5] !== s || t[6] !== c
      ? ((l = (0, v.jsxs)(`div`, {
          "aria-live": `polite`,
          className: o,
          role: `status`,
          children: [s, c],
        })),
        (t[4] = o),
        (t[5] = s),
        (t[6] = c),
        (t[7] = l))
      : (l = t[7]),
    l
  );
}
var _, v;
function y() {
  return (y = e(() => {
    ((_ = h()), o(), i(), (v = d()));
  }))();
}
function b(e) {
  let n = (0, x.c)(7),
    { conversationId: i, isThreadResuming: a, pendingHostId: o } = e,
    l = u(i == null ? o : c, i),
    d = u(m, l),
    f = u(s, i),
    p = u(t, i),
    h = u(r, i),
    _ = d === `connecting` || d === `restarting`,
    v = i != null && l !== `local`,
    y = f != null && (p || h === `resuming`),
    b;
  n[0] !== _ || n[1] !== v || n[2] !== y || n[3] !== a
    ? ((b = v && !_ && (a || y) ? (0, S.jsx)(g, {}) : null),
      (n[0] = _),
      (n[1] = v),
      (n[2] = y),
      (n[3] = a),
      (n[4] = b))
    : (b = n[4]);
  let C;
  return (
    n[5] === b
      ? (C = n[6])
      : ((C = (0, S.jsxs)(S.Fragment, { children: [null, b] })),
        (n[5] = b),
        (n[6] = C)),
    C
  );
}
var x, S;
function C() {
  return (C = e(() => {
    ((x = h()), f(), l(), y(), p(), (S = d()));
  }))();
}
C();
export { b as ThreadRecoveryNotice };
//# sourceMappingURL=thread-recovery-notice-df5891857f92.js.map
