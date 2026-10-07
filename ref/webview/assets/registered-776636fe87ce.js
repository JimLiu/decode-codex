import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $0 as n,
  AQt as r,
  CLt as i,
  FLt as a,
  FNt as o,
  GM as s,
  ILt as c,
  INt as l,
  JM as u,
  Lun as d,
  Oun as f,
  P7t as p,
  Q0 as m,
  Uut as h,
  WA as g,
  ZA as _,
  _7t as v,
  eln as y,
  f7t as b,
  gM as x,
  hln as S,
  kun as C,
  mln as w,
  pFt as T,
  qM as E,
  sfn as D,
  vA as O,
  zut as k,
} from "./app-shared-122c56612a72.js";
import { iKt as A, rKt as j } from "./app-initial-69cd8dbddec5.js";
import { n as M, t as N } from "./conversation-37f3da4e9058.js";
function P(e) {
  let t = (0, F.c)(7),
    { conversationId: n, hostId: r, title: i, draft: a } = e,
    o;
  t[0] !== n || t[1] !== r
    ? ((o = { conversationId: n, hostId: r }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = o))
    : (o = t[2]);
  let s = v(z, o),
    c;
  return (
    t[3] !== a || t[4] !== s || t[5] !== i
      ? ((c = s == null ? null : (0, R.jsx)(N, { title: i, draft: a, ...s })),
        (t[3] = a),
        (t[4] = s),
        (t[5] = i),
        (t[6] = c))
      : (c = t[6]),
    c
  );
}
var F, I, L, R, z;
function B() {
  return (B = e(() => {
    ((F = D()),
      T(),
      (I = t(r(), 1)),
      (L = t(d(), 1)),
      b(),
      a(),
      C(),
      S(),
      _(),
      o(),
      h(),
      M(),
      A(),
      E(),
      m(),
      (R = y()),
      (z = p(
        j,
        ({ conversationId: e, hostId: t }, { get: r, scope: a }) => {
          if (e == null) return null;
          let o = t == null ? g(a, e) : r(O, t);
          if (o == null) return null;
          let d = r(x, { hostId: o.getHostId(), threadId: e }),
            p = o.getConversation(e);
          if (p == null) return null;
          let m = k(p),
            h = (0, I.default)(m?.items, (e) => e?.type === `userMessage`),
            _ = (0, I.default)(m?.items, (e) => e?.type === `agentMessage`),
            v = _ > h ? m?.items[_] : null,
            y = d?.threadRuntimeStatus ?? p.threadRuntimeStatus,
            b = i(p),
            S = null;
          y?.type === `active` &&
            (y.activeFlags.includes(`waitingOnApproval`)
              ? (S = `waitingOnApproval`)
              : y.activeFlags.includes(`waitingOnUserInput`) &&
                (S = `waitingOnUserInput`));
          let C = {
            type: b ? `loading` : `idle`,
            unread: d?.hasUnreadTurn ?? p.hasUnreadTurn,
          };
          (y?.type === `systemError` ||
            (d?.lastTurnStatus ?? m?.status) === `failed`) &&
            (C.type = `error`);
          let T = s(p.requests, r(l));
          T != null && (S = u(T) ? `waitingOnApproval` : `waitingOnUserInput`);
          let E = !b || m?.status === `inProgress`,
            D = m?.items[h],
            A = D?.type === `userMessage` ? D.content : m?.params.input,
            { displayRawText: j } = w({ input: A }),
            M =
              n(j)?.map(({ answer: e }) => e).join(`

`) ?? f(j);
          return {
            waitingFor: S,
            statusState: C,
            requestExcerpt: E ? c(M.slice(0, 1e3)) : null,
            responseExcerpt:
              E && v?.type === `agentMessage` ? c(v.text.slice(0, 1e3)) : null,
          };
        },
        { isEqual: L.default },
      )));
  }))();
}
export { B as n, P as t };
//# sourceMappingURL=registered-776636fe87ce.js.map
