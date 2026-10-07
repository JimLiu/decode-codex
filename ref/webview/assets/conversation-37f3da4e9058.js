import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  H3 as t,
  Nin as n,
  Oin as r,
  eln as i,
  sfn as a,
  vtt as o,
} from "./app-shared-122c56612a72.js";
import {
  BJ as s,
  Fj as c,
  Ij as l,
  XFt as u,
  YFt as d,
  zJ as f,
} from "./app-initial-69cd8dbddec5.js";
function p(e) {
  let r = (0, m.c)(27),
    {
      title: i,
      responseExcerpt: a,
      statusState: o,
      requestExcerpt: s,
      waitingFor: l,
      draft: u,
    } = e,
    p = o.unread || (o.unreadCount ?? 0) > 0;
  if (!a && !s && o.type === `idle` && !p && !l && !u) return null;
  let g = null,
    _ = !!u && o.type === `idle` && !l;
  if (l) {
    let e;
    (r[0] === l
      ? (e = r[1])
      : ((e = (0, h.jsx)(d, {
          variant: `warning`,
          children:
            l === `waitingOnApproval`
              ? (0, h.jsx)(n, {
                  id: `codex.localTaskRow.awaitingApproval`,
                  defaultMessage: `Awaiting approval`,
                  description: `Chip indicating a local task is waiting for user approval`,
                })
              : (0, h.jsx)(n, {
                  id: `codex.localTaskRow.needsInput`,
                  defaultMessage: `Needs input`,
                  description: `Status pill indicating an inactive local task needs user input`,
                }),
        })),
        (r[0] = l),
        (r[1] = e)),
      (g = e));
  } else if (o.type === `error`) {
    let e;
    (r[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(d, {
          variant: `danger`,
          children: (0, h.jsx)(n, {
            id: `tabThumbnail.conversation.failed`,
            defaultMessage: `Task failed`,
            description: `Status of a failed task in a tab preview`,
          }),
        })),
        (r[2] = e))
      : (e = r[2]),
      (g = e));
  } else if (o.type === `loading`) {
    let e;
    (r[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(n, {
          id: `tabThumbnail.conversation.working`,
          defaultMessage: `Working`,
          description: `Status of a conversation generating a response`,
        })),
        (r[3] = e))
      : (e = r[3]),
      (g = e));
  } else if (_) {
    let e;
    (r[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(n, {
          id: `threadWorkspace.tab.dragDraft`,
          defaultMessage: `Draft`,
          description: `Status of unsent text in the Chat tab preview`,
        })),
        (r[4] = e))
      : (e = r[4]),
      (g = e));
  } else if (p) {
    let e;
    (r[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, h.jsx)(n, {
          id: `localConversation.sideChat.unreadResponse`,
          defaultMessage: `Unread response`,
          description: `Accessible status announcing that a side chat has an unread response`,
        })),
        (r[5] = e))
      : (e = r[5]),
      (g = e));
  }
  let v = _ ? u : s,
    y;
  r[6] === v
    ? (y = r[7])
    : ((y = v
        ? {
            kind: `block`,
            content: (0, h.jsx)(`div`, {
              className: `ms-6 rounded-2xl bg-user-message px-3 py-2 text-sm leading-5 text-user-message`,
              children: (0, h.jsx)(`div`, {
                className: `line-clamp-2 break-words whitespace-pre-wrap`,
                children: v.slice(0, 300),
              }),
            }),
          }
        : null),
      (r[6] = v),
      (r[7] = y));
  let b = y,
    x;
  r[8] !== a || r[9] !== _
    ? ((x =
        !_ && a ? { kind: `text`, content: a.slice(0, 600), lines: 6 } : null),
      (r[8] = a),
      (r[9] = _),
      (r[10] = x))
    : (x = r[10]);
  let S = x,
    C;
  r[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, h.jsx)(t, {})), (r[11] = C))
    : (C = r[11]);
  let w;
  r[12] !== p || r[13] !== _ || r[14] !== o || r[15] !== l
    ? ((w =
        !l && !_ && o.type !== `error` && (o.type === `loading` || p)
          ? (0, h.jsx)(`span`, {
              "aria-hidden": `true`,
              children: (0, h.jsx)(f, { statusState: o }),
            })
          : null),
      (r[12] = p),
      (r[13] = _),
      (r[14] = o),
      (r[15] = l),
      (r[16] = w))
    : (w = r[16]);
  let T;
  r[17] !== b || r[18] !== S || r[19] !== o.type || r[20] !== l
    ? ((T = o.type !== `idle` || l ? [S, b] : [b, S]),
      (r[17] = b),
      (r[18] = S),
      (r[19] = o.type),
      (r[20] = l),
      (r[21] = T))
    : (T = r[21]);
  let E;
  return (
    r[22] !== g || r[23] !== w || r[24] !== T || r[25] !== i
      ? ((E = (0, h.jsx)(c, {
          icon: C,
          status: w,
          subtitle: g,
          title: i,
          sections: T,
        })),
        (r[22] = g),
        (r[23] = w),
        (r[24] = T),
        (r[25] = i),
        (r[26] = E))
      : (E = r[26]),
    E
  );
}
var m, h;
function g() {
  return (g = e(() => {
    ((m = a()), r(), u(), o(), s(), l(), (h = i()));
  }))();
}
export { g as n, p as t };
//# sourceMappingURL=conversation-37f3da4e9058.js.map
