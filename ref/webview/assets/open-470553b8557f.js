import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  AJt as t,
  BPt as n,
  EJt as r,
  FL as i,
  Fj as a,
  IA as o,
  NL as s,
  O5t as c,
  UJt as l,
  UPt as u,
  Vj as d,
  WJt as f,
  YPt as p,
  ZA as m,
  cfn as h,
  jj as g,
  kJt as _,
  l4t as v,
  vYt as y,
  zPt as b,
} from "./app-shared-122c56612a72.js";
import {
  A5t as x,
  Act as S,
  D5t as C,
  Fst as w,
  Gin as T,
  Hd as E,
  Ist as D,
  Jen as O,
  U5t as k,
  Ud as A,
  Win as j,
  Yen as M,
  kct as N,
  mGt as P,
  xan as F,
} from "./app-initial-69cd8dbddec5.js";
import { a as I, n as L } from "./references-17fe29b0c42e.js";
import { n as R, t as z } from "./icons-350c7c53d47d.js";
import { n as B, t as V } from "./output-files-query-ff89a8b6c420.js";
async function H(e, r, i, u, { fullWidth: f = !1 } = {}) {
  try {
    if ((i.throwIfAborted(), `fileId` in r)) {
      await U(e, r, i, u, f);
      return;
    }
    let n = c(r.threadId),
      p = e.get(d, n),
      m = r.relativePath?.startsWith(`outputs/`)
        ? [r.relativePath, r.relativePath.slice(8)]
        : [r.relativePath],
      h;
    if (r.relativePath != null) {
      let t = await e.query.getOrFetch(B).catch(() => void 0);
      for (let e of m)
        if (
          ((h = t?.find(
            (t) =>
              t.threadId === r.threadId &&
              t.relativePath === e &&
              t.name === r.fileName,
          )?.path),
          h != null)
        )
          break;
    }
    if ((i.throwIfAborted(), h == null)) {
      let c = l(e, p);
      (await c.hydrateBackgroundThreads([n], {
        includeTurns: r.relativePath == null,
      }),
        i.throwIfAborted());
      let u = e.get(a, n);
      if (r.relativePath == null) {
        let t = e.get(g, n);
        t != null &&
          (h = L(
            r,
            s(t, { includeGeneratedImages: !1, projectlessOutputDirectory: u }),
          )?.path);
      }
      if (h == null) {
        let a =
          u ??
          e.get(o, n) ??
          (await c.readThread(n, { includeTurns: !1 })).thread.cwd;
        i.throwIfAborted();
        for (let e of m) {
          let n = null;
          e != null && (n = _(u == null ? `outputs/${e}` : e));
          let { files: o } = await c.sendRequest(`fuzzyFileSearch`, {
            query: n ?? r.fileName,
            roots: [a],
            cancellationToken: null,
          });
          i.throwIfAborted();
          let s = o.filter(
            (e) =>
              e.match_type === `file` &&
              e.file_name === r.fileName &&
              (n == null || _(e.path) === n),
          );
          if (s.length === 1) {
            h = t(s[0].root, s[0].path);
            break;
          }
        }
      }
    }
    if ((i.throwIfAborted(), h == null))
      throw Error(`Page artifact output is unavailable`);
    let { existingPaths: y } = await e.query.getOrFetch(N, {
      hostId: p,
      paths: [h],
    });
    if ((i.throwIfAborted(), !y.some((e) => v(e, h))))
      throw Error(`Page artifact file is unavailable`);
    D(e, h, {
      hostId: p,
      icon: (0, W.createElement)(R[r.kind]),
      title: r.fileName,
      target: `right`,
    }) &&
      j(e, `artifact:${p}:${h}`) === `right` &&
      F(e, f);
  } catch {
    i.aborted ||
      e.get(p).danger(
        e.get(n).formatMessage({
          id: `codex.space.page.artifact.openError`,
          defaultMessage: `Could not open this artifact`,
          description: `Error shown when an artifact linked in a Page is no longer available`,
        }),
        {
          errorAnalytics: { toastId: `codex.space.page.artifact.openError` },
        },
      );
  }
}
async function U(e, t, n, r, i) {
  let a = e.get(k, r),
    o = e.get(O);
  if (o == null) return;
  let s = `page:${o}:${a}:${t.fileId}`,
    c = j(e, `chatgpt-file:unknown:${s}`),
    l = M(e, o),
    u = new AbortController(),
    d = AbortSignal.any([n, l.signal, u.signal]),
    f = e.watch(({ get: e }) => {
      let t = e(x, a);
      (t?.access.can_read === !1 || t?.deleted_at != null) && u.abort();
    }),
    p = () => {
      (l.stop(), f(), d.removeEventListener(`abort`, p));
    };
  d.addEventListener(`abort`, p, { once: !0 });
  try {
    (d.throwIfAborted(),
      await A(e, {
        allowTaskPreview: !0,
        browserPreview: !0,
        conversationId: null,
        downloadFallback: !1,
        fileName: t.fileName,
        fullWidth: i,
        icon: (0, W.createElement)(R[t.kind]),
        onClose: () => u.abort(),
        signal: d,
        tabKey: s,
        target: { type: `page-file`, fileId: t.fileId, pageId: a },
      }),
      c != null && p());
  } catch (e) {
    if ((p(), !d.aborted)) throw e;
  }
}
var W;
function G() {
  return (G = e(() => {
    (y(),
      (W = h()),
      f(),
      m(),
      P(),
      w(),
      E(),
      u(),
      b(),
      V(),
      S(),
      C(),
      T(),
      i(),
      r(),
      z(),
      I());
  }))();
}
export { H as n, G as t };
//# sourceMappingURL=open-470553b8557f.js.map
