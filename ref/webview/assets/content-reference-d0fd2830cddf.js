import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D$ as t,
  LE as n,
  ME as r,
  Nin as i,
  Oin as a,
  P$ as o,
  P9 as s,
  PE as c,
  QT as l,
  RE as u,
  Rin as d,
  UPt as f,
  XT as ee,
  Xr as p,
  YPt as te,
  Yr as ne,
  _7t as m,
  cfn as h,
  dYt as re,
  eln as g,
  f7t as _,
  ikt as ie,
  lkt as ae,
  m7t as oe,
  mkt as se,
  o9t as v,
  sfn as y,
  u9t as ce,
  uYt as le,
  vtt as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  Is as S,
  Ls as C,
  mln as w,
  mo as T,
  po as E,
  vln as ue,
} from "./app-initial-69cd8dbddec5.js";
import {
  _a as de,
  fa as D,
  ga as fe,
  ha as pe,
  pa as me,
  va as O,
  ya as k,
} from "./app-primary-1a9a7a89414a.js";
import { n as A, t as he } from "./inline-667f3ab7a373.js";
import {
  n as j,
  t as ge,
} from "./code-execution-account-policy-998131fa621e.js";
import { n as _e, r as ve, t as M } from "./document-c1dbf2188913.js";
import { n as N, t as ye } from "./summary-77a8ff76a235.js";
import { a as P, i as be } from "./library-file-download-16ba4737cabb.js";
import { n as xe, r as Se, t as F } from "./open-preview-2118cd95a520.js";
function Ce(e) {
  let t = (0, I.c)(3),
    { title: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, L.jsx)(`span`, {
        className: `flex size-12 shrink-0 items-center justify-center rounded-xl bg-secondary-soft`,
        children: (0, L.jsx)(s, { className: `text-secondary` }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  return (
    t[1] === n
      ? (i = t[2])
      : ((i = (0, L.jsx)(`div`, {
          className: `not-prose relative clear-both my-4 w-full max-w-full`,
          children: (0, L.jsxs)(`div`, {
            className: `flex h-20 w-full min-w-0 items-center gap-3 overflow-clip rounded-3xl border border-default bg-surface p-4 text-default shadow-xs select-none`,
            children: [
              r,
              (0, L.jsx)(`span`, {
                className: `min-w-0 truncate text-base leading-6 font-medium`,
                children: n,
              }),
            ],
          }),
        })),
        (t[1] = n),
        (t[2] = i)),
    i
  );
}
var I, L;
function R() {
  return (R = e(() => {
    ((I = y()), b(), (L = g()));
  }))();
}
function z(e) {
  let t = (0, V.c)(7),
    { reference: n, isStreaming: r, patchResult: i, turnContext: a } = e,
    o = T(),
    s = a ?? o,
    c = (0, H.useContext)(S),
    l;
  t[0] === n ? (l = t[1]) : ((l = k.safeParse(n)), (t[0] = n), (t[1] = l));
  let u = l;
  if (
    !u.success ||
    s == null ||
    s.shouldBlockExternalEgress ||
    c === `restricted`
  )
    return null;
  let d = r ?? s.isStreaming,
    f;
  return (
    t[2] !== u.data.data || t[3] !== i || t[4] !== d || t[5] !== s
      ? ((f = (0, U.jsx)(B, {
          data: u.data.data,
          isStreaming: d,
          patchResult: i,
          turnContext: s,
        })),
        (t[2] = u.data.data),
        (t[3] = i),
        (t[4] = d),
        (t[5] = s),
        (t[6] = f))
      : (f = t[6]),
    f
  );
}
function B(e) {
  let a = (0, V.c)(77),
    { data: o, isStreaming: c, patchResult: l, turnContext: u } = e,
    f = oe(t),
    p = ue(),
    h = d(),
    g = x(ie),
    _ = x(ae),
    se = x(ge),
    v = (0, H.useId)(),
    [y, le] = (0, H.useState)(!1),
    b,
    S,
    C;
  a[0] !== g || a[1] !== o || a[2] !== v || a[3] !== _
    ? (({ libraryFileId: b, contentFileId: S } = fe(o)),
      (C = g != null && _ != null && b != null ? de(g, _, b, v) : void 0),
      (a[0] = g),
      (a[1] = o),
      (a[2] = v),
      (a[3] = _),
      (a[4] = b),
      (a[5] = S),
      (a[6] = C))
    : ((b = a[4]), (S = a[5]), (C = a[6]));
  let w = C,
    T = m(xe, b),
    E;
  a[7] !== b || a[8] !== u.conversationId
    ? ((E = { conversationId: u.conversationId, libraryFileId: b }),
      (a[7] = b),
      (a[8] = u.conversationId),
      (a[9] = E))
    : (E = a[9]);
  let D = m(pe, E),
    O =
      (l == null
        ? o.presentation_display?.mode
        : l.appBlockResourceUpdate?.presentation.mode) === `collapsed` ||
      (D?.latestPatch != null && D.latestPatch.messageId !== l?.messageId),
    k;
  a[10] !== b || a[11] !== u.conversationId
    ? ((k = { conversationId: u.conversationId, libraryFileId: b }),
      (a[10] = b),
      (a[11] = u.conversationId),
      (a[12] = k))
    : (k = a[12]);
  let A = m(me, k),
    j = A?.currentContentFileId ?? S ?? b,
    M = A == null ? o.content : A.appBlockResourceUpdate?.content,
    N;
  a[13] !== g || a[14] !== j || a[15] !== b || a[16] !== _
    ? ((N = [`sites-preview-inline-html`, g, _, b, j]),
      (a[13] = g),
      (a[14] = j),
      (a[15] = b),
      (a[16] = _),
      (a[17] = N))
    : (N = a[17]);
  let P;
  a[18] !== g || a[19] !== j || a[20] !== M || a[21] !== O || a[22] !== _
    ? ((P =
        !O && !M && j != null && g != null && _ != null
          ? (e) => {
              let { signal: t } = e;
              return be({ file_id: j }, t);
            }
          : ce),
      (a[18] = g),
      (a[19] = j),
      (a[20] = M),
      (a[21] = O),
      (a[22] = _),
      (a[23] = P))
    : (P = a[23]);
  let F;
  a[24] !== N || a[25] !== P
    ? ((F = { queryKey: N, queryFn: P, staleTime: 3e5 }),
      (a[24] = N),
      (a[25] = P),
      (a[26] = F))
    : (F = a[26]);
  let { data: I, isError: L, isFetching: R, refetch: z } = re(F),
    B;
  a[27] !== o.display_name || a[28] !== o.title || a[29] !== h
    ? ((B =
        o.display_name ??
        o.title ??
        h.formatMessage({
          id: `sitesPreview.title`,
          defaultMessage: `Site preview`,
          description: `Fallback title for an inline interactive website preview`,
        })),
      (a[27] = o.display_name),
      (a[28] = o.title),
      (a[29] = h),
      (a[30] = B))
    : (B = a[30]);
  let W = B;
  if (O) {
    let e;
    return (
      a[31] !== l || a[32] !== W
        ? ((e = (0, U.jsx)(ye, { result: l, title: W })),
          (a[31] = l),
          (a[32] = W),
          (a[33] = e))
        : (e = a[33]),
      e
    );
  }
  let G = M || I;
  if (!G && L) {
    let e;
    a[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, U.jsx)(i, {
          id: `sitesPreview.loadFailed`,
          defaultMessage: `The site preview couldn’t load`,
          description: `Error when the saved HTML for an inline website preview fails to download`,
        })),
        (a[34] = e))
      : (e = a[34]);
    let t;
    a[35] === z
      ? (t = a[36])
      : ((t = () => void z()), (a[35] = z), (a[36] = t));
    let n;
    a[37] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, U.jsx)(i, {
          id: `sitesPreview.retry`,
          defaultMessage: `Try again`,
          description: `Retries downloading the saved website preview`,
        })),
        (a[37] = n))
      : (n = a[37]);
    let o;
    return (
      a[38] !== R || a[39] !== t
        ? ((o = (0, U.jsxs)(`div`, {
            role: `status`,
            className: `text-size-chat-sm text-codex-description`,
            children: [
              e,
              (0, U.jsx)(r, {
                color: `ghost`,
                size: `compact`,
                disabled: R,
                onClick: t,
                children: n,
              }),
            ],
          })),
          (a[38] = R),
          (a[39] = t),
          (a[40] = o))
        : (o = a[40]),
      o
    );
  }
  if (!G || (c && b == null)) {
    let e;
    return (
      a[41] !== j || a[42] !== c
        ? ((e = (0, U.jsx)(`div`, {
            role: `status`,
            className: `text-size-chat-sm text-codex-description`,
            children:
              c || j != null
                ? (0, U.jsx)(i, {
                    id: `sitesPreview.building`,
                    defaultMessage: `Building your site…`,
                    description: `Loading status while ChatGPT saves a website preview before it can be opened`,
                  })
                : (0, U.jsx)(i, {
                    id: `sitesPreview.unavailable`,
                    defaultMessage: `The site preview isn’t available`,
                    description: `Status shown in a completed ChatGPT response when no saved website preview or HTML content is available`,
                  }),
          })),
          (a[41] = j),
          (a[42] = c),
          (a[43] = e))
        : (e = a[43]),
      e
    );
  }
  let K;
  a[44] === h
    ? (K = a[45])
    : ((K = h.formatMessage({
        id: `sitesPreview.expand`,
        defaultMessage: `Expand site preview`,
        description: `Opens the inline website in the shared Library viewer with sharing and publishing controls`,
      })),
      (a[44] = h),
      (a[45] = K));
  let q = K,
    J;
  a[46] === W
    ? (J = a[47])
    : ((J = (0, U.jsx)(Ce, { title: W })), (a[46] = W), (a[47] = J));
  let we = se.status === `allowed` && !se.networkAccessEnabled ? ve : _e,
    Y;
  a[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, U.jsx)(s, {})), (a[48] = Y))
    : (Y = a[48]);
  let X;
  a[49] === W
    ? (X = a[50])
    : ((X = (0, U.jsxs)(`div`, {
        className: `flex min-w-0 items-center gap-3`,
        children: [
          Y,
          (0, U.jsx)(`span`, {
            className: `truncate text-base font-semibold`,
            children: W,
          }),
        ],
      })),
      (a[49] = W),
      (a[50] = X));
  let Z;
  a[51] !== G ||
  a[52] !== j ||
  a[53] !== q ||
  a[54] !== h ||
  a[55] !== p ||
  a[56] !== b ||
  a[57] !== y ||
  a[58] !== f ||
  a[59] !== w ||
  a[60] !== W ||
  a[61] !== u.browserConversationId ||
  a[62] !== u.conversationId ||
  a[63] !== u.messageId
    ? ((Z =
        b != null &&
        (0, U.jsx)(ee, {
          tooltipContent: q,
          children: (0, U.jsx)(r, {
            color: `ghostActive`,
            size: `imageToolbar`,
            "aria-label": q,
            disabled: y,
            loading: y,
            onClick: () => {
              let e = j ?? b;
              (f.queryClient.setQueryData(
                [`library-file-preview-text`, b, e],
                G,
              ),
                le(!0),
                Se(f, b, {
                  sharedFrameKey: w,
                  file: {
                    id: b,
                    file_id: e,
                    file_name: /\.html?$/i.test(W) ? W : `${W}.html`,
                    library_file_category: `text`,
                    library_artifact_type: `site_preview`,
                    mime_type: `text/html`,
                    origination_thread_id:
                      u.browserConversationId ?? u.conversationId,
                    origination_message_id: u.messageId,
                  },
                })
                  .then((e) => {
                    e ||
                      f.get(te).danger(
                        p
                          ? h.formatMessage({
                              id: `sitesPreview.publish.sourceChanged.space`,
                              defaultMessage: `This saved preview is no longer available. Reopen it from Space and try again`,
                              description: `Shown when a Sites preview has been deleted, changed type, or is inaccessible. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                            })
                          : h.formatMessage({
                              id: `sitesPreview.publish.sourceChanged`,
                              defaultMessage: `This saved preview is no longer available. Reopen it from Library and try again`,
                              description: `Shown when a Sites preview has been deleted, changed type, or is inaccessible`,
                            }),
                        {
                          errorAnalytics: {
                            toastId: `sitesPreview.publish.sourceChanged`,
                          },
                        },
                      );
                  })
                  .catch(() => {
                    f.get(te).danger(
                      h.formatMessage({
                        id: `sitesPreview.openFailed`,
                        defaultMessage: `Couldn’t open the site preview. Try again`,
                        description: `Toast when expanding an inline website preview fails unexpectedly`,
                      }),
                      {
                        errorAnalytics: { toastId: `sitesPreview.openFailed` },
                      },
                    );
                  })
                  .finally(() => le(!1)));
            },
            children: (0, U.jsx)(n, { asset: ne }),
          }),
        })),
      (a[51] = G),
      (a[52] = j),
      (a[53] = q),
      (a[54] = h),
      (a[55] = p),
      (a[56] = b),
      (a[57] = y),
      (a[58] = f),
      (a[59] = w),
      (a[60] = W),
      (a[61] = u.browserConversationId),
      (a[62] = u.conversationId),
      (a[63] = u.messageId),
      (a[64] = Z))
    : (Z = a[64]);
  let Q;
  a[65] !== X || a[66] !== Z
    ? ((Q = (0, U.jsxs)(`div`, {
        className: `flex min-h-13 shrink-0 items-center justify-between gap-3 px-4 py-2 select-none`,
        children: [X, Z],
      })),
      (a[65] = X),
      (a[66] = Z),
      (a[67] = Q))
    : (Q = a[67]);
  let $;
  return (
    a[68] !== G ||
    a[69] !== T ||
    a[70] !== w ||
    a[71] !== we ||
    a[72] !== Q ||
    a[73] !== J ||
    a[74] !== W ||
    a[75] !== u
      ? (($ = (0, U.jsx)(he, {
          collapsed: T,
          collapsedPreview: J,
          content: G,
          isStreaming: !1,
          sandboxDocument: we,
          sharedFrameKey: w,
          title: W,
          turnContext: u,
          header: Q,
        })),
        (a[68] = G),
        (a[69] = T),
        (a[70] = w),
        (a[71] = we),
        (a[72] = Q),
        (a[73] = J),
        (a[74] = W),
        (a[75] = u),
        (a[76] = $))
      : ($ = a[76]),
    $
  );
}
var V, H, U;
function W() {
  return (W = e(() => {
    ((V = y()),
      p(),
      v(),
      le(),
      _(),
      (H = h()),
      a(),
      se(),
      A(),
      E(),
      j(),
      D(),
      c(),
      u(),
      b(),
      f(),
      l(),
      w(),
      C(),
      o(),
      N(),
      M(),
      F(),
      P(),
      R(),
      O(),
      (U = g()));
  }))();
}
export { W as n, z as t };
//# sourceMappingURL=content-reference-d0fd2830cddf.js.map
