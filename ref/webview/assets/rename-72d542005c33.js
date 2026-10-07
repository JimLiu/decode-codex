import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { V0t as t, vYt as n } from "./app-shared-122c56612a72.js";
import { D5t as r, H5t as i } from "./app-initial-69cd8dbddec5.js";
import { n as a, t as o } from "./state-6d618be1b45d.js";
async function s({
  scope: e,
  pageId: n,
  documentType: r,
  title: o,
  onPending: s,
  signal: c,
}) {
  if (c.aborted) throw Error(`page_menu_account_changed`);
  let l = t(),
    u = () => l.reject(Error(`page_menu_account_changed`));
  c.addEventListener(`abort`, u, { once: !0 });
  let d = setTimeout(
      () => l.reject(Error(`page_menu_document_unavailable`)),
      3e4,
    ),
    f = e.get(a, { pageId: e.get(i, n), documentType: r }),
    p = !0,
    m = e.watch(({ get: t }) => {
      (t(f),
        queueMicrotask(() => {
          if (!p || c.aborted) return;
          let t = e.get(f);
          t?.rename == null
            ? (t?.status.phase === `error` ||
                t?.status.phase === `closed` ||
                t?.status.scope === `read` ||
                t?.status.scope === `comment`) &&
              l.reject(Error(`page_rename_unavailable`))
            : l.resolve(t.rename);
        }));
    });
  try {
    let e = await l.promise;
    if ((clearTimeout(d), c.aborted)) throw Error(`page_menu_account_changed`);
    await e(o, s);
  } finally {
    ((p = !1), clearTimeout(d), c.removeEventListener(`abort`, u), m());
  }
}
function c() {
  return (c = e(() => {
    (n(), r(), o());
  }))();
}
c();
export { s as renameNativePage };
//# sourceMappingURL=rename-72d542005c33.js.map
