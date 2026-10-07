import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  GJt as n,
  Hpt as r,
  KJt as i,
  O5t as a,
  Upt as o,
  Vpt as s,
  Y5t as c,
  cfn as l,
  d7t as u,
  eA as d,
  eln as f,
  f7t as p,
  gWt as m,
  m7t as h,
  pWt as g,
  s7t as _,
  sfn as v,
  vYt as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  DQ as x,
  EQ as S,
  Xin as C,
  YZ as w,
  dg as T,
  ran as E,
  sQ as D,
  ug as O,
} from "./app-initial-69cd8dbddec5.js";
import { n as k, t as A } from "./quick-chat-window-1d3f875af8b7.js";
function j() {
  let e = (0, N.c)(15),
    r = h(n),
    { conversationId: i } = _(),
    [c] = u(),
    l = b(D),
    d,
    f;
  if (
    (e[0] === i
      ? ((d = e[1]), (f = e[2]))
      : ((d = () => {
          if (i == null) {
            t.quickChatWindow?.rendererReady(null);
            return;
          }
          C();
          let e = requestAnimationFrame(() => {
            t.quickChatWindow?.rendererReady(i);
          });
          return () => cancelAnimationFrame(e);
        }),
        (f = [i]),
        (e[0] = i),
        (e[1] = d),
        (e[2] = f)),
    (0, P.useEffect)(d, f),
    i == null)
  )
    return null;
  let p;
  if (e[3] !== i || e[4] !== c || e[5] !== l) {
    let t = s(i),
      n = c.get(`contextSourceConversationId`),
      r;
    e[7] === c
      ? (r = e[8])
      : ((r = c.get(`contextSourceHostId`)), (e[7] = c), (e[8] = r));
    let u = r;
    ((p = l ?? {
      contextSourceThread:
        n == null || u == null ? null : { threadId: a(n), hostId: u },
      conversationId: t,
      hasConversation: !o(t),
      initialScrollMode: `follow`,
      projectId: null,
      projectName: null,
      selectedTextSourceConversationId: null,
      title: null,
    }),
      (e[3] = i),
      (e[4] = c),
      (e[5] = l),
      (e[6] = p));
  } else p = e[6];
  let v = p,
    y;
  e[9] !== r || e[10] !== v.hasConversation
    ? ((y = (e) => {
        (x(r, {
          action: g.CODEX_QUICK_CHAT_LIFECYCLE_ACTION_CLOSED,
          hasConversation: v.hasConversation,
          source: e,
          surface: m.CODEX_QUICK_CHAT_SURFACE_WINDOW,
        }),
          window.close());
      }),
      (e[9] = r),
      (e[10] = v.hasConversation),
      (e[11] = y))
    : (y = e[11]);
  let S;
  return (
    e[12] !== v || e[13] !== y
      ? ((S = (0, F.jsx)(O, {
          value: `quick-chat`,
          children: (0, F.jsx)(A, {
            canPopOut: !1,
            session: v,
            variant: `window`,
            onAddToComposer: M,
            onClose: y,
          }),
        })),
        (e[12] = v),
        (e[13] = y),
        (e[14] = S))
      : (S = e[14]),
    S
  );
}
async function M(e) {
  let n = t.quickChatWindow;
  if (n == null) throw Error(`Quick Chat window service is unavailable`);
  await n.addToComposer(e);
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = v()),
      p(),
      y(),
      (P = l()),
      c(),
      E(),
      d(),
      i(),
      T(),
      r(),
      S(),
      w(),
      k(),
      (F = f()));
  }))();
}
I();
export { j as QuickChatWindowPage };
//# sourceMappingURL=quick-chat-window-page-6b170d3a4229.js.map
