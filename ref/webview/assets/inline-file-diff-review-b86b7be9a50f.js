import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  LE as r,
  ME as i,
  Nin as a,
  Oin as o,
  PE as s,
  QT as c,
  RE as l,
  Rin as u,
  XT as d,
  Xtt as f,
  Ztt as p,
  am as m,
  cfn as h,
  eln as g,
  f7t as _,
  im as v,
  m7t as y,
  sfn as b,
  y7t as x,
} from "./app-shared-122c56612a72.js";
import {
  _zn as S,
  dft as C,
  oft as w,
  sRn as T,
} from "./app-initial-69cd8dbddec5.js";
import { n as E, t as D } from "./file-diff-e453bdb9267b.js";
function O(e) {
  let t = (0, M.c)(26),
    {
      canAccept: n,
      canEdit: r,
      compact: i,
      newFile: o,
      oldFile: s,
      onAction: c,
      onViewportReady: l,
    } = e,
    u = n === void 0 || n;
  if (j(s.contents) || j(o.contents)) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, P.jsx)(a, {
          id: `inlineFileDiffReview.tooLarge`,
          defaultMessage: `Change is too large to preview`,
          description: `Message shown when an inline file review exceeds the safe rendering limit`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    return (
      t[1] !== u || t[2] !== r || t[3] !== c
        ? ((n = (0, P.jsxs)(`div`, {
            className: `flex h-full flex-col items-center justify-center gap-3 px-4 text-sm text-codex-description`,
            children: [
              e,
              (0, P.jsx)(A, { canAccept: u, canEdit: r, onAction: c }),
            ],
          })),
          (t[1] = u),
          (t[2] = r),
          (t[3] = c),
          (t[4] = n))
        : (n = t[4]),
      n
    );
  }
  if (i) {
    let e;
    t[5] === s.contents
      ? (e = t[6])
      : ((e = (0, P.jsx)(`del`, {
          className: `block bg-[var(--color-codex-diff-deleted)] px-3 py-2 break-words whitespace-pre-wrap no-underline`,
          children: s.contents,
        })),
        (t[5] = s.contents),
        (t[6] = e));
    let n;
    t[7] === o.contents
      ? (n = t[8])
      : ((n = (0, P.jsx)(`ins`, {
          className: `block bg-[var(--color-codex-diff-added)] px-3 py-2 break-words whitespace-pre-wrap no-underline`,
          children: o.contents,
        })),
        (t[7] = o.contents),
        (t[8] = n));
    let i;
    t[9] !== e || t[10] !== n
      ? ((i = (0, P.jsxs)(`div`, {
          className: `divide-y divide-border-subtle font-mono [font-size:var(--diffs-font-size)] [line-height:var(--diffs-line-height)]`,
          children: [e, n],
        })),
        (t[9] = e),
        (t[10] = n),
        (t[11] = i))
      : (i = t[11]);
    let a;
    t[12] !== u || t[13] !== r || t[14] !== c
      ? ((a = (0, P.jsx)(`div`, {
          className: `sticky bottom-0 z-10 flex justify-end border-t border-default bg-surface px-3 py-2`,
          children: (0, P.jsx)(A, { canAccept: u, canEdit: r, onAction: c }),
        })),
        (t[12] = u),
        (t[13] = r),
        (t[14] = c),
        (t[15] = a))
      : (a = t[15]);
    let l;
    return (
      t[16] !== i || t[17] !== a
        ? ((l = (0, P.jsxs)(`div`, {
            className: `max-h-80 overflow-y-auto rounded-lg border border-default bg-surface`,
            children: [i, a],
          })),
          (t[16] = i),
          (t[17] = a),
          (t[18] = l))
        : (l = t[18]),
      l
    );
  }
  let d;
  return (
    t[19] !== u ||
    t[20] !== r ||
    t[21] !== o ||
    t[22] !== s ||
    t[23] !== c ||
    t[24] !== l
      ? ((d = (0, P.jsx)(k, {
          canAccept: u,
          canEdit: r,
          newFile: o,
          oldFile: s,
          onAction: c,
          onViewportReady: l,
        })),
        (t[19] = u),
        (t[20] = r),
        (t[21] = o),
        (t[22] = s),
        (t[23] = c),
        (t[24] = l),
        (t[25] = d))
      : (d = t[25]),
    d
  );
}
function k(e) {
  let n = (0, M.c)(21),
    {
      canAccept: r,
      canEdit: i,
      newFile: a,
      oldFile: o,
      onAction: s,
      onViewportReady: c,
    } = e,
    l = y(t),
    u = x(C),
    d = (0, N.useRef)(!1),
    f;
  n[0] !== a || n[1] !== o
    ? ((f = S(o, a)), (n[0] = a), (n[1] = o), (n[2] = f))
    : (f = n[2]);
  let p = u ? `wrap` : `scroll`,
    m;
  n[3] === c
    ? (m = n[4])
    : ((m = (e) => {
        if (d.current || e.shadowRoot?.querySelector(`[data-diff]`) == null)
          return;
        let t = e.closest(`[data-inline-file-diff-review-viewport]`);
        t != null && ((d.current = !0), c?.(t));
      }),
      (n[3] = c),
      (n[4] = m));
  let h;
  n[5] !== f || n[6] !== p || n[7] !== m
    ? ((h = (0, P.jsx)(`div`, {
        className: `min-h-0 flex-1 overflow-y-auto pe-4 pt-4 pb-4`,
        "data-inline-file-diff-review-viewport": ``,
        children: (0, P.jsx)(D, {
          className: `relative overflow-clip [contain:content] [--codex-diffs-surface:var(--color-surface)] [--diffs-min-number-column-width:1ch]`,
          diffStyle: `unified`,
          expandUnchanged: !0,
          fileDiff: f,
          hunkSeparators: `simple`,
          overflow: p,
          onPostRender: m,
        }),
      })),
      (n[5] = f),
      (n[6] = p),
      (n[7] = m),
      (n[8] = h))
    : (h = n[8]);
  let g;
  n[9] !== l || n[10] !== u
    ? ((g = () => l.set(C, !u)), (n[9] = l), (n[10] = u), (n[11] = g))
    : (g = n[11]);
  let _;
  n[12] !== r || n[13] !== i || n[14] !== s || n[15] !== g || n[16] !== u
    ? ((_ = (0, P.jsx)(`div`, {
        className: `flex shrink-0 justify-end border-t border-default bg-surface px-4 py-2`,
        children: (0, P.jsx)(A, {
          canAccept: r,
          canEdit: i,
          onAction: s,
          onToggleWrap: g,
          wrapLines: u,
        }),
      })),
      (n[12] = r),
      (n[13] = i),
      (n[14] = s),
      (n[15] = g),
      (n[16] = u),
      (n[17] = _))
    : (_ = n[17]);
  let v;
  return (
    n[18] !== h || n[19] !== _
      ? ((v = (0, P.jsxs)(`div`, {
          className: `relative flex h-full min-h-0 flex-col`,
          children: [h, _],
        })),
        (n[18] = h),
        (n[19] = _),
        (n[20] = v))
      : (v = n[20]),
    v
  );
}
function A(e) {
  let t = (0, M.c)(29),
    {
      canAccept: n,
      canEdit: o,
      onAction: s,
      onToggleWrap: c,
      wrapLines: l,
    } = e,
    f = u(),
    m;
  t[0] !== f || t[1] !== l
    ? ((m = l
        ? f.formatMessage({
            id: `codex.review.wrap.disable`,
            defaultMessage: `Disable word wrap`,
            description: `Menu item to disable word wrap in diff view`,
          })
        : f.formatMessage({
            id: `codex.review.wrap.enable`,
            defaultMessage: `Enable word wrap`,
            description: `Menu item to enable word wrap in diff view`,
          })),
      (t[0] = f),
      (t[1] = l),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g;
  t[3] !== c || t[4] !== h || t[5] !== l
    ? ((g =
        c == null
          ? null
          : (0, P.jsx)(d, {
              tooltipContent: h,
              children: (0, P.jsx)(i, {
                "aria-label": h,
                color: `outline`,
                onClick: c,
                size: `toolbar`,
                uniform: !0,
                children: l
                  ? (0, P.jsx)(r, { "aria-hidden": !1, asset: p })
                  : (0, P.jsx)(r, { "aria-hidden": !1, asset: v }),
              }),
            })),
      (t[3] = c),
      (t[4] = h),
      (t[5] = l),
      (t[6] = g))
    : (g = t[6]);
  let _ = !o,
    y;
  t[7] === s ? (y = t[8]) : ((y = () => s(`edit`)), (t[7] = s), (t[8] = y));
  let b;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = (0, P.jsx)(a, {
        id: `inlineFileDiffReview.edit`,
        defaultMessage: `Edit`,
        description: `Button label for editing the proposed file content from an inline review`,
      })),
      (t[9] = b))
    : (b = t[9]);
  let x;
  t[10] !== _ || t[11] !== y
    ? ((x = (0, P.jsx)(i, {
        color: `outline`,
        disabled: _,
        onClick: y,
        size: `toolbar`,
        children: b,
      })),
      (t[10] = _),
      (t[11] = y),
      (t[12] = x))
    : (x = t[12]);
  let S;
  t[13] === s
    ? (S = t[14])
    : ((S = () => s(`reject`)), (t[13] = s), (t[14] = S));
  let C;
  t[15] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, P.jsx)(a, {
        id: `inlineFileDiffReview.reject`,
        defaultMessage: `Reject`,
        description: `Button label for rejecting proposed file content from an inline review`,
      })),
      (t[15] = C))
    : (C = t[15]);
  let w;
  t[16] === S
    ? (w = t[17])
    : ((w = (0, P.jsx)(i, {
        className: `!text-danger`,
        color: `outline`,
        onClick: S,
        size: `toolbar`,
        children: C,
      })),
      (t[16] = S),
      (t[17] = w));
  let T = !n,
    E;
  t[18] === s
    ? (E = t[19])
    : ((E = () => s(`accept`)), (t[18] = s), (t[19] = E));
  let D;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, P.jsx)(a, {
        id: `inlineFileDiffReview.accept`,
        defaultMessage: `Accept`,
        description: `Button label for accepting proposed file content from an inline review`,
      })),
      (t[20] = D))
    : (D = t[20]);
  let O;
  t[21] !== T || t[22] !== E
    ? ((O = (0, P.jsx)(i, {
        className: `!text-chart-green`,
        color: `outline`,
        disabled: T,
        onClick: E,
        size: `toolbar`,
        children: D,
      })),
      (t[21] = T),
      (t[22] = E),
      (t[23] = O))
    : (O = t[23]);
  let k;
  return (
    t[24] !== O || t[25] !== g || t[26] !== x || t[27] !== w
      ? ((k = (0, P.jsxs)(`div`, {
          className: `flex min-w-0 flex-wrap items-center justify-end gap-2 font-sans`,
          children: [g, x, w, O],
        })),
        (t[24] = O),
        (t[25] = g),
        (t[26] = x),
        (t[27] = w),
        (t[28] = k))
      : (k = t[28]),
    k
  );
}
function j(e) {
  return (
    e.length > F ||
    e.split(
      `
`,
      5001,
    ).length > I
  );
}
var M, N, P, F, I;
function L() {
  return (L = e(() => {
    ((M = b()),
      m(),
      f(),
      T(),
      _(),
      (N = h()),
      o(),
      s(),
      l(),
      c(),
      w(),
      E(),
      n(),
      (P = g()),
      (F = 262144),
      (I = 5e3));
  }))();
}
export { L as n, O as t };
//# sourceMappingURL=inline-file-diff-review-b86b7be9a50f.js.map
