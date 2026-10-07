import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BSt as t,
  D$ as n,
  GJt as r,
  HMt as i,
  Hcn as a,
  KJt as o,
  M$ as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  P7t as f,
  PE as p,
  Ucn as m,
  WMt as h,
  Zft as g,
  _7t as _,
  cft as v,
  eln as y,
  f7t as b,
  m7t as x,
  sfn as S,
  vtt as C,
  x4 as w,
  y7t as T,
} from "./app-shared-122c56612a72.js";
import {
  Kkn as E,
  Wxn as D,
  Zin as O,
  ean as k,
  ran as A,
} from "./app-initial-69cd8dbddec5.js";
import { Cc as j, wc as M } from "./app-primary-1a9a7a89414a.js";
function N(e) {
  let t = (0, I.c)(9),
    { accountId: r, children: i, conversationId: a, params: o } = e,
    c = x(n),
    l = h(`1290093942`),
    u = _(z, a),
    d = T(g);
  if (r == null || r !== d) return null;
  let f = l && u && o.extraParams?.disableFollowUpButton !== !0,
    p;
  t[0] !== r || t[1] !== a || t[2] !== o || t[3] !== c || t[4] !== f
    ? ((p = f
        ? () => {
            if (c.get(g) !== r) return;
            let e =
              s(c.value) == null ? k() : `chatgpt:${o.sourceConversationId}`;
            if (!e?.startsWith(`chatgpt:`)) return;
            let t = e.slice(8),
              n = c.get(R, a);
            (M(c, t, {
              accountId: r,
              label: o.query,
              instruction: `The user is referring to this in particular:\n${o.query}\n\n---\n\nReply to user query using the following additional context:\n ${n}`,
              disableWebSearch: !1,
              targetedReplyText: o.query,
              sidebarFollowUp: {
                conversationId: a,
                messageIds: Object.values(c.get(E, a) ?? {}).flatMap(P),
                originatingConversationId: o.sourceConversationId,
                category: `ledger_detail_sidebar`,
              },
            }),
              O(e));
          }
        : void 0),
      (t[0] = r),
      (t[1] = a),
      (t[2] = o),
      (t[3] = c),
      (t[4] = f),
      (t[5] = p))
    : (p = t[5]);
  let m;
  return (
    t[6] !== i || t[7] !== p
      ? ((m = (0, L.jsx)(F, { onFollowUp: p, children: i })),
        (t[6] = i),
        (t[7] = p),
        (t[8] = m))
      : (m = t[8]),
    m
  );
}
function P(e) {
  let { message: t } = e;
  return t?.id == null ? [] : [t.id];
}
function F(e) {
  let t = (0, I.c)(10),
    { children: n, onFollowUp: r } = e,
    i = r != null && `pb-24`,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = a(
        `h-full min-h-0 overflow-x-hidden overflow-y-auto overscroll-contain`,
        i,
      )),
      (t[0] = i),
      (t[1] = o));
  let s;
  t[2] !== n || t[3] !== o
    ? ((s = (0, L.jsx)(`div`, { className: o, children: n })),
      (t[2] = n),
      (t[3] = o),
      (t[4] = s))
    : (s = t[4]);
  let u;
  t[5] === r
    ? (u = t[6])
    : ((u =
        r != null &&
        (0, L.jsx)(`div`, {
          className: `absolute end-6 bottom-6`,
          children: (0, L.jsxs)(c, {
            color: `secondary`,
            size: `large`,
            onClick: r,
            children: [
              (0, L.jsx)(w, {}),
              (0, L.jsx)(l, {
                id: `entities.sidebarFollowUpFloatingButton.label`,
                defaultMessage: `Follow up`,
                description: `The label for the follow-up button, allowing users to ask follow up questions in the conversation based on the entity information shown in the sidebar when clicked.`,
              }),
            ],
          }),
        })),
      (t[5] = r),
      (t[6] = u));
  let d;
  return (
    t[7] !== s || t[8] !== u
      ? ((d = (0, L.jsxs)(`div`, {
          className: `relative h-full min-h-0 flex-1`,
          children: [s, u],
        })),
        (t[7] = s),
        (t[8] = u),
        (t[9] = d))
      : (d = t[9]),
    d
  );
}
var I, L, R, z;
function B() {
  return (B = e(() => {
    ((I = S()),
      m(),
      b(),
      u(),
      D(),
      v(),
      j(),
      A(),
      p(),
      C(),
      o(),
      d(),
      i(),
      (L = y()),
      (R = f(r, (e, { get: n }) =>
        Object.values(n(E, e) ?? {}).flatMap(({ message: e }) =>
          e == null ? [] : [t(e)],
        ).join(`
`),
      )),
      (z = f(r, (e, { get: t }) => t(R, e).trim().length > 0)));
  }))();
}
export { N as n, B as r, F as t };
//# sourceMappingURL=detail-panel-a85deea48bc1.js.map
