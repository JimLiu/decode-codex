import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ev as t,
  GJt as n,
  KJt as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  cfn as c,
  dYt as l,
  eln as u,
  ex as d,
  f7t as f,
  ikt as p,
  jjt as m,
  kjt as h,
  lkt as g,
  m7t as _,
  mkt as v,
  sfn as y,
  uYt as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  Aat as S,
  GTn as C,
  Oat as w,
  UTn as T,
  Xln as E,
  Zln as D,
  _m as ee,
  af as te,
  eyn as ne,
  lf as O,
  nZt as k,
  of as A,
  pf as j,
  tZt as M,
  tyn as N,
  uf as P,
  vm as F,
} from "./app-initial-69cd8dbddec5.js";
import { i as I, r as L } from "./library-file-preview-kind-a6a214855dfa.js";
import { n as R, r as z } from "./library-cloud-file-preview-cf1bfdbd2569.js";
import { i as B, r as V } from "./preview-layout-cb3bcc02ceb2.js";
function H(e) {
  let t = (0, U.c)(19),
    {
      fileId: r,
      provider: i,
      sourceUrl: o,
      openTarget: s,
      onResolve: c,
      preferDocumentBrowser: l,
    } = e,
    u = _(n),
    f;
  t[0] !== r ||
  t[1] !== c ||
  t[2] !== s ||
  t[3] !== l ||
  t[4] !== u ||
  t[5] !== o
    ? ((f = (e) => {
        if (o == null) {
          c();
          return;
        }
        (S(u, r),
          N({
            event: e,
            href: o,
            openTarget: s ?? (l ? j(e) : void 0),
            initiator: `sites_library`,
          }));
      }),
      (t[0] = r),
      (t[1] = c),
      (t[2] = s),
      (t[3] = l),
      (t[4] = u),
      (t[5] = o),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] === i ? (p = t[8]) : ((p = T(i)), (t[7] = i), (t[8] = p));
  let m;
  t[9] === p
    ? (m = t[10])
    : ((m = (0, W.jsx)(a, {
        id: `libraryProviderPreview.openOriginal`,
        defaultMessage: `Open in {provider}`,
        description: `Button in a connected file preview that opens the original file in its provider. The provider value is a product name such as Google Drive, Box, Dropbox, SharePoint, or OneDrive`,
        values: { provider: p },
      })),
      (t[9] = p),
      (t[10] = m));
  let h;
  t[11] !== s || t[12] !== l || t[13] !== o
    ? ((h =
        o == null
          ? null
          : (0, W.jsx)(E, { href: o, openTarget: s ?? (l ? j() : void 0) })),
      (t[11] = s),
      (t[12] = l),
      (t[13] = o),
      (t[14] = h))
    : (h = t[14]);
  let g;
  return (
    t[15] !== f || t[16] !== m || t[17] !== h
      ? ((g = (0, W.jsxs)(d, { onClick: f, children: [m, h] })),
        (t[15] = f),
        (t[16] = m),
        (t[17] = h),
        (t[18] = g))
      : (g = t[18]),
    g
  );
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = y()), f(), o(), ne(), D(), w(), r(), t(), C(), (W = u()));
  }))();
}
function K(e) {
  let t = (0, q.c)(9),
    {
      file: r,
      identity: o,
      onClose: s,
      onPreview: c,
      openTarget: u,
      preferDocumentBrowser: d,
    } = e,
    f = _(n),
    p = O(r),
    m;
  t[0] !== r || t[1] !== o || t[2] !== f.query
    ? ((m = f.query.getOptions(te, { file: r, identity: o })),
      (t[0] = r),
      (t[1] = o),
      (t[2] = f.query),
      (t[3] = m))
    : (m = t[3]);
  let { data: g, isPending: v, isError: y, error: b, refetch: x } = l(m),
    S =
      !(b instanceof h && (b.status === 401 || b.status === 403)) &&
      L({
        file_name: r.name,
        library_file_category: r.category,
        mime_type: r.mimeType,
      }) !== `unsupported`,
    C = V,
    w = v
      ? (0, J.jsx)(ee, {})
      : (0, J.jsx)(`div`, {
          className: `flex h-full items-center justify-center p-6`,
          children: (0, J.jsxs)(`div`, {
            className: `flex max-w-sm flex-col items-center gap-4 text-center select-none`,
            children: [
              y || g == null || p == null
                ? (0, J.jsx)(M, {
                    ariaLive: `polite`,
                    content: (0, J.jsx)(a, {
                      id: `connectedFileSource.unavailable`,
                      defaultMessage: `Unable to open the original file`,
                      description: `Error when a connected file's original provider link could not be retrieved; Retry tries again and Preview opens a supported local viewer`,
                    }),
                    role: `status`,
                    type: `error`,
                  })
                : (0, J.jsx)(a, {
                    id: `connectedFileSource.ready`,
                    defaultMessage: `Open this file in {provider}`,
                    description: `Prompt after resolving a connected file's original link. The provider is a product name such as Dropbox, SharePoint, or OneDrive`,
                    values: { provider: T(p.provider) },
                  }),
              (0, J.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  g != null && p != null
                    ? (0, J.jsx)(H, {
                        fileId: r.fileId,
                        provider: p.provider,
                        sourceUrl: g,
                        openTarget: u,
                        preferDocumentBrowser: d,
                      })
                    : (0, J.jsx)(i, {
                        color: `outline`,
                        onClick: () => void x(),
                        children: (0, J.jsx)(a, {
                          id: `connectedFileSource.retry`,
                          defaultMessage: `Retry`,
                          description: `Button that retries retrieving the original link for a connected file`,
                        }),
                      }),
                  S
                    ? (0, J.jsx)(i, {
                        color: `outline`,
                        onClick: c,
                        children: (0, J.jsx)(a, {
                          id: `connectedFileSource.preview`,
                          defaultMessage: `Preview`,
                          description: `Button that opens a supported connected file in the app's file viewer instead of navigating to its provider`,
                        }),
                      })
                    : null,
                ],
              }),
            ],
          }),
        }),
    E;
  return (
    t[4] !== C || t[5] !== r.name || t[6] !== s || t[7] !== w
      ? ((E = (0, J.jsx)(C, { assetName: r.name, onClose: s, children: w })),
        (t[4] = C),
        (t[5] = r.name),
        (t[6] = s),
        (t[7] = w),
        (t[8] = E))
      : (E = t[8]),
    E
  );
}
var q, J;
function Y() {
  return (Y = e(() => {
    ((q = y()),
      b(),
      f(),
      o(),
      k(),
      s(),
      r(),
      m(),
      C(),
      I(),
      F(),
      B(),
      G(),
      P(),
      A(),
      (J = u()));
  }))();
}
function re(e) {
  let t = (0, X.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, Q.jsx)(ie, { ...e }, e.file.fileId)), (t[0] = e), (t[1] = n)),
    n
  );
}
function ie(e) {
  let t = (0, X.c)(26),
    n = x(p),
    r = x(g),
    [i, a] = (0, Z.useState)(!1),
    { file: o } = e,
    s;
  t[0] === o ? (s = t[1]) : ((s = O(o)), (t[0] = o), (t[1] = s));
  let c = s;
  if (i && n != null && r != null) {
    let i;
    t[2] !== n || t[3] !== r
      ? ((i = { accountId: n, userId: r }), (t[2] = n), (t[3] = r), (t[4] = i))
      : (i = t[4]);
    let s;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((s = () => a(!1)), (t[5] = s))
      : (s = t[5]);
    let c;
    return (
      t[6] !== o || t[7] !== e.onClose || t[8] !== e.openTarget || t[9] !== i
        ? ((c = (0, Q.jsx)(K, {
            file: o,
            identity: i,
            onClose: e.onClose,
            onPreview: s,
            openTarget: e.openTarget,
          })),
          (t[6] = o),
          (t[7] = e.onClose),
          (t[8] = e.openTarget),
          (t[9] = i),
          (t[10] = c))
        : (c = t[10]),
      c
    );
  }
  let l;
  if (c?.sourceUrl != null) {
    let n;
    (t[11] !== o.fileId ||
    t[12] !== e.openTarget ||
    t[13] !== c.provider ||
    t[14] !== c.sourceUrl
      ? ((n = (0, Q.jsx)(H, {
          fileId: o.fileId,
          provider: c.provider,
          sourceUrl: c.sourceUrl,
          openTarget: e.openTarget,
        })),
        (t[11] = o.fileId),
        (t[12] = e.openTarget),
        (t[13] = c.provider),
        (t[14] = c.sourceUrl),
        (t[15] = n))
      : (n = t[15]),
      (l = n));
  } else if (c != null && n != null && r != null) {
    let e;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = () => a(!0)), (t[16] = e))
      : (e = t[16]);
    let n;
    (t[17] !== o.fileId || t[18] !== c.provider
      ? ((n = (0, Q.jsx)(H, {
          fileId: o.fileId,
          provider: c.provider,
          sourceUrl: null,
          onResolve: e,
        })),
        (t[17] = o.fileId),
        (t[18] = c.provider),
        (t[19] = n))
      : (n = t[19]),
      (l = n));
  }
  let u;
  t[20] !== l || t[21] !== c
    ? ((u =
        c == null ? void 0 : { content: null, hideDownload: !1, actions: l }),
      (t[20] = l),
      (t[21] = c),
      (t[22] = u))
    : (u = t[22]);
  let d;
  return (
    t[23] !== e || t[24] !== u
      ? ((d = (0, Q.jsx)(R, {
          ...e,
          googleWorkspaceIframePreviewEnabled: !1,
          providerPreview: u,
        })),
        (t[23] = e),
        (t[24] = u),
        (t[25] = d))
      : (d = t[25]),
    d
  );
}
var X, Z, Q;
function $() {
  return ($ = e(() => {
    ((X = y()), f(), (Z = c()), v(), z(), G(), P(), Y(), (Q = u()));
  }))();
}
export { Y as i, $ as n, K as r, re as t };
//# sourceMappingURL=cloud-file-preview.electron-8dd96c72489e.js.map
