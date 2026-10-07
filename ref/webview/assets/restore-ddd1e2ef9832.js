import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  EJt as n,
  Fj as r,
  P$ as i,
  UJt as a,
  Vj as o,
  W1t as s,
  WJt as c,
  ZA as l,
  hW as u,
  k$ as d,
  pW as f,
  rj as p,
  wJt as m,
  zPt as h,
} from "./app-shared-122c56612a72.js";
import {
  AQ as g,
  Act as _,
  Bhn as v,
  Cr as y,
  Dhn as b,
  Ehn as x,
  Ggn as S,
  NQ as C,
  Vhn as w,
  e_n as T,
  kct as E,
  vr as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as O,
  n as k,
} from "./local-conversation-thread-turn-entries-9bf07d83e0ce.js";
async function A(e, n, r, i) {
  let a = d(e.value);
  if (a == null) return !1;
  if (n.source === `generated-image`) return j(e, a, n, r, i);
  if (!R(e, n.hostId)) return !1;
  if (n.source === `artifact`) {
    if (!(await L(e, n.hostId, n.path)) || r.isDisconnected?.()) return !1;
    let t = m(n.path);
    return (
      i(
        e,
        {
          alt: t,
          attachmentSrc: n.path,
          imageSourceContext: { conversationId: a, hostId: n.hostId },
          initialView: `single`,
          referrerPolicy: `no-referrer`,
          src: n.path,
          title: t,
        },
        { ...r, durableIdentity: n },
      ),
      !0
    );
  }
  let o = await N(e, a, () => P(e, a, n));
  if (
    o == null ||
    !R(e, n.hostId) ||
    (n.attachmentIdentity.kind === `local-path` &&
      !(await L(e, n.hostId, n.attachmentIdentity.path)))
  )
    return !1;
  let s = e.get(t).formatMessage({
    id: `codex.localConversation.userImageAttachment`,
    defaultMessage: `User attachment`,
    description: `Alt text for user image attachment in local conversation`,
  });
  return (
    i(
      e,
      {
        alt: s,
        attachmentSrc: o,
        imageSourceContext: { conversationId: a, hostId: n.hostId },
        imageSource: `uploaded`,
        initialView: `single`,
        referrerPolicy: `no-referrer`,
        src: o,
        title: s,
      },
      { ...r, durableIdentity: n },
    ),
    !0
  );
}
async function j(e, n, r, i, a) {
  let o = await N(e, n, () => {
    let t = M(e, n);
    return t.some((e) => e.id === r.imageItemId && e.src != null) ? t : null;
  });
  if (o == null) return !1;
  let s = D({
      conversationTitle: e.get(b, n) ?? null,
      images: o,
      intl: e.get(t),
    }),
    c = s.find((e) => e.id === r.imageItemId && e.src.length > 0);
  return (
    c != null &&
    (a(
      e,
      {
        alt: c.alt,
        attachmentSrc: c.src,
        generatedImages: s,
        initialImageId: c.id,
        initialView: `single`,
        liveTailImagePolicy: `initial-only`,
        referrerPolicy: `no-referrer`,
        src: c.previewSrc,
        title: c.tabTitle,
      },
      { ...i, durableIdentity: r },
    ),
    !0)
  );
}
function M(e, t) {
  let n = e.get(w, t);
  return k({
    isAeonThread: n,
    isBackgroundSubagentsEnabled: !0,
    requestUserInputAsyncUiEnabled: !n,
    previousEntries: [],
    projectlessOutputDirectory: e.get(r, t) ?? null,
    visibleTurnEntries: e.get(C, {
      conversationId: t,
      isBackgroundSubagentsEnabled: !0,
    }).generatedImageTurnEntries,
  });
}
async function N(e, t, n) {
  let r = n();
  if (e.get(o, t) === `durable` || r != null || e.get(p, t) === !0) return r;
  try {
    await a(e, e.get(o, t)).ensureConversationHistoryLoaded(t);
  } catch {
    return null;
  }
  return n();
}
function P(e, t, n) {
  let { visibleTurnEntries: r } = e.get(C, {
    conversationId: t,
    isBackgroundSubagentsEnabled: !0,
  });
  for (let e of r) {
    if (!(`turn` in e)) continue;
    let { turn: t } = e,
      r = F(t.params.input, n);
    if (r != null) return r;
    let i = I(t.params.attachments, n);
    if (i != null) return i;
    for (let e of t.items) {
      if (e.type !== `userMessage` && e.type !== `steeringUserMessage`)
        continue;
      let t = F(e.type === `userMessage` ? e.content : e.input, n);
      if (t != null) return t;
      let r = I(e.attachments, n);
      if (r != null) return r;
    }
  }
  return null;
}
function F(e, t) {
  for (let n of e) {
    if (
      t.attachmentIdentity.kind === `asset-pointer` &&
      n.type === `image` &&
      `url` in n &&
      n.url === t.attachmentIdentity.pointer
    )
      return n.url;
    if (
      t.attachmentIdentity.kind === `local-path` &&
      n.type === `localImage` &&
      f(n.path) === t.attachmentIdentity.path
    )
      return n.path;
  }
  return null;
}
function I(e, t) {
  if (e == null || t.attachmentIdentity.kind !== `local-path`) return null;
  for (let n of e)
    for (let e of [n.fsPath, n.path]) {
      let n = f(e);
      if (n === t.attachmentIdentity.path) return n;
    }
  return null;
}
async function L(e, t, n) {
  if (!R(e, t)) return !1;
  try {
    return (
      (
        await e.query.getOrFetch(E, { hostId: t, paths: [n] })
      ).existingPaths.includes(n) && R(e, t)
    );
  } catch {
    return !1;
  }
}
function R(e, t) {
  return e.value.routeKind === `local-thread` && e.get(T) === t;
}
function z() {
  return (z = e(() => {
    (s(), c(), l(), y(), h(), _(), g(), O(), x(), v(), u(), i(), S(), n());
  }))();
}
z();
export { A as restoreImagePreviewTab };
//# sourceMappingURL=restore-ddd1e2ef9832.js.map
