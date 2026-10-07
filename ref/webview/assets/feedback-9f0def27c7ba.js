import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  FE as n,
  IE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  QMt as c,
  R5t as l,
  Y5t as u,
  _7t as d,
  eln as f,
  f7t as p,
  sfn as m,
} from "./app-shared-122c56612a72.js";
import {
  JY as h,
  Mqt as g,
  Net as _,
  Pet as v,
  Ret as y,
  YY as b,
  jqt as x,
} from "./app-initial-69cd8dbddec5.js";
import { n as S, t as C } from "./loading-placeholder-5f99483dd3ce.js";
function w(e) {
  let t = (0, k.c)(3),
    { children: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, A.jsx)(a, {
        id: `restricted.aeonMessaging.activityHeading`,
        defaultMessage: `Recent activity`,
        description: `Heading for subtasks and subagents in the dot profile`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, A.jsx)(h.Section, {
          sectionKey: `orbit-activity`,
          divider: !1,
          mode: `accordion`,
          title: r,
          children: n,
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
function T() {
  let e = (0, k.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, A.jsx)(h.Item, {
          className: `select-none`,
          role: `status`,
          tone: `muted`,
          children: (0, A.jsx)(h.ItemLabel, {
            children: (0, A.jsx)(C, {
              children: (0, A.jsx)(a, {
                id: `restricted.aeonMessaging.activity.loading`,
                defaultMessage: `Loading activity`,
                description: `Loading announcement for the dot activity feed`,
              }),
            }),
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function E() {
  let e = (0, k.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, A.jsx)(h.Item, {
          className: `select-none`,
          role: `status`,
          tone: `muted`,
          children: (0, A.jsx)(h.ItemLabel, {
            children: (0, A.jsx)(a, {
              id: `restricted.aeonMessaging.activity.empty`,
              defaultMessage: `No recent activity`,
              description: `The dot has no recent tasks, chats, or scheduled activity to show in its profile`,
            }),
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function D(e) {
  let t = (0, k.c)(11),
    { isRetrying: r, onRetry: i } = e,
    o = r !== void 0 && r,
    s;
  t[0] === o
    ? (s = t[1])
    : ((s = o
        ? (0, A.jsx)(h.ItemLeading, {
            "aria-hidden": !0,
            children: (0, A.jsx)(n, { as: `span` }),
          })
        : null),
      (t[0] = o),
      (t[1] = s));
  let c, l;
  t[2] === o
    ? ((c = t[3]), (l = t[4]))
    : ((c = (0, A.jsx)(h.ItemLabel, {
        children: o
          ? (0, A.jsx)(a, {
              id: `restricted.aeonMessaging.activity.retrying`,
              defaultMessage: `Retrying activity…`,
              description: `Status announced while retrying a failed dot activity request`,
            })
          : (0, A.jsx)(a, {
              id: `restricted.aeonMessaging.activity.error`,
              defaultMessage: `Couldn’t load activity`,
              description: `Error shown when the dot activity feed cannot be fetched`,
            }),
      })),
      (l = o
        ? null
        : (0, A.jsx)(h.ItemMeta, {
            children: (0, A.jsx)(a, {
              id: `restricted.aeonMessaging.activity.retry`,
              defaultMessage: `Try again`,
              description: `Retry loading dot activity after a failed request`,
            }),
          })),
      (t[2] = o),
      (t[3] = c),
      (t[4] = l));
  let u;
  return (
    t[5] !== o || t[6] !== i || t[7] !== s || t[8] !== c || t[9] !== l
      ? ((u = (0, A.jsx)(`div`, {
          role: `status`,
          children: (0, A.jsxs)(h.ItemButton, {
            className: `select-none`,
            disabled: o,
            onClick: i,
            children: [s, c, l],
          }),
        })),
        (t[5] = o),
        (t[6] = i),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l),
        (t[10] = u))
      : (u = t[10]),
    u
  );
}
function O(e) {
  let n = (0, k.c)(15),
    { state: r, isRetrying: o, onRetry: s } = e,
    c = o !== void 0 && o,
    u = d(t, v),
    f;
  n[0] === r
    ? (f = n[1])
    : ((f = (0, A.jsx)(a, {
        id: `orbit.activity.detail.feedback.title`,
        defaultMessage: `{state, select, archived {Couldn’t load this archived chat} missing {This chat is no longer available} empty {No messages yet} other {Couldn’t load this chat}}`,
        description: `Title for a chat preview that has no messages or cannot load. Archived means the chat is confirmed archived; missing means the server confirmed it cannot be found; error is a temporary or unknown failure.`,
        values: { state: r },
      })),
      (n[0] = r),
      (n[1] = f));
  let p = f,
    m;
  n[2] === u
    ? (m = n[3])
    : ((m = (e) =>
        (0, A.jsx)(
          l,
          {
            className: `underline`,
            to: u ? _ : `/settings/data-controls?view=archived-chats`,
            children: e,
          },
          `archivedChats`,
        )),
      (n[2] = u),
      (n[3] = m));
  let h;
  n[4] !== r || n[5] !== m
    ? ((h = (0, A.jsx)(a, {
        id: `orbit.activity.detail.feedback.descriptionWithArchivedSettings`,
        defaultMessage: `{state, select, archived {We couldn’t retrieve its messages. View <archivedChats>archived chats</archivedChats>} missing {It may have been deleted or you may no longer have access} empty {This chat doesn’t have any messages to display} other {Check your connection and try again}}`,
        description: `Explanation beneath a chat preview’s empty or error state. The archivedChats tag opens the active archive surface or the Archived chats page in Settings.`,
        values: { state: r, archivedChats: m },
      })),
      (n[4] = r),
      (n[5] = m),
      (n[6] = h))
    : (h = n[6]);
  let g = h,
    y;
  n[7] !== c || n[8] !== s || n[9] !== r
    ? ((y =
        r === `error` || r === `archived`
          ? (0, A.jsx)(i, {
              loading: c,
              disabled: c,
              onClick: s,
              children: (0, A.jsx)(a, {
                id: `orbit.activity.detail.feedback.retry`,
                defaultMessage: `Try again`,
                description: `Retry loading the chat preview’s messages`,
              }),
            })
          : null),
      (n[7] = c),
      (n[8] = s),
      (n[9] = r),
      (n[10] = y))
    : (y = n[10]);
  let b = y,
    S;
  return (
    n[11] !== b || n[12] !== g || n[13] !== p
      ? ((S = (0, A.jsx)(`div`, {
          className: `flex min-h-0 flex-1`,
          role: `status`,
          children: (0, A.jsx)(x, {
            className: `flex-1`,
            title: p,
            description: g,
            actions: b,
          }),
        })),
        (n[11] = b),
        (n[12] = g),
        (n[13] = p),
        (n[14] = S))
      : (S = n[14]),
    S
  );
}
var k, A;
function j() {
  return (j = e(() => {
    ((k = m()), p(), o(), u(), s(), g(), r(), y(), c(), b(), S(), (A = f()));
  }))();
}
export { w as a, T as i, E as n, j as o, D as r, O as t };
//# sourceMappingURL=feedback-9f0def27c7ba.js.map
