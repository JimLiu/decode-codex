import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  ADt as t,
  FDt as n,
  GJt as r,
  HE as i,
  KJt as a,
  O5t as o,
  P7t as s,
  U6t as c,
  VE as l,
  dDt as u,
  f7t as d,
  pDt as f,
  vYt as p,
} from "./app-shared-122c56612a72.js";
import {
  Bpt as m,
  J_n as h,
  SAn as g,
  Ucn as _,
  Vpt as v,
  Wxn as y,
  X_n as b,
  bcn as x,
  iAn as S,
  uAn as C,
} from "./app-initial-69cd8dbddec5.js";
function w(e, t) {
  return e.type === `chatgpt` ? u(t) : m(c(o(t)), e.hostId);
}
function T(e, t) {
  return t.conversationId == null
    ? t.type === `chatgpt`
      ? e.get(l, { name: `chatgpt` }).isCapable && e.get(n).status === `allowed`
      : t.hostId !== `durable` || e.get(h)
    : !0;
}
var E;
function D() {
  return (D = e(() => {
    (d(),
      p(),
      i(),
      t(),
      _(),
      y(),
      f(),
      b(),
      a(),
      v(),
      (E = s(
        r,
        (e, { get: t }) =>
          e.type !== `chatgpt` ||
          e.conversationId == null ||
          (!t(x, e.conversationId) &&
            !t(g, e.conversationId) &&
            !C(t(S, e.conversationId))),
      )));
  }))();
}
export { E as i, w as n, D as r, T as t };
//# sourceMappingURL=target-ee6188f9174f.js.map
