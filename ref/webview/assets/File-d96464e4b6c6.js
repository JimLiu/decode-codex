import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
import {
  Fzn as r,
  Izn as i,
  Lzn as a,
  MVn as o,
  NVn as s,
  RBn as c,
  Rzn as l,
  UHn as u,
  _Bn as d,
  tUn as f,
} from "./app-initial-69cd8dbddec5.js";
import {
  _ as p,
  a as m,
  c as h,
  d as g,
  f as _,
  g as v,
  h as y,
  m as b,
  o as x,
  s as S,
} from "./codex-diff-css-4ba7916df144.js";
import { n as C, t as w } from "./renderFileChildren-79cce54f7131.js";
import { i as T, n as E } from "./register-pierre-themes-c8b5f9a9419a.js";
function D({
  file: e,
  options: t,
  editorOptions: n,
  editStateKey: i,
  lineAnnotations: s,
  selectedLines: l,
  prerenderedHTML: u,
  metrics: d,
  hasGutterRenderUtility: f,
  hasCustomHeader: m,
  disableWorkerPool: h,
  edit: g,
  onEditChange: _,
  onEditComplete: v,
}) {
  let b = x(),
    S = l !== void 0,
    C = (0, j.useContext)(E),
    w = y(),
    T = p((e) => _?.(e)),
    D = _ == null ? void 0 : T,
    N = (0, j.useRef)(null),
    P = p((e) => {
      let t = v?.(e) ?? `reject`;
      return (
        t === `accept` &&
          (N.current = {
            file: { installed: e.file, stale: e.originalFile },
            annotations: {
              installed: e.lineAnnotations,
              stale: e.originalLineAnnotations,
            },
          }),
        t
      );
    }),
    F = v == null ? void 0 : P,
    I = (0, j.useRef)(null),
    L = (0, j.useRef)(null),
    R = p(() => {
      if (w == null) throw Error(`File: EditContext is not attached`);
      return w(`file`, n ?? {}, i);
    }),
    z = p((n) => {
      if (n != null) {
        if (I.current != null)
          throw Error(
            `File: An instance should not already exist when a node is created`,
          );
        (b == null
          ? (I.current = new a(
              k({
                controlledSelection: S,
                hasCustomHeader: m,
                hasGutterRenderUtility: f,
                onEditChange: D,
                onEditComplete: F,
                options: t,
              }),
              h ? void 0 : C,
              !0,
            ))
          : (I.current = new r(
              k({
                controlledSelection: S,
                hasCustomHeader: m,
                hasGutterRenderUtility: f,
                onEditChange: D,
                onEditComplete: F,
                options: t,
              }),
              b,
              d,
              h ? void 0 : C,
              !0,
            )),
          g && L.current == null && (L.current = A(I.current, R)),
          I.current.hydrate({
            file: e,
            fileContainer: n,
            lineAnnotations: s,
            prerenderedHTML: u,
          }));
      } else {
        if (I.current == null)
          throw Error(`File: A File instance should exist when unmounting`);
        (I.current.cleanUp(), (I.current = null), (L.current = null));
      }
    });
  return (
    M(() => {
      let { current: n } = I;
      if (n == null) return;
      let r = k({
          controlledSelection: S,
          hasCustomHeader: m,
          hasGutterRenderUtility: f,
          onEditChange: D,
          onEditComplete: F,
          options: t,
        }),
        i = r !== void 0 && !o(n.options, r);
      if ((n.setOptions(r), !g && L.current != null)) {
        let { current: e } = L;
        ((L.current = null), e());
      }
      let a = O(e, s, N);
      (n.render({
        file: a.file,
        lineAnnotations: a.lineAnnotations,
        forceRender: i,
      }),
        l !== void 0 && n.setSelectedLines(l),
        g && L.current == null && (L.current = A(n, R)));
    }),
    {
      ref: z,
      getHoveredLine: (0, j.useCallback)(() => I.current?.getHoveredLine(), []),
      getAnnotationSlotName: (0, j.useCallback)(
        (e) => I.current?.getAnnotationSlotName(e) ?? c(e),
        [],
      ),
    }
  );
}
function O(e, t, n) {
  let { current: r } = n;
  if (r == null) return { file: e, lineAnnotations: t };
  let { file: i, annotations: a } = r,
    o = e;
  i != null && (d(e, i.stale) ? (o = i.installed) : (r.file = null));
  let s = t;
  return (
    a != null && (t === a.stale ? (s = a.installed) : (r.annotations = null)),
    r.file == null && r.annotations == null && (n.current = null),
    { file: o, lineAnnotations: s }
  );
}
function k({
  options: e,
  controlledSelection: t,
  hasCustomHeader: n,
  hasGutterRenderUtility: r,
  onEditChange: i,
  onEditComplete: a,
}) {
  return t || r || n || i != null || a != null
    ? {
        ...e,
        controlledSelection: t,
        renderCustomHeader: n ? _ : e?.renderCustomHeader,
        renderGutterUtility: r ? _ : e?.renderGutterUtility,
        onEditChange: i,
        onEditComplete: a,
      }
    : e;
}
function A(e, t) {
  let n = t();
  try {
    return n.edit(e);
  } catch (e) {
    throw (n.cleanUp(), e);
  }
}
var j, M;
function N() {
  return (N = e(() => {
    (s(),
      l(),
      i(),
      v(),
      b(),
      g(),
      T(),
      m(),
      (j = t()),
      (M = typeof window > `u` ? j.useEffect : j.useLayoutEffect));
  }))();
}
function P({
  file: e,
  lineAnnotations: t,
  selectedLines: n,
  options: r,
  editorOptions: i,
  editStateKey: a,
  metrics: o,
  className: s,
  style: c,
  renderAnnotation: l,
  renderCustomHeader: d,
  renderHeaderPrefix: f,
  renderHeaderFilenameSuffix: p,
  renderHeaderMetadata: m,
  prerenderedHTML: g,
  renderGutterUtility: _,
  disableWorkerPool: v = !1,
  edit: y = !1,
  onEditChange: b,
  onEditComplete: x,
}) {
  let {
      ref: S,
      getHoveredLine: w,
      getAnnotationSlotName: T,
    } = D({
      file: e,
      options: r,
      editorOptions: i,
      editStateKey: a,
      metrics: o,
      lineAnnotations: t,
      selectedLines: n,
      prerenderedHTML: g,
      hasGutterRenderUtility: _ != null,
      hasCustomHeader: d != null,
      disableWorkerPool: v,
      edit: y,
      onEditChange: b,
      onEditComplete: x,
    }),
    E = C({
      file: e,
      renderAnnotation: l,
      renderCustomHeader: d,
      renderHeaderPrefix: f,
      renderHeaderFilenameSuffix: p,
      renderHeaderMetadata: m,
      renderGutterUtility: _,
      lineAnnotations: t,
      getHoveredLine: w,
      getAnnotationSlotName: T,
    });
  return (0, F.jsx)(u, { ref: S, className: s, style: c, children: h(E, g) });
}
var F;
function I() {
  return (I = e(() => {
    (f(), w(), S(), N(), (F = n()));
  }))();
}
export { I as n, P as t };
//# sourceMappingURL=File-d96464e4b6c6.js.map
