import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as t,
  Dqt as n,
  GJt as r,
  IC as i,
  KJt as a,
  LC as o,
  Oin as s,
  QJt as c,
  Rin as l,
  UPt as u,
  YPt as d,
  ZJt as f,
  cE as p,
  cfn as m,
  eA as h,
  eln as g,
  f7t as _,
  kqt as v,
  lE as y,
  m7t as b,
  sfn as x,
  vYt as S,
  w8t as ee,
} from "./app-shared-122c56612a72.js";
import {
  Am as C,
  Em as w,
  KAn as T,
  LKt as E,
  Nm as D,
  UKt as O,
  Xwn as te,
  fqt as k,
  iUt as A,
  kKt as j,
  nUt as M,
  qAn as N,
} from "./app-initial-69cd8dbddec5.js";
import { Mt as P, jt as F } from "./artifact-source-bootstrap-3954430b35dc.js";
import { n as I, r as L } from "./artifact-preview-header-b399389569c2.js";
function R(e) {
  let i = (0, B.c)(42),
    {
      controls: a,
      exportFile: o,
      exportReady: s,
      renderHeader: u,
      kind: f,
      title: p,
    } = e,
    m = b(r),
    h = l(),
    g;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = new Set()), (i[0] = g))
    : (g = i[0]);
  let _ = (0, V.useRef)(g),
    v = (0, V.useRef)(null),
    x = f === `presentation` ? `pptx` : `xlsx`,
    S = `${p}.${x}`,
    T;
  i[1] === S ? (T = i[2]) : ((T = ee(S)), (i[1] = S), (i[2] = T));
  let E = T,
    D,
    O;
  (i[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => {
        let e = new AbortController();
        v.current = e;
        let n = _.current;
        return () => {
          e.abort();
          for (let e of n)
            t.workspaceFiles.releaseTemporaryFile?.({ path: e }).catch(z);
          n.clear();
        };
      }),
      (O = []),
      (i[3] = D),
      (i[4] = O))
    : ((D = i[3]), (O = i[4])),
    (0, V.useEffect)(D, O));
  let k;
  i[5] !== o || i[6] !== E || i[7] !== f
    ? ((k = async () => ({
        bytes: await o(),
        fileName: E,
        contentType:
          f === `presentation`
            ? `application/vnd.openxmlformats-officedocument.presentationml.presentation`
            : `application/vnd.openxmlformats-officedocument.spreadsheetml.sheet`,
      })),
      (i[5] = o),
      (i[6] = E),
      (i[7] = f),
      (i[8] = k))
    : (k = i[8]);
  let A = k,
    j;
  i[9] === A
    ? (j = i[10])
    : ((j = async () => {
        let e = await A();
        (await Promise.resolve(t.workspaceFiles.saveCopy)) == null
          ? te(
              new Blob([new Uint8Array(e.bytes)], { type: e.contentType }),
              e.fileName,
            )
          : await t.workspaceFiles.saveCopy?.(e);
      }),
      (i[9] = A),
      (i[10] = j));
  let M;
  i[11] !== h || i[12] !== m
    ? ((M = () => {
        m.get(d).danger(
          h.formatMessage({
            id: `artifactTab.preview.downloadFailure`,
            defaultMessage: `Could not download artifact`,
            description: `Error shown when an artifact download fails`,
          }),
          {
            errorAnalytics: { toastId: `artifactTab.preview.downloadFailure` },
          },
        );
      }),
      (i[11] = h),
      (i[12] = m),
      (i[13] = M))
    : (M = i[13]);
  let N;
  i[14] !== j || i[15] !== M
    ? ((N = { mutationFn: j, onError: M }),
      (i[14] = j),
      (i[15] = M),
      (i[16] = N))
    : (N = i[16]);
  let { mutate: P, isPending: F } = c(N),
    L;
  i[17] === A
    ? (L = i[18])
    : ((L = async () => {
        let e = v.current?.signal,
          r = t.workspaceFiles;
        if (
          e == null ||
          r.createTemporaryFile == null ||
          r.releaseTemporaryFile == null
        )
          throw Error(`Artifact export is unavailable`);
        let i = await A();
        e.throwIfAborted();
        let a = await r.createTemporaryFile(i);
        return (
          e.aborted && (await r.releaseTemporaryFile(a), e.throwIfAborted()),
          _.current.add(a.path),
          { ...a, hostId: n }
        );
      }),
      (i[17] = A),
      (i[18] = L));
  let R = y(L),
    U = !s || F,
    W;
  i[19] === P ? (W = i[20]) : ((W = () => P()), (i[19] = P), (i[20] = W));
  let G;
  i[21] !== E ||
  i[22] !== R ||
  i[23] !== f ||
  i[24] !== A ||
  i[25] !== U ||
  i[26] !== W ||
  i[27] !== p
    ? ((G = {
        artifactKind: f,
        hostId: n,
        path: E,
        title: p,
        variant: `title`,
        disabled: U,
        onDownload: W,
        readUploadFile: A,
        getCurrentFile: R,
      }),
      (i[21] = E),
      (i[22] = R),
      (i[23] = f),
      (i[24] = A),
      (i[25] = U),
      (i[26] = W),
      (i[27] = p),
      (i[28] = G))
    : (G = i[28]);
  let K = G,
    q;
  if (
    i[29] !== a ||
    i[30] !== P ||
    i[31] !== s ||
    i[32] !== x ||
    i[33] !== K ||
    i[34] !== F ||
    i[35] !== u ||
    i[36] !== p
  ) {
    let e;
    i[38] === P ? (e = i[39]) : ((e = () => P()), (i[38] = P), (i[39] = e));
    let t;
    i[40] === K
      ? (t = i[41])
      : ((t = (0, H.jsx)(I, { ...K })), (i[40] = K), (i[41] = t));
    let n = {
      placement: w(x),
      controls: a,
      title: p,
      downloadDisabled: !s,
      downloadPending: F,
      onDownload: e,
      actions: t,
    };
    ((q = u == null ? (0, H.jsx)(C, { ...n }) : u(n, K)),
      (i[29] = a),
      (i[30] = P),
      (i[31] = s),
      (i[32] = x),
      (i[33] = K),
      (i[34] = F),
      (i[35] = u),
      (i[36] = p),
      (i[37] = q));
  } else q = i[37];
  return q;
}
function z() {}
var B, V, H;
function U() {
  return (U = e(() => {
    ((B = x()),
      f(),
      _(),
      S(),
      (V = m()),
      s(),
      L(),
      D(),
      u(),
      h(),
      a(),
      v(),
      p(),
      (H = g()));
  }))();
}
function W(e) {
  let t = (0, K.c)(9),
    { controls: n, editorElement: a } = e,
    o = b(r),
    s,
    c;
  (t[0] !== n || t[1] !== o
    ? ((s = () =>
        n.registerKeyboardShortcutMatcher?.((e) =>
          Y.some((t) => {
            let { tool: r, id: a } = t;
            return (
              n.commands[r] != null &&
              o.get(j, a).some((t) => i(t).some((t) => A(e, t)))
            );
          }),
        )),
      (c = [n, o]),
      (t[0] = n),
      (t[1] = o),
      (t[2] = s),
      (t[3] = c))
    : ((s = t[2]), (c = t[3])),
    (0, q.useEffect)(s, c));
  let l;
  t[4] !== n || t[5] !== a
    ? ((l = Y.map((e) => {
        let { tool: t, id: r } = e,
          i = n.commands[t];
        return i
          ? (0, J.jsx)(G, { id: r, run: i, controls: n, editorElement: a }, t)
          : null;
      })),
      (t[4] = n),
      (t[5] = a),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] === l
      ? (u = t[8])
      : ((u = (0, J.jsx)(J.Fragment, { children: l })), (t[7] = l), (t[8] = u)),
    u
  );
}
function G(e) {
  let t = (0, K.c)(10),
    { id: n, run: r, controls: i, editorElement: a } = e,
    o;
  t[0] === r ? (o = t[1]) : ((o = () => r()), (t[0] = r), (t[1] = o));
  let s;
  t[2] === a
    ? (s = t[3])
    : ((s = (e) => {
        let t = a.current;
        if (!t?.checkVisibility()) return !1;
        if (e?.originPanel != null)
          return (
            t
              .closest(`[data-app-shell-tab-panel-controller]`)
              ?.getAttribute(`data-app-shell-tab-panel-controller`) ===
            e.originPanel
          );
        let n = t.ownerDocument.activeElement,
          r = t.closest(`[role="tabpanel"]`);
        return (
          t.contains(n) || (r != null && n?.closest(`[role="tabpanel"]`) === r)
        );
      }),
      (t[2] = a),
      (t[3] = s));
  let c;
  t[4] !== i || t[5] !== a
    ? ((c = (e) => {
        if (
          !i.keyboardEnabled ||
          e.defaultPrevented ||
          e.repeat ||
          e.isComposing ||
          !(e.target instanceof Node) ||
          !a.current?.contains(e.target) ||
          P(e.target)
        )
          return !1;
      }),
      (t[4] = i),
      (t[5] = a),
      (t[6] = c))
    : (c = t[6]);
  let l;
  return (
    t[7] !== s || t[8] !== c
      ? ((l = { isActive: s, keyboardHandler: c }),
        (t[7] = s),
        (t[8] = c),
        (t[9] = l))
      : (l = t[9]),
    N(n, o, l),
    null
  );
}
var K, q, J, Y;
function X() {
  return (X = e(() => {
    ((K = x()),
      F(),
      O(),
      _(),
      (q = m()),
      E(),
      T(),
      o(),
      M(),
      a(),
      (J = g()),
      (Y = Object.values(k)));
  }))();
}
function ne(e) {
  let t = (0, Z.c)(7),
    { controls: n, title: r } = e,
    i;
  t[0] !== n.navigationControl ||
  t[1] !== n.presentationController ||
  t[2] !== n.zoomControl
    ? ((i = {
        navigationControl: n.navigationControl,
        zoomControl: n.zoomControl,
        presentationController: n.presentationController,
        editingControls: null,
        annotationControl: null,
        commentsControl: null,
        supplementalActions: null,
      }),
      (t[0] = n.navigationControl),
      (t[1] = n.presentationController),
      (t[2] = n.zoomControl),
      (t[3] = i))
    : (i = t[3]);
  let a;
  return (
    t[4] !== i || t[5] !== r
      ? ((a = (0, Q.jsx)(C, { actions: null, title: r, controls: i })),
        (t[4] = i),
        (t[5] = r),
        (t[6] = a))
      : (a = t[6]),
    a
  );
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = x()), D(), (Q = g()));
  }))();
}
export { R as a, X as i, $ as n, U as o, W as r, ne as t };
//# sourceMappingURL=view-only-header-a9760ab81459.js.map
