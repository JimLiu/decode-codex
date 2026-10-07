import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  BPt as n,
  Ez as r,
  UPt as i,
  YPt as a,
  ajt as o,
  cjt as s,
  eA as c,
  qKt as l,
  vYt as u,
  w8t as d,
  wz as f,
  zPt as p,
} from "./app-shared-122c56612a72.js";
import {
  D5t as m,
  Jen as h,
  Xwn as g,
  Yen as _,
} from "./app-initial-69cd8dbddec5.js";
async function v(e, i, s, c) {
  let u = e.get(h),
    f = u == null ? null : _(e, u),
    p = s?.trim() || i,
    m = d(/\.md$/iu.test(p) ? p : `${p}.md`);
  try {
    try {
      var v = l();
      let e = c?.();
      if (e == null) {
        if (f == null) throw Error(`page_menu_account_changed`);
        let t = await o.safeGet(`/pages/{page_id}`, {
          parameters: {
            path: { page_id: i },
            query: { include_content: !0, include_document_bootstrap: !1 },
          },
          signal: AbortSignal.any([f.signal, AbortSignal.timeout(15e3)]),
        });
        if (
          (f.signal.throwIfAborted(),
          r(t.metadata) !== `page` ||
            !t.metadata.access.can_read ||
            t.content == null)
        )
          throw Error(`page_menu_document_unavailable`);
        e = t.content.markdown;
      }
      if (v.u(await Promise.resolve(t.workspaceFiles.saveCopy)) != null)
        try {
          var y = l();
          return (
            y.u(
              await t.workspaceFiles.saveCopy?.({
                bytes: new TextEncoder().encode(e),
                fileName: m,
              }),
            )?.path != null
          );
        } catch (e) {
          y.e = e;
        } finally {
          y.d();
        }
      return (g(new Blob([e], { type: `text/markdown;charset=utf-8` }), m), !0);
    } catch (e) {
      v.e = e;
    } finally {
      v.d();
    }
  } catch {
    return (
      e.get(h) === u &&
        e.get(a).danger(
          e.get(n).formatMessage({
            id: `codex.space.page.downloadMarkdownError`,
            defaultMessage: `Could not download page as Markdown`,
            description: `Notification when loading or saving a Page as a Markdown file fails`,
          }),
          {
            errorAnalytics: {
              toastId: `codex.space.page.downloadMarkdownError`,
            },
          },
        ),
      !1
    );
  } finally {
    f?.stop();
  }
}
function y() {
  return (y = e(() => {
    (u(), i(), p(), f(), m(), c(), s());
  }))();
}
y();
export { v as downloadPageMarkdown };
//# sourceMappingURL=download-markdown-9ee76282161b.js.map
