const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dist-96cb58cd52bb.js",
      "./dist-15e5c1229202.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./dist-c49309ceeb35.js",
      "./dist-ad7e2bb8433e.js",
      "./dist-cf1fab96b747.js",
      "./dist-340268e76fe9.js",
      "./dist-a6da33db4bdb.js",
      "./dist-1714c9e08bb0.js",
      "./dist-b4e82344be81.js",
      "./dist-d7965aef2585.js",
      "./dist-aa599dcabaeb.js",
      "./dist-9a2f61daa4d5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as r,
  D$ as i,
  GJt as a,
  HMt as o,
  KJt as s,
  P$ as c,
  P7t as l,
  Qun as u,
  WMt as d,
  _7t as f,
  cfn as p,
  eln as m,
  f7t as h,
  k7t as g,
  o9t as _,
  sfn as v,
  u9t as y,
} from "./app-shared-122c56612a72.js";
import {
  ARn as b,
  BRn as x,
  HLn as S,
  HRn as C,
  MVn as w,
  NVn as T,
  Nzn as E,
  ORn as D,
  QAt as O,
  RBn as k,
  UHn as A,
  ULn as j,
  Ult as M,
  VRn as N,
  WLn as P,
  ZAt as F,
  _Bn as I,
  _zn as ee,
  aut as te,
  gzn as ne,
  ift as re,
  jHn as ie,
  kRn as ae,
  oft as oe,
  tUn as L,
  zRn as se,
} from "./app-initial-69cd8dbddec5.js";
import {
  _ as R,
  a as ce,
  c as le,
  d as ue,
  f as de,
  g as fe,
  h as pe,
  l as me,
  m as he,
  n as ge,
  o as _e,
  r as ve,
  s as ye,
  u as be,
} from "./codex-diff-css-4ba7916df144.js";
import {
  i as xe,
  n as Se,
  t as Ce,
} from "./register-pierre-themes-c8b5f9a9419a.js";
function we({
  fileDiff: e,
  actions: t,
  renderCustomHeader: n,
  renderHeaderPrefix: r,
  renderHeaderFilenameSuffix: i,
  renderHeaderMetadata: a,
  renderAnnotation: o,
  renderGutterUtility: s,
  renderMergeConflictUtility: c,
  lineAnnotations: l,
  getHoveredLine: u,
  getInstance: d,
  getAnnotationSlotName: f = k,
}) {
  let p = n?.(e),
    m = r?.(e),
    h = i?.(e),
    g = a?.(e);
  return (0, z.jsxs)(z.Fragment, {
    children: [
      p == null
        ? (0, z.jsxs)(z.Fragment, {
            children: [
              m != null &&
                (0, z.jsx)(`div`, { slot: `header-prefix`, children: m }),
              h != null &&
                (0, z.jsx)(`div`, {
                  slot: `header-filename-suffix`,
                  children: h,
                }),
              g != null &&
                (0, z.jsx)(`div`, { slot: `header-metadata`, children: g }),
            ],
          })
        : (0, z.jsx)(`div`, { slot: ie, children: p }),
      o != null &&
        l?.map((e, t) => (0, z.jsx)(`div`, { slot: f(e), children: o(e) }, t)),
      t != null &&
        c != null &&
        d != null &&
        t.map((t) => {
          if (t == null) return;
          let n = Te(t, e);
          return (0, z.jsx)(
            `div`,
            { slot: n, style: be, children: c(t, d) },
            n,
          );
        }),
      s != null &&
        (0, z.jsx)(`div`, {
          slot: `gutter-utility-slot`,
          style: me,
          children: s(u),
        }),
    ],
  });
}
function Te(e, t) {
  let n = D(e, t);
  return n == null
    ? void 0
    : b({
        hunkIndex: n.hunkIndex,
        lineIndex: n.lineIndex,
        conflictIndex: e.conflictIndex,
      });
}
var z;
function B() {
  return (B = e(() => {
    (L(), ae(), ue(), (z = m()));
  }))();
}
function Ee({
  fileDiff: e,
  oldFile: t,
  newFile: n,
  options: r,
  editorOptions: i,
  editStateKey: a,
  lineAnnotations: o,
  selectedLines: s,
  prerenderedHTML: c,
  metrics: l,
  deferCleanup: u,
  hasGutterRenderUtility: d,
  hasCustomHeader: f,
  disableWorkerPool: p,
  edit: m,
  onEditChange: h,
  onEditComplete: g,
}) {
  let _ = _e(),
    v = s !== void 0,
    y = (0, H.useContext)(Se),
    b = pe(),
    x = R((e) => h?.(e)),
    S = h == null ? void 0 : x,
    C = (0, H.useRef)(null),
    T = R((r) => {
      let i = g?.(r) ?? `reject`;
      return (
        i === `accept` &&
          (C.current = {
            fileDiff: { installed: r.fileDiff, stale: r.originalFileDiff },
            filePair:
              e == null
                ? {
                    fileDiff: r.fileDiff,
                    installed: { oldFile: r.oldFile, newFile: r.newFile },
                    stale: { oldFile: t ?? null, newFile: n ?? null },
                  }
                : null,
            annotations: {
              installed: r.lineAnnotations,
              stale: r.originalLineAnnotations,
            },
          }),
        i
      );
    }),
    E = g == null ? void 0 : T,
    D = De({
      acceptedCache: C,
      fileDiff: e,
      newFile: n,
      oldFile: t,
      parseDiffOptions: r?.parseDiffOptions,
    }),
    O = (0, H.useRef)(null),
    A = (0, H.useRef)(null),
    j = (0, H.useRef)(null),
    M = (0, H.useRef)(null),
    P = R(() => {
      if (b == null) throw Error(`FileDiff: EditContext is not attached`);
      return b(`file-diff`, i ?? {}, a);
    }),
    F = R((e) => {
      if ((j.current?.(), (j.current = null), e != null)) {
        let t = A.current;
        if (O.current != null) {
          if (
            t?.fileContainer === e &&
            t.simpleVirtualizer === _ &&
            t.poolManager === y
          ) {
            O.current.resume();
            return;
          }
          (O.current.cleanUp(), (M.current = null));
        }
        ((A.current = {
          fileContainer: e,
          simpleVirtualizer: _,
          poolManager: y,
        }),
          _ == null
            ? (O.current = new N(
                V({
                  controlledSelection: v,
                  hasCustomHeader: f,
                  hasGutterRenderUtility: d,
                  onEditChange: S,
                  onEditComplete: E,
                  options: r,
                }),
                p ? void 0 : y,
                !0,
              ))
            : (O.current = new se(
                V({
                  controlledSelection: v,
                  hasCustomHeader: f,
                  hasGutterRenderUtility: d,
                  onEditChange: S,
                  onEditComplete: E,
                  options: r,
                }),
                _,
                l,
                p ? void 0 : y,
                !0,
              )),
          m && M.current == null && (M.current = Ae(O.current, P)),
          O.current.hydrate({
            fileDiff: D,
            fileContainer: e,
            lineAnnotations: o,
            prerenderedHTML: c,
          }));
      } else {
        if (O.current == null)
          throw Error(
            `useFileDiffInstance: A FileDiff instance should exist when unmounting`,
          );
        let e = O.current,
          t = () => {
            (e.cleanUp(),
              (O.current = null),
              (A.current = null),
              (M.current = null));
          };
        u != null && !m && M.current == null
          ? (e.suspend(), (j.current = u(t)))
          : t();
      }
    });
  return (
    U(() => {
      let { current: e } = O;
      if (e == null) return;
      let t = V({
          controlledSelection: v,
          hasCustomHeader: f,
          hasGutterRenderUtility: d,
          onEditChange: S,
          onEditComplete: E,
          options: r,
        }),
        n = t !== void 0 && !w(e.options, t);
      if ((e.setOptions(t), !m && M.current != null)) {
        let { current: e } = M;
        ((M.current = null), e());
      }
      let i = ke(D, o, C);
      (e.render({
        forceRender: n,
        fileDiff: i.fileDiff,
        lineAnnotations: i.lineAnnotations,
      }),
        s !== void 0 && e.setSelectedLines(s),
        m && M.current == null && (M.current = Ae(e, P)));
    }),
    {
      fileDiff: D,
      ref: F,
      getHoveredLine: (0, H.useCallback)(() => O.current?.getHoveredLine(), []),
      getAnnotationSlotName: (0, H.useCallback)(
        (e) => O.current?.getAnnotationSlotName(e) ?? k(e),
        [],
      ),
    }
  );
}
function De({
  acceptedCache: e,
  fileDiff: t,
  newFile: n,
  oldFile: r,
  parseDiffOptions: i,
}) {
  return (0, H.useMemo)(() => {
    if (t != null) return t;
    let { current: a } = e,
      o = a?.filePair;
    if (a != null && o != null) {
      if (Oe(r, n, o.stale) || Oe(r, n, o.installed)) return o.fileDiff;
      a.filePair = null;
    }
    return ee(r ?? null, n ?? null, i);
  }, [e, t, r, n, i]);
}
function Oe(e, t, n) {
  return (
    I(e ?? void 0, n.oldFile ?? void 0) && I(t ?? void 0, n.newFile ?? void 0)
  );
}
function ke(e, t, n) {
  let { current: r } = n;
  if (r == null) return { fileDiff: e, lineAnnotations: t };
  let { fileDiff: i, annotations: a } = r,
    o = e;
  i != null && (E(e, i.stale) ? (o = i.installed) : (r.fileDiff = null));
  let s = t;
  return (
    a != null && (t === a.stale ? (s = a.installed) : (r.annotations = null)),
    r.fileDiff == null &&
      r.annotations == null &&
      r.filePair == null &&
      (n.current = null),
    { fileDiff: o, lineAnnotations: s }
  );
}
function V({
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
        renderCustomHeader: n ? de : e?.renderCustomHeader,
        renderGutterUtility: r ? de : e?.renderGutterUtility,
        onEditChange: i,
        onEditComplete: a,
      }
    : e;
}
function Ae(e, t) {
  let n = t();
  try {
    return n.edit(e);
  } catch (e) {
    throw (n.cleanUp(), e);
  }
}
var H, U;
function W() {
  return (W = e(() => {
    (T(),
      ne(),
      C(),
      x(),
      fe(),
      he(),
      ue(),
      xe(),
      ce(),
      (H = p()),
      (U = typeof window > `u` ? H.useEffect : H.useLayoutEffect));
  }))();
}
function je({
  fileDiff: e,
  options: t,
  editorOptions: n,
  editStateKey: r,
  metrics: i,
  deferCleanup: a,
  lineAnnotations: o,
  selectedLines: s,
  className: c,
  style: l,
  prerenderedHTML: u,
  renderAnnotation: d,
  renderCustomHeader: f,
  renderHeaderPrefix: p,
  renderHeaderFilenameSuffix: m,
  renderHeaderMetadata: h,
  renderGutterUtility: g,
  disableWorkerPool: _ = !1,
  edit: v = !1,
  onEditChange: y,
  onEditComplete: b,
}) {
  let {
      ref: x,
      getHoveredLine: S,
      getAnnotationSlotName: C,
    } = Ee({
      fileDiff: e,
      options: t,
      editorOptions: n,
      editStateKey: r,
      metrics: i,
      deferCleanup: a,
      lineAnnotations: o,
      selectedLines: s,
      prerenderedHTML: u,
      hasGutterRenderUtility: g != null,
      hasCustomHeader: f != null,
      disableWorkerPool: _,
      edit: v,
      onEditChange: y,
      onEditComplete: b,
    }),
    w = we({
      fileDiff: e,
      renderCustomHeader: f,
      renderHeaderPrefix: p,
      renderHeaderFilenameSuffix: m,
      renderHeaderMetadata: h,
      renderAnnotation: d,
      renderGutterUtility: g,
      lineAnnotations: o,
      getHoveredLine: S,
      getAnnotationSlotName: C,
    });
  return (0, G.jsx)(A, { ref: x, className: c, style: l, children: le(w, u) });
}
var G;
function Me() {
  return (Me = e(() => {
    (L(), B(), ye(), W(), (G = m()));
  }))();
}
var Ne = n((e, t) => {
  var n = O();
  function r(e, t) {
    return n(e, t, !0);
  }
  t.exports = r;
});
function Pe(e, t, n, r) {
  if (
    t == null ||
    n == null ||
    e.isPartial ||
    e.type === `new` ||
    e.type === `deleted`
  )
    return e;
  let i = Fe(e.additionLines, t, n),
    a = Fe(e.deletionLines, t, n),
    o = e.hunks.filter(
      (t) =>
        r?.some(({ side: e, lineNumber: n }) => {
          let r = e === `additions` ? t.additionStart : t.deletionStart,
            i = e === `additions` ? t.additionCount : t.deletionCount;
          return n >= r && n < r + i;
        }) || !Le(e, t, i, a),
    );
  return o.length === e.hunks.length ? e : Re(e, o);
}
function Fe(e, t, n) {
  let r = new Set(),
    i = ze(e);
  return (
    i[i.length - 1] > Be ||
      t.parse(e.join(``)).iterate({
        enter({ node: t }) {
          if (t.parent?.parent != null || !Ie(n, t)) return;
          let a = (0, K.default)(i, t.from) - 1,
            o = (0, K.default)(i, t.to - 1) - 1,
            s = t.to;
          for (
            let n = t.nextSibling;
            n != null &&
            !(
              n.from >= i[o + 1] ||
              n.to > i[o + 1] ||
              ![`LineComment`, `BlockComment`, `Comment`].includes(n.name) ||
              e[o].slice(s - i[o], n.from - i[o]).trim() !== ``
            );
            n = n.nextSibling
          )
            s = n.to;
          if (
            e[a].slice(0, t.from - i[a]).trim() !== `` ||
            e[o].slice(s - i[o]).trim() !== ``
          )
            return !1;
          let c = !1;
          if (
            (t.toTree().iterate({
              enter({ type: e }) {
                e.isError && (c = !0);
              },
            }),
            c)
          )
            return !1;
          for (let e = a; e <= o; e += 1) r.add(e);
          return !1;
        },
      }),
    r
  );
}
function Ie(e, t) {
  switch (e) {
    case `javascript`:
    case `typescript`:
    case `tsx`:
    case `java`:
      return t.name === `ImportDeclaration`;
    case `python`:
      return t.name === `ImportStatement`;
    case `rust`:
      return (
        t.getChild(`Vis`) == null &&
        (t.name === `UseDeclaration` || t.name === `ExternCrateDeclaration`)
      );
    case `go`:
      return t.name === `ImportDecl`;
  }
}
function Le(e, t, n, r) {
  let i = !1;
  for (let a of t.hunkContent)
    if (a.type !== `context`) {
      for (
        let t = a.additionLineIndex;
        t < a.additionLineIndex + a.additions;
        t += 1
      )
        if (n.has(t)) i = !0;
        else if (e.additionLines[t]?.trim() !== ``) return !1;
      for (
        let t = a.deletionLineIndex;
        t < a.deletionLineIndex + a.deletions;
        t += 1
      )
        if (r.has(t)) i = !0;
        else if (e.deletionLines[t]?.trim() !== ``) return !1;
    }
  return i;
}
function Re(e, t) {
  let n = [],
    r = [],
    i = [],
    a = 0,
    o = 0,
    s = 0;
  for (let c of t) {
    let t = n.length,
      l = r.length,
      u = c.hunkContent.map((t) => {
        let i = {
          ...t,
          additionLineIndex: n.length,
          deletionLineIndex: r.length,
        };
        return (
          t.type === `context`
            ? (n.push(
                ...e.additionLines.slice(
                  t.additionLineIndex,
                  t.additionLineIndex + t.lines,
                ),
              ),
              r.push(
                ...e.deletionLines.slice(
                  t.deletionLineIndex,
                  t.deletionLineIndex + t.lines,
                ),
              ))
            : (n.push(
                ...e.additionLines.slice(
                  t.additionLineIndex,
                  t.additionLineIndex + t.additions,
                ),
              ),
              r.push(
                ...e.deletionLines.slice(
                  t.deletionLineIndex,
                  t.deletionLineIndex + t.deletions,
                ),
              )),
          i
        );
      }),
      d = c.additionStart - (c.additionCount === 0 ? 0 : 1),
      f = Math.max(d - a, 0);
    (i.push({
      ...c,
      additionLineIndex: t,
      deletionLineIndex: l,
      hunkContent: u,
      collapsedBefore: f,
      splitLineStart: o + f,
      unifiedLineStart: s + f,
    }),
      (a = d + c.additionCount),
      (o += f + c.splitLineCount),
      (s += f + c.unifiedLineCount));
  }
  return {
    ...e,
    additionLines: n,
    deletionLines: r,
    hunks: i,
    isPartial: !0,
    splitLineCount: o,
    unifiedLineCount: s,
    cacheKey: `${e.cacheKey ?? e.name}:hide-imports:${t.map((e) => e.additionStart).join(`,`)}`,
  };
}
function ze(e) {
  let t = [0];
  for (let n of e) t.push(t[t.length - 1] + n.length);
  return t;
}
var K, Be;
function Ve() {
  return (Ve = e(() => {
    ((K = t(Ne(), 1)), (Be = 1e6));
  }))();
}
function He(e, t) {
  if (t == null) return e;
  let n = Ue(e, `additions`, t),
    r = Ue(e, `deletions`, t);
  if (n.size === 0 && r.size === 0) return e;
  let i = [],
    a = 0,
    o = 0,
    s = 0,
    c = 0;
  for (let t = 0; t <= e.hunks.length; t += 1) {
    let l = e.hunks[t],
      u = l?.collapsedBefore ?? e.additionLines.length - a,
      d = 0;
    for (let t = 0; t < u; t += 1) {
      if (!n.has(a + t) && !r.has(o + t)) continue;
      let l = t;
      for (; t + 1 < u && (n.has(a + t + 1) || r.has(o + t + 1)); ) t += 1;
      let f = t - l + 1,
        p = a + l,
        m = o + l;
      (i.push({
        collapsedBefore: l - d,
        additionStart: p + 1,
        deletionStart: m + 1,
        additionLineIndex: p,
        deletionLineIndex: m,
        additionCount: f,
        deletionCount: f,
        additionLines: 0,
        deletionLines: 0,
        hunkContent: [
          {
            type: `context`,
            lines: f,
            additionLineIndex: p,
            deletionLineIndex: m,
          },
        ],
        splitLineStart: s + l,
        unifiedLineStart: c + l,
        splitLineCount: f,
        unifiedLineCount: f,
        noEOFCRAdditions:
          p + f === e.additionLines.length &&
          !e.additionLines.at(-1)?.endsWith(`
`),
        noEOFCRDeletions:
          m + f === e.deletionLines.length &&
          !e.deletionLines.at(-1)?.endsWith(`
`),
      }),
        (d = t + 1));
    }
    l != null &&
      (i.push(d === 0 ? l : { ...l, collapsedBefore: u - d }),
      (a = l.additionLineIndex + l.additionCount),
      (o = l.deletionLineIndex + l.deletionCount),
      (s = l.splitLineStart + l.splitLineCount),
      (c = l.unifiedLineStart + l.unifiedLineCount));
  }
  return i.length === e.hunks.length
    ? e
    : {
        ...e,
        hunks: i,
        cacheKey: `${e.cacheKey ?? e.name}:structural-context`,
      };
}
function Ue(e, t, n) {
  let r = t === `additions` ? e.additionLines : e.deletionLines,
    i = new Set(),
    a = [0];
  for (let e of r) a.push(a[a.length - 1] + e.length);
  if (a[a.length - 1] > Ge) return i;
  let o = [],
    s = [];
  for (let n of e.hunks)
    for (let e of n.hunkContent) {
      if (e.type !== `change` || e[t] === 0) continue;
      let n = t === `additions` ? e.additionLineIndex : e.deletionLineIndex;
      (o.push(a[n]), s.push(a[n + e[t]]));
    }
  return (
    o.length === 0 ||
      n.parse(r.join(``)).iterate({
        enter({ node: e }) {
          let t = (0, We.default)(s, e.from + 1);
          if (t === s.length || o[t] >= e.to) return !1;
          if (!J.has(e.name) && !qe.has(e.name)) return;
          let n =
              e.name === `ArrowFunction` ? e.getChild(`Arrow`) : e.firstChild,
            r = e.lastChild;
          if (n == null || r == null || n.type.isError || r.type.isError)
            return;
          let c = e.from;
          if (J.has(e.name)) {
            let t = e.parent;
            c = t != null && !J.has(t.name) ? t.from : e.from;
            for (let t = e.prevSibling; t != null; t = t.prevSibling)
              if (t.name === `Body` || t.name === `Block`) {
                c = t.nextSibling?.from ?? e.from;
                break;
              }
          }
          let l = (0, q.default)(a, c) - 1,
            u = (0, q.default)(a, n.to - 1) - 1;
          if (l !== (0, q.default)(a, e.to - 1) - 1) {
            i.add(l);
            for (let e = Math.max(l + 1, u - Ke + 2); e <= u; e += 1) i.add(e);
          }
        },
      }),
    i
  );
}
var We, q, Ge, Ke, J, qe;
function Je() {
  return (Je = e(() => {
    ((We = t(F(), 1)),
      (q = t(Ne(), 1)),
      (Ge = 1e6),
      (Ke = 8),
      (J = new Set([
        `Body`,
        `Block`,
        `ClassBody`,
        `EnumBody`,
        `ConstructorBody`,
        `InterfaceBody`,
        `AnnotationTypeBody`,
        `ModuleBody`,
        `DeclarationList`,
        `FieldDeclarationList`,
        `OrderedFieldDeclarationList`,
        `EnumVariantList`,
        `MatchBlock`,
        `FieldInitializerList`,
        `StructBody`,
        `SwitchBlock`,
        `SelectBlock`,
        `LiteralValue`,
      ])),
      (qe = new Set([
        `ObjectExpression`,
        `ArrayExpression`,
        `ArrayInitializer`,
        `TypeLiteral`,
        `DictionaryExpression`,
        `SetExpression`,
        `TupleExpression`,
        `ArrowFunction`,
        `ParenthesizedExpression`,
        `JSXElement`,
      ])));
  }))();
}
function Ye(e) {
  let t = e.hunks.at(-1);
  if (
    !(
      e.isPartial ||
      t == null ||
      e.type === `new` ||
      e.type === `deleted` ||
      (t.additionLineIndex + t.additionCount === e.additionLines.length &&
        e.hunks.every((e) => e.collapsedBefore === 0))
    )
  )
    return Xe(e);
}
function Xe(e) {
  switch (e.name.split(`.`).at(-1)?.toLowerCase()) {
    case `ts`:
    case `mts`:
    case `cts`:
      return `typescript`;
    case `tsx`:
      return `tsx`;
    case `js`:
    case `jsx`:
    case `mjs`:
    case `cjs`:
      return `javascript`;
    case `py`:
    case `pyi`:
      return `python`;
    case `rs`:
      return `rust`;
    case `go`:
      return `go`;
    case `java`:
      return `java`;
    case void 0:
    default:
      return;
  }
}
async function Ze(e) {
  switch (e) {
    case `javascript`:
    case `typescript`:
    case `tsx`: {
      let { parser: t } = await u(
        async () => {
          let { parser: e } = await import(`./dist-96cb58cd52bb.js`);
          return { parser: e };
        },
        __vite__mapDeps([0, 1, 2, 3, 4]),
        import.meta.url,
      );
      return t.configure({
        dialect: { typescript: `ts`, tsx: `ts jsx`, javascript: `jsx` }[e],
      });
    }
    case `python`:
      return (
        await u(
          async () => {
            let { parser: e } = await import(`./dist-cf1fab96b747.js`);
            return { parser: e };
          },
          __vite__mapDeps([5, 6, 2, 3, 4]),
          import.meta.url,
        )
      ).parser;
    case `rust`:
      return (
        await u(
          async () => {
            let { parser: e } = await import(`./dist-a6da33db4bdb.js`);
            return { parser: e };
          },
          __vite__mapDeps([7, 8, 2, 3, 4]),
          import.meta.url,
        )
      ).parser;
    case `go`:
      return (
        await u(
          async () => {
            let { parser: e } = await import(`./dist-b4e82344be81.js`);
            return { parser: e };
          },
          __vite__mapDeps([9, 10, 2, 3, 4]),
          import.meta.url,
        )
      ).parser;
    case `java`:
      return (
        await u(
          async () => {
            let { parser: e } = await import(`./dist-aa599dcabaeb.js`);
            return { parser: e };
          },
          __vite__mapDeps([11, 12, 2, 3, 4]),
          import.meta.url,
        )
      ).parser;
  }
}
function Qe() {
  return (Qe = e(() => {
    r();
  }))();
}
function $e(e) {
  let t = (0, X.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n =
          e.reviewPath == null
            ? (0, Z.jsx)(nt, { ...e })
            : (0, Z.jsx)(tt, { ...e, reviewPath: e.reviewPath })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function et(e) {
  return (e.hunkSeparators ?? `line-info`) === `line-info` &&
    !e.expandUnchanged &&
    e.loadDiffFiles == null
    ? Ye(e.fileDiff)
    : void 0;
}
function tt(e) {
  let t = (0, X.c)(22),
    n = f(at, e.reviewPath),
    r;
  t[0] === e ? (r = t[1]) : ((r = et(e)), (t[0] = e), (t[1] = r));
  let i = r,
    a;
  t[2] !== i || t[3] !== n || t[4] !== e.fileDiff
    ? ((a =
        i ??
        (n &&
        !e.fileDiff.isPartial &&
        e.fileDiff.type !== `new` &&
        e.fileDiff.type !== `deleted`
          ? Xe(e.fileDiff)
          : void 0)),
      (t[2] = i),
      (t[3] = n),
      (t[4] = e.fileDiff),
      (t[5] = a))
    : (a = t[5]);
  let o = a,
    s = d(i != null && `1894478438`),
    c = s || n,
    l;
  t[6] === c ? (l = t[7]) : ((l = { enabled: c }), (t[6] = c), (t[7] = l));
  let { data: u } = f($, o, l),
    p;
  t[8] !== u || t[9] !== e.fileDiff || t[10] !== s
    ? ((p = s ? He(e.fileDiff, u) : e.fileDiff),
      (t[8] = u),
      (t[9] = e.fileDiff),
      (t[10] = s),
      (t[11] = p))
    : (p = t[11]);
  let m = p,
    h;
  t[12] !== m ||
  t[13] !== n ||
  t[14] !== o ||
  t[15] !== u ||
  t[16] !== e.lineAnnotations
    ? ((h = n ? Pe(m, u, o, e.lineAnnotations) : m),
      (t[12] = m),
      (t[13] = n),
      (t[14] = o),
      (t[15] = u),
      (t[16] = e.lineAnnotations),
      (t[17] = h))
    : (h = t[17]);
  let g = h,
    _ = m === e.fileDiff ? void 0 : 3,
    v;
  return (
    t[18] !== g || t[19] !== e || t[20] !== _
      ? ((v = (0, Z.jsx)(Y, {
          ...e,
          fileDiff: g,
          collapsedContextThreshold: _,
        })),
        (t[18] = g),
        (t[19] = e),
        (t[20] = _),
        (t[21] = v))
      : (v = t[21]),
    v
  );
}
function nt(e) {
  let t = (0, X.c)(5),
    n;
  t[0] === e ? (n = t[1]) : ((n = et(e)), (t[0] = e), (t[1] = n));
  let r = n,
    i;
  return (
    t[2] !== r || t[3] !== e
      ? ((i =
          r == null
            ? (0, Z.jsx)(Y, { ...e })
            : (0, Z.jsx)(rt, { ...e, language: r })),
        (t[2] = r),
        (t[3] = e),
        (t[4] = i))
      : (i = t[4]),
    i
  );
}
function rt(e) {
  let t = (0, X.c)(6),
    { language: n, ...r } = e,
    i = d(`1894478438`),
    a;
  t[0] === i ? (a = t[1]) : ((a = { enabled: i }), (t[0] = i), (t[1] = a));
  let { data: o } = f($, n, a),
    s = i ? He(r.fileDiff, o) : r.fileDiff,
    c = s === r.fileDiff ? void 0 : 3,
    l;
  return (
    t[2] !== s || t[3] !== r || t[4] !== c
      ? ((l = (0, Z.jsx)(Y, {
          ...r,
          fileDiff: s,
          collapsedContextThreshold: c,
        })),
        (t[2] = s),
        (t[3] = r),
        (t[4] = c),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
function Y(e) {
  let t = (0, X.c)(52),
    n,
    r,
    i,
    a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    v,
    y,
    b;
  if (t[0] !== e) {
    let {
      alignCommentGutter: x,
      className: S,
      fileDiff: C,
      diffIndicators: w,
      hunkSeparators: T,
      reviewPath: E,
      lineAnnotations: D,
      lineDiffType: O,
      metrics: k,
      onGutterUtilityClick: A,
      onPostRender: j,
      onPostRenderInstance: M,
      renderAnnotation: N,
      selectedLines: P,
      overflow: F,
      theme: I,
      themeType: ee,
      useReviewLineInfoSeparators: te,
      collapsedContextThreshold: ne,
      ...re
    } = e;
    ((m = x),
      (n = S),
      (i = C),
      (h = w),
      (g = T),
      (a = D),
      (o = O),
      (s = k),
      (c = A),
      (l = j),
      (u = M),
      (d = N),
      (p = P),
      (_ = F),
      (b = I),
      (v = ee),
      (y = te),
      (r = ne),
      (f = re),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _),
      (t[17] = v),
      (t[18] = y),
      (t[19] = b));
  } else
    ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]),
      (f = t[11]),
      (p = t[12]),
      (m = t[13]),
      (h = t[14]),
      (g = t[15]),
      (_ = t[16]),
      (v = t[17]),
      (y = t[18]),
      (b = t[19]));
  let x = m !== void 0 && m,
    C = h === void 0 ? `bars` : h,
    w = g === void 0 ? `line-info` : g,
    T = _ === void 0 ? `scroll` : _,
    E = v === void 0 ? `system` : v,
    D = y !== void 0 && y,
    O = (0, it.useContext)(S),
    k;
  t[20] === O
    ? (k = t[21])
    : ((k = O == null ? void 0 : (e) => j(O, e)), (t[20] = O), (t[21] = k));
  let A = c != null,
    M;
  t[22] !== l || t[23] !== u
    ? ((M = (e, t, n) => {
        (u?.(e, t, n), n !== `unmount` && l?.(e));
      }),
      (t[22] = l),
      (t[23] = u),
      (t[24] = M))
    : (M = t[24]);
  let N;
  t[25] !== x || t[26] !== D
    ? ((N = ge({
        alignCommentGutter: x,
        includeDiffHeader: !0,
        includeSimpleLineSeparators: !0,
        rootSelector: Q,
        surface: `var(--codex-diffs-surface)`,
        useReviewLineInfoSeparators: D,
      })),
      (t[25] = x),
      (t[26] = D),
      (t[27] = N))
    : (N = t[27]);
  let P;
  t[28] !== r ||
  t[29] !== C ||
  t[30] !== w ||
  t[31] !== o ||
  t[32] !== c ||
  t[33] !== T ||
  t[34] !== f ||
  t[35] !== N ||
  t[36] !== A ||
  t[37] !== M ||
  t[38] !== b ||
  t[39] !== E
    ? ((P = {
        overflow: T,
        hunkSeparators: w,
        collapsedContextThreshold: r,
        themeType: E,
        theme: b,
        disableFileHeader: !0,
        diffIndicators: C,
        enableGutterUtility: A,
        lineDiffType: o,
        onGutterUtilityClick: c,
        onPostRender: M,
        unsafeCSS: N,
        ...f,
      }),
      (t[28] = r),
      (t[29] = C),
      (t[30] = w),
      (t[31] = o),
      (t[32] = c),
      (t[33] = T),
      (t[34] = f),
      (t[35] = N),
      (t[36] = A),
      (t[37] = M),
      (t[38] = b),
      (t[39] = E),
      (t[40] = P))
    : (P = t[40]);
  let F;
  t[41] !== i ||
  t[42] !== a ||
  t[43] !== s ||
  t[44] !== d ||
  t[45] !== p ||
  t[46] !== P ||
  t[47] !== k
    ? ((F = (0, Z.jsx)(je, {
        deferCleanup: k,
        fileDiff: i,
        lineAnnotations: a,
        metrics: s,
        renderAnnotation: d,
        selectedLines: p,
        options: P,
      })),
      (t[41] = i),
      (t[42] = a),
      (t[43] = s),
      (t[44] = d),
      (t[45] = p),
      (t[46] = P),
      (t[47] = k),
      (t[48] = F))
    : (F = t[48]);
  let I;
  return (
    t[49] !== n || t[50] !== F
      ? ((I = (0, Z.jsx)(`div`, { className: n, children: F })),
        (t[49] = n),
        (t[50] = F),
        (t[51] = I))
      : (I = t[51]),
    I
  );
}
var X, it, Z, Q, at, $;
function ot() {
  return (ot = e(() => {
    ((X = v()),
      Me(),
      _(),
      h(),
      (it = p()),
      P(),
      te(),
      ve(),
      oe(),
      s(),
      c(),
      o(),
      Ve(),
      Je(),
      Ce(),
      Qe(),
      (Z = m()),
      (Q = `:is([data-diff], [data-file])`),
      (at = l(i, (e, { get: t }) => {
        if (!t(re)) return !1;
        let n = t(M)?.location;
        return n?.domain !== `diff` || n.path !== e || n.hunkId === `path`;
      })),
      ($ = g(a, (e) => ({
        queryKey: [`diff-context-parser`, e],
        queryFn: e == null ? y : () => Ze(e),
        staleTime: 1 / 0,
      }))));
  }))();
}
export { we as i, ot as n, B as r, $e as t };
//# sourceMappingURL=file-diff-presentation-eaabd748f5f2.js.map
