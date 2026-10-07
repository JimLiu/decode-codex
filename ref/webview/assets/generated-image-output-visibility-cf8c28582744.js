import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Axt as t,
  Txt as n,
  _Q as r,
  gQ as i,
  wxt as a,
} from "./app-shared-122c56612a72.js";
import { n as o, t as s } from "./agent-activity-item-110615244d49.js";
function c(e, n = !1, r = !1, i) {
  let o = e.filter((e) => e.type !== `steered` && !0),
    s = o.length === e.length ? e : o;
  return n
    ? a(
        s,
        r,
        i?.hostId,
        i?.hideIncompleteAeonAssistantMessages,
        i?.computerHandoffsByItemId,
      )
    : i?.projectAeonUserMessageReactions === !0
      ? t(s)
      : s;
}
function l(e, t = !0) {
  let n = [],
    r = [],
    i = (e) => {
      r.length !== 0 &&
        (n.push({ type: `activity`, items: r, collapseWhenPossible: e }),
        (r = []));
    };
  for (let a of e) {
    if (a.type === `user-message`) {
      (i(!1), n.push({ type: `user-message`, item: a }));
      continue;
    }
    if (a.type === `generated-image`) {
      i(!1);
      let e = n.at(-1);
      e?.type === `generated-images`
        ? e.items.push(a)
        : n.push({ type: `generated-images`, items: [a] });
      continue;
    }
    if (a.type === `assistant-message`) {
      (i(t), n.push({ type: `assistant-message`, item: a }));
      continue;
    }
    r.push(a);
  }
  return (i(!1), n);
}
function u() {
  return (u = e(() => {
    n();
  }))();
}
function d(e, t = !0, n, r) {
  let i = [],
    a = l(e, t),
    o = -1;
  for (let [e, t] of a.entries()) t.type === `user-message` && (o = e);
  let c = 0;
  for (let [e, t] of a.entries())
    switch (t.type) {
      case `activity`: {
        let a = [],
          o = 0,
          c = () => {
            a.length !== 0 &&
              (i.push({
                type: `agent-activity`,
                key: f(`transcript-activity`, a, `${e}-${o}`, r),
                items: a,
                collapseWhenPossible: t.collapseWhenPossible,
              }),
              (a = []),
              (o += 1));
          };
        for (let [r, o] of t.items.entries()) {
          let l = t.items[r - 1];
          if (
            o.type === `subagent-activity` &&
            !o.isMessage &&
            l?.type === `subagent-activity` &&
            !l.isMessage
          )
            continue;
          let u =
            o.type === `reasoning` ||
            o.type === `automatic-approval-review` ||
            o.type === `subagent-activity`
              ? null
              : s(o);
          if (u?.grouping === `standalone` || n?.has(o) === !0) {
            (c(),
              i.push({
                type: `activity-item`,
                key: `transcript-activity-item-${p(o, `${e}-${r}`)}`,
                item: o,
              }));
            continue;
          }
          if (
            o.type === `reasoning` ||
            o.type === `automatic-approval-review` ||
            u != null
          ) {
            a.push(o);
            continue;
          }
          (c(),
            o.type !== `turn-diff` &&
              i.push({
                type: `activity-item`,
                key: `transcript-activity-item-${p(o, `${e}-${r}`)}`,
                item: o,
              }));
        }
        c();
        break;
      }
      case `assistant-message`:
        i.push({
          type: `assistant-message`,
          key: `transcript-assistant-${p(t.item, String(e))}`,
          item: t.item,
        });
        break;
      case `generated-images`:
        i.push({
          type: `generated-images`,
          key: f(`transcript-generated-images`, t.items, String(e), r),
          items: t.items,
        });
        break;
      case `user-message`:
        (i.push({
          type: `user-message`,
          key: `transcript-user-${p(t.item, String(e))}`,
          item: t.item,
          isFirstUserMessage: c === 0,
          isLastUserMessage: e === o,
        }),
          (c += 1));
    }
  return i;
}
function f(e, t, n, r) {
  let i = `${e}-${p(t[0], n)}`;
  if (r == null || r(i)) return i;
  for (let i = 1; i < t.length; i += 1) {
    let a = `${e}-${p(t[i], n)}`;
    if (r(a)) return a;
  }
  return i;
}
function p(e, t) {
  let n;
  return (
    `searchItemId` in e && e.searchItemId != null
      ? (n = e.searchItemId)
      : `sourceItemId` in e && e.sourceItemId != null
        ? (n = e.sourceItemId)
        : `id` in e
          ? (n = e.id)
          : `callId` in e
            ? (n = e.callId)
            : `requestId` in e
              ? (n = e.requestId)
              : `handoffId` in e && (n = e.handoffId),
    n == null ? t : `${e.type}:${typeof n}:${n}`
  );
}
function m() {
  return (m = e(() => {
    (o(), u());
  }))();
}
function h({ items: e, interruptedByThisClient: t, isTurnInProgress: n }) {
  let r = [],
    i = 0,
    a = 0;
  for (let t of e) {
    if (t.type === `user-message` && t.steeringStatus != null) {
      ((i = 0), (a += 1));
      continue;
    }
    if (t.type === `steered`) {
      a > 0 ? --a : (i = 0);
      continue;
    }
    if (t.type === `generated-image`) {
      if (t.src != null) {
        r.push(t);
        continue;
      }
      n &&
        (t.status === `in_progress` || t.status === `inProgress`) &&
        (i += 1);
    }
  }
  return {
    completedImages: r,
    hasPendingItems: i > 0,
    pendingPlaceholderCount: t ? 0 : i,
  };
}
function g({
  completedImages: e,
  endResourcePaths: t,
  pendingPlaceholderCount: n,
}) {
  let r = v(t) ? [] : e;
  return r.length === 0 && n === 0 ? null : { images: r, pendingImageCount: n };
}
function _(e) {
  return e.some(
    (e) =>
      e.type === `generated-image` &&
      (e.failure?.type !== `usageLimitExceeded` ||
        e.failure.limitId !== `image_gen`),
  );
}
function v(e) {
  return e.some((e) => i(e) === `pptx`);
}
function y() {
  return (y = e(() => {
    r();
  }))();
}
export { _ as a, c, v as i, u as l, g as n, d as o, y as r, m as s, h as t };
//# sourceMappingURL=generated-image-output-visibility-cf8c28582744.js.map
