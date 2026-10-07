const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./download-markdown-9ee76282161b.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BPt as n,
  Ez as r,
  Qun as i,
  UPt as a,
  YPt as o,
  aB as s,
  oB as c,
  wz as l,
  zPt as u,
} from "./app-shared-122c56612a72.js";
import {
  $H as d,
  AH as f,
  D5t as p,
  Dz as m,
  Ez as h,
  PH as g,
  Yen as _,
  ZH as v,
  etn as y,
  iH as b,
  nH as x,
  ttn as S,
  z5t as C,
} from "./app-initial-69cd8dbddec5.js";
async function w(e, t) {
  let { accountId: n, userId: a } = e.value,
    o = _(e, n, a ?? null),
    s = [];
  try {
    let { downloadPageMarkdown: n } = await i(
      async () => {
        let { downloadPageMarkdown: e } = await import(
          `./download-markdown-9ee76282161b.js`
        );
        return { downloadPageMarkdown: e };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
      import.meta.url,
    );
    for (let i of t) {
      if (o.signal.aborted) break;
      r(i) === `page` && (await n(e, i.page_id, i.title)) && s.push(i.page_id);
    }
  } finally {
    o.stop();
  }
  return s;
}
async function T(e, t) {
  let { accountId: r, userId: i } = e.value,
    a = _(e, r, i ?? null),
    s = new Set(),
    l = { accountId: r, userId: i ?? null },
    u = t.map((e) => ({
      id: e.page_id,
      committed: !1,
      pageIds: new Set([e.page_id]),
    }));
  e.set(S, l, (e) => [...e, ...u]);
  try {
    let n = await c(t, (t) => x(e, t.page_id, r, i ?? null), {
      concurrency: 4,
    });
    a.signal.throwIfAborted();
    let o = n.flatMap((t) =>
        t != null && f(t) && e.get(d, t) !== `request_changes` ? [t] : [],
      ),
      l = new Map(
        o.map((t) => [
          t.page_id,
          e.get(C, t.page_id).ancestorPages.map((e) => e.page_id),
        ]),
      );
    o.sort(
      (e, t) =>
        (l.get(e.page_id)?.length ?? 0) - (l.get(t.page_id)?.length ?? 0),
    );
    for (let t of o) {
      if (
        (a.signal.throwIfAborted(),
        s.has(t.page_id) || e.get(d, t) === `request_changes`)
      )
        continue;
      let n = await e.get(h).mutateAsync({ kind: `page`, id: t.page_id });
      if (
        (a.signal.throwIfAborted(),
        n != null && s.add(t.page_id),
        n === `completed`)
      )
        for (let [e, n] of l) n.includes(t.page_id) && s.add(e);
    }
  } catch {
  } finally {
    (e.set(S, l, (e) => e.filter((e) => !u.includes(e))),
      !a.signal.aborted &&
        s.size < t.length &&
        e.get(o).danger(
          e.get(n).formatMessage({
            id: `space.library.deletePagesFailed`,
            defaultMessage: `Some pages could not be deleted. Check Trash before trying again`,
            description: `Bulk Page deletion failed or permission changed; the person must check Trash because a Page tree may have been partially deleted`,
          }),
          { errorAnalytics: { toastId: `space.library.deletePagesFailed` } },
        ),
      a.stop());
  }
  return [...s];
}
function E() {
  return (E = e(() => {
    (s(), a(), u(), m(), y(), l(), v(), g(), p(), b(), t());
  }))();
}
export { w as n, E as r, T as t };
//# sourceMappingURL=library-page-actions-7277082babd0.js.map
