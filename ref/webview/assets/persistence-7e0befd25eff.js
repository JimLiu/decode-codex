import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  B7t as n,
  BPt as r,
  Bvt as i,
  GJt as a,
  Gvt as o,
  Hdn as s,
  KJt as c,
  Ndn as l,
  Rdn as u,
  S0t as d,
  Sdn as f,
  UPt as p,
  YPt as m,
  ZRt as h,
  f7t as g,
  ikt as _,
  jjt as v,
  kjt as y,
  lkt as b,
  m9t as x,
  mkt as S,
  udn as C,
  vYt as w,
  zPt as T,
} from "./app-shared-122c56612a72.js";
import { eTn as E, nTn as D } from "./app-initial-69cd8dbddec5.js";
import { $o as O, es as k } from "./app-primary-1a9a7a89414a.js";
import { a as A, n as j } from "./library-file-download-16ba4737cabb.js";
function M(e, n, r, i) {
  try {
    t(e, O, {
      eventName: `chatgpt_learning_flashcards_${n}`,
      eventData: JSON.stringify({
        analytics_version: 1,
        source: `ui`,
        surface: r.surface,
        library_file_id: r.libraryFileId,
        deck_id: r.libraryFileId ?? r.deckInstanceId,
        deck_instance_id: r.deckInstanceId,
        card_instance_id: `card_id` in i ? r.cardInstanceId : void 0,
        review_pass_id: r.reviewPassId,
        pass_kind: r.passKind,
        conversation_id: r.conversationId,
        source_message_id: r.sourceMessageId,
        ...i,
      }),
    });
  } catch {}
}
function N(e, t) {
  if (typeof IntersectionObserver > `u`) return () => {};
  let n = !0,
    r = new IntersectionObserver(
      (e) => {
        if (n && document.visibilityState === `visible`)
          for (let n of e)
            n.isIntersecting && n.intersectionRatio >= 0.5 && t(n.target);
      },
      { threshold: 0.5 },
    ),
    i = () => {
      (r.disconnect(),
        document.visibilityState === `visible` &&
          e.forEach((e) => r.observe(e)));
    };
  return (
    document.addEventListener(`visibilitychange`, i),
    i(),
    () => {
      ((n = !1),
        document.removeEventListener(`visibilitychange`, i),
        r.disconnect());
    }
  );
}
function P() {
  return (P = e(() => {
    (k(), h());
  }))();
}
async function F(e, t, n) {
  t?.throwIfAborted();
  let r = { path: { library_file_id: e } },
    a = { [d]: n },
    o = !1,
    s = await i
      .safeGet(`/files/library/files/{library_file_id}`, {
        parameters: r,
        additionalHeaders: a,
        signal: t,
        expectedErrorStatuses: [403, 404],
      })
      .catch((e) => {
        if (!(e instanceof y) || e.status !== 404) throw e;
        return (
          t?.throwIfAborted(),
          (o = !0),
          i.safeGet(`/files/library/files/{library_file_id}/node`, {
            parameters: r,
            additionalHeaders: a,
            signal: t,
            expectedErrorStatuses: [403, 404],
          })
        );
      });
  if (
    s.trashed_at ||
    (s.library_artifact_type !== `flashcards` &&
      !(o && s.access_kind === `owned` && s.library_artifact_type == null))
  )
    throw Error(`Flashcard deck is unavailable`);
  let c = s.access_kind == null ? o : s.access_kind !== `owned`;
  return {
    version:
      `current_version_number` in s ? (s.current_version_number ?? null) : null,
    readOnly: c,
  };
}
function I() {
  return (I = e(() => {
    (w(), o(), v());
  }))();
}
function L(e) {
  let t = 0;
  for (let n of e) if (((t += 1), t > 400)) return !0;
  return !1;
}
function R() {
  return (R = e(() => {}))();
}
async function z(e, t, n, r) {
  if (r != null) {
    let e = await j(r, t);
    return { artifact: H.parse(JSON.parse(await e.text())) };
  }
  let a = { path: { library_file_id: e } },
    o = { [d]: n },
    { content_url: s } = await i.safeGet(
      `/files/library/files/{library_file_id}/content_url`,
      {
        parameters: a,
        additionalHeaders: o,
        expectedErrorStatuses: [403, 404],
        signal: t,
      },
    ),
    c = await E({ downloadUrl: s }, t);
  return { artifact: H.parse(JSON.parse(await c.text())) };
}
async function B(e, t) {
  let n = await F(e, void 0, t);
  if (n.readOnly) throw Error(`Flashcard editing is unavailable`);
  let r = n.version;
  if (
    r == null &&
    ((r =
      (
        await i.safeGet(`/files/library/files/{library_file_id}/versions`, {
          parameters: { path: { library_file_id: e }, query: { limit: 1 } },
          additionalHeaders: { "X-OpenAI-Expected-Account-Id": t },
        })
      ).items.find((e) => e.is_current)?.version_number ?? null),
    r == null)
  )
    throw Error(`Flashcard editing is unavailable`);
  let { artifact: a } = await z(e, void 0, t);
  return { artifact: a, version: r };
}
var V, H;
function U() {
  return (U = e(() => {
    (w(),
      C(),
      o(),
      A(),
      D(),
      I(),
      R(),
      (V = s()
        .min(1)
        .refine((e) => !L(e))),
      (H = u({
        schema_version: l(1),
        artifact_type: l(`flashcards`),
        title: s().min(1).max(120),
        cards: f(u({ id: s().min(1).max(128), front: V, back: V }))
          .min(1)
          .max(100),
      }).refine(
        ({ cards: e }) => new Set(e.map(({ id: e }) => e)).size === e.length,
      )));
  }))();
}
function W(e, t) {
  return {
    ...e,
    cards: e.cards.some(({ id: e }) => e === t.card.id)
      ? e.cards.map((e) => (e.id === t.card.id ? t.card : e))
      : [...e.cards, t.card],
  };
}
function G(e, t, n, r) {
  return i.safePatch(`/learning/flashcards/{library_file_id}`, {
    additionalHeaders: { "x-openai-use-sheep": `1`, [d]: r },
    parameters: { path: { library_file_id: e } },
    requestBody: { artifact: t, expected_current_version: n },
    expectedErrorStatuses: [403, 404, 409, 422],
  });
}
function K(e, t) {
  let n = t.cards.find(({ id: t }) => t === e.card.id);
  return e.previousCard == null
    ? n == null
    : n != null &&
        n.front === e.previousCard.front &&
        n.back === e.previousCard.back;
}
var q;
function J() {
  return (J = e(() => {
    (g(),
      w(),
      S(),
      o(),
      p(),
      T(),
      c(),
      v(),
      P(),
      U(),
      (q = n(a, (e, { signal: t }) => {
        let n = t([]),
          i,
          a = t([]),
          o = Promise.resolve(),
          s = new Set(),
          c = [`library-flashcards`, e.accountId, e.userId, e.libraryFileId],
          l = (t) => t.get(_) === e.accountId && t.get(b) === e.userId,
          u = (e, t) => {
            e.set(a, (e) => e.filter((e) => e.card.id !== t));
          },
          d = (e, t, r) => {
            if (!l(e)) return;
            r != null && s.add(r);
            let i = e.get(n),
              a = i.reduce(W, t).cards;
            for (let e of s) e(a);
            i.length === 0 && s.clear();
          };
        return {
          pending$: n,
          failed$: a,
          clearFailure: u,
          publishCards: d,
          enqueue: (t, f, p, h, g, _, v) => {
            if (!l(t)) return;
            x(t, () => {
              (u(t, p.card.id), t.set(n, (e) => [...e, p]));
            });
            let b = t.queryClient.getQueryData(c) ?? i ?? f;
            (d(t, b.artifact, _),
              (o = o
                .catch(() => {})
                .then(async () => {
                  let o = !1,
                    u = !1,
                    b = {
                      edit_id: p.id,
                      card_id: p.card.id,
                      change_type: p.previousCard == null ? `add` : `edit`,
                    };
                  try {
                    if (!l(t)) return;
                    let n = await B(e.libraryFileId, e.accountId);
                    if (
                      !l(t) ||
                      (await t.queryClient.cancelQueries(
                        { queryKey: c, exact: !0 },
                        { revert: !1 },
                      ),
                      !l(t))
                    )
                      return;
                    if (
                      ((i = { artifact: n.artifact }),
                      t.queryClient.setQueryData(c, i),
                      !K(p, n.artifact))
                    )
                      throw (
                        (o = !0),
                        Error(
                          `This flashcard changed while it was being edited`,
                        )
                      );
                    let r = n.version,
                      a = W(n.artifact, p),
                      s;
                    try {
                      s = await G(e.libraryFileId, a, r, e.accountId);
                    } catch (u) {
                      if (!(u instanceof y) || u.status !== 409 || !l(t))
                        throw u;
                      if (
                        ((n = await B(e.libraryFileId, e.accountId)),
                        !l(t) ||
                          (await t.queryClient.cancelQueries(
                            { queryKey: c, exact: !0 },
                            { revert: !1 },
                          ),
                          !l(t)))
                      )
                        return;
                      if (
                        ((i = { artifact: n.artifact }),
                        t.queryClient.setQueryData(c, i),
                        (o = !K(p, n.artifact)),
                        o)
                      )
                        throw u;
                      ((r = n.version),
                        (a = W(n.artifact, p)),
                        (s = await G(e.libraryFileId, a, r, e.accountId)));
                    }
                    if (
                      !l(t) ||
                      ((u = !0),
                      M(t, `edit_save_result`, h, {
                        ...b,
                        outcome:
                          s.current_version_number > r
                            ? `changed`
                            : `unchanged`,
                        acknowledged: !0,
                        current_version_number: s.current_version_number,
                      }),
                      await t.queryClient.cancelQueries(
                        { queryKey: c, exact: !0 },
                        { revert: !1 },
                      ),
                      !l(t))
                    )
                      return;
                    ((i = { artifact: a }),
                      t.queryClient.setQueryData(c, i),
                      t.queryClient.invalidateQueries({
                        queryKey: [`library-api`, e.accountId],
                      }),
                      await g?.());
                  } catch {
                    if (u || !l(t)) return;
                    (M(t, `edit_save_result`, h, {
                      ...b,
                      outcome: `failed`,
                      acknowledged: !1,
                      failure_reason: o ? `conflict` : `request`,
                    }),
                      t.set(a, (e) => [
                        ...e.filter((e) => e.card.id !== p.card.id),
                        p,
                      ]));
                    let e = t.get(r),
                      n = t.get(m).danger(
                        e.formatMessage({
                          id: `libraryNext.flashcards.saveFailedToast`,
                          defaultMessage: `Your flashcard changes weren’t saved`,
                          description: `Persistent error toast after a saved flashcard edit fails. The user's draft has been retained, even if the editor has already closed.`,
                        }),
                        {
                          errorAnalytics: {
                            toastId: `libraryNext.flashcards.saveFailedToast`,
                          },
                          duration: 0,
                          hasCloseButton: !0,
                          primaryAction: v
                            ? {
                                label: e.formatMessage({
                                  id: `libraryNext.flashcards.recoverDraft`,
                                  defaultMessage: `Recover draft`,
                                  description: `Button in a flashcard save-error toast that reopens the editor with the user's unsaved front and back text.`,
                                }),
                                onClick: () => {
                                  (l(t) &&
                                    t.get(a).some((e) => e.id === p.id) &&
                                    v(),
                                    n.close());
                                },
                              }
                            : void 0,
                        },
                      );
                  } finally {
                    if (
                      (t.set(n, (e) => e.filter((e) => e.id !== p.id)), l(t))
                    ) {
                      let e = t.queryClient.getQueryData(c) ?? i ?? f;
                      d(t, e.artifact, _);
                    }
                    (t.get(n).length === 0 && s.clear(),
                      !l(t) &&
                        !u &&
                        t.set(a, (e) => [
                          ...e.filter((e) => e.card.id !== p.card.id),
                          p,
                        ]));
                  }
                })));
          },
        };
      })));
  }))();
}
export {
  z as a,
  I as c,
  M as d,
  N as f,
  U as i,
  F as l,
  q as n,
  R as o,
  J as r,
  L as s,
  W as t,
  P as u,
};
//# sourceMappingURL=persistence-7e0befd25eff.js.map
