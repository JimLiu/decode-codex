import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AQt as n,
  BSt as r,
  FLt as i,
  ILt as a,
  JSt as o,
  Lun as s,
  P7t as c,
  YSt as l,
  _7t as u,
  eln as d,
  f7t as f,
  sfn as p,
} from "./app-shared-122c56612a72.js";
import {
  DOn as m,
  Lkn as h,
  Qkn as g,
  Wkn as _,
  Wxn as v,
  Y2t as y,
  Z2t as b,
  iAn as x,
  iKt as S,
  kOn as C,
  mAn as w,
  ngn as T,
  pAn as E,
  rKt as D,
  tgn as O,
  uAn as k,
} from "./app-initial-69cd8dbddec5.js";
import { iy as A, sy as j } from "./app-primary-1a9a7a89414a.js";
import { n as M, t as N } from "./conversation-37f3da4e9058.js";
function P(e) {
  let t = (0, F.c)(4),
    { conversationId: n, title: r, draft: i } = e,
    a = u(z, n),
    o;
  return (
    t[0] !== i || t[1] !== a || t[2] !== r
      ? ((o = (0, R.jsx)(N, { title: r, draft: i, ...a })),
        (t[0] = i),
        (t[1] = a),
        (t[2] = r),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
var F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((F = p()),
      (I = t(n(), 1)),
      (L = t(s(), 1)),
      f(),
      i(),
      M(),
      S(),
      T(),
      b(),
      v(),
      E(),
      C(),
      j(),
      (R = d()),
      (z = c(
        D,
        (e, { get: t }) => {
          let n = t(O, e),
            i = t(x, e),
            s = k(i),
            c = (0, I.default)(n, (e) => w(e) && !l(e)),
            u = n?.[c],
            d = (0, I.default)(
              n,
              (e) =>
                e.author.role === `assistant` &&
                (e.channel == null ||
                  e.channel === `final` ||
                  (s && e.channel === `commentary`)) &&
                !o(e) &&
                !l(e),
            ),
            f = d > c ? n?.[d] : null,
            p = {
              type: s ? `loading` : `idle`,
              unread: t(t(h, e) === `tpp` ? _ : y, e),
            };
          (i === `error` || t(g, e) != null) && (p.type = `error`);
          let v = null;
          t(A, e) != null && (v = `waitingOnUserInput`);
          let b = n?.at(-1),
            S = b == null || l(b) ? null : m(b);
          return (
            S != null &&
              S.request?.type !== `preview` &&
              (v = `waitingOnApproval`),
            {
              waitingFor: v,
              statusState: p,
              requestExcerpt: u == null ? null : a(r(u).slice(0, 1e3)),
              responseExcerpt: f == null ? null : a(r(f).slice(0, 1e3)),
            }
          );
        },
        { isEqual: L.default },
      )));
  }))();
}
B();
export { P as RegisteredChatGptEntityThumbnail };
//# sourceMappingURL=entity-fe4a42a1fcf8.js.map
