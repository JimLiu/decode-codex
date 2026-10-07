import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $b as t,
  $k as n,
  COt as r,
  D$ as i,
  EOt as a,
  Ev as o,
  M$ as s,
  ME as c,
  Nin as l,
  Oin as u,
  P$ as d,
  PE as f,
  QJt as p,
  Rin as m,
  UPt as h,
  YPt as g,
  ZJt as _,
  _7t as v,
  eA as y,
  eln as b,
  ex as x,
  f7t as S,
  hbt as C,
  ikt as w,
  k$ as T,
  l0t as E,
  m7t as D,
  mkt as O,
  nv as k,
  sfn as A,
  tv as j,
  vYt as M,
  vbt as N,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  Am as F,
  Eft as I,
  Ggn as L,
  Gin as R,
  Jzt as z,
  Nm as B,
  O_n as V,
  Om as ee,
  Win as H,
  Ygn as te,
  ah as ne,
  dh as re,
  dst as ie,
  hst as ae,
  ih as oe,
  k_n as se,
  km as ce,
  lh as le,
  oh as ue,
  qzt as de,
  uh as fe,
  wft as pe,
} from "./app-initial-69cd8dbddec5.js";
import { t as me } from "./source-db4a32d2d100.js";
import { n as he, t as ge } from "./menu-items-e6f6a863c5c9.js";
import { a as _e, o as ve } from "./review-file-tree-side-pane-100fc055ce62.js";
import { r as U, t as W } from "./review-file-source-item-1a34a5758ed0.js";
import {
  n as ye,
  t as be,
} from "./text-file-editor-tab-content.electron-988fbd176dee.js";
function xe(e) {
  let r = (0, Se.c)(48),
    {
      headerActions: a,
      hostId: o,
      libraryFavoriteFile: s,
      libraryFile: c,
      onClose: l,
      onDownload: u,
      path: d,
      tabId: f,
      title: h,
    } = e,
    _ = D(i),
    v = m(),
    y = P(w),
    b = P(ae),
    x;
  r[0] !== c || r[1] !== h
    ? ((x = me({ libraryFile: c, title: h })),
      (r[0] = c),
      (r[1] = h),
      (r[2] = x))
    : (x = r[2]);
  let S = x,
    C;
  r[3] !== o || r[4] !== u || r[5] !== d || r[6] !== h
    ? ((C = async () => {
        if (u != null) {
          await u({ fileName: h, hostId: o, path: d });
          return;
        }
        let e = n.workspaceFiles.downloadCopy;
        if (e == null) throw Error(`File downloads are unavailable`);
        await e({ fileName: h, hostId: o, path: d });
      }),
      (r[3] = o),
      (r[4] = u),
      (r[5] = d),
      (r[6] = h),
      (r[7] = C))
    : (C = r[7]);
  let T;
  r[8] !== v || r[9] !== _
    ? ((T = () => {
        _.get(g).danger(
          v.formatMessage({
            id: `chatgptFallbackFilePreview.downloadFailed`,
            defaultMessage: `Couldn’t download this file`,
            description: `Error shown when a file opened in the fallback preview cannot be downloaded`,
          }),
          {
            errorAnalytics: {
              toastId: `chatgptFallbackFilePreview.downloadFailed`,
            },
          },
        );
      }),
      (r[8] = v),
      (r[9] = _),
      (r[10] = T))
    : (T = r[10]);
  let E;
  r[11] !== C || r[12] !== T
    ? ((E = { mutationFn: C, onError: T }),
      (r[11] = C),
      (r[12] = T),
      (r[13] = E))
    : (E = r[13]);
  let { isPending: O, mutate: k } = p(E),
    A;
  r[14] === c
    ? (A = r[15])
    : ((A =
        c == null ? null : (0, G.jsx)(oe, { libraryFileId: c.libraryFileId })),
      (r[14] = c),
      (r[15] = A));
  let j;
  r[16] === c
    ? (j = r[17])
    : ((j =
        c == null
          ? null
          : (0, G.jsx)(oe, {
              libraryFileId: c.libraryFileId,
              variant: `text`,
            })),
      (r[16] = c),
      (r[17] = j));
  let M;
  r[18] === s
    ? (M = r[19])
    : ((M = (0, G.jsx)(fe, { libraryFile: s })), (r[18] = s), (r[19] = M));
  let N = c?.libraryFileId,
    I;
  r[20] !== S || r[21] !== M || r[22] !== N
    ? ((I = (0, G.jsx)(ge, {
        favoriteAction: M,
        fileInfoSource: S,
        libraryFileId: N,
      })),
      (r[20] = S),
      (r[21] = M),
      (r[22] = N),
      (r[23] = I))
    : (I = r[23]);
  let L;
  r[24] !== A || r[25] !== j || r[26] !== I || r[27] !== h
    ? ((L = (0, G.jsx)(t, {
        fileName: h,
        libraryBreadcrumb: A,
        tooltipBreadcrumb: j,
        title: h,
        children: I,
      })),
      (r[24] = A),
      (r[25] = j),
      (r[26] = I),
      (r[27] = h),
      (r[28] = L))
    : (L = r[28]);
  let R = L,
    z;
  r[29] === a
    ? (z = r[30])
    : ((z = { ...ee, supplementalActions: a }), (r[29] = a), (r[30] = z));
  let B;
  r[31] === k ? (B = r[32]) : ((B = () => k()), (r[31] = k), (r[32] = B));
  let V;
  r[33] !== y || r[34] !== c || r[35] !== _ || r[36] !== b || r[37] !== h
    ? ((V =
        b && y != null && c != null
          ? () => {
              le(_, {
                accountId: y,
                fileName: h,
                libraryFileId: c.libraryFileId,
                resourceKind: `file`,
              });
            }
          : void 0),
      (r[33] = y),
      (r[34] = c),
      (r[35] = _),
      (r[36] = b),
      (r[37] = h),
      (r[38] = V))
    : (V = r[38]);
  let H;
  return (
    r[39] !== R ||
    r[40] !== O ||
    r[41] !== l ||
    r[42] !== z ||
    r[43] !== B ||
    r[44] !== V ||
    r[45] !== f ||
    r[46] !== h
      ? ((H = (0, G.jsx)(F, {
          actions: R,
          controls: z,
          downloadPending: O,
          onClose: l,
          onDownload: B,
          onShare: V,
          tabId: f,
          title: h,
        })),
        (r[39] = R),
        (r[40] = O),
        (r[41] = l),
        (r[42] = z),
        (r[43] = B),
        (r[44] = V),
        (r[45] = f),
        (r[46] = h),
        (r[47] = H))
      : (H = r[47]),
    H
  );
}
var Se, G;
function Ce() {
  return (Ce = e(() => {
    ((Se = A()),
      _(),
      S(),
      u(),
      re(),
      B(),
      ce(),
      O(),
      h(),
      ue(),
      ne(),
      ie(),
      y(),
      d(),
      o(),
      he(),
      (G = b()));
  }))();
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = A()),
      S(),
      Ce(),
      d(),
      R(),
      U(),
      (q = b()),
      (J = function (e) {
        let t = (0, K.c)(39),
          {
            cwd: n,
            filePreviewTitle: r,
            headerActions: a,
            hostId: o,
            hideFileNavigation: s,
            libraryFavoriteFile: c,
            libraryFile: l,
            environmentId: u,
            initialColumn: d,
            initialEndLine: f,
            initialLine: p,
            isActive: m,
            onOpenLocation: h,
            onClose: g,
            onDownload: _,
            onSelectFile: v,
            path: y,
            renderSlots: b,
            setTabState: x,
            tabId: S,
            tabState: C,
            workspaceRoot: w,
            workspaceRoots: T,
          } = e,
          E = D(i),
          O;
        t[0] !== r ||
        t[1] !== o ||
        t[2] !== c ||
        t[3] !== l ||
        t[4] !== g ||
        t[5] !== _ ||
        t[6] !== y ||
        t[7] !== S
          ? ((O =
              r == null || y == null
                ? void 0
                : (e) =>
                    (0, q.jsx)(xe, {
                      headerActions: e,
                      hostId: o,
                      libraryFavoriteFile: c,
                      libraryFile: l,
                      onClose: g,
                      onDownload: _,
                      path: y,
                      tabId: S,
                      title: r,
                    })),
            (t[0] = r),
            (t[1] = o),
            (t[2] = c),
            (t[3] = l),
            (t[4] = g),
            (t[5] = _),
            (t[6] = y),
            (t[7] = S),
            (t[8] = O))
          : (O = t[8]);
        let k;
        t[9] !== h || t[10] !== E
          ? ((k = (e) => {
              h(E, e);
            }),
            (t[9] = h),
            (t[10] = E),
            (t[11] = k))
          : (k = t[11]);
        let A;
        t[12] !== v || t[13] !== E
          ? ((A = (e, t) => {
              v(E, e, t);
            }),
            (t[12] = v),
            (t[13] = E),
            (t[14] = A))
          : (A = t[14]);
        let j;
        t[15] !== E || t[16] !== S
          ? ((j = H(E, S) ?? void 0), (t[15] = E), (t[16] = S), (t[17] = j))
          : (j = t[17]);
        let M;
        return (
          t[18] !== n ||
          t[19] !== u ||
          t[20] !== a ||
          t[21] !== s ||
          t[22] !== o ||
          t[23] !== d ||
          t[24] !== f ||
          t[25] !== p ||
          t[26] !== m ||
          t[27] !== y ||
          t[28] !== b ||
          t[29] !== x ||
          t[30] !== O ||
          t[31] !== k ||
          t[32] !== A ||
          t[33] !== j ||
          t[34] !== S ||
          t[35] !== C ||
          t[36] !== w ||
          t[37] !== T
            ? ((M = (0, q.jsx)(W, {
                cwd: n,
                headerActions: a,
                hostId: o,
                hideFileNavigation: s,
                renderPreviewHeader: O,
                environmentId: u,
                initialColumn: d,
                initialEndLine: f,
                initialLine: p,
                isActive: m,
                onOpenLocation: k,
                onSelectFile: A,
                path: y,
                panelId: j,
                renderSlots: b,
                setTabState: x,
                tabId: S,
                tabState: C,
                workspaceRoot: w,
                workspaceRoots: T,
              })),
              (t[18] = n),
              (t[19] = u),
              (t[20] = a),
              (t[21] = s),
              (t[22] = o),
              (t[23] = d),
              (t[24] = f),
              (t[25] = p),
              (t[26] = m),
              (t[27] = y),
              (t[28] = b),
              (t[29] = x),
              (t[30] = O),
              (t[31] = k),
              (t[32] = A),
              (t[33] = j),
              (t[34] = S),
              (t[35] = C),
              (t[36] = w),
              (t[37] = T),
              (t[38] = M))
            : (M = t[38]),
          M
        );
      }));
  }))();
}
function we(e) {
  let t = (0, Te.c)(39),
    n = D(i),
    a = P(te),
    o = e.environmentId ?? (a?.hostId === e.hostId ? a.environmentId : null),
    s =
      e.workspaceRoots == null &&
      a?.hostId === e.hostId &&
      o === a.environmentId
        ? a.cwd
        : (e.cwd ?? e.workspaceRoot),
    u;
  t[0] !== o || t[1] !== s
    ? ((u = { environmentId: o, cwd: s }), (t[0] = o), (t[1] = s), (t[2] = u))
    : (u = t[2]);
  let { data: d, error: f, isLoading: p, refetch: m } = v(V, u),
    h = d == null || e.workspaceRoots == null ? d : (e.workspaceRoot ?? d);
  if (o == null) {
    let n;
    if (t[3] !== e.renderSlots) {
      let r;
      (t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((r = (0, X.jsx)(j, {
            className: `h-full min-h-0 p-6 select-none`,
            icon: null,
            title: (0, X.jsx)(l, {
              id: `review.fileSource.filesUnavailable`,
              defaultMessage: `Files unavailable`,
              description: `Title shown while a cloud task has no selected executor for file browsing`,
            }),
            description: (0, X.jsx)(l, {
              id: `review.fileSource.waitingForEnvironment`,
              defaultMessage: `Files will be available when the task has an environment`,
              description: `Message shown while a cloud task has no selected executor for file browsing`,
            }),
          })),
          (t[5] = r))
        : (r = t[5]),
        (n = e.renderSlots({ headerRows: [], content: r })),
        (t[3] = e.renderSlots),
        (t[4] = n));
    } else n = t[4];
    return n;
  }
  if (h == null) {
    let n;
    if (
      t[6] !== f?.message ||
      t[7] !== p ||
      t[8] !== e.renderSlots ||
      t[9] !== m
    ) {
      let r;
      t[11] === p
        ? (r = t[12])
        : ((r = p
            ? (0, X.jsx)(l, {
                id: `review.fileSource.loadingEnvironmentRoot`,
                defaultMessage: `Loading files…`,
                description: `Title while discovering the selected executor's working directory`,
              })
            : (0, X.jsx)(l, {
                id: `review.fileSource.filesUnavailable`,
                defaultMessage: `Files unavailable`,
                description: `Title shown while a cloud task has no selected executor for file browsing`,
              })),
          (t[11] = p),
          (t[12] = r));
      let i;
      t[13] !== f?.message || t[14] !== p
        ? ((i = p
            ? void 0
            : (f?.message ??
              (0, X.jsx)(l, {
                id: `review.fileSource.missingEnvironmentRoot`,
                defaultMessage: `The environment did not report a working directory`,
                description: `Message when a selected executor has no working directory available for file browsing`,
              }))),
          (t[13] = f?.message),
          (t[14] = p),
          (t[15] = i))
        : (i = t[15]);
      let a;
      t[16] !== p || t[17] !== m
        ? ((a = p
            ? null
            : (0, X.jsx)(c, {
                color: `ghost`,
                onClick: () => void m(),
                children: (0, X.jsx)(l, {
                  id: `review.fileSource.refresh`,
                  defaultMessage: `Refresh`,
                  description: `Refresh the file tree and previews from the selected executor`,
                }),
              })),
          (t[16] = p),
          (t[17] = m),
          (t[18] = a))
        : (a = t[18]);
      let o;
      (t[19] !== r || t[20] !== i || t[21] !== a
        ? ((o = (0, X.jsx)(j, {
            className: `h-full min-h-0 p-6 select-none`,
            icon: null,
            title: r,
            description: i,
            actions: a,
          })),
          (t[19] = r),
          (t[20] = i),
          (t[21] = a),
          (t[22] = o))
        : (o = t[22]),
        (n = e.renderSlots({ headerRows: [], content: o })),
        (t[6] = f?.message),
        (t[7] = p),
        (t[8] = e.renderSlots),
        (t[9] = m),
        (t[10] = n));
    } else n = t[10];
    return n;
  }
  let g;
  t[23] === h ? (g = t[24]) : ((g = E(h)), (t[23] = h), (t[24] = g));
  let _;
  t[25] !== o || t[26] !== e.hostId || t[27] !== m || t[28] !== n.queryClient
    ? ((_ = () => {
        (m(),
          n.queryClient.invalidateQueries({
            queryKey: [`hosted-thread-files`, o],
          }),
          n.queryClient.invalidateQueries({
            queryKey: r(`read-file-binary`, void 0, [e.hostId, o]),
          }));
      }),
      (t[25] = o),
      (t[26] = e.hostId),
      (t[27] = m),
      (t[28] = n.queryClient),
      (t[29] = _))
    : (_ = t[29]);
  let y;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, X.jsx)(l, {
        id: `review.fileSource.refresh`,
        defaultMessage: `Refresh`,
        description: `Refresh the file tree and previews from the selected executor`,
      })),
      (t[30] = y))
    : (y = t[30]);
  let b;
  t[31] === _
    ? (b = t[32])
    : ((b = (0, X.jsx)(x, { onClick: _, children: y })),
      (t[31] = _),
      (t[32] = b));
  let S;
  return (
    t[33] !== o || t[34] !== e || t[35] !== g || t[36] !== b || t[37] !== h
      ? ((S = (0, X.jsx)(J, {
          ...e,
          cwd: g,
          environmentId: o,
          workspaceRoot: h,
          headerActions: b,
        })),
        (t[33] = o),
        (t[34] = e),
        (t[35] = g),
        (t[36] = b),
        (t[37] = h),
        (t[38] = S))
      : (S = t[38]),
    S
  );
}
var Te, X;
function Ee() {
  return (Ee = e(() => {
    ((Te = A()),
      S(),
      M(),
      u(),
      f(),
      k(),
      Y(),
      d(),
      L(),
      o(),
      a(),
      se(),
      (X = b()));
  }))();
}
function De(e) {
  let t = (0, Z.c)(81),
    {
      cwd: n,
      headerActions: r,
      hideFileNavigation: a,
      hostId: o,
      environmentId: c,
      initialColumn: l,
      initialEndLine: u,
      initialLine: d,
      isActive: f,
      onDownload: p,
      onOpenLocation: m,
      onSelectFile: h,
      path: g,
      renderSlots: _,
      setTabState: v,
      tabId: y,
      tabState: b,
      workspaceRoot: x,
      workspaceRoots: S,
    } = e,
    w = D(i),
    E = P(I),
    O;
  t[0] === w.value
    ? (O = t[1])
    : ((O = s(w.value) ?? C({ entrypoint: `home` })),
      (t[0] = w.value),
      (t[1] = O));
  let k = O,
    A = E !== `last-turn`,
    j;
  t[2] === w.value
    ? (j = t[3])
    : ((j = T(w.value)), (t[2] = w.value), (t[3] = j));
  let M;
  t[4] !== k || t[5] !== A || t[6] !== j
    ? ((M = {
        conversationId: k,
        enablePullRequestComments: A,
        localConversationId: j,
      }),
      (t[4] = k),
      (t[5] = A),
      (t[6] = j),
      (t[7] = M))
    : (M = t[7]);
  let { commentProps: N } = ve(M),
    F;
  t[8] === g
    ? (F = t[9])
    : ((F = g == null ? null : de(g)), (t[8] = g), (t[9] = F));
  let L = F;
  if (o === `durable`) {
    let e;
    return (
      t[10] !== n ||
      t[11] !== c ||
      t[12] !== o ||
      t[13] !== l ||
      t[14] !== u ||
      t[15] !== d ||
      t[16] !== f ||
      t[17] !== m ||
      t[18] !== h ||
      t[19] !== g ||
      t[20] !== _ ||
      t[21] !== v ||
      t[22] !== y ||
      t[23] !== b ||
      t[24] !== x ||
      t[25] !== S
        ? ((e = (0, Q.jsx)(we, {
            cwd: n,
            hostId: o,
            environmentId: c,
            initialColumn: l,
            initialEndLine: u,
            initialLine: d,
            isActive: f,
            onOpenLocation: m,
            onSelectFile: h,
            path: g,
            renderSlots: _,
            setTabState: v,
            tabId: y,
            tabState: b,
            workspaceRoot: x,
            workspaceRoots: S,
          })),
          (t[10] = n),
          (t[11] = c),
          (t[12] = o),
          (t[13] = l),
          (t[14] = u),
          (t[15] = d),
          (t[16] = f),
          (t[17] = m),
          (t[18] = h),
          (t[19] = g),
          (t[20] = _),
          (t[21] = v),
          (t[22] = y),
          (t[23] = b),
          (t[24] = x),
          (t[25] = S),
          (t[26] = e))
        : (e = t[26]),
      e
    );
  }
  if (L != null && g != null) {
    let e;
    t[27] !== h || t[28] !== w
      ? ((e = (e, t) => {
          h(w, e, t);
        }),
        (t[27] = h),
        (t[28] = w),
        (t[29] = e))
      : (e = t[29]);
    let i;
    t[30] === v
      ? (i = t[31])
      : ((i = (e) =>
          v((t) => ({
            ...t,
            editor: typeof e == `function` ? e(t.editor ?? $) : e,
          }))),
        (t[30] = v),
        (t[31] = i));
    let s = b.editor ?? $,
      c = x ?? n ?? null,
      u;
    return (
      t[32] !== N ||
      t[33] !== k ||
      t[34] !== n ||
      t[35] !== L ||
      t[36] !== r ||
      t[37] !== a ||
      t[38] !== o ||
      t[39] !== l ||
      t[40] !== d ||
      t[41] !== f ||
      t[42] !== p ||
      t[43] !== m ||
      t[44] !== g ||
      t[45] !== _ ||
      t[46] !== e ||
      t[47] !== i ||
      t[48] !== s ||
      t[49] !== c ||
      t[50] !== y ||
      t[51] !== S
        ? ((u = (0, Q.jsx)(be, {
            commentProps: N,
            conversationId: k,
            cwd: n,
            editor: L,
            headerActions: r,
            hideFileNavigation: a,
            hostId: o,
            isActive: f,
            column: l,
            line: d,
            onDownload: p,
            onOpenLocation: m,
            onSelectFile: e,
            path: g,
            renderSlots: _,
            setTabState: i,
            tabId: y,
            tabState: s,
            workspaceRoot: c,
            workspaceRoots: S,
          })),
          (t[32] = N),
          (t[33] = k),
          (t[34] = n),
          (t[35] = L),
          (t[36] = r),
          (t[37] = a),
          (t[38] = o),
          (t[39] = l),
          (t[40] = d),
          (t[41] = f),
          (t[42] = p),
          (t[43] = m),
          (t[44] = g),
          (t[45] = _),
          (t[46] = e),
          (t[47] = i),
          (t[48] = s),
          (t[49] = c),
          (t[50] = y),
          (t[51] = S),
          (t[52] = u))
        : (u = t[52]),
      u
    );
  }
  let R;
  t[53] !== m || t[54] !== w
    ? ((R = (e) => {
        m(w, e);
      }),
      (t[53] = m),
      (t[54] = w),
      (t[55] = R))
    : (R = t[55]);
  let z;
  t[56] !== h || t[57] !== w
    ? ((z = (e, t) => {
        h(w, e, t);
      }),
      (t[56] = h),
      (t[57] = w),
      (t[58] = z))
    : (z = t[58]);
  let B;
  t[59] !== w || t[60] !== y
    ? ((B = H(w, y) ?? void 0), (t[59] = w), (t[60] = y), (t[61] = B))
    : (B = t[61]);
  let V;
  return (
    t[62] !== n ||
    t[63] !== r ||
    t[64] !== a ||
    t[65] !== o ||
    t[66] !== l ||
    t[67] !== u ||
    t[68] !== d ||
    t[69] !== f ||
    t[70] !== g ||
    t[71] !== _ ||
    t[72] !== v ||
    t[73] !== R ||
    t[74] !== z ||
    t[75] !== B ||
    t[76] !== y ||
    t[77] !== b ||
    t[78] !== x ||
    t[79] !== S
      ? ((V = (0, Q.jsx)(W, {
          cwd: n,
          headerActions: r,
          hideFileNavigation: a,
          hostId: o,
          initialColumn: l,
          initialEndLine: u,
          initialLine: d,
          isActive: f,
          onOpenLocation: R,
          onSelectFile: z,
          path: g,
          panelId: B,
          renderSlots: _,
          setTabState: v,
          tabId: y,
          tabState: b,
          workspaceRoot: x,
          workspaceRoots: S,
        })),
        (t[62] = n),
        (t[63] = r),
        (t[64] = a),
        (t[65] = o),
        (t[66] = l),
        (t[67] = u),
        (t[68] = d),
        (t[69] = f),
        (t[70] = g),
        (t[71] = _),
        (t[72] = v),
        (t[73] = R),
        (t[74] = z),
        (t[75] = B),
        (t[76] = y),
        (t[77] = b),
        (t[78] = x),
        (t[79] = S),
        (t[80] = V))
      : (V = t[80]),
    V
  );
}
var Z, Q, $, Oe;
function ke() {
  return (ke = e(() => {
    ((Z = A()),
      S(),
      M(),
      _e(),
      N(),
      Ee(),
      pe(),
      U(),
      Y(),
      d(),
      R(),
      z(),
      ye(),
      (Q = b()),
      ($ = {
        markdownMode: `markdown`,
        markdownSourceScrollTop: null,
        pierreDraft: null,
        scrollTop: null,
        textDraft: null,
      }),
      (Oe = function (e) {
        let t = (0, Z.c)(4);
        if (e.filePreviewTitle != null) {
          let n;
          return (
            t[0] === e
              ? (n = t[1])
              : ((n = (0, Q.jsx)(J, { ...e })), (t[0] = e), (t[1] = n)),
            n
          );
        }
        let n;
        return (
          t[2] === e
            ? (n = t[3])
            : ((n = (0, Q.jsx)(De, { ...e })), (t[2] = e), (t[3] = n)),
          n
        );
      }));
  }))();
}
ke();
export { Oe as EditableReviewFileSourceTabContent };
//# sourceMappingURL=editable-review-file-source-tab-content.electron-8c512c9c9466.js.map
