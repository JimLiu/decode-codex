import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as n,
  Hcn as r,
  Kx as i,
  Lun as a,
  Nin as o,
  Oin as s,
  Rin as c,
  Stn as l,
  UT as u,
  Ucn as d,
  Ux as f,
  WT as ee,
  _tn as p,
  cfn as m,
  dE as h,
  eln as g,
  f7t as _,
  fE as v,
  gtn as y,
  htn as b,
  iin as x,
  ltn as te,
  oin as S,
  pE as ne,
  rin as re,
  sfn as C,
  utn as w,
  vtn as ie,
  xtn as T,
  y7t as ae,
} from "./app-shared-122c56612a72.js";
import {
  SFn as E,
  eTn as D,
  f7t as oe,
  nTn as se,
  yFn as ce,
} from "./app-initial-69cd8dbddec5.js";
import { a as O, i as k, n as le, r as ue } from "./api-7f99260b4d9e.js";
async function de({
  assertReadable: e,
  cached: t,
  fileId: n,
  getPageMetadata: r,
  pageId: i,
  signal: a,
  thumbnail: o,
}) {
  e();
  let s = await r();
  e();
  let c = {
    beforeRequest: e,
    fileId: n,
    pageMetadata: s,
    pageId: i,
    signal: a,
  };
  if (o && t?.isThumbnail !== !1 && !oe(s)) {
    e();
    let n = await k(c);
    if ((e(), n != null))
      try {
        return t?.isThumbnail ? t : { blob: await D(n, a), isThumbnail: !0 };
      } catch {
        a.throwIfAborted();
      }
  }
  e();
  let l = await le(c);
  if (l != null) {
    let t = await l.blob();
    return (e(), { blob: t, isThumbnail: !1 });
  }
  let u = await ue(c);
  return (
    e(),
    t?.isThumbnail === !1 ? t : { blob: await D(u, a), isThumbnail: !1 }
  );
}
function fe() {
  return (fe = e(() => {
    (O(), se());
  }))();
}
function pe(e, t, n, r, i) {
  let a = e.ownerDocument,
    o = new AbortController(),
    s = { capture: !0, signal: o.signal },
    c = () => {
      (o.abort(), e.hasPointerCapture(t) && e.releasePointerCapture(t));
    },
    l = () => {
      (c(), i());
    },
    u = (e) => {
      if (e.pointerId === t) {
        if (e.type === `pointercancel`) {
          l();
          return;
        }
        if (e.type === `pointermove` && e.buttons % 2 != 0) {
          (e.preventDefault(), n(e));
          return;
        }
        (e.preventDefault(), e.stopPropagation());
        try {
          r(e.type === `pointerup` ? e : null);
        } finally {
          c();
        }
      }
    };
  return (
    a.addEventListener(`pointerup`, u, s),
    a.addEventListener(`pointermove`, u, s),
    a.addEventListener(`pointercancel`, u, s),
    a.defaultView?.addEventListener(`blur`, l, { signal: o.signal }),
    c
  );
}
function A() {
  return (A = e(() => {}))();
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    ((j = `_selectionFrame_b25bb_2`),
      (M = `_outline_b25bb_2`),
      (N = `_glint_b25bb_2`),
      (P = {
        selectionFrame: j,
        outline: M,
        glint: N,
        "generation-glint": `_generation-glint_b25bb_2`,
      }));
  }))();
}
function me(e) {
  let t = (0, R.c)(10),
    n,
    i,
    a;
  t[0] === e
    ? ((n = t[1]), (i = t[2]), (a = t[3]))
    : (({ className: n, placeholder: a, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = i),
      (t[3] = a));
  let o = a !== void 0 && a && `bg-text/10`,
    s;
  t[4] !== n || t[5] !== o
    ? ((s = r(`overflow-hidden rounded-md`, o, n)),
      (t[4] = n),
      (t[5] = o),
      (t[6] = s))
    : (s = t[6]);
  let c;
  return (
    t[7] !== i || t[8] !== s
      ? ((c = (0, z.jsx)(`span`, { ...i, className: s })),
        (t[7] = i),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function I(e) {
  let t = (0, R.c)(5),
    { visible: n, dashed: i } = e,
    a = i && `border-dashed`,
    o = n ? `opacity-100` : `opacity-0`,
    s;
  t[0] !== a || t[1] !== o
    ? ((s = r(
        P.outline,
        `pointer-events-none absolute inset-0 rounded-md border-2 border-strong transition-opacity duration-basic motion-reduce:transition-none`,
        a,
        o,
      )),
      (t[0] = a),
      (t[1] = o),
      (t[2] = s))
    : (s = t[2]);
  let c;
  return (
    t[3] === s
      ? (c = t[4])
      : ((c = (0, z.jsx)(`span`, {
          className: s,
          "aria-hidden": !0,
          "data-page-generation-outline": !0,
        })),
        (t[3] = s),
        (t[4] = c)),
    c
  );
}
function L(e) {
  let t = (0, R.c)(3),
    { onAnimationStart: n, onAnimationEnd: r } = e,
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i = (0, z.jsx)(`span`, {
          className: P.glint,
          "aria-hidden": !0,
          onAnimationStart: n,
          onAnimationEnd: r,
        })),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function he(e) {
  let t = (0, R.c)(3),
    { children: n } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = r(
        P.selectionFrame,
        `pointer-events-none absolute inset-0 rounded-md`,
      )),
      (t[0] = i))
    : (i = t[0]);
  let a;
  return (
    t[1] === n
      ? (a = t[2])
      : ((a = (0, z.jsx)(`span`, {
          className: i,
          "data-page-generation-selection": !0,
          children: n,
        })),
        (t[1] = n),
        (t[2] = a)),
    a
  );
}
var R, z;
function B() {
  return (B = e(() => {
    ((R = C()), d(), F(), (z = g()));
  }))();
}
var V, ge, _e, H, U, W, ve;
function G() {
  return (G = e(() => {
    ((V = `_alignmentContent_12jsz_2`),
      (ge = `_tableCell_12jsz_2`),
      (_e = `_dropPromptNod_12jsz_2`),
      (H = `_image_12jsz_2`),
      (U = `_previewButton_12jsz_2`),
      (W = `_imageFrame_12jsz_2`),
      (ve = {
        alignmentContent: V,
        tableCell: ge,
        dropPromptNod: _e,
        "image-drop-nod": `_image-drop-nod_12jsz_2`,
        image: H,
        previewButton: U,
        imageFrame: W,
      }));
  }))();
}
var ye, K, q, be;
function J() {
  return (J = e(() => {
    ((ye = `_geometryHandle_14z8o_1`),
      (K = `_geometryHandleShape_14z8o_33`),
      (q = `_alignmentGuides_14z8o_37`),
      (be = {
        geometryHandle: ye,
        geometryHandleShape: K,
        alignmentGuides: q,
      }));
  }))();
}
function xe(e) {
  let t = (0, Ce.c)(71),
    {
      alignment: n,
      animatedWidth: a,
      children: o,
      disabled: s,
      fullWidth: c,
      onAlign: u,
      onRestoreFocus: d,
      readingShiftFactor: f,
      source: p,
      width: m,
    } = e,
    h = n === void 0 ? `center` : n,
    g = ne(),
    _ = ae(ee),
    [b, x] = i(),
    [S, re] = (0, Y.useState)(null),
    C = (0, Y.useRef)(null),
    w = (0, Y.useRef)(null),
    T = (0, Y.useRef)(!1),
    E = !s && u != null && m != null && x != null && m < x - 1,
    D =
      E &&
      S?.source === p &&
      S.savedAlignment === h &&
      S.width === m &&
      S.columnWidth === x
        ? S
        : null,
    oe = Math.max(0, ((x ?? 0) - (m ?? 0)) / 2),
    se = 0;
  h === `left` ? (se = -1) : h === `right` && (se = 1);
  let O = D != null && oe > 0 ? D.offset / oe : se,
    k = ie(O),
    le = D != null,
    ue,
    de;
  (t[0] !== k || t[1] !== s || t[2] !== le || t[3] !== O || t[4] !== _
    ? ((ue = () => {
        if (_ || s || le) {
          k.jump(O);
          return;
        }
        let e = te(k, O, ce);
        return () => e.stop();
      }),
      (de = [k, O, s, le, _]),
      (t[0] = k),
      (t[1] = s),
      (t[2] = le),
      (t[3] = O),
      (t[4] = _),
      (t[5] = ue),
      (t[6] = de))
    : ((ue = t[5]), (de = t[6])),
    (0, Y.useLayoutEffect)(ue, de));
  let fe;
  t[7] !== k || t[8] !== a || t[9] !== x || t[10] !== c || t[11] !== f
    ? ((fe = () => {
        let e = a.get();
        return typeof e != `number` || x == null
          ? 0
          : `calc(${Math.max(0, (x - e) / 2) * k.get()}px + var(--page-image-reading-shift, 0px) * ${(c == null || c <= x ? 1 : Math.max(0, Math.min(1, (c - e) / (c - x)))) * f.get()})`;
      }),
      (t[7] = k),
      (t[8] = a),
      (t[9] = x),
      (t[10] = c),
      (t[11] = f),
      (t[12] = fe))
    : (fe = t[12]);
  let A = y(fe),
    j;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = () => {
        ((w.current = null), (C.current = null), re(null));
      }),
      (t[13] = j))
    : (j = t[13]);
  let M = j,
    N;
  t[14] !== D || t[15] !== g
    ? ((N = (e) => {
        if (D == null || w.current == null) return;
        let t = Se(w.current, v(e.clientX, g));
        (t.moved && !w.current.moved && C.current?.focus({ preventScroll: !0 }),
          (w.current = t),
          re(t));
      }),
      (t[14] = D),
      (t[15] = g),
      (t[16] = N))
    : (N = t[16]);
  let P = (0, Y.useEffectEvent)(N),
    F;
  t[17] !== D || t[18] !== h || t[19] !== u || t[20] !== d || t[21] !== g
    ? ((F = (e) => {
        let t = w.current;
        if (D == null || t == null) {
          M();
          return;
        }
        let n = e == null ? t : Se(t, v(e.clientX, g));
        (M(),
          n.moved && ((T.current = !0), n.target !== h && u?.(n.target), d()));
      }),
      (t[17] = D),
      (t[18] = h),
      (t[19] = u),
      (t[20] = d),
      (t[21] = g),
      (t[22] = F))
    : (F = t[22]);
  let me = (0, Y.useEffectEvent)(F),
    I = D?.startPointer,
    L;
  t[23] !== I || t[24] !== me || t[25] !== P
    ? ((L = () => {
        if (I != null && w.current != null && C.current != null)
          return pe(C.current, w.current.pointerId, P, me, () => {
            ((w.current = null), (C.current = null), re(null));
          });
      }),
      (t[23] = I),
      (t[24] = me),
      (t[25] = P),
      (t[26] = L))
    : (L = t[26]);
  let he;
  (t[27] === I ? (he = t[28]) : ((he = [I]), (t[27] = I), (t[28] = he)),
    (0, Y.useLayoutEffect)(L, he));
  let R, z;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = r(
        be.alignmentGuides,
        `pointer-events-none absolute inset-y-0 left-1/2 z-10 -translate-x-1/2`,
      )),
      (z = {
        left: `calc(50% + var(--page-image-reading-shift, 0px))`,
        width: `min(100%, var(--page-reading-width, 100%))`,
      }),
      (t[29] = R),
      (t[30] = z))
    : ((R = t[29]), (z = t[30]));
  let B;
  t[31] === D
    ? (B = t[32])
    : ((B = D?.moved
        ? (0, X.jsx)(`span`, {
            className: r(`absolute -inset-y-4 w-px bg-current opacity-40`, {
              "left-0": D.target === `left`,
              "left-1/2": D.target === `center`,
              "right-0": D.target === `right`,
            }),
            "data-page-image-alignment-preview": D.target,
          })
        : null),
      (t[31] = D),
      (t[32] = B));
  let V;
  t[33] !== b || t[34] !== B
    ? ((V = (0, X.jsx)(`span`, {
        ref: b,
        "aria-hidden": !0,
        className: R,
        style: z,
        children: B,
      })),
      (t[33] = b),
      (t[34] = B),
      (t[35] = V))
    : (V = t[35]);
  let ge = E && `[&_img]:touch-none [&_img]:cursor-grab`,
    _e = D?.moved && `[&_img]:cursor-grabbing`,
    H;
  t[36] !== ge || t[37] !== _e
    ? ((H = r(
        ve.alignmentContent,
        `relative col-start-1 row-start-1 grid grid-cols-1 place-items-center`,
        ge,
        _e,
      )),
      (t[36] = ge),
      (t[37] = _e),
      (t[38] = H))
    : (H = t[38]);
  let U = m != null || void 0,
    W;
  t[39] === A ? (W = t[40]) : ((W = { x: A }), (t[39] = A), (t[40] = W));
  let G;
  t[41] === E
    ? (G = t[42])
    : ((G = (e) => {
        E && e.preventDefault();
      }),
      (t[41] = E),
      (t[42] = G));
  let ye;
  t[43] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (e) => {
        T.current &&
          ((T.current = !1), e.preventDefault(), e.stopPropagation());
      }),
      (t[43] = ye))
    : (ye = t[43]);
  let K;
  t[44] !== D ||
  t[45] !== h ||
  t[46] !== k ||
  t[47] !== E ||
  t[48] !== x ||
  t[49] !== d ||
  t[50] !== p ||
  t[51] !== m ||
  t[52] !== g
    ? ((K = (e) => {
        if (
          !E ||
          D != null ||
          e.button !== 0 ||
          m == null ||
          x == null ||
          !(e.target instanceof Element) ||
          e.target.closest(`img`) == null
        )
          return;
        (e.preventDefault(), d(), (T.current = !1), k.stop());
        let t = Math.max(0, (x - m) / 2) * k.get();
        ((C.current = e.currentTarget),
          e.currentTarget.setPointerCapture(e.pointerId));
        let n = {
          pointerId: e.pointerId,
          source: p,
          savedAlignment: h,
          width: m,
          columnWidth: x,
          startPointer: { x: v(e.clientX, g) },
          startOffset: t,
          offset: t,
          target: h,
          moved: !1,
        };
        ((w.current = n), re(n));
      }),
      (t[44] = D),
      (t[45] = h),
      (t[46] = k),
      (t[47] = E),
      (t[48] = x),
      (t[49] = d),
      (t[50] = p),
      (t[51] = m),
      (t[52] = g),
      (t[53] = K))
    : (K = t[53]);
  let q;
  t[54] === D?.pointerId
    ? (q = t[55])
    : ((q = (e) => {
        D?.pointerId === e.pointerId && M();
      }),
      (t[54] = D?.pointerId),
      (t[55] = q));
  let J;
  t[56] !== D || t[57] !== d
    ? ((J = (e) => {
        e.key === `Escape` &&
          D != null &&
          (e.preventDefault(), e.stopPropagation(), (T.current = !0), M(), d());
      }),
      (t[56] = D),
      (t[57] = d),
      (t[58] = J))
    : (J = t[58]);
  let xe;
  t[59] !== o ||
  t[60] !== H ||
  t[61] !== U ||
  t[62] !== W ||
  t[63] !== G ||
  t[64] !== K ||
  t[65] !== q ||
  t[66] !== J
    ? ((xe = (0, X.jsx)(l.span, {
        className: H,
        "data-page-image-alignment-content": U,
        tabIndex: -1,
        initial: !1,
        style: W,
        onDragStartCapture: G,
        onClickCapture: ye,
        onPointerDown: K,
        onPointerUp: q,
        onPointerCancel: M,
        onKeyDownCapture: J,
        children: o,
      })),
      (t[59] = o),
      (t[60] = H),
      (t[61] = U),
      (t[62] = W),
      (t[63] = G),
      (t[64] = K),
      (t[65] = q),
      (t[66] = J),
      (t[67] = xe))
    : (xe = t[67]);
  let Z;
  return (
    t[68] !== V || t[69] !== xe
      ? ((Z = (0, X.jsxs)(`span`, {
          className: `relative col-start-1 row-start-1 grid w-full grid-cols-1 place-items-center`,
          children: [V, xe],
        })),
        (t[68] = V),
        (t[69] = xe),
        (t[70] = Z))
      : (Z = t[70]),
    Z
  );
}
function Se(e, t) {
  let n = t - e.startPointer.x,
    r = (e.columnWidth - e.width) / 2,
    i = Math.max(-r, Math.min(r, e.startOffset + n)),
    a = `center`,
    o = 0;
  return (
    i < -r / 2
      ? ((a = `left`), (o = -r))
      : i > r / 2 && ((a = `right`), (o = r)),
    Math.abs(i - o) <= Math.min(18, r / 3) && (i = o),
    { ...e, offset: i, target: a, moved: e.moved || Math.abs(n) >= 6 }
  );
}
var Ce, Y, X;
function Z() {
  return (Z = e(() => {
    ((Ce = C()),
      d(),
      w(),
      T(),
      p(),
      b(),
      _(),
      (Y = m()),
      E(),
      h(),
      f(),
      u(),
      G(),
      J(),
      (X = g()));
  }))();
}
function we(e, t, n = 1) {
  let r = e.columnWidth / n,
    i = e.maximumWidth / n,
    a =
      (e.savedAlignment !== `center` && e.startWidth * n < e.columnWidth - 1
        ? 1
        : 2) / n,
    o = e.startWidth + t * (e.handle === `left` ? -1 : 1) * a,
    { snap: s, resistance: c, widthOffset: l } = e,
    u = o + l,
    d = e.width,
    f = a * Te,
    ee = Math.min(Ee, (i - r) / a);
  for (let e = 0; e < 4; e++) {
    let e = o + l;
    if (c == null) {
      let t;
      if (s == null && e >= r - f) ((s = `column`), (t = Math.max(r - f, d)));
      else if (s != null && e <= r + f)
        ((s = `column`), (t = Math.min(r + f, d)));
      else if (e >= i - 16) ((s = `full`), (t = Math.max(i - 16, d)));
      else {
        u = e;
        break;
      }
      let n = (t - (s === `full` ? i : r)) / a,
        o = s === `column` && n < 0 ? 48 : De;
      c = { target: s, origin: t - (a * n) / (1 - Math.abs(n) / o) };
    }
    let { target: t, origin: n } = c,
      p = t === `full` ? i : r,
      m = (e - n) / a,
      h = t === `column` && m < 0 ? 48 : De,
      g =
        t === `column` && m < 0
          ? -20 / (1 - Te / h)
          : (t === `full` ? -1 : 1) * ee,
      _ = (m < 0 && m < g) || (t === `column` && m > 0 && i > r + 1 && m > g),
      v = _ ? g : m;
    if (((u = p + a * (v / (1 + Math.abs(v) / h))), !_)) break;
    ((d = u),
      (u += a * (m - g)),
      (l += u - e),
      (c = null),
      (s = t === `full` ? `column` : null),
      t === `column` && m > 0 && (s = `full`));
  }
  return {
    ...e,
    width: u,
    alignment: s == null ? e.alignment : `center`,
    snap: s,
    resistance: c,
    widthOffset: l,
  };
}
var Te, Ee, De;
function Oe() {
  return (Oe = e(() => {
    ((Te = 20), (Ee = 96), (De = 160));
  }))();
}
function ke(e, t, n, r = !1) {
  if (e.cropping) {
    let i = e.handle === `left` || e.handle === `right`;
    return {
      ...e,
      size: e.startSize,
      crop: je(
        e.savedCrop,
        e.handle,
        i ? t / e.startSize.width : n / e.startSize.height,
        !i && !r,
      ),
      display: e.savedDisplay,
    };
  }
  let { width: i } = e.startSize,
    a = 1 - (e.savedCrop?.left ?? 0) - (e.savedCrop?.right ?? 0),
    o = e.maximumWidth / a,
    s = we(
      {
        handle: e.handle === `left` ? `left` : `right`,
        startWidth: i,
        width: e.size.width,
        maximumWidth: e.maximumWidth,
        columnWidth: e.columnWidth,
        alignment: e.alignment,
        savedAlignment: e.savedAlignment,
        snap: e.snap,
        resistance: e.resistance,
        widthOffset: e.widthOffset,
      },
      t,
      a,
    );
  return {
    ...e,
    size: Ae(e.startSize, s.width, o),
    display: s.snap != null || s.width > 320 ? `full` : e.savedDisplay,
    layout: s.snap === `full` ? `full-width` : `normal`,
    alignment: s.alignment,
    snap: s.snap,
    resistance: s.resistance,
    widthOffset: s.widthOffset,
  };
}
function Ae(e, t, n) {
  let r = Math.round(Math.min(Math.max(t, Math.min(96, n)), n));
  return { width: r, height: Math.round((e.height * r) / e.width) };
}
function je(e, t, n, r = !0) {
  let i = {
      top: e?.top ?? 0,
      bottom: e?.bottom ?? 0,
      left: e?.left ?? 0,
      right: e?.right ?? 0,
    },
    a = { top: `bottom`, bottom: `top`, left: `right`, right: `left` }[t],
    o = Math.min(
      (0.9 - i[t] - i[a]) / (r ? 2 : 1),
      Math.max(
        r ? -Math.min(i[t], i[a]) : -i[t],
        t === `top` || t === `left` ? n : -n,
      ),
    );
  return ((i[t] += o), r && (i[a] += o), i);
}
function Me() {
  return (Me = e(() => {
    Oe();
  }))();
}
function Ne() {
  let e = new Set(),
    t = new Set(),
    n = [],
    r = !1;
  return {
    getSnapshot: () => n,
    subscribe: (e) => (t.add(e), () => t.delete(e)),
    mount: (t) => {
      (e.add(t), (r = !0));
    },
    unmount: (t) => {
      r = e.delete(t) || r;
    },
    publish: () => {
      r && ((r = !1), (n = [...e]), t.forEach((e) => e()));
    },
  };
}
function Pe() {
  return (Pe = e(() => {}))();
}
function Fe(e) {
  let t = (0, Le.c)(78),
    {
      children: n,
      alignment: a,
      onAlign: s,
      source: u,
      layout: d,
      overlay: f,
      display: p,
      placeholder: m,
      tray: h,
      size: g,
      crop: _,
      onResize: y,
      onCrop: b,
      onRestoreFocus: S,
    } = e,
    C = h !== void 0 && h,
    w = c(),
    T = ae(ee),
    E = (0, Q.useId)(),
    D = ne(),
    oe = (0, Q.useRef)(null),
    [se, O] = i(),
    k = (0, Q.useRef)(null),
    le = (0, Q.useRef)(null),
    ue = (0, Q.useRef)(null),
    [de, fe] = i(),
    A = (0, Q.useRef)(null),
    j = (0, Q.useRef)(null),
    [M, N] = (0, Q.useState)(null),
    [P, F] = (0, Q.useState)(null),
    I;
  t[0] !== a ||
  t[1] !== _ ||
  t[2] !== p ||
  t[3] !== M ||
  t[4] !== d ||
  t[5] !== b ||
  t[6] !== y ||
  t[7] !== g ||
  t[8] !== u
    ? ((I =
        y != null &&
        g != null &&
        M != null &&
        (M.source == null || M.source === u) &&
        (0, Re.default)(M.savedSize, g) &&
        (0, Re.default)(M.savedCrop, _) &&
        M.savedLayout === d &&
        M.savedDisplay === p &&
        M.savedAlignment === (a ?? `center`) &&
        (!M.cropping || b != null)
          ? M
          : null),
      (t[0] = a),
      (t[1] = _),
      (t[2] = p),
      (t[3] = M),
      (t[4] = d),
      (t[5] = b),
      (t[6] = y),
      (t[7] = g),
      (t[8] = u),
      (t[9] = I))
    : (I = t[9]);
  let L = I,
    R = L?.size ?? g,
    z = L?.crop ?? _,
    B = 1 - (z?.top ?? 0) - (z?.bottom ?? 0),
    V = 1 - (z?.left ?? 0) - (z?.right ?? 0),
    ge = p === `minimal` && (L == null || L.cropping) ? 320 : void 0,
    _e = O;
  L != null && !L.cropping
    ? (_e = L.maximumWidth)
    : P != null && d === `normal` && (_e = fe ?? O);
  let H =
      R == null
        ? void 0
        : Math.min(Math.min(R.width, ge ?? R.width) * V, _e ?? R.width),
    U = R == null ? void 0 : (R.width * V) / (R.height * B),
    W;
  L?.snap === `full`
    ? (W = L.maximumWidth)
    : L?.snap === `column` && (W = L.columnWidth);
  let G = ie(H ?? `100%`),
    ye = (0, Q.useRef)(!1),
    K = L?.readingShiftFactor ?? (d === `full-width` ? 0 : 1),
    q = ie(K),
    J = L != null,
    Se,
    Ce;
  (t[10] !== q ||
  t[11] !== G ||
  t[12] !== O ||
  t[13] !== J ||
  t[14] !== K ||
  t[15] !== T ||
  t[16] !== H
    ? ((Se = () => {
        let e = ye.current && H != null && typeof G.get() == `number`;
        if (((ye.current = O != null), T || J || !e)) {
          if ((G.jump(H ?? `100%`), q.jump(K), J)) return;
          let e = () => F(null);
          return (x.update(e), () => re(e));
        }
        let t = 2,
          n = {
            ...ce,
            onComplete: () => {
              (--t, t === 0 && F(null));
            },
          },
          r = [te(G, H ?? `100%`, n), te(q, K, n)];
        return () => {
          for (let e of r) e.stop();
        };
      }),
      (Ce = [q, G, H, O, J, K, T]),
      (t[10] = q),
      (t[11] = G),
      (t[12] = O),
      (t[13] = J),
      (t[14] = K),
      (t[15] = T),
      (t[16] = H),
      (t[17] = Se),
      (t[18] = Ce))
    : ((Se = t[17]), (Ce = t[18])),
    (0, Q.useLayoutEffect)(Se, Ce));
  let Y = () => {
      let e = k.current?.getBoundingClientRect(),
        t = oe.current?.getBoundingClientRect();
      if (!e?.width || !e.height || !t?.width || g == null) return null;
      let n = v(e.width, D) / V;
      return {
        size: { width: n, height: (n * g.height) / g.width },
        maximumWidth: v(t.width, D),
        fullWidth: v(le.current?.getBoundingClientRect().width ?? t.width, D),
        columnWidth: v(ue.current?.getBoundingClientRect().width ?? t.width, D),
      };
    },
    X;
  t[19] === D
    ? (X = t[20])
    : ((X = (e, t) => {
        let n = v(e.clientX, D) - t.startPointer.x,
          r = v(e.clientY, D) - t.startPointer.y;
        return {
          ...ke(t, n, r, e.altKey),
          readingShiftFactor: t.readingShiftFactor,
          moved:
            t.moved ||
            (t.handle === `left` || t.handle === `right` ? n !== 0 : r !== 0),
        };
      }),
      (t[19] = D),
      (t[20] = X));
  let Z = X,
    we;
  t[21] === T
    ? (we = t[22])
    : ((we = () => {
        j.current != null &&
          (F(!T && !j.current.cropping ? j.current.maximumWidth : null),
          (j.current = null),
          (A.current = null),
          N(null));
      }),
      (t[21] = T),
      (t[22] = we));
  let Te = we,
    Ee = (0, Q.useEffectEvent)(Te),
    De;
  t[23] !== L || t[24] !== Z
    ? ((De = (e) => {
        if (L == null || j.current == null) return;
        let t = Z(e, j.current);
        ((j.current = t), N(t));
      }),
      (t[23] = L),
      (t[24] = Z),
      (t[25] = De))
    : (De = t[25]);
  let Oe = (0, Q.useEffectEvent)(De),
    Me = (0, Q.useEffectEvent)((e) => {
      let t = j.current;
      if (L == null || t == null || y == null) {
        Te();
        return;
      }
      let n = e == null ? t : Z(e, t);
      if ((Te(), !n.moved)) {
        S();
        return;
      }
      if (n.cropping)
        n.crop != null &&
          !(0, Re.default)(n.crop, L.savedCrop ?? { top: 0, bottom: 0 }) &&
          b?.(n.crop, n.size);
      else {
        let e = n.size.width;
        n.snap === `full`
          ? (e = L.maximumWidth / V)
          : n.snap === `column` && (e = L.columnWidth / V);
        let t = Ae(n.size, e, L.maximumWidth / V),
          r = k.current?.getBoundingClientRect().width;
        (F(
          !T &&
            (n.readingShiftFactor !== (n.layout === `full-width` ? 0 : 1) ||
              (n.snap != null &&
                r != null &&
                Math.abs(v(r, D) - t.width * V) > 1))
            ? L.maximumWidth
            : null,
        ),
          n.alignment === L.savedAlignment
            ? n.display !== L.savedDisplay || n.layout !== L.savedLayout
              ? y(t, n.display, n.layout)
              : (0, Re.default)(t, L.savedSize) || y(t)
            : y(t, n.display, n.layout, n.alignment));
      }
      S();
    }),
    Ne = L?.startPointer,
    Pe;
  t[26] !== Ee || t[27] !== Ne || t[28] !== Me || t[29] !== Oe
    ? ((Pe = () => {
        if (Ne != null && j.current != null && A.current != null)
          return pe(A.current, j.current.pointerId, Oe, Me, Ee);
      }),
      (t[26] = Ee),
      (t[27] = Ne),
      (t[28] = Me),
      (t[29] = Oe),
      (t[30] = Pe))
    : (Pe = t[30]);
  let Fe;
  (t[31] === Ne ? (Fe = t[32]) : ((Fe = [Ne]), (t[31] = Ne), (t[32] = Fe)),
    (0, Q.useLayoutEffect)(Pe, Fe));
  let Ve;
  t[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ve = r(
        ve.imageFrame,
        `relative grid w-full max-w-full grid-cols-1 place-items-center`,
      )),
      (t[33] = Ve))
    : (Ve = t[33]);
  let He;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = { width: `var(--page-full-width, 100%)` }), (t[34] = He))
    : (He = t[34]);
  let Ue;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = { width: `min(100%, var(--page-reading-width, 100%))` }),
      (t[35] = Ue))
    : (Ue = t[35]);
  let We;
  t[36] !== L?.snap || t[37] !== U || t[38] !== R || t[39] !== W
    ? ((We =
        W != null && R != null
          ? (0, $.jsx)(`span`, {
              "aria-hidden": !0,
              className: r(
                be.alignmentGuides,
                `pointer-events-none absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-md border border-current opacity-40`,
              ),
              "data-page-image-snap-preview": L?.snap,
              style: {
                left:
                  L?.snap === `column`
                    ? `calc(50% + var(--page-image-reading-shift, 0px))`
                    : void 0,
                width: W,
                aspectRatio: U,
              },
            })
          : null),
      (t[36] = L?.snap),
      (t[37] = U),
      (t[38] = R),
      (t[39] = W),
      (t[40] = We))
    : (We = t[40]);
  let Ge = xe,
    Ke = L?.alignment ?? a,
    qe = L?.maximumWidth ?? P ?? O ?? null,
    Je = L != null,
    Ye = l,
    Xe = R == null && (C ? `w-full` : `h-32 w-full`),
    Ze;
  t[41] === Xe
    ? (Ze = t[42])
    : ((Ze = r(
        `relative col-start-1 row-start-1 grid max-w-full grid-cols-1 place-items-center`,
        Xe,
      )),
      (t[41] = Xe),
      (t[42] = Ze));
  let Qe = R == null && C ? 256 : void 0,
    $e;
  t[43] !== G || t[44] !== U || t[45] !== Qe
    ? (($e = { width: G, height: Qe, aspectRatio: U }),
      (t[43] = G),
      (t[44] = U),
      (t[45] = Qe),
      (t[46] = $e))
    : ($e = t[46]);
  let et = `${100 / V}%`,
    tt = `${100 / B}%`,
    nt = `${(-100 * (z?.left ?? 0)) / V}%`,
    rt = `${(-100 * (z?.top ?? 0)) / B}%`,
    it;
  t[47] !== et || t[48] !== tt || t[49] !== nt || t[50] !== rt
    ? ((it = { width: et, height: tt, left: nt, top: rt }),
      (t[47] = et),
      (t[48] = tt),
      (t[49] = nt),
      (t[50] = rt),
      (t[51] = it))
    : (it = t[51]);
  let at;
  t[52] !== n || t[53] !== it
    ? ((at = (0, $.jsx)(`span`, {
        className: `absolute grid grid-cols-1 place-items-center`,
        style: it,
        children: n,
      })),
      (t[52] = n),
      (t[53] = it),
      (t[54] = at))
    : (at = t[54]);
  let ot;
  t[55] !== f || t[56] !== m || t[57] !== at
    ? ((ot = (0, $.jsxs)(me, {
        className: `absolute inset-0`,
        "data-page-image-surface": !0,
        placeholder: m,
        children: [at, f],
      })),
      (t[55] = f),
      (t[56] = m),
      (t[57] = at),
      (t[58] = ot))
    : (ot = t[58]);
  let st =
      y != null && g != null
        ? (0, $.jsxs)(he, {
            children: [
              (0, $.jsx)(`span`, {
                id: E,
                className: `sr-only`,
                children: (0, $.jsx)(o, { ...Be.keyboard }),
              }),
              ze.map((e) => {
                let t = e === `left` || e === `right`;
                return !t && b == null
                  ? null
                  : (0, $.jsx)(
                      `button`,
                      {
                        type: `button`,
                        "aria-label": w.formatMessage(Be[e]),
                        "aria-describedby": E,
                        className: r(
                          be.geometryHandle,
                          `absolute z-30 grid size-6 touch-none place-items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`,
                        ),
                        "data-page-media-handle": e,
                        onClick: Ie,
                        onKeyDown: (n) => {
                          if (n.key === `Escape`) {
                            (n.preventDefault(),
                              n.stopPropagation(),
                              Te(),
                              S());
                            return;
                          }
                          if (
                            ![
                              `ArrowDown`,
                              `ArrowLeft`,
                              `ArrowRight`,
                              `ArrowUp`,
                              `Home`,
                            ].includes(n.key)
                          )
                            return;
                          (n.preventDefault(), n.stopPropagation());
                          let r = Y();
                          if (r != null) {
                            if (b != null && (!t || n.altKey)) {
                              if (n.key === `Home`) {
                                let i = {
                                  ...(_ ?? { top: 0, bottom: 0 }),
                                  [e]: 0,
                                };
                                (n.altKey ||
                                  (t
                                    ? ((i.left = 0), (i.right = 0))
                                    : ((i.top = 0), (i.bottom = 0))),
                                  b(i, r.size));
                              } else
                                (t
                                  ? n.key === `ArrowLeft` ||
                                    n.key === `ArrowRight`
                                  : n.key === `ArrowDown` ||
                                    n.key === `ArrowUp`) &&
                                  b?.(
                                    je(
                                      _,
                                      e,
                                      ((n.key === `ArrowDown` ||
                                      n.key === `ArrowRight`
                                        ? 1
                                        : -1) *
                                        (n.shiftKey ? 32 : 16)) /
                                        (t ? r.size.width : r.size.height),
                                      !n.altKey,
                                    ),
                                    r.size,
                                  );
                            } else if (n.key !== `Home`) {
                              let e =
                                n.key === `ArrowDown` || n.key === `ArrowRight`
                                  ? 1
                                  : -1;
                              y(
                                Ae(
                                  r.size,
                                  r.size.width +
                                    (e * (n.shiftKey ? 32 : 16)) / V,
                                  p === `minimal`
                                    ? Math.min(320, r.maximumWidth / V)
                                    : r.maximumWidth / V,
                                ),
                                void 0,
                                void 0,
                                r.size.width * V >= r.columnWidth - 1
                                  ? `center`
                                  : void 0,
                              );
                            }
                          }
                        },
                        onPointerDown: (n) => {
                          if (n.button !== 0 || L != null) return;
                          let r = Y();
                          if (r == null) return;
                          let i = b != null && (!t || n.altKey);
                          (n.preventDefault(),
                            n.stopPropagation(),
                            G.jump(r.size.width * V),
                            q.stop(),
                            n.currentTarget.focus({ preventScroll: !0 }),
                            (A.current = n.currentTarget),
                            n.currentTarget.setPointerCapture?.(n.pointerId),
                            F(null));
                          let o = null;
                          t &&
                          !i &&
                          Math.abs(r.size.width * V - r.columnWidth) <= 1
                            ? (o = `column`)
                            : t &&
                              !i &&
                              r.size.width * V >= r.fullWidth - 1 &&
                              (o = `full`);
                          let s = {
                            readingShiftFactor: q.get(),
                            pointerId: n.pointerId,
                            source: u,
                            handle: e,
                            cropping: i,
                            moved: !1,
                            alignment:
                              !i && t && r.size.width * V >= r.columnWidth - 1
                                ? `center`
                                : (a ?? `center`),
                            savedAlignment: a ?? `center`,
                            startPointer: {
                              x: v(n.clientX, D),
                              y: v(n.clientY, D),
                            },
                            startSize: r.size,
                            savedSize: g,
                            savedCrop: _,
                            savedLayout: d,
                            savedDisplay: p,
                            display: p,
                            size: r.size,
                            crop: _,
                            maximumWidth: t ? r.fullWidth : r.maximumWidth,
                            columnWidth: r.columnWidth,
                            layout: d,
                            snap: o,
                            resistance:
                              o == null
                                ? null
                                : { target: o, origin: r.size.width },
                            widthOffset: 0,
                          };
                          ((j.current = s), N(s));
                        },
                        onPointerUp: (e) => {
                          L?.pointerId === e.pointerId &&
                            (e.preventDefault(), e.stopPropagation(), Te());
                        },
                        onPointerCancel: Te,
                        children: (0, $.jsx)(`span`, {
                          "aria-hidden": !0,
                          className: r(
                            be.geometryHandleShape,
                            `pointer-events-none rounded-sm bg-current`,
                            t ? `h-8 w-1` : `h-1 w-8`,
                          ),
                        }),
                      },
                      e,
                    );
              }),
            ],
          })
        : null,
    ct;
  t[59] !== k ||
  t[60] !== Ye.span ||
  t[61] !== Ze ||
  t[62] !== $e ||
  t[63] !== ot ||
  t[64] !== st
    ? ((ct = (0, $.jsxs)(Ye.span, {
        ref: k,
        className: Ze,
        "data-page-image-frame": !0,
        initial: !1,
        style: $e,
        children: [ot, st],
      })),
      (t[59] = k),
      (t[60] = Ye.span),
      (t[61] = Ze),
      (t[62] = $e),
      (t[63] = ot),
      (t[64] = st),
      (t[65] = ct))
    : (ct = t[65]);
  let lt;
  return (
    t[66] !== Ge ||
    t[67] !== q ||
    t[68] !== G ||
    t[69] !== s ||
    t[70] !== S ||
    t[71] !== u ||
    t[72] !== Ke ||
    t[73] !== qe ||
    t[74] !== Je ||
    t[75] !== ct ||
    t[76] !== H
      ? ((lt = (0, $.jsx)(Ge, {
          alignment: Ke,
          animatedWidth: G,
          fullWidth: qe,
          onAlign: s,
          onRestoreFocus: S,
          readingShiftFactor: q,
          source: u,
          width: H,
          disabled: Je,
          children: ct,
        })),
        (t[66] = Ge),
        (t[67] = q),
        (t[68] = G),
        (t[69] = s),
        (t[70] = S),
        (t[71] = u),
        (t[72] = Ke),
        (t[73] = qe),
        (t[74] = Je),
        (t[75] = ct),
        (t[76] = H),
        (t[77] = lt))
      : (lt = t[77]),
    (0, $.jsxs)(`span`, {
      ref: (e) => {
        ((oe.current = e), se(e));
      },
      className: Ve,
      "data-page-image-container": !0,
      "data-page-media-container": !0,
      "data-page-media-resizing": L != null || void 0,
      "data-page-image-width-dragging":
        P != null || (L != null && !L.cropping) || void 0,
      children: [
        (0, $.jsx)(`span`, {
          ref: le,
          "aria-hidden": !0,
          "data-page-image-width": `full-width`,
          className: `pointer-events-none invisible absolute`,
          style: He,
          children: (0, $.jsx)(`span`, {
            ref: (e) => {
              ((ue.current = e), de(e));
            },
            className: `block`,
            "data-page-image-width": `normal`,
            style: Ue,
          }),
        }),
        We,
        lt,
      ],
    })
  );
}
function Ie(e) {
  (e.preventDefault(), e.stopPropagation());
}
var Le, Re, Q, $, ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((Le = C()),
      d(),
      w(),
      S(),
      T(),
      p(),
      (Re = t(a(), 1)),
      _(),
      (Q = m()),
      s(),
      E(),
      h(),
      B(),
      f(),
      u(),
      Z(),
      Me(),
      Pe(),
      G(),
      J(),
      ($ = g()),
      (ze = [`left`, `right`, `top`, `bottom`]),
      (Be = n({
        left: {
          id: `codex.page.image.resizeLeft`,
          defaultMessage: `Resize image from the left edge`,
          description: `Proportional resize handle; Option or Alt switches to cropping`,
        },
        right: {
          id: `codex.page.image.resizeRight`,
          defaultMessage: `Resize image from the right edge`,
          description: `Proportional resize handle; Option or Alt switches to cropping`,
        },
        top: {
          id: `codex.page.image.cropTop`,
          defaultMessage: `Crop image from the top edge`,
          description: `Image vertical crop handle`,
        },
        bottom: {
          id: `codex.page.image.cropBottom`,
          defaultMessage: `Crop image from the bottom edge`,
          description: `Image vertical crop handle`,
        },
        keyboard: {
          id: `codex.page.image.geometryKeyboard`,
          defaultMessage: `Drag left or right to resize, or top or bottom to crop symmetrically. Hold Option or Alt to crop only the dragged edge. Use arrow keys to adjust, Shift for larger steps, and Escape to cancel. Home restores cropped edges.`,
          description: `Keyboard instructions for image resize and crop handles`,
        },
      })));
  }))();
}
async function He(e, t) {
  if (
    (t.throwIfAborted(),
    [
      `image/png`,
      `image/jpeg`,
      `image/gif`,
      `image/webp`,
      `image/avif`,
    ].includes(e.type))
  )
    return URL.createObjectURL(e);
  let n = new FileReader(),
    r = () => n.abort();
  t.addEventListener(`abort`, r, { once: !0 });
  try {
    return await new Promise((t, r) => {
      ((n.onload = () => {
        typeof n.result == `string`
          ? t(n.result)
          : r(Error(`Image data URL is unavailable`));
      }),
        (n.onerror = () =>
          r(Error(`Image URL encoding failed`, { cause: n.error }))),
        (n.onabort = () =>
          r(new DOMException(`Image URL encoding cancelled`, `AbortError`))),
        n.readAsDataURL(e));
    });
  } finally {
    t.removeEventListener(`abort`, r);
  }
}
function Ue() {
  return (Ue = e(() => {}))();
}
export {
  B as _,
  Ne as a,
  de as b,
  Oe as c,
  G as d,
  ve as f,
  me as g,
  he as h,
  Ve as i,
  J as l,
  I as m,
  Ue as n,
  Pe as o,
  L as p,
  Fe as r,
  we as s,
  He as t,
  be as u,
  A as v,
  fe as x,
  pe as y,
};
//# sourceMappingURL=url-f38c249c7d72.js.map
