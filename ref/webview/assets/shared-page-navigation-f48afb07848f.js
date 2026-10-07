import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BPt as t,
  UPt as n,
  XZ as r,
  YPt as i,
  YZ as a,
  ajt as o,
  cjt as s,
  hz as c,
  iFt as l,
  ikt as u,
  lkt as d,
  mkt as f,
  mz as p,
  okt as m,
  rFt as h,
  rz as g,
  tFt as _,
  zPt as v,
} from "./app-shared-122c56612a72.js";
import { Jen as y, Yen as b, qen as x } from "./app-initial-69cd8dbddec5.js";
function S(e) {
  let n = null,
    r = () => {
      (n?.abort(), (n = null));
    };
  return {
    cancel: r,
    open: async (s, f) => {
      r();
      let h = e.get(u),
        g = e.get(d),
        v = e.get(m);
      if (
        !/^page_[A-Za-z0-9_-]+$/u.test(s) ||
        h == null ||
        g == null ||
        v == null ||
        e.get(y) !== h ||
        e.get(c) !== `enabled`
      )
        return;
      let x = new AbortController();
      n = x;
      let S = b(e, h, g, v),
        C = e.get(_),
        w = e.watch(({ get: e }) => {
          let t = e(_);
          (e(u) !== h ||
            t.pathname !== C.pathname ||
            t.search !== C.search ||
            e(c) !== `enabled`) &&
            x.abort();
        }),
        T = AbortSignal.any([x.signal, S.signal]);
      try {
        T.throwIfAborted();
        let { metadata: t } = await o.safeGet(`/pages/{page_id}`, {
          parameters: {
            path: { page_id: s },
            query: {
              include_content: !1,
              include_block_attributions: !1,
              include_document_bootstrap: !1,
              include_checkpoint: !1,
            },
          },
          signal: T,
        });
        if (
          (T.throwIfAborted(),
          t.page_id !== s || !t.access.can_read || t.deleted_at != null)
        )
          throw Error(`Page is unavailable`);
        (e.set(
          p,
          { accountId: h, userId: g, accountUserId: v, pageId: s },
          t.view_only === !0,
        ),
          l(e, a(s, void 0, f)));
      } catch {
        T.aborted ||
          e.get(i).danger(
            e.get(t).formatMessage({
              id: `codex.space.page.linkLoadError`,
              defaultMessage: `Couldn’t load page`,
              description: `Status shown for an unlabeled Page link when its details could not be loaded`,
            }),
            { errorAnalytics: { toastId: `codex.space.page.linkLoadError` } },
          );
      } finally {
        (w(), S.stop(), n === x && (n = null));
      }
    },
  };
}
function C() {
  return (C = e(() => {
    (r(), h(), f(), n(), v(), x(), g(), s());
  }))();
}
export { C as n, S as t };
//# sourceMappingURL=shared-page-navigation-f48afb07848f.js.map
