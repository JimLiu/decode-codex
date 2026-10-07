import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  BS as n,
  Ez as r,
  UPt as i,
  VS as a,
  YPt as o,
  wz as s,
  zPt as c,
} from "./app-shared-122c56612a72.js";
import {
  D5t as l,
  G5t as u,
  J$ as d,
  Jen as f,
  P$ as p,
  R$ as m,
  W5t as h,
  Yen as g,
  Z$ as _,
  _2 as v,
  a$ as y,
  d$ as b,
  v2 as x,
} from "./app-initial-69cd8dbddec5.js";
async function S(e, t, n, i) {
  let a = e.get(f);
  if (a == null) throw Error(`page_menu_account_changed`);
  let o = g(e, a);
  try {
    let i = e.get(h, t) ?? (await e.query.getOrFetch(u, t))?.metadata;
    if (o.signal.aborted) throw Error(`page_menu_account_changed`);
    if (
      i == null ||
      r(i) !== `page` ||
      !i.access.can_read ||
      (n === `write` && !i.access.can_write)
    )
      throw Error(`page_menu_document_unavailable`);
  } finally {
    o.stop();
  }
  let s = y({ scope: e, pageId: t, requestedScope: n });
  try {
    if (
      (await new Promise((e, t) => {
        let r = (n) => {
            (clearTimeout(o),
              a(),
              n ? e() : t(Error(`page_menu_document_unavailable`)));
          },
          i = () => {
            let e = s.session.getSnapshot();
            e.status === `error` || e.status === `closed`
              ? r(!1)
              : e.hasCanonicalDocument &&
                (n === `read` || e.status === `connected`) &&
                r(!0);
          },
          a = s.session.subscribe(i),
          o = setTimeout(() => r(!1), 3e4);
        i();
      }),
      a == null || e.get(f) !== a)
    )
      throw Error(`page_menu_account_changed`);
    await i(s.session);
  } finally {
    s.release();
  }
}
async function C(e, r) {
  let i = e.get(f);
  try {
    await S(e, r, `read`, async (r) => {
      let i = e.get(t),
        a = d((e) => i.formatMessage(e)),
        o = p(a.parse(``), x(r.document).units, a);
      await n(a.serialize(o));
    });
  } catch {
    e.get(f) === i &&
      e.get(o).danger(
        e.get(t).formatMessage({
          id: `codex.space.page.copyMarkdownError`,
          defaultMessage: `Could not copy page`,
          description: `Notification when loading a Page to copy its Markdown fails`,
        }),
        { errorAnalytics: { toastId: `codex.space.page.copyMarkdownError` } },
      );
  }
}
function w() {
  return (w = e(() => {
    (i(), c(), v(), m(), s(), _(), b(), l(), a());
  }))();
}
export { w as n, S as r, C as t };
//# sourceMappingURL=page-menu-document-bdfc8bc38861.js.map
