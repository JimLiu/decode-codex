const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./open-chatgpt-file-abaecc63ef78.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BPt as n,
  Bvt as r,
  C1t as i,
  Gvt as a,
  Qun as o,
  S0t as s,
  UPt as c,
  Uvt as l,
  YPt as u,
  ikt as d,
  kK as f,
  lkt as p,
  mkt as m,
  vYt as h,
  zPt as g,
} from "./app-shared-122c56612a72.js";
import {
  CTn as _,
  Lzt as v,
  Pzt as y,
  STn as b,
  UCn as x,
  VCn as S,
  Xwn as C,
  eTn as w,
  gf as T,
  gm as E,
  hf as D,
  hm as O,
  mm as k,
  nTn as A,
  wTn as j,
  yTn as M,
} from "./app-initial-69cd8dbddec5.js";
import { n as N, t as P } from "./library-file-metadata-f1f8e248f32e.js";
async function F(e, t, a, c = new AbortController().signal) {
  let f = e.get(d),
    m = e.get(p);
  if (f == null || m == null) return;
  let h = e.get(n),
    g = () => {
      if ((c.throwIfAborted(), e.get(d) !== f || e.get(p) !== m))
        throw new DOMException(`Account changed`, `AbortError`);
    },
    v = async (e = c) => {
      g();
      let t = await r.safeGet(`/messaging/rooms/{room_id}/files/{file_id}`, {
        additionalHeaders: { [s]: f },
        expectedErrorStatuses: [401, 403, 404],
        retry: !1,
        signal: AbortSignal.any([c, e]),
        parameters: { path: { room_id: a.roomId, file_id: a.fileId } },
      });
      return (g(), e.throwIfAborted(), t);
    },
    b = async (e) => {
      e.throwIfAborted();
      let t = await v(e);
      if (t.download_url == null) throw Error(`File download is unavailable`);
      let n = _(t.download_url),
        r =
          n == null
            ? M({ download_url: t.download_url })
            : { downloadUrl: n, requestHeaders: l() },
        i = await w(
          {
            ...r,
            requestHeaders:
              r.requestHeaders == null
                ? void 0
                : { ...r.requestHeaders, [s]: f },
          },
          AbortSignal.any([c, e]),
        );
      return (g(), i);
    },
    x = async () => C(await b(c), a.name);
  try {
    let n = await v(),
      r = n.name || a.name,
      s = y(r, `audio`) === `audio`;
    if (
      n.library_file_id != null &&
      i(n.library_file_id) &&
      !s &&
      O.isAvailable(e)
    ) {
      let t = await P(n.library_file_id, f, c).then(
        () => !0,
        () => !1,
      );
      if ((g(), t)) {
        E(e, n.library_file_id, r);
        return;
      }
      e.get(u).warning(
        h.formatMessage({
          id: `restricted.aeon.messaging.libraryFileUnavailable`,
          defaultMessage: `Couldn’t access this file in Library, so we’ll use the message attachment instead`,
          description: `Shown when a dot message attachment cannot be opened through Library but may still be opened from its message`,
        }),
      );
    }
    let l = S(r, n.mime_type),
      _ = `orbit-document:${a.roomId}:${a.fileId}`;
    if (
      (l === `markdown` || l === `plain-text`) &&
      (a.sizeBytes == null || a.sizeBytes <= 10485760)
    ) {
      T(e, r, {
        allowTaskPreview: !0,
        hostId: t,
        loadText: async (e) => {
          let t = await b(e);
          if (t.size > 10485760)
            throw Error(`Attachment is too large to preview`);
          return t.text();
        },
        onDownload: x,
        previewKind: l,
        tabId: _,
        target: `right`,
        title: r,
      });
      return;
    }
    let { canOpenChatGptFilePreview: C, openChatGptFile: w } = await o(
      async () => {
        let { canOpenChatGptFilePreview: e, openChatGptFile: t } = await import(
          `./open-chatgpt-file-abaecc63ef78.js`
        );
        return { canOpenChatGptFilePreview: e, openChatGptFile: t };
      },
      __vite__mapDeps([0, 1, 2, 3, 4, 5]),
      import.meta.url,
    );
    if (n.download_url == null || !C({ browserPreview: !0 })) {
      await x();
      return;
    }
    (g(),
      await w(e, {
        allowTaskPreview: !0,
        browserPreview: !0,
        conversationId: null,
        downloadFallback: !1,
        fileName: r,
        fullWidth: !1,
        mimeType: n.mime_type,
        onDownload: x,
        signal: c,
        tabKey: _,
        isAccessBlocked: (e) => e.get(d) !== f || e.get(p) !== m,
        target: {
          type: `download-url`,
          ...M({ download_url: n.download_url }),
        },
      }));
  } catch (t) {
    if (t instanceof Error && t.name === `AbortError`) return;
    e.get(u).danger(
      h.formatMessage({
        id: `restricted.aeon.messaging.fileOpenFailed`,
        defaultMessage: `Couldn’t open this file. Try again`,
        description: `Error when a dot message file cannot be opened`,
      }),
      {
        errorAnalytics: { toastId: `restricted.aeon.messaging.fileOpenFailed` },
      },
    );
  }
}
function I() {
  return (I = e(() => {
    (h(), m(), j(), a(), D(), x(), b(), c(), f(), g(), N(), k(), v(), A(), t());
  }))();
}
export { F as n, I as t };
//# sourceMappingURL=open-file-7ca9dfcbfba0.js.map
