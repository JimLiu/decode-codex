import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  a9t as t,
  cdn as n,
  ldn as r,
  o9t as i,
} from "./app-shared-122c56612a72.js";
import { n as a, r as o } from "./persistence-7e0befd25eff.js";
function s(e, n) {
  let i = [`library-flashcards`, n.accountId, n.userId, n.libraryFileId],
    o = t(i),
    s = [`library-flashcards-access`, n.accountId, n.userId, n.libraryFileId],
    c = t(s),
    l = e.queryClient.getQueryCache(),
    u,
    d = e.get(a, {
      accountId: n.accountId,
      userId: n.userId,
      libraryFileId: n.libraryFileId,
    }),
    f = (e) => {
      n.isCurrent() && n.applyCards(e);
    };
  return l.subscribe((t) => {
    if (
      (t.query.queryHash !== o && t.query.queryHash !== c) ||
      t.type !== `updated` ||
      t.action.type !== `success` ||
      t.action.manual === !0 ||
      l.get(t.query.queryHash) !== t.query ||
      !n.isCurrent()
    )
      return;
    let a = e.queryClient.getQueryData(i),
      p = e.queryClient.getQueryData(s);
    if (a == null || p?.readOnly !== !1 || a.artifact === u) return;
    u = a.artifact;
    let m = n.getSourceCards();
    if (m == null) return;
    let h = a.artifact.cards;
    if (m.length !== h.length || m.some((e, t) => e.id !== h[t]?.id)) {
      n.runSync().catch((e) => {
        r.warning(`Flashcard source refresh failed`, {
          safe: {},
          sensitive: { error: e },
        });
      });
      return;
    }
    d.publishCards(e, a.artifact, f);
  });
}
function c() {
  return (c = e(() => {
    (i(), n(), o());
  }))();
}
c();
export { s as observeFlashcardSourceCards };
//# sourceMappingURL=observe-source-cards-415d794c8b97.js.map
