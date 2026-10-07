import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  $k as n,
  D$ as r,
  Ev as i,
  ME as a,
  Nin as o,
  OK as s,
  Oin as c,
  P$ as l,
  PE as u,
  QJt as ee,
  Qht as te,
  Rin as ne,
  UPt as d,
  U_t as f,
  W_t as p,
  YPt as m,
  ZJt as h,
  Zht as g,
  dYt as re,
  eA as _,
  eln as ie,
  f7t as v,
  ikt as ae,
  jJt as oe,
  k$ as se,
  kK as ce,
  lkt as le,
  m7t as ue,
  mkt as y,
  sfn as b,
  uYt as x,
  vYt as S,
  y7t as de,
} from "./app-shared-122c56612a72.js";
import {
  $d as fe,
  $qt as C,
  Cat as pe,
  Em as me,
  HCn as he,
  Om as ge,
  Qqt as _e,
  Tat as w,
  UCn as ve,
  Wi as T,
  ah as E,
  dh as ye,
  dst as be,
  ef as D,
  fmn as O,
  gst as xe,
  ih as Se,
  km as k,
  lh as Ce,
  mmn as we,
  oh as A,
  uh as Te,
} from "./app-initial-69cd8dbddec5.js";
import { c as Ee, u as j } from "./panel-state-1e9acefa7a03.js";
import { t as M } from "./source-db4a32d2d100.js";
import { n as N, t as P } from "./context-71ebe9fd36ea.js";
import { n as De, t as Oe } from "./preview-9a3db3ecb100.js";
import { n as F, t as ke } from "./menu-items-e6f6a863c5c9.js";
import { n as Ae, t as je } from "./header-6a0a28b1ff98.js";
import { n as I, r as Me } from "./save-cloud-file-copy-14619f801fbd.js";
import { i as L, r as Ne } from "./surface-741f49179d52.js";
import { n as R, t as Pe } from "./composer-scope-provider-25dffb6bf3af.js";
import {
  i as Fe,
  n as Ie,
  r as Le,
  t as Re,
} from "./accessories-layout-f12bf0046197.js";
import { n as z, t as ze } from "./excerpt-ffd96fefba53.js";
function Be(e) {
  let t = (0, Ve.c)(29),
    {
      chatGptFile: n,
      hostId: r,
      libraryFile: i,
      path: a,
      providerFile: o,
      title: s,
    } = e,
    c,
    l;
  t[0] !== n || t[1] !== i || t[2] !== o || t[3] !== s
    ? ((c = M({ chatGptFile: n, libraryFile: i, providerFile: o, title: s })),
      (l = c == null ? void 0 : Ee(c)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = o),
      (t[3] = s),
      (t[4] = c),
      (t[5] = l))
    : ((c = t[4]), (l = t[5]));
  let u = l,
    ee;
  t[6] !== u ||
  t[7] !== c ||
  t[8] !== r ||
  t[9] !== i ||
  t[10] !== a ||
  t[11] !== e
    ? ((ee = (t) => {
        let { hostId: n, path: o, title: s, versionNumber: l } = t;
        return (0, V.jsx)(B, {
          ...e,
          fileInfoOwnerId: u,
          fileInfoSource: c,
          hostId: n,
          libraryFile: i == null ? void 0 : { ...i, versionNumber: l },
          path: o,
          title: s,
          onThumbnailReady:
            n === r && o === a
              ? (t) =>
                  e.setTabState({
                    thumbnail: {
                      hostId: r,
                      path: a,
                      previewKind: e.previewKind,
                      excerpt: t,
                    },
                  })
              : void 0,
        });
      }),
      (t[6] = u),
      (t[7] = c),
      (t[8] = r),
      (t[9] = i),
      (t[10] = a),
      (t[11] = e),
      (t[12] = ee))
    : (ee = t[12]);
  let te = ee;
  if (e.previewContent != null) {
    let n;
    return (
      t[13] !== u || t[14] !== c || t[15] !== e
        ? ((n = (0, V.jsx)(P, {
            children: (0, V.jsx)(B, {
              ...e,
              fileInfoOwnerId: u,
              fileInfoSource: c,
            }),
          })),
          (t[13] = u),
          (t[14] = c),
          (t[15] = e),
          (t[16] = n))
        : (n = t[16]),
      n
    );
  }
  let ne = i?.libraryFileId,
    d = i?.versionNumber,
    f;
  t[17] !== r || t[18] !== a || t[19] !== d || t[20] !== s
    ? ((f = { hostId: r, path: a, title: s, versionNumber: d }),
      (t[17] = r),
      (t[18] = a),
      (t[19] = d),
      (t[20] = s),
      (t[21] = f))
    : (f = t[21]);
  let p;
  t[22] !== te || t[23] !== f
    ? ((p = (0, V.jsx)(Oe, { current: f, renderPreview: te })),
      (t[22] = te),
      (t[23] = f),
      (t[24] = p))
    : (p = t[24]);
  let m;
  return (
    t[25] !== i || t[26] !== ne || t[27] !== p
      ? ((m = (0, V.jsx)(P, { file: i, children: p }, ne)),
        (t[25] = i),
        (t[26] = ne),
        (t[27] = p),
        (t[28] = m))
      : (m = t[28]),
    m
  );
}
function B(e) {
  let i = (0, Ve.c)(115),
    {
      fileInfoOwnerId: c,
      fileInfoSource: l,
      hostId: u,
      environmentId: d,
      libraryFavoriteFile: f,
      libraryFile: h,
      loadText: g,
      providerFile: _,
      onClose: ie,
      onDownload: v,
      onThumbnailReady: ce,
      path: y,
      previewContent: b,
      previewKind: x,
      tabId: S,
      title: C,
    } = e,
    w = ue(r),
    ve = ne(),
    T = de(ae),
    E = de(le),
    ye = de(xe),
    be = de(we),
    D;
  i[0] === C ? (D = i[1]) : ((D = he(C)), (i[0] = C), (i[1] = D));
  let O = D,
    k;
  i[2] !== d || i[3] !== u
    ? ((k = u === `durable` || (d != null && p(u))),
      (i[2] = d),
      (i[3] = u),
      (i[4] = k))
    : (k = i[4]);
  let A = k,
    Ee = b == null,
    j;
  i[5] !== d ||
  i[6] !== u ||
  i[7] !== A ||
  i[8] !== g ||
  i[9] !== ce ||
  i[10] !== y ||
  i[11] !== x
    ? ((j = async (e) => {
        let { signal: t } = e,
          r;
        if (g != null) r = await g(t);
        else if (A) {
          if (d == null || n.hostedThreadFiles == null)
            throw Error(`Cloud environment unavailable`);
          let { contents: e } = await oe(
            n.hostedThreadFiles.readFile({ environmentId: d, path: y }),
            t,
          );
          if (new TextEncoder().encode(e).byteLength > 10485760)
            throw Error(`File exceeds the preview size limit`);
          r = e;
        } else {
          let e = await n.workspaceFiles.read({
            hostId: u,
            maxBytes: s,
            path: y,
            representation: `text`,
          });
          r = `text` in e ? e.text : new TextDecoder().decode(te(e.blob));
        }
        return (ce?.(ze(r, x)), r);
      }),
      (i[5] = d),
      (i[6] = u),
      (i[7] = A),
      (i[8] = g),
      (i[9] = ce),
      (i[10] = y),
      (i[11] = x),
      (i[12] = j))
    : (j = i[12]);
  let M;
  i[13] !== T ||
  i[14] !== d ||
  i[15] !== u ||
  i[16] !== A ||
  i[17] !== g ||
  i[18] !== y ||
  i[19] !== S ||
  i[20] !== E
    ? ((M =
        g == null
          ? [`chatgpt-text-document-preview`, u, y, ...(A ? [d, T, E] : [])]
          : [`chatgpt-text-document-preview`, u, y, S]),
      (i[13] = T),
      (i[14] = d),
      (i[15] = u),
      (i[16] = A),
      (i[17] = g),
      (i[18] = y),
      (i[19] = S),
      (i[20] = E),
      (i[21] = M))
    : (M = i[21]);
  let N;
  i[22] !== Ee || i[23] !== j || i[24] !== M
    ? ((N = {
        enabled: Ee,
        queryFn: j,
        queryKey: M,
        gcTime: 0,
        retry: !1,
        staleTime: 0,
      }),
      (i[22] = Ee),
      (i[23] = j),
      (i[24] = M),
      (i[25] = N))
    : (N = i[25]);
  let {
      data: P,
      errorUpdateCount: De,
      isError: Oe,
      isFetching: F,
      refetch: Ae,
    } = re(N),
    I;
  i[26] !== d ||
  i[27] !== u ||
  i[28] !== v ||
  i[29] !== y ||
  i[30] !== w ||
  i[31] !== C
    ? ((I = async () => {
        if (v != null) {
          await v();
          return;
        }
        if (u === `durable`) {
          await Me(w, { environmentId: d, path: y });
          return;
        }
        let e = n.workspaceFiles.downloadCopy;
        if (e == null) throw Error(`File downloads are unavailable`);
        await e({
          conversationId: se(w.value) ?? void 0,
          environmentId: d,
          fileName: C,
          hostId: u,
          path: y,
        });
      }),
      (i[26] = d),
      (i[27] = u),
      (i[28] = v),
      (i[29] = y),
      (i[30] = w),
      (i[31] = C),
      (i[32] = I))
    : (I = i[32]);
  let L;
  i[33] !== ve || i[34] !== w
    ? ((L = () => {
        w.get(m).danger(
          ve.formatMessage({
            id: `chatgptTextDocumentPreview.downloadFailed`,
            defaultMessage: `Couldn’t download this file`,
            description: `Error shown when an HTML, plain-text, or Markdown attachment cannot be downloaded from its preview`,
          }),
          {
            errorAnalytics: {
              toastId: `chatgptTextDocumentPreview.downloadFailed`,
            },
          },
        );
      }),
      (i[33] = ve),
      (i[34] = w),
      (i[35] = L))
    : (L = i[35]);
  let R;
  i[36] !== I || i[37] !== L
    ? ((R = { mutationFn: I, onError: L }),
      (i[36] = I),
      (i[37] = L),
      (i[38] = R))
    : (R = i[38]);
  let { isPending: Fe, mutate: Ie } = ee(R),
    z;
  i[39] !== T || i[40] !== h || i[41] !== w || i[42] !== ye || i[43] !== C
    ? ((z =
        ye && T != null && h != null
          ? () => {
              Ce(w, {
                accountId: T,
                fileName: C,
                libraryFileId: h.libraryFileId,
                resourceKind: `file`,
              });
            }
          : void 0),
      (i[39] = T),
      (i[40] = h),
      (i[41] = w),
      (i[42] = ye),
      (i[43] = C),
      (i[44] = z))
    : (z = i[44]);
  let Be = z,
    B;
  i[45] === h
    ? (B = i[46])
    : ((B =
        h == null ? null : (0, V.jsx)(Se, { libraryFileId: h.libraryFileId })),
      (i[45] = h),
      (i[46] = B));
  let H;
  i[47] === h
    ? (H = i[48])
    : ((H =
        h == null
          ? null
          : (0, V.jsx)(Se, {
              libraryFileId: h.libraryFileId,
              variant: `text`,
            })),
      (i[47] = h),
      (i[48] = H));
  let U;
  i[49] === f
    ? (U = i[50])
    : ((U = (0, V.jsx)(Te, { libraryFile: f })), (i[49] = f), (i[50] = U));
  let He = be ? h : void 0,
    W;
  i[51] !== c || i[52] !== l || i[53] !== U || i[54] !== He
    ? ((W = (0, V.jsx)(ke, {
        favoriteAction: U,
        file: He,
        fileInfoOwnerId: c,
        fileInfoSource: l,
      })),
      (i[51] = c),
      (i[52] = l),
      (i[53] = U),
      (i[54] = He),
      (i[55] = W))
    : (W = i[55]);
  let Ue;
  i[56] !== O || i[57] !== B || i[58] !== H || i[59] !== W || i[60] !== C
    ? ((Ue = (0, V.jsx)(t, {
        fileName: C,
        libraryBreadcrumb: B,
        tooltipBreadcrumb: H,
        title: O,
        children: W,
      })),
      (i[56] = O),
      (i[57] = B),
      (i[58] = H),
      (i[59] = W),
      (i[60] = C),
      (i[61] = Ue))
    : (Ue = i[61]);
  let We = Ue,
    G;
  if (b != null) G = b;
  else if (Oe || (P == null && De > 0)) {
    let e;
    i[62] !== d || i[63] !== A
      ? ((e =
          A && d == null
            ? (0, V.jsx)(o, {
                id: `chatgptTextDocumentPreview.cloudEnvironmentUnavailable`,
                defaultMessage: `Cloud environment unavailable. Open this file again when your task is ready`,
                description: `Guidance when a Cloud file preview was opened before the task had an environment`,
              })
            : (0, V.jsx)(o, {
                id: `chatgptTextDocumentPreview.readFailed`,
                defaultMessage: `Couldn’t load this file`,
                description: `Error shown when an HTML, plain-text, or Markdown attachment cannot be read for its preview`,
              })),
        (i[62] = d),
        (i[63] = A),
        (i[64] = e))
      : (e = i[64]);
    let t;
    i[65] !== F || i[66] !== Ae
      ? ((t = () => {
          F || Ae();
        }),
        (i[65] = F),
        (i[66] = Ae),
        (i[67] = t))
      : (t = i[67]);
    let n;
    i[68] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, V.jsx)(o, {
          id: `chatgptTextDocumentPreview.retry`,
          defaultMessage: `Retry`,
          description: `Button that retries reading an HTML, plain-text, or Markdown attachment after its preview failed to load`,
        })),
        (i[68] = n))
      : (n = i[68]);
    let r;
    i[69] !== F || i[70] !== t
      ? ((r = (0, V.jsx)(a, {
          "aria-disabled": F,
          color: `secondary`,
          onClick: t,
          children: n,
        })),
        (i[69] = F),
        (i[70] = t),
        (i[71] = r))
      : (r = i[71]);
    let s;
    (i[72] !== e || i[73] !== r
      ? ((s = (0, V.jsxs)(fe, {
          className: `h-full flex-col gap-3`,
          children: [e, r],
        })),
        (i[72] = e),
        (i[73] = r),
        (i[74] = s))
      : (s = i[74]),
      (G = s));
  } else if (P == null) {
    let e;
    (i[75] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, V.jsx)(_e, {
          debugName: `ChatGptTextDocumentPreview`,
          fillParent: !0,
        })),
        (i[75] = e))
      : (e = i[75]),
      (G = e));
  } else if (x === `html` && P.length <= 5e6) {
    let e;
    (i[76] !== P || i[77] !== C
      ? ((e = (0, V.jsx)(`div`, {
          className: `relative h-full w-full overflow-y-auto`,
          children: (0, V.jsx)(Le, { fileName: C, content: P }),
        })),
        (i[76] = P),
        (i[77] = C),
        (i[78] = e))
      : (e = i[78]),
      (G = e));
  } else {
    let e;
    (i[79] !== x || i[80] !== P
      ? ((e = (0, V.jsx)(`div`, {
          className: `h-full min-h-0 overflow-y-auto bg-surface text-start`,
          children: (0, V.jsx)(`div`, {
            className: `mx-auto w-full max-w-(--thread-content-max-width) px-toolbar pt-20 pb-8`,
            children:
              x === `markdown`
                ? (0, V.jsx)(Pe, {
                    children: (0, V.jsx)(Ne, {
                      enableMetadataPreview: !0,
                      markdown: P,
                    }),
                  })
                : (0, V.jsx)(`div`, {
                    className: `text-base leading-7 wrap-anywhere whitespace-pre-wrap text-default select-text`,
                    children: P,
                  }),
          }),
        })),
        (i[79] = x),
        (i[80] = P),
        (i[81] = e))
      : (e = i[81]),
      (G = e));
  }
  let K;
  i[82] === f
    ? (K = i[83])
    : ((K = (0, V.jsx)(Te, { libraryFile: f, prefetch: !0 })),
      (i[82] = f),
      (i[83] = K));
  let Ge = h != null && b == null,
    q;
  i[84] === x
    ? (q = i[85])
    : ((q = x === `html` ? void 0 : me(`text-document`)),
      (i[84] = x),
      (i[85] = q));
  let J;
  i[86] === _
    ? (J = i[87])
    : ((J = _ == null ? null : (0, V.jsx)(pe, { ..._, toolbar: !0 })),
      (i[86] = _),
      (i[87] = J));
  let Y;
  i[88] === J
    ? (Y = i[89])
    : ((Y = { ...ge, supplementalActions: J }), (i[88] = J), (i[89] = Y));
  let X;
  i[90] === Ie ? (X = i[91]) : ((X = () => Ie()), (i[90] = Ie), (i[91] = X));
  let Z;
  i[92] !== We ||
  i[93] !== O ||
  i[94] !== Fe ||
  i[95] !== ie ||
  i[96] !== Be ||
  i[97] !== Ge ||
  i[98] !== q ||
  i[99] !== Y ||
  i[100] !== X ||
  i[101] !== S
    ? ((Z = (0, V.jsx)(je, {
        enabled: Ge,
        actions: We,
        placement: q,
        controls: Y,
        downloadPending: Fe,
        onClose: ie,
        onDownload: X,
        onShare: Be,
        tabId: S,
        title: O,
      })),
      (i[92] = We),
      (i[93] = O),
      (i[94] = Fe),
      (i[95] = ie),
      (i[96] = Be),
      (i[97] = Ge),
      (i[98] = q),
      (i[99] = Y),
      (i[100] = X),
      (i[101] = S),
      (i[102] = Z))
    : (Z = i[102]);
  let Q;
  i[103] !== T || i[104] !== G || i[105] !== c || i[106] !== l || i[107] !== E
    ? ((Q = (0, V.jsx)(`div`, {
        className: `relative min-h-0 flex-1`,
        children: (0, V.jsx)(Re, {
          accountId: T,
          fileInfoSource: l,
          ownerId: c,
          panelClearsHeader: !0,
          userId: E,
          children: G,
        }),
      })),
      (i[103] = T),
      (i[104] = G),
      (i[105] = c),
      (i[106] = l),
      (i[107] = E),
      (i[108] = Q))
    : (Q = i[108]);
  let $;
  i[109] !== Z || i[110] !== Q
    ? (($ = (0, V.jsxs)(`section`, {
        className: `relative flex h-full min-h-0 flex-col bg-surface`,
        children: [Z, Q],
      })),
      (i[109] = Z),
      (i[110] = Q),
      (i[111] = $))
    : ($ = i[111]);
  let Ke;
  return (
    i[112] !== K || i[113] !== $
      ? ((Ke = (0, V.jsxs)(V.Fragment, { children: [K, $] })),
        (i[112] = K),
        (i[113] = $),
        (i[114] = Ke))
      : (Ke = i[114]),
    Ke
  );
}
var Ve, V;
function H() {
  return (H = e(() => {
    ((Ve = b()),
      h(),
      x(),
      v(),
      S(),
      c(),
      f(),
      ye(),
      k(),
      y(),
      u(),
      D(),
      d(),
      ce(),
      I(),
      R(),
      A(),
      O(),
      Fe(),
      E(),
      w(),
      be(),
      C(),
      L(),
      _(),
      l(),
      g(),
      i(),
      T(),
      Ie(),
      F(),
      j(),
      ve(),
      z(),
      N(),
      Ae(),
      De(),
      (V = ie()));
  }))();
}
export { H as n, Be as t };
//# sourceMappingURL=text-document-preview-15d7ca64d62b.js.map
