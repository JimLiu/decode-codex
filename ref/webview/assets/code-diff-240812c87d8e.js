import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $qt as t,
  B7t as n,
  BS as r,
  Bht as i,
  By as a,
  Cht as o,
  D$ as s,
  DG as c,
  DJt as l,
  Dqt as u,
  Dtn as d,
  E6 as f,
  EJt as p,
  GJt as m,
  Hcn as h,
  KJt as g,
  KNt as _,
  ME as v,
  Nin as y,
  OG as b,
  Oin as x,
  Otn as S,
  P$ as C,
  PE as w,
  QT as ee,
  RC as te,
  Rin as T,
  SJt as ne,
  Sht as E,
  Stn as re,
  Ucn as ie,
  VS as ae,
  Vy as oe,
  XT as se,
  _7t as ce,
  _Q as le,
  cC as ue,
  cE as D,
  cfn as O,
  d6 as de,
  dE as fe,
  e8 as pe,
  eln as k,
  f7t as me,
  g7t as he,
  ght as A,
  hQ as ge,
  kJt as j,
  lE as M,
  m0 as N,
  m7t as _e,
  mQ as P,
  oC as ve,
  p0 as ye,
  pC as be,
  pE as xe,
  qNt as Se,
  rJt as Ce,
  sfn as F,
  vYt as we,
  vtt as I,
  xtn as Te,
  y7t as Ee,
  zC as L,
} from "./app-shared-122c56612a72.js";
import {
  $d as R,
  $ht as De,
  Azt as Oe,
  Fqt as ke,
  KFn as z,
  Nqt as Ae,
  QJ as B,
  UXt as je,
  WXt as V,
  ZJ as Me,
  _ft as H,
  ef as Ne,
  egt as Pe,
  fYt as Fe,
  gft as Ie,
  hYt as Le,
  jzt as Re,
  kzt as ze,
  lYt as Be,
  nun as Ve,
  oft as He,
  pYt as Ue,
  qFn as We,
  run as U,
  sYt as Ge,
  uft as Ke,
} from "./app-initial-69cd8dbddec5.js";
import { Xh as qe, Zh as Je } from "./app-primary-1a9a7a89414a.js";
import {
  a as Ye,
  o as Xe,
  r as Ze,
  t as Qe,
} from "./codex-diff-css-4ba7916df144.js";
import { a as $e, i as et } from "./register-pierre-themes-c8b5f9a9419a.js";
import {
  n as tt,
  o as nt,
  r as rt,
  s as it,
  t as at,
} from "./use-diff-annotations-28f7c73be344.js";
import {
  a as ot,
  c as st,
  d as ct,
  f as lt,
  i as ut,
  l as dt,
  m as ft,
  n as W,
  o as pt,
  p as mt,
  r as ht,
  s as gt,
  t as _t,
  u as vt,
} from "./use-code-diff-context-menu-5d7079078956.js";
import { n as yt, t as bt } from "./file-diff-e453bdb9267b.js";
import {
  n as xt,
  r as St,
  t as Ct,
} from "./full-content-metadata-3a7ebc655ccd.js";
import { r as wt, t as Tt } from "./review-preferences-model-fd4fc45b7ade.js";
import { n as Et, t as Dt } from "./undo-49087e8dc6b7.js";
var Ot, kt;
function At() {
  return (At = e(() => {
    (O(),
      (Ot = k()),
      (kt = (e) =>
        (0, Ot.jsxs)(`svg`, {
          width: 16,
          height: 16,
          viewBox: `0 0 16 16`,
          fill: `none`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: [
            (0, Ot.jsx)(`path`, {
              d: `M13.4746 4.53296C13.4744 3.79234 12.8744 3.19238 12.1338 3.19214H3.86621C3.12559 3.19238 2.52564 3.79234 2.52539 4.53296V11.4666C2.52539 12.2074 3.12544 12.8081 3.86621 12.8083H12.1338C12.8746 12.8081 13.4746 12.2074 13.4746 11.4666V4.53296ZM14.5254 11.4666C14.5254 12.7873 13.4545 13.8579 12.1338 13.8582H3.86621C2.54554 13.8579 1.47461 12.7873 1.47461 11.4666V4.53296C1.47486 3.21244 2.54569 2.1416 3.86621 2.14136H12.1338C13.4543 2.1416 14.5251 3.21244 14.5254 4.53296V11.4666Z`,
              fill: `currentColor`,
            }),
            (0, Ot.jsx)(`path`, {
              d: `M4.24 4.54H11.66L3.64 10.76V5.14C3.64 4.80863 3.90863 4.54 4.24 4.54Z`,
              fill: `#F84E63`,
              fillOpacity: 0.5,
            }),
            (0, Ot.jsx)(`path`, {
              d: `M12.36 5.24V10.86C12.36 11.1914 12.0914 11.46 11.76 11.46H4.34L12.36 5.24Z`,
              fill: `#36D958`,
              fillOpacity: 0.5,
            }),
          ],
        })));
  }))();
}
function jt(e, t) {
  return [
    e.cacheKey ??
      [
        e.name,
        e.isPartial ? `partial` : `full`,
        e.additionLines.length,
        e.deletionLines.length,
        e.hunks.length,
        ...e.hunks.map(
          (e) =>
            `${e.additionStart}:${e.additionCount}:${e.additionLines}:${e.deletionStart}:${e.deletionCount}:${e.deletionLines}`,
        ),
        i(
          [...e.additionLines, ...e.deletionLines].join(`
`),
        ),
      ].join(`:`),
    t?.hunkLineCount,
    t?.lineHeight,
    t?.diffHeaderHeight,
    t?.hunkSeparatorHeight,
    t?.spacing,
    t?.paddingTop,
    t?.paddingBottom,
  ].join(`:`);
}
function G() {
  return (G = e(() => {}))();
}
function K(e) {
  let t = (0, Pt.c)(26),
    {
      diffViewProps: n,
      filePath: r,
      previewPath: i,
      imagePreview: a,
      hasNoChanges: o,
      isBinary: s,
      isDeletion: c,
      isRenameWithoutChanges: l,
      richPreviewEnabled: u,
    } = e,
    d;
  t[0] !== n.fileDiff || t[1] !== n.metrics
    ? ((d = jt(n.fileDiff, n.metrics)),
      (t[0] = n.fileDiff),
      (t[1] = n.metrics),
      (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] !== n || t[4] !== d
    ? ((f = (0, J.jsx)(Mt, { ...n }, d)), (t[3] = n), (t[4] = d), (t[5] = f))
    : (f = t[5]);
  let p = f,
    m = s ? `binary` : l ? `rename-without-changes` : `empty`,
    h;
  t[6] === m
    ? (h = t[7])
    : ((h = (0, J.jsx)(q, { kind: m })), (t[6] = m), (t[7] = h));
  let g = h,
    _,
    v;
  t[8] !== r || t[9] !== c || t[10] !== u
    ? ((_ = ge(r)),
      (v = P({
        filePath: r,
        imagePreviewMode: _,
        isDeletion: c,
        richPreviewEnabled: u,
      })),
      (t[8] = r),
      (t[9] = c),
      (t[10] = u),
      (t[11] = _),
      (t[12] = v))
    : ((_ = t[11]), (v = t[12]));
  let y = v;
  if (y === `markdown`) {
    let e;
    return (
      t[13] !== p || t[14] !== n.diffViewClassName || t[15] !== i
        ? ((e = (0, J.jsx)(ct, {
            className: n.diffViewClassName,
            path: i,
            fallback: p,
          })),
          (t[13] = p),
          (t[14] = n.diffViewClassName),
          (t[15] = i),
          (t[16] = e))
        : (e = t[16]),
      e
    );
  }
  if (y === `image`) {
    let e = _ === `always` ? g : p,
      r = _ === `always`,
      i;
    return (
      t[17] !== n.diffViewClassName || t[18] !== a || t[19] !== e || t[20] !== r
        ? ((i = (0, J.jsx)(mt, {
            className: n.diffViewClassName,
            imagePreview: a,
            fallback: e,
            showMissingPreview: r,
          })),
          (t[17] = n.diffViewClassName),
          (t[18] = a),
          (t[19] = e),
          (t[20] = r),
          (t[21] = i))
        : (i = t[21]),
      i
    );
  }
  if (y === `pdf`) {
    let e;
    return (
      t[22] !== n.diffViewClassName || t[23] !== g || t[24] !== a
        ? ((e = (0, J.jsx)(dt, {
            className: n.diffViewClassName,
            imagePreview: a,
            fallback: g,
            showMissingPreview: !0,
          })),
          (t[22] = n.diffViewClassName),
          (t[23] = g),
          (t[24] = a),
          (t[25] = e))
        : (e = t[25]),
      e
    );
  }
  return o || s ? g : p;
}
function Mt(e) {
  let t = (0, Pt.c)(25),
    n,
    r,
    i,
    a,
    o,
    s,
    c;
  t[0] === e
    ? ((n = t[1]),
      (r = t[2]),
      (i = t[3]),
      (a = t[4]),
      (o = t[5]),
      (s = t[6]),
      (c = t[7]))
    : (({
        disableScrollAnchor: r,
        diffViewClassName: n,
        viewType: s,
        wrapLines: c,
        hunkSeparators: i,
        ...a
      } = e),
      (o = jt(a.fileDiff, a.metrics)),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i),
      (t[4] = a),
      (t[5] = o),
      (t[6] = s),
      (t[7] = c));
  let l = o,
    u;
  t[8] !== l || t[9] !== a.fileDiff
    ? ((u = () => ({ ...a.fileDiff, cacheKey: l })),
      (t[8] = l),
      (t[9] = a.fileDiff),
      (t[10] = u))
    : (u = t[10]);
  let [d] = (0, Ft.useState)(u),
    f;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, J.jsx)(Nt, {})), (t[11] = f))
    : (f = t[11]);
  let p = r && `[overflow-anchor:none]`,
    m;
  t[12] !== n || t[13] !== p
    ? ((m = h(`relative overflow-clip [contain:content]`, p, n)),
      (t[12] = n),
      (t[13] = p),
      (t[14] = m))
    : (m = t[14]);
  let g = s === `split` ? `split` : `unified`,
    _ = c ? `wrap` : `scroll`,
    v = i ?? `simple`,
    y;
  t[15] !== d ||
  t[16] !== a ||
  t[17] !== m ||
  t[18] !== g ||
  t[19] !== _ ||
  t[20] !== v
    ? ((y = (0, J.jsx)(bt, {
        className: m,
        diffStyle: g,
        overflow: _,
        hunkSeparators: v,
        ...a,
        fileDiff: d,
      })),
      (t[15] = d),
      (t[16] = a),
      (t[17] = m),
      (t[18] = g),
      (t[19] = _),
      (t[20] = v),
      (t[21] = y))
    : (y = t[21]);
  let b;
  return (
    t[22] !== l || t[23] !== y
      ? ((b = (0, J.jsx)(Ae, {
          name: `FileDiff`,
          fallback: f,
          resetKey: l,
          children: y,
        })),
        (t[22] = l),
        (t[23] = y),
        (t[24] = b))
      : (b = t[24]),
    b
  );
}
function Nt() {
  let e = (0, Pt.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, J.jsx)(`div`, {
          className: `flex items-center bg-surface px-3 py-4 text-sm text-secondary`,
          children: (0, J.jsx)(y, {
            id: `codex.diff.renderFailed`,
            defaultMessage: `Diff failed to render`,
            description: `Placeholder text shown when a file diff renderer crashes`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function q(e) {
  let t = (0, Pt.c)(2),
    { kind: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, J.jsx)(R, {
          className: `h-full bg-surface-tertiary py-4 empty:hidden`,
          children:
            n === `binary`
              ? (0, J.jsx)(y, {
                  id: `wham.diff.binaryFile`,
                  defaultMessage: `Binary file not shown`,
                  description: `Text shown when a binary file is not shown.`,
                })
              : n === `rename-without-changes`
                ? (0, J.jsx)(y, {
                    id: `codex.diff.fileRenamedWithoutChanges`,
                    defaultMessage: `File renamed without changes`,
                    description: `Text shown when a file was renamed without content changes.`,
                  })
                : (0, J.jsx)(y, {
                    id: `wham.diff.noContent`,
                    defaultMessage: `No content`,
                    description: `Text shown when a file is empty.`,
                  }),
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var Pt, Ft, J;
function Y() {
  return (Y = e(() => {
    ((Pt = F()),
      ie(),
      (Ft = O()),
      x(),
      ke(),
      Ne(),
      yt(),
      G(),
      ft(),
      lt(),
      vt(),
      le(),
      (J = k()));
  }))();
}
function It(e) {
  let t = (0, Lt.c)(32),
    {
      action: n,
      className: r,
      color: i,
      disabled: o,
      size: s,
      scope: c,
      onClick: l,
    } = e,
    u = i === void 0 ? `ghost` : i,
    d = o !== void 0 && o,
    f = s === void 0 ? `composerSm` : s,
    p = T(),
    m;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Rt.jsx)(Dt, { className: `icon-2xs` })), (t[0] = m))
    : (m = t[0]);
  let h = m;
  if (n === `stage`) {
    let e;
    (t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Rt.jsx)(Me, { className: `icon-2xs` })), (t[1] = e))
      : (e = t[1]),
      (h = e));
  } else if (n === `unstage`) {
    let e;
    (t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Rt.jsx)(a, { className: `icon-2xs` })), (t[2] = e))
      : (e = t[2]),
      (h = e));
  }
  let g;
  if (c === `file`) {
    if (n === `stage`) {
      let e;
      (t[3] === p
        ? (e = t[4])
        : ((e = p.formatMessage({
            id: `diff.actionButton.stageFile`,
            defaultMessage: `Stage file`,
            description: `Tooltip to stage a file using a git action`,
          })),
          (t[3] = p),
          (t[4] = e)),
        (g = e));
    } else if (n === `unstage`) {
      let e;
      (t[5] === p
        ? (e = t[6])
        : ((e = p.formatMessage({
            id: `diff.actionButton.unstageFile`,
            defaultMessage: `Unstage file`,
            description: `Tooltip to unstage a file using a git action`,
          })),
          (t[5] = p),
          (t[6] = e)),
        (g = e));
    } else {
      let e;
      (t[7] === p
        ? (e = t[8])
        : ((e = p.formatMessage({
            id: `diff.actionButton.revertFile`,
            defaultMessage: `Revert file`,
            description: `Tooltip to revert a file using a git action`,
          })),
          (t[7] = p),
          (t[8] = e)),
        (g = e));
    }
  } else if (c === `hunk`) {
    if (n === `stage`) {
      let e;
      (t[9] === p
        ? (e = t[10])
        : ((e = p.formatMessage({
            id: `diff.actionButton.stageHunk`,
            defaultMessage: `Stage`,
            description: `Tooltip to stage a hunk using a git action`,
          })),
          (t[9] = p),
          (t[10] = e)),
        (g = e));
    } else if (n === `unstage`) {
      let e;
      (t[11] === p
        ? (e = t[12])
        : ((e = p.formatMessage({
            id: `diff.actionButton.unstageHunk`,
            defaultMessage: `Unstage`,
            description: `Tooltip to unstage a hunk using a git action`,
          })),
          (t[11] = p),
          (t[12] = e)),
        (g = e));
    } else {
      let e;
      (t[13] === p
        ? (e = t[14])
        : ((e = p.formatMessage({
            id: `diff.actionButton.revertHunk`,
            defaultMessage: `Revert`,
            description: `Tooltip to revert a hunk using a git action`,
          })),
          (t[13] = p),
          (t[14] = e)),
        (g = e));
    }
  } else if (c === `section`) {
    if (n === `stage`) {
      let e;
      (t[15] === p
        ? (e = t[16])
        : ((e = p.formatMessage({
            id: `diff.actionButton.stageSection`,
            defaultMessage: `Stage all`,
            description: `Tooltip to stage a section using a git action`,
          })),
          (t[15] = p),
          (t[16] = e)),
        (g = e));
    } else if (n === `unstage`) {
      let e;
      (t[17] === p
        ? (e = t[18])
        : ((e = p.formatMessage({
            id: `diff.actionButton.unstageSection`,
            defaultMessage: `Unstage all`,
            description: `Tooltip to unstage a section using a git action`,
          })),
          (t[17] = p),
          (t[18] = e)),
        (g = e));
    } else {
      let e;
      (t[19] === p
        ? (e = t[20])
        : ((e = p.formatMessage({
            id: `diff.actionButton.revertSection`,
            defaultMessage: `Revert all`,
            description: `Tooltip to revert a section using a git action`,
          })),
          (t[19] = p),
          (t[20] = e)),
        (g = e));
    }
  }
  let _;
  t[21] !== r ||
  t[22] !== u ||
  t[23] !== d ||
  t[24] !== h ||
  t[25] !== l ||
  t[26] !== f ||
  t[27] !== g
    ? ((_ = (0, Rt.jsx)(v, {
        className: r,
        color: u,
        disabled: d,
        size: f,
        uniform: !0,
        "aria-label": g,
        onClick: l,
        children: h,
      })),
      (t[21] = r),
      (t[22] = u),
      (t[23] = d),
      (t[24] = h),
      (t[25] = l),
      (t[26] = f),
      (t[27] = g),
      (t[28] = _))
    : (_ = t[28]);
  let y;
  return (
    t[29] !== _ || t[30] !== g
      ? ((y = (0, Rt.jsx)(se, { tooltipContent: g, children: _ })),
        (t[29] = _),
        (t[30] = g),
        (t[31] = y))
      : (y = t[31]),
    y
  );
}
var Lt, Rt;
function zt() {
  return (zt = e(() => {
    ((Lt = F()), x(), w(), ee(), oe(), B(), Et(), (Rt = k()));
  }))();
}
async function Bt(e, t) {
  let n = e.get(tn, t.key),
    r = Qt.get(n);
  if (n.fullDiffMetadata$.get() != null || n.fullContentUnavailable$.get())
    return;
  if (r != null && r.snapshotGeneration === t.snapshotGeneration) {
    r.primeDiffHighlightCache = t.primeDiffHighlightCache;
    return;
  }
  let i = {
    primeDiffHighlightCache: t.primeDiffHighlightCache,
    snapshotGeneration: t.snapshotGeneration,
  };
  (Qt.set(n, i),
    n.fullContentLoadFailed$.set(!1),
    n.fullContentUnavailable$.set(!1));
  let a = () => {
    let n = t.getSnapshotGeneration?.();
    return n == null || n === i.snapshotGeneration
      ? null
      : Bt(e, { ...t, getSnapshotGeneration: void 0, snapshotGeneration: n });
  };
  try {
    let e = await (t.fullContentLoader?.load() ??
      Ht({
        diff: t.diff,
        hostConfig: t.hostConfig,
        ignoreWhitespace: t.ignoreWhitespace,
        nextFallbackToDisk: t.nextFallbackToDisk,
        snapshotGeneration: t.snapshotGeneration,
        workspaceRoot: t.workspaceRoot,
      }));
    if (Qt.get(n) !== i) return;
    switch (e.type) {
      case `success`: {
        let t = i.primeDiffHighlightCache;
        for (; t != null; ) {
          if ((await t(e.metadata).catch(() => {}), Qt.get(n) !== i)) return;
          if (i.primeDiffHighlightCache === t) break;
          t = i.primeDiffHighlightCache;
        }
        Qt.get(n) === i && n.fullDiffMetadata$.set(e.metadata);
        break;
      }
      case `unavailable`:
        n.fullContentUnavailable$.set(!0);
        break;
      case `error`: {
        let e = a();
        if (e != null) return await e;
        n.fullContentLoadFailed$.set(!0);
        break;
      }
    }
  } catch {
    if (Qt.get(n) === i) {
      let e = a();
      if (e != null) return await e;
      n.fullContentLoadFailed$.set(!0);
    }
  } finally {
    Qt.get(n) === i && Qt.delete(n);
  }
}
function Vt({
  hostConfig: e,
  nextFallbackToDisk: t,
  reviewFile: n,
  snapshotGeneration: r,
  workspaceRoot: i,
}) {
  if (
    n.changeKind === `added` ||
    n.changeKind === `deleted` ||
    n.changeKind === `unmerged` ||
    n.changeKind === `untracked` ||
    n.additions == null ||
    n.deletions == null ||
    n.additions + n.deletions === 0 ||
    n.additions + n.deletions > 15e3
  )
    return;
  let a = Zt.exec(n.revision),
    o = a?.[1],
    s = a?.[2];
  if (o == null || s == null) return;
  let c = n.previousPath ?? n.path,
    l = n.path,
    u = Ut({
      hostConfig: e,
      nextObjectId: s,
      nextFallbackToDisk: t,
      nextPath: l,
      prevObjectId: o,
      prevPath: c,
      snapshotGeneration: r,
      workspaceRoot: i,
    });
  if (en.has(u)) return;
  let d = Wt({
    cwd: i,
    hostConfig: e,
    maxObjectBytes: Xt,
    requests: [
      { fallbackToDisk: !1, oid: o, path: c },
      { fallbackToDisk: t, oid: s, path: l },
    ],
    snapshotGeneration: r,
  })
    .then((e) =>
      e.some((e) => e.type === `error` && e.error.type === `too-large`)
        ? null
        : e,
    )
    .catch(() => null);
  (en.set(u, d),
    d.then(() => {
      setTimeout(() => {
        en.get(u) === d && en.delete(u);
      }, Yt);
    }));
}
function X({
  diff: e,
  fullContentLoader: t,
  hostConfig: n,
  ignoreWhitespace: r,
  loadFullFilesEnabled: i,
  nextFallbackToDisk: a,
  snapshotGeneration: o,
  workspaceRoot: s,
}) {
  return `${t?.key ?? e.metadata.cacheKey ?? `${e.metadata.name}:${e.metadata.prevObjectId ?? `none`}:${e.metadata.newObjectId ?? `none`}:${e.additions}:${e.deletions}`}:${e.metadata.prevName ?? ``}:${e.metadata.name}:${s ?? ``}:${A(n)}:${a ? `next-disk-fallback` : `next-object-only`}:${r ? `ignore-whitespace` : `exact-whitespace`}:${i ? `full` : `partial`}:${o ?? `unversioned`}`;
}
async function Ht({
  diff: e,
  hostConfig: t,
  ignoreWhitespace: n,
  nextFallbackToDisk: r,
  snapshotGeneration: i,
  workspaceRoot: a,
}) {
  if (!a) return { type: `error` };
  let o = e.metadata.prevName ?? e.metadata.name,
    s = e.metadata.name,
    c = e.metadata.type !== `new` && o !== `/dev/null`,
    l = e.metadata.type !== `deleted` && s !== `/dev/null`;
  if (c && e.metadata.prevObjectId == null) return { type: `unavailable` };
  let u = [],
    d = c
      ? u.push({
          path: o,
          oid: e.metadata.prevObjectId ?? null,
          fallbackToDisk: !1,
        }) - 1
      : null,
    f = l
      ? u.push({
          path: s,
          oid: e.metadata.newObjectId ?? null,
          fallbackToDisk: r || e.metadata.newObjectId == null,
        }) - 1
      : null,
    p = Ut({
      hostConfig: t,
      nextObjectId: e.metadata.newObjectId,
      nextFallbackToDisk: r,
      nextPath: s,
      prevObjectId: e.metadata.prevObjectId,
      prevPath: o,
      snapshotGeneration: i,
      workspaceRoot: a,
    }),
    m = en.get(p);
  m != null && en.delete(p);
  let h =
      (await m) ??
      (await Wt({ cwd: a, hostConfig: t, requests: u, snapshotGeneration: i })),
    g = (e) => (e == null ? xt() : (h[e] ?? Kt())),
    _ = g(d),
    v = g(f);
  if (
    (_.type === `error` && qt(_.error)) ||
    (v.type === `error` && qt(v.error))
  )
    return { type: `unavailable` };
  if (_.type === `error` || v.type === `error`) return { type: `error` };
  let y = Ct(e.metadata, _.lines, v.lines, { ignoreWhitespace: n });
  return y == null ? { type: `unavailable` } : { type: `success`, metadata: y };
}
function Ut({
  hostConfig: e,
  nextObjectId: t,
  nextFallbackToDisk: n,
  nextPath: r,
  prevObjectId: i,
  prevPath: a,
  snapshotGeneration: o,
  workspaceRoot: s,
}) {
  return JSON.stringify([A(e), s, o ?? null, a, r, i, t, n]);
}
function Wt({
  cwd: e,
  hostConfig: t,
  maxObjectBytes: n,
  requests: r,
  snapshotGeneration: i,
}) {
  let a = JSON.stringify([A(t), e, n ?? null, i ?? null]),
    o = $t.get(a);
  if (o == null) {
    ((o = {
      cwd: e,
      hostConfig: t,
      maxObjectBytes: n,
      snapshotGeneration: i,
      waiters: [],
    }),
      $t.set(a, o));
    let r = o;
    setTimeout(() => {
      $t.get(a) === r && Gt(a, r);
    }, Jt);
  }
  let s = o;
  return new Promise((e, t) => {
    s.waiters.push({ reject: t, requests: r, resolve: e });
  });
}
async function Gt(e, t) {
  let n = 0;
  try {
    for (; n < t.waiters.length; ) {
      let e = n,
        r = 0;
      for (
        ;
        e < t.waiters.length &&
        (e === n || r + (t.waiters[e]?.requests.length ?? 0) <= 4);

      )
        ((r += t.waiters[e]?.requests.length ?? 0), (e += 1));
      let i = t.waiters.slice(n, e),
        a = await o(`git`).request({
          method: `cat-file`,
          params: {
            cwd: t.cwd,
            hostConfig: t.hostConfig,
            maxObjectBytes: t.maxObjectBytes,
            operationSource: `thread_diff`,
            requests: i.flatMap((e) => e.requests),
            snapshotGeneration: t.snapshotGeneration,
          },
        }),
        s = 0;
      for (let e of i)
        (e.resolve(a.slice(s, s + e.requests.length)),
          (s += e.requests.length));
      n = e;
    }
  } catch (e) {
    let r = e instanceof Error ? e : Error(String(e));
    for (let e of t.waiters.slice(n)) e.reject(r);
  } finally {
    $t.delete(e);
  }
}
function Kt() {
  return { type: `error`, error: { type: `unknown` } };
}
function qt(e) {
  switch (e.type) {
    case `unknown`:
      return !1;
    case `not-found`:
    case `too-large`:
      return !0;
  }
}
var Jt, Yt, Xt, Zt, Qt, $t, en, tn;
function Z() {
  return (Z = e(() => {
    (me(),
      we(),
      g(),
      E(),
      N(),
      Le(),
      St(),
      (Jt = 40),
      (Yt = 1e4),
      (Xt = Math.min(Be, Ge / 2)),
      (Zt =
        /^(?:branch|commit|staged|unstaged):[A-Z]:\d{6}:([0-9a-f]+):\d{6}:([0-9a-f]+)$/),
      (Qt = new WeakMap()),
      ($t = new Map()),
      (en = new Map()),
      (tn = n(
        m,
        (e, { signal: t }) => ({
          fullDiffMetadata$: t(null),
          fullContentLoadFailed$: t(!1),
          fullContentUnavailable$: t(!1),
          key: e,
        }),
        { autoDispose: 6e4 },
      )));
  }))();
}
function nn(e) {
  let t = (0, an.c)(22),
    { onCopyPath: n, onOpen: r, onToggle: i, open: a, openLabel: o } = e,
    s = T(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `codex.diff.fileHeader.actions`,
        defaultMessage: `File actions`,
        description: `Accessible label for the diff file actions menu`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Q.jsx)(pe, {})), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] === c
    ? (u = t[4])
    : ((u = (0, Q.jsx)(v, {
        "aria-label": c,
        color: `ghostTertiary`,
        size: `iconCircleSm`,
        children: l,
      })),
      (t[3] = c),
      (t[4] = u));
  let d;
  t[5] === n
    ? (d = t[6])
    : ((d =
        n == null
          ? null
          : (0, Q.jsx)(ue.Item, {
              onSelect: n,
              children: (0, Q.jsx)(y, {
                id: `codex.diff.fileHeader.menu.copyPath`,
                defaultMessage: `Copy path`,
                description: `Menu item to copy the path of a diff file`,
              }),
            })),
      (t[5] = n),
      (t[6] = d));
  let f;
  t[7] !== r || t[8] !== o
    ? ((f =
        r == null
          ? null
          : (0, Q.jsx)(ue.Item, {
              onSelect: r,
              children:
                o ??
                (0, Q.jsx)(y, {
                  id: `codex.diff.fileHeader.menu.openFile`,
                  defaultMessage: `Open in editor`,
                  description: `Menu item to open a diff file in the editor`,
                }),
            })),
      (t[7] = r),
      (t[8] = o),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === i ? (p = t[11]) : ((p = () => i()), (t[10] = i), (t[11] = p));
  let m;
  t[12] === a
    ? (m = t[13])
    : ((m = (0, Q.jsx)(y, {
        id: `codex.diff.fileHeader.menu.toggle`,
        defaultMessage: `{expanded, select, true {Collapse file} other {Expand file}}`,
        description: `Menu item to expand or collapse a file diff`,
        values: { expanded: a },
      })),
      (t[12] = a),
      (t[13] = m));
  let h;
  t[14] !== p || t[15] !== m
    ? ((h = (0, Q.jsx)(ue.Item, { onSelect: p, children: m })),
      (t[14] = p),
      (t[15] = m),
      (t[16] = h))
    : (h = t[16]);
  let g;
  return (
    t[17] !== u || t[18] !== d || t[19] !== f || t[20] !== h
      ? ((g = (0, Q.jsx)(`div`, {
          className: `shrink-0`,
          role: `presentation`,
          onClick: rn,
          children: (0, Q.jsxs)(ve, {
            align: `end`,
            contentWidth: `menu`,
            triggerButton: u,
            children: [d, f, h],
          }),
        })),
        (t[17] = u),
        (t[18] = d),
        (t[19] = f),
        (t[20] = h),
        (t[21] = g))
      : (g = t[21]),
    g
  );
}
function rn(e) {
  return e.stopPropagation();
}
var an, Q;
function on() {
  return (on = e(() => {
    ((an = F()), x(), w(), be(), I(), (Q = k()));
  }))();
}
function sn(e, t) {
  if (t.side == null) return;
  let [n, r] = [cn(e, t.side, t.start), cn(e, t.endSide ?? t.side, t.end)].sort(
      (e, t) => e.section - t.section || e.additionLine - t.additionLine,
    ),
    i = [];
  for (let t = n.section; t <= r.section; t += 1) {
    let a = Math.floor(t / 2),
      o = e.hunks[a];
    if (t % 2 == 1) {
      i.push(ln(e, o));
      continue;
    }
    if (e.isPartial) continue;
    let s = e.hunks[a - 1],
      c = s == null ? 0 : s.additionStart + Math.max(s.additionCount - 1, 0),
      l = s == null ? 0 : s.deletionStart + Math.max(s.deletionCount - 1, 0),
      u =
        o == null
          ? e.additionLines.length
          : o.additionStart - (o.additionCount === 0 ? 0 : 1),
      d = t === n.section ? Math.max(c, n.additionLine - 1 - dn) : c,
      f = t === r.section ? Math.min(u, r.additionLine + dn) : u,
      p = f - d;
    if (p <= 0) continue;
    let m = d + 1 + l - c;
    i.push(
      [
        `@@ -${m},${p} +${d + 1},${p} @@`,
        ...e.additionLines.slice(d, f).flatMap((t, n) => {
          let r = e.deletionLines[m - 1 + n];
          return r === t ? [` ${un(t)}`] : [`-${un(r)}`, `+${un(t)}`];
        }),
      ].join(`
`),
    );
  }
  return i.length > 0
    ? i.join(`
`)
    : void 0;
}
function cn(e, t, n) {
  let r = 0;
  for (let [i, a] of e.hunks.entries()) {
    let e = t === `additions` ? a.additionStart : a.deletionStart,
      o = t === `additions` ? a.additionCount : a.deletionCount,
      s = e - (o === 0 ? 0 : 1);
    if (n <= s) return { section: i * 2, additionLine: n + r };
    if (n <= s + o) return { section: i * 2 + 1, additionLine: 0 };
    t === `deletions` &&
      (r =
        a.additionStart +
        Math.max(a.additionCount - 1, 0) -
        a.deletionStart -
        Math.max(a.deletionCount - 1, 0));
  }
  return { section: e.hunks.length * 2, additionLine: n + r };
}
function ln(e, t) {
  let n = [
    un(
      t.hunkSpecs ??
        `@@ -${t.deletionStart},${t.deletionCount} +${t.additionStart},${t.additionCount} @@`,
    ),
  ];
  for (let r of t.hunkContent) {
    if (r.type === `context`) {
      let t = e.additionLines.slice(
        r.additionLineIndex,
        r.additionLineIndex + r.lines,
      );
      n.push(...t.map((e) => ` ${un(e)}`));
      continue;
    }
    let t = e.deletionLines.slice(
        r.deletionLineIndex,
        r.deletionLineIndex + r.deletions,
      ),
      i = e.additionLines.slice(
        r.additionLineIndex,
        r.additionLineIndex + r.additions,
      );
    n.push(...t.map((e) => `-${un(e)}`), ...i.map((e) => `+${un(e)}`));
  }
  return n.join(`
`);
}
function un(e) {
  return e.replace(/\r?\n$/, ``);
}
var dn;
function fn() {
  return (fn = e(() => {
    dn = 3;
  }))();
}
function pn(e) {
  let t = e.additionStart,
    n = e.deletionStart,
    r = null;
  for (let i of e.hunkContent) {
    if (i.type === `context`) {
      ((t += i.lines), (n += i.lines));
      continue;
    }
    let a = mn({
        side: `additions`,
        start: t,
        count: i.additions,
        noEofLineNumber: e.noEOFCRAdditions
          ? e.additionStart + e.additionCount - 1
          : null,
      }),
      o = mn({
        side: `deletions`,
        start: n,
        count: i.deletions,
        noEofLineNumber: e.noEOFCRDeletions
          ? e.deletionStart + e.deletionCount - 1
          : null,
      });
    ((t += i.additions), (n += i.deletions));
    let s = a ?? o;
    s != null && (r = s);
  }
  return r;
}
function mn({ side: e, start: t, count: n, noEofLineNumber: r }) {
  if (n === 0) return null;
  let i = t + n - 1,
    a = i === r ? i - 1 : i;
  return a < t ? null : { side: e, lineNumber: a };
}
function hn(e, t) {
  let n = (0, gn.c)(6),
    r,
    i;
  (n[0] !== e || n[1] !== t
    ? ((r = () => {
        let n = function (n) {
          let r = n.detail.scope;
          (t && r !== t) || ((t || !r) && e(n.detail.open));
        };
        return (
          window.addEventListener(vn, n),
          () => {
            window.removeEventListener(vn, n);
          }
        );
      }),
      (i = [e, t]),
      (n[0] = e),
      (n[1] = t),
      (n[2] = r),
      (n[3] = i))
    : ((r = n[2]), (i = n[3])),
    (0, _n.useEffect)(r, i));
  let a;
  return (
    n[4] === t
      ? (a = n[5])
      : ((a = (e) => {
          let n = new CustomEvent(vn, { detail: { open: e, scope: t } });
          window.dispatchEvent(n);
        }),
        (n[4] = t),
        (n[5] = a)),
    a
  );
}
var gn, _n, vn;
function yn() {
  return (yn = e(() => {
    ((gn = F()), (_n = O()), (vn = `wham-toggle-all-diffs`));
  }))();
}
function bn(e) {
  let t = (0, Un.c)(211),
    {
      containerClassName: n,
      diffViewClassName: i,
      diff: a,
      viewType: o,
      stickyHeader: c,
      hunkSeparators: u,
      enableComments: f,
      allowCommentDrafts: p,
      comments: m,
      modelComments: g,
      readonlyComments: _,
      submittingCommentKeys: v,
      onCommentsChange: y,
      commentAuthorLabel: x,
      commentAuthorAvatarUrl: S,
      onReadonlyCommentReply: C,
      renderReadonlyComment: w,
      renderReadonlyCommentActions: ee,
      renderReadonlyCommentBody: te,
      open: E,
      diffViewWrap: re,
      showHunkActions: ie,
      showFileActions: ae,
      fileActionsDisabled: oe,
      onHunkAction: se,
      onPostRender: le,
      hunkActionsVariant: ue,
      cwd: D,
      workspaceRoot: O,
      richPreviewEnabled: de,
      roundedCorners: fe,
      background: pe,
      diffSurface: k,
      disableNativeContextMenu: me,
      onRequestChanges: he,
      onCopyPath: A,
      onToggleWrap: ge,
      onDirectFileToggle: N,
      onOpenChange: P,
      expandScope: ve,
      conversationId: be,
      hostConfig: Se,
      hostId: Ce,
      loadFullContent: F,
      fullContentLoader: we,
      showPartialWhileLoadingFullContent: I,
      fullContentNextFallbackToDisk: Te,
      fullContentIgnoreWhitespace: Ee,
      reviewPath: L,
      getFullContentSnapshotGeneration: R,
      fullContentSnapshotGeneration: De,
      metrics: Oe,
      displayPathOverride: ke,
      isLoading: z,
      openFilePathOverride: Ae,
      onLoadRetry: B,
      showLoadError: V,
      headerEndContent: Me,
      headerEndContentOpenOnClick: H,
      headerOpenAction: Ne,
      headerVariant: Pe,
      showHeaderDiffStats: Fe,
      preserveHeaderPositionOnToggle: Ie,
    } = e,
    Le = f !== void 0 && f,
    Be = p === void 0 ? Le : p,
    Ve = re !== void 0 && re,
    He = ie !== void 0 && ie,
    Ue = ae === void 0 ? He : ae,
    We = oe !== void 0 && oe,
    U = ue === void 0 ? `unstaged` : ue,
    Ge = O === void 0 ? null : O,
    Ke = de !== void 0 && de,
    qe = fe === void 0 || fe,
    Ye = pe === void 0 || pe,
    Ze = k === void 0 ? `main` : k,
    $e = me !== void 0 && me,
    et = F === void 0 || F,
    tt = I !== void 0 && I,
    nt = Te !== void 0 && Te,
    rt = Ee !== void 0 && Ee,
    at = z !== void 0 && z,
    ct = V !== void 0 && V,
    lt = Pe === void 0 ? `default` : Pe,
    dt = Fe === void 0 || Fe,
    ft = Ie !== void 0 && Ie,
    W = _e(s),
    pt = Xe() == null ? d : Wn.Fragment,
    mt = lt === `full-review`,
    [vt, yt] = (0, Wn.useState)(Ve),
    [bt, xt] = (0, Wn.useState)(!1),
    St = (0, Wn.useRef)(null),
    Ct = (0, Wn.useRef)(null),
    wt = (0, Wn.useRef)(Sn),
    { platform: Tt } = b(),
    Et = hn(P, ve),
    Dt = T(),
    Ot = xe(),
    kt = a.metadata.type === `deleted`,
    At = a.metadata.name,
    jt;
  t[0] !== D || t[1] !== At
    ? ((jt = At && At !== `/dev/null` ? ye(At, D ?? void 0) : At),
      (t[0] = D),
      (t[1] = At),
      (t[2] = jt))
    : (jt = t[2]);
  let G = jt,
    K = ke ?? G ?? At ?? ``,
    Mt;
  t[3] === K
    ? (Mt = t[4])
    : ((Mt = K && !l(K) ? K : null), (t[3] = K), (t[4] = Mt));
  let Nt = Mt,
    q,
    Pt;
  t[5] !== D || t[6] !== a.metadata.prevName || t[7] !== a.metadata.type
    ? ((q =
        (a.metadata.type === `rename-pure` ||
          a.metadata.type === `rename-changed`) &&
        a.metadata.prevName != null
          ? ye(a.metadata.prevName, D ?? void 0)
          : null),
      (Pt = q == null ? null : (j(q).split(`/`).pop() ?? q)),
      (t[5] = D),
      (t[6] = a.metadata.prevName),
      (t[7] = a.metadata.type),
      (t[8] = q),
      (t[9] = Pt))
    : ((q = t[8]), (Pt = t[9]));
  let Ft = Pt,
    J;
  bb0: {
    if (Ae !== void 0) {
      if (Ae == null) {
        J = null;
        break bb0;
      }
      let e = Tt === `windows`,
        n;
      (t[10] !== Ae || t[11] !== e
        ? ((n = ne(``, Ae, e)), (t[10] = Ae), (t[11] = e), (t[12] = n))
        : (n = t[12]),
        (J = n));
      break bb0;
    }
    if (G === `/dev/null` || !D) {
      J = G;
      break bb0;
    }
    let e = Tt === `windows`,
      n;
    (t[13] !== D || t[14] !== e || t[15] !== G
      ? ((n = ne(D, G, e)), (t[13] = D), (t[14] = e), (t[15] = G), (t[16] = n))
      : (n = t[16]),
      (J = n));
  }
  let Y = J,
    It;
  t[17] === K
    ? (It = t[18])
    : ((It = j(K).split(`/`).pop() ?? K), (t[17] = K), (t[18] = It));
  let Lt = It,
    Rt = q == null ? K : `${q}${Jn}${K}`,
    zt = Ft == null ? Lt : `${Ft}${Jn}${Lt}`,
    Bt;
  t[19] !== Lt || t[20] !== K || t[21] !== Ft || t[22] !== q
    ? ((Bt =
        q == null || Ft == null
          ? [{ fileName: Lt, path: K }]
          : [
              { fileName: Ft, path: q },
              { fileName: Lt, path: K },
            ]),
      (t[19] = Lt),
      (t[20] = K),
      (t[21] = Ft),
      (t[22] = q),
      (t[23] = Bt))
    : (Bt = t[23]);
  let Vt = Bt,
    X = Ce ?? Se?.id,
    Ht,
    Ut;
  (t[24] === Ve
    ? ((Ht = t[25]), (Ut = t[26]))
    : ((Ht = () => {
        yt(Ve);
      }),
      (Ut = [Ve]),
      (t[24] = Ve),
      (t[25] = Ht),
      (t[26] = Ut)),
    (0, Wn.useEffect)(Ht, Ut));
  let Wt = D ?? null,
    Gt;
  t[27] !== X || t[28] !== Y || t[29] !== Wt
    ? ((Gt = { cwd: Wt, hostId: X, openPath: Y }),
      (t[27] = X),
      (t[28] = Y),
      (t[29] = Wt),
      (t[30] = Gt))
    : (Gt = t[30]);
  let Kt = ce(ht, Gt),
    qt;
  t[31] !== D || t[32] !== X || t[33] !== Y || t[34] !== W
    ? ((qt = async () => {
        try {
          return await ut(W, { cwd: D ?? null, hostId: X, openPath: Y });
        } catch {
          return null;
        }
      }),
      (t[31] = D),
      (t[32] = X),
      (t[33] = Y),
      (t[34] = W),
      (t[35] = qt))
    : (qt = t[35]);
  let Jt = M(qt),
    Yt = !!Y && Y !== `/dev/null`,
    Xt;
  t[36] !== A || t[37] !== Y
    ? ((Xt = () => {
        if (Y && Y !== `/dev/null`) {
          if (A) {
            A(Y);
            return;
          }
          r(Y);
        }
      }),
      (t[36] = A),
      (t[37] = Y),
      (t[38] = Xt))
    : (Xt = t[38]);
  let Zt = Xt,
    Qt;
  t[39] === Nt
    ? (Qt = t[40])
    : ((Qt =
        Nt == null
          ? void 0
          : () => {
              r(Nt);
            }),
      (t[39] = Nt),
      (t[40] = Qt));
  let $t = Qt,
    en;
  t[41] === ge
    ? (en = t[42])
    : ((en = () => {
        if (ge) {
          ge();
          return;
        }
        yt(xn);
      }),
      (t[41] = ge),
      (t[42] = en));
  let tn = en,
    Z = kt ? (a.firstDeletionLine ?? 1) : (a.firstAdditionLine ?? 1),
    nn;
  t[43] !== D || t[44] !== X || t[45] !== Y || t[46] !== W
    ? ((nn = (e) => {
        let { lineNumber: t, event: n } = e;
        Y && Hn(n) && gt(W, { path: Y, line: t, cwd: D ?? null, hostId: X });
      }),
      (t[43] = D),
      (t[44] = X),
      (t[45] = Y),
      (t[46] = W),
      (t[47] = nn))
    : (nn = t[47]);
  let rn = M(nn),
    an;
  t[48] !== D || t[49] !== Z || t[50] !== X || t[51] !== Y || t[52] !== W
    ? ((an = (e, t, n) => {
        if (!Y) return;
        let r = St.current ?? Z;
        ((St.current = null),
          st(W, {
            cwd: D ?? null,
            hostId: X,
            line: r,
            openPath: Y,
            appPath: n,
            persistPreferred: t,
            target: e,
          }));
      }),
      (t[48] = D),
      (t[49] = Z),
      (t[50] = X),
      (t[51] = Y),
      (t[52] = W),
      (t[53] = an))
    : (an = t[53]);
  let Q = M(an),
    on;
  t[54] !== D ||
  t[55] !== Z ||
  t[56] !== X ||
  t[57] !== Jt ||
  t[58] !== Y ||
  t[59] !== Kt ||
  t[60] !== W
    ? ((on = () => {
        Y &&
          Jt().then((e) => {
            let { primaryTarget: t } = ot({
              data: e,
              preferredTargetOverride: Kt,
            });
            gt(W, {
              cwd: D ?? null,
              hostId: X,
              line: Z,
              path: Y,
              target: t?.target,
              appPath: t?.appPath,
            });
          });
      }),
      (t[54] = D),
      (t[55] = Z),
      (t[56] = X),
      (t[57] = Jt),
      (t[58] = Y),
      (t[59] = Kt),
      (t[60] = W),
      (t[61] = on))
    : (on = t[61]);
  let sn = on,
    cn;
  t[62] === rn
    ? (cn = t[63])
    : ((cn = (e) => {
        rn(e);
      }),
      (t[62] = rn),
      (t[63] = cn));
  let ln = cn,
    un;
  t[64] === rn
    ? (un = t[65])
    : ((un = (e) => {
        rn(e);
      }),
      (t[64] = rn),
      (t[65] = un));
  let dn = un,
    fn;
  t[66] !== Et ||
  t[67] !== N ||
  t[68] !== P ||
  t[69] !== E ||
  t[70] !== ft ||
  t[71] !== Ot
    ? ((fn = (e) => {
        let t = !E;
        if ((ft && e != null && Je(e.currentTarget, Ot), e?.altKey)) {
          Et(t);
          return;
        }
        (P(t), N?.(t));
      }),
      (t[66] = Et),
      (t[67] = N),
      (t[68] = P),
      (t[69] = E),
      (t[70] = ft),
      (t[71] = Ot),
      (t[72] = fn))
    : (fn = t[72]);
  let pn = M(fn),
    mn;
  t[73] !== D ||
  t[74] !== Z ||
  t[75] !== X ||
  t[76] !== Y ||
  t[77] !== W ||
  t[78] !== pn
    ? ((mn = (e) => {
        (e.stopPropagation(), pn(e));
      }),
      (t[73] = D),
      (t[74] = Z),
      (t[75] = X),
      (t[76] = Y),
      (t[77] = W),
      (t[78] = pn),
      (t[79] = mn))
    : (mn = t[79]);
  let gn = M(mn),
    _n;
  t[80] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_n = () => {
        wt.current();
      }),
      (t[80] = _n))
    : (_n = t[80]);
  let vn = _n,
    yn;
  t[81] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((yn = (e) => {
        let t =
          typeof e.nativeEvent.composedPath == `function`
            ? e.nativeEvent.composedPath()
            : [e.target];
        St.current = it(t);
      }),
      (t[81] = yn))
    : (yn = t[81]);
  let bn = yn,
    wn;
  t[82] !== D || t[83] !== Se || t[84] !== kt || t[85] !== Y
    ? ((wn =
        !kt && D != null && Se != null && Y != null
          ? { cwd: D, hostConfig: Se, path: Y }
          : null),
      (t[82] = D),
      (t[83] = Se),
      (t[84] = kt),
      (t[85] = Y),
      (t[86] = wn))
    : (wn = t[86]);
  let Tn;
  t[87] !== Yt ||
  t[88] !== D ||
  t[89] !== Z ||
  t[90] !== X ||
  t[91] !== kt ||
  t[92] !== Y ||
  t[93] !== W
    ? ((Tn =
        Yt && !kt && Y != null
          ? () => {
              let e = {
                scope: W,
                path: Y,
                cwd: D ?? null,
                hostId: X,
                line: St.current ?? Z,
                openInSidePanel: !0,
              };
              return ze(e)
                ? () => {
                    ((St.current = null), Re(e));
                  }
                : null;
            }
          : void 0),
      (t[87] = Yt),
      (t[88] = D),
      (t[89] = Z),
      (t[90] = X),
      (t[91] = kt),
      (t[92] = Y),
      (t[93] = W),
      (t[94] = Tn))
    : (Tn = t[94]);
  let En;
  t[95] === o
    ? (En = t[96])
    : ((En =
        o === `auto`
          ? (e) =>
              je({
                axis: `width`,
                target: e,
                onChange: (e) => {
                  let { width: t } = e;
                  return xt(t >= Qn);
                },
              })
          : void 0),
      (t[95] = o),
      (t[96] = En));
  let On = qe && (mt ? `rounded-b-lg` : `rounded-lg`),
    kn = mt && E && `pb-0.5`,
    An;
  t[97] !== n || t[98] !== On || t[99] !== kn
    ? ((An = h(`group/file-diff flex flex-col overflow-clip`, On, kn, n)),
      (t[97] = n),
      (t[98] = On),
      (t[99] = kn),
      (t[100] = An))
    : (An = t[100]);
  let jn;
  t[101] !== Ye || t[102] !== Ze
    ? ((jn = Qe(Ye, Ze)), (t[101] = Ye), (t[102] = Ze), (t[103] = jn))
    : (jn = t[103]);
  let Mn = `var(--codex-diffs-surface-override, ${jn})`,
    Nn = Ye ? `var(--codex-diffs-surface)` : void 0,
    Pn;
  t[104] !== Mn || t[105] !== Nn
    ? ((Pn = { "--codex-diffs-surface": Mn, backgroundColor: Nn }),
      (t[104] = Mn),
      (t[105] = Nn),
      (t[106] = Pn))
    : (Pn = t[106]);
  let Fn;
  t[107] !== H || t[108] !== N || t[109] !== P || t[110] !== E
    ? ((Fn = (e) => {
        (e.stopPropagation(), H != null && (P(H), H !== E && N?.(H)));
      }),
      (t[107] = H),
      (t[108] = N),
      (t[109] = P),
      (t[110] = E),
      (t[111] = Fn))
    : (Fn = t[111]);
  let In;
  t[112] !== a.metadata.name || t[113] !== se
    ? ((In = (e) => {
        se?.({ path: a.metadata.name, action: e, scope: `file` });
      }),
      (t[112] = a.metadata.name),
      (t[113] = se),
      (t[114] = In))
    : (In = t[114]);
  let Ln = Yt,
    Rn;
  t[115] === Dt
    ? (Rn = t[116])
    : ((Rn = Dt.formatMessage({
        id: `diff.fileHeader.toggle`,
        defaultMessage: `Toggle file diff`,
        description: `Button label for toggling the file diff section`,
      })),
      (t[115] = Dt),
      (t[116] = Rn));
  let zn;
  t[117] !== a ||
  t[118] !== We ||
  t[119] !== $t ||
  t[120] !== gn ||
  t[121] !== sn ||
  t[122] !== zt ||
  t[123] !== Rt ||
  t[124] !== Vt ||
  t[125] !== Me ||
  t[126] !== Ne ||
  t[127] !== lt ||
  t[128] !== U ||
  t[129] !== at ||
  t[130] !== E ||
  t[131] !== Ue ||
  t[132] !== dt ||
  t[133] !== c ||
  t[134] !== Fn ||
  t[135] !== In ||
  t[136] !== Ln ||
  t[137] !== Rn ||
  t[138] !== pn ||
  t[139] !== G
    ? ((zn = (0, $.jsx)(Cn, {
        diff: a,
        displayFileName: zt,
        displayPath: Rt,
        displayPathParts: Vt,
        onFileNameClick: gn,
        onOpenInEditor: sn,
        headerEndContent: Me,
        onHeaderEndContentClick: Fn,
        headerOpenAction: Ne,
        fileActionsDisabled: We,
        onCopyPath: $t,
        onFileToggle: pn,
        onFileAction: In,
        open: E,
        stickyHeader: c,
        showOpenInButton: Ln,
        showDiffStats: dt,
        toggleAriaLabel: Rn,
        workspaceRelativePath: G,
        showFileActions: Ue,
        hunkActionsVariant: U,
        headerVariant: lt,
        isLoading: at,
      })),
      (t[117] = a),
      (t[118] = We),
      (t[119] = $t),
      (t[120] = gn),
      (t[121] = sn),
      (t[122] = zt),
      (t[123] = Rt),
      (t[124] = Vt),
      (t[125] = Me),
      (t[126] = Ne),
      (t[127] = lt),
      (t[128] = U),
      (t[129] = at),
      (t[130] = E),
      (t[131] = Ue),
      (t[132] = dt),
      (t[133] = c),
      (t[134] = Fn),
      (t[135] = In),
      (t[136] = Ln),
      (t[137] = Rn),
      (t[138] = pn),
      (t[139] = G),
      (t[140] = zn))
    : (zn = t[140]);
  let Bn;
  t[141] !== Be ||
  t[142] !== bt ||
  t[143] !== Yt ||
  t[144] !== S ||
  t[145] !== x ||
  t[146] !== m ||
  t[147] !== be ||
  t[148] !== D ||
  t[149] !== a ||
  t[150] !== i ||
  t[151] !== Le ||
  t[152] !== rt ||
  t[153] !== we ||
  t[154] !== nt ||
  t[155] !== De ||
  t[156] !== R ||
  t[157] !== ln ||
  t[158] !== dn ||
  t[159] !== sn ||
  t[160] !== Se ||
  t[161] !== U ||
  t[162] !== u ||
  t[163] !== at ||
  t[164] !== et ||
  t[165] !== Oe ||
  t[166] !== g ||
  t[167] !== y ||
  t[168] !== se ||
  t[169] !== B ||
  t[170] !== le ||
  t[171] !== C ||
  t[172] !== he ||
  t[173] !== E ||
  t[174] !== Y ||
  t[175] !== _ ||
  t[176] !== w ||
  t[177] !== ee ||
  t[178] !== te ||
  t[179] !== L ||
  t[180] !== Ke ||
  t[181] !== He ||
  t[182] !== ct ||
  t[183] !== tt ||
  t[184] !== v ||
  t[185] !== mt ||
  t[186] !== o ||
  t[187] !== Ge ||
  t[188] !== vt
    ? ((Bn = E
        ? (0, $.jsx)(Dn, {
            canOpenFile: Yt,
            comments: m,
            modelComments: g,
            conversationId: be,
            cwd: D,
            workspaceRoot: Ge,
            diff: a,
            diffViewClassName: i,
            enableComments: Le,
            allowCommentDrafts: Be,
            handleLineClick: ln,
            handleLineNumberClick: dn,
            hostConfig: Se,
            hoveredLineRef: Ct,
            hunkActionsVariant: U,
            hunkSeparators: u,
            loadFullContent: et,
            fullContentLoader: we,
            showPartialWhileLoadingFullContent: tt,
            fullContentNextFallbackToDisk: nt,
            fullContentIgnoreWhitespace: rt,
            reviewPath: L,
            getFullContentSnapshotGeneration: R,
            fullContentSnapshotGeneration: De,
            readonlyComments: _,
            submittingCommentKeys: v,
            onCommentsChange: y,
            commentAuthorLabel: x,
            commentAuthorAvatarUrl: S,
            isLoading: at,
            onReadonlyCommentReply: C,
            renderReadonlyComment: w,
            renderReadonlyCommentActions: ee,
            renderReadonlyCommentBody: te,
            onLoadRetry: B,
            onHunkAction: se,
            onPostRender: le,
            onOpenInEditor: sn,
            onRequestChanges: he,
            openFilePath: Y ?? null,
            open: E,
            requestChangesRef: wt,
            richPreviewEnabled: Ke,
            showHunkActions: He,
            showLoadError: ct,
            useReviewLineInfoSeparators: mt,
            viewType:
              o === `split` ||
              (o === `auto` && bt && a.additions > 0 && a.deletions > 0)
                ? `split`
                : `unified`,
            wrapLines: vt,
            metrics: Oe,
          })
        : null),
      (t[141] = Be),
      (t[142] = bt),
      (t[143] = Yt),
      (t[144] = S),
      (t[145] = x),
      (t[146] = m),
      (t[147] = be),
      (t[148] = D),
      (t[149] = a),
      (t[150] = i),
      (t[151] = Le),
      (t[152] = rt),
      (t[153] = we),
      (t[154] = nt),
      (t[155] = De),
      (t[156] = R),
      (t[157] = ln),
      (t[158] = dn),
      (t[159] = sn),
      (t[160] = Se),
      (t[161] = U),
      (t[162] = u),
      (t[163] = at),
      (t[164] = et),
      (t[165] = Oe),
      (t[166] = g),
      (t[167] = y),
      (t[168] = se),
      (t[169] = B),
      (t[170] = le),
      (t[171] = C),
      (t[172] = he),
      (t[173] = E),
      (t[174] = Y),
      (t[175] = _),
      (t[176] = w),
      (t[177] = ee),
      (t[178] = te),
      (t[179] = L),
      (t[180] = Ke),
      (t[181] = He),
      (t[182] = ct),
      (t[183] = tt),
      (t[184] = v),
      (t[185] = mt),
      (t[186] = o),
      (t[187] = Ge),
      (t[188] = vt),
      (t[189] = Bn))
    : (Bn = t[189]);
  let Vn;
  t[190] !== pt || t[191] !== Bn
    ? ((Vn = (0, $.jsx)(pt, { children: Bn })),
      (t[190] = pt),
      (t[191] = Bn),
      (t[192] = Vn))
    : (Vn = t[192]);
  let Gn;
  t[193] !== En ||
  t[194] !== An ||
  t[195] !== Pn ||
  t[196] !== zn ||
  t[197] !== Vn
    ? ((Gn = (0, $.jsxs)(`div`, {
        ref: En,
        onContextMenu: bn,
        className: An,
        style: Pn,
        children: [zn, Vn],
      })),
      (t[193] = En),
      (t[194] = An),
      (t[195] = Pn),
      (t[196] = zn),
      (t[197] = Vn),
      (t[198] = Gn))
    : (Gn = t[198]);
  let Kn;
  return (
    t[199] !== Yt ||
    t[200] !== $e ||
    t[201] !== Q ||
    t[202] !== Zt ||
    t[203] !== $t ||
    t[204] !== tn ||
    t[205] !== Jt ||
    t[206] !== Kt ||
    t[207] !== wn ||
    t[208] !== Tn ||
    t[209] !== Gn
      ? ((Kn = (0, $.jsx)(_t, {
          canOpenFile: Yt,
          githubFileLookup: wn,
          loadOpenTargets: Jt,
          preferredTargetOverride: Kt,
          onRequestChanges: vn,
          onCopyPath: Zt,
          onCopyRelativePath: $t,
          onToggleWrap: tn,
          getOpenInNewTab: Tn,
          handleOpenInTarget: Q,
          disableNative: $e,
          children: Gn,
        })),
        (t[199] = Yt),
        (t[200] = $e),
        (t[201] = Q),
        (t[202] = Zt),
        (t[203] = $t),
        (t[204] = tn),
        (t[205] = Jt),
        (t[206] = Kt),
        (t[207] = wn),
        (t[208] = Tn),
        (t[209] = Gn),
        (t[210] = Kn))
      : (Kn = t[210]),
    Kn
  );
}
function xn(e) {
  return !e;
}
function Sn() {}
function Cn(e) {
  let n = (0, Un.c)(117),
    {
      diff: r,
      displayFileName: i,
      displayPath: a,
      displayPathParts: o,
      fileActionsDisabled: s,
      headerEndContent: c,
      onHeaderEndContentClick: l,
      headerOpenAction: u,
      headerVariant: d,
      hunkActionsVariant: f,
      isLoading: p,
      onCopyPath: m,
      onFileAction: g,
      onFileNameClick: _,
      onOpenInEditor: y,
      onFileToggle: b,
      open: x,
      showDiffStats: S,
      showOpenInButton: C,
      showFileActions: w,
      stickyHeader: ee,
      toggleAriaLabel: T,
      workspaceRelativePath: ne,
    } = e,
    E = d === `full-review`,
    re;
  n[0] === x
    ? (re = n[1])
    : ((re = t.reviewFileToggle(x)), (n[0] = x), (n[1] = re));
  let ie = E ? `text-tertiary hover:text-default` : `text-default`,
    ae;
  n[2] === ie
    ? (ae = n[3])
    : ((ae = h(`bg-transparent`, ie)), (n[2] = ie), (n[3] = ae));
  let oe = E ? `ghostMuted` : `ghost`,
    ce = E ? `iconMd` : `toolbar`,
    le;
  n[4] === b
    ? (le = n[5])
    : ((le = (e) => {
        (e.stopPropagation(), b(e));
      }),
      (n[4] = b),
      (n[5] = le));
  let ue = x ? `rotate-90` : `rotate-0`,
    D;
  n[6] === ue
    ? (D = n[7])
    : ((D = h(
        `ease-basic icon-2xs transition-transform duration-basic motion-reduce:transition-none`,
        ue,
      )),
      (n[6] = ue),
      (n[7] = D));
  let O;
  n[8] === D
    ? (O = n[9])
    : ((O = (0, $.jsx)(te, { className: D })), (n[8] = D), (n[9] = O));
  let fe;
  n[10] !== re ||
  n[11] !== ae ||
  n[12] !== oe ||
  n[13] !== ce ||
  n[14] !== le ||
  n[15] !== O ||
  n[16] !== T
    ? ((fe = (0, $.jsx)(v, {
        ...re,
        className: ae,
        color: oe,
        size: ce,
        uniform: !0,
        "aria-label": T,
        onClick: le,
        children: O,
      })),
      (n[10] = re),
      (n[11] = ae),
      (n[12] = oe),
      (n[13] = ce),
      (n[14] = le),
      (n[15] = O),
      (n[16] = T),
      (n[17] = fe))
    : (fe = n[17]);
  let pe = fe,
    k;
  n[18] !== r || n[19] !== a || n[20] !== c || n[21] !== S || n[22] !== E
    ? ((k = S
        ? (0, $.jsx)(
            `span`,
            {
              className: h(
                `flex shrink-0 items-center`,
                E ? `ms-1 me-1` : c != null && `me-2`,
              ),
              children: (0, $.jsx)(De, {
                linesAdded: r.additions,
                linesRemoved: r.deletions,
              }),
            },
            a,
          )
        : null),
      (n[18] = r),
      (n[19] = a),
      (n[20] = c),
      (n[21] = S),
      (n[22] = E),
      (n[23] = k))
    : (k = n[23]);
  let me = k,
    he = ee && `z-10 sticky top-[var(--pane-overlay-header-height,0px)]`,
    A;
  n[24] === he
    ? (A = n[25])
    : ((A = h(`cursor-interaction select-none focus-visible:outline-none`, he)),
      (n[24] = he),
      (n[25] = A));
  let ge;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ge = { backgroundColor: `var(--codex-diffs-surface)` }), (n[26] = ge))
    : (ge = n[26]);
  let j;
  n[27] === E
    ? (j = n[28])
    : ((j = E
        ? void 0
        : { backgroundColor: `var(--codex-diffs-header-surface)` }),
      (n[27] = E),
      (n[28] = j));
  let M;
  n[29] !== p || n[30] !== E
    ? ((M = h(
        `group/diff-header text-size-chat @container/diff-header relative flex items-center gap-2`,
        E
          ? h(`border-b border-default py-2 ps-3 pe-2`, p ? `mb-2` : `mb-px`)
          : `px-[var(--codex-diffs-header-padding-x,1rem)] py-[var(--codex-diffs-header-padding-y,0.25rem)] hover:bg-background-primary-ghost-hover/30`,
      )),
      (n[29] = p),
      (n[30] = E),
      (n[31] = M))
    : (M = n[31]);
  let N = E ? `gap-0.5` : `gap-2`,
    _e;
  n[32] === N
    ? (_e = n[33])
    : ((_e = h(
        `text-size-chat flex min-w-0 flex-1 items-center text-default`,
        N,
      )),
      (n[32] = N),
      (n[33] = _e));
  let P = E && `gap-2 ps-1`,
    ve;
  n[34] === P
    ? (ve = n[35])
    : ((ve = h(`flex min-w-0 items-center`, P)), (n[34] = P), (n[35] = ve));
  let ye;
  n[36] !== a || n[37] !== E
    ? ((ye = E ? (0, $.jsx)(Nn, { path: a }) : null),
      (n[36] = a),
      (n[37] = E),
      (n[38] = ye))
    : (ye = n[38]);
  let be;
  n[39] === a
    ? (be = n[40])
    : ((be = (0, $.jsx)(`span`, { className: `font-mono`, children: a })),
      (n[39] = a),
      (n[40] = be));
  let xe;
  n[41] !== x || n[42] !== E
    ? ((xe = E ? t.reviewFileToggle(x) : void 0),
      (n[41] = x),
      (n[42] = E),
      (n[43] = xe))
    : (xe = n[43]);
  let Se = !E && `pe-[6px]`,
    Ce;
  n[44] === Se
    ? (Ce = n[45])
    : ((Ce = h(
        `min-w-0 cursor-interaction truncate text-start text-default select-text [direction:rtl]`,
        Se,
      )),
      (n[44] = Se),
      (n[45] = Ce));
  let F = !ne || ne === `/dev/null`,
    we = E ? x : void 0,
    I;
  n[46] === i
    ? (I = n[47])
    : ((I = (0, $.jsx)(`span`, {
        className: `min-w-0 truncate text-default [direction:ltr] [unicode-bidi:plaintext] @xs/diff-header:hidden`,
        children: i,
      })),
      (n[46] = i),
      (n[47] = I));
  let Te;
  n[48] !== a || n[49] !== o || n[50] !== E
    ? ((Te = E
        ? (0, $.jsx)(`span`, {
            className: `hidden min-w-0 truncate text-tertiary [direction:ltr] [unicode-bidi:plaintext] @xs/diff-header:inline`,
            children: o.map(wn),
          })
        : (0, $.jsx)(`span`, {
            className: `hidden min-w-0 truncate [direction:ltr] [unicode-bidi:plaintext] @xs/diff-header:inline`,
            children: a,
          })),
      (n[48] = a),
      (n[49] = o),
      (n[50] = E),
      (n[51] = Te))
    : (Te = n[51]);
  let Ee;
  n[52] !== _ ||
  n[53] !== xe ||
  n[54] !== Ce ||
  n[55] !== F ||
  n[56] !== we ||
  n[57] !== I ||
  n[58] !== Te
    ? ((Ee = (0, $.jsxs)(`button`, {
        ...xe,
        type: `button`,
        className: Ce,
        disabled: F,
        onClick: _,
        "aria-expanded": we,
        children: [I, Te],
      })),
      (n[52] = _),
      (n[53] = xe),
      (n[54] = Ce),
      (n[55] = F),
      (n[56] = we),
      (n[57] = I),
      (n[58] = Te),
      (n[59] = Ee))
    : (Ee = n[59]);
  let L;
  n[60] !== be || n[61] !== Ee || n[62] !== E
    ? ((L = (0, $.jsx)(se, {
        disabled: E,
        tooltipContent: be,
        delayDuration: 200,
        openWhen: `trigger-overflows`,
        children: Ee,
      })),
      (n[60] = be),
      (n[61] = Ee),
      (n[62] = E),
      (n[63] = L))
    : (L = n[63]);
  let R;
  n[64] !== x || n[65] !== E
    ? ((R = E
        ? (0, $.jsx)(de, {
            className: h(
              `text-tertiary opacity-0 group-hover/diff-header:opacity-100`,
              x && `rotate-90`,
            ),
          })
        : null),
      (n[64] = x),
      (n[65] = E),
      (n[66] = R))
    : (R = n[66]);
  let Oe;
  n[67] !== ve || n[68] !== ye || n[69] !== L || n[70] !== R
    ? ((Oe = (0, $.jsxs)(`div`, { className: ve, children: [ye, L, R] })),
      (n[67] = ve),
      (n[68] = ye),
      (n[69] = L),
      (n[70] = R),
      (n[71] = Oe))
    : (Oe = n[71]);
  let ke;
  n[72] !== _e || n[73] !== Oe
    ? ((ke = (0, $.jsx)(`div`, { className: _e, children: Oe })),
      (n[72] = _e),
      (n[73] = Oe),
      (n[74] = ke))
    : (ke = n[74]);
  let z;
  n[75] !== s || n[76] !== f || n[77] !== g || n[78] !== w || n[79] !== E
    ? ((z = w
        ? (0, $.jsx)(Ln, {
            disabled: s,
            onFileAction: g,
            useMutedButtonStyle: E,
            variant: f,
          })
        : null),
      (n[75] = s),
      (n[76] = f),
      (n[77] = g),
      (n[78] = w),
      (n[79] = E),
      (n[80] = z))
    : (z = n[80]);
  let Ae;
  n[81] !== c || n[82] !== l || n[83] !== E
    ? ((Ae =
        c == null
          ? null
          : (0, $.jsx)(`span`, {
              className: E ? `flex items-center` : `contents`,
              role: `presentation`,
              onClick: l,
              children: c,
            })),
      (n[81] = c),
      (n[82] = l),
      (n[83] = E),
      (n[84] = Ae))
    : (Ae = n[84]);
  let B;
  n[85] !== u || n[86] !== y || n[87] !== C || n[88] !== E
    ? ((B = C
        ? (0, $.jsx)(Tn, {
            headerOpenAction: u,
            onOpenInEditor: y,
            useMutedButtonStyle: E,
          })
        : null),
      (n[85] = u),
      (n[86] = y),
      (n[87] = C),
      (n[88] = E),
      (n[89] = B))
    : (B = n[89]);
  let je;
  n[90] !== u?.onClick ||
  n[91] !== u?.tooltip ||
  n[92] !== m ||
  n[93] !== b ||
  n[94] !== y ||
  n[95] !== x ||
  n[96] !== C ||
  n[97] !== E
    ? ((je = E
        ? (0, $.jsx)(nn, {
            onCopyPath: m,
            onOpen: C ? (u?.onClick ?? y) : void 0,
            onToggle: b,
            open: x,
            openLabel: u?.tooltip,
          })
        : null),
      (n[90] = u?.onClick),
      (n[91] = u?.tooltip),
      (n[92] = m),
      (n[93] = b),
      (n[94] = y),
      (n[95] = x),
      (n[96] = C),
      (n[97] = E),
      (n[98] = je))
    : (je = n[98]);
  let V = E ? null : pe,
    Me;
  n[99] !== me ||
  n[100] !== z ||
  n[101] !== Ae ||
  n[102] !== B ||
  n[103] !== je ||
  n[104] !== V
    ? ((Me = (0, $.jsxs)(`div`, {
        className: `ms-auto flex shrink-0 items-center gap-1`,
        children: [me, z, Ae, B, je, V],
      })),
      (n[99] = me),
      (n[100] = z),
      (n[101] = Ae),
      (n[102] = B),
      (n[103] = je),
      (n[104] = V),
      (n[105] = Me))
    : (Me = n[105]);
  let H;
  n[106] !== M || n[107] !== ke || n[108] !== Me
    ? ((H = (0, $.jsxs)(`div`, { className: M, children: [ke, Me] })),
      (n[106] = M),
      (n[107] = ke),
      (n[108] = Me),
      (n[109] = H))
    : (H = n[109]);
  let Ne;
  n[110] !== j || n[111] !== H
    ? ((Ne = (0, $.jsx)(`div`, { style: j, children: H })),
      (n[110] = j),
      (n[111] = H),
      (n[112] = Ne))
    : (Ne = n[112]);
  let Pe;
  return (
    n[113] !== b || n[114] !== A || n[115] !== Ne
      ? ((Pe = (0, $.jsx)(`div`, {
          onClick: b,
          role: `presentation`,
          className: A,
          style: ge,
          children: Ne,
        })),
        (n[113] = b),
        (n[114] = A),
        (n[115] = Ne),
        (n[116] = Pe))
      : (Pe = n[116]),
    Pe
  );
}
function wn(e, t) {
  let { fileName: n, path: r } = e;
  return (0, $.jsxs)(
    `span`,
    {
      children: [
        t > 0
          ? (0, $.jsx)(`span`, { className: `text-default`, children: Jn })
          : null,
        (0, $.jsx)(`span`, {
          children: r.slice(0, Math.max(0, r.length - n.length)),
        }),
        (0, $.jsx)(`span`, { className: `text-default`, children: n }),
      ],
    },
    `${r}:${t}`,
  );
}
function Tn(e) {
  let t = (0, Un.c)(26),
    { headerOpenAction: n, onOpenInEditor: r, useMutedButtonStyle: i } = e,
    a = T(),
    o;
  t[0] !== n?.ariaLabel || t[1] !== a
    ? ((o =
        n?.ariaLabel ??
        a.formatMessage({
          id: `codex.diff.fileHeader.openInIcon`,
          defaultMessage: `Open file`,
          description: `Accessible label for the icon button in the diff file header that opens the current file`,
        })),
      (t[0] = n?.ariaLabel),
      (t[1] = a),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  t[3] === a
    ? (c = t[4])
    : ((c = a.formatMessage({
        id: `codex.diff.fileHeader.openIn.tooltip`,
        defaultMessage: `Open in editor`,
        description: `Tooltip for the icon button in the diff file header that opens the current file`,
      })),
      (t[3] = a),
      (t[4] = c));
  let l = c,
    u =
      n == null &&
      `opacity-0 transition-opacity duration-200 group-hover/file-diff:opacity-100`,
    d;
  t[5] === u
    ? (d = t[6])
    : ((d = h(`flex shrink-0 items-center`, u)), (t[5] = u), (t[6] = d));
  let p = n?.tooltip ?? l,
    m = i ? `text-tertiary hover:text-default` : void 0,
    g = i ? `ghostMuted` : `ghost`,
    _ = i ? `iconMd` : `toolbar`,
    y = n?.onClick ?? r,
    b;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, $.jsx)(Ve, { className: `icon-2xs` })), (t[7] = b))
    : (b = t[7]);
  let x;
  t[8] !== s || t[9] !== m || t[10] !== g || t[11] !== _ || t[12] !== y
    ? ((x = (0, $.jsx)(v, {
        className: m,
        color: g,
        size: _,
        uniform: !0,
        "aria-label": s,
        onClick: y,
        children: b,
      })),
      (t[8] = s),
      (t[9] = m),
      (t[10] = g),
      (t[11] = _),
      (t[12] = y),
      (t[13] = x))
    : (x = t[13]);
  let S;
  t[14] !== x || t[15] !== p
    ? ((S = (0, $.jsx)(se, { tooltipContent: p, children: x })),
      (t[14] = x),
      (t[15] = p),
      (t[16] = S))
    : (S = t[16]);
  let C;
  t[17] !== n || t[18] !== r || t[19] !== l || t[20] !== i
    ? ((C =
        n == null
          ? null
          : (0, $.jsx)(se, {
              tooltipContent: l,
              children: (0, $.jsx)(v, {
                color: i ? `ghostMuted` : `ghost`,
                size: i ? `iconCircleSm` : `toolbar`,
                uniform: !0,
                "aria-label": l,
                onClick: r,
                children: (0, $.jsx)(f, {}),
              }),
            })),
      (t[17] = n),
      (t[18] = r),
      (t[19] = l),
      (t[20] = i),
      (t[21] = C))
    : (C = t[21]);
  let w;
  return (
    t[22] !== S || t[23] !== C || t[24] !== d
      ? ((w = (0, $.jsxs)(`div`, {
          className: d,
          role: `presentation`,
          onClick: En,
          children: [S, C],
        })),
        (t[22] = S),
        (t[23] = C),
        (t[24] = d),
        (t[25] = w))
      : (w = t[25]),
    w
  );
}
function En(e) {
  return e.stopPropagation();
}
function Dn(e) {
  let t = (0, Un.c)(153),
    {
      canOpenFile: n,
      comments: r,
      modelComments: i,
      conversationId: a,
      cwd: o,
      workspaceRoot: s,
      diff: c,
      diffViewClassName: l,
      enableComments: d,
      allowCommentDrafts: f,
      handleLineClick: p,
      handleLineNumberClick: h,
      hostConfig: g,
      hoveredLineRef: _,
      hunkActionsVariant: v,
      hunkSeparators: y,
      loadFullContent: b,
      fullContentLoader: x,
      showPartialWhileLoadingFullContent: S,
      fullContentNextFallbackToDisk: C,
      fullContentIgnoreWhitespace: w,
      reviewPath: ee,
      getFullContentSnapshotGeneration: te,
      fullContentSnapshotGeneration: T,
      metrics: ne,
      readonlyComments: E,
      submittingCommentKeys: ie,
      onCommentsChange: ae,
      commentAuthorLabel: oe,
      commentAuthorAvatarUrl: se,
      isLoading: ce,
      onReadonlyCommentReply: le,
      renderReadonlyComment: ue,
      renderReadonlyCommentActions: D,
      renderReadonlyCommentBody: O,
      onLoadRetry: de,
      onHunkAction: fe,
      onPostRender: pe,
      onOpenInEditor: k,
      onRequestChanges: me,
      openFilePath: A,
      open: ge,
      requestChangesRef: j,
      richPreviewEnabled: M,
      showHunkActions: N,
      showLoadError: P,
      useReviewLineInfoSeparators: ve,
      viewType: ye,
      wrapLines: be,
    } = e,
    xe = _e(m),
    Ce = Xe(),
    F = $e(),
    we = Ee(Ke),
    I = Ee(wt),
    [Te, L] = (0, Wn.useState)(null),
    R;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => {
        L(null);
      }),
      (t[0] = R))
    : (R = t[0]);
  let De = R,
    Oe = Se(u),
    ke = (0, Wn.useRef)(null),
    z = g ?? Oe,
    Ae = c.additions + c.deletions,
    B;
  t[1] === c ? (B = t[2]) : ((B = Fe(c)), (t[1] = c), (t[2] = B));
  let je = B,
    V = Ae > Gn,
    Me = V || !we ? `none` : `word-alt`,
    H = c.additions === 0 && c.deletions === 0,
    Ne = c.metadata.type === `new`,
    Pe = c.metadata.type === `deleted`,
    Ie = H && c.metadata.type === `rename-pure`,
    Le = je,
    Re = o ?? void 0,
    ze;
  t[3] !== c ||
  t[4] !== w ||
  t[5] !== x ||
  t[6] !== C ||
  t[7] !== T ||
  t[8] !== I ||
  t[9] !== z ||
  t[10] !== Re
    ? ((ze = X({
        diff: c,
        fullContentLoader: x,
        hostConfig: z,
        ignoreWhitespace: w,
        loadFullFilesEnabled: I,
        nextFallbackToDisk: C,
        snapshotGeneration: T,
        workspaceRoot: Re,
      })),
      (t[3] = c),
      (t[4] = w),
      (t[5] = x),
      (t[6] = C),
      (t[7] = T),
      (t[8] = I),
      (t[9] = z),
      (t[10] = Re),
      (t[11] = ze))
    : (ze = t[11]);
  let Be = he(tn, ze),
    Ve = Ee(Be.fullDiffMetadata$),
    He = Ee(Be.fullContentLoadFailed$),
    We = Ee(Be.fullContentUnavailable$),
    U =
      b &&
      I &&
      (o != null || x != null) &&
      ge &&
      c.metadata.isPartial &&
      !c.isBinary &&
      !c.isGitlink &&
      !Ne &&
      !Pe &&
      !H &&
      !Le &&
      Ve == null &&
      !He &&
      !We,
    Ge;
  t[12] !== o ||
  t[13] !== c ||
  t[14] !== V ||
  t[15] !== Be.key ||
  t[16] !== w ||
  t[17] !== x ||
  t[18] !== C ||
  t[19] !== T ||
  t[20] !== te ||
  t[21] !== ne ||
  t[22] !== z ||
  t[23] !== xe ||
  t[24] !== F
    ? ((Ge = () => {
        Bt(xe, {
          diff: c,
          fullContentLoader: x,
          getSnapshotGeneration: te,
          hostConfig: z,
          ignoreWhitespace: w,
          key: Be.key,
          nextFallbackToDisk: C,
          primeDiffHighlightCache:
            F == null || V
              ? void 0
              : (e) => F.primeDiffHighlightCache({ ...e, cacheKey: jt(e, ne) }),
          snapshotGeneration: te?.() ?? T,
          workspaceRoot: o ?? void 0,
        });
      }),
      (t[12] = o),
      (t[13] = c),
      (t[14] = V),
      (t[15] = Be.key),
      (t[16] = w),
      (t[17] = x),
      (t[18] = C),
      (t[19] = T),
      (t[20] = te),
      (t[21] = ne),
      (t[22] = z),
      (t[23] = xe),
      (t[24] = F),
      (t[25] = Ge))
    : (Ge = t[25]);
  let qe = Ge,
    Je = (0, Wn.useEffectEvent)(qe),
    Ye;
  t[26] !== Je || t[27] !== U
    ? ((Ye = () => {
        if (!U) return;
        let e = ke.current;
        if (e == null) return;
        let t = new IntersectionObserver((e) => {
          e.some(kn) && (t.disconnect(), Je());
        });
        return (
          t.observe(e),
          () => {
            t.disconnect();
          }
        );
      }),
      (t[26] = Je),
      (t[27] = U),
      (t[28] = Ye))
    : (Ye = t[28]);
  let Ze;
  (t[29] !== o ||
  t[30] !== c ||
  t[31] !== V ||
  t[32] !== Be.key ||
  t[33] !== w ||
  t[34] !== C ||
  t[35] !== T ||
  t[36] !== te ||
  t[37] !== ne ||
  t[38] !== z ||
  t[39] !== xe ||
  t[40] !== U ||
  t[41] !== F
    ? ((Ze = [o, V, c, w, C, T, te, Be.key, ne, z, xe, U, F]),
      (t[29] = o),
      (t[30] = c),
      (t[31] = V),
      (t[32] = Be.key),
      (t[33] = w),
      (t[34] = C),
      (t[35] = T),
      (t[36] = te),
      (t[37] = ne),
      (t[38] = z),
      (t[39] = xe),
      (t[40] = U),
      (t[41] = F),
      (t[42] = Ze))
    : (Ze = t[42]),
    (0, Wn.useEffect)(Ye, Ze));
  let Qe = Ve ?? c.metadata,
    et;
  t[43] !== je || t[44] !== Ve
    ? ((et = Ve == null ? je : Ue(Ve)),
      (t[43] = je),
      (t[44] = Ve),
      (t[45] = et))
    : (et = t[45]);
  let nt = et,
    it;
  t[46] !== V || t[47] !== Qe
    ? ((it = V ? { ...Qe, lang: `text` } : Qe),
      (t[46] = V),
      (t[47] = Qe),
      (t[48] = it))
    : (it = t[48]);
  let at = it,
    ot = v === `staged` ? null : A,
    st;
  t[49] !== o || t[50] !== c || t[51] !== v || t[52] !== ot || t[53] !== z.id
    ? ((st = zn({
        diff: c,
        openFilePath: ot,
        cwd: o,
        hostId: z.id,
        hunkActionsVariant: v,
      })),
      (t[49] = o),
      (t[50] = c),
      (t[51] = v),
      (t[52] = ot),
      (t[53] = z.id),
      (t[54] = st))
    : (st = t[54]);
  let ct = st,
    lt;
  t[55] !== f ||
  t[56] !== se ||
  t[57] !== oe ||
  t[58] !== r ||
  t[59] !== a ||
  t[60] !== o ||
  t[61] !== c.metadata.name ||
  t[62] !== d ||
  t[63] !== i ||
  t[64] !== ae ||
  t[65] !== le ||
  t[66] !== E ||
  t[67] !== ue ||
  t[68] !== D ||
  t[69] !== O ||
  t[70] !== ie ||
  t[71] !== s
    ? ((lt = {
        cwd: o,
        diffPath: c.metadata.name,
        workspaceRoot: s,
        enableComments: d,
        allowCommentDrafts: f,
        comments: r,
        modelComments: i,
        readonlyComments: E,
        submittingCommentKeys: ie,
        onCommentsChange: ae,
        commentAuthorLabel: oe,
        commentAuthorAvatarUrl: se,
        onReadonlyCommentReply: le,
        renderReadonlyComment: ue,
        renderReadonlyCommentActions: D,
        renderReadonlyCommentBody: O,
        onSelectionClear: De,
        conversationId: a,
      }),
      (t[55] = f),
      (t[56] = se),
      (t[57] = oe),
      (t[58] = r),
      (t[59] = a),
      (t[60] = o),
      (t[61] = c.metadata.name),
      (t[62] = d),
      (t[63] = i),
      (t[64] = ae),
      (t[65] = le),
      (t[66] = E),
      (t[67] = ue),
      (t[68] = D),
      (t[69] = O),
      (t[70] = ie),
      (t[71] = s),
      (t[72] = lt))
    : (lt = t[72]);
  let {
      annotations: ut,
      annotationKeys: dt,
      addDraftComment: ft,
      renderCommentAnnotation: W,
    } = tt(lt),
    pt;
  bb0: {
    if (!N || Ne || Pe) {
      let e;
      (t[73] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = []), (t[73] = e))
        : (e = t[73]),
        (pt = e));
      break bb0;
    }
    let e;
    (t[74] !== c.metadata.hunks || t[75] !== c.metadata.name
      ? ((e = []),
        c.metadata.hunks.forEach((t, n) => {
          let r = pn(t);
          r &&
            e.push({
              side: r.side,
              lineNumber: r.lineNumber,
              metadata: {
                kind: `hunk-actions`,
                path: c.metadata.name,
                hunkIndex: n,
              },
            });
        }),
        (t[74] = c.metadata.hunks),
        (t[75] = c.metadata.name),
        (t[76] = e))
      : (e = t[76]),
      (pt = e));
  }
  let mt = pt,
    ht;
  t[77] !== ut || t[78] !== d || t[79] !== mt || t[80] !== N
    ? ((ht = []),
      N && ht.push(...mt),
      d && ht.push(...ut),
      (t[77] = ut),
      (t[78] = d),
      (t[79] = mt),
      (t[80] = N),
      (t[81] = ht))
    : (ht = t[81]);
  let gt = ht,
    _t;
  t[82] === _
    ? (_t = t[83])
    : ((_t = (e) => {
        let { annotationSide: t, lineNumber: n } = e;
        _.current = { lineNumber: n, side: t };
      }),
      (t[82] = _),
      (t[83] = _t));
  let vt = _t,
    yt;
  t[84] === _
    ? (yt = t[85])
    : ((yt = () => {
        _.current = null;
      }),
      (t[84] = _),
      (t[85] = yt));
  let bt = yt,
    xt;
  t[86] !== ft ||
  t[87] !== f ||
  t[88] !== dt ||
  t[89] !== Qe ||
  t[90] !== _ ||
  t[91] !== me
    ? ((xt = () => {
        if (!f) return;
        let e = _.current;
        if (!e) return;
        let t = rt(e.side, e.lineNumber);
        dt.has(t) ||
          (ft({
            side: e.side,
            lineNumber: e.lineNumber,
            localDiffHunk: sn(Qe, {
              side: e.side,
              start: e.lineNumber,
              end: e.lineNumber,
            }),
          }),
          me?.());
      }),
      (t[86] = ft),
      (t[87] = f),
      (t[88] = dt),
      (t[89] = Qe),
      (t[90] = _),
      (t[91] = me),
      (t[92] = xt))
    : (xt = t[92]);
  let St = xt,
    Ct,
    Tt;
  (t[93] !== St || t[94] !== j
    ? ((Ct = () => (
        (j.current = St),
        () => {
          j.current === St && (j.current = On);
        }
      )),
      (Tt = [St, j]),
      (t[93] = St),
      (t[94] = j),
      (t[95] = Ct),
      (t[96] = Tt))
    : ((Ct = t[95]), (Tt = t[96])),
    (0, Wn.useEffect)(Ct, Tt));
  let Et;
  t[97] !== v || t[98] !== fe || t[99] !== W
    ? ((Et = (e) => {
        let t = e.metadata;
        return t
          ? t.kind === `hunk-actions`
            ? (0, $.jsx)(Rn, {
                path: t.path,
                hunkIndex: t.hunkIndex,
                onHunkAction: fe,
                variant: v,
              })
            : W(e)
          : null;
      }),
      (t[97] = v),
      (t[98] = fe),
      (t[99] = W),
      (t[100] = Et))
    : (Et = t[100]);
  let Dt = Et,
    Ot;
  t[101] !== ft || t[102] !== f || t[103] !== dt || t[104] !== Qe
    ? ((Ot = (e) => {
        if (!f) return;
        let t = e,
          n = t.endSide ?? t.side;
        if (n == null) return;
        window.requestAnimationFrame(() => {
          L({ ...t });
        });
        let r = t.endSide != null && t.endSide !== t.side,
          i = r ? t.end : Math.max(t.start, t.end),
          a = rt(n, i);
        dt.has(a) ||
          ft({
            side: n,
            lineNumber: i,
            ...(t.start !== t.end || r
              ? { startLine: r ? t.start : Math.min(t.start, t.end) }
              : {}),
            ...(r && t.side != null ? { startSide: t.side } : {}),
            localDiffHunk: sn(Qe, t),
          });
      }),
      (t[101] = ft),
      (t[102] = f),
      (t[103] = dt),
      (t[104] = Qe),
      (t[105] = Ot))
    : (Ot = t[105]);
  let kt = Ot,
    At = ce || (U && !S),
    G;
  t[106] !== f ||
  t[107] !== gt ||
  t[108] !== n ||
  t[109] !== c ||
  t[110] !== l ||
  t[111] !== d ||
  t[112] !== at ||
  t[113] !== He ||
  t[114] !== qe ||
  t[115] !== kt ||
  t[116] !== p ||
  t[117] !== vt ||
  t[118] !== bt ||
  t[119] !== h ||
  t[120] !== H ||
  t[121] !== y ||
  t[122] !== ct ||
  t[123] !== Pe ||
  t[124] !== Ie ||
  t[125] !== Me ||
  t[126] !== ot ||
  t[127] !== ne ||
  t[128] !== de ||
  t[129] !== k ||
  t[130] !== pe ||
  t[131] !== Dt ||
  t[132] !== nt ||
  t[133] !== ee ||
  t[134] !== M ||
  t[135] !== Te ||
  t[136] !== N ||
  t[137] !== P ||
  t[138] !== At ||
  t[139] !== ve ||
  t[140] !== ye ||
  t[141] !== Ce ||
  t[142] !== be
    ? ((G = At
        ? (0, $.jsx)(jn, { diff: c, lines: Mn(c) })
        : P
          ? (0, $.jsx)(Fn, { onRetry: de })
          : nt
            ? (0, $.jsx)(An, { canOpenFile: n, onOpenInEditor: k })
            : (0, $.jsxs)($.Fragment, {
                children: [
                  He ? (0, $.jsx)(In, { onRetry: qe }) : null,
                  (0, $.jsx)(K, {
                    diffViewProps: {
                      diffViewClassName: l,
                      disableScrollAnchor: Ce != null,
                      fileDiff: at,
                      metrics: ne,
                      viewType: ye,
                      wrapLines: be,
                      hunkSeparators: y,
                      reviewPath: ee,
                      lineDiffType: Me,
                      expansionLineCount: 20,
                      enableLineSelection: f,
                      onLineEnter: vt,
                      onLineLeave: bt,
                      onLineClick: p,
                      onLineNumberClick: h,
                      onLineSelected: L,
                      onLineSelectionChange: L,
                      selectedLines: Te,
                      lineAnnotations: gt,
                      renderAnnotation: N || d ? Dt : void 0,
                      onGutterUtilityClick: f ? kt : void 0,
                      onPostRender: pe,
                      useReviewLineInfoSeparators: ve,
                    },
                    filePath: c.metadata.name,
                    previewPath: ot,
                    imagePreview: ct,
                    hasNoChanges: H,
                    isRenameWithoutChanges: Ie,
                    isBinary: c.isBinary,
                    isDeletion: Pe,
                    richPreviewEnabled: M,
                  }),
                ],
              })),
      (t[106] = f),
      (t[107] = gt),
      (t[108] = n),
      (t[109] = c),
      (t[110] = l),
      (t[111] = d),
      (t[112] = at),
      (t[113] = He),
      (t[114] = qe),
      (t[115] = kt),
      (t[116] = p),
      (t[117] = vt),
      (t[118] = bt),
      (t[119] = h),
      (t[120] = H),
      (t[121] = y),
      (t[122] = ct),
      (t[123] = Pe),
      (t[124] = Ie),
      (t[125] = Me),
      (t[126] = ot),
      (t[127] = ne),
      (t[128] = de),
      (t[129] = k),
      (t[130] = pe),
      (t[131] = Dt),
      (t[132] = nt),
      (t[133] = ee),
      (t[134] = M),
      (t[135] = Te),
      (t[136] = N),
      (t[137] = P),
      (t[138] = At),
      (t[139] = ve),
      (t[140] = ye),
      (t[141] = Ce),
      (t[142] = be),
      (t[143] = G))
    : (G = t[143]);
  let Mt = G;
  if (Ce != null) {
    let e;
    return (
      t[144] !== Mt || t[145] !== bt
        ? ((e = (0, $.jsx)(`div`, {
            ref: ke,
            className: `relative overflow-hidden`,
            onMouseLeave: bt,
            children: Mt,
          })),
          (t[144] = Mt),
          (t[145] = bt),
          (t[146] = e))
        : (e = t[146]),
      e
    );
  }
  let Nt, q, Pt;
  t[147] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Nt = { height: `auto`, opacity: 1 }),
      (q = { height: 0, opacity: 0 }),
      (Pt = { duration: 0, ease: `easeInOut` }),
      (t[147] = Nt),
      (t[148] = q),
      (t[149] = Pt))
    : ((Nt = t[147]), (q = t[148]), (Pt = t[149]));
  let Ft;
  return (
    t[150] !== Mt || t[151] !== bt
      ? ((Ft = (0, $.jsx)(re.div, {
          ref: ke,
          initial: !1,
          animate: Nt,
          exit: q,
          transition: Pt,
          className: `relative overflow-hidden`,
          onMouseLeave: bt,
          children: Mt,
        })),
        (t[150] = Mt),
        (t[151] = bt),
        (t[152] = Ft))
      : (Ft = t[152]),
    Ft
  );
}
function On() {}
function kn(e) {
  return e.isIntersecting;
}
function An(e) {
  let t = (0, Un.c)(6),
    { canOpenFile: n, onOpenInEditor: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(`span`, {
        className: `min-w-0 flex-1 truncate`,
        children: (0, $.jsx)(y, {
          id: `codex.diff.openInEditorPrompt.singleLine`,
          defaultMessage: `This file is too large to display here.`,
          description: `Single-line prompt shown in the diff view when a file is too large to render in-panel`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] !== n || t[2] !== r
    ? ((a = n
        ? (0, $.jsx)(v, {
            className: `shrink-0 px-1.5`,
            color: `ghost`,
            size: `toolbar`,
            onClick: r,
            children: (0, $.jsx)(y, {
              id: `codex.diff.openInEditorPrompt.openButton`,
              defaultMessage: `Open in editor`,
              description: `Button label shown in the large-diff prompt to open the file in an editor`,
            }),
          })
        : null),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] === a
      ? (o = t[5])
      : ((o = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-2 bg-surface-tertiary px-3 py-2 text-size-chat text-codex-description`,
          children: [i, a],
        })),
        (t[4] = a),
        (t[5] = o)),
    o
  );
}
function jn(e) {
  let t = (0, Un.c)(4),
    { diff: n, lines: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(`span`, {
        className: `sr-only`,
        children: (0, $.jsx)(y, {
          id: `codex.review.diff.loading`,
          defaultMessage: `Loading diff`,
          description: `Placeholder text shown while a review file diff is loading`,
        }),
      })),
      (t[0] = i))
    : (i = t[0]);
  let a = `diff-loading-${n.metadata.name}-${n.additions}-${n.deletions}`,
    o;
  return (
    t[1] !== r || t[2] !== a
      ? ((o = (0, $.jsx)(`div`, {
          className: `bg-surface px-3 pt-2 pb-3 text-sm`,
          children: (0, $.jsxs)(`div`, {
            className: `w-full`,
            "aria-live": `polite`,
            role: `status`,
            children: [
              i,
              (0, $.jsx)(z, { lines: r, minWidth: 42, maxWidth: 96, seed: a }),
            ],
          }),
        })),
        (t[1] = r),
        (t[2] = a),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
function Mn(e) {
  return Math.min(qn, Math.max(Kn, e.additions + e.deletions + 6));
}
function Nn(e) {
  let t = (0, Un.c)(15),
    { path: n } = e,
    r,
    i,
    a;
  t[0] === n
    ? ((r = t[1]), (i = t[2]), (a = t[3]))
    : ((r = Zn.resolveIcon(`file-tree-icon-file`, n)),
      (a = `size-4 shrink-0`),
      (i = Pn(r.token)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = a));
  let o;
  t[4] === i ? (o = t[5]) : ((o = { color: i }), (t[4] = i), (t[5] = o));
  let s = r.viewBox ?? `0 0 16 16`,
    c = `#${r.name}`,
    l;
  t[6] === c
    ? (l = t[7])
    : ((l = (0, $.jsx)(`use`, { href: c })), (t[6] = c), (t[7] = l));
  let u;
  t[8] !== s || t[9] !== l
    ? ((u = (0, $.jsx)(`svg`, {
        "aria-hidden": !0,
        className: `size-4 shrink-0`,
        viewBox: s,
        children: l,
      })),
      (t[8] = s),
      (t[9] = l),
      (t[10] = u))
    : (u = t[10]);
  let d;
  return (
    t[11] !== a || t[12] !== o || t[13] !== u
      ? ((d = (0, $.jsx)(`span`, { className: a, style: o, children: u })),
        (t[11] = a),
        (t[12] = o),
        (t[13] = u),
        (t[14] = d))
      : (d = t[14]),
    d
  );
}
function Pn(e) {
  if (e == null) return `var(--color-text-tertiary)`;
  let t = Xn[e];
  return t == null
    ? `var(--color-text-tertiary)`
    : `var(--trees-file-icon-color-${e}, var(--trees-file-icon-color, ${Yn[t]}))`;
}
function Fn(e) {
  let t = (0, Un.c)(5),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(y, {
        id: `codex.review.diff.loadFailedAfterRetrying`,
        defaultMessage: `Diff failed to load after retrying`,
        description: `Placeholder text shown when a review file diff failed to load after automatic retries`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i =
        n == null
          ? null
          : (0, $.jsx)(v, {
              className: `shrink-0 text-default`,
              color: `outline`,
              onClick: n,
              size: `default`,
              children: (0, $.jsx)(y, {
                id: `codex.common.retry`,
                defaultMessage: `Retry`,
                description: `Retry button`,
              }),
            })),
      (t[1] = n),
      (t[2] = i));
  let a;
  return (
    t[3] === i
      ? (a = t[4])
      : ((a = (0, $.jsxs)(R, {
          className: `gap-2 bg-surface py-4`,
          children: [r, i],
        })),
        (t[3] = i),
        (t[4] = a)),
    a
  );
}
function In(e) {
  let t = (0, Un.c)(4),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, $.jsx)(`span`, {
        className: `text-secondary`,
        children: (0, $.jsx)(y, {
          id: `codex.review.diff.fullContentLoadFailed`,
          defaultMessage: `Full file content failed to load`,
          description: `Inline notice shown when a partial diff could not be expanded to full file content`,
        }),
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(y, {
        id: `codex.common.retry`,
        defaultMessage: `Retry`,
        description: `Retry button`,
      })),
      (t[1] = i))
    : (i = t[1]);
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a = (0, $.jsxs)(`div`, {
          className: `flex items-center gap-2 bg-surface px-3 py-2 text-sm`,
          children: [
            r,
            (0, $.jsx)(v, {
              className: `shrink-0`,
              color: `outline`,
              onClick: n,
              size: `default`,
              children: i,
            }),
          ],
        })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
function Ln(e) {
  let t = (0, Un.c)(23),
    { disabled: n, variant: r, onFileAction: i, useMutedButtonStyle: a } = e,
    o = r === `staged` ? `unstage` : `stage`,
    s = a ? `ghostTertiary` : `ghost`,
    c = a ? `iconMd` : void 0,
    l =
      a &&
      r === `unstaged` &&
      `gap-0.5 opacity-0 group-hover/diff-header:opacity-100 group-has-[:focus-visible]/diff-header:opacity-100`,
    u = !a && `opacity-0 group-hover/file-diff:opacity-100`,
    d;
  t[0] !== l || t[1] !== u
    ? ((d = h(`flex items-center`, l, u)), (t[0] = l), (t[1] = u), (t[2] = d))
    : (d = t[2]);
  let f;
  t[3] === i
    ? (f = t[4])
    : ((f = (e) => {
        (e.stopPropagation(), i?.(`revert`));
      }),
      (t[3] = i),
      (t[4] = f));
  let p;
  t[5] !== s || t[6] !== n || t[7] !== c || t[8] !== f
    ? ((p = (0, $.jsx)(It, {
        action: `revert`,
        color: s,
        disabled: n,
        size: c,
        scope: `file`,
        onClick: f,
      })),
      (t[5] = s),
      (t[6] = n),
      (t[7] = c),
      (t[8] = f),
      (t[9] = p))
    : (p = t[9]);
  let m;
  t[10] !== o || t[11] !== i
    ? ((m = (e) => {
        (e.stopPropagation(), i?.(o));
      }),
      (t[10] = o),
      (t[11] = i),
      (t[12] = m))
    : (m = t[12]);
  let g;
  t[13] !== o || t[14] !== s || t[15] !== n || t[16] !== c || t[17] !== m
    ? ((g = (0, $.jsx)(It, {
        scope: `file`,
        action: o,
        color: s,
        disabled: n,
        size: c,
        onClick: m,
      })),
      (t[13] = o),
      (t[14] = s),
      (t[15] = n),
      (t[16] = c),
      (t[17] = m),
      (t[18] = g))
    : (g = t[18]);
  let _;
  return (
    t[19] !== d || t[20] !== p || t[21] !== g
      ? ((_ = (0, $.jsxs)(`div`, { className: d, children: [p, g] })),
        (t[19] = d),
        (t[20] = p),
        (t[21] = g),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
function Rn(e) {
  let t = (0, Un.c)(15),
    { path: n, hunkIndex: r, onHunkAction: i, variant: a } = e,
    o = a === `staged` ? `unstage` : `stage`,
    s;
  t[0] !== r || t[1] !== i || t[2] !== n
    ? ((s = (0, $.jsx)(It, {
        action: `revert`,
        scope: `hunk`,
        onClick: (e) => {
          (e.stopPropagation(),
            i?.({ path: n, hunkIndex: r, action: `revert`, scope: `hunk` }));
        },
      })),
      (t[0] = r),
      (t[1] = i),
      (t[2] = n),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] !== o || t[5] !== r || t[6] !== i || t[7] !== n
    ? ((c = (e) => {
        (e.stopPropagation(),
          i?.({ path: n, hunkIndex: r, action: o, scope: `hunk` }));
      }),
      (t[4] = o),
      (t[5] = r),
      (t[6] = i),
      (t[7] = n),
      (t[8] = c))
    : (c = t[8]);
  let l;
  t[9] !== o || t[10] !== c
    ? ((l = (0, $.jsx)(It, { scope: `hunk`, action: o, onClick: c })),
      (t[9] = o),
      (t[10] = c),
      (t[11] = l))
    : (l = t[11]);
  let u;
  return (
    t[12] !== s || t[13] !== l
      ? ((u = (0, $.jsxs)(`div`, {
          className: `pointer-events-none absolute -top-8.5 right-0.5 z-20 flex items-center gap-1 rounded-full bg-surface-secondary/90 px-0.5 py-0.5 opacity-0 shadow-sm ring-1 ring-border/60 transition-opacity group-hover/file-diff:pointer-events-auto group-hover/file-diff:opacity-100`,
          children: [s, l],
        })),
        (t[12] = s),
        (t[13] = l),
        (t[14] = u))
      : (u = t[14]),
    u
  );
}
function zn({
  diff: e,
  openFilePath: t,
  cwd: n,
  hostId: r,
  hunkActionsVariant: i,
}) {
  let a = Bn(
      i === `unstaged`
        ? { cwd: n, hostId: r, path: e.oldPath, ref: `index` }
        : { cwd: n, hostId: r, path: e.oldPath, ref: `head` },
    ),
    o =
      i === `staged`
        ? Bn({ cwd: n, hostId: r, path: e.newPath, ref: `index` })
        : Vn(t, r);
  return !a && !o ? null : { before: a, after: o };
}
function Bn({ cwd: e, hostId: t, path: n, ref: r }) {
  return !e || !n || n === `/dev/null`
    ? null
    : { kind: `git`, cwd: e, hostId: t, path: n, ref: r };
}
function Vn(e, t) {
  return !e || e === `/dev/null`
    ? null
    : { kind: `worktree`, path: e, hostId: t };
}
function Hn({ ctrlKey: e, metaKey: t }) {
  return e || t;
}
var Un, Wn, $, Gn, Kn, qn, Jn, Yn, Xn, Zn, Qn;
function $n() {
  return ($n = e(() => {
    ((Un = F()),
      Ye(),
      et(),
      H(),
      ie(),
      S(),
      Te(),
      me(),
      (Wn = O()),
      x(),
      Ce(),
      fe(),
      w(),
      I(),
      Ne(),
      We(),
      ee(),
      Y(),
      Ze(),
      Le(),
      G(),
      He(),
      Oe(),
      c(),
      L(),
      U(),
      Tt(),
      g(),
      C(),
      _(),
      qe(),
      ae(),
      V(),
      p(),
      D(),
      Pe(),
      zt(),
      Z(),
      on(),
      pt(),
      fn(),
      nt(),
      N(),
      W(),
      at(),
      yn(),
      ($ = k()),
      (Gn = 2e3),
      (Kn = 3),
      (qn = 24),
      (Jn = ` -> `),
      (Yn = {
        blue: `light-dark(#1a85d4, #69b1ff)`,
        cyan: `light-dark(#1ca1c7, #68cdf2)`,
        gray: `light-dark(#84848a, #adadb1)`,
        green: `light-dark(#199f43, #5ecc71)`,
        indigo: `light-dark(#693acf, #9d6afb)`,
        mauve: `light-dark(#594c5b, #79697b)`,
        orange: `light-dark(#d47628, #ffa359)`,
        pink: `light-dark(#d32a61, #ff678d)`,
        purple: `light-dark(#a631be, #d568ea)`,
        red: `light-dark(#d52c36, #ff6762)`,
        teal: `light-dark(#17a5af, #64d1db)`,
        vermilion: `light-dark(#ff8c5b, #d5512f)`,
        yellow: `light-dark(#d5a910, #ffd452)`,
      }),
      (Xn = {
        astro: `purple`,
        babel: `yellow`,
        bash: `green`,
        biome: `blue`,
        bootstrap: `indigo`,
        browserslist: `yellow`,
        bun: `mauve`,
        c: `blue`,
        claude: `orange`,
        cpp: `blue`,
        css: `indigo`,
        database: `purple`,
        default: `gray`,
        docker: `blue`,
        eslint: `indigo`,
        git: `vermilion`,
        go: `cyan`,
        graphql: `pink`,
        html: `orange`,
        image: `pink`,
        javascript: `yellow`,
        json: `orange`,
        markdown: `green`,
        mcp: `teal`,
        npm: `red`,
        oxc: `cyan`,
        postcss: `red`,
        prettier: `teal`,
        python: `blue`,
        react: `cyan`,
        ruby: `red`,
        rust: `orange`,
        sass: `pink`,
        svg: `orange`,
        svelte: `red`,
        svgo: `green`,
        swift: `orange`,
        table: `teal`,
        tailwind: `cyan`,
        terraform: `indigo`,
        text: `gray`,
        typescript: `blue`,
        vite: `purple`,
        vscode: `blue`,
        vue: `green`,
        wasm: `indigo`,
        webpack: `blue`,
        yml: `red`,
        zig: `orange`,
        zip: `orange`,
      }),
      (Zn = Ie()),
      (Qn = 800));
  }))();
}
export {
  Z as a,
  At as c,
  hn as i,
  $n as n,
  Vt as o,
  yn as r,
  kt as s,
  bn as t,
};
//# sourceMappingURL=code-diff-240812c87d8e.js.map
