import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Gt as n,
  AJt as r,
  Bb as i,
  Ben as a,
  Bht as o,
  CEt as s,
  CJt as c,
  Con as l,
  D$ as u,
  EJt as d,
  FE as f,
  Fen as p,
  Gjt as m,
  HMt as h,
  Hcn as ee,
  IE as g,
  JR as _,
  LE as te,
  ME as ne,
  MKt as v,
  Nin as re,
  Oin as y,
  P$ as b,
  PE as x,
  QT as ie,
  Qcn as S,
  RE as C,
  Rct as w,
  Rin as T,
  SJt as E,
  UPt as D,
  Ucn as O,
  V0t as k,
  WMt as ae,
  Win as oe,
  Wjt as se,
  XT as A,
  YPt as ce,
  YR as le,
  ZRt as j,
  Zcn as ue,
  _7t as de,
  _E as fe,
  _Q as pe,
  _on as me,
  aC as he,
  bon as ge,
  cE as _e,
  cfn as ve,
  eKt as ye,
  eln as be,
  f7t as xe,
  g4t as Se,
  gQ as M,
  gon as Ce,
  h4t as we,
  iC as Te,
  iN as Ee,
  jEt as De,
  k$ as Oe,
  l$t as ke,
  l0t as Ae,
  lE as N,
  m7t as je,
  mE as Me,
  nzt as Ne,
  p4t as Pe,
  rN as Fe,
  rdn as Ie,
  sfn as P,
  tdn as Le,
  vYt as F,
  von as I,
  won as Re,
  y7t as ze,
  yZt as Be,
  yon as Ve,
  zb as He,
  zct as Ue,
  zin as We,
} from "./app-shared-122c56612a72.js";
import {
  FRn as Ge,
  Fc as L,
  Ggn as Ke,
  IRn as qe,
  Ic as Je,
  Jft as Ye,
  MVn as Xe,
  NVn as R,
  PRn as z,
  Qft as Ze,
  Uct as Qe,
  Wct as B,
  Wgn as $e,
  Yzt as et,
  Zzt as tt,
  cUt as nt,
  e1t as rt,
  gw as it,
  hw as at,
  lUt as ot,
  mw as st,
  n1t as ct,
  t1t as lt,
  zCn as ut,
} from "./app-initial-69cd8dbddec5.js";
import {
  _d as V,
  _y as dt,
  gd as ft,
  gy as pt,
} from "./app-primary-1a9a7a89414a.js";
import {
  i as mt,
  n as ht,
  r as gt,
  t as _t,
} from "./text-file-storage-a92c8291d09d.js";
import {
  _ as H,
  g as vt,
  h as yt,
  m as U,
  n as bt,
  p as xt,
  r as St,
} from "./codex-diff-css-4ba7916df144.js";
import { i as Ct, r as wt } from "./file-diff-presentation-eaabd748f5f2.js";
import { n as Tt, t as Et } from "./renderFileChildren-79cce54f7131.js";
import {
  i as Dt,
  n as Ot,
  t as kt,
} from "./register-pierre-themes-c8b5f9a9419a.js";
import { n as At, r as jt } from "./artifact-preview-header-b399389569c2.js";
import {
  a as Mt,
  i as Nt,
  n as Pt,
  o as Ft,
  r as It,
  s as Lt,
  t as Rt,
} from "./use-diff-annotations-28f7c73be344.js";
import {
  c as zt,
  d as Bt,
  i as Vt,
  l as Ht,
  n as Ut,
  o as Wt,
  r as Gt,
  s as Kt,
  t as qt,
  u as Jt,
} from "./review-file-source-breadcrumb-919495f65aff.js";
import { n as Yt, t as Xt } from "./editor-b8512a110f36.js";
import { n as Zt, t as Qt } from "./inline-file-diff-review-b86b7be9a50f.js";
function $t(e, t) {
  typeof e == `function` ? e(t) : e != null && (e.current = t);
}
function en(e) {
  return {
    instance: void 0,
    items: void 0,
    controlled: e,
    managedOptions: void 0,
    disableFlushSync: !1,
    slotCoordinator: void 0,
  };
}
function tn(e, t) {
  let {
      className: n,
      containerRef: r,
      disableWorkerPool: i = !1,
      editorOptions: a,
      getEditStateKey: o,
      initialItems: s,
      items: c,
      onItemEditChange: l,
      onItemEditComplete: u,
      onScroll: d,
      onSelectedLinesChange: f,
      options: p,
      renderAnnotation: m,
      renderCodeViewFooter: h,
      renderCodeViewHeader: ee,
      renderCustomHeader: g,
      renderGutterUtility: _,
      renderHeaderFilenameSuffix: te,
      renderHeaderMetadata: ne,
      renderHeaderPrefix: v,
      selectedLines: re,
      style: y,
    } = e,
    b = c !== void 0,
    x = yt(),
    ie = (0, K.useContext)(Ot),
    S = (0, K.useRef)(en(b)),
    C = g != null,
    w = m != null,
    T = _ != null,
    E = C || v != null || te != null || ne != null,
    D = E || w || T,
    O = ee != null,
    k = h != null,
    ae = H((e) => {
      f?.(e);
    }),
    oe = re !== void 0,
    se = H((e, t, n) => {
      if (x == null) throw Error(`CodeView: EditContext is not attached`);
      let r = { ...a, ...t };
      return x(e, r, n);
    }),
    A = H((e, t) => {
      l?.(e, t);
    }),
    ce = H((e, t, n) => u?.(e, t, n) ?? `reject`),
    le = (0, K.useMemo)(
      () =>
        on({
          options: p,
          hasCustomHeader: C,
          hasGutterRenderer: T,
          hasCodeViewHeader: O,
          hasCodeViewFooter: k,
          onSelectedLinesChange: f == null ? void 0 : ae,
          controlledSelection: oe,
          getEditStateKey: o,
          createEditor: x == null ? void 0 : se,
          onItemEditChange: l == null ? void 0 : A,
          onItemEditComplete: u == null ? void 0 : ce,
        }),
      [x, oe, se, A, ce, ae, k, O, C, T, o, l, u, f, p],
    ),
    [j] = (0, K.useState)(() => an()),
    [, ue] = (0, K.useState)({}),
    de = H((e) => {
      (S.current.instance != null &&
        (e == null || e !== S.current.instance.getContainerElement()) &&
        (S.current.instance.cleanUp(), j.publish(void 0), (S.current = en(b))),
        e != null &&
          e !== S.current.instance?.getContainerElement() &&
          ((S.current.instance = new z(le, i ? void 0 : ie, !0)),
          S.current.instance.setup(e)),
        $t(r, e));
    }),
    fe = H((e) => {
      S.current.disableFlushSync
        ? j.publish(e)
        : (0, q.flushSync)(() => {
            j.publish(e);
          });
    }),
    pe = (0, K.useMemo)(() => {
      if (E || w || T || O || k)
        return {
          hasHeaderRenderers: E,
          hasAnnotationRenderer: w,
          hasGutterRenderer: T,
          onSnapshotChange: fe,
        };
    }, [fe, w, T, E, O, k]);
  return (
    cn(() => (d == null ? void 0 : S.current.instance?.subscribeToScroll(d))),
    cn(() => {
      let {
        instance: e,
        controlled: t,
        items: n,
        managedOptions: r,
        slotCoordinator: i,
      } = S.current;
      if (e != null)
        try {
          S.current.disableFlushSync = !0;
          let a = !1;
          if (
            (Xe(le, r) ||
              ((S.current.managedOptions = le), e.setOptions(le), (a = !0)),
            t !== b)
          ) {
            console.error(
              `CodeView: cannot switch between controlled and uncontrolled modes. Remount with a new key instead.`,
            );
            return;
          }
          if (b)
            c !== n &&
              (rn(n, c)
                ? (S.current.items = c)
                : nn(n, c)
                  ? ((S.current.items = c), e.addItems(c.slice(n.length)))
                  : ((S.current.items = c), e.setItems(c), (a = !0)));
          else if (n == null) {
            let t = s ?? [];
            ((S.current.items = t), t.length > 0 && (e.setItems(t), (a = !0)));
          }
          re !== void 0 && e.setSelectedLines(re, { notify: !1 });
          let o = e.setSlotCoordinator(pe),
            l = !1;
          (pe !== i &&
            ((pe == null || i == null) && (l = !0),
            (S.current.slotCoordinator = pe)),
            (a || o) && e.render(!0),
            o && pe == null && j.publish(void 0),
            l && ue({}));
        } finally {
          S.current.disableFlushSync = !1;
        }
    }),
    (0, K.useImperativeHandle)(
      t,
      () => ({
        addItems(e) {
          let { controlled: t, instance: n } = S.current;
          (W(t, `addItems`),
            n == null
              ? console.error(
                  `CodeView.addItems: no valid instance to append items with`,
                  e,
                )
              : n.addItems(e));
        },
        getItem(e) {
          let { instance: t } = S.current;
          if (t == null) {
            console.error(`CodeView.getItem: no valid instance exists`, e);
            return;
          }
          return t.getItem(e);
        },
        removeItem(e) {
          let { controlled: t, instance: n } = S.current;
          return (
            W(t, `removeItem`),
            n == null
              ? (console.error(
                  `CodeView.removeItem: no valid instance to remove item from`,
                  e,
                ),
                !1)
              : n.removeItem(e)
          );
        },
        updateItem(e) {
          let { controlled: t, instance: n } = S.current;
          return (
            W(t, `updateItem`),
            n == null
              ? (console.error(
                  `CodeView.updateItem: no valid instance to update item with`,
                  e,
                ),
                !1)
              : n.updateItem(e)
          );
        },
        updateItemId(e, t) {
          let { controlled: n, instance: r } = S.current;
          return (
            W(n, `updateItemId`),
            r == null
              ? (console.error(
                  `CodeView.updateItemId: no valid instance to update item id with`,
                  e,
                  t,
                ),
                !1)
              : r.updateItemId(e, t)
          );
        },
        scrollTo(e) {
          let { instance: t } = S.current;
          t == null
            ? console.error(
                `CodeView.scrollTo: no valid instance to scroll with`,
                e,
              )
            : t.scrollTo(e);
        },
        setSelectedLines(e) {
          let { instance: t } = S.current;
          t == null
            ? console.error(
                `CodeView.setSelectedLines: no valid instance to update selection with`,
                e,
              )
            : (t.setSelectedLines(e, { notify: !1 }), ae(e));
        },
        getSelectedLines() {
          let { instance: e } = S.current;
          return e == null
            ? (console.error(
                `CodeView.getSelectedLines: no valid instance exists`,
              ),
              null)
            : e.getSelectedLines();
        },
        clearSelectedLines() {
          let { instance: e } = S.current;
          e == null
            ? console.error(
                `CodeView.clearSelectedLines: no valid instance to update selection with`,
              )
            : (e.clearSelectedLines({ notify: !1 }), ae(null));
        },
        getEditor(e) {
          let { instance: t } = S.current;
          if (t == null) {
            console.error(`CodeView.getEditor: no valid instance exists`, e);
            return;
          }
          return t.getEditor(e);
        },
        getInstance() {
          return S.current.instance;
        },
      }),
      [ae],
    ),
    (0, J.jsxs)(J.Fragment, {
      children: [
        (0, J.jsx)(`div`, { ref: de, className: n, style: y }),
        (D || O || k) &&
          (0, J.jsx)(un, {
            managedContentStore: j,
            renderCustomHeader: g,
            renderHeaderPrefix: v,
            renderHeaderFilenameSuffix: te,
            renderHeaderMetadata: ne,
            renderAnnotation: m,
            renderGutterUtility: _,
            renderCodeViewHeader: ee,
            renderCodeViewFooter: h,
          }),
      ],
    })
  );
}
function nn(e, t) {
  if (e == null || t.length <= e.length) return !1;
  if (e.length === 0) return !0;
  for (let n = 0; n < e.length; n++) if (t[n] !== e[n]) return !1;
  return !0;
}
function rn(e, t) {
  if (e == null || e.length !== t.length) return !1;
  for (let n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
  return !0;
}
function W(e, t) {
  if (e)
    throw Error(
      `CodeView.${t} cannot be used when CodeView is controlled. Use initialItems for imperative item updates.`,
    );
}
function an() {
  let e,
    t = new Set();
  return {
    getSnapshot() {
      return e;
    },
    publish(n) {
      if (!qe(e, n)) {
        e = n;
        for (let e of t) e();
      }
    },
    subscribe(e) {
      return (
        t.add(e),
        () => {
          t.delete(e);
        }
      );
    },
  };
}
function on({
  options: e,
  hasCustomHeader: t,
  hasGutterRenderer: n,
  hasCodeViewHeader: r,
  hasCodeViewFooter: i,
  onSelectedLinesChange: a,
  controlledSelection: o,
  getEditStateKey: s,
  createEditor: c,
  onItemEditChange: l,
  onItemEditComplete: u,
}) {
  let d = {
    ...e,
    controlledSelection: o,
    onSelectedLinesChange: a,
    createEditor: c,
  };
  return (
    s != null && (d.getEditStateKey = s),
    l != null && (d.onItemEditChange = l),
    u != null && (d.onItemEditComplete = u),
    t && (d.renderCustomHeader = sn),
    n && (d.renderGutterUtility = sn),
    r && (d.renderCodeViewHeader = sn),
    i && (d.renderCodeViewFooter = sn),
    d
  );
}
function G({
  renderedItem: e,
  renderCustomHeader: t,
  renderHeaderPrefix: n,
  renderHeaderFilenameSuffix: r,
  renderHeaderMetadata: i,
  renderAnnotation: a,
  renderGutterUtility: o,
}) {
  if (e.type === `diff`) {
    let { item: s, instance: c } = e;
    return Ct({
      fileDiff: s.fileDiff,
      renderCustomHeader: t == null ? void 0 : () => t(s),
      renderHeaderPrefix: n == null ? void 0 : () => n(s),
      renderHeaderFilenameSuffix: r == null ? void 0 : () => r(s),
      renderHeaderMetadata: i == null ? void 0 : () => i(s),
      renderAnnotation: a == null ? void 0 : (e) => a(e, s),
      lineAnnotations: s.annotations,
      renderGutterUtility: o == null ? void 0 : (e) => o(e, s),
      getHoveredLine: c.getHoveredLine,
      getAnnotationSlotName: c.getAnnotationSlotName,
    });
  }
  {
    let { item: s, instance: c } = e;
    return Tt({
      file: s.file,
      renderCustomHeader: t == null ? void 0 : () => t(s),
      renderHeaderPrefix: n == null ? void 0 : () => n(s),
      renderHeaderFilenameSuffix: r == null ? void 0 : () => r(s),
      renderHeaderMetadata: i == null ? void 0 : () => i(s),
      renderAnnotation: a == null ? void 0 : (e) => a(e, s),
      lineAnnotations: s.annotations,
      renderGutterUtility: o == null ? void 0 : (e) => o(e, s),
      getHoveredLine: c.getHoveredLine,
      getAnnotationSlotName: c.getAnnotationSlotName,
    });
  }
}
function sn() {}
var K, q, J, cn, ln, un;
function dn() {
  return (dn = e(() => {
    (R(),
      Ge(),
      vt(),
      U(),
      wt(),
      Et(),
      Dt(),
      (K = ve()),
      (q = S()),
      (J = be()),
      (cn = typeof window > `u` ? K.useEffect : K.useLayoutEffect),
      (ln = (0, K.forwardRef)(tn)),
      (un = (0, K.memo)(function ({
        managedContentStore: e,
        renderCustomHeader: t,
        renderHeaderPrefix: n,
        renderHeaderFilenameSuffix: r,
        renderHeaderMetadata: i,
        renderAnnotation: a,
        renderGutterUtility: o,
        renderCodeViewHeader: s,
        renderCodeViewFooter: c,
      }) {
        "use no memo";
        let l = H((t) => e.subscribe(t)),
          u = H(() => e.getSnapshot()),
          d = (0, K.useSyncExternalStore)(l, u, u),
          f = ``;
        for (let e of d?.items ?? []) f += `${e.id}:${e.version}:${e.type}`;
        let p = (0, K.useMemo)(
            () =>
              d?.items?.map((e) =>
                (0, q.createPortal)(
                  G({
                    renderedItem: e,
                    renderCustomHeader: t,
                    renderHeaderPrefix: n,
                    renderHeaderFilenameSuffix: r,
                    renderHeaderMetadata: i,
                    renderAnnotation: a,
                    renderGutterUtility: o,
                  }),
                  e.element,
                  e.id,
                ),
              ),
            [t, n, r, i, a, o, f],
          ),
          m = (0, K.useMemo)(
            () =>
              s != null && d?.header != null
                ? (0, q.createPortal)(s(), d.header)
                : null,
            [s, d?.header],
          ),
          h = (0, K.useMemo)(
            () =>
              c != null && d?.footer != null
                ? (0, q.createPortal)(c(), d.footer)
                : null,
            [c, d?.footer],
          );
        return (0, J.jsxs)(J.Fragment, { children: [p, m, h] });
      })));
  }))();
}
function fn(e) {
  let t = (0, pn.c)(37),
    {
      canRedo: n,
      canUndo: r,
      hasSaveError: i,
      isSaving: a,
      onRedo: o,
      onToggleVim: s,
      onUndo: c,
      vimMode: l,
    } = e,
    u = T(),
    d;
  t[0] === u
    ? (d = t[1])
    : ((d = u.formatMessage({
        id: `textFileEditor.undo`,
        defaultMessage: `Undo`,
        description: `Tooltip for undoing the latest text editor change`,
      })),
      (t[0] = u),
      (t[1] = d));
  let p = d,
    m;
  t[2] === u
    ? (m = t[3])
    : ((m = u.formatMessage({
        id: `textFileEditor.redo`,
        defaultMessage: `Redo`,
        description: `Tooltip for redoing the latest text editor change`,
      })),
      (t[2] = u),
      (t[3] = m));
  let h = m;
  if (!r && !n && !a && !i && l == null) return null;
  let g;
  t[4] === !1
    ? (g = t[5])
    : ((g = ee(
        `absolute right-4 bottom-4 z-10 flex items-center gap-px rounded-lg border border-default bg-surface-elevated-secondary/90 p-1 shadow-sm`,
        !1,
      )),
      (t[4] = !1),
      (t[5] = g));
  let _ = !r,
    v;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, Y.jsx)(te, { "aria-hidden": !1, asset: w })), (t[6] = v))
    : (v = t[6]);
  let y;
  t[7] !== c || t[8] !== _ || t[9] !== p
    ? ((y = (0, Y.jsx)(ne, {
        "aria-label": p,
        color: `ghost`,
        disabled: _,
        onClick: c,
        size: `toolbar`,
        uniform: !0,
        children: v,
      })),
      (t[7] = c),
      (t[8] = _),
      (t[9] = p),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] !== y || t[12] !== p
    ? ((b = (0, Y.jsx)(A, { tooltipContent: p, children: y })),
      (t[11] = y),
      (t[12] = p),
      (t[13] = b))
    : (b = t[13]);
  let x = !n,
    ie;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ie = (0, Y.jsx)(te, {
        className: `-scale-x-100`,
        "aria-hidden": !1,
        asset: w,
      })),
      (t[14] = ie))
    : (ie = t[14]);
  let S;
  t[15] !== o || t[16] !== h || t[17] !== x
    ? ((S = (0, Y.jsx)(ne, {
        "aria-label": h,
        color: `ghost`,
        disabled: x,
        onClick: o,
        size: `toolbar`,
        uniform: !0,
        children: ie,
      })),
      (t[15] = o),
      (t[16] = h),
      (t[17] = x),
      (t[18] = S))
    : (S = t[18]);
  let C;
  t[19] !== h || t[20] !== S
    ? ((C = (0, Y.jsx)(A, { tooltipContent: h, children: S })),
      (t[19] = h),
      (t[20] = S),
      (t[21] = C))
    : (C = t[21]);
  let E;
  t[22] !== s || t[23] !== l
    ? ((E = null), (t[22] = s), (t[23] = l), (t[24] = E))
    : (E = t[24]);
  let D;
  t[25] === a
    ? (D = t[26])
    : ((D = a
        ? (0, Y.jsxs)(`div`, {
            className: `flex items-center gap-1 px-2 text-xs leading-none text-codex-description`,
            children: [
              (0, Y.jsx)(f, { className: `icon-2xs` }),
              (0, Y.jsx)(re, {
                id: `textFileEditor.saving`,
                defaultMessage: `Saving…`,
                description: `Status shown while the text file editor is saving`,
              }),
            ],
          })
        : null),
      (t[25] = a),
      (t[26] = D));
  let O;
  t[27] !== i || t[28] !== a
    ? ((O =
        !a && i
          ? (0, Y.jsxs)(`div`, {
              className: `flex items-center gap-1 px-2 text-xs leading-none text-danger`,
              children: [
                (0, Y.jsx)(Me, {
                  className: `shrink-0`,
                  "aria-hidden": !1,
                  legacyIcon: pt,
                  asset16: He,
                  legacyClassName: `icon-2xs`,
                }),
                (0, Y.jsx)(re, {
                  id: `textFileEditor.saveFailed`,
                  defaultMessage: `Save failed`,
                  description: `Status shown when the text file editor could not save`,
                }),
              ],
            })
          : null),
      (t[27] = i),
      (t[28] = a),
      (t[29] = O))
    : (O = t[29]);
  let k;
  return (
    t[30] !== C ||
    t[31] !== E ||
    t[32] !== D ||
    t[33] !== O ||
    t[34] !== g ||
    t[35] !== b
      ? ((k = (0, Y.jsxs)(`div`, { className: g, children: [b, C, E, D, O] })),
        (t[30] = C),
        (t[31] = E),
        (t[32] = D),
        (t[33] = O),
        (t[34] = g),
        (t[35] = b),
        (t[36] = k))
      : (k = t[36]),
    k
  );
}
var pn, Y;
function mn() {
  return (mn = e(() => {
    ((pn = P()),
      Ue(),
      i(),
      O(),
      y(),
      x(),
      C(),
      g(),
      fe(),
      ie(),
      dt(),
      (Y = be()));
  }))();
}
var hn, gn;
function _n() {
  return (_n = e(() => {
    (F(),
      m(),
      le(),
      (hn = _({
        method: `blame-file`,
        getParams: ({ operationSource: e, path: t, root: n }) => ({
          cwd: Ae(n),
          operationSource: e,
          path: t,
        }),
        getOptions: () => ({ staleTime: se.FIVE_SECONDS }),
      })),
      (gn = hn.fromTarget$));
  }))();
}
function vn(e) {
  return {
    lineNumber:
      e.end.line + (e.end.character === 0 && e.end.line > e.start.line ? 0 : 1),
    startLine: e.start.line + 1,
  };
}
function yn() {
  return (yn = e(() => {}))();
}
var bn, xn, Sn;
function Cn() {
  return (Cn = e(() => {
    (p(),
      (bn = 512),
      (xn = 262144),
      (Sn = class {
        dateFormatter;
        getEditor;
        getSavedContent;
        blameLines = new Map();
        blameResult = null;
        events = null;
        fileRoot = null;
        inlineBlame = null;
        mappedCurrentContent = null;
        mappedSavedContent = null;
        savedLineRanges = null;
        scheduled = !1;
        surface = null;
        constructor({ getEditor: e, getSavedContent: t, locale: n }) {
          ((this.getEditor = e),
            (this.getSavedContent = t),
            (this.dateFormatter = new Intl.DateTimeFormat(n, {
              dateStyle: `medium`,
            })));
        }
        attach = (e) => {
          if ((this.detach(), e == null)) return;
          this.surface = e;
          let t = new AbortController();
          this.events = t;
          let n = { signal: t.signal },
            r = e.ownerDocument;
          return (
            r.addEventListener(`selectionchange`, this.schedule, n),
            r.addEventListener(`keyup`, this.schedule, n),
            r.addEventListener(`pointerup`, this.schedule, n),
            this.schedule(),
            () => {
              this.surface === e && this.detach();
            }
          );
        };
        setFileRoot(e) {
          (this.fileRoot !== e && (this.clear(), (this.fileRoot = e)),
            this.schedule());
        }
        setBlameResult(e) {
          (this.blameResult !== e &&
            ((this.blameResult = e),
            (this.blameLines = new Map(
              e?.type === `success`
                ? e.lines.map((e) => [e.lineNumber, e])
                : [],
            ))),
            this.schedule());
        }
        setLocale(e) {
          this.dateFormatter.resolvedOptions().locale !== e &&
            ((this.dateFormatter = new Intl.DateTimeFormat(e, {
              dateStyle: `medium`,
            })),
            this.schedule());
        }
        schedule = () => {
          if (this.scheduled || this.events?.signal.aborted !== !1) return;
          this.scheduled = !0;
          let e = this.events;
          queueMicrotask(() => {
            ((this.scheduled = !1),
              this.events === e && e?.signal.aborted === !1 && this.render());
          });
        };
        detach() {
          (this.events?.abort(),
            (this.events = null),
            (this.surface = null),
            (this.fileRoot = null),
            this.clear());
        }
        render() {
          let e =
              this.fileRoot?.shadowRoot ??
              this.surface?.querySelector(`diffs-container`)?.shadowRoot,
            t = this.getSavedContent();
          if (e == null || t == null || this.blameResult?.type !== `success`) {
            this.clear();
            return;
          }
          let n = this.getEditor(),
            r = n?.getFile(),
            i = n?.getViewState().selections?.at(-1);
          if (r == null || i == null) {
            this.clear();
            return;
          }
          let a = (i.direction < 0 ? i.start.line : i.end.line) + 1,
            o = this.getSavedLineNumber(r.contents, t, a),
            s = o == null ? null : (this.blameLines.get(o) ?? null);
          if (
            s?.author == null ||
            s.commitSha.length === 0 ||
            /^0+$/.test(s.commitSha)
          ) {
            this.clear();
            return;
          }
          let c = e.querySelector(
            `[data-content] > [data-line][data-line-index="${a - 1}"]`,
          );
          if (c == null) {
            this.clear();
            return;
          }
          this.inlineBlame?.parentElement !== c &&
            (this.clear(),
            (this.inlineBlame = c.ownerDocument.createElement(`span`)),
            (this.inlineBlame.contentEditable = `false`),
            this.inlineBlame.setAttribute(`aria-hidden`, `true`),
            c.append(this.inlineBlame));
          let l =
              s.authorTime == null
                ? null
                : this.dateFormatter.format(s.authorTime * 1e3),
            u = [s.author, s.summary, s.commitSha.slice(0, 8), l]
              .filter((e) => e != null && e.length > 0)
              .join(` · `);
          this.inlineBlame.setAttribute(`data-pierre-editor-inline-blame`, u);
        }
        getSavedLineNumber(e, t, n) {
          if (e === t) return n;
          if (e.length > xn || t.length > xn) return null;
          if (
            this.mappedCurrentContent !== e ||
            this.mappedSavedContent !== t
          ) {
            ((this.mappedCurrentContent = e),
              (this.mappedSavedContent = t),
              (this.savedLineRanges = []));
            let n = a(t, e, { maxEditLength: bn });
            if (n == null) return null;
            let r = 1,
              i = 1;
            for (let e of n)
              e.added
                ? (r += e.count)
                : e.removed
                  ? (i += e.count)
                  : (this.savedLineRanges.push({
                      currentStart: r,
                      lineCount: e.count,
                      savedStart: i,
                    }),
                    (r += e.count),
                    (i += e.count));
          }
          let r = this.savedLineRanges?.find(
            ({ currentStart: e, lineCount: t }) => n >= e && n < e + t,
          );
          return r == null ? null : r.savedStart + n - r.currentStart;
        }
        clear() {
          (this.inlineBlame?.remove(), (this.inlineBlame = null));
        }
      }));
  }))();
}
function wn(e) {
  return { baseContent: e, kind: `ready` };
}
function Tn({ document: e, diskContent: t, localContent: n }) {
  return t === e.baseContent
    ? e.kind === `ready`
      ? e
      : wn(e.baseContent)
    : n === t
      ? wn(t)
      : { baseContent: e.baseContent, diskContent: t, kind: `conflict` };
}
function En(e, t) {
  return e.kind === `ready`
    ? null
    : t === e.baseContent
      ? { newContent: e.diskContent, oldContent: t }
      : { newContent: t, oldContent: e.diskContent };
}
function Dn({ action: e, content: t, document: n }) {
  let r = En(n, t);
  return r == null || n.kind === `ready`
    ? null
    : {
        content: e === `reject` ? r.oldContent : r.newContent,
        document: wn(n.diskContent),
      };
}
var X;
function On() {
  return (On = e(() => {
    X = 10485760;
  }))();
}
function kn({ content: e, endOffset: t, instruction: n, startOffset: r }) {
  let i = e.slice(r, t),
    a = n.trim();
  return r >= t || a.length === 0 || i.trim().length === 0 || i.length > Nn
    ? null
    : {
        content: e,
        endOffset: t,
        instruction: a,
        selectedText: i,
        startOffset: r,
      };
}
async function An({ filePath: e, hostId: t, request: n, signal: r }) {
  let {
      content: i,
      endOffset: a,
      instruction: o,
      selectedText: s,
      startOffset: l,
    } = n,
    u = c(e),
    d = (0, jn.default)(l - (Pn - s.length) / 2, 0, Math.max(0, i.length - Pn)),
    f = await L({
      hostId: t === `durable` ? null : t,
      cwd:
        t !== `durable` && Pe(u)
          ? (we(u) || Se(u) ? Mn.default.win32 : Mn.default.posix).dirname(u)
          : null,
      instructions: Fn,
      input: `File: ${e}\n\nInstruction:\n${o}\n\n<selected_text>\n${s}\n</selected_text>\n\n<document_context>\n${i.slice(d, d + Pn)}\n</document_context>`,
      preserveOutputWhitespace: !0,
      signal: r,
      threadSource: `inline_edit`,
    }).catch(() => null);
  if (r.aborted || f == null || f === s || f.length > Nn) return null;
  let p = `${i.slice(0, l)}${f}${i.slice(a)}`;
  return new Blob([p]).size > 10485760
    ? null
    : { newContent: p, replacementText: f };
}
var jn, Mn, Nn, Pn, Fn;
function In() {
  return (In = e(() => {
    ((jn = t(oe(), 1)),
      (Mn = t(ke(), 1)),
      F(),
      On(),
      d(),
      Je(),
      (Nn = 32768),
      (Pn = 131072),
      (Fn = `Rewrite only the selected text according to the user's instruction. Use the provided document excerpt only as context. Preserve the file's language, style, indentation, and line endings. Return only the replacement text, without Markdown fences or an explanation.`));
  }))();
}
var Ln, Rn, zn, Bn, Vn;
function Hn() {
  return (Hn = e(() => {
    (F(),
      In(),
      On(),
      ht(),
      (Ln = {
        externalReview: null,
        file: null,
        fileRevision: 0,
        hasLoadError: !1,
        isReadOnly: !1,
        isSelectionEditPending: !1,
        selectionReview: null,
      }),
      (Rn = 20971520),
      (zn = 3e3),
      (Bn = 550),
      (Vn = class {
        options;
        abortController = new AbortController();
        autosaveTimeoutId = null;
        baseMtimeMs = null;
        diskReadRevision = 0;
        externalSyncRevision = 0;
        hasPendingExternalChange = !1;
        isClosing = !1;
        lastDraft;
        lastReportedUnsavedChanges = null;
        pendingEditorChange = null;
        pendingEditorChangeTimeoutId = null;
        maySaveReadOnlyReviewResolution = !1;
        reviewDiskSnapshot = null;
        savedContent = null;
        savePromise = null;
        selectionEdit = null;
        state = Ln;
        constructor(e) {
          ((this.options = e), (this.lastDraft = e.initialDraft));
        }
        getSavedContent() {
          return this.savedContent;
        }
        async start() {
          let e;
          try {
            e = await this.readFile();
          } catch {
            this.isClosing || this.failLoad();
            return;
          }
          if (this.isClosing) return;
          let t = this.options.initialDraft,
            n = t?.content ?? e.content,
            r = t == null ? e.sizeBytes : new Blob([n]).size;
          if (
            r > 20971520 ||
            (t != null && new Blob([t.savedContent]).size > 20971520)
          ) {
            this.failLoad();
            return;
          }
          ((this.savedContent = t?.savedContent ?? e.content),
            (this.baseMtimeMs = e.mtimeMs),
            (this.state = {
              ...Ln,
              file: this.createFile(n),
              isReadOnly: r > X,
            }),
            e.content !== this.savedContent && this.applyDiskSnapshot(e),
            this.emitState(),
            this.options.onLoad?.(),
            this.scheduleAutosave(),
            this.hasPendingExternalChange && (await this.syncExternalChange()));
        }
        dispose({ discardUnsavedChanges: e = !1 } = {}) {
          if (!this.isClosing) {
            if (
              ((this.isClosing = !0),
              this.cancelSelectionEdit(),
              this.clearAutosaveTimeout(),
              e)
            ) {
              (this.abortController.abort(),
                this.clearPendingEditorChange(),
                (this.lastDraft = null),
                this.options.onDraftChange(null));
              return;
            }
            this.saveUntilClean().then(() => {
              (this.emitDraft(),
                this.clearAutosaveTimeout(),
                this.abortController.abort());
            });
          }
        }
        updateContent(e) {
          let t = this.state.file;
          t == null ||
            this.abortController.signal.aborted ||
            this.state.isReadOnly ||
            (this.clearPendingEditorChange(),
            e !== t.contents &&
              (this.cancelSelectionEdit(),
              (t.contents = e),
              (this.maySaveReadOnlyReviewResolution = !1),
              this.options.onEdit?.()),
            this.syncPendingExternalChange(),
            this.isClosing || this.scheduleAutosave(),
            this.emitState());
        }
        completeEdit(e) {
          return this.abortController.signal.aborted
            ? `reject`
            : (this.updateContent(e.contents),
              (e.cacheKey = crypto.randomUUID()),
              `accept`);
        }
        markPotentiallyDirty() {
          this.isClosing ||
            this.state.isReadOnly ||
            (this.clearAutosaveTimeout(),
            this.reportUnsavedChanges(!0),
            this.clearPendingEditorChange(),
            (this.pendingEditorChange = k()),
            (this.pendingEditorChangeTimeoutId = setTimeout(() => {
              (this.clearPendingEditorChange(),
                this.emitState(),
                this.syncPendingExternalChange(),
                this.isClosing || this.scheduleAutosave());
            }, Bn)));
        }
        async requestSelectionEdit({
          content: e,
          endOffset: t,
          instruction: n,
          startOffset: r,
        }) {
          if (
            (this.updateContent(e),
            this.state.file?.contents !== e ||
              this.reviewDiskSnapshot != null ||
              this.isClosing ||
              this.state.isReadOnly)
          )
            return `failed`;
          let i = kn({
            content: e,
            endOffset: t,
            instruction: n,
            startOffset: r,
          });
          if (i == null) return `failed`;
          this.cancelSelectionEdit();
          let a = new AbortController();
          ((this.selectionEdit = { abortController: a, kind: `pending` }),
            this.emitState());
          let o = await An({
            filePath: this.options.filePath,
            hostId:
              this.options.cloudFileAccess?.requestClient.hostId ??
              this.options.hostId,
            request: i,
            signal: a.signal,
          });
          return a.signal.aborted
            ? `canceled`
            : ((this.selectionEdit = null),
              o == null
                ? (this.emitState(), `failed`)
                : ((this.selectionEdit = {
                    kind: `review`,
                    ...o,
                    oldContent: e,
                  }),
                  this.emitState(),
                  `created`));
        }
        async syncExternalChange() {
          if (this.isClosing) return;
          if (this.savedContent == null || this.pendingEditorChange != null) {
            this.hasPendingExternalChange = !0;
            return;
          }
          this.hasPendingExternalChange = !1;
          let e = ++this.externalSyncRevision,
            t = ++this.diskReadRevision,
            n = await this.readFile().catch(() => null);
          if (!(this.isClosing || this.abortController.signal.aborted)) {
            if (this.pendingEditorChange != null) {
              this.hasPendingExternalChange = !0;
              return;
            }
            if (e === this.externalSyncRevision) {
              if (t !== this.diskReadRevision) return this.syncExternalChange();
              if (n == null) {
                this.options.onLoadError();
                return;
              }
              (this.applyDiskSnapshot(n), this.emitState());
            }
          }
        }
        resolveExternalChange(e) {
          let t = this.state.file?.contents,
            n = this.getDocument();
          if (t == null || n == null || this.isClosing) return !1;
          let r = Dn({ action: e, content: t, document: n });
          if (r == null) return !1;
          let i = this.isContentReadOnly(r.content, t);
          ((this.savedContent = r.document.baseContent),
            (this.baseMtimeMs = this.reviewDiskSnapshot?.mtimeMs ?? null),
            (this.reviewDiskSnapshot = null),
            (this.maySaveReadOnlyReviewResolution =
              i && r.content !== r.document.baseContent));
          let a = r.content !== t;
          return (
            a && this.replaceFile(r.content),
            (this.state = { ...this.state, isReadOnly: i }),
            this.emitState(),
            this.scheduleAutosave(),
            a
          );
        }
        resolveSelectionEdit(e) {
          let t = this.selectionEdit;
          if (
            t?.kind !== `review` ||
            this.isClosing ||
            this.state.file?.contents !== t.oldContent
          )
            return null;
          switch (((this.selectionEdit = null), this.emitState(), e)) {
            case `accept`:
              return t.replacementText;
            case `edit`:
            case `reject`:
              return null;
          }
        }
        async saveUntilClean() {
          await this.waitForPendingEditorChange();
          let e = await this.save();
          return e && this.hasUnsavedChanges ? this.saveUntilClean() : e;
        }
        async save() {
          let e = this.state.file?.contents,
            t = this.savedContent;
          if (
            e == null ||
            t == null ||
            this.reviewDiskSnapshot != null ||
            (this.state.isReadOnly &&
              e !== t &&
              !this.maySaveReadOnlyReviewResolution)
          )
            return !1;
          if ((this.clearAutosaveTimeout(), this.savePromise != null))
            return (await this.savePromise) ? this.save() : !1;
          if (e === t) return (this.emitState(), !0);
          let n = mt({
            cloudFileAccess: this.options.cloudFileAccess,
            content: e,
            expectedMtimeMs: this.baseMtimeMs,
            filePath: this.options.filePath,
            hostId: this.options.hostId,
          })
            .then(async (n) => {
              if (this.abortController.signal.aborted) return !1;
              if ((++this.diskReadRevision, n.outcome === `saved`))
                return this.savedContent !== t ||
                  this.reviewDiskSnapshot != null
                  ? (await this.syncExternalChange(), this.savedContent === e)
                  : ((this.savedContent = e),
                    (this.baseMtimeMs = n.mtimeMs),
                    (this.maySaveReadOnlyReviewResolution = !1),
                    (this.reviewDiskSnapshot = null),
                    !0);
              let r = ++this.diskReadRevision,
                i;
              try {
                i = await this.readFile();
              } catch (e) {
                if (r === this.diskReadRevision) throw e;
                return !1;
              }
              return this.abortController.signal.aborted ||
                r !== this.diskReadRevision
                ? !1
                : i.content === e
                  ? ((this.savedContent = e),
                    (this.baseMtimeMs = i.mtimeMs),
                    (this.maySaveReadOnlyReviewResolution = !1),
                    (this.reviewDiskSnapshot = null),
                    !0)
                  : (this.applyDiskSnapshot(i), !1);
            })
            .catch(
              () => (
                !this.isClosing &&
                  !this.abortController.signal.aborted &&
                  this.options.onSaveError(),
                !1
              ),
            );
          ((this.savePromise = n), this.emitState());
          let r = await n;
          return (
            this.savePromise === n && (this.savePromise = null),
            this.emitState(),
            r && this.hasUnsavedChanges && this.scheduleAutosave(),
            r
          );
        }
        readFile() {
          return gt({
            cloudFileAccess: this.options.cloudFileAccess,
            filePath: this.options.filePath,
            hostId: this.options.hostId,
            maximumSizeBytes: Rn,
            requireTextContent: !0,
            signal: this.abortController.signal,
          });
        }
        applyDiskSnapshot(e) {
          let t = this.state.file?.contents,
            n = this.getDocument();
          if (t == null || n == null) return;
          if (
            this.options.reloadCleanExternalChanges &&
            n.kind === `ready` &&
            t === n.baseContent &&
            e.content !== t
          ) {
            (this.cancelSelectionEdit(),
              (this.savedContent = e.content),
              (this.baseMtimeMs = e.mtimeMs),
              (this.reviewDiskSnapshot = null),
              this.replaceFile(e.content),
              (this.state = { ...this.state, isReadOnly: e.sizeBytes > X }));
            return;
          }
          let r = Tn({ document: n, diskContent: e.content, localContent: t });
          ((this.maySaveReadOnlyReviewResolution = !1),
            r.kind === `conflict`
              ? (this.cancelSelectionEdit(),
                this.options.onExternalConflict(),
                (this.reviewDiskSnapshot = e))
              : ((this.savedContent = r.baseContent),
                (this.baseMtimeMs = e.mtimeMs),
                (this.reviewDiskSnapshot = null),
                t === e.content &&
                  (this.state = {
                    ...this.state,
                    isReadOnly: e.sizeBytes > X,
                  })),
            this.scheduleAutosave());
        }
        emitState() {
          if (
            (this.reportUnsavedChanges(
              this.hasUnsavedChanges || this.savePromise != null,
            ),
            this.isClosing)
          ) {
            this.emitDraft();
            return;
          }
          let e = this.state.file?.contents,
            t = this.getDocument(),
            n = e == null || t == null ? null : En(t, e);
          (this.emitDraft(),
            this.options.onStateChange({
              ...this.state,
              externalReview:
                n == null || e == null
                  ? null
                  : {
                      isReadOnly: this.isContentReadOnly(n.newContent, e),
                      newFile: this.createFile(n.newContent),
                      oldFile: this.createFile(n.oldContent),
                    },
              isSelectionEditPending: this.selectionEdit?.kind === `pending`,
              selectionReview:
                this.selectionEdit?.kind === `review`
                  ? {
                      isReadOnly: !1,
                      newFile: this.createFile(this.selectionEdit.newContent),
                      oldFile: this.createFile(this.selectionEdit.oldContent),
                    }
                  : null,
            }));
        }
        failLoad() {
          (this.options.onLoadError(),
            (this.state = { ...this.state, hasLoadError: !0 }),
            this.emitState());
        }
        reportUnsavedChanges(e) {
          e !== this.lastReportedUnsavedChanges &&
            ((this.lastReportedUnsavedChanges = e),
            this.options.onUnsavedChangesChange(e));
        }
        emitDraft() {
          if (this.abortController.signal.aborted) return;
          let e = this.state.file,
            t = this.savedContent;
          if (e == null || t == null) return;
          let n =
            this.reviewDiskSnapshot != null || e.contents !== t
              ? { content: e.contents, savedContent: t }
              : null;
          (n?.content !== this.lastDraft?.content ||
            n?.savedContent !== this.lastDraft?.savedContent) &&
            ((this.lastDraft = n), this.options.onDraftChange(n));
        }
        replaceFile(e) {
          this.state = {
            ...this.state,
            file: this.createFile(e),
            fileRevision: this.state.fileRevision + 1,
          };
        }
        createFile(e) {
          return {
            cacheKey: `${this.options.hostId}:${this.options.filePath}:${e.length}:${o(e)}`,
            contents: e,
            lang: this.options.language,
            name: this.options.filePath,
          };
        }
        scheduleAutosave() {
          (this.clearAutosaveTimeout(),
            !(
              !this.hasUnsavedChanges ||
              this.savedContent == null ||
              this.reviewDiskSnapshot != null ||
              (this.state.isReadOnly && !this.maySaveReadOnlyReviewResolution)
            ) &&
              (this.autosaveTimeoutId = setTimeout(() => {
                ((this.autosaveTimeoutId = null), this.save());
              }, zn)));
        }
        clearAutosaveTimeout() {
          this.autosaveTimeoutId != null &&
            (clearTimeout(this.autosaveTimeoutId),
            (this.autosaveTimeoutId = null));
        }
        clearPendingEditorChange() {
          (this.pendingEditorChangeTimeoutId != null &&
            (clearTimeout(this.pendingEditorChangeTimeoutId),
            (this.pendingEditorChangeTimeoutId = null)),
            this.pendingEditorChange?.resolve(void 0),
            (this.pendingEditorChange = null));
        }
        syncPendingExternalChange() {
          this.hasPendingExternalChange &&
            ((this.hasPendingExternalChange = !1), this.syncExternalChange());
        }
        cancelSelectionEdit() {
          (this.selectionEdit?.kind === `pending` &&
            this.selectionEdit.abortController.abort(),
            (this.selectionEdit = null));
        }
        async waitForPendingEditorChange() {
          for (; this.pendingEditorChange != null; )
            await this.pendingEditorChange.promise;
        }
        get hasUnsavedChanges() {
          return this.pendingEditorChange == null
            ? this.state.file != null && this.savedContent != null
              ? this.reviewDiskSnapshot != null ||
                this.state.file.contents !== this.savedContent
              : this.options.initialDraft != null &&
                this.options.initialDraft.content !==
                  this.options.initialDraft.savedContent
            : !0;
        }
        isContentReadOnly(e, t) {
          return e === t
            ? this.state.isReadOnly
            : e === this.reviewDiskSnapshot?.content
              ? this.reviewDiskSnapshot.sizeBytes > X
              : new Blob([e]).size > X;
        }
        getDocument() {
          return this.savedContent == null
            ? null
            : this.reviewDiskSnapshot == null
              ? wn(this.savedContent)
              : {
                  baseContent: this.savedContent,
                  diskContent: this.reviewDiskSnapshot.content,
                  kind: `conflict`,
                };
        }
      }));
  }))();
}
function Un() {
  return new Jn();
}
function Wn(e) {
  switch (e) {
    case -1:
      return `backward`;
    case 0:
      return `none`;
    case 1:
      return `forward`;
  }
}
var Gn, Kn, qn, Jn;
function Yn() {
  return (Yn = e(() => {
    (I(),
      (Gn = ue()),
      y(),
      V(),
      (Kn = be()),
      (qn = 8),
      (Jn = class {
        events = null;
        selectionEdit = null;
        selectionEditMarker = null;
        selectionEditResume = null;
        toolbar = null;
        selectionState = `dismissed`;
        stopPositioning = null;
        surface = null;
        attach = (e) => {
          if ((this.detach(), e == null)) return;
          ((this.surface = e), (this.selectionState = `tracking`));
          let t = new AbortController();
          this.events = t;
          let n = { capture: !0, signal: t.signal },
            r = (e) => {
              let t = e.composedPath()[0];
              return (
                t instanceof HTMLElement &&
                t.closest(`[data-search-panel]`) != null
              );
            };
          return (
            e.addEventListener(
              `keydown`,
              (e) => {
                if (r(e)) return;
                let t = [`Alt`, `Control`, `Meta`, `Shift`].includes(e.key),
                  n =
                    (e.metaKey || e.ctrlKey) &&
                    [`c`, `v`].includes(e.key.toLowerCase());
                if (t || n) {
                  this.toolbar?.widget.toggleAttribute(`hidden`, !0);
                  return;
                }
                this.dismiss();
              },
              n,
            ),
            e.addEventListener(
              `keyup`,
              (e) => {
                r(e) || this.openSelectionAction();
              },
              n,
            ),
            document.addEventListener(`pointercancel`, this.dismiss, n),
            document.addEventListener(`pointerdown`, this.onPointerDown, n),
            document.addEventListener(`selectionchange`, this.syncSelection, n),
            document.addEventListener(`pointerup`, this.onPointerUp, {
              signal: t.signal,
            }),
            this.selectionEditResume != null &&
              requestAnimationFrame(() => {
                this.events === t &&
                  this.selectionEditResume != null &&
                  this.surface === e &&
                  this.openSelectionAction();
              }),
            () => {
              this.surface === e && this.detach();
            }
          );
        };
        render({
          context: e,
          intl: t,
          onAddSelectedTextToChat: n,
          onCommentSelectedRange: r,
          onClearEditorSelection: i,
          onEditSelectedText: a,
        }) {
          let o = e.getSelectionText(),
            s = document.createElement(`span`);
          s.hidden = !0;
          let c = this.surface?.parentElement;
          if (o.trim().length === 0 || c == null)
            return (this.removeToolbar(), queueMicrotask(e.close), s);
          let u = () => ({
              start: { ...e.selection.start },
              end: { ...e.selection.end },
            }),
            d = this.surface?.ownerDocument.getSelection();
          this.removeToolbar();
          let f = document.createElement(`div`);
          ((f.dataset.pierreSelectionActions = ``),
            (f.className = `pointer-events-none absolute z-20 max-w-[calc(100%_-_1rem)]`),
            (f.style.visibility = `hidden`),
            c.append(f));
          let p = (0, Gn.createRoot)(f);
          ((this.toolbar = {
            closeSelectionAction: e.close,
            domRange: d?.rangeCount ? d.getRangeAt(0).cloneRange() : null,
            onClearEditorSelection: i,
            root: p,
            widget: f,
          }),
            (this.selectionState = `tracking`));
          let m = this.selectionEditResume;
          ((this.selectionEditResume = null),
            p.render(
              (0, Kn.jsx)(We, {
                value: t,
                children: (0, Kn.jsx)(ft, {
                  selectedText: o,
                  onAddSelectedText:
                    n == null
                      ? void 0
                      : () => {
                          let t = e.getSelectionText(),
                            r = u();
                          (this.dismiss(), n(t, r));
                        },
                  onCommentSelectedText:
                    r == null
                      ? void 0
                      : () => {
                          let e = u();
                          (this.dismiss(), r(e));
                        },
                  onEditSelectedText: async (n) => {
                    let r =
                        m?.mode === `edit` && this.selectionEdit != null
                          ? this.selectionEdit
                          : null,
                      i = r?.context ?? e,
                      o = r?.range ?? u(),
                      s = i.textDocument.getText(),
                      c = { context: i, instruction: n, range: o };
                    ((this.selectionEdit = c),
                      (this.selectionEditMarker = {
                        ...o,
                        message: t.formatMessage({
                          id: `pierreFileEditor.selectionEditPending`,
                          defaultMessage: `Edit in progress`,
                          description: `Status shown for a selected range while a model edit is being generated`,
                        }),
                        severity: `hint`,
                      }));
                    let l = a({
                        content: s,
                        endOffset: i.textDocument.offsetAt(o.end),
                        instruction: n,
                        startOffset: i.textDocument.offsetAt(o.start),
                      }),
                      d = this.surface?.ownerDocument.getSelection(),
                      f = this.toolbar?.domRange;
                    d != null &&
                      f != null &&
                      (d.removeAllRanges(), d.addRange(f));
                    let p = await l;
                    if (this.selectionEdit !== c) return `handled`;
                    switch (p) {
                      case `canceled`:
                        return (
                          (this.selectionEdit = null),
                          this.dismiss(),
                          `handled`
                        );
                      case `created`:
                        return (this.dismiss(), `handled`);
                      case `failed`:
                        return ((this.selectionEdit = null), `retry`);
                    }
                  },
                  resume: m,
                }),
              }),
            ));
          let h = this.getEditorRoot()?.querySelector(`[data-selection-range]`);
          if (h != null) {
            let e = {
              contextElement: h,
              getBoundingClientRect: () => this.getSelectionRect(f),
            };
            this.stopPositioning = l(
              e,
              f,
              () => {
                this.position(e, f);
              },
              { animationFrame: !0 },
            );
          }
          return s;
        }
        syncSelectionEditMarker(e, t) {
          let n = this.selectionEditMarker;
          n != null &&
            (e.setMarkers(t ? [n] : []),
            t || (this.selectionEditMarker = null));
        }
        resolveSelectionEdit(e, t, n) {
          let r = this.selectionEdit;
          if (t === `accept`) {
            if (n == null) return (this.cancelSelectionEdit(), !0);
            if (r == null) return !1;
            this.selectionEdit = null;
            let t = r.context.textDocument.offsetAt(r.range.start);
            r.context.applyEdits([{ newText: n, range: r.range }]);
            let i = r.context.textDocument.positionAt(t + n.length);
            return (
              r.context.textDocument.setLastUndoSelectionsAfter([
                { direction: 0, end: i, start: i },
              ]),
              e.setSelections([{ direction: `none`, end: i, start: i }]),
              !0
            );
          }
          return (
            r != null &&
            (t === `reject` && (this.selectionEdit = null),
            this.dismiss(),
            (this.selectionEditResume =
              t === `edit`
                ? { instruction: r.instruction, mode: `edit` }
                : { mode: `actions-focused` }),
            e.setSelections([
              {
                direction: Wn(r.context.selection.direction),
                end: r.range.end,
                start: r.range.start,
              },
            ]),
            !0)
          );
        }
        cancelSelectionEdit() {
          ((this.selectionEdit = null),
            (this.selectionEditResume = null),
            this.dismiss());
        }
        dismiss = () => {
          this.selectionState = `dismissed`;
          let e = this.toolbar?.closeSelectionAction;
          (this.removeToolbar(), e?.());
        };
        removeToolbar() {
          (this.stopPositioning?.(), (this.stopPositioning = null));
          let e = this.toolbar;
          ((this.toolbar = null),
            e != null &&
              (e.widget.remove(), queueMicrotask(() => e.root.unmount())));
        }
        detach() {
          (this.events?.abort(),
            (this.events = null),
            (this.surface = null),
            this.dismiss());
        }
        onPointerDown = (e) => {
          let t = e.composedPath();
          if (!(this.toolbar != null && t.includes(this.toolbar.widget))) {
            if (this.surface != null && t.includes(this.surface)) {
              if (
                t.some(
                  (e) =>
                    e instanceof HTMLElement &&
                    e.hasAttribute(`data-pierre-editor-annotation`),
                )
              ) {
                (this.toolbar?.onClearEditorSelection?.(), this.dismiss());
                return;
              }
              (this.toolbar?.widget.toggleAttribute(`hidden`, !0),
                (this.selectionState = `dragging`));
              return;
            }
            (this.toolbar?.onClearEditorSelection?.(), this.dismiss());
          }
        };
        syncSelection = () => {
          let e = this.surface;
          this.selectionState === `tracking` &&
            e != null &&
            queueMicrotask(() => {
              if (
                this.selectionState !== `tracking` ||
                this.surface !== e ||
                (
                  this.getEditorRoot()?.activeElement ??
                  e.ownerDocument.activeElement
                )?.closest(`[data-search-panel]`) != null
              )
                return;
              let t = e.ownerDocument.getSelection(),
                n = t?.rangeCount ? t.getRangeAt(0) : null,
                r = this.toolbar?.domRange;
              this.toolbar?.widget.contains(e.ownerDocument.activeElement) ||
                ((n == null ||
                  r == null ||
                  r.startContainer !== n.startContainer ||
                  r.startOffset !== n.startOffset ||
                  r.endContainer !== n.endContainer ||
                  r.endOffset !== n.endOffset) &&
                  (n != null &&
                  e.matches(`:focus-within`) &&
                  this.getEditorRoot()?.querySelector(
                    `[data-selection-range]`,
                  ) != null
                    ? this.openSelectionAction()
                    : (e.ownerDocument.activeElement?.closest(
                        `[data-codex-composer-root]`,
                      ) != null && this.toolbar?.onClearEditorSelection?.(),
                      this.dismiss(),
                      (this.selectionState = `tracking`))));
            });
        };
        onPointerUp = (e) => {
          if (
            this.selectionState !== `dragging` ||
            ((this.selectionState = `tracking`), e.pointerType !== `mouse`)
          )
            return;
          let t = this.events;
          requestAnimationFrame(() => {
            this.events === t &&
              this.selectionState === `tracking` &&
              this.openSelectionAction(!0);
          });
        };
        openSelectionAction(e = !1) {
          (e &&
            this.getEditorRoot()?.querySelector(`[data-selection-range]`) ==
              null) ||
            this.toolbar?.widget.toggleAttribute(`hidden`, !1);
        }
        getEditorRoot() {
          return (
            this.surface?.querySelector(`diffs-container`)?.shadowRoot ?? null
          );
        }
        getSelectionRect(e) {
          let t = this.surface,
            n = this.getEditorRoot(),
            r = n?.querySelector(`[data-content]`);
          if (t == null || n == null || r == null) return new DOMRect();
          let i = Array.from(
            n.querySelectorAll(`[data-selection-range]`),
            (e) => e.getBoundingClientRect(),
          );
          if (i.length === 0) return new DOMRect();
          let a = Math.min(...i.map((e) => e.top)),
            o = Math.max(...i.map((e) => e.bottom)),
            s = Math.max(
              t.getBoundingClientRect().left + qn,
              r.getBoundingClientRect().left,
            );
          return new DOMRect(s, a, e.getBoundingClientRect().width, o - a);
        }
        async position(e, t) {
          let n = this.surface;
          if (n == null || e.getBoundingClientRect().height === 0) {
            t.style.visibility = `hidden`;
            return;
          }
          let r = { boundary: n, padding: qn },
            {
              x: i,
              y: a,
              middlewareData: o,
            } = await Re(e, t, { middleware: [Ve(4), Ce(r), ge(r), me(r)] });
          this.toolbar?.widget === t &&
            Object.assign(t.style, {
              left: `${i}px`,
              top: `${a}px`,
              visibility: o.hide?.referenceHidden ? `hidden` : `visible`,
            });
        }
      }));
  }))();
}
function Xn(e, t) {
  e.logProductEvent(ye, { fileExtension: Qn(t) });
}
function Zn(e, { hostId: t, path: r }) {
  let i = tr.get(e);
  i ?? ((i = new Map()), tr.set(e, i));
  let a = `${t}\0${r}`,
    o = i.get(a);
  (o != null && clearTimeout(o),
    i.set(
      a,
      setTimeout(() => {
        (i.delete(a), e.logProductEvent(n, { fileExtension: Qn(r) }));
      }, $n),
    ));
}
function Qn(e) {
  let t = M(e);
  return t == null ? `none` : er.has(t) ? t : `other`;
}
var $n, er, tr;
function nr() {
  return (nr = e(() => {
    (v(),
      pe(),
      ($n = 2e3),
      (er = new Set(
        `bash.bat.bazel.bzl.c.c++.c++m.cc.cjs.cmd.cpp.cs.css.csx.cts.go.gql.graphql.h.h++.hh.hpp.htm.html.hxx.ini.java.js.json.json5.jsonc.jsonl.jsx.kt.kts.less.lua.markdown.md.mdx.mjs.mts.ndjson.php.php4.php5.phtml.pl.ps1.psd1.psm1.py.pyi.pyw.r.rb.rs.sass.scss.sh.sql.swift.tex.toml.ts.tsx.txt.vue.webmanifest.xhtml.xml.yaml.yml.zsh`.split(
          `.`,
        ),
      )),
      (tr = new WeakMap()));
  }))();
}
function rr(e) {
  let t = (0, or.c)(22),
    n;
  t[0] !== e.filePath || t[1] !== e.headerActions || t[2] !== e.hostId
    ? ((n =
        e.headerActions ??
        (0, Q.jsx)(At, {
          hostId: e.hostId,
          path: e.filePath,
          showLabel: !0,
          variant: `viewer`,
        })),
      (t[0] = e.filePath),
      (t[1] = e.headerActions),
      (t[2] = e.hostId),
      (t[3] = n))
    : (n = t[3]);
  let r;
  t[4] !== e.cwd ||
  t[5] !== e.filePath ||
  t[6] !== e.hostId ||
  t[7] !== e.onSelectFile ||
  t[8] !== e.workspaceRoot ||
  t[9] !== n
    ? ((r = (0, Q.jsx)(qt, {
        cwd: e.cwd,
        hostId: e.hostId,
        onSelectFile: e.onSelectFile,
        path: e.filePath,
        trailingContent: n,
        workspaceRoot: e.workspaceRoot,
      })),
      (t[4] = e.cwd),
      (t[5] = e.filePath),
      (t[6] = e.hostId),
      (t[7] = e.onSelectFile),
      (t[8] = e.workspaceRoot),
      (t[9] = n),
      (t[10] = r))
    : (r = t[10]);
  let i = r,
    a;
  t[11] === e
    ? (a = t[12])
    : ((a = (0, Q.jsx)(
        ir,
        { ...e },
        JSON.stringify([e.tabId, e.hostId, e.filePath, e.language]),
      )),
      (t[11] = e),
      (t[12] = a));
  let o;
  t[13] !== e.sidePane || t[14] !== a
    ? ((o = (0, Q.jsxs)(`div`, {
        className: `flex h-full min-h-0 flex-1`,
        children: [a, e.sidePane],
      })),
      (t[13] = e.sidePane),
      (t[14] = a),
      (t[15] = o))
    : (o = t[15]);
  let s = o,
    c;
  t[16] !== s || t[17] !== i || t[18] !== e.renderSlots
    ? ((c =
        e.renderSlots == null
          ? (0, Q.jsxs)(Q.Fragment, { children: [i, s] })
          : e.renderSlots({
              headerRows: [
                { id: `file-navigation`, height: `content`, content: i },
              ],
              content: s,
            })),
      (t[16] = s),
      (t[17] = i),
      (t[18] = e.renderSlots),
      (t[19] = c))
    : (c = t[19]);
  let l;
  return (
    t[20] === c
      ? (l = t[21])
      : ((l = (0, Q.jsx)(`div`, {
          className: `flex h-full min-h-0 flex-col`,
          children: c,
        })),
        (t[20] = c),
        (t[21] = l)),
    l
  );
}
function ir({
  column: e,
  commentProps: t,
  contentActions: n,
  renderContent: i,
  reloadCleanExternalChanges: a,
  conversationId: o,
  cwd: s,
  filePath: c,
  hostId: l,
  initialDraft: d,
  initialCommentRange: p,
  initialScrollTop: m,
  isActive: h = !0,
  language: g,
  line: _,
  onAddSelectedTextToChat: te,
  onDiscardChange: ne = $,
  onDraftChange: v = $,
  onLoadError: y,
  onLineRevealHandled: b,
  onOpenLocation: x,
  panelId: ie,
  onSaveChange: S = $,
  onSaveError: C,
  onScrollChange: w,
  onScrollFlushChange: D = $,
  onUnsavedChangesChange: O = $,
  workspaceRoot: k,
  workspaceRoots: oe,
  vim: se,
}) {
  let A = je(u),
    le = ze(et),
    j = oe ?? le,
    ue = de($e, l),
    fe = ae(st),
    pe = ze(at),
    me = fe && pe,
    he = de(_t, l === `durable` ? Oe(A.value) : null);
  De(Be.codeFontSize);
  let ge = lt(),
    _e = ct(ge),
    ve = T(),
    ye = De(Be.lightCodeThemeId),
    be = De(Be.darkCodeThemeId),
    xe = De(Be.codeFontSize),
    Se = Math.round(xe * ur),
    M = (0, Z.useRef)(null),
    Ce = (0, Z.useRef)(null),
    Ee = (0, Z.useRef)(!1),
    ke = (0, Z.useRef)(null),
    Me = (0, Z.useRef)(null),
    P = (0, Z.useRef)(null),
    Le = (0, Z.useRef)(m),
    F = (0, Z.useRef)(m == null),
    I = (0, Z.useRef)(null),
    Re = (0, Z.useRef)(0),
    Ve = (0, Z.useRef)(null),
    He = (0, Z.useRef)(0),
    Ue = (0, Z.useRef)(_),
    We = (0, Z.useRef)(m ?? 0),
    Ge = (0, Z.useRef)(null),
    L = (0, Z.useRef)(null),
    Ke = (0, Z.useRef)(null),
    qe = (0, Z.useRef)(d),
    Je = (0, Z.useRef)(null),
    Ye = (0, Z.useRef)(!1),
    Xe = (0, Z.useRef)(null),
    R = (0, Z.useRef)(null),
    z = (0, Z.useRef)(null),
    [B, tt] = (0, Z.useState)(Ln),
    [nt, rt] = (0, Z.useState)({
      canRedo: !1,
      canUndo: !1,
      fileRevision: Ln.fileRevision,
    }),
    it,
    [V] = (0, Z.useState)(() => Un()),
    {
      annotations: dt,
      annotationKeys: ft,
      addDraftComment: pt,
      renderCommentAnnotation: mt,
    } = Pt({
      cwd: s == null ? null : Ae(s),
      diffPath: c,
      workspaceRoot: k ?? Fe({ cwd: s, path: c, workspaceRoots: j }),
      conversationId: o,
      enableComments: !1,
      ...t,
    }),
    ht = (0, Z.useMemo)(() => Mt(dt), [dt]),
    gt = (0, Z.useRef)(null);
  (0, Z.useEffect)(() => {
    if (p == null || gt.current === p) return;
    gt.current = p;
    let { lineNumber: e, startLine: t } = vn(p);
    ft.has(It(`additions`, e)) ||
      pt({ side: `additions`, lineNumber: e, startLine: t });
  }, [pt, ft, p]);
  function H(e) {
    return (0, Q.jsx)(`div`, {
      className: `select-text`,
      "data-pierre-editor-annotation": !0,
      children: mt(Nt(e)),
    });
  }
  let vt = () => {
      A.get(ce).danger(
        ve.formatMessage({
          id: `pierreFileEditor.selectionEditError`,
          defaultMessage: `Could not edit selection`,
          description: `Toast shown when a model could not generate an edit for selected text`,
        }),
        { errorAnalytics: { toastId: `pierreFileEditor.selectionEditError` } },
      );
    },
    yt = N((e, t, n) => {
      (z.current?.updateContent(e.contents),
        rt({ canRedo: t, canUndo: n, fileRevision: B.fileRevision }));
    }),
    U = N(() => {
      let e = M.current?.getEditor(c);
      return e?.type === `file` && e.getEditState() != null ? e : void 0;
    }),
    St = N((e) =>
      V.render({
        context: e,
        intl: ve,
        onAddSelectedTextToChat: te,
        onCommentSelectedRange:
          t?.enableComments === !0
            ? (e) => {
                let { lineNumber: t, startLine: n } = vn(e);
                ft.has(It(`additions`, t)) ||
                  (U()?.setSelections([]),
                  pt({ side: `additions`, lineNumber: t, startLine: n }));
              }
            : void 0,
        onClearEditorSelection: () => U()?.setSelections([]),
        onEditSelectedText: async (e) => {
          let t = z.current;
          if (t == null) return `failed`;
          let n = await t.requestSelectionEdit(e);
          return (n === `failed` && vt(), n);
        },
      }),
    ),
    Ct = (0, Z.useRef)(B.fileRevision),
    wt =
      B.file == null
        ? null
        : {
            annotations: ht,
            edit: !B.isReadOnly,
            file: { ...B.file },
            id: c,
            type: `file`,
          },
    Tt = (0, Z.useEffectEvent)(() => {
      let e = M.current;
      if (e == null || wt == null) return;
      let t = e.getItem(c);
      (e.updateItem({
        ...wt,
        file:
          Ct.current === B.fileRevision && t?.type === `file`
            ? t.file
            : wt.file,
        version: (t?.version ?? 0) + 1,
      }),
        (Ct.current = B.fileRevision));
    });
  (0, Z.useLayoutEffect)(() => {
    Tt();
  }, [B.fileRevision, B.isReadOnly, ht]);
  let Et =
      s == null && k == null && !Pe(c)
        ? null
        : E(s ?? k ?? ``, c, we(s ?? k ?? c) || we(c)),
    Dt = Et == null ? null : sr.default.posix.dirname(Et),
    { data: Ot } = de(gn, {
      enabled:
        me &&
        Dt != null &&
        ue != null &&
        B.file != null &&
        !B.isReadOnly &&
        B.externalReview == null &&
        B.selectionReview == null,
      lookup: Dt == null || ue == null ? null : { cwd: Ae(Dt), hostConfig: ue },
      operationSource: `review_model`,
      path: Et ?? c,
    }),
    kt = me ? Ot : null,
    At = N(() => z.current?.getSavedContent() ?? null),
    [jt] = (0, Z.useState)(
      () => new Sn({ getEditor: U, getSavedContent: At, locale: ve.locale }),
    ),
    Ft = N((e) => !1),
    Rt = N((e) => {
      let t = V.attach(e),
        n = jt.attach(e);
      if (e == null) return;
      let r = ot(e, Ft);
      return () => {
        (r(), n?.(), t?.());
      };
    });
  (0, Z.useLayoutEffect)(() => {
    (jt.setLocale(ve.locale), jt.setBlameResult(kt ?? null));
  }, [jt, kt, ve.locale]);
  let zt = N(v),
    Vt = N(y),
    Ut = N(b ?? $),
    qt = N(() => {
      Zn(A.get(Ne), { hostId: l, path: c });
    }),
    Jt = N(() => {
      Xn(A.get(Ne), c);
    }),
    Yt = N(ne),
    Zt = N(S),
    $t = N(C),
    en = N(w ?? $),
    tn = N(D),
    nn = N((e) => {
      let t = M.current?.getInstance();
      if (t == null) return;
      let n = Math.max(0, t.getScrollHeight() + dr - t.getHeight());
      t.getScrollTop() !== Math.min(Math.max(e, 0), n) &&
        t.scrollTo({ behavior: `instant`, position: e, type: `position` });
    }),
    rn = N(() => {
      if (w == null) return;
      let e = ke.current?.querySelector(
          `[data-inline-file-diff-review-viewport]`,
        ),
        t =
          !F.current && Le.current != null
            ? Le.current
            : (e?.scrollTop ??
              M.current?.getInstance()?.getScrollTop() ??
              We.current);
      en(t);
    }),
    W = N(() => {
      if (F.current || I.current != null) return;
      let e = () => {
        I.current = -1;
        let t = Le.current,
          n = M.current?.getInstance();
        if (t == null || n == null) {
          I.current = null;
          return;
        }
        (nn(t), (Re.current += 1));
        let r = n.getScrollHeight() + dr - n.getHeight();
        Ve.current === r
          ? (He.current += 1)
          : ((Ve.current = r), (He.current = 0));
        let i = Math.min(t, Math.max(r, 0)),
          a = Math.abs(n.getScrollTop() - i) <= 1,
          o = He.current >= pr,
          s = Re.current >= fr;
        if ((B.file != null && a && o) || s) {
          ((F.current = !0), (I.current = null));
          return;
        }
        I.current = requestAnimationFrame(e);
      };
      e();
    }),
    an = N((e) => {
      ((M.current = e), e != null && W());
    }),
    on = N(() => {
      I.current != null &&
        (cancelAnimationFrame(I.current), (I.current = null));
    }),
    G = N(() => {
      ((F.current = !0), on());
    }),
    sn = N(O),
    K = (e) => {
      e.nativeEvent.composedPath().some(ar) &&
        z.current?.markPotentiallyDirty();
    },
    q = (e) => {
      K(e);
    };
  ((0, Z.useEffect)(() => {
    let e = () => t.saveUntilClean(),
      t = new Vn({
        reloadCleanExternalChanges: a,
        cloudFileAccess: he,
        filePath: c,
        hostId: l,
        initialDraft: qe.current ?? null,
        language: g,
        onDraftChange: zt,
        onEdit: qt,
        onExternalConflict: () => V.cancelSelectionEdit(),
        onLoad: Jt,
        onLoadError: Vt,
        onSaveError: $t,
        onStateChange: tt,
        onUnsavedChangesChange: (t) => sn(t, e),
      });
    ((z.current = t),
      Yt(() => t.dispose({ discardUnsavedChanges: !0 })),
      Zt(e));
    let n = () => t.dispose();
    return (
      window.addEventListener(`pagehide`, n),
      t.start(),
      () => {
        (window.removeEventListener(`pagehide`, n), Yt(null), Zt(null), n());
      }
    );
  }, [a, he, c, Yt, zt, Vt, Zt, $t, qt, Jt, sn, l, g, V]),
    (0, Z.useLayoutEffect)(
      () => (
        tn(rn),
        W(),
        () => {
          (rn(), tn(null), on());
        }
      ),
      [on, rn, tn, W],
    ));
  let J = B.selectionReview ?? B.externalReview,
    cn = nt.fileRevision === B.fileRevision,
    un = B.file?.contents ?? null,
    dn = (0, Z.useMemo)(() => {
      let e;
      return () => (un == null ? null : ((e ??= Ht(un)), e));
    }, [un]),
    pn = () => ke.current?.closest(`[role="tabpanel"]`) ?? null,
    Y = N(() => {
      let e = U(),
        t = L.current;
      e != null &&
        t != null &&
        ((L.current = null),
        e.setSelections([
          {
            direction: `none`,
            end: { character: t.character, line: t.line },
            start: { character: t.character, line: t.line },
          },
        ]),
        M.current?.scrollTo({
          align: `center`,
          behavior: `instant`,
          id: c,
          lineNumber: t.line + 1,
          type: `line`,
        }),
        t.focus && e.focus({ preventScroll: !0 }),
        t.handledLine != null && Ut(t.handledLine));
    }),
    mn = () => {
      U()?.focus({ preventScroll: !0 });
    },
    hn = N(() => {
      (G(),
        Ke.current?.shadowRoot
          ?.querySelector(`[data-search-panel] [data-search-close]`)
          ?.click(),
        (R.current = {
          didNavigate: !1,
          state: U()?.getViewState(),
          scrollTop: M.current?.getInstance()?.getScrollTop() ?? null,
        }));
    }),
    _n = N((e, t, n) => {
      if ((G(), B.file == null)) {
        n && (Je.current = e);
        return;
      }
      let r = dn();
      if (r == null) return;
      let i = Bt(e, r);
      (V.dismiss(), U()?.setSelections([]));
      let a = i - 1;
      ((L.current = { character: 0, line: a, focus: t }), Y());
    }),
    yn = N((e) => {
      ((R.current = null), _n(e, !0, !0));
    }),
    bn = N((e) => {
      let t = R.current,
        n = U();
      (t != null &&
        (t.state == null &&
          n != null &&
          ((t.scrollTop = M.current?.getInstance()?.getScrollTop() ?? null),
          (t.state = n.getViewState()),
          t.state.selections ??
            (t.state.selections = [
              {
                direction: 0,
                end: { character: 0, line: 0 },
                start: { character: 0, line: 0 },
              },
            ])),
        (t.didNavigate = !0)),
        _n(e, !1, !1));
    }),
    xn = N(() => {
      Je.current = null;
      let e = R.current;
      if (((R.current = null), e == null || !e.didNavigate)) return;
      ((L.current = null), V.dismiss());
      let t = U(),
        n = t?.getViewState().view;
      (t == null || n == null
        ? t?.setSelections([])
        : t.setViewState({
            selections: e.state?.selections,
            view: { scrollLeft: e.state?.view?.scrollLeft ?? n.scrollLeft },
          }),
        e.scrollTop != null && nn(e.scrollTop));
    });
  ((0, Z.useEffect)(() => {
    let e = Je.current;
    B.file != null &&
      e != null &&
      ((Je.current = null),
      !B.isReadOnly && ((Ye.current = !0), _n(e, !0, !0)));
  }, [B.file, B.isReadOnly, _n]),
    (0, Z.useEffect)(() => {
      let e = U();
      e != null &&
        !B.isReadOnly &&
        J == null &&
        V.syncSelectionEditMarker(e, B.isSelectionEditPending);
    }, [J, U, B.file, B.isReadOnly, B.isSelectionEditPending, V]),
    (0, Z.useEffect)(() => {
      if (
        (_ == null && !Ye.current) ||
        (Ye.current || (L.current = null),
        _ !== Ue.current && ((Ee.current = !0), G()),
        B.file == null)
      )
        return;
      if (Ye.current) {
        ((Ye.current = !1), G());
        return;
      }
      if (_ == null || (Le.current != null && !Ee.current)) return;
      if (B.isReadOnly) {
        let e = M.current;
        if (e == null) return;
        (e.scrollTo({
          align: `start`,
          behavior: `instant`,
          id: c,
          lineNumber: _,
          type: `line`,
        }),
          Ut(_));
        return;
      }
      let t = B.file.contents.split(`
`),
        n = Math.min(Math.max(_ - 1, 0), t.length - 1),
        r = Math.min(Math.max((e ?? 1) - 1, 0), t[n]?.length ?? 0);
      ((L.current = { character: r, line: n, focus: !1, handledLine: _ }),
        V.dismiss(),
        U()?.setSelections([]),
        Y());
    }, [e, U, B.file, B.isReadOnly, c, Ut, _, Y, V, G]),
    Ie(
      `open-file-changed`,
      (e) => {
        e.hostId === l && e.path === c && z.current?.syncExternalChange();
      },
      [c, l],
    ));
  let Cn = N((e) => {
      let t = Ce.current;
      t != null &&
        e.scrollTo(t.scrollLeft, M.current?.getInstance()?.getScrollTop() ?? 0);
    }),
    wn = (e) => {
      let t = e === `edit` ? null : Ce.current,
        n =
          B.selectionReview == null
            ? ke.current?.querySelector(
                `[data-inline-file-diff-review-viewport]`,
              )
            : null,
        r = n?.scrollLeft ?? t?.scrollLeft ?? 0,
        i = n?.scrollTop ?? M.current?.getInstance()?.getScrollTop() ?? 0;
      t != null && (t.scrollTo({ left: r }), nn(i));
      let a = z.current;
      if (B.selectionReview != null) {
        ((Ge.current =
          t == null
            ? null
            : { fileRevision: B.fileRevision, scrollLeft: r, scrollTop: i }),
          (P.current = null));
        let n = (0, cr.flushSync)(() => a?.resolveSelectionEdit(e)),
          o = U();
        (o == null || !V.resolveSelectionEdit(o, e, n ?? null)) && vt();
      } else {
        let n = a?.resolveExternalChange(e) ?? !1;
        ((Ge.current =
          t == null || !n
            ? null
            : {
                fileRevision: B.fileRevision + 1,
                scrollLeft: r,
                scrollTop: i,
              }),
          (P.current = e === `edit` ? B.fileRevision + +!!n : null));
      }
    },
    Tn = _e === `light` ? Ze(ye, `light`) : Ze(be, `dark`),
    En = N(() => {
      (Y(), jt.schedule());
      let e = U();
      e != null &&
        (V.syncSelectionEditMarker(e, B.isSelectionEditPending),
        P.current === B.fileRevision && ((P.current = null), e.focus()));
    }),
    Dn = N((t, n, r, i) => {
      if (i.type !== `file`) return;
      if ((jt.setFileRoot(r === `unmount` ? null : t), r === `unmount`)) {
        Ke.current === t && (Ke.current = null);
        return;
      }
      ((Ke.current = t), B.isReadOnly && _ != null && e != null && Wt(t, _, e));
      let a = Ce.current;
      if (
        !(a != null && !F.current && Le.current != null && (W(), !F.current))
      ) {
        if (J == null) {
          let e = Ge.current,
            t = e?.fileRevision === B.fileRevision && a != null;
          t &&
            (a.scrollTo({ left: e.scrollLeft }),
            nn(e.scrollTop),
            (Ge.current = null));
          let n = P.current === B.fileRevision && U() != null;
          if ((n && ((P.current = null), U()?.focus()), t || n)) return;
        }
        Y();
      }
    }),
    X = {
      disableFileHeader: !0,
      overflow: `wrap`,
      theme: Tn.name,
      themeType: _e,
      unsafeCSS: `${bt({ includeDiffHeader: !1, includeSimpleLineSeparators: !1, rootSelector: `[data-file]`, surface: `var(--color-surface)` })}
      [data-file] {
        /* Keep offsetTop-positioned editor overlays aligned with code rows. */
        --diffs-line-height: round(
          nearest,
          calc(var(--diffs-font-size, 12px) * ${ur}),
          1px
        );
        line-height: var(--diffs-line-height);
        --diffs-editor-line-highlight-bg: var(
          --color-codex-editor-line-highlight
        );
        --diffs-editor-line-number-active-bg: var(
          --diffs-editor-line-highlight-bg
        );
        --diffs-editor-line-highlight-border: transparent;
      }
      [data-line][data-editor-active-line] {
        --diffs-line-bg: var(--diffs-editor-line-highlight-bg);
      }
      [data-selection-range] {
        opacity: 0.5;
      }
      [data-content] > [data-line] > [data-pierre-editor-inline-blame]::after {
        content: attr(data-pierre-editor-inline-blame);
        color: var(--color-text-tertiary);
        margin-inline-start: var(--padding-row-x);
        pointer-events: none;
        user-select: none;
        white-space: nowrap;
      }
      [data-search] {
        min-width: 0;
      }
      
      [data-marker-range][data-marker-hint] {
        z-index: -10 !important;
        border-radius: 2px;
        background-color: color-mix(
          in srgb,
          var(--color-chart-purple) 32%,
          transparent
        ) !important;
        mask-image: none !important;
      }
      [data-selection-action-popover] {
        display: none !important;
      }
    `,
    },
    On = Fe({ cwd: k ?? s, path: c, workspaceRoots: j }),
    kn = () =>
      Qe(A, {
        cwd: s == null ? null : Ae(s),
        hostId: l,
        line: Me.current ?? _,
        path: c,
      }),
    An;
  An = B.hasLoadError
    ? (0, Q.jsx)(`div`, {
        className: `flex h-full items-center justify-center text-sm text-codex-description`,
        children: (0, Q.jsx)(re, {
          id: `pierreFileEditor.loadError`,
          defaultMessage: `Could not open file`,
          description: `Message shown when the Pierre file editor cannot open a file`,
        }),
      })
    : wt == null
      ? (0, Q.jsx)(`div`, {
          className: `flex h-full items-center justify-center`,
          children: (0, Q.jsx)(f, {}),
        })
      : (0, Q.jsx)(Gt, {
          getFallbackContextMenuItems: kn,
          isActive: h && J == null,
          languageFile: {
            contents: wt.file.contents,
            hostId: l,
            languageId: ut(c),
            path: r(On ?? s ?? ``, c),
            workspaceRoot: On,
          },
          onOpenLocation: x,
          panelId: ie,
          withContextMenu: !0,
          children: (e) =>
            (0, Q.jsx)(xt, {
              createEditor: (e, t, n) => new Xt(e, t, n),
              children: (0, Q.jsx)(`div`, {
                ref: J == null && !B.isReadOnly ? Rt : void 0,
                className: `h-full`,
                "aria-busy": B.isSelectionEditPending,
                "data-codex-escape-boundary": void 0,
                "data-pierre-editor-surface": B.isReadOnly ? void 0 : ``,
                onBeforeInputCapture: q,
                onCompositionEndCapture: K,
                onCutCapture: q,
                onKeyDownCapture: (e) => {
                  U();
                  let t = e.key.toLowerCase();
                  (e.key === `Tab` ||
                    ((e.metaKey || e.ctrlKey) && (t === `y` || t === `z`))) &&
                    K(e);
                },
                onBlurCapture: () => {},
                onPointerDownCapture: () => {},
                onPasteCapture: q,
                children: (0, Q.jsx)(ln, {
                  ref: an,
                  className: ee(`h-full overflow-auto pe-4`, lr),
                  containerRef: Ce,
                  disableWorkerPool: !0,
                  initialItems: [wt],
                  editorOptions: {
                    enabledSelectionAction: !0,
                    renderSelectionAction: St,
                    onAttach: En,
                  },
                  onItemEditChange: (e) =>
                    yt(e.file, e.editor.canRedo, e.editor.canUndo),
                  onItemEditComplete: (e, t, n) =>
                    n.type === `file`
                      ? (z.current?.completeEdit(n.file) ?? `reject`)
                      : `reject`,
                  onScroll: (e) => {
                    We.current = e;
                  },
                  options: {
                    ...X,
                    ...e.fileOptions,
                    itemMetrics: { lineHeight: Se, spacing: 0 },
                    layout: { gap: 0, paddingBottom: dr, paddingTop: 0 },
                    onPostRender: Dn,
                    useTokenTransformer: !B.isReadOnly,
                  },
                  renderAnnotation: H,
                }),
              }),
            }),
        });
  let jn = N((e) => {
      z.current?.updateContent(e);
    }),
    Mn =
      B.file == null || B.isReadOnly
        ? null
        : i?.({ content: B.file.contents, onChange: jn });
  return (0, Q.jsxs)(`div`, {
    ref: ke,
    className: `flex min-h-0 min-w-0 flex-1 flex-col`,
    onFocusCapture: (e) => {
      R.current != null &&
        e.relatedTarget instanceof HTMLInputElement &&
        e.relatedTarget === Xe.current &&
        e.nativeEvent.composedPath().some(ar) &&
        e.relatedTarget.focus({ preventScroll: !0 });
    },
    onKeyDownCapture: G,
    onPointerDownCapture: G,
    onScrollEndCapture: w == null ? void 0 : rn,
    onWheelCapture: G,
    children: [
      B.isReadOnly
        ? (0, Q.jsx)(`div`, {
            className: `shrink-0 px-4 pt-3`,
            children: (0, Q.jsx)(`div`, {
              className: `flex items-center rounded-lg border border-default px-3 py-2 text-sm text-secondary`,
              children: (0, Q.jsx)(re, {
                id: `textFileEditor.largeFileReadOnly`,
                defaultMessage: `Large file opened read-only`,
                description: `Banner shown when a text file is too large for in-place editing`,
              }),
            }),
          })
        : null,
      (0, Q.jsxs)(`div`, {
        className: `relative min-h-0 flex-1 overflow-hidden`,
        children: [
          (0, Q.jsx)(Q.Fragment, {
            children:
              Mn == null && J == null && !B.hasLoadError && !B.isReadOnly
                ? (0, Q.jsx)(Kt, {
                    alignWithPaddedPierreFile: !0,
                    appearance: `pierre`,
                    getKeyboardOwner: pn,
                    getLineCount: dn,
                    inputRef: Xe,
                    onCancelPreview: xn,
                    onGoToLine: yn,
                    onOpen: hn,
                    onPreviewLine: bn,
                    pierreThemeKey: `${_e}:${Tn.name}:${B.file == null ? `loading` : `loaded`}:${B.fileRevision}:${Se}`,
                    restoreFocus: mn,
                  })
                : null,
          }),
          Mn == null && J == null
            ? (0, Q.jsx)(fn, {
                canRedo: cn && nt.canRedo,
                canUndo: cn && nt.canUndo,
                hasSaveError: !1,
                isSaving: !1,
                onRedo: () => U()?.redo(),
                onToggleVim: void 0,
                onUndo: () => U()?.undo(),
                vimMode: it,
              })
            : null,
          (0, Q.jsx)(Te, {
            getItems: kn,
            children: (0, Q.jsx)(`div`, {
              className: ee(
                `h-full`,
                J != null && `pointer-events-none opacity-0`,
              ),
              inert: J != null,
              onContextMenuCapture: (e) => {
                ((Me.current = Lt(e.nativeEvent.composedPath())),
                  (Me.current == null || window.getSelection()?.toString()) &&
                    e.stopPropagation());
              },
              children: Mn ?? An,
            }),
          }),
          J == null
            ? null
            : (0, Q.jsx)(`div`, {
                className: `absolute inset-0`,
                children: (0, Q.jsx)(Qt, {
                  canEdit: !J.isReadOnly,
                  newFile: J.newFile,
                  oldFile: J.oldFile,
                  onAction: wn,
                  onViewportReady: Cn,
                }),
              }),
          n == null
            ? null
            : (0, Q.jsx)(`div`, {
                className: `absolute top-2 right-4 z-10 flex gap-1`,
                children: n,
              }),
        ],
      }),
    ],
  });
}
function ar(e) {
  return (
    e instanceof HTMLElement && e.isContentEditable && e.dataset.content != null
  );
}
var or, sr, Z, cr, Q, lr, ur, dr, fr, pr, $;
function mr() {
  return (mr = e(() => {
    ((or = P()),
      Yt(),
      dn(),
      U(),
      O(),
      xe(),
      (sr = t(ke(), 1)),
      F(),
      (Z = ve()),
      (cr = S()),
      y(),
      jt(),
      he(),
      g(),
      D(),
      St(),
      Ft(),
      Rt(),
      mn(),
      Zt(),
      Jt(),
      zt(),
      B(),
      _n(),
      nt(),
      Le(),
      Cn(),
      it(),
      Hn(),
      Yn(),
      j(),
      tt(),
      Vt(),
      Ee(),
      Ut(),
      b(),
      Ke(),
      s(),
      h(),
      nr(),
      ht(),
      Ye(),
      rt(),
      d(),
      _e(),
      kt(),
      (Q = be()),
      (lr = `[--diffs-dark:currentColor] [--diffs-light:currentColor] [--diffs-min-number-column-width:1ch] [--diffs-editor-selection-bg:var(--color-background-info-soft)]`),
      (ur = 1.8),
      (dr = 16),
      (fr = 120),
      (pr = 30),
      ($ = () => {}));
  }))();
}
export {
  vn as _,
  Xn as a,
  mn as b,
  An as c,
  X as d,
  wn as f,
  Dn as g,
  Tn as h,
  Zn as i,
  In as l,
  On as m,
  mr as n,
  Rn as o,
  En as p,
  nr as r,
  Hn as s,
  rr as t,
  kn as u,
  yn as v,
  fn as y,
};
//# sourceMappingURL=pierre-file-editor-c82ff22a6323.js.map
