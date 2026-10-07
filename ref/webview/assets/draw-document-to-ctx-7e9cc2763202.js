import { r as e } from "./rolldown-runtime-7467d20d835c.js";
import {
  $ as t,
  $t as n,
  Jt as r,
  Kt as i,
  Qt as a,
  Xt as o,
  Yt as s,
  Zt as c,
  _n as l,
  _t as u,
  an as d,
  bt as f,
  cn as p,
  dn as m,
  en as h,
  ft as g,
  gn as _,
  gt as v,
  ht as y,
  in as b,
  ln as x,
  mt as S,
  nn as C,
  on as w,
  pt as T,
  qt as E,
  rn as D,
  sn as O,
  t as k,
  tn as A,
  un as j,
  ut as M,
  vt as N,
  xn as ee,
  xt as te,
} from "./presentation-2d2953ab876c.js";
import { f as P, mt as F } from "./presentation-7b702333b306.js";
import { n as I } from "./document-b438fa947b39.js";
const L = new WeakMap(),
  R = new WeakMap(),
  z = new WeakMap(),
  ne = new WeakMap();
function re(e, t) {
  if (!e || e.imageData.byteLength !== t.byteLength) return !1;
  for (let n = 0; n < t.byteLength; n += 1)
    if (e.imageData[n] !== t[n]) return !1;
  return !0;
}
function ie(e, t, n, r) {
  let i = n.get(e);
  if (re(i, t)) return i;
  let a = r.get(t);
  return re(a, t) ? a : void 0;
}
function B(e) {
  if (e.buffer instanceof ArrayBuffer) return e;
  let t = new Uint8Array(e.byteLength);
  return (t.set(e), t);
}
function V(e, t, n) {
  if (/\bwidth\s*=|\bheight\s*=/.test(e))
    return new Blob([e], { type: `image/svg+xml` });
  let r = e.replace(/<svg\b([^>]*)>/, `<svg$1 width="${t}" height="${n}">`);
  return new Blob([r], { type: `image/svg+xml` });
}
function H() {
  let e = globalThis.devicePixelRatio;
  return typeof e == `number` && Number.isFinite(e) && e > 0 ? e : 1;
}
function U() {
  let e = globalThis.Image;
  if (e) return e;
}
async function W(e, t) {
  let n = U();
  if (!n || typeof URL > `u` || typeof URL.createObjectURL != `function`)
    return;
  let r = URL.createObjectURL(e);
  try {
    let e = new n();
    if (typeof e.decode == `function`) ((e.src = r), await e.decode());
    else {
      let t = new Promise((t, n) => {
        ((e.onload = () => t()),
          (e.onerror = () => n(Error(`Failed to decode SVG image payload.`))));
      });
      ((e.src = r), await t);
    }
    return await createImageBitmap(e, t);
  } finally {
    typeof URL.revokeObjectURL == `function` && URL.revokeObjectURL(r);
  }
}
async function G(e, t) {
  try {
    let n = await W(e, t);
    if (n) return n;
  } catch {}
  return createImageBitmap(e, t);
}
async function K(e, t, n) {
  let r = e.data;
  if (v(e.contentType)) {
    let i = { targetWidth: t, targetHeight: n, devicePixelRatio: T() },
      a = `${e.contentType}_${g(i)}`,
      o = ie(e, r, ne, z),
      s = o?.bitmaps.get(a);
    if (s) return s;
    let c = S(e.contentType, r, i).then((t) => {
      if (!t) throw Error(`Unsupported image content type "${e.contentType}"`);
      return t;
    });
    ((o ??= { imageData: new Uint8Array(r), bitmaps: new Map() }),
      o.bitmaps.set(a, c),
      z.set(r, o),
      ne.set(e, o));
    try {
      return await c;
    } catch (e) {
      throw (o.bitmaps.get(a) === c && o.bitmaps.delete(a), e);
    }
  }
  let i = ie(e, r, R, L),
    a = i?.bitmaps.get(e.contentType);
  if (a) return a;
  let o;
  if (y(e.contentType))
    o = S(e.contentType, r).then((t) => {
      if (!t) throw Error(`Unsupported image content type "${e.contentType}"`);
      return t;
    });
  else if (e.contentType === `image/svg+xml`) {
    let e = Math.round(t ?? 1),
      i = Math.round(n ?? 1),
      a = H();
    o = G(V(new TextDecoder().decode(r), e, i), {
      resizeWidth: e * a,
      resizeHeight: i * a,
    });
  } else {
    let t = new Blob([B(r)], { type: e.contentType });
    o = createImageBitmap(t);
  }
  ((i ??= { imageData: new Uint8Array(r), bitmaps: new Map() }),
    i.bitmaps.set(e.contentType, o),
    L.set(r, i),
    R.set(e, i));
  try {
    return await o;
  } catch (t) {
    throw (
      i.bitmaps.get(e.contentType) === o && i.bitmaps.delete(e.contentType),
      t
    );
  }
}
function q(e) {
  let t = e === void 0 ? 1 : Math.floor(e);
  return t > 1 ? t : 1;
}
function ae(e) {
  for (let t of e)
    for (let e of t.cells ?? [])
      if (e.horizontalMerge === !1 || e.verticalMerge === !1) return !0;
  return !1;
}
function oe(e) {
  return e.map((e) => ({ ...e, cells: e.cells.map((e) => ({ ...e })) }));
}
function se(e) {
  for (let t of e)
    for (let e = 0; e < t.cells.length; e += 1) {
      let n = t.cells[e];
      if (!n || n.horizontalMerge !== !0) {
        n?.horizontalMerge === !1 && (n.horizontalMerge = !0);
        continue;
      }
      let r = q(n.gridSpan),
        i = e + 1;
      for (; i < t.cells.length; ) {
        let e = t.cells[i];
        if (!e || e.horizontalMerge !== !1) break;
        ((r += q(e.gridSpan)), (e.horizontalMerge = !0), (i += 1));
      }
      (r > 1 && (n.gridSpan = r), (n.horizontalMerge = void 0));
    }
}
function ce(e) {
  let t = [],
    n = 0;
  for (let r of e.cells ?? []) {
    if (!r || r.horizontalMerge === !0) continue;
    let e = q(r.gridSpan);
    (t.push({ cell: r, columnIndex: n, columnSpan: e }), (n += e));
  }
  return t;
}
function le(e) {
  let t = new Map(),
    n = new Set();
  for (let r of e) {
    let e = ce(r);
    for (let r of e) {
      let { cell: e, columnIndex: i, columnSpan: a } = r;
      if (e.verticalMerge === !0) {
        let r = { cell: e, rowSpan: 1 };
        n.add(r);
        for (let e = 0; e < a; e += 1) t.set(i + e, r);
        e.verticalMerge = void 0;
        continue;
      }
      if (e.verticalMerge === !1) {
        let n = t.get(i);
        if (n) {
          n.rowSpan += 1;
          for (let e = 0; e < a; e += 1) t.set(i + e, n);
        }
        e.verticalMerge = !0;
        continue;
      }
      for (let e = 0; e < a; e += 1) t.delete(i + e);
    }
  }
  let r = new Set();
  for (let e of n)
    r.has(e.cell) ||
      (r.add(e.cell),
      e.rowSpan > 1 &&
        (e.cell.rowSpan = Math.max(q(e.cell.rowSpan), e.rowSpan)));
}
function ue(e) {
  let t = e.table;
  if (!t || t.rows.length === 0 || !ae(t.rows)) return e;
  let n = oe(t.rows);
  return (se(n), le(n), { ...e, table: { ...t, rows: n } });
}
function de(e) {
  return e.element.placement?.behindDocument === !0;
}
function fe(e) {
  return e.element.placement?.relativeHeight !== void 0 &&
    Number.isFinite(e.element.placement.relativeHeight)
    ? e.element.placement.relativeHeight
    : e.element.zIndex !== void 0 && Number.isFinite(e.element.zIndex)
      ? e.element.zIndex
      : 0;
}
function pe(e) {
  let t = [],
    n = [];
  for (let r of e) {
    if (de(r)) {
      t.push(r);
      continue;
    }
    n.push(r);
  }
  let r = (e, t) => fe(e) - fe(t);
  return (t.sort(r), n.sort(r), [...t, ...n]);
}
const me = {
    accent1: `accent1`,
    accent2: `accent2`,
    accent3: `accent3`,
    accent4: `accent4`,
    accent5: `accent5`,
    accent6: `accent6`,
    bg1: `lt1`,
    tx1: `dk1`,
    bg2: `lt2`,
    tx2: `dk2`,
    hlink: `hlink`,
    folHlink: `folHlink`,
  },
  J = C(new t({ stub: () => {} }, void 0), me);
function he(e) {
  return C(e, me);
}
function ge(e) {
  return he(new t({ stub: () => {} }, e));
}
function _e(e, t, n, r = J) {
  return !e.paragraphs || e.paragraphs.length === 0
    ? 0
    : (i(e, t, r, void 0, {
        mode: `layout`,
        bboxPx: { x: 0, y: 0, width: Math.max(1, n), height: 1e5 },
        paddingPx: { left: 0, right: 0, top: 0, bottom: 0 },
        wrap: !0,
        paragraphSpacingUnit: `twips`,
      })?.height ?? Math.max(18, e.paragraphs.length * 18));
}
const ve = `__docxInlineParagraphId:`;
function ye(e) {
  if (!(e === void 0 || e <= 0)) return e * j;
}
function be(e) {
  if (e !== void 0 && Number.isFinite(e)) return e * j;
}
function xe(e, t) {
  if (e) {
    for (let n of e.split(`;`)) if (n.startsWith(t)) return n.slice(t.length);
  }
}
function Se(e, t, n) {
  return e.placement?.type === t && e.placement.anchorParagraphId
    ? e.placement.anchorParagraphId
    : xe(e.id, n);
}
function Ce(e, t = { widthPx: 180, heightPx: 120 }) {
  if (!e.bbox) return t;
  let n = ye(e.bbox.widthEmu),
    r = ye(e.bbox.heightEmu);
  return n !== void 0 && r !== void 0
    ? { widthPx: n, heightPx: r }
    : n === void 0
      ? r === void 0
        ? t
        : { widthPx: 1, heightPx: r }
      : { widthPx: n, heightPx: 1 };
}
function we(e, t) {
  return be(e.bbox?.xEmu) ?? t;
}
function Te(e, t) {
  return be(e.bbox?.yEmu) ?? t;
}
function Ee(e, t) {
  let n = Se(e, 2, `__docxAnchorParagraphId:`),
    r = be(e.placement?.yOffsetEmu) ?? be(e.bbox?.yEmu) ?? 0;
  if (e.placement?.verticalRelativeFrom?.trim().toLowerCase() === `page`)
    return r;
  if (!n) return;
  let i = t.get(n);
  if (i !== void 0) return i + r;
}
function De(e, t) {
  let n = Se(e, 1, ve);
  if (!n) return;
  let r = t.get(n);
  if (r !== void 0) return r + (be(e.bbox?.yEmu) ?? 0);
}
function Oe(e) {
  return Se(e, 1, ve) !== void 0;
}
function ke(e) {
  return Ce(e);
}
function Y(e) {
  return p(e);
}
function X(e) {
  return e / j;
}
function Ae(e) {
  let t = e.table;
  if (!t || t.rows.length === 0) return 0;
  let n = 0;
  for (let e of t.rows)
    e.heightEmu && e.heightEmu > 0 ? (n += e.heightEmu * j) : (n += 24);
  return Math.max(n, t.rows.length * 24);
}
function je(e, t) {
  let n =
    e.bbox?.widthEmu !== void 0 && e.bbox.widthEmu > 0
      ? e.bbox.widthEmu * j
      : void 0;
  return n && Number.isFinite(n) && n > 0 ? n : t;
}
function Me(e, t) {
  let n = e.bbox?.xEmu === void 0 ? void 0 : e.bbox.xEmu * j;
  return n !== void 0 && Number.isFinite(n) ? n : t;
}
function Ne(e, t, n, r = J, i) {
  return Ie(e, t, n, r, i).heightPx;
}
function Pe(e, t, n, r, i) {
  let a = e.table;
  if (!a || a.rows.length === 0) return;
  let o = {
    ...e,
    type: P.ELEMENT_TYPE_TABLE,
    bbox: {
      xEmu: 0,
      yEmu: 0,
      widthEmu: X(Math.max(1, n)),
      heightEmu: e.bbox?.heightEmu,
    },
  };
  return u(ue(o), t, r, {
    paragraphSpacingUnit: `twips`,
    explicitRowHeightBehavior: `atLeast`,
    autoRowMinimumHeightPx: 0,
    fitColumnWidthsToFrame: !0,
    drawDefaultCellBorders: !1,
    collapseParagraphBoundarySpacing: !1,
    documentGridLinePitchTwips: i,
  });
}
function Fe(e) {
  let t = e.table;
  return t
    ? t.rows.map((e) => (e.heightEmu && e.heightEmu > 0 ? e.heightEmu * j : 24))
    : [];
}
function Ie(e, t, n, r = J, i) {
  let a = e.table;
  if (!a || a.rows.length === 0)
    return { widthPx: n, heightPx: 0, rowHeightsPx: [] };
  let o = Pe(e, t, n, r, i),
    s = Fe(e),
    c = o?.rowHeightsPx.length === a.rows.length ? o.rowHeightsPx : s,
    l = Ae(e),
    u = o && o.heightPx > 0 ? o.heightPx : c.reduce((e, t) => e + t, 0);
  return { widthPx: n, heightPx: u > 0 ? u : l, rowHeightsPx: c };
}
function Le() {
  return [];
}
function Re(e) {
  return e.map((e) => ({ ...e }));
}
function ze(e, t, n, r) {
  return e < r - 0.01 && n < t - 0.01;
}
function Be(e, t) {
  return (
    e.emptyTextOnly === t.emptyTextOnly &&
    ze(e.leftPx, e.rightPx, t.leftPx, t.rightPx) &&
    ze(e.topPx, e.bottomPx, t.topPx, t.bottomPx)
  );
}
function Ve(e, t) {
  return !e.emptyTextOnly || t;
}
function He(e, t) {
  let n = { ...t },
    r = !0;
  for (; r; ) {
    r = !1;
    for (let t = e.length - 1; t >= 0; --t) {
      let i = e[t];
      i &&
        Be(i, n) &&
        ((n.leftPx = Math.min(n.leftPx, i.leftPx)),
        (n.rightPx = Math.max(n.rightPx, i.rightPx)),
        (n.topPx = Math.min(n.topPx, i.topPx)),
        (n.bottomPx = Math.max(n.bottomPx, i.bottomPx)),
        e.splice(t, 1),
        (r = !0));
    }
  }
  (e.push(n),
    e.sort((e, t) =>
      Math.abs(e.topPx - t.topPx) > 0.01
        ? e.topPx - t.topPx
        : e.leftPx - t.leftPx,
    ));
}
function Ue(e, t, n, r, i, a = 0, o = !1) {
  let s = t + n,
    c = r,
    l = Math.max(0, a);
  for (;;) {
    let n = e.find(
      (e) =>
        Ve(e, o) &&
        ze(t, s, e.leftPx, e.rightPx) &&
        c >= e.topPx - 0.01 &&
        c < e.bottomPx - 0.01,
    );
    if (!n) {
      let n = e
          .filter(
            (e) =>
              Ve(e, o) && ze(t, s, e.leftPx, e.rightPx) && e.topPx > c + 0.01,
          )
          .sort((e, t) => e.topPx - t.topPx)[0],
        r = Math.min(i, n?.topPx ?? i);
      if (!n || r - c >= l - 0.01) return { currentY: c, boundaryBottomPx: r };
      c = n.bottomPx;
      continue;
    }
    c = n.bottomPx;
  }
}
const Z = {
    top: 1440,
    bottom: 1440,
    left: 1440,
    right: 1440,
    header: 720,
    footer: 720,
    gutter: 0,
  },
  We = 0.5;
function Ge(e) {
  return e.type === P.ELEMENT_TYPE_TABLE || e.table
    ? `table`
    : e.type === P.ELEMENT_TYPE_CHART ||
        e.type === P.ELEMENT_TYPE_CHART_REFERENCE ||
        e.chartReference
      ? `chart`
      : e.type === P.ELEMENT_TYPE_IMAGE ||
          e.type === P.ELEMENT_TYPE_IMAGE_REFERENCE ||
          e.imageReference ||
          e.image
        ? `image`
        : e.type === P.ELEMENT_TYPE_SHAPE || e.shape
          ? `shape`
          : e.type === P.ELEMENT_TYPE_GROUP || (e.children?.length ?? 0) > 0
            ? `group`
            : `text`;
}
function Ke(e, t) {
  let n = e.columns.widths.map(() => t);
  return n.length > 0 ? n : [t];
}
function qe(e, t = 0) {
  let n = e.columns.widths.map(() => 0);
  return n.length === 0 ? [t] : ((n[0] = t), n);
}
function Q(e, t = !1) {
  let n = e.columns.widths.map(() => !1);
  return n.length === 0 ? [t] : ((n[0] = t), n);
}
function Je(e, t) {
  let n = e.columns.widths.map(() => void 0);
  return n.length === 0 ? [t] : ((n[0] = t), n);
}
function Ye(e, t) {
  let n = e.columns.widths.map(() => void 0);
  return n.length === 0 ? [t] : ((n[0] = t), n);
}
function Xe(e, t) {
  return {
    xPx: e.columns.xPositions[t] ?? e.contentLeftPx,
    yPx: e.contentTopPx,
    widthPx: e.columns.widths[t] ?? e.contentWidthPx,
    heightPx: e.contentBottomPx - e.contentTopPx,
  };
}
function Ze({
  settings: e,
  sectionIndex: t,
  sourceElementIndex: n,
  fragmentIndex: r,
  columnIndex: i,
  lineStartIndex: a,
  lineEndIndex: o,
  rowStartIndex: s,
  rowEndIndex: c,
  balanced: l,
}) {
  return {
    sectionIndex: t + 1,
    sourceElementIndex: n + 1,
    fragmentIndex: r,
    columnIndex: i + 1,
    columnFrame: Xe(e, i),
    lineStartIndex: a,
    lineEndIndex: o,
    rowStartIndex: s,
    rowEndIndex: c,
    balanced: l,
    documentGridLinePitchTwips: e.documentGridLinePitchTwips,
    documentGridLinePitchPx:
      e.documentGridLinePitchTwips === void 0
        ? void 0
        : Y(e.documentGridLinePitchTwips),
  };
}
function Qe(e, t) {
  let n = (e.get(t) ?? 0) + 1;
  return (e.set(t, n), n);
}
function $e(e, t) {
  let n = e?.trim().toLowerCase(),
    r = t?.trim().toLowerCase();
  return !!n && n === r;
}
function et({
  previousParagraphStyleId: e,
  currentParagraphStyleId: t,
  currentParagraphUsesContextualSpacing: n,
}) {
  return n && $e(e, t);
}
function tt(e, t, n) {
  for (let r of e.paragraphs ?? []) r.id && !n.has(r.id) && n.set(r.id, t);
}
function nt(e) {
  return e === `image` || e === `shape` || e === `group` || e === `chart`;
}
function rt(e) {
  return nt(e) || e === `table`;
}
function it(e) {
  return e.placement?.behindDocument === !0;
}
function at(e) {
  return e.placement?.type === 2 && e.placement.wrap?.type === 1;
}
function ot(e) {
  return e.placement?.type === 2 && e.placement.wrap?.type === 5;
}
function st(e) {
  if (!ct(e)) return !1;
  let t = e.placement?.horizontalAlignment?.trim().toLowerCase();
  return t === `left` || t === `center` || t === `right`;
}
function ct(e) {
  return e.placement?.type === 1 && !Oe(e);
}
function lt(e, t, n, r, i = 0) {
  if (rt(e.kind)) {
    let a = De(e.element, n);
    if (a !== void 0) return a;
    if (ct(e.element)) return t + N(e.element).topPx;
    if (Oe(e.element) && r !== void 0)
      return r + (e.element.bbox?.yEmu ?? 0) * j;
    let o = Ee(e.element, n);
    if (o !== void 0) return dt(e.element) ? i + o : o;
    let s = Te(e.element, t);
    return ut(e.element) ? i + s : s;
  }
  return t;
}
function ut(e) {
  return e.bbox?.yEmu !== void 0 && Number.isFinite(e.bbox.yEmu);
}
function dt(e) {
  return (
    e.placement?.type === 2 &&
    e.placement.verticalRelativeFrom?.trim().toLowerCase() === `page`
  );
}
function ft(e, t) {
  return Math.max(0, t - e.contentTopPx);
}
function pt(e, t, n, r) {
  return rt(e.kind) && (it(e.element) || ot(e.element) || at(e.element))
    ? t
    : Math.max(t, n + r + mt(e.element));
}
function mt(e) {
  return ct(e) ? N(e).bottomPx : 0;
}
function ht(e, t) {
  if (e.widths.length !== t.widths.length) return !0;
  for (let n = 0; n < e.widths.length; n += 1)
    if (
      Math.abs((e.widths[n] ?? 0) - (t.widths[n] ?? 0)) > 0.5 ||
      Math.abs((e.xPositions[n] ?? 0) - (t.xPositions[n] ?? 0)) > 0.5
    )
      return !0;
  return !1;
}
function gt(e) {
  return e.sections.length > 0
    ? e.sections.flatMap((e) => e.elements ?? [])
    : (e.elements ?? []);
}
function _t(e, t) {
  for (let n of e.paragraphs ?? []) t(n);
  let n = e.table;
  if (n)
    for (let e of n.rows)
      for (let n of e.cells) {
        for (let e of n.paragraphs ?? []) t(e);
        for (let e of n.elements ?? []) _t(e, t);
      }
}
function vt(e, t, n) {
  let r = e,
    i = new Set();
  for (; r && !i.has(r); ) {
    i.add(r);
    let e = t.get(r);
    if (e) return e;
    r = n.get(r);
  }
}
function yt(e) {
  let t = e?.replace(/%[0-9]+/g, ``).trim();
  if (!t) return;
  if (t === `o`) return `◦`;
  let n = t.codePointAt(0);
  return n === 61623 ? `•` : n === 61607 ? `▪` : t;
}
function bt(e, t) {
  let n = t ?? ``,
    r = n.startsWith(`[`) && n.endsWith(`]`),
    i = n.endsWith(`)`),
    a = n.endsWith(`.`);
  switch (e) {
    case `decimal`:
      return r
        ? `arabicBracketBoth`
        : !a && !i
          ? `arabicPlain`
          : `arabicPeriod`;
    case `lowerLetter`:
      return i ? `alphaLcParenR` : `alphaLcPeriod`;
    case `upperLetter`:
      return i ? `alphaUcParenR` : `alphaUcPeriod`;
    case `lowerRoman`:
      return `romanLcPeriod`;
    case `upperRoman`:
      return `romanUcPeriod`;
    default:
      return;
  }
}
function xt(e, t, n) {
  let r = e?.levels?.find((e) => (e.level ?? 0) === t);
  if (!r) return;
  if (r.numberFormat === `bullet`) {
    let e = yt(r.levelText);
    return e
      ? { startAt: n, paragraphStyle: { bulletCharacter: e, tabStops: [] } }
      : void 0;
  }
  let i = bt(r.numberFormat, r.levelText);
  if (i)
    return {
      startAt: n,
      paragraphStyle: { autoNumberType: i, autoNumberStartAt: n, tabStops: [] },
    };
}
function St(e, t, n) {
  let r = e?.autoNumberStartAt;
  if (typeof r == `number` && r > 0) return r;
  let i = t?.levels?.find((e) => (e.level ?? 0) === n)?.startAt;
  return typeof i == `number` && i > 0 ? i : 1;
}
function Ct(e) {
  let t = new Map(),
    n = new Map(),
    r = new Map(),
    i = new Map(),
    a = new Map(),
    o = new Map(),
    s = new Set();
  for (let t of e.textStyles ?? []) t.id && r.set(t.id, t.basedOn);
  for (let t of e.numberingDefinitions ?? []) {
    t?.numId && i.set(t.numId, t);
    for (let e of t?.levels ?? [])
      e?.paragraphStyleId &&
        t?.numId &&
        n.set(e.paragraphStyleId, {
          numId: t.numId,
          level: Math.max(0, e.level ?? 0),
        });
  }
  for (let n of e.paragraphNumberings ?? [])
    n?.paragraphId && n.numId && t.set(n.paragraphId, n);
  for (let c of gt(e))
    _t(c, (e) => {
      if (!e.id || s.has(e.id)) return;
      s.add(e.id);
      let c = t.get(e.id) ?? vt(e.styleId, n, r);
      if (!c?.numId) return;
      let l = Math.max(0, c.level ?? 0),
        u = i.get(c.numId),
        d = a.get(c.numId) ?? [];
      for (let e = l + 1; e < d.length; e += 1) d[e] = void 0;
      d[l] === void 0 && (d[l] = St(e.paragraphStyle, u, l));
      let f = d[l] ?? 1;
      (o.set(e.id, { startAt: f, paragraphStyle: xt(u, l, f)?.paragraphStyle }),
        (d[l] = f + 1),
        a.set(c.numId, d));
    });
  return o;
}
function wt(e, t, n) {
  let r = O(e, t);
  if (r)
    return (
      e?.autoNumberType &&
        (e.marginLeft === void 0 && (r.marginLeft = void 0),
        e.indent === void 0 && (r.indent = void 0)),
      n !== void 0 && (r.autoNumberStartAt = n),
      r
    );
}
function Tt(e, t, n) {
  let r = e.paragraphs ?? [];
  if (r.length === 0) return e;
  let i = Et(r, t, n);
  return i.changed ? { ...e, paragraphs: i.paragraphs } : e;
}
function Et(e, t, n, r = {}) {
  let i = !1;
  return {
    paragraphs: e.map((e) => {
      let a = e.id ? n.get(e.id) : void 0,
        o = a?.startAt,
        s = t(e.styleId);
      if (!s) {
        if (o === void 0) return e;
        let t = wt(e.paragraphStyle, void 0, void 0),
          n = O(a?.paragraphStyle, t);
        return (
          n && o !== void 0 && n.autoNumberType && (n.autoNumberStartAt = o),
          n === e.paragraphStyle ? e : ((i = !0), { ...e, paragraphStyle: n })
        );
      }
      let c = Dt(e.textStyle, s.textStyle, r.preserveDirectTextStyle === !0),
        l = s.contextualSpacing ? b(c) : c,
        u = wt(e.paragraphStyle, s.paragraphStyle, void 0),
        d = O(a?.paragraphStyle, u);
      d && o !== void 0 && d.autoNumberType && (d.autoNumberStartAt = o);
      let f = Ot(e.runs, r.preserveDirectTextStyle === !0 ? c : s.textStyle),
        p = e.spaceBefore ?? s.spaceBefore,
        m = e.spaceAfter ?? s.spaceAfter,
        h = {
          ...e,
          textStyle: l,
          paragraphStyle: d,
          runs: f,
          ...(p === void 0 ? {} : { spaceBefore: p }),
          ...(m === void 0 ? {} : { spaceAfter: m }),
        };
      return (
        (h.textStyle !== e.textStyle ||
          h.paragraphStyle !== e.paragraphStyle ||
          h.runs !== e.runs ||
          h.spaceBefore !== e.spaceBefore ||
          h.spaceAfter !== e.spaceAfter) &&
          (i = !0),
        h
      );
    }),
    changed: i,
  };
}
function Dt(e, t, n = !1) {
  if (!n) {
    let n = {};
    return (
      e?.alignment !== void 0 && (n.alignment = e.alignment),
      e?.scheme !== void 0 && (n.scheme = e.scheme),
      Object.keys(n).length === 0 ? t : w(n, t)
    );
  }
  return w(e, t);
}
function Ot(e, t) {
  if (!e || !t) return e;
  let { alignment: n, ...r } = t;
  if (Object.keys(r).length === 0) return e;
  let i = !1,
    a = e.map((e) => {
      let t = w(e.textStyle, r);
      return t === e.textStyle ? e : ((i = !0), { ...e, textStyle: t });
    });
  return i ? a : e;
}
function kt(e, t, n) {
  let r = e.table;
  if (!r || r.rows.length === 0) return e;
  let i = !1,
    a = r.rows.map((e) => {
      let r = !1,
        a = e.cells.map((e) => {
          let i = e.paragraphs ?? [];
          if (i.length === 0) return e;
          let a = Et(i, t, n, { preserveDirectTextStyle: !0 });
          return a.changed ? ((r = !0), { ...e, paragraphs: a.paragraphs }) : e;
        });
      return r ? ((i = !0), { ...e, cells: a }) : e;
    });
  return i ? { ...e, table: { ...r, rows: a } } : e;
}
function At(e, t, n) {
  return kt(e.paragraphs && e.paragraphs.length > 0 ? Tt(e, t, n) : e, t, n);
}
function jt(e, t, n) {
  return e.map((e) => At(e, t, n));
}
function Mt(e, t, n, r) {
  return e.map((e) => {
    let i = At(e, t, n),
      a = i.paragraphs ?? [],
      o =
        a.length > 0
          ? h({ element: i, unit: `twips` })
          : { firstParagraphSpaceBeforePx: 0, lastParagraphSpaceAfterPx: 0 },
      s = a[0],
      c = a[a.length - 1];
    return {
      element: i,
      kind: Ge(i),
      linesByWidth: new Map(),
      measurementsByWidth: new Map(),
      tableMeasurementsByWidth: new Map(),
      defaultTabStopTwips: r,
      docxSectionBreakCarrier: un(i),
      firstParagraphSpaceBeforePx: o.firstParagraphSpaceBeforePx,
      lastParagraphSpaceAfterPx: o.lastParagraphSpaceAfterPx,
      firstParagraphStyleId: s?.styleId,
      lastParagraphStyleId: c?.styleId,
      firstParagraphUsesContextualSpacing: d(s?.textStyle),
    };
  });
}
function Nt(e, t) {
  return {
    id: e,
    type: P.ELEMENT_TYPE_TEXT,
    paragraphs: t,
    effects: [],
    children: [],
    levelsStyles: [],
    citations: [],
  };
}
function Pt(e, t, n, r) {
  let i = new Map(),
    a = new Map();
  for (let o of e.footnotes ?? []) {
    if (o.id === void 0 || o.id.length === 0) continue;
    let e = Mt([Nt(`docx-footnote-${o.id}`, o.paragraphs ?? [])], t, n, r)[0];
    if (e) {
      i.set(o.id, e.element);
      for (let e of o.referenceRunIds ?? []) {
        let t = a.get(e);
        if (t) {
          t.push(o.id);
          continue;
        }
        a.set(e, [o.id]);
      }
    }
  }
  return { elementById: i, idsByReferenceRunId: a, layoutByKey: new Map() };
}
function $() {
  return { ids: [], idSet: new Set() };
}
function Ft(e, t) {
  if (!e) return [];
  let n = [],
    r = new Set();
  for (let i of e.segments) {
    let e = i.run.id;
    if (e === void 0) continue;
    let a = t.idsByReferenceRunId.get(e);
    if (a) for (let e of a) r.has(e) || (r.add(e), n.push(e));
  }
  return n;
}
function It(e, t, n, r) {
  let i = [],
    a = new Set();
  for (let o = t; o < n; o += 1)
    for (let t of Ft(e[o], r)) a.has(t) || (a.add(t), i.push(t));
  return i;
}
function Lt(e, t) {
  return `${Math.round(t * 1e3)}|${e.join(`,`)}`;
}
function Rt(e, t) {
  return `${Math.round(e * 1e3)}|${t ?? ``}`;
}
function zt(e, t, n, r) {
  let i = Lt(t, n),
    a = e.layoutByKey.get(i);
  if (a) return a;
  let o = [];
  for (let n of t) {
    let t = e.elementById.get(n);
    t && o.push(...(t.paragraphs ?? []));
  }
  let s = Nt(`docx-footnotes-${t.join(`-`)}`, o),
    c = Vn(s, n, r),
    l = c.reduce((e, t) => e + Math.max(1, t.heightPx), 0),
    u = {
      element: s,
      lines: c,
      textHeightPx: l,
      reservedHeightPx: l > 0 ? l + 6 : 0,
    };
  return (e.layoutByKey.set(i, u), u);
}
function Bt(e, t, n, r) {
  return e.ids.length === 0
    ? 0
    : zt(t, e.ids, n.contentWidthPx, r).reservedHeightPx;
}
function Vt(e, t, n, r) {
  return n.contentBottomPx - Bt(e, t, n, r);
}
function Ht(e, t, n = J, r) {
  let i = Rt(t, r),
    a = e.linesByWidth.get(i);
  if (a) return a;
  let o =
    e.kind === `text` ? Vn(e.element, t, n, e.defaultTabStopTwips, r) : [];
  return (e.linesByWidth.set(i, o), o);
}
function Ut(e, t, n, r = J, i) {
  let a = Rt(n, i),
    o = e.measurementsByWidth.get(a);
  if (o) return o;
  let s = jn(e.element, e.kind, t, n, r, i);
  return (e.measurementsByWidth.set(a, s), s);
}
function Wt(e, t, n, r = J, i) {
  let a = je(e.element, n),
    o = Rt(a, i),
    s = e.tableMeasurementsByWidth.get(o);
  if (s) return s;
  let c = Ie(e.element, t, a, r, i);
  return (e.tableMeasurementsByWidth.set(o, c), c);
}
function Gt(e, t, n) {
  let r = t.columns.xPositions[n] ?? t.contentLeftPx,
    i = t.columns.widths[n] ?? t.contentWidthPx;
  if (e.kind === `table`) {
    let n = Jt(e.element, t);
    if (n !== void 0) return n;
    let a = Kt(e.element, r, i);
    return a === void 0 ? Me(e.element, r) : a;
  }
  if (nt(e.kind)) {
    let n = Jt(e.element, t);
    if (n !== void 0) return n;
    let a = Kt(e.element, r, i);
    return a === void 0 ? we(e.element, r) : a;
  }
  return r;
}
function Kt(e, t, n) {
  if (!st(e)) return;
  let r = e.placement;
  if (r === void 0) return;
  let i = r.horizontalAlignment?.trim().toLowerCase();
  if (!i) return;
  let a = Ce(e).widthPx;
  return i === `center`
    ? t + Math.max(0, (n - a) / 2)
    : i === `right`
      ? t + Math.max(0, n - a)
      : t;
}
function qt(e, t, n) {
  let r = at(t.element) && !it(t.element);
  if (!r && !ot(t.element)) return;
  let { leftPx: i, rightPx: a, topPx: o, bottomPx: s } = N(t.element);
  He(e, {
    leftPx: n.xPx - i,
    rightPx: n.xPx + n.widthPx + a,
    topPx: n.yPx - o,
    bottomPx: n.yPx + n.heightPx + s,
    emptyTextOnly: r,
  });
}
function Jt(e, t) {
  if (e.placement?.type !== 2) return;
  let n = e.placement.horizontalRelativeFrom?.trim().toLowerCase(),
    r =
      e.bbox?.widthEmu !== void 0 && e.bbox.widthEmu > 0
        ? e.bbox.widthEmu * j
        : 0;
  if (
    e.placement.xOffsetEmu !== void 0 &&
    Number.isFinite(e.placement.xOffsetEmu)
  ) {
    let r = e.placement.xOffsetEmu * j;
    return n === `page` ? r : t.contentLeftPx + r;
  }
  let i = e.placement.horizontalAlignment?.trim().toLowerCase();
  if (!i) return;
  let a = n === `page`,
    o = a ? 0 : t.contentLeftPx,
    s = a ? t.pageWidthPx : t.contentWidthPx;
  return i === `center`
    ? o + Math.max(0, (s - r) / 2)
    : i === `right`
      ? o + Math.max(0, s - r)
      : o;
}
function Yt(e) {
  return e.firstParagraphSpaceBeforePx > 0 || e.lastParagraphSpaceAfterPx > 0;
}
function Xt({
  lineIndex: e,
  trailingSpaceAfterPx: t,
  firstParagraphSpaceBeforePx: n,
}) {
  return e === 0 ? A(t, n) : 0;
}
function Zt(e) {
  return e ? e.segments.some((e) => (e.text ?? ``).trim().length > 0) : !1;
}
function Qt(e, t, n) {
  let r = (r) => {
      let i = t,
        a = 0,
        o = !1;
      for (; i < e.length; ) {
        let t = e[i],
          s = Math.max(1, t?.heightPx ?? 0);
        if (a + s > n + We) break;
        if (((a += s), (i += 1), r && t?.flowBreakAfter)) {
          o = !0;
          break;
        }
      }
      return { nextLineIndex: i, fragmentHeightPx: a, endsWithFlowBreak: o };
    },
    i = r(!0);
  if (!i.endsWithFlowBreak) return i;
  let a = r(!1);
  return a.nextLineIndex < e.length ? a : i;
}
function $t({
  lines: e,
  startIndex: t,
  currentY: n,
  boundaryBottomPx: r,
  pageContentBottomPx: i,
  pageFootnoteIds: a,
  preparedFootnotes: o,
  footnoteWidthPx: s,
  theme: c,
}) {
  if (o.idsByReferenceRunId.size === 0) return Qt(e, t, Math.max(0, r - n));
  let l = t,
    u = 0,
    d = !1,
    f = [...a],
    p = new Set(f);
  for (; l < e.length; ) {
    let t = e[l],
      a = [...f],
      m = new Set(p);
    for (let e of Ft(t, o)) m.has(e) || (a.push(e), m.add(e));
    let h = a.length > 0 ? zt(o, a, s, c).reservedHeightPx : 0,
      g = Math.min(r, i - h),
      _ = Math.max(0, g - n),
      v = Math.max(1, t?.heightPx ?? 0);
    if (u + v > _ + We) break;
    if (((u += v), (l += 1), (f = a), (p = m), t?.flowBreakAfter)) {
      d = !0;
      break;
    }
  }
  return { nextLineIndex: l, fragmentHeightPx: u, endsWithFlowBreak: d };
}
function en(e) {
  return typeof e == `number` && Number.isFinite(e) && e > 1
    ? Math.floor(e)
    : 1;
}
function tn(e, t, n) {
  let r = 0;
  for (let i = t; i < n; i += 1) r += Math.max(1, e[i] ?? 0);
  return r;
}
function nn(e, t, n) {
  if (n <= t) return !1;
  for (let r = t; r < n; r += 1) {
    let t = e[r];
    if (t)
      for (let i of t.cells) {
        let t = en(i.rowSpan);
        if (Math.min(e.length, r + t) > n) return !1;
      }
  }
  return !0;
}
function rn(e, t, n) {
  let r = e.length - t,
    i = Math.max(1, Math.min(n, r));
  for (let n = t + i; n <= e.length; n += 1) if (nn(e, t, n)) return n - t;
  return i;
}
function an(e) {
  let t = e.table;
  if (!t || t.rows.length <= 1 || t.properties?.firstRow !== !0) return 0;
  let n = t.rows[0];
  return n ? +!n.cells.some((e) => en(e.rowSpan) > 1) : 0;
}
function on(e, t, n, r) {
  let i = e.table;
  if (!i) return e;
  let a = t > 0 && r > 0 ? i.rows.slice(0, r) : [],
    o = i.rows.slice(t, t + n);
  return {
    ...e,
    bbox: e.bbox ? { ...e.bbox, heightEmu: void 0 } : e.bbox,
    table: { ...i, rows: [...a, ...o] },
  };
}
function sn({
  preparedElement: e,
  rowOffset: t,
  availableHeight: n,
  isFreshPageSlot: r,
  ctx: i,
  widthPx: a,
  theme: o,
  documentGridLinePitchTwips: s,
}) {
  let c = e.element.table;
  if (!c || c.rows.length === 0 || t >= c.rows.length)
    return { rowCount: 0, widthPx: a, heightPx: 0 };
  let l = c.rows,
    u = Wt(e, i, a, o, s),
    d = c.properties?.keepTogether === !0,
    f = an(e.element),
    p = t > 0 ? tn(u.rowHeightsPx, 0, f) : 0,
    m = t === 0 && f > 0 && c.rows.length > f ? f + 1 : 1,
    h = Math.min(m, c.rows.length - t);
  if (d) {
    let s = c.rows.length - t,
      l = p + tn(u.rowHeightsPx, t, c.rows.length);
    if (!r && l > n + We)
      return { rowCount: 0, widthPx: u.widthPx, heightPx: 0 };
    let d = on(e.element, t, s, f),
      m = jn(d, `table`, i, a, o);
    return {
      element: d,
      rowCount: s,
      widthPx: m.widthPx,
      heightPx: m.heightPx > 0 ? m.heightPx : l,
    };
  }
  let g = p,
    _ = 0,
    v = 0;
  for (let e = t; e < c.rows.length; e += 1) {
    g += Math.max(1, u.rowHeightsPx[e] ?? 0);
    let r = e - t + 1;
    if (g > n + We) break;
    r >= h && nn(l, t, e + 1) && ((_ = r), (v = g));
  }
  if (_ === 0) {
    if (!r) return { rowCount: 0, widthPx: u.widthPx, heightPx: 0 };
    ((_ = rn(l, t, h)), (v = p + tn(u.rowHeightsPx, t, t + _)));
  }
  let y = on(e.element, t, _, f),
    b = jn(y, `table`, i, a, o);
  return {
    element: y,
    rowCount: _,
    widthPx: b.widthPx,
    heightPx: b.heightPx > 0 ? b.heightPx : v,
  };
}
function cn(e) {
  if ((e.paragraphs?.length ?? 0) !== 1) return !1;
  let t = e.paragraphs?.[0];
  return t
    ? (t.runs ?? []).every((e) => (e.text ?? ``).trim().length === 0)
    : !1;
}
function ln(e, t) {
  return cn(e) ? t.length > 0 && t.every((e) => !Zt(e)) : !1;
}
function un(e) {
  let t = e.paragraphs ?? [];
  return t.length === 1 && t[0]?.docxSectionBreakCarrier === !0 && cn(e);
}
function dn(e) {
  return e
    ? e.segments.length === 0 &&
        e.widthPx === 0 &&
        e.baselineOffsetPx === 0 &&
        e.maxAscentPx === 0 &&
        e.maxDescentPx === 0
    : !1;
}
function fn({
  lineIndex: e,
  lines: t,
  previousElementWasEmptyParagraph: n,
  previousEmptyParagraphHasSpacing: r,
  firstParagraphSpaceBeforePx: i,
}) {
  return e !== 0 || i <= 0 || !dn(t[0]) ? !1 : n && r;
}
function pn(e, t) {
  let n = e[t];
  return n
    ? !rt(n.kind) ||
        !(it(n.element) || at(n.element) || (ot(n.element) && !Oe(n.element)))
    : !1;
}
function mn(e, t, n, r, i, a = J, o) {
  let s = 0;
  for (let c = n + 1; c < t.length; c += 1) {
    let n = t[c];
    if (!n || !pn(t, c)) continue;
    if (n.kind !== `text`) return s + Ut(n, r, i, a, o).heightPx;
    let l = Ht(n, i, a, o),
      u = ln(n.element, l),
      d = et({
        previousParagraphStyleId: e.lastParagraphStyleId,
        currentParagraphStyleId: n.firstParagraphStyleId,
        currentParagraphUsesContextualSpacing:
          n.firstParagraphUsesContextualSpacing,
      });
    if (!u && n.firstParagraphSpaceBeforePx <= 0 && s <= 0) return;
    let f =
      fn({
        lineIndex: 0,
        lines: l,
        previousElementWasEmptyParagraph: !0,
        previousEmptyParagraphHasSpacing: Yt(e),
        firstParagraphSpaceBeforePx: n.firstParagraphSpaceBeforePx,
      }) || d
        ? 1
        : 0;
    if (f >= l.length) return s;
    let p = l.slice(f).reduce((e, t) => e + Math.max(1, t.heightPx), 0);
    if (u) {
      s += p;
      continue;
    }
    return s + p;
  }
}
function hn({
  preparedElements: e,
  settings: t,
  sectionStartY: n,
  columnBottomPx: r,
  initialOccupiedRegions: i,
  sectionIndex: a,
  ctx: o,
  theme: s,
}) {
  if (r <= n) return;
  let c = [],
    l = 0,
    u = Ke(t, n),
    d = qe(t),
    f = Q(t),
    p = Q(t),
    m = Je(t),
    h = new Map(),
    g = Ye(t),
    _ = Re(i),
    v = 0,
    y = !1,
    b = !1,
    x,
    S = new Map();
  for (let i = 0; i < e.length; i += 1) {
    let C = e[i];
    if (C.docxSectionBreakCarrier) {
      ((d[l] = C.lastParagraphSpaceAfterPx),
        (f[l] = !1),
        (p[l] = !1),
        (m[l] = void 0),
        (v = C.lastParagraphSpaceAfterPx),
        (y = !1),
        (b = !1),
        (x = void 0));
      continue;
    }
    if (C.kind !== `text`) {
      let e = !1;
      for (; !e; ) {
        let w = t.columns.widths[l] ?? t.contentWidthPx,
          T = u[l] ?? n,
          E = T === n,
          D = T + (d[l] ?? 0),
          O = Ut(C, o, w, s, t.documentGridLinePitchTwips),
          k = lt(C, D, h, g[l]),
          A = pt(C, D, k, O.heightPx);
        if (A > r) {
          if (!E && l < t.columns.widths.length - 1) {
            l += 1;
            continue;
          }
          return;
        }
        (c.push({
          kind: C.kind,
          element: C.element,
          xPx: Gt(C, t, l),
          yPx: k,
          widthPx: O.widthPx,
          heightPx: O.heightPx,
          flow: Ze({
            settings: t,
            sectionIndex: a,
            sourceElementIndex: i,
            fragmentIndex: Qe(S, i),
            columnIndex: l,
            balanced: !0,
          }),
        }),
          qt(_, C, {
            xPx: Gt(C, t, l),
            yPx: k,
            widthPx: O.widthPx,
            heightPx: O.heightPx,
          }),
          (u[l] = A),
          (d[l] = 0),
          (f[l] = !1),
          (p[l] = !1),
          (m[l] = void 0),
          (v = 0),
          (y = !1),
          (b = !1),
          (x = void 0),
          (e = !0));
      }
      continue;
    }
    let w = 0,
      T = !1;
    for (; !T; ) {
      let e = t.columns.widths[l] ?? t.contentWidthPx,
        o = u[l] ?? n,
        E = Ht(C, e, s, t.documentGridLinePitchTwips);
      if (E.length === 0 || w >= E.length) {
        (tt(C.element, o, h), (g[l] = o), (T = !0));
        break;
      }
      let D = f[l] ?? !1,
        O = p[l] ?? !1,
        k = fn({
          lineIndex: w,
          lines: E,
          previousElementWasEmptyParagraph: D,
          previousEmptyParagraphHasSpacing: O,
          firstParagraphSpaceBeforePx: C.firstParagraphSpaceBeforePx,
        }),
        A = et({
          previousParagraphStyleId: m[l],
          currentParagraphStyleId: C.firstParagraphStyleId,
          currentParagraphUsesContextualSpacing:
            C.firstParagraphUsesContextualSpacing,
        }),
        j = k || (A && w === 0 && dn(E[0])),
        M = j && w === 0 ? 1 : w;
      if (M >= E.length) {
        (tt(C.element, o, h), (g[l] = o), (T = !0));
        break;
      }
      let N = ln(C.element, E),
        ee = Xt({
          lineIndex: M,
          trailingSpaceAfterPx: A ? 0 : (d[l] ?? 0),
          firstParagraphSpaceBeforePx: j ? 0 : C.firstParagraphSpaceBeforePx,
        }),
        te = Ue(
          _,
          t.columns.xPositions[l] ?? t.contentLeftPx,
          e,
          o - ee,
          r,
          Math.max(1, E[M]?.heightPx ?? 0),
          N,
        ),
        P = te.currentY,
        F = Math.max(0, te.boundaryBottomPx - P),
        I = o === n,
        {
          nextLineIndex: L,
          fragmentHeightPx: R,
          endsWithFlowBreak: z,
        } = Qt(E, M, F);
      if (L === M) {
        if (!I) {
          if (l < t.columns.widths.length - 1) {
            l += 1;
            continue;
          }
          return;
        }
        if (((R = Math.max(1, E[M]?.heightPx ?? 0)), R > F)) return;
        ((L = Math.min(E.length, M + 1)), (z = !1));
      }
      if (
        (c.push({
          kind: `text`,
          element: C.element,
          xPx: t.columns.xPositions[l] ?? t.contentLeftPx,
          yPx: P,
          widthPx: e,
          heightPx: R,
          flow: Ze({
            settings: t,
            sectionIndex: a,
            sourceElementIndex: i,
            fragmentIndex: Qe(S, i),
            columnIndex: l,
            lineStartIndex: M + 1,
            lineEndIndex: L,
            balanced: !0,
          }),
          textLines: E.slice(M, L),
        }),
        w === 0 && (tt(C.element, P, h), (g[l] = P)),
        (u[l] = P + R),
        (w = L),
        (d[l] = 0),
        z && w < E.length)
      ) {
        if (l < t.columns.widths.length - 1) {
          l += 1;
          continue;
        }
        return;
      }
      if (w >= E.length) {
        let e = (C.element.paragraphs?.length ?? 0) > 1 ? 8 : 0;
        ((u[l] = (u[l] ?? n) + e),
          (d[l] = e > 0 ? 0 : C.lastParagraphSpaceAfterPx),
          (f[l] = ln(C.element, E)),
          (p[l] = f[l] === !0 && Yt(C)),
          (m[l] = C.lastParagraphStyleId),
          (v = d[l] ?? 0),
          (y = f[l] ?? !1),
          (b = p[l] ?? !1),
          (x = C.lastParagraphStyleId),
          (T = !0));
        break;
      }
      if ((u[l] ?? n) >= r) {
        if (l < t.columns.widths.length - 1) {
          l += 1;
          continue;
        }
        return;
      }
    }
  }
  return {
    bodyElements: c,
    endY: Math.max(...u),
    trailingSpaceAfterPx: v,
    previousEmptyParagraph: y,
    previousEmptyParagraphHasSpacing: b,
    previousParagraphStyleId: x,
    occupiedRegions: _,
  };
}
function gn({
  preparedElements: e,
  settings: t,
  sectionStartY: n,
  initialOccupiedRegions: r,
  sectionIndex: i,
  ctx: a,
  theme: o,
}) {
  if (e.length === 0)
    return {
      bodyElements: [],
      endY: n,
      trailingSpaceAfterPx: 0,
      previousEmptyParagraph: !1,
      previousEmptyParagraphHasSpacing: !1,
      previousParagraphStyleId: void 0,
      occupiedRegions: Re(r),
    };
  let s = Math.floor(t.contentBottomPx - n);
  if (s <= 0) return;
  let c = 1,
    l = s,
    u,
    d;
  for (; c <= l; ) {
    let s = Math.floor((c + l) / 2),
      f = hn({
        preparedElements: e,
        settings: t,
        sectionStartY: n,
        columnBottomPx: Math.min(t.contentBottomPx, n + s),
        initialOccupiedRegions: r,
        sectionIndex: i,
        ctx: a,
        theme: o,
      });
    f ? ((u = f), (d = s), (l = s - 1)) : (c = s + 1);
  }
  if (u && d !== void 0) return u;
}
function _n(e) {
  let t = e.pageSetup?.pageMargin ?? Z;
  return {
    topPx: Y(t.top ?? Z.top),
    bottomPx: Y(t.bottom ?? Z.bottom),
    leftPx: Y(t.left ?? Z.left),
    rightPx: Y(t.right ?? Z.right),
    headerPx: Y(t.header ?? Z.header),
    footerPx: Y(t.footer ?? Z.footer),
  };
}
function vn(e) {
  return (e ?? ``).includes(`__docxMirrorMargins:1`);
}
function yn(e, t, n) {
  return n % 2 != 0 || !vn(e) ? 0 : t.margins.rightPx - t.margins.leftPx;
}
function bn(e, t = 0) {
  return {
    key: e.key,
    margins: {
      topPx: e.margins.topPx,
      bottomPx: e.margins.bottomPx,
      leftPx: e.margins.leftPx,
      rightPx: e.margins.rightPx,
      headerPx: e.margins.headerPx,
      footerPx: e.margins.footerPx,
    },
    contentFrame: {
      xPx: e.contentLeftPx + t,
      yPx: e.contentTopPx,
      widthPx: e.contentWidthPx,
      heightPx: e.contentBottomPx - e.contentTopPx,
    },
    columns: e.columns.widths.map((n, r) => ({
      index: r + 1,
      frame: {
        xPx: (e.columns.xPositions[r] ?? e.contentLeftPx) + t,
        yPx: e.contentTopPx,
        widthPx: n,
        heightPx: e.contentBottomPx - e.contentTopPx,
      },
    })),
    documentGrid: e.documentGrid,
    mirrorMarginXOffsetPx: t,
  };
}
function xn(e, t) {
  return { ...e, xPx: e.xPx + t };
}
function Sn(e, t) {
  return e?.columnFrame ? { ...e, columnFrame: xn(e.columnFrame, t) } : e;
}
function Cn(e, t) {
  return {
    ...e,
    xPx: e.xPx + t,
    flow: Sn(e.flow, t),
    children: e.children?.map((e) => Cn(e, t)),
  };
}
function wn(e, t, n, r = {}) {
  let i = yn(e.sectionId, t, n),
    a =
      Math.abs(i) < 0.01
        ? e
        : {
            ...e,
            layout: bn(t, i),
            headerElements: e.headerElements.map((e) => Cn(e, i)),
            bodyElements: e.bodyElements.map((e) => Cn(e, i)),
            footerElements: e.footerElements.map((e) => Cn(e, i)),
            pageNumberElement: e.pageNumberElement
              ? Cn(e.pageNumberElement, i)
              : void 0,
          };
  return r.layoutMode === `pageless` ? Tn(a, t, r) : a;
}
function Tn(e, t, n) {
  let r = En(e.bodyElements),
    i = Math.max(t.contentTopPx, r),
    a = Math.ceil(
      Math.max(
        t.basePageHeightPx,
        n.pagelessMinHeightPx ?? 0,
        i + t.margins.bottomPx,
      ),
    ),
    o = Math.max(1, a - t.contentTopPx - t.margins.bottomPx);
  return {
    ...e,
    heightPx: a,
    layout: {
      ...e.layout,
      contentFrame: { ...e.layout.contentFrame, heightPx: o },
      columns: e.layout.columns.map((e) => ({
        ...e,
        frame: { ...e.frame, heightPx: o },
      })),
    },
  };
}
function En(e) {
  let t = 0,
    n = (e) => {
      t = Math.max(t, e.yPx + e.heightPx);
      for (let t of e.children ?? []) n(t);
    };
  for (let t of e) n(t);
  return t;
}
function Dn(e, t, n) {
  let r = Math.max(1, e.columns?.count ?? 1),
    i = Y(e.columns?.space ?? 0),
    a = (e.columns?.widths ?? []).map((e) => Math.max(0, Y(e))),
    o = [],
    s = [];
  if (a.length >= r && a.some((e) => e > 0)) {
    let e = a.slice(0, r).reduce((e, t) => e + t, 0),
      t = Math.max(1, n - i * (r - 1)),
      s = e > 0 ? t / e : 1;
    for (let e = 0; e < r; e += 1) {
      let t = a[e] ?? 0;
      o.push(Math.max(1, t * s));
    }
  } else {
    let e = Math.max(1, n - i * (r - 1)) / r;
    for (let t = 0; t < r; t += 1) o.push(e);
  }
  let c = t;
  for (let e of o) (s.push(c), (c += e + i));
  return { xPositions: s, widths: o };
}
function On(e) {
  switch (e) {
    case `lines`:
    case `linesAndChars`:
    case `snapToChars`:
      return !0;
    default:
      return !1;
  }
}
function kn(e) {
  let t = e.documentGrid;
  if (!t) return;
  let n = t.linePitch !== void 0 && t.linePitch > 0 ? t.linePitch : void 0,
    r = n !== void 0 && On(t.type) ? n : void 0;
  return {
    type: t.type,
    linePitchTwips: n,
    linePitchPx: n === void 0 ? void 0 : Y(n),
    charSpaceTwips: t.charSpace,
    activeLinePitchTwips: r,
    activeLinePitchPx: r === void 0 ? void 0 : Y(r),
  };
}
function An(e) {
  if (e?.activeLinePitchTwips !== void 0) return e.activeLinePitchTwips;
}
function jn(e, t, n, r, i, a) {
  if (t === `table`) {
    let t = je(e, r);
    return { widthPx: t, heightPx: Ne(e, n, t, i, a) };
  }
  if (t === `image`) {
    let t = ke(e);
    return { widthPx: t.widthPx, heightPx: t.heightPx };
  }
  return t === `shape` || t === `chart` || t === `group`
    ? Ce(e, { widthPx: Math.max(1, Math.min(r, 180)), heightPx: 120 })
    : { widthPx: r, heightPx: _e(e, n, r, i) };
}
function Mn(e, t) {
  return e.bbox?.widthEmu !== void 0 && e.bbox.widthEmu > 0
    ? Math.max(1, e.bbox.widthEmu * j)
    : Math.max(1, t);
}
function Nn(e, t, n, r, i, a) {
  return (e.children ?? []).map((e) => {
    let o = Ge(e),
      s = jn(e, o, i, Mn(e, r), a),
      c = {
        kind: o,
        element: e,
        xPx: t + we(e, 0),
        yPx: n + Te(e, 0),
        widthPx: s.widthPx,
        heightPx: s.heightPx,
      };
    return (
      o === `group` && (c.children = Nn(e, c.xPx, c.yPx, c.widthPx, i, a)),
      c
    );
  });
}
function Pn(e) {
  return e.type === P.ELEMENT_TYPE_TEXT || e.type === P.ELEMENT_TYPE_TEXT_GROUP;
}
function Fn(e) {
  let t = new Map();
  for (let n of e.table?.rows ?? [])
    for (let e of n.cells ?? [])
      for (let n of e.elements ?? [])
        Pn(n) || (n.id && n.id.length > 0 && t.set(n.id, n));
  return t;
}
function In(e, t) {
  let n = e.bbox?.widthEmu === 0,
    r = e.bbox?.heightEmu === 0;
  return {
    ...e,
    bbox: {
      ...e.bbox,
      xEmu: X(t.xPx),
      yEmu: X(t.yPx),
      widthEmu: n ? 0 : X(t.widthPx),
      heightEmu: r ? 0 : X(t.heightPx),
    },
  };
}
function Ln(e, t, n, r, i, a, o, s) {
  if (!e.table || e.table.rows.length === 0) return [];
  let c = In(e, { xPx: t, yPx: n, widthPx: r, heightPx: i }),
    l = u(ue({ ...c, type: P.ELEMENT_TYPE_TABLE }), a, o, {
      paragraphSpacingUnit: `twips`,
      explicitRowHeightBehavior: `atLeast`,
      autoRowMinimumHeightPx: 0,
      fitColumnWidthsToFrame: !0,
      drawDefaultCellBorders: !1,
      collapseParagraphBoundarySpacing: !1,
      documentGridLinePitchTwips: s?.documentGridLinePitchTwips,
    }),
    d = Fn(e),
    f = [];
  if (!l) return f;
  for (let e of l.cellElementFrames ?? []) {
    let t = d.get(e.elementId);
    if (!t) continue;
    let n = Ge(t);
    f.push(Rn(t, n, e.xPx, e.yPx, e.widthPx, e.heightPx, a, o, void 0, s));
  }
  return f;
}
function Rn(e, t, n, r, i, a, o, s, c, l) {
  let u = {
    kind: t,
    element: e,
    xPx: n,
    yPx: r,
    widthPx: i,
    heightPx: a,
    flow: l,
    textLines: c,
  };
  return (
    t === `group` && (u.children = Nn(e, n, r, i, o, s)),
    t === `table` && (u.children = Ln(e, n, r, i, a, o, s, l)),
    u
  );
}
function zn(e, t, n, r, i, a) {
  if (
    ((e.bodyElements = e.bodyElements.filter(
      (e) => e.flow?.noteKind !== `footnote`,
    )),
    t.ids.length === 0)
  )
    return;
  let o = zt(n, t.ids, r.contentWidthPx, a);
  o.textHeightPx <= 0 ||
    e.bodyElements.push(
      Rn(
        o.element,
        `text`,
        r.contentLeftPx,
        r.contentBottomPx - o.textHeightPx,
        r.contentWidthPx,
        o.textHeightPx,
        i,
        a,
        o.lines,
        { noteKind: `footnote`, noteIds: [...t.ids] },
      ),
    );
}
function Bn(e, t, n, r, i, a, o, s, c) {
  let l = !1;
  for (let e of It(r, i, a, n))
    t.idSet.has(e) || (t.idSet.add(e), t.ids.push(e), (l = !0));
  l && zn(e, t, n, o, s, c);
}
function Vn(e, t, n = J, r, i) {
  return (
    E(e, n, {
      bboxPx: { x: 0, y: 0, width: Math.max(1, t), height: 1e5 },
      paddingPx: { left: 0, right: 0, top: 0, bottom: 0 },
      wrap: !0,
      paragraphSpacingUnit: `twips`,
      defaultTabStopTwips: r,
      documentGridLinePitchTwips: i,
    })?.lines ?? []
  );
}
function Hn(e, t, n, r, i) {
  let a = [],
    o = t,
    s = new Map(),
    c;
  for (let [t, l] of e.entries()) {
    let u = Ge(l),
      d = jn(l, u, r, n.contentWidthPx, i),
      f =
        u === `table`
          ? (Jt(l, n) ?? Me(l, n.contentLeftPx))
          : nt(u)
            ? (Jt(l, n) ?? we(l, n.contentLeftPx))
            : n.contentLeftPx,
      p = u === `text` ? o : lt({ element: l, kind: u }, o, s, c);
    if ((a.push(Rn(l, u, f, p, d.widthPx, d.heightPx, r, i)), u === `text`)) {
      (tt(l, p, s), (c = p), (o += d.heightPx), t < e.length - 1 && (o += 8));
      continue;
    }
    let m = pt({ element: l, kind: u }, o, p, d.heightPx);
    m > o && ((o = m), t < e.length - 1 && (o += 8));
  }
  return { elements: a, totalHeightPx: Math.max(0, o - t) };
}
function Un(e, t, n = {}) {
  let r = e.pageSetup?.widthEmu || t.widthEmu || 12240,
    i = e.pageSetup?.heightEmu || t.heightEmu || 15840,
    a = Math.max(1, Y(r)),
    o = Math.max(1, Y(i)),
    s = n.layoutMode === `pageless` ? Math.max(o, 1e5) : o,
    c = _n(e),
    l = c.leftPx,
    u = Math.max(1, a - c.leftPx - c.rightPx),
    d = c.topPx,
    f = Math.max(d, s - c.bottomPx),
    p = Dn(e, l, u),
    m = kn(e),
    h = An(m),
    g = e.pageSetup?.pageMargin ?? Z;
  return {
    pageWidthPx: a,
    pageHeightPx: s,
    basePageHeightPx: o,
    margins: c,
    contentLeftPx: l,
    contentWidthPx: u,
    contentTopPx: d,
    contentBottomPx: f,
    columns: p,
    documentGrid: m,
    documentGridLinePitchTwips: h,
    key: [
      n.layoutMode ?? `paged`,
      r,
      n.layoutMode === `pageless` ? s : i,
      g.top ?? Z.top,
      g.bottom ?? Z.bottom,
      g.left ?? Z.left,
      g.right ?? Z.right,
      g.header ?? Z.header,
      g.footer ?? Z.footer,
      m?.type ?? `no-grid-type`,
      m?.linePitchTwips ?? `no-grid-line-pitch`,
      m?.charSpaceTwips ?? `no-grid-char-space`,
      h ?? `no-grid`,
      vn(e.id) ? `mirror` : `plain`,
    ].join(`:`),
  };
}
function Wn(e) {
  return (
    e.startsWithPageBreak === !0 ||
    e.breakType === I.SECTION_BREAK_TYPE_NEXT_PAGE ||
    e.breakType === I.SECTION_BREAK_TYPE_EVEN_PAGE ||
    e.breakType === I.SECTION_BREAK_TYPE_ODD_PAGE
  );
}
function Gn(e) {
  return (e.elements ?? []).some(
    (e) =>
      Ge(e) !== `text` ||
      (e.paragraphs ?? []).some((e) =>
        (e.runs ?? []).some((e) => (e.text ?? ``).trim().length > 0),
      ),
  );
}
function Kn(e) {
  return !Wn(e) || Gn(e) ? !1 : (e.elements?.length ?? 0) > 0;
}
function qn(e, t) {
  let n = [],
    r = !1;
  for (let i of e) {
    if (Kn(i)) {
      r ||= Wn(i);
      continue;
    }
    let e = n[n.length - 1],
      a = e ? Un(e, t) : void 0,
      o = Un(i, t),
      s =
        !r &&
        e !== void 0 &&
        Wn(i) &&
        a?.key === o.key &&
        !ht(a.columns, o.columns) &&
        !i.pageSetup &&
        !i.header &&
        !i.footer &&
        !i.firstHeader &&
        !i.firstFooter &&
        !i.differentFirstPage;
    (n.push(s ? { ...i, breakType: I.SECTION_BREAK_TYPE_UNSPECIFIED } : i),
      (r = !1));
  }
  return n;
}
function Jn(e, t) {
  if (e) {
    for (let n of e.split(`;`)) if (n.startsWith(t)) return n.slice(t.length);
  }
}
function Yn(e) {
  switch (e) {
    case `decimal`:
    case `upperRoman`:
    case `lowerRoman`:
    case `upperLetter`:
    case `lowerLetter`:
      return e;
    default:
      return;
  }
}
function Xn(e) {
  let t = e.pageSetup;
  if (t?.pageNumbers) return t.pageNumbers;
  let n = Jn(e.id, `__docxPageNumberStart:`),
    r = n ? Number.parseInt(n, 10) : void 0,
    i = r !== void 0 && Number.isFinite(r) && r > 0 ? r : void 0,
    a = Yn(Jn(e.id, `__docxPageNumberFormat:`));
  return i !== void 0 || a !== void 0 ? { start: i, formatType: a } : void 0;
}
function Zn(e, t) {
  let n = Xn(t);
  n &&
    (n.formatType && (e.formatType = n.formatType),
    n.start === void 0
      ? e.nextValue === void 0 && (e.nextValue = 1)
      : (e.nextValue = n.start));
}
function Qn(e, t) {
  let n = t ?? `decimal`;
  return n === `upperRoman`
    ? $n(e).toUpperCase()
    : n === `lowerRoman`
      ? $n(e).toLowerCase()
      : n === `upperLetter`
        ? er(e).toUpperCase()
        : n === `lowerLetter`
          ? er(e).toLowerCase()
          : String(e);
}
function $n(e) {
  let t = [
      [1e3, `M`],
      [900, `CM`],
      [500, `D`],
      [400, `CD`],
      [100, `C`],
      [90, `XC`],
      [50, `L`],
      [40, `XL`],
      [10, `X`],
      [9, `IX`],
      [5, `V`],
      [4, `IV`],
      [1, `I`],
    ],
    n = Math.max(1, Math.floor(e)),
    r = ``;
  for (let [e, i] of t) for (; n >= e; ) ((r += i), (n -= e));
  return r;
}
function er(e) {
  let t = Math.max(1, Math.floor(e)),
    n = ``;
  for (; t > 0; )
    (--t,
      (n = String.fromCharCode(65 + (t % 26)) + n),
      (t = Math.floor(t / 26)));
  return n;
}
function tr(e, t) {
  return e.some((e) => nr(e, t));
}
function nr(e, t) {
  return (e.paragraphs ?? []).some((e) =>
    (e.runs ?? []).some((e) => (e.text ?? ``).includes(t)),
  ) || (e.children ?? []).some((e) => nr(e, t))
    ? !0
    : (e.table?.rows ?? []).some((e) =>
        e.cells.some((e) =>
          (e.text ?? ``).includes(t) ||
          (e.paragraphs ?? []).some((e) =>
            (e.runs ?? []).some((e) => (e.text ?? ``).includes(t)),
          )
            ? !0
            : (e.elements ?? []).some((e) => nr(e, t)),
        ),
      );
}
function rr(e, t) {
  let n = (e) =>
    e
      .replaceAll(`__docxField:PAGE__`, t.currentPageText ?? ``)
      .replaceAll(`__docxField:NUMPAGES__`, t.totalPagesText ?? ``);
  return e.map((e) => ir(e, n));
}
function ir(e, t) {
  return {
    ...e,
    paragraphs: (e.paragraphs ?? []).map((e) => ({
      ...e,
      runs: (e.runs ?? []).map((e) => ({ ...e, text: t(e.text ?? ``) })),
    })),
    children: (e.children ?? []).map((e) => ir(e, t)),
    table: e.table
      ? {
          ...e.table,
          rows: e.table.rows.map((e) => ({
            ...e,
            cells: e.cells.map((e) => ({
              ...e,
              text: e.text ? t(e.text) : e.text,
              paragraphs: (e.paragraphs ?? []).map((e) => ({
                ...e,
                runs: (e.runs ?? []).map((e) => ({
                  ...e,
                  text: t(e.text ?? ``),
                })),
              })),
              elements: (e.elements ?? []).map((e) => ir(e, t)),
            })),
          })),
        }
      : e.table,
  };
}
function ar(e, t) {
  let n = Math.max(t.contentTopPx, t.pageHeightPx - t.margins.footerPx - 18);
  return {
    kind: `text`,
    element: {
      id: ``,
      type: P.ELEMENT_TYPE_TEXT,
      paragraphs: [
        {
          id: ``,
          runs: [{ id: ``, text: e, citations: [], reviewMarkIds: [] }],
          textStyle: {
            alignment: F.ALIGNMENT_TYPE_CENTER,
            fontSize: 1e3,
            name: `Times New Roman`,
            typeface: `Times New Roman`,
          },
          inlineNodes: [],
        },
      ],
      effects: [],
      children: [],
      levelsStyles: [],
      citations: [],
    },
    xPx: t.contentLeftPx,
    yPx: n,
    widthPx: t.contentWidthPx,
    heightPx: 18,
  };
}
function or(e, t, n, r, i, a, o, s) {
  let c = tr(n, `__docxField:PAGE__`) || tr(r, `__docxField:PAGE__`),
    l = c ? Qn(a.nextValue ?? 1, a.formatType) : void 0;
  c && (a.nextValue = (a.nextValue ?? 1) + 1);
  let u = rr(n, { currentPageText: l }),
    d = rr(r, { currentPageText: l }),
    f = Hn(u, Math.max(0, t.margins.headerPx), t, o, s),
    p = Hn(d, 0, t, o, s),
    m = Hn(
      d,
      Math.max(
        t.contentTopPx,
        t.pageHeightPx - t.margins.footerPx - p.totalHeightPx,
      ),
      t,
      o,
      s,
    ),
    h;
  return (
    i &&
      !c &&
      a.nextValue !== void 0 &&
      ((h = ar(Qn(a.nextValue, a.formatType), t)), (a.nextValue += 1)),
    {
      sectionId: e,
      widthPx: t.pageWidthPx,
      heightPx: t.pageHeightPx,
      layout: bn(t),
      headerElements: f.elements,
      bodyElements: [],
      footerElements: m.elements,
      pageNumberElement: h,
    }
  );
}
function sr(e, t, n = J, r = {}) {
  let i = r.layoutMode === `pageless`,
    a = qn(
      e.sections.length > 0
        ? e.sections
        : [
            {
              id: `doc-section-1`,
              breakType: 0,
              pageSetup: void 0,
              columns: void 0,
              elements: e.elements,
              header: void 0,
              footer: void 0,
              firstHeader: void 0,
              firstFooter: void 0,
              differentFirstPage: void 0,
              startsWithPageBreak: !1,
            },
          ],
      e,
    ),
    o = [],
    s = [],
    c = [],
    l = [],
    u = [],
    d = {},
    f,
    p,
    m,
    h = 0,
    g = 0,
    _ = !1,
    v = !1,
    y,
    b = Le(),
    x = new Map(),
    S = $(),
    C = new D(e.textStyles ?? []),
    w = (e) => C.resolve(e),
    T = Ct(e),
    E = Pt(e, w, T, e.settings?.defaultTabStop),
    O = a.map((t) => ({ section: t, settings: Un(t, e, r) }));
  for (let a = 0; a < O.length; a += 1) {
    let { section: C, settings: D } = O[a],
      k = O[a - 1],
      A = O[a + 1];
    Zn(d, C);
    let j = jt(C.header?.elements ?? s, w, T),
      M = jt(C.footer?.elements ?? c, w, T),
      N = jt(C.firstHeader?.elements ?? l, w, T),
      ee = jt(C.firstFooter?.elements ?? u, w, T),
      te = !!C.pageSetup?.pageNumbers;
    (C.header && (s = j),
      C.footer && (c = M),
      C.firstHeader && (l = N),
      C.firstFooter && (u = ee));
    let P = Mt(C.elements ?? [], w, T, e.settings?.defaultTabStop),
      F = C.id || `doc-section`,
      L = (e) =>
        or(
          F,
          D,
          i ? [] : e && C.differentFirstPage ? N : j,
          i ? [] : e && C.differentFirstPage ? ee : M,
          !i && te,
          d,
          t,
          n,
        ),
      R = !f || !m || (!i && (p !== D.key || Wn(C)));
    R &&
      (f && o.push(wn(f, m ?? D, o.length + 1, r)),
      (f = L(!0)),
      (x = new Map()),
      (S = $()),
      (p = D.key),
      (m = D),
      (h = D.contentTopPx),
      (g = 0),
      (_ = !1),
      (v = !1),
      (y = void 0),
      (b = Le()));
    let z = Math.max(h, D.contentTopPx),
      ne = !R && (i || !Wn(C)) && z > D.contentTopPx + 0.01,
      re =
        k !== void 0 &&
        C.breakType === I.SECTION_BREAK_TYPE_CONTINUOUS &&
        ht(k.settings.columns, D.columns),
      ie = ne && _ && (!re || !v);
    if (
      f !== void 0 &&
      A !== void 0 &&
      D.columns.widths.length > 1 &&
      A.settings.key === D.key &&
      (i || !Wn(A.section)) &&
      ht(D.columns, A.settings.columns) &&
      f
    ) {
      let e = gn({
        preparedElements: P,
        settings: D,
        sectionStartY: z,
        initialOccupiedRegions: b,
        sectionIndex: a,
        ctx: t,
        theme: n,
      });
      if (e) {
        (f.bodyElements.push(...e.bodyElements),
          (h = e.endY),
          (g = e.trailingSpaceAfterPx),
          (_ = e.previousEmptyParagraph),
          (v = e.previousEmptyParagraphHasSpacing),
          (y = e.previousParagraphStyleId),
          (b = e.occupiedRegions));
        continue;
      }
    }
    let B = 0,
      V = Ke(D, z),
      H = qe(D, ne ? g : 0),
      U = Q(D, ie ? _ : !1),
      W = Q(D, ie ? v : !1),
      G = Je(D, ne ? y : void 0),
      K = Ye(D),
      q = Re(b),
      ae = () => {
        (f && o.push(wn(f, m ?? D, o.length + 1, r)),
          (f = L(!1)),
          (x = new Map()),
          (S = $()),
          (p = D.key),
          (m = D),
          (z = D.contentTopPx),
          (g = 0),
          (_ = !1),
          (v = !1),
          (y = void 0),
          (B = 0),
          (V = Ke(D, z)),
          (H = qe(D)),
          (U = Q(D)),
          (W = Q(D)),
          (G = Je(D)),
          (K = Ye(D)),
          (q = Le()));
      },
      oe = () => {
        if (B < D.columns.widths.length - 1) {
          B += 1;
          return;
        }
        ae();
      },
      se = new Map();
    for (let e = 0; e < P.length; e += 1) {
      let s = P[e];
      if (s.docxSectionBreakCarrier) {
        ((H[B] = s.lastParagraphSpaceAfterPx),
          (U[B] = !1),
          (W[B] = !1),
          (G[B] = void 0),
          (g = s.lastParagraphSpaceAfterPx),
          (_ = !1),
          (v = !1),
          (y = void 0));
        continue;
      }
      if (s.kind === `table` && pn(P, e)) {
        let r = s.element.table;
        if (!r || r.rows.length === 0) continue;
        let o = 0;
        for (; o < r.rows.length; ) {
          let c = D.columns.widths[B] ?? D.contentWidthPx,
            l = V[B] ?? z,
            u = l + (H[B] ?? 0),
            d = lt(s, u, x, K[B], i ? ft(D, z) : 0),
            p = l === D.contentTopPx,
            m = Math.max(0, D.contentBottomPx - d),
            h = sn({
              preparedElement: s,
              rowOffset: o,
              availableHeight: m,
              isFreshPageSlot: p,
              ctx: t,
              widthPx: c,
              theme: n,
              documentGridLinePitchTwips: D.documentGridLinePitchTwips,
            });
          if (!h.element || h.rowCount <= 0) {
            oe();
            continue;
          }
          f || ((f = L(!1)), (x = new Map()), (S = $()));
          let b = Gt(s, D, B);
          (f.bodyElements.push(
            Rn(
              h.element,
              `table`,
              b,
              d,
              h.widthPx,
              h.heightPx,
              t,
              n,
              void 0,
              Ze({
                settings: D,
                sectionIndex: a,
                sourceElementIndex: e,
                fragmentIndex: Qe(se, e),
                columnIndex: B,
                rowStartIndex: o + 1,
                rowEndIndex: o + h.rowCount,
              }),
            ),
          ),
            qt(
              q,
              { ...s, element: h.element },
              { xPx: b, yPx: d, widthPx: h.widthPx, heightPx: h.heightPx },
            ),
            (o += h.rowCount),
            (V[B] = Math.max(u, d + h.heightPx)),
            (H[B] = 0),
            (U[B] = !1),
            (W[B] = !1),
            (G[B] = void 0),
            (g = 0),
            (_ = !1),
            (v = !1),
            (y = void 0),
            o < r.rows.length && oe());
        }
        continue;
      }
      if (s.kind !== `text`) {
        let c = !1;
        for (; !c; ) {
          let l = D.columns.widths[B] ?? D.contentWidthPx,
            u = V[B] ?? z,
            d = u + (H[B] ?? 0),
            h = Ut(s, t, l, n, D.documentGridLinePitchTwips),
            b = lt(s, d, x, K[B], i ? ft(D, z) : 0),
            C = pt(s, d, b, h.heightPx),
            w = u === D.contentTopPx;
          if (C > D.contentBottomPx && !w) {
            if (B < D.columns.widths.length - 1) {
              B += 1;
              continue;
            }
            (f && o.push(wn(f, m ?? D, o.length + 1, r)),
              (f = L(!1)),
              (x = new Map()),
              (S = $()),
              (p = D.key),
              (m = D),
              (z = D.contentTopPx),
              (g = 0),
              (_ = !1),
              (v = !1),
              (y = void 0),
              (B = 0),
              (V = Ke(D, z)),
              (H = qe(D)),
              (U = Q(D)),
              (W = Q(D)),
              (G = Je(D)),
              (K = Ye(D)),
              (q = Le()));
            continue;
          }
          f || ((f = L(!1)), (x = new Map()), (S = $()));
          let T = Gt(s, D, B);
          (f.bodyElements.push(
            Rn(
              s.element,
              s.kind,
              T,
              b,
              h.widthPx,
              h.heightPx,
              t,
              n,
              void 0,
              Ze({
                settings: D,
                sectionIndex: a,
                sourceElementIndex: e,
                fragmentIndex: Qe(se, e),
                columnIndex: B,
              }),
            ),
          ),
            qt(q, s, {
              xPx: T,
              yPx: b,
              widthPx: h.widthPx,
              heightPx: h.heightPx,
            }),
            (V[B] = C),
            (H[B] = 0),
            (U[B] = !1),
            (W[B] = !1),
            (G[B] = void 0),
            (g = 0),
            (_ = !1),
            (v = !1),
            (y = void 0),
            (c = !0));
        }
        continue;
      }
      let c = 0,
        l = !1;
      for (; !l; ) {
        let u = D.columns.widths[B] ?? D.contentWidthPx,
          d = V[B] ?? z,
          h = Ht(s, u, n, D.documentGridLinePitchTwips);
        if (h.length === 0 || c >= h.length) {
          (tt(s.element, d, x), (K[B] = d), (l = !0));
          break;
        }
        let b = U[B] ?? !1,
          C = W[B] ?? !1,
          w = fn({
            lineIndex: c,
            lines: h,
            previousElementWasEmptyParagraph: b,
            previousEmptyParagraphHasSpacing: C,
            firstParagraphSpaceBeforePx: s.firstParagraphSpaceBeforePx,
          }),
          T = et({
            previousParagraphStyleId: G[B],
            currentParagraphStyleId: s.firstParagraphStyleId,
            currentParagraphUsesContextualSpacing:
              s.firstParagraphUsesContextualSpacing,
          }),
          O = w || (T && c === 0 && dn(h[0])),
          k = O && c === 0 ? 1 : c;
        if (k >= h.length) {
          (tt(s.element, d, x), (K[B] = d), (l = !0));
          break;
        }
        let A = ln(s.element, h),
          j =
            d -
            Xt({
              lineIndex: k,
              trailingSpaceAfterPx: T ? 0 : (H[B] ?? 0),
              firstParagraphSpaceBeforePx: O
                ? 0
                : s.firstParagraphSpaceBeforePx,
            }),
          M = Vt(S, E, D, n),
          N = Ue(
            q,
            D.columns.xPositions[B] ?? D.contentLeftPx,
            u,
            j,
            M,
            Math.max(1, h[k]?.heightPx ?? 0),
            A,
          );
        j = N.currentY;
        let ee = Math.max(0, N.boundaryBottomPx - j),
          te = d === D.contentTopPx,
          {
            nextLineIndex: F,
            fragmentHeightPx: I,
            endsWithFlowBreak: R,
          } = $t({
            lines: h,
            startIndex: k,
            currentY: j,
            boundaryBottomPx: N.boundaryBottomPx,
            pageContentBottomPx: D.contentBottomPx,
            pageFootnoteIds: S.ids,
            preparedFootnotes: E,
            footnoteWidthPx: D.contentWidthPx,
            theme: n,
          });
        if (A && F > k && !te) {
          let r = mn(s, P, e, t, u, n, D.documentGridLinePitchTwips);
          r !== void 0 && I + r > ee + We && ((F = k), (I = 0), (R = !1));
        }
        if (F === k) {
          if (!te) {
            if (B < D.columns.widths.length - 1) {
              B += 1;
              continue;
            }
            (f && o.push(wn(f, m ?? D, o.length + 1, r)),
              (f = L(!1)),
              (x = new Map()),
              (S = $()),
              (p = D.key),
              (m = D),
              (z = D.contentTopPx),
              (g = 0),
              (_ = !1),
              (v = !1),
              (y = void 0),
              (B = 0),
              (V = Ke(D, z)),
              (H = qe(D)),
              (U = Q(D)),
              (W = Q(D)),
              (G = Je(D)),
              (K = Ye(D)),
              (q = Le()));
            continue;
          }
          ((I = Math.max(1, h[k]?.heightPx ?? 0)),
            (F = Math.min(h.length, k + 1)),
            (R = !1));
        }
        if (
          (f || ((f = L(!1)), (x = new Map()), (S = $())),
          f.bodyElements.push({
            kind: `text`,
            element: s.element,
            xPx: D.columns.xPositions[B] ?? D.contentLeftPx,
            yPx: j,
            widthPx: u,
            heightPx: I,
            flow: Ze({
              settings: D,
              sectionIndex: a,
              sourceElementIndex: e,
              fragmentIndex: Qe(se, e),
              columnIndex: B,
              lineStartIndex: k + 1,
              lineEndIndex: F,
            }),
            textLines: h.slice(k, F),
          }),
          i || Bn(f, S, E, h, k, F, D, t, n),
          c === 0 && (tt(s.element, j, x), (K[B] = j)),
          (V[B] = j + I),
          (c = F),
          (H[B] = 0),
          R && c < h.length)
        ) {
          if (B < D.columns.widths.length - 1) {
            B += 1;
            continue;
          }
          (f && o.push(wn(f, m ?? D, o.length + 1, r)),
            (f = L(!1)),
            (x = new Map()),
            (S = $()),
            (p = D.key),
            (m = D),
            (z = D.contentTopPx),
            (g = 0),
            (_ = !1),
            (v = !1),
            (y = void 0),
            (B = 0),
            (V = Ke(D, z)),
            (H = qe(D)),
            (U = Q(D)),
            (W = Q(D)),
            (G = Je(D)),
            (K = Ye(D)),
            (q = Le()));
          continue;
        }
        if (c >= h.length) {
          let e = (s.element.paragraphs?.length ?? 0) > 1 ? 8 : 0;
          ((V[B] = (V[B] ?? z) + e),
            (H[B] = e > 0 ? 0 : s.lastParagraphSpaceAfterPx),
            (U[B] = ln(s.element, h)),
            (W[B] = U[B] === !0 && Yt(s)),
            (G[B] = s.lastParagraphStyleId),
            (g = H[B] ?? 0),
            (_ = U[B] ?? !1),
            (v = W[B] ?? !1),
            (y = s.lastParagraphStyleId),
            (l = !0));
          break;
        }
        if ((V[B] ?? z) >= D.contentBottomPx) {
          if (B < D.columns.widths.length - 1) {
            B += 1;
            continue;
          }
          (f && o.push(wn(f, m ?? D, o.length + 1, r)),
            (f = L(!1)),
            (x = new Map()),
            (S = $()),
            (p = D.key),
            (m = D),
            (z = D.contentTopPx),
            (g = 0),
            (_ = !1),
            (v = !1),
            (y = void 0),
            (B = 0),
            (V = Ke(D, z)),
            (H = qe(D)),
            (U = Q(D)),
            (W = Q(D)),
            (G = Je(D)),
            (K = Ye(D)),
            (q = Le()));
        }
      }
    }
    ((h = Math.max(...V)), (b = Re(q)));
  }
  return (f && m ? o.push(wn(f, m, o.length + 1, r)) : f && o.push(f), o);
}
var cr = { layoutDocumentFlow: sr };
function lr(e, t) {
  return `${e}::fragment:${t}`;
}
var ur = e({
  buildDocumentParagraphDecorationFragments: () => kr,
  buildElementWithRenderedLayoutFrame: () => wr,
  drawDocumentToCtx: () => Vr,
  layoutDocumentPages: () => Br,
  paintRenderedDocumentPage: () => Pr,
  preloadDocumentImageBitmaps: () => zr,
});
const { layoutDocumentFlow: dr } = cr;
function fr(e, t, n, r, i) {
  return s(
    e,
    { x: t.xPx, y: t.yPx, width: t.widthPx, height: t.heightPx },
    n,
    r,
    i,
  );
}
const pr = { leftEmu: 91440, rightEmu: 91440, topEmu: 45720, bottomEmu: 45720 },
  mr = k.load({
    id: ``,
    slides: [],
    theme: void 0,
    layouts: [],
    charts: [],
    images: [],
    contentReferences: [],
    textStyles: [],
    fonts: [],
    people: [],
    threads: [],
  }),
  hr = mr.slides.add();
function gr(e) {
  let t = e.table;
  if (!t || t.rows.length === 0) return e;
  let n = !1,
    r = t.rows.map((e) => {
      let t = !1,
        r = e.cells.map((e) =>
          e.marginLeft !== pr.leftEmu ||
          e.marginRight !== pr.rightEmu ||
          e.marginTop !== pr.topEmu ||
          e.marginBottom !== pr.bottomEmu
            ? e
            : ((t = !0),
              {
                ...e,
                marginLeft: void 0,
                marginRight: void 0,
                marginTop: void 0,
                marginBottom: void 0,
              }),
        );
      return t ? ((n = !0), { ...e, cells: r }) : e;
    });
  return n ? { ...e, table: { ...t, rows: r } } : e;
}
function _r(e) {
  let t = (e.sections ?? []).map((e) => ({
    ...e,
    elements: (e.elements ?? []).map(gr),
  }));
  return { ...e, sections: t, elements: t.flatMap((e) => e.elements ?? []) };
}
function vr(e, t) {
  let n = e.fill?.srcRect;
  if (!n) return { sx: 0, sy: 0, sw: t.width, sh: t.height };
  let r = (e) => (e ?? 0) / 1e5,
    i = r(n.l),
    a = r(n.t),
    o = r(n.r),
    s = r(n.b);
  return {
    sx: i * t.width,
    sy: a * t.height,
    sw: t.width * (1 - i - o),
    sh: t.height * (1 - a - s),
  };
}
function yr(e, t, n) {
  (e.save(),
    (e.strokeStyle = n.color(`#7a7a7a`)),
    (e.fillStyle = n.color(`#f3f3f3`)),
    e.fillRect(t.xPx, t.yPx, t.widthPx, t.heightPx),
    e.strokeRect(t.xPx, t.yPx, t.widthPx, t.heightPx),
    (e.fillStyle = n.text(`#444444`)),
    (e.font = `12px sans-serif`),
    e.fillText(`Image`, t.xPx + 8, t.yPx + Math.min(20, t.heightPx - 4)),
    e.restore());
}
function br(e, t, r, i, a, o = l) {
  let s = t.imageReference?.id,
    c = s ? a?.get(s) : void 0;
  if (!c) {
    yr(e, r, o);
    return;
  }
  let { sx: u, sy: d, sw: f, sh: p } = vr(t, c),
    m = n(c, { pictureEffects: t.fill?.pictureEffects, themeMap: i });
  (e.save(),
    (e.globalAlpha *= m.opacity),
    e.drawImage(m.source, u, d, f, p, r.xPx, r.yPx, r.widthPx, r.heightPx),
    e.restore());
}
function xr(e, t) {
  let n = e.table?.rows ?? [];
  for (let e of n)
    for (let n of e.cells ?? []) for (let e of n.elements ?? []) Sr(e, t);
}
function Sr(e, t, n) {
  let r = e.imageReference?.id ?? e.shape?.fill?.imageReference?.id;
  if (!r || t.has(r)) return;
  let i =
      e.bbox?.widthEmu === void 0
        ? (n?.width ?? 1)
        : Math.max(1, Math.ceil(e.bbox.widthEmu * j)),
    a =
      e.bbox?.heightEmu === void 0
        ? (n?.height ?? 1)
        : Math.max(1, Math.ceil(e.bbox.heightEmu * j));
  t.set(r, { width: i, height: a });
}
function Cr(e) {
  let t = [],
    n = (e) => {
      t.push(e);
      for (let t of e.children ?? []) n(t);
    };
  for (let t of e) n(t);
  return t;
}
function wr(e) {
  return Tr(e.element, {
    xPx: e.xPx,
    yPx: e.yPx,
    widthPx: e.widthPx,
    heightPx: e.heightPx,
  });
}
function Tr(e, t) {
  let n = e.bbox?.widthEmu === 0,
    r = e.bbox?.heightEmu === 0;
  return {
    ...e,
    bbox: {
      ...e.bbox,
      xEmu: X(t.xPx),
      yEmu: X(t.yPx),
      widthEmu: n ? 0 : X(t.widthPx),
      heightEmu: r ? 0 : X(t.heightPx),
    },
  };
}
function Er(e, t, n, r, a, o, s = l) {
  let c = { ...Tr(t, n), type: P.ELEMENT_TYPE_SHAPE },
    u = c.shape?.fill?.imageReference?.id,
    d = u ? a?.get(u) : void 0,
    p = s;
  if (u) p = l;
  else if (s.enabled) {
    let t = fr(e, n, c.shape?.fill, r, s.backgroundColor);
    p = s.withBackground(t);
  }
  if (
    (f(c, e, mr, hr, r, {
      pictureFillBitmap: d ? { bitmap: d } : void 0,
      pictureFill: c.shape?.fill,
      connectorRouteElements: o,
      paints: p,
    }),
    (c.paragraphs?.length ?? 0) !== 0)
  )
    return i(c, e, r, void 0, {
      paints: p,
      bboxPx: { x: n.xPx, y: n.yPx, width: n.widthPx, height: n.heightPx },
      resolvedStyle: m(c, mr, hr),
      wrap: !0,
      paragraphSpacingUnit: `twips`,
    });
}
function Dr(e, t, n, r, i, a, o = l) {
  let s = t.chartReference?.id;
  if (!s) return;
  let c = i.get(s);
  if (!c) return;
  let u = o;
  if (o.enabled) {
    let t = fr(e, n, c.chartFill ?? c.chartSpaceFill, r, o.backgroundColor);
    u = o.withBackground(t);
  }
  te(
    e,
    c,
    { x: n.xPx, y: n.yPx, width: n.widthPx, height: n.heightPx },
    { themeMap: r, elementId: t.id || s, chartHoverTargets: a, paints: u },
  );
}
function Or(e, t, n, r, a, o = {}) {
  if (t.type === P.ELEMENT_TYPE_TEXT || t.type === P.ELEMENT_TYPE_TEXT_GROUP) {
    i(t, e, r, void 0, {
      paints: o.paints,
      bboxPx: { x: n.xPx, y: n.yPx, width: n.widthPx, height: n.heightPx },
      paddingPx: { left: 0, right: 0, top: 0, bottom: 0 },
      wrap: !0,
      paragraphSpacingUnit: `twips`,
    });
    return;
  }
  if (
    t.type === P.ELEMENT_TYPE_IMAGE ||
    t.type === P.ELEMENT_TYPE_IMAGE_REFERENCE ||
    t.imageReference
  ) {
    br(e, t, n, r, o.imageBitmaps, o.paints);
    return;
  }
  if (
    t.type === P.ELEMENT_TYPE_CHART ||
    t.type === P.ELEMENT_TYPE_CHART_REFERENCE ||
    t.chartReference
  ) {
    Dr(e, t, n, r, a, o.chartHoverTargets, o.paints);
    return;
  }
  if (t.type === P.ELEMENT_TYPE_SHAPE) {
    Er(e, t, n, r, o.imageBitmaps, o.connectorRouteElements, o.paints);
    return;
  }
  if (t.type === P.ELEMENT_TYPE_GROUP) {
    let i = (t.children ?? []).map((e) => {
        let t = e.bbox?.widthEmu === void 0 ? n.widthPx : e.bbox.widthEmu * j,
          r = e.bbox?.heightEmu === void 0 ? n.heightPx : e.bbox.heightEmu * j;
        return {
          child: e,
          frame: {
            xPx: n.xPx + (e.bbox?.xEmu ?? 0) * j,
            yPx: n.yPx + (e.bbox?.yEmu ?? 0) * j,
            widthPx: t,
            heightPx: r,
          },
        };
      }),
      s = i.map(({ child: e, frame: t }) => Tr(e, t)),
      c =
        o.connectorRouteElements === void 0
          ? s
          : [...o.connectorRouteElements, ...s];
    for (let t of i)
      Or(e, t.child, t.frame, r, a, {
        imageBitmaps: o.imageBitmaps,
        connectorRouteElements: c,
        chartHoverTargets: o.chartHoverTargets,
        paints: o.paints,
      });
  }
}
function kr(e, t) {
  if (!t) return [];
  let n = e.paragraphs ?? [];
  if (n.length === 0) return [];
  let r = new Map(),
    i = t.unrotatedWidth ?? t.width;
  for (let e of t.lines) {
    let a = e.segments[0],
      o = e.topY;
    if (!a || o === void 0) continue;
    let s = n[a.paraIndex]?.paragraphStyle;
    if (!s?.fill && !s?.borders) continue;
    let c = t.x + e.offsetPx,
      l = e.availableWidthPx ?? Math.max(0, i - e.offsetPx),
      u = c + l,
      d = o + e.heightPx,
      f = r.get(a.paraIndex);
    if (f) {
      let e = f.frame.left + f.frame.width,
        t = f.frame.top + f.frame.height;
      ((f.frame.left = Math.min(f.frame.left, c)),
        (f.frame.top = Math.min(f.frame.top, o)),
        (f.frame.width = Math.max(e, u) - f.frame.left),
        (f.frame.height = Math.max(t, d) - f.frame.top));
      continue;
    }
    r.set(a.paraIndex, {
      paraIndex: a.paraIndex,
      frame: { left: c, top: o, width: l, height: e.heightPx },
      fill: s.fill,
      borders: s.borders,
    });
  }
  return [...r.values()].sort((e, t) => e.paraIndex - t.paraIndex);
}
function Ar(e) {
  return e?.widthEmu ? Math.max(1, e.widthEmu * j) : 1;
}
function jr(e, t, n, r, i, a, o, s) {
  if (!t) return;
  let c = Ar(t);
  (e.save(),
    (e.strokeStyle = s.color(x(t.fill?.color, n, `#000000`))),
    (e.lineWidth = c),
    (e.lineCap = `butt`),
    ee(e, t.style, c),
    e.beginPath(),
    e.moveTo(r, i),
    e.lineTo(a, o),
    e.stroke(),
    e.restore());
}
function Mr(e, t, n, r) {
  for (let i of t) {
    if (i.frame.width <= 0 || i.frame.height <= 0) continue;
    i.fill &&
      (e.save(),
      (e.fillStyle = o(
        e,
        {
          x: i.frame.left,
          y: i.frame.top,
          width: i.frame.width,
          height: i.frame.height,
        },
        i.fill,
        n,
        { defaultFill: `transparent`, paints: r },
      )),
      e.fillRect(i.frame.left, i.frame.top, i.frame.width, i.frame.height),
      e.restore());
    let t = Ar(i.borders?.top),
      a = Ar(i.borders?.right),
      s = Ar(i.borders?.bottom),
      c = Ar(i.borders?.left);
    (jr(
      e,
      i.borders?.top,
      n,
      i.frame.left,
      i.frame.top + t / 2,
      i.frame.left + i.frame.width,
      i.frame.top + t / 2,
      r,
    ),
      jr(
        e,
        i.borders?.right,
        n,
        i.frame.left + i.frame.width - a / 2,
        i.frame.top,
        i.frame.left + i.frame.width - a / 2,
        i.frame.top + i.frame.height,
        r,
      ),
      jr(
        e,
        i.borders?.bottom,
        n,
        i.frame.left,
        i.frame.top + i.frame.height - s / 2,
        i.frame.left + i.frame.width,
        i.frame.top + i.frame.height - s / 2,
        r,
      ),
      jr(
        e,
        i.borders?.left,
        n,
        i.frame.left + c / 2,
        i.frame.top,
        i.frame.left + c / 2,
        i.frame.top + i.frame.height,
        r,
      ));
  }
}
function Nr(e, t, n, a, o = {}) {
  let s = wr(t);
  if (t.kind === `table`) {
    let r = ue({ ...s, type: P.ELEMENT_TYPE_TABLE });
    Ir(
      t,
      r,
      u(r, e, n, {
        paints: o.paints,
        paragraphSpacingUnit: `twips`,
        explicitRowHeightBehavior: `atLeast`,
        autoRowMinimumHeightPx: 0,
        fitColumnWidthsToFrame: !0,
        drawDefaultCellBorders: !1,
        collapseParagraphBoundarySpacing: !1,
        documentGridLinePitchTwips: t.flow?.documentGridLinePitchTwips,
        drawCellElement: (t, r, i) => {
          Or(e, t, r, n, a, {
            imageBitmaps: o.imageBitmaps,
            chartHoverTargets: o.chartHoverTargets,
            paints: i,
          });
        },
      }),
      o.textLayoutCollector,
      o.textLayoutFragmentIndexByElementId,
    );
    return;
  }
  if (t.kind === `image`) {
    br(
      e,
      t.element,
      { xPx: t.xPx, yPx: t.yPx, widthPx: t.widthPx, heightPx: t.heightPx },
      n,
      o.imageBitmaps,
      o.paints,
    );
    return;
  }
  if (t.kind === `shape`) {
    let r = Er(
      e,
      t.element,
      { xPx: t.xPx, yPx: t.yPx, widthPx: t.widthPx, heightPx: t.heightPx },
      n,
      o.imageBitmaps,
      o.connectorRouteElements,
      o.paints,
    );
    r && Fr(t, r, o.textLayoutCollector, o.textLayoutFragmentIndexByElementId);
    return;
  }
  if (t.kind === `chart`) {
    Dr(
      e,
      t.element,
      { xPx: t.xPx, yPx: t.yPx, widthPx: t.widthPx, heightPx: t.heightPx },
      n,
      a,
      o.chartHoverTargets,
      o.paints,
    );
    return;
  }
  if (t.kind === `group`) {
    let r = (t.children ?? []).map((e) => wr(e)),
      i =
        o.connectorRouteElements === void 0
          ? r
          : [...o.connectorRouteElements, ...r];
    for (let r of t.children ?? [])
      Nr(e, r, n, a, { ...o, connectorRouteElements: i });
    return;
  }
  if (t.textLines && t.textLines.length > 0) {
    let i = {
      bboxPx: { x: t.xPx, y: t.yPx, width: t.widthPx, height: t.heightPx },
      paddingPx: { left: 0, right: 0, top: 0, bottom: 0 },
    };
    (Mr(
      e,
      kr(
        s,
        r(s, { lines: t.textLines }, e, void 0, {
          ...i,
          mode: `layout`,
          themeMap: n,
        }),
      ),
      n,
      o.paints ?? l,
    ),
      Fr(
        t,
        r(s, { lines: t.textLines }, e, void 0, {
          ...i,
          themeMap: n,
          paints: o.paints,
        }),
        o.textLayoutCollector,
        o.textLayoutFragmentIndexByElementId,
      ));
    return;
  }
  i(s, e, n, void 0, {
    paints: o.paints,
    bboxPx: { x: t.xPx, y: t.yPx, width: t.widthPx, height: t.heightPx },
    paddingPx: { left: 0, right: 0, top: 0, bottom: 0 },
    wrap: !0,
    paragraphSpacingUnit: `twips`,
  });
}
function Pr(e, t, n, r, i, s, c, u = {}) {
  let d = new Map(),
    f = l;
  if (u.mapDisplayColor) {
    let r = fr(
      e,
      { xPx: 0, yPx: 0, widthPx: t.widthPx, heightPx: t.heightPx },
      i,
      n,
      `#FFFFFF`,
    );
    f = new _({
      mapColor: u.mapDisplayColor,
      backgroundColor: r,
      mapTextColor: a,
      minimumTextContrast: 4.5,
    });
  }
  (e.save(),
    e.clearRect(0, 0, t.widthPx, t.heightPx),
    (e.fillStyle = i
      ? o(e, { x: 0, y: 0, width: t.widthPx, height: t.heightPx }, i, n, {
          defaultFill: `#ffffff`,
          paints: f,
        })
      : f.color(`#ffffff`)),
    e.fillRect(0, 0, t.widthPx, t.heightPx),
    (u.drawPageOutline ?? !0) &&
      ((e.strokeStyle = f.color(`#dddddd`)),
      e.strokeRect(0.5, 0.5, t.widthPx - 1, t.heightPx - 1)));
  for (let i of pe(t.headerElements))
    Nr(e, i, n, r, {
      paints: f,
      imageBitmaps: s,
      textLayoutCollector: c,
      textLayoutFragmentIndexByElementId: d,
      chartHoverTargets: u.chartHoverTargets,
    });
  for (let i of pe(t.bodyElements))
    Nr(e, i, n, r, {
      paints: f,
      imageBitmaps: s,
      textLayoutCollector: c,
      textLayoutFragmentIndexByElementId: d,
      chartHoverTargets: u.chartHoverTargets,
    });
  for (let i of pe(t.footerElements))
    Nr(e, i, n, r, {
      paints: f,
      imageBitmaps: s,
      textLayoutCollector: c,
      textLayoutFragmentIndexByElementId: d,
      chartHoverTargets: u.chartHoverTargets,
    });
  (t.pageNumberElement &&
    Nr(e, t.pageNumberElement, n, r, {
      paints: f,
      imageBitmaps: s,
      textLayoutCollector: c,
      textLayoutFragmentIndexByElementId: d,
      chartHoverTargets: u.chartHoverTargets,
    }),
    e.restore());
}
function Fr(e, t, n, r) {
  if (!n || !t) return;
  let i =
      e.element.id && e.element.id.length > 0
        ? e.element.id
        : `text:${Math.round(e.xPx)}:${Math.round(e.yPx)}:${Math.round(e.widthPx)}:${Math.round(e.heightPx)}`,
    a = r?.get(i) ?? 0;
  (r?.set(i, a + 1),
    n.add({
      id: lr(i, a),
      layout: t,
      rotationDeg: e.element.textStyle?.rotation ?? 0,
      zIndex: e.element.zIndex ?? 0,
      hitBox: { x: e.xPx, y: e.yPx, width: e.widthPx, height: e.heightPx },
      getRunText: (t, n) => e.element.paragraphs?.[t]?.runs?.[n]?.text ?? ``,
    }));
}
function Ir(e, t, n, r, i) {
  if (!r || !n) return;
  let a =
    e.element.id && e.element.id.length > 0
      ? e.element.id
      : `table:${Math.round(e.xPx)}:${Math.round(e.yPx)}:${Math.round(e.widthPx)}:${Math.round(e.heightPx)}`;
  for (let o of n.cellLayouts ?? []) {
    if (!o.cellId) continue;
    let n = M(a, o.cellId),
      s = i?.get(n) ?? 0;
    (i?.set(n, s + 1),
      r.add({
        id: lr(n, s),
        layout: o.block,
        rotationDeg: e.element.textStyle?.rotation ?? 0,
        zIndex: e.element.zIndex ?? 0,
        hitBox: { x: o.xPx, y: o.yPx, width: o.widthPx, height: o.heightPx },
        getRunText: (e, n) =>
          t.table?.rows?.[o.row]?.cells?.[o.col]?.paragraphs?.[e]?.runs?.[n]
            ?.text ?? ``,
      }));
  }
}
function Lr(e) {
  return [
    e.layoutMode ?? `paged`,
    e.pagelessMinHeightPx ?? `default-min-height`,
  ].join(`:`);
}
const Rr = new WeakMap();
async function zr(e, t) {
  let n = new Map();
  for (let e of t ?? []) {
    let t = Cr([...e.headerElements, ...e.bodyElements, ...e.footerElements]);
    for (let e of t) {
      if (e.kind === `table`) {
        xr(e.element, n);
        continue;
      }
      (e.kind === `image` || e.kind === `shape`) &&
        Sr(e.element, n, {
          width: Math.max(1, Math.ceil(e.widthPx)),
          height: Math.max(1, Math.ceil(e.heightPx)),
        });
    }
  }
  let r = new Map();
  return (
    await Promise.all(
      e.images.items.map(async (e) => {
        if (!e.id) return;
        let t = Rr.get(e);
        if (!t || t.sourceRevision !== e.sourceRevision) {
          let n = e.data;
          if (n.length === 0) {
            Rr.delete(e);
            return;
          }
          ((t = {
            sourceRevision: e.sourceRevision,
            image: {
              contentType: e.contentType || `application/octet-stream`,
              data: B(n),
            },
          }),
            Rr.set(e, t));
        }
        let i = n.get(e.id) ?? { width: 1, height: 1 };
        try {
          let n = await K(t.image, i.width, i.height);
          r.set(e.id, n);
        } catch {}
      }),
    ),
    r
  );
}
function Br(e, t, n = {}) {
  return e.resolveLayoutPages((e) => {
    let r = _r(e);
    return dr(r, t, ge(r.theme), n);
  }, Lr(n));
}
function Vr(e, t, n = {}) {
  let r = Br(e, t, n),
    i = e.toProto(),
    a = ge(i.theme),
    o = new Map((i.charts ?? []).filter((e) => !!e.id).map((e) => [e.id, e])),
    s =
      i.settings?.displayBackgroundShape === !1
        ? void 0
        : i.settings?.backgroundFill,
    l = Math.min(Math.max(0, n.pageIndex ?? 0), Math.max(0, r.length - 1)),
    u;
  n.darkMode && (u = c.mapColor);
  let d = r[l];
  return (
    d &&
      ((n.clear ?? !0) && t.clearRect(0, 0, d.widthPx, d.heightPx),
      Pr(t, d, a, o, s, n.imageBitmaps, n.textLayoutCollector, {
        drawPageOutline: n.drawPageOutline ?? n.layoutMode !== `pageless`,
        chartHoverTargets: n.chartHoverTargets,
        mapDisplayColor: u,
      })),
    { pages: r, renderedPageIndex: l }
  );
}
export {
  zr as a,
  ue as c,
  Pr as i,
  ur as n,
  ge as o,
  Br as r,
  he as s,
  wr as t,
};
//# sourceMappingURL=draw-document-to-ctx-7e9cc2763202.js.map
