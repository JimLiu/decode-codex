import {
  $ as e,
  B as t,
  G as n,
  H as r,
  J as i,
  L as a,
  R as o,
  St as s,
  U as c,
  V as l,
  W as u,
  X as d,
  Y as f,
  _t as p,
  cn as ee,
  dt as te,
  fn as m,
  hn as h,
  ln as ne,
  m as re,
  mn as g,
  on as _,
  p as ie,
  pn as ae,
  rn as oe,
  sn as se,
  un as v,
  yt as ce,
  z as le,
} from "./presentation-2d2953ab876c.js";
import {
  Rt as ue,
  _t as y,
  d as de,
  f as b,
  jt as x,
  mt as S,
  p as C,
  r as w,
  xt as T,
  yt as fe,
} from "./presentation-7b702333b306.js";
import {
  a as pe,
  c as me,
  i as he,
  o as ge,
  r as _e,
  s as ve,
  t as ye,
} from "./draw-document-to-ctx-7e9cc2763202.js";
import { n as E, t as be } from "./document-b438fa947b39.js";
var xe = class {
    #e;
    constructor(e = []) {
      this.#e = e.map((e) => new Se(e));
    }
    get items() {
      return [...this.#e];
    }
    add(e = {}) {
      let t = new Se({
        id: e.id ?? ``,
        tetherId: e.tetherId ?? ``,
        targetId: e.targetId ?? ``,
        type: e.type ?? fe.CONTENT_REFERENCE_TYPE_UNSPECIFIED,
        ...e,
      });
      return (this.#e.push(t), t);
    }
    replace(e) {
      this.#e = e.map((e) => new Se(e));
    }
    toProto() {
      return this.#e.map((e) => e.toProto());
    }
  },
  Se = class {
    #e;
    constructor(e) {
      this.#e = {
        ...e,
        id: e.id ?? ``,
        tetherId: e.tetherId ?? ``,
        targetId: e.targetId ?? ``,
        type: e.type ?? fe.CONTENT_REFERENCE_TYPE_UNSPECIFIED,
      };
    }
    get id() {
      return this.#e.id;
    }
    set id(e) {
      this.#e.id = e;
    }
    get title() {
      return this.#e.title ?? ``;
    }
    set title(e) {
      this.#e.title = e;
    }
    get uri() {
      return this.#e.uri ?? ``;
    }
    set uri(e) {
      this.#e.uri = e;
    }
    get locator() {
      return this.#e.locator ?? ``;
    }
    set locator(e) {
      this.#e.locator = e;
    }
    get evidence() {
      return this.#e.evidence ?? ``;
    }
    set evidence(e) {
      this.#e.evidence = e;
    }
    get note() {
      return this.#e.note ?? ``;
    }
    set note(e) {
      this.#e.note = e;
    }
    toProto() {
      return structuredClone(this.#e);
    }
  };
const Ce = {
  accent1: `#156082`,
  accent2: `#E97132`,
  accent3: `#196B24`,
  accent4: `#0F9ED5`,
  accent5: `#A02B93`,
  accent6: `#4EA72E`,
  bg1: `#FFFFFF`,
  bg2: `#000000`,
  tx1: `#1F1F1F`,
  tx2: `#FFFFFF`,
  dk1: `#000000`,
  lt1: `#FFFFFF`,
  dk2: `#0E2841`,
  lt2: `#E8E8E8`,
  hlink: `#467886`,
  folHlink: `#96607D`,
};
function we(e) {
  if (!e) return;
  let t = new m();
  return (ae(t, e), t.toProto());
}
function D(e) {
  let t = e.paragraphStyle
    ? { ...e.paragraphStyle, tabStops: e.paragraphStyle.tabStops ?? [] }
    : void 0;
  return {
    id: e.id,
    name: e.name,
    basedOn: e.basedOn,
    textStyle: we(e.textStyle),
    paragraphStyle: t,
    spaceBefore: e.spaceBefore,
    spaceAfter: e.spaceAfter,
    tags: [],
  };
}
function Te() {
  let t = new e({ stub: () => {} }, void 0);
  return (
    (t.colorScheme = { name: `Office`, themeColors: { ...Ce } }),
    t.toProto()
  );
}
function Ee() {
  return [
    { name: `Aptos`, family: `swiss`, embeddedFonts: [] },
    { name: `Aptos Display`, family: `swiss`, embeddedFonts: [] },
    { name: `Times New Roman`, family: `roman`, embeddedFonts: [] },
    { name: `Cambria Math`, family: `roman`, embeddedFonts: [] },
  ];
}
function De() {
  return { defaultTabStop: 720 };
}
function Oe() {
  return [
    D({
      id: `Normal`,
      name: `Normal`,
      textStyle: { typeface: `Aptos`, fontSize: `12pt` },
      paragraphStyle: { lineSpacingPercent: 115833 },
      spaceAfter: 160,
    }),
    D({
      id: `Title`,
      name: `Title`,
      basedOn: `Normal`,
      textStyle: {
        typeface: `Aptos Display`,
        fontSize: `28pt`,
        color: `#1F1F1F`,
      },
      paragraphStyle: { lineSpacingPercent: 1e5 },
      spaceAfter: 80,
    }),
    D({
      id: `Subtitle`,
      name: `Subtitle`,
      basedOn: `Normal`,
      textStyle: { typeface: `Aptos`, fontSize: `14pt`, color: `#6B7280` },
      paragraphStyle: { lineSpacingPercent: 1e5 },
      spaceAfter: 80,
    }),
    D({
      id: `Heading1`,
      name: `Heading 1`,
      basedOn: `Normal`,
      textStyle: {
        typeface: `Aptos Display`,
        fontSize: `20pt`,
        color: `#156082`,
      },
      paragraphStyle: { lineSpacingPercent: 1e5 },
      spaceBefore: 360,
      spaceAfter: 80,
    }),
    D({
      id: `Heading2`,
      name: `Heading 2`,
      basedOn: `Normal`,
      textStyle: {
        typeface: `Aptos Display`,
        fontSize: `16pt`,
        color: `#156082`,
      },
      paragraphStyle: { lineSpacingPercent: 1e5 },
      spaceBefore: 160,
      spaceAfter: 80,
    }),
    D({
      id: `Quote`,
      name: `Quote`,
      basedOn: `Normal`,
      textStyle: { italic: !0, color: `#6B7280` },
      paragraphStyle: { lineSpacingPercent: 115833 },
      spaceBefore: 80,
      spaceAfter: 80,
    }),
    D({
      id: `IntenseQuote`,
      name: `Intense Quote`,
      basedOn: `Quote`,
      textStyle: { bold: !0, color: `#156082` },
      paragraphStyle: { lineSpacingPercent: 115833 },
      spaceBefore: 80,
      spaceAfter: 80,
    }),
    D({
      id: `ListParagraph`,
      name: `List Paragraph`,
      basedOn: `Normal`,
      paragraphStyle: { marginLeft: 457200, indent: -228600 },
    }),
    D({
      id: `Caption`,
      name: `Caption`,
      basedOn: `Normal`,
      textStyle: { fontSize: `9pt`, italic: !0, color: `#6B7280` },
      paragraphStyle: { lineSpacingPercent: 1e5 },
      spaceAfter: 80,
    }),
  ];
}
function ke() {
  return {
    id: `doc-paragraph-1`,
    runs: [
      {
        id: `doc-run-1`,
        text: `Start writing here...`,
        textStyle: void 0,
        hyperlink: void 0,
        citations: [],
        reviewMarkIds: [],
      },
    ],
    inlineNodes: [],
    textStyle: void 0,
    styleId: `Normal`,
  };
}
function Ae() {
  return {
    id: `doc-element-1`,
    type: b.ELEMENT_TYPE_TEXT,
    paragraphs: [ke()],
    bbox: void 0,
    zIndex: 0,
    innerXml: ``,
    outerXml: ``,
    shape: void 0,
    image: void 0,
    chartReference: void 0,
    video: void 0,
    table: void 0,
    name: ``,
    placeholderIndex: 0,
    placeholderType: ``,
    effects: [],
    children: [],
    levelsStyles: [],
    fill: void 0,
    lineReference: void 0,
    fillReference: void 0,
    effectReference: void 0,
    fontReference: void 0,
    hyperlink: void 0,
    textStyle: void 0,
    citations: [],
  };
}
function je() {
  let e = Ae(),
    t = Ae(),
    n = 12240,
    r = 15840;
  return {
    id: `walnut-document`,
    name: `New document`,
    widthEmu: n,
    heightEmu: r,
    charts: [],
    elements: [e],
    images: [],
    footnotes: [],
    comments: [],
    commentReferences: [],
    textStyles: Oe(),
    reviewMarks: [],
    tableStyleDefinitions: [],
    endnotes: [],
    settings: De(),
    theme: Te(),
    fonts: Ee(),
    sections: [
      {
        id: `doc-section-1`,
        breakType: E.SECTION_BREAK_TYPE_UNSPECIFIED,
        pageSetup: { widthEmu: n, heightEmu: r, pageMargin: void 0 },
        columns: { count: 1, space: 0, widths: [], hasSeparatorLine: !1 },
        elements: [t],
        header: void 0,
        footer: void 0,
        startsWithPageBreak: !1,
        differentFirstPage: void 0,
        firstHeader: void 0,
        firstFooter: void 0,
      },
    ],
    numberingDefinitions: [],
    paragraphNumberings: [],
  };
}
function O(e) {
  return structuredClone(e);
}
var Me = class {
    #e;
    #t;
    constructor(e = [], t = {}) {
      ((this.#e = O(e)), (this.#t = t.onMutated));
    }
    get items() {
      return O(this.#e);
    }
    getById(e) {
      if (!e) return;
      let t = this.#e.find((t) => t.id === e);
      return t ? O(t) : void 0;
    }
    set(e) {
      let t = O(e),
        n = this.#e.findIndex((e) => e.id === t.id);
      return (n >= 0 ? (this.#e[n] = t) : this.#e.push(t), this.#t?.(), O(t));
    }
    delete(e) {
      let t = this.#e.findIndex((t) => t.id === e);
      return t < 0 ? !1 : (this.#e.splice(t, 1), this.#t?.(), !0);
    }
    replace(e) {
      ((this.#e = O(e)), this.#t?.());
    }
    toProto() {
      return O(this.#e);
    }
  },
  Ne = class {
    #e;
    #t;
    constructor(e = [], t = {}) {
      ((this.#e = O(e)), (this.#t = t.onMutated));
    }
    get items() {
      return O(this.#e);
    }
    getByCommentId(e) {
      if (!e) return;
      let t = this.#e.find((t) => t.commentId === e);
      return t ? O(t) : void 0;
    }
    set(e) {
      let t = O(e),
        n = this.#e.findIndex((e) => e.commentId === t.commentId);
      return (n >= 0 ? (this.#e[n] = t) : this.#e.push(t), this.#t?.(), O(t));
    }
    delete(e) {
      let t = this.#e.findIndex((t) => t.commentId === e);
      return t < 0 ? !1 : (this.#e.splice(t, 1), this.#t?.(), !0);
    }
    replace(e) {
      ((this.#e = O(e)), this.#t?.());
    }
    toProto() {
      return O(this.#e);
    }
  },
  Pe = class {
    #e;
    #t;
    #n;
    #r;
    constructor(e) {
      ((this.#e = new re({ people: e.people ?? [], threads: e.threads ?? [] })),
        (this.#t = e.documentId ?? ``),
        (this.#n = e.textElementId ?? ``),
        (this.#r = e.resolveTextRange));
    }
    get people() {
      return this.#e.people;
    }
    get threads() {
      return this.#e.threads;
    }
    setSelf(e) {
      return this.#e.setSelf(e);
    }
    addThread(e, t, n = {}) {
      let r = this.#i(e.textRange);
      return this.#e.addThread({ proto: r }, t, n);
    }
    toProto() {
      return this.#e.toProto();
    }
    #i(e) {
      let t = this.#r(e),
        n = t?.startCp ?? 0,
        r = t?.length ?? 0;
      return {
        textRange: {
          slideId: this.#t,
          elementId: this.#n,
          startCp: n,
          length: r,
        },
      };
    }
  };
function Fe(e, t) {
  return t instanceof ArrayBuffer
    ? `ArrayBuffer:${t.byteLength}`
    : ArrayBuffer.isView(t)
      ? `${t.constructor.name}:${t.byteLength}`
      : t;
}
function Ie(e) {
  return JSON.stringify(e, Fe);
}
var Le = class {
    #e;
    #t;
    reset() {
      ((this.#e = void 0), (this.#t = void 0));
    }
    getPages(e, t, n = `default`) {
      let r = `${n}:${Ie(e)}`;
      if (r === this.#e && this.#t) return this.#t;
      let i = t(e);
      return ((this.#e = r), (this.#t = i), i);
    }
  },
  Re = class {
    #e;
    constructor(e, t) {
      ((this.#e = structuredClone(e)), t?.addParagraphs(e.paragraphs));
    }
    get id() {
      return this.#e.id ?? ``;
    }
    toProto() {
      return structuredClone(this.#e);
    }
  },
  ze = class {
    #e = [];
    #t;
    #n;
    #r;
    #i;
    constructor(e) {
      ((this.#t = e.documentId ?? ``),
        (this.#n = e.textElementId ?? ``),
        (this.#r = e.resolveTextRange),
        (this.#i = e.onMutated));
      let t = e.endnotes ?? [];
      this.#e = t.map((t) => new Re(t, e.fontFamilyCache));
    }
    get items() {
      return [...this.#e];
    }
    add(e, t) {
      let n = this.#a(e),
        r = this.#o(t.range),
        i = new Re({
          id: s(),
          paragraphs: n,
          referenceTextRange: r,
          referenceRunIds: [],
        });
      return (this.#e.push(i), this.#i?.(), i);
    }
    replace(e) {
      ((this.#e = e.map((e) => new Re(e))), this.#i?.());
    }
    toProto() {
      return this.#e.map((e) => e.toProto());
    }
    #a(e) {
      return d(e) ? f(e) : f([String(e)]);
    }
    #o(e) {
      let t = this.#r(e);
      if (t)
        return {
          slideId: this.#t,
          elementId: this.#n,
          startCp: t.startCp,
          length: t.length,
        };
    }
  },
  Be = class {
    #e;
    #t;
    constructor(e = [], t = {}) {
      ((this.#e = O(e)), (this.#t = t.onMutated));
    }
    get items() {
      return O(this.#e);
    }
    getByName(e) {
      if (!e) return;
      let t = this.#e.find((t) => t.name === e);
      return t ? O(t) : void 0;
    }
    set(e) {
      let t = O(e),
        n = this.#e.findIndex((e) => e.name === t.name);
      return (n >= 0 ? (this.#e[n] = t) : this.#e.push(t), this.#t?.(), O(t));
    }
    delete(e) {
      let t = this.#e.findIndex((t) => t.name === e);
      return t < 0 ? !1 : (this.#e.splice(t, 1), this.#t?.(), !0);
    }
    replace(e) {
      ((this.#e = O(e)), this.#t?.());
    }
    toProto() {
      return O(this.#e);
    }
  },
  Ve = class {
    #e;
    constructor(e, t) {
      ((this.#e = e), t?.addParagraphs(e.paragraphs));
    }
    get id() {
      return this.#e.id ?? ``;
    }
    toProto() {
      return {
        ...this.#e,
        referenceRunIds: this.#e.referenceRunIds ?? [],
        paragraphs: this.#e.paragraphs
          ? this.#e.paragraphs.map((e) => ({
              ...e,
              runs: e.runs?.map((e) => ({ ...e })) ?? [],
            }))
          : [],
      };
    }
  },
  He = class {
    #e = [];
    #t;
    #n;
    #r;
    #i;
    constructor(e) {
      ((this.#t = e.documentId ?? ``),
        (this.#n = e.textElementId ?? ``),
        (this.#r = e.resolveTextRange),
        (this.#i = e.onMutated));
      let t = e.footnotes ?? [];
      this.#e = t.map((t) => new Ve(t, e.fontFamilyCache));
    }
    add(e, t) {
      let n = this.#a(e),
        r = this.#o(t.range),
        i = new Ve({
          id: s(),
          paragraphs: n,
          referenceTextRange: r,
          referenceRunIds: [],
        });
      return (this.#e.push(i), this.#i?.(), i);
    }
    toProto() {
      return this.#e.map((e) => e.toProto());
    }
    #a(e) {
      return d(e) ? f(e) : f([String(e)]);
    }
    #o(e) {
      let t = this.#r(e);
      if (t)
        return {
          slideId: this.#t,
          elementId: this.#n,
          startCp: t.startCp,
          length: t.length,
        };
    }
  };
function Ue(e, t) {
  if (typeof OffscreenCanvas > `u`)
    throw Error(
      `OffscreenCanvas API is not available for document layout export.`,
    );
  return new OffscreenCanvas(e, t);
}
function k(e, t, n, r) {
  return { left: e, top: t, width: n, height: r };
}
function We(e) {
  return (e * 72) / 96;
}
function A(e) {
  if (e !== void 0 && Number.isFinite(e)) return Math.round(e * 100) / 100;
}
function j(e) {
  return e === void 0 ? void 0 : A(ee(e));
}
function M(e) {
  return e === void 0 ? void 0 : A(e * v);
}
function Ge(e) {
  if (!e || e.length === 0) return;
  let t = [];
  for (let [n, r] of e.entries()) {
    let e = r.paragraphStyle,
      i = (e?.tabStops ?? [])
        .map((e) => M(e.position))
        .filter((e) => e !== void 0),
      a = {
        index: n + 1,
        id: r.id || void 0,
        styleId: r.styleId,
        bulletCharacter: e?.bulletCharacter ?? r.bulletCharacter,
        autoNumberType: e?.autoNumberType,
        autoNumberStartAt: e?.autoNumberStartAt,
        directMarginLeftTwips: r.marginLeft,
        directIndentTwips: r.indent,
        styleMarginLeftEmu: e?.marginLeft,
        styleIndentEmu: e?.indent,
        marginLeftPx: j(r.marginLeft) ?? M(e?.marginLeft),
        indentPx: j(r.indent) ?? M(e?.indent),
        spaceBeforeTwips: r.spaceBefore,
        spaceAfterTwips: r.spaceAfter,
        spaceBeforePx: j(r.spaceBefore),
        spaceAfterPx: j(r.spaceAfter),
        lineSpacingPercent: e?.lineSpacingPercent,
        tabStopsPx: i.length > 0 ? i : void 0,
      };
    (a.bulletCharacter !== void 0 ||
      a.autoNumberType !== void 0 ||
      a.autoNumberStartAt !== void 0 ||
      a.directMarginLeftTwips !== void 0 ||
      a.directIndentTwips !== void 0 ||
      a.styleMarginLeftEmu !== void 0 ||
      a.styleIndentEmu !== void 0 ||
      a.spaceBeforeTwips !== void 0 ||
      a.spaceAfterTwips !== void 0 ||
      a.lineSpacingPercent !== void 0 ||
      a.tabStopsPx !== void 0) &&
      t.push(a);
  }
  return t.length > 0 ? t : void 0;
}
function Ke(e) {
  if (e)
    return {
      left: e.xEmu ?? 0,
      top: e.yEmu ?? 0,
      width: e.widthEmu ?? 0,
      height: e.heightEmu ?? 0,
    };
}
function N(e) {
  return k(e.xPx, e.yPx, e.widthPx, e.heightPx);
}
function qe(e, t) {
  return k(e.left - t.left, e.top - t.top, e.width, e.height);
}
function Je(e, t, n) {
  if (!t) return;
  let r = N(t.contentFrame),
    i = n?.columnFrame ? N(n.columnFrame) : void 0;
  return {
    pageFrame: e,
    contentRelativeFrame: qe(e, r),
    columnRelativeFrame: i ? qe(e, i) : void 0,
  };
}
function Ye(e) {
  if (e)
    return {
      type: e.type,
      anchorParagraphId: e.anchorParagraphId,
      horizontalRelativeFrom: e.horizontalRelativeFrom,
      verticalRelativeFrom: e.verticalRelativeFrom,
      xOffsetEmu: e.xOffsetEmu,
      yOffsetEmu: e.yOffsetEmu,
      horizontalAlignment: e.horizontalAlignment,
      verticalAlignment: e.verticalAlignment,
      behindDocument: e.behindDocument,
      layoutInCell: e.layoutInCell,
      allowOverlap: e.allowOverlap,
      relativeHeight: e.relativeHeight,
      locked: e.locked,
      distanceTopEmu: e.distanceTopEmu,
      distanceBottomEmu: e.distanceBottomEmu,
      distanceLeftEmu: e.distanceLeftEmu,
      distanceRightEmu: e.distanceRightEmu,
      wrapType: e.wrap?.type,
      wrapSide: e.wrap?.side,
    };
}
function Xe(e) {
  switch (e) {
    case T.FILL_TYPE_UNSPECIFIED:
      return `unspecified`;
    case T.FILL_TYPE_SOLID:
      return `solid`;
    case T.FILL_TYPE_GRADIENT:
      return `gradient`;
    case T.FILL_TYPE_PICTURE:
      return `picture`;
    case T.FILL_TYPE_PATTERN:
      return `pattern`;
    default:
      return `unknown`;
  }
}
function Ze(e) {
  switch (e) {
    case y.COLOR_TYPE_UNSPECIFIED:
      return `unspecified`;
    case y.COLOR_TYPE_RGB:
      return `rgb`;
    case y.COLOR_TYPE_SCHEME:
      return `scheme`;
    case y.COLOR_TYPE_SYSTEM:
      return `system`;
    default:
      return `unknown`;
  }
}
function P(e, t) {
  if (!e) return;
  let n = e.color;
  return {
    type: Xe(e.type),
    color: n && t ? ne(n, t) : void 0,
    colorValue: n?.value,
    colorType: n?.type === void 0 ? void 0 : Ze(n.type),
    lastColor: n?.lastColor,
    transform: n?.transform,
    gradientStopCount:
      e.gradientStops && e.gradientStops.length > 0
        ? e.gradientStops.length
        : void 0,
    imageAssetId: e.imageReference?.id,
  };
}
function Qe(e) {
  switch (e) {
    case x.LINE_STYLE_UNSPECIFIED:
      return `unspecified`;
    case x.LINE_STYLE_SOLID:
      return `solid`;
    case x.LINE_STYLE_DASHED:
      return `dashed`;
    case x.LINE_STYLE_DOTTED:
      return `dotted`;
    case x.LINE_STYLE_DASH_DOT:
      return `dash-dot`;
    case x.LINE_STYLE_DASH_DOT_DOT:
      return `dash-dot-dot`;
    default:
      return `unknown`;
  }
}
function $e(e, t) {
  if (e)
    return {
      style: e.style === void 0 ? void 0 : Qe(e.style),
      widthPx: e.widthEmu === void 0 ? void 0 : A(e.widthEmu * v),
      color: e.fill?.color && t ? ne(e.fill.color, t) : void 0,
      fill: P(e.fill, t),
    };
}
function et(e) {
  let t = e.flow;
  if (t)
    return {
      sectionIndex: t.sectionIndex,
      sourceElementIndex: t.sourceElementIndex,
      fragmentIndex: t.fragmentIndex,
      columnIndex: t.columnIndex,
      columnFrame: t.columnFrame ? N(t.columnFrame) : void 0,
      lineStartIndex: t.lineStartIndex,
      lineEndIndex: t.lineEndIndex,
      rowStartIndex: t.rowStartIndex,
      rowEndIndex: t.rowEndIndex,
      balanced: t.balanced,
      noteKind: t.noteKind,
      noteIds: t.noteIds,
      documentGridLinePitchTwips: t.documentGridLinePitchTwips,
      documentGridLinePitchPx: t.documentGridLinePitchPx,
    };
}
function tt(e) {
  if (e.textLines && e.textLines.length > 0) {
    let t = e.textLines.map((e) => e.segments.map((e) => e.text).join(``))
      .join(`
`);
    if (t.length > 0) return t;
  }
  let t = (e.element.paragraphs ?? []).map((e) =>
    (e.runs ?? []).map((e) => e.text ?? ``).join(``),
  ).join(`
`);
  return t.length > 0 ? t : void 0;
}
function nt(e, t, n, r, i, a) {
  let o = r + (e.xPx ?? n.x ?? 0);
  return {
    index: t + 1,
    text: e.text,
    frame: k(o, i + a, e.widthPx, n.heightPx),
    font: e.font,
    fontKey: e.fontKey,
    fill: e.fill,
    highlight: e.highlight,
    underline: e.underline,
    fontSizePx: e.px,
    fontSizePt: We(e.px),
    paraIndex: e.paraIndex,
    runIndex: e.runIndex,
    charStart: e.charStart,
    charEnd: e.charEnd,
  };
}
function rt(e, t, n = 0, r = 0, i = e.topY ?? 0) {
  let a = e.segments.map((t, a) => nt(t, a, e, n, r, i));
  return {
    index: t + 1,
    text: e.segments.map((e) => e.text).join(``),
    frame: k(n + (e.x ?? 0), r + i, e.widthPx, e.heightPx),
    align: e.align,
    baselineY: r + (e.baselineY ?? i + e.baselineOffsetPx),
    availableWidthPx: e.availableWidthPx,
    contentHeightPx: e.contentHeightPx,
    naturalHeightPx: e.naturalHeightPx,
    leadingBeforePx: e.leadingBeforePx,
    leadingAfterPx: e.leadingAfterPx,
    maxAscentPx: e.maxAscentPx,
    maxDescentPx: e.maxDescentPx,
    segments: a,
  };
}
function it(e, t = 0, n = 0) {
  let r = 0;
  return e.map((e, i) => {
    let a = e.topY ?? r,
      o = rt(e, i, t, n, a);
    return ((r = a + e.heightPx), o);
  });
}
function F(e, t) {
  return `${e}:${t}`;
}
function at(e) {
  let t = new Map();
  for (let n of e.cellLayouts ?? []) t.set(F(n.row, n.col), it(n.block.lines));
  return t;
}
function ot(e) {
  let t = new Map();
  for (let n of e.cellElementFrames ?? []) {
    let e = F(n.row, n.col),
      r = t.get(e) ?? [];
    (r.push({
      elementId: n.elementId,
      frame: k(n.xPx, n.yPx, n.widthPx, n.heightPx),
    }),
      t.set(e, r));
  }
  return t;
}
function st(e) {
  if (!e) return;
  let t = {
    left: e.marginLeft === void 0 ? void 0 : A(e.marginLeft * v),
    right: e.marginRight === void 0 ? void 0 : A(e.marginRight * v),
    top: e.marginTop === void 0 ? void 0 : A(e.marginTop * v),
    bottom: e.marginBottom === void 0 ? void 0 : A(e.marginBottom * v),
  };
  return t.left !== void 0 ||
    t.right !== void 0 ||
    t.top !== void 0 ||
    t.bottom !== void 0
    ? t
    : void 0;
}
function ct(e, t, n, r) {
  if (e.kind !== `table` || !e.element.table) return;
  let i = me({ ...ye(e), type: b.ELEMENT_TYPE_TABLE }),
    a = p(i, t, n, {
      paragraphSpacingUnit: `twips`,
      explicitRowHeightBehavior: `atLeast`,
      autoRowMinimumHeightPx: 0,
      fitColumnWidthsToFrame: !0,
      drawDefaultCellBorders: !1,
      collapseParagraphBoundarySpacing: !1,
      documentGridLinePitchTwips: e.flow?.documentGridLinePitchTwips,
    });
  if (!a) return;
  let o = at(a),
    s = ot(a),
    c = e.yPx,
    l = a.rowHeightsPx.map((t, l) => {
      let u = a.cellRects
          .filter((e) => e.row === l)
          .map((t) => {
            let a = F(t.row, t.col),
              c = o.get(a),
              l = s.get(a),
              u = i.table?.rows?.[t.row]?.cells?.[t.col],
              d = Ge(u?.paragraphs),
              f = k(t.xPx, t.yPx, t.widthPx, t.heightPx);
            return {
              row: t.row + 1,
              col: t.col + 1,
              frame: f,
              coordinateHints: Je(f, r, e.flow),
              textLines: c && c.length > 0 ? c : void 0,
              paragraphs: d,
              fill: P(u?.fill, n),
              marginsPx: st(u),
              elementFrames: l && l.length > 0 ? l : void 0,
            };
          }),
        d = { index: l + 1, frame: k(e.xPx, c, e.widthPx, t), cells: u };
      return ((c += t), d);
    });
  return {
    frame: k(e.xPx, e.yPx, e.widthPx, e.heightPx),
    height: a.heightPx,
    rowHeights: a.rowHeightsPx,
    rows: l,
  };
}
function I(e, t, n, r, i, a, o) {
  let s = tt(e),
    c = e.textLines ? it(e.textLines, e.xPx, e.yPx) : void 0,
    l = Ge(e.element.paragraphs),
    u = k(e.xPx, e.yPx, e.widthPx, e.heightPx);
  return {
    path: n,
    order: r,
    region: t,
    kind: e.kind,
    id: e.element.id || void 0,
    name: e.element.name || void 0,
    frame: u,
    coordinateHints: Je(u, i, e.flow),
    flow: et(e),
    bboxEmu: Ke(e.element.bbox),
    placement: Ye(e.element.placement),
    text: s,
    textLines: c,
    paragraphs: l,
    shapeType: e.element.shape?.geometry?.toString(),
    shapeFill: P(e.element.shape?.fill, o),
    shapeLine: $e(e.element.shape?.line, o),
    imageAssetId: e.element.imageReference?.id,
    chartReferenceId: e.element.chartReference?.id,
    tableRows: e.element.table?.rows.length,
    tableColumns: Math.max(
      0,
      ...(e.element.table?.rows.map((e) => e.cells.length) ?? [0]),
    ),
    tableLayout: a && o ? ct(e, a, o, i) : void 0,
    children: (e.children ?? []).map((e, r) =>
      I(e, t, `${n}.children.${r + 1}`, r + 1, i, a, o),
    ),
  };
}
function lt(e) {
  return {
    key: e.key,
    margins: {
      top: e.margins.topPx,
      bottom: e.margins.bottomPx,
      left: e.margins.leftPx,
      right: e.margins.rightPx,
      header: e.margins.headerPx,
      footer: e.margins.footerPx,
    },
    contentFrame: N(e.contentFrame),
    columns: e.columns.map((e) => ({ index: e.index, frame: N(e.frame) })),
    documentGrid: e.documentGrid,
    mirrorMarginXOffsetPx: e.mirrorMarginXOffsetPx,
  };
}
function L(e, t, n, r, i) {
  return e.map((e, a) => I(e, t, `${t}.${a + 1}`, a + 1, n, r, i));
}
function ut(e, t, n) {
  let r = e.toProto(),
    i = n ? ge(r.theme) : void 0;
  return {
    schema: `openai.document.layout/v1`,
    unit: `px`,
    document: {
      id: e.id,
      name: e.name,
      widthEmu: r.widthEmu,
      heightEmu: r.heightEmu,
      pageCount: t.length,
    },
    pages: t.map((e, t) => ({
      index: t + 1,
      sectionId: e.sectionId,
      frame: k(0, 0, e.widthPx, e.heightPx),
      layout: lt(e.layout),
      headerElements: L(e.headerElements, `header`, e.layout, n, i),
      bodyElements: L(e.bodyElements, `body`, e.layout, n, i),
      footerElements: L(e.footerElements, `footer`, e.layout, n, i),
      pageNumberElement: e.pageNumberElement
        ? I(
            e.pageNumberElement,
            `pageNumber`,
            `pageNumber.1`,
            1,
            e.layout,
            n,
            i,
          )
        : void 0,
    })),
  };
}
function dt(e) {
  let t = Ue(1, 1).getContext(`2d`);
  if (!t)
    throw Error(`Canvas 2D context unavailable for document layout export.`);
  return ut(e, _e(e, t), t);
}
function ft(e, t) {
  let n = t ? ut(e, t) : dt(e);
  return new Blob([JSON.stringify(n, null, 2)], {
    type: `application/vnd.openai.document-layout+json`,
  });
}
async function pt(e) {
  let t = n(1, 1).context,
    r = _e(e, t, { layoutMode: `paged` }),
    i = await pe(e, r),
    { chartsById: a, pageBackgroundFill: o, themeMap: s } = e.pagePaintContext;
  return u(
    r.map((e) => ({
      width: e.widthPx,
      height: e.heightPx,
      draw: (t) => {
        he(t, e, s, a, o, i, void 0, { drawPageOutline: !1 });
      },
    })),
  );
}
var mt = class {
  #e;
  #t;
  constructor(e = [], t = []) {
    ((this.#e = new Map()), (this.#t = new Map()));
    for (let t of e) this.define(t);
    for (let e of t) this.assignParagraph(e.paragraphId, e.numId, e.level);
  }
  get definitions() {
    return Array.from(this.#e.values());
  }
  get paragraphBindings() {
    return Array.from(this.#t.values());
  }
  define(e) {
    e?.numId && this.#e.set(e.numId, { ...e, levels: [...(e.levels ?? [])] });
  }
  removeDefinition(e) {
    this.#e.delete(e);
  }
  assignParagraph(e, t, n = 0) {
    e && t && this.#t.set(e, { paragraphId: e, numId: t, level: n });
  }
  clearParagraphBinding(e) {
    this.#t.delete(e);
  }
  toProto() {
    return {
      numberingDefinitions: this.definitions,
      paragraphNumberings: this.paragraphBindings,
    };
  }
};
const ht = {
  insertion: ue.REVIEW_MARK_TYPE_INSERTION,
  deletion: ue.REVIEW_MARK_TYPE_DELETION,
};
var gt = class {
    #e;
    constructor(e) {
      this.#e = { ...e };
    }
    get id() {
      return this.#e.id;
    }
    toProto() {
      return { ...this.#e };
    }
  },
  _t = class {
    #e = [];
    constructor(e = []) {
      this.#e = e.map((e) => new gt(e));
    }
    add(e) {
      let t = new gt({
        id: s(),
        type: ht[e.type],
        author: e.author,
        initials: e.initials,
        createdAt: e.createdAt,
      });
      return (this.#e.push(t), t);
    }
    toProto() {
      return this.#e.map((e) => e.toProto());
    }
  },
  R = class extends i {
    type = `text`;
    constructor(e, t) {
      (super(e, { ...(t ?? {}), type: b.ELEMENT_TYPE_TEXT }),
        (this.data.type = b.ELEMENT_TYPE_TEXT));
    }
    get id() {
      return this.data.id;
    }
    toProto() {
      return super.toProto();
    }
  },
  vt = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    add(e = {}) {
      let { text: t, style: n } = e,
        r;
      if ((this.#t() && this.#e.clear(), t !== void 0 && d(t))) {
        let e = f(t);
        if (e.length === 0) r = this.#e.add();
        else {
          r = this.#e.append(e[0]);
          for (let t = 1; t < e.length; t += 1) this.#e.append(e[t]);
        }
      } else ((r = this.#e.add()), t !== void 0 && r.setPlainText(String(t)));
      return (n && (r.style = n), r);
    }
    #t() {
      if (this.#e.length !== 1) return !1;
      let e = this.#e.getItem(0);
      return e ? e.toPlainText().trim() === `Start writing here...` : !1;
    }
  };
const yt = {
    "Normal Table": {
      styleId: `TableNormal`,
      name: `Normal Table`,
      uiPriority: `99`,
      default: `1`,
      tblPr: {
        cellMargins: {
          top: { w: `0`, type: `dxa` },
          left: { w: `108`, type: `dxa` },
          bottom: { w: `0`, type: `dxa` },
          right: { w: `108`, type: `dxa` },
        },
      },
    },
    "Table Grid": {
      styleId: `TableGrid`,
      name: `Table Grid`,
      basedOn: `TableNormal`,
      uiPriority: `39`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        borders: {
          top: { val: `single`, sz: `4`, space: `0`, color: `auto` },
          left: { val: `single`, sz: `4`, space: `0`, color: `auto` },
          bottom: { val: `single`, sz: `4`, space: `0`, color: `auto` },
          right: { val: `single`, sz: `4`, space: `0`, color: `auto` },
          insideH: { val: `single`, sz: `4`, space: `0`, color: `auto` },
          insideV: { val: `single`, sz: `4`, space: `0`, color: `auto` },
        },
      },
    },
    "Grid Table Light": {
      styleId: `TableGridLight`,
      name: `Grid Table Light`,
      basedOn: `TableNormal`,
      uiPriority: `40`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
        },
      },
    },
    "Plain Table 1": {
      styleId: `PlainTable1`,
      name: `Plain Table 1`,
      basedOn: `TableNormal`,
      uiPriority: `41`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `BFBFBF`,
            themeColor: `background1`,
            themeShade: `BF`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `BFBFBF`,
                themeColor: `background1`,
                themeShade: `BF`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
      ],
    },
    "Plain Table 2": {
      styleId: `PlainTable2`,
      name: `Plain Table 2`,
      basedOn: `TableNormal`,
      uiPriority: `42`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `7F7F7F`,
            themeColor: `text1`,
            themeTint: `80`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `7F7F7F`,
            themeColor: `text1`,
            themeTint: `80`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
      ],
    },
    "Plain Table 3": {
      styleId: `PlainTable3`,
      name: `Plain Table 3`,
      basedOn: `TableNormal`,
      uiPriority: `43`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: { borders: { top: { val: `nil` } } },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: { borders: { left: { val: `nil` } } },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "Plain Table 4": {
      styleId: `PlainTable4`,
      name: `Plain Table 4`,
      basedOn: `TableNormal`,
      uiPriority: `44`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
      ],
    },
    "Plain Table 5": {
      styleId: `PlainTable5`,
      name: `Plain Table 5`,
      basedOn: `TableNormal`,
      uiPriority: `45`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `7F7F7F`,
                themeColor: `text1`,
                themeTint: `80`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `F2F2F2`,
              themeFill: `background1`,
              themeFillShade: `F2`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "Grid Table 1 Light": {
      styleId: `GridTable1Light`,
      name: `Grid Table 1 Light`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `999999`,
            themeColor: `text1`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `999999`,
            themeColor: `text1`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `999999`,
            themeColor: `text1`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `999999`,
            themeColor: `text1`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `999999`,
            themeColor: `text1`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `999999`,
            themeColor: `text1`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 1 Light Accent 1": {
      styleId: `GridTable1Light-Accent1`,
      name: `Grid Table 1 Light Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `83CAEB`,
            themeColor: `accent1`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `83CAEB`,
            themeColor: `accent1`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `83CAEB`,
            themeColor: `accent1`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `83CAEB`,
            themeColor: `accent1`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `83CAEB`,
            themeColor: `accent1`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `83CAEB`,
            themeColor: `accent1`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 1 Light Accent 2": {
      styleId: `GridTable1Light-Accent2`,
      name: `Grid Table 1 Light Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F6C5AC`,
            themeColor: `accent2`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F6C5AC`,
            themeColor: `accent2`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F6C5AC`,
            themeColor: `accent2`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F6C5AC`,
            themeColor: `accent2`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F6C5AC`,
            themeColor: `accent2`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F6C5AC`,
            themeColor: `accent2`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `F1A983`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `F1A983`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 1 Light Accent 3": {
      styleId: `GridTable1Light-Accent3`,
      name: `Grid Table 1 Light Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `84E290`,
            themeColor: `accent3`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `84E290`,
            themeColor: `accent3`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `84E290`,
            themeColor: `accent3`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `84E290`,
            themeColor: `accent3`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `84E290`,
            themeColor: `accent3`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `84E290`,
            themeColor: `accent3`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `47D459`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `47D459`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 1 Light Accent 4": {
      styleId: `GridTable1Light-Accent4`,
      name: `Grid Table 1 Light Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `95DCF7`,
            themeColor: `accent4`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `95DCF7`,
            themeColor: `accent4`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `95DCF7`,
            themeColor: `accent4`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `95DCF7`,
            themeColor: `accent4`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `95DCF7`,
            themeColor: `accent4`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `95DCF7`,
            themeColor: `accent4`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `60CAF3`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `60CAF3`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 1 Light Accent 5": {
      styleId: `GridTable1Light-Accent5`,
      name: `Grid Table 1 Light Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E59EDC`,
            themeColor: `accent5`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E59EDC`,
            themeColor: `accent5`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E59EDC`,
            themeColor: `accent5`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E59EDC`,
            themeColor: `accent5`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E59EDC`,
            themeColor: `accent5`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E59EDC`,
            themeColor: `accent5`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `D86DCB`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `D86DCB`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 2": {
      styleId: `GridTable2`,
      name: `Grid Table 2`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 3": {
      styleId: `GridTable3`,
      name: `Grid Table 3`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 4": {
      styleId: `GridTable4`,
      name: `Grid Table 4`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark": {
      styleId: `GridTable5Dark`,
      name: `Grid Table 5 Dark`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `auto`,
          fill: `CCCCCC`,
          themeFill: `text1`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `999999`,
              themeFill: `text1`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `999999`,
              themeFill: `text1`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful": {
      styleId: `GridTable6Colorful`,
      name: `Grid Table 6 Colorful`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `000000`, themeColor: `text1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 7 Colorful": {
      styleId: `GridTable7Colorful`,
      name: `Grid Table 7 Colorful`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `000000`, themeColor: `text1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "List Table 1 Light": {
      styleId: `ListTable1Light`,
      name: `List Table 1 Light`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 2": {
      styleId: `ListTable2`,
      name: `List Table 2`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 3": {
      styleId: `ListTable3`,
      name: `List Table 3`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 4": {
      styleId: `ListTable4`,
      name: `List Table 4`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `666666`,
            themeColor: `text1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `000000`,
              themeFill: `text1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `666666`,
                themeColor: `text1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 5 Dark": {
      styleId: `ListTable5Dark`,
      name: `List Table 5 Dark`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `auto`,
          fill: `000000`,
          themeFill: `text1`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 6 Colorful": {
      styleId: `ListTable6Colorful`,
      name: `List Table 6 Colorful`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `000000`, themeColor: `text1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `000000`,
            themeColor: `text1`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 7 Colorful": {
      styleId: `ListTable7Colorful`,
      name: `List Table 7 Colorful`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `000000`, themeColor: `text1` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `000000`,
                themeColor: `text1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `CCCCCC`,
              themeFill: `text1`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "List Table 7 Colorful Accent 1": {
      styleId: `ListTable7Colorful-Accent1`,
      name: `List Table 7 Colorful Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent1`, themeShade: `BF` },
      },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
  },
  bt = {
    "List Table 6 Colorful Accent 1": {
      styleId: `ListTable6Colorful-Accent1`,
      name: `List Table 6 Colorful Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent1`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 5 Dark Accent 1": {
      styleId: `ListTable5Dark-Accent1`,
      name: `List Table 5 Dark Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `auto`,
          fill: `156082`,
          themeFill: `accent1`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 4 Accent 1": {
      styleId: `ListTable4-Accent1`,
      name: `List Table 4 Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 3 Accent 1": {
      styleId: `ListTable3-Accent1`,
      name: `List Table 3 Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `156082`,
            themeColor: `accent1`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 2 Accent 1": {
      styleId: `ListTable2-Accent1`,
      name: `List Table 2 Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 1 Light Accent 1": {
      styleId: `ListTable1Light-Accent1`,
      name: `List Table 1 Light Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 7 Colorful Accent 1": {
      styleId: `GridTable7Colorful-Accent1`,
      name: `Grid Table 7 Colorful Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent1`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful Accent 1": {
      styleId: `GridTable6Colorful-Accent1`,
      name: `Grid Table 6 Colorful Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent1`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark Accent 1": {
      styleId: `GridTable5Dark-Accent1`,
      name: `Grid Table 5 Dark Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `auto`,
          fill: `C1E4F5`,
          themeFill: `accent1`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `83CAEB`,
              themeFill: `accent1`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `83CAEB`,
              themeFill: `accent1`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 4 Accent 1": {
      styleId: `GridTable4-Accent1`,
      name: `Grid Table 4 Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `156082`,
              themeFill: `accent1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `156082`,
                themeColor: `accent1`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 3 Accent 1": {
      styleId: `GridTable3-Accent1`,
      name: `Grid Table 3 Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `45B0E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `auto`,
              fill: `C1E4F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `45B0E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 1 Light Accent 6": {
      styleId: `GridTable1Light-Accent6`,
      name: `Grid Table 1 Light Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `B4E5A2`,
            themeColor: `accent6`,
            themeTint: `66`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `B4E5A2`,
            themeColor: `accent6`,
            themeTint: `66`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `B4E5A2`,
            themeColor: `accent6`,
            themeTint: `66`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `B4E5A2`,
            themeColor: `accent6`,
            themeTint: `66`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `B4E5A2`,
            themeColor: `accent6`,
            themeTint: `66`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `B4E5A2`,
            themeColor: `accent6`,
            themeTint: `66`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
      ],
    },
    "Grid Table 2 Accent 1": {
      styleId: `GridTable2-Accent1`,
      name: `Grid Table 2 Accent 1`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `46B1E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `46B1E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `46B1E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `46B1E1`,
            themeColor: `accent1`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `46B1E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `46B1E1`,
                themeColor: `accent1`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C1E5F5`,
              fill: `C1E5F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C1E5F5`,
              fill: `C1E5F5`,
              themeFill: `accent1`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 2 Accent 2": {
      styleId: `GridTable2-Accent2`,
      name: `Grid Table 2 Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 2 Accent 3": {
      styleId: `GridTable2-Accent3`,
      name: `Grid Table 2 Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 2 Accent 4": {
      styleId: `GridTable2-Accent4`,
      name: `Grid Table 2 Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 2 Accent 5": {
      styleId: `GridTable2-Accent5`,
      name: `Grid Table 2 Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 2 Accent 6": {
      styleId: `GridTable2-Accent6`,
      name: `Grid Table 2 Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `2`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `2`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 3 Accent 2": {
      styleId: `GridTable3-Accent2`,
      name: `Grid Table 3 Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 3 Accent 3": {
      styleId: `GridTable3-Accent3`,
      name: `Grid Table 3 Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 3 Accent 4": {
      styleId: `GridTable3-Accent4`,
      name: `Grid Table 3 Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
  },
  xt = {
    "Grid Table 3 Accent 5": {
      styleId: `GridTable3-Accent5`,
      name: `Grid Table 3 Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 3 Accent 6": {
      styleId: `GridTable3-Accent6`,
      name: `Grid Table 3 Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 4 Accent 2": {
      styleId: `GridTable4-Accent2`,
      name: `Grid Table 4 Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 4 Accent 3": {
      styleId: `GridTable4-Accent3`,
      name: `Grid Table 4 Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 4 Accent 4": {
      styleId: `GridTable4-Accent4`,
      name: `Grid Table 4 Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 4 Accent 5": {
      styleId: `GridTable4-Accent5`,
      name: `Grid Table 4 Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 4 Accent 6": {
      styleId: `GridTable4-Accent6`,
      name: `Grid Table 4 Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark Accent 2": {
      styleId: `GridTable5Dark-Accent2`,
      name: `Grid Table 5 Dark Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `FBE3D6`,
          fill: `FBE3D6`,
          themeFill: `accent2`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F6C6AD`,
              fill: `F6C6AD`,
              themeFill: `accent2`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F6C6AD`,
              fill: `F6C6AD`,
              themeFill: `accent2`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark Accent 3": {
      styleId: `GridTable5Dark-Accent3`,
      name: `Grid Table 5 Dark Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `C2F1C8`,
          fill: `C2F1C8`,
          themeFill: `accent3`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `84E291`,
              fill: `84E291`,
              themeFill: `accent3`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `84E291`,
              fill: `84E291`,
              themeFill: `accent3`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark Accent 4": {
      styleId: `GridTable5Dark-Accent4`,
      name: `Grid Table 5 Dark Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `CAEEFB`,
          fill: `CAEEFB`,
          themeFill: `accent4`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `96DCF8`,
              fill: `96DCF8`,
              themeFill: `accent4`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `96DCF8`,
              fill: `96DCF8`,
              themeFill: `accent4`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark Accent 5": {
      styleId: `GridTable5Dark-Accent5`,
      name: `Grid Table 5 Dark Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `F2CFEE`,
          fill: `F2CFEE`,
          themeFill: `accent5`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `E59EDD`,
              fill: `E59EDD`,
              themeFill: `accent5`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `E59EDD`,
              fill: `E59EDD`,
              themeFill: `accent5`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 5 Dark Accent 6": {
      styleId: `GridTable5Dark-Accent6`,
      name: `Grid Table 5 Dark Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `FFFFFF`,
            themeColor: `background1`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `D9F2D0`,
          fill: `D9F2D0`,
          themeFill: `accent6`,
          themeFillTint: `33`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `B4E5A2`,
              fill: `B4E5A2`,
              themeFill: `accent6`,
              themeFillTint: `66`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `B4E5A2`,
              fill: `B4E5A2`,
              themeFill: `accent6`,
              themeFillTint: `66`,
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful Accent 2": {
      styleId: `GridTable6Colorful-Accent2`,
      name: `Grid Table 6 Colorful Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent2`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful Accent 3": {
      styleId: `GridTable6Colorful-Accent3`,
      name: `Grid Table 6 Colorful Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent3`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful Accent 4": {
      styleId: `GridTable6Colorful-Accent4`,
      name: `Grid Table 6 Colorful Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent4`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful Accent 5": {
      styleId: `GridTable6Colorful-Accent5`,
      name: `Grid Table 6 Colorful Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent5`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 6 Colorful Accent 6": {
      styleId: `GridTable6Colorful-Accent6`,
      name: `Grid Table 6 Colorful Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent6`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `12`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "Grid Table 7 Colorful Accent 2": {
      styleId: `GridTable7Colorful-Accent2`,
      name: `Grid Table 7 Colorful Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent2`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
  },
  St = {
    "Grid Table 7 Colorful Accent 3": {
      styleId: `GridTable7Colorful-Accent3`,
      name: `Grid Table 7 Colorful Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent3`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 7 Colorful Accent 4": {
      styleId: `GridTable7Colorful-Accent4`,
      name: `Grid Table 7 Colorful Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent4`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 7 Colorful Accent 5": {
      styleId: `GridTable7Colorful-Accent5`,
      name: `Grid Table 7 Colorful Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent5`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "Grid Table 7 Colorful Accent 6": {
      styleId: `GridTable7Colorful-Accent6`,
      name: `Grid Table 7 Colorful Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent6`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideV: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              left: { val: `nil` },
              bottom: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: { val: `nil` },
              bottom: { val: `nil` },
              right: { val: `nil` },
              insideH: { val: `nil` },
              insideV: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `neCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `nwCell`,
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
      ],
    },
    "List Table 1 Light Accent 2": {
      styleId: `ListTable1Light-Accent2`,
      name: `List Table 1 Light Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 1 Light Accent 3": {
      styleId: `ListTable1Light-Accent3`,
      name: `List Table 1 Light Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 1 Light Accent 4": {
      styleId: `ListTable1Light-Accent4`,
      name: `List Table 1 Light Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 1 Light Accent 5": {
      styleId: `ListTable1Light-Accent5`,
      name: `List Table 1 Light Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 1 Light Accent 6": {
      styleId: `ListTable1Light-Accent6`,
      name: `List Table 1 Light Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `46`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 2 Accent 2": {
      styleId: `ListTable2-Accent2`,
      name: `List Table 2 Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 2 Accent 3": {
      styleId: `ListTable2-Accent3`,
      name: `List Table 2 Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 2 Accent 4": {
      styleId: `ListTable2-Accent4`,
      name: `List Table 2 Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 2 Accent 5": {
      styleId: `ListTable2-Accent5`,
      name: `List Table 2 Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 2 Accent 6": {
      styleId: `ListTable2-Accent6`,
      name: `List Table 2 Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `47`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        { type: `firstRow`, rPr: { bold: !0 } },
        { type: `lastRow`, rPr: { bold: !0 } },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 3 Accent 2": {
      styleId: `ListTable3-Accent2`,
      name: `List Table 3 Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 3 Accent 3": {
      styleId: `ListTable3-Accent3`,
      name: `List Table 3 Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 3 Accent 4": {
      styleId: `ListTable3-Accent4`,
      name: `List Table 3 Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 3 Accent 5": {
      styleId: `ListTable3-Accent5`,
      name: `List Table 3 Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 3 Accent 6": {
      styleId: `ListTable3-Accent6`,
      name: `List Table 3 Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `48`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { right: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: { left: { val: `nil` } },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              insideH: { val: `nil` },
            },
          },
        },
        {
          type: `neCell`,
          tcPr: { borders: { left: { val: `nil` }, bottom: { val: `nil` } } },
        },
        {
          type: `nwCell`,
          tcPr: { borders: { bottom: { val: `nil` }, right: { val: `nil` } } },
        },
        {
          type: `seCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              left: { val: `nil` },
            },
          },
        },
        {
          type: `swCell`,
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              right: { val: `nil` },
            },
          },
        },
      ],
    },
    "List Table 4 Accent 2": {
      styleId: `ListTable4-Accent2`,
      name: `List Table 4 Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `F2AA84`,
            themeColor: `accent2`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `E97132`,
              fill: `E97132`,
              themeFill: `accent2`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `F2AA84`,
                themeColor: `accent2`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 4 Accent 3": {
      styleId: `ListTable4-Accent3`,
      name: `List Table 4 Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `47D45A`,
            themeColor: `accent3`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `196B24`,
              fill: `196B24`,
              themeFill: `accent3`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `47D45A`,
                themeColor: `accent3`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 4 Accent 4": {
      styleId: `ListTable4-Accent4`,
      name: `List Table 4 Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `61CBF4`,
            themeColor: `accent4`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `0F9ED5`,
              fill: `0F9ED5`,
              themeFill: `accent4`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `61CBF4`,
                themeColor: `accent4`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 4 Accent 5": {
      styleId: `ListTable4-Accent5`,
      name: `List Table 4 Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `D86ECC`,
            themeColor: `accent5`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `A02B93`,
              fill: `A02B93`,
              themeFill: `accent5`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `D86ECC`,
                themeColor: `accent5`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 4 Accent 6": {
      styleId: `ListTable4-Accent6`,
      name: `List Table 4 Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `49`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          left: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          right: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
          insideH: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `8ED973`,
            themeColor: `accent6`,
            themeTint: `99`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: {
            bold: !0,
            color: { val: `FFFFFF`, themeColor: `background1` },
          },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
              insideH: { val: `nil` },
            },
            shading: {
              val: `clear`,
              color: `4EA72E`,
              fill: `4EA72E`,
              themeFill: `accent6`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `8ED973`,
                themeColor: `accent6`,
                themeTint: `99`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
  },
  Ct = {
    "List Table 5 Dark Accent 2": {
      styleId: `ListTable5Dark-Accent2`,
      name: `List Table 5 Dark Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `E97132`,
          fill: `E97132`,
          themeFill: `accent2`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 5 Dark Accent 3": {
      styleId: `ListTable5Dark-Accent3`,
      name: `List Table 5 Dark Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `196B24`,
          fill: `196B24`,
          themeFill: `accent3`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 5 Dark Accent 4": {
      styleId: `ListTable5Dark-Accent4`,
      name: `List Table 5 Dark Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `0F9ED5`,
          fill: `0F9ED5`,
          themeFill: `accent4`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 5 Dark Accent 5": {
      styleId: `ListTable5Dark-Accent5`,
      name: `List Table 5 Dark Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `A02B93`,
          fill: `A02B93`,
          themeFill: `accent5`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 5 Dark Accent 6": {
      styleId: `ListTable5Dark-Accent6`,
      name: `List Table 5 Dark Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `50`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: { color: { val: `FFFFFF`, themeColor: `background1` } },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          left: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          bottom: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          right: {
            val: `single`,
            sz: `24`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
        },
      },
      tcPr: {
        shading: {
          val: `clear`,
          color: `4EA72E`,
          fill: `4EA72E`,
          themeFill: `accent6`,
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `18`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `firstCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band2Vert`,
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `FFFFFF`,
                themeColor: `background1`,
              },
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        {
          type: `seCell`,
          tcPr: { borders: { top: { val: `nil` }, left: { val: `nil` } } },
        },
        {
          type: `swCell`,
          tcPr: { borders: { top: { val: `nil` }, right: { val: `nil` } } },
        },
      ],
    },
    "List Table 6 Colorful Accent 2": {
      styleId: `ListTable6Colorful-Accent2`,
      name: `List Table 6 Colorful Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent2`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `E97132`,
            themeColor: `accent2`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 6 Colorful Accent 3": {
      styleId: `ListTable6Colorful-Accent3`,
      name: `List Table 6 Colorful Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent3`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `196B24`,
            themeColor: `accent3`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 6 Colorful Accent 4": {
      styleId: `ListTable6Colorful-Accent4`,
      name: `List Table 6 Colorful Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent4`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `0F9ED5`,
            themeColor: `accent4`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 6 Colorful Accent 5": {
      styleId: `ListTable6Colorful-Accent5`,
      name: `List Table 6 Colorful Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent5`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `A02B93`,
            themeColor: `accent5`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 6 Colorful Accent 6": {
      styleId: `ListTable6Colorful-Accent6`,
      name: `List Table 6 Colorful Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `51`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent6`, themeShade: `BF` },
      },
      tblPr: {
        rowBandSize: `1`,
        colBandSize: `1`,
        borders: {
          top: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
          bottom: {
            val: `single`,
            sz: `4`,
            space: `0`,
            color: `4EA72E`,
            themeColor: `accent6`,
          },
        },
      },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { bold: !0 },
          tcPr: {
            borders: {
              top: {
                val: `double`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
          },
        },
        { type: `firstCol`, rPr: { bold: !0 } },
        { type: `lastCol`, rPr: { bold: !0 } },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
      ],
    },
    "List Table 7 Colorful Accent 2": {
      styleId: `ListTable7Colorful-Accent2`,
      name: `List Table 7 Colorful Accent 2`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent2`, themeShade: `BF` },
      },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `E97132`,
                themeColor: `accent2`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `FBE3D6`,
              fill: `FBE3D6`,
              themeFill: `accent2`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "List Table 7 Colorful Accent 3": {
      styleId: `ListTable7Colorful-Accent3`,
      name: `List Table 7 Colorful Accent 3`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent3`, themeShade: `BF` },
      },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `196B24`,
                themeColor: `accent3`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `C2F1C8`,
              fill: `C2F1C8`,
              themeFill: `accent3`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "List Table 7 Colorful Accent 4": {
      styleId: `ListTable7Colorful-Accent4`,
      name: `List Table 7 Colorful Accent 4`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent4`, themeShade: `BF` },
      },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `0F9ED5`,
                themeColor: `accent4`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `CAEEFB`,
              fill: `CAEEFB`,
              themeFill: `accent4`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "List Table 7 Colorful Accent 5": {
      styleId: `ListTable7Colorful-Accent5`,
      name: `List Table 7 Colorful Accent 5`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent5`, themeShade: `BF` },
      },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `A02B93`,
                themeColor: `accent5`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `F2CFEE`,
              fill: `F2CFEE`,
              themeFill: `accent5`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
    "List Table 7 Colorful Accent 6": {
      styleId: `ListTable7Colorful-Accent6`,
      name: `List Table 7 Colorful Accent 6`,
      basedOn: `TableNormal`,
      uiPriority: `52`,
      pPr: { spacing: { after: `0`, line: `240`, lineRule: `auto` } },
      rPr: {
        color: { val: `0F4761`, themeColor: `accent6`, themeShade: `BF` },
      },
      tblPr: { rowBandSize: `1`, colBandSize: `1` },
      tblStylePr: [
        {
          type: `firstRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              bottom: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastRow`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              top: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `firstCol`,
          pPr: { alignment: `right` },
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              right: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `lastCol`,
          rPr: { italic: !0 },
          tcPr: {
            borders: {
              left: {
                val: `single`,
                sz: `4`,
                space: `0`,
                color: `4EA72E`,
                themeColor: `accent6`,
              },
            },
            shading: {
              val: `clear`,
              color: `FFFFFF`,
              fill: `FFFFFF`,
              themeFill: `background1`,
            },
          },
        },
        {
          type: `band1Vert`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        {
          type: `band1Horz`,
          tcPr: {
            shading: {
              val: `clear`,
              color: `D9F2D0`,
              fill: `D9F2D0`,
              themeFill: `accent6`,
              themeFillTint: `33`,
            },
          },
        },
        { type: `neCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `nwCell`, tcPr: { borders: { right: { val: `nil` } } } },
        { type: `seCell`, tcPr: { borders: { left: { val: `nil` } } } },
        { type: `swCell`, tcPr: { borders: { right: { val: `nil` } } } },
      ],
    },
  },
  wt =
    `Normal Table.Table Grid.Grid Table Light.Plain Table 1.Plain Table 2.Plain Table 3.Plain Table 4.Plain Table 5.Grid Table 1 Light.Grid Table 1 Light Accent 1.Grid Table 1 Light Accent 2.Grid Table 1 Light Accent 3.Grid Table 1 Light Accent 4.Grid Table 1 Light Accent 5.Grid Table 2.Grid Table 3.Grid Table 4.Grid Table 5 Dark.Grid Table 6 Colorful.Grid Table 7 Colorful.List Table 1 Light.List Table 2.List Table 3.List Table 4.List Table 5 Dark.List Table 6 Colorful.List Table 7 Colorful.List Table 7 Colorful Accent 1.List Table 6 Colorful Accent 1.List Table 5 Dark Accent 1.List Table 4 Accent 1.List Table 3 Accent 1.List Table 2 Accent 1.List Table 1 Light Accent 1.Grid Table 7 Colorful Accent 1.Grid Table 6 Colorful Accent 1.Grid Table 5 Dark Accent 1.Grid Table 4 Accent 1.Grid Table 3 Accent 1.Grid Table 1 Light Accent 6.Grid Table 2 Accent 1.Grid Table 2 Accent 2.Grid Table 2 Accent 3.Grid Table 2 Accent 4.Grid Table 2 Accent 5.Grid Table 2 Accent 6.Grid Table 3 Accent 2.Grid Table 3 Accent 3.Grid Table 3 Accent 4.Grid Table 3 Accent 5.Grid Table 3 Accent 6.Grid Table 4 Accent 2.Grid Table 4 Accent 3.Grid Table 4 Accent 4.Grid Table 4 Accent 5.Grid Table 4 Accent 6.Grid Table 5 Dark Accent 2.Grid Table 5 Dark Accent 3.Grid Table 5 Dark Accent 4.Grid Table 5 Dark Accent 5.Grid Table 5 Dark Accent 6.Grid Table 6 Colorful Accent 2.Grid Table 6 Colorful Accent 3.Grid Table 6 Colorful Accent 4.Grid Table 6 Colorful Accent 5.Grid Table 6 Colorful Accent 6.Grid Table 7 Colorful Accent 2.Grid Table 7 Colorful Accent 3.Grid Table 7 Colorful Accent 4.Grid Table 7 Colorful Accent 5.Grid Table 7 Colorful Accent 6.List Table 1 Light Accent 2.List Table 1 Light Accent 3.List Table 1 Light Accent 4.List Table 1 Light Accent 5.List Table 1 Light Accent 6.List Table 2 Accent 2.List Table 2 Accent 3.List Table 2 Accent 4.List Table 2 Accent 5.List Table 2 Accent 6.List Table 3 Accent 2.List Table 3 Accent 3.List Table 3 Accent 4.List Table 3 Accent 5.List Table 3 Accent 6.List Table 4 Accent 2.List Table 4 Accent 3.List Table 4 Accent 4.List Table 4 Accent 5.List Table 4 Accent 6.List Table 5 Dark Accent 2.List Table 5 Dark Accent 3.List Table 5 Dark Accent 4.List Table 5 Dark Accent 5.List Table 5 Dark Accent 6.List Table 6 Colorful Accent 2.List Table 6 Colorful Accent 3.List Table 6 Colorful Accent 4.List Table 6 Colorful Accent 5.List Table 6 Colorful Accent 6.List Table 7 Colorful Accent 2.List Table 7 Colorful Accent 3.List Table 7 Colorful Accent 4.List Table 7 Colorful Accent 5.List Table 7 Colorful Accent 6`.split(
      `.`,
    ),
  z = { ...yt, ...bt, ...xt, ...St, ...Ct },
  Tt = {
    TableNormal: `Normal Table`,
    TableGrid: `Table Grid`,
    TableGridLight: `Grid Table Light`,
    PlainTable1: `Plain Table 1`,
    PlainTable2: `Plain Table 2`,
    PlainTable3: `Plain Table 3`,
    PlainTable4: `Plain Table 4`,
    PlainTable5: `Plain Table 5`,
    GridTable1Light: `Grid Table 1 Light`,
    "GridTable1Light-Accent1": `Grid Table 1 Light Accent 1`,
    "GridTable1Light-Accent2": `Grid Table 1 Light Accent 2`,
    "GridTable1Light-Accent3": `Grid Table 1 Light Accent 3`,
    "GridTable1Light-Accent4": `Grid Table 1 Light Accent 4`,
    "GridTable1Light-Accent5": `Grid Table 1 Light Accent 5`,
    GridTable2: `Grid Table 2`,
    GridTable3: `Grid Table 3`,
    GridTable4: `Grid Table 4`,
    GridTable5Dark: `Grid Table 5 Dark`,
    GridTable6Colorful: `Grid Table 6 Colorful`,
    GridTable7Colorful: `Grid Table 7 Colorful`,
    ListTable1Light: `List Table 1 Light`,
    ListTable2: `List Table 2`,
    ListTable3: `List Table 3`,
    ListTable4: `List Table 4`,
    ListTable5Dark: `List Table 5 Dark`,
    ListTable6Colorful: `List Table 6 Colorful`,
    ListTable7Colorful: `List Table 7 Colorful`,
    "ListTable7Colorful-Accent1": `List Table 7 Colorful Accent 1`,
    "ListTable6Colorful-Accent1": `List Table 6 Colorful Accent 1`,
    "ListTable5Dark-Accent1": `List Table 5 Dark Accent 1`,
    "ListTable4-Accent1": `List Table 4 Accent 1`,
    "ListTable3-Accent1": `List Table 3 Accent 1`,
    "ListTable2-Accent1": `List Table 2 Accent 1`,
    "ListTable1Light-Accent1": `List Table 1 Light Accent 1`,
    "GridTable7Colorful-Accent1": `Grid Table 7 Colorful Accent 1`,
    "GridTable6Colorful-Accent1": `Grid Table 6 Colorful Accent 1`,
    "GridTable5Dark-Accent1": `Grid Table 5 Dark Accent 1`,
    "GridTable4-Accent1": `Grid Table 4 Accent 1`,
    "GridTable3-Accent1": `Grid Table 3 Accent 1`,
    "GridTable1Light-Accent6": `Grid Table 1 Light Accent 6`,
    "GridTable2-Accent1": `Grid Table 2 Accent 1`,
    "GridTable2-Accent2": `Grid Table 2 Accent 2`,
    "GridTable2-Accent3": `Grid Table 2 Accent 3`,
    "GridTable2-Accent4": `Grid Table 2 Accent 4`,
    "GridTable2-Accent5": `Grid Table 2 Accent 5`,
    "GridTable2-Accent6": `Grid Table 2 Accent 6`,
    "GridTable3-Accent2": `Grid Table 3 Accent 2`,
    "GridTable3-Accent3": `Grid Table 3 Accent 3`,
    "GridTable3-Accent4": `Grid Table 3 Accent 4`,
    "GridTable3-Accent5": `Grid Table 3 Accent 5`,
    "GridTable3-Accent6": `Grid Table 3 Accent 6`,
    "GridTable4-Accent2": `Grid Table 4 Accent 2`,
    "GridTable4-Accent3": `Grid Table 4 Accent 3`,
    "GridTable4-Accent4": `Grid Table 4 Accent 4`,
    "GridTable4-Accent5": `Grid Table 4 Accent 5`,
    "GridTable4-Accent6": `Grid Table 4 Accent 6`,
    "GridTable5Dark-Accent2": `Grid Table 5 Dark Accent 2`,
    "GridTable5Dark-Accent3": `Grid Table 5 Dark Accent 3`,
    "GridTable5Dark-Accent4": `Grid Table 5 Dark Accent 4`,
    "GridTable5Dark-Accent5": `Grid Table 5 Dark Accent 5`,
    "GridTable5Dark-Accent6": `Grid Table 5 Dark Accent 6`,
    "GridTable6Colorful-Accent2": `Grid Table 6 Colorful Accent 2`,
    "GridTable6Colorful-Accent3": `Grid Table 6 Colorful Accent 3`,
    "GridTable6Colorful-Accent4": `Grid Table 6 Colorful Accent 4`,
    "GridTable6Colorful-Accent5": `Grid Table 6 Colorful Accent 5`,
    "GridTable6Colorful-Accent6": `Grid Table 6 Colorful Accent 6`,
    "GridTable7Colorful-Accent2": `Grid Table 7 Colorful Accent 2`,
    "GridTable7Colorful-Accent3": `Grid Table 7 Colorful Accent 3`,
    "GridTable7Colorful-Accent4": `Grid Table 7 Colorful Accent 4`,
    "GridTable7Colorful-Accent5": `Grid Table 7 Colorful Accent 5`,
    "GridTable7Colorful-Accent6": `Grid Table 7 Colorful Accent 6`,
    "ListTable1Light-Accent2": `List Table 1 Light Accent 2`,
    "ListTable1Light-Accent3": `List Table 1 Light Accent 3`,
    "ListTable1Light-Accent4": `List Table 1 Light Accent 4`,
    "ListTable1Light-Accent5": `List Table 1 Light Accent 5`,
    "ListTable1Light-Accent6": `List Table 1 Light Accent 6`,
    "ListTable2-Accent2": `List Table 2 Accent 2`,
    "ListTable2-Accent3": `List Table 2 Accent 3`,
    "ListTable2-Accent4": `List Table 2 Accent 4`,
    "ListTable2-Accent5": `List Table 2 Accent 5`,
    "ListTable2-Accent6": `List Table 2 Accent 6`,
    "ListTable3-Accent2": `List Table 3 Accent 2`,
    "ListTable3-Accent3": `List Table 3 Accent 3`,
    "ListTable3-Accent4": `List Table 3 Accent 4`,
    "ListTable3-Accent5": `List Table 3 Accent 5`,
    "ListTable3-Accent6": `List Table 3 Accent 6`,
    "ListTable4-Accent2": `List Table 4 Accent 2`,
    "ListTable4-Accent3": `List Table 4 Accent 3`,
    "ListTable4-Accent4": `List Table 4 Accent 4`,
    "ListTable4-Accent5": `List Table 4 Accent 5`,
    "ListTable4-Accent6": `List Table 4 Accent 6`,
    "ListTable5Dark-Accent2": `List Table 5 Dark Accent 2`,
    "ListTable5Dark-Accent3": `List Table 5 Dark Accent 3`,
    "ListTable5Dark-Accent4": `List Table 5 Dark Accent 4`,
    "ListTable5Dark-Accent5": `List Table 5 Dark Accent 5`,
    "ListTable5Dark-Accent6": `List Table 5 Dark Accent 6`,
    "ListTable6Colorful-Accent2": `List Table 6 Colorful Accent 2`,
    "ListTable6Colorful-Accent3": `List Table 6 Colorful Accent 3`,
    "ListTable6Colorful-Accent4": `List Table 6 Colorful Accent 4`,
    "ListTable6Colorful-Accent5": `List Table 6 Colorful Accent 5`,
    "ListTable6Colorful-Accent6": `List Table 6 Colorful Accent 6`,
    "ListTable7Colorful-Accent2": `List Table 7 Colorful Accent 2`,
    "ListTable7Colorful-Accent3": `List Table 7 Colorful Accent 3`,
    "ListTable7Colorful-Accent4": `List Table 7 Colorful Accent 4`,
    "ListTable7Colorful-Accent5": `List Table 7 Colorful Accent 5`,
    "ListTable7Colorful-Accent6": `List Table 7 Colorful Accent 6`,
  },
  Et = { tableStyleLight1: `TableStyleLight1` },
  Dt = {
    TableStyleLight1: Et.tableStyleLight1,
    "Table Style Light 1": Et.tableStyleLight1,
  },
  B = { color: `#111111`, width: 0.35, style: `solid` },
  Ot = { left: 7.2, right: 7.2, top: 2.4, bottom: 2.4 };
function kt(e) {
  if (e) return Dt[e];
}
function At(e) {
  if (e) return Mt(e) ? e : Nt(e) ? Tt[e] : void 0;
}
function jt() {
  return wt.map((e) => Pt(z[e]));
}
function Mt(e) {
  return Object.prototype.hasOwnProperty.call(z, e);
}
function Nt(e) {
  return Object.prototype.hasOwnProperty.call(Tt, e);
}
function Pt(e) {
  return {
    id: e.styleId,
    name: e.name,
    basedOn: e.basedOn,
    wholeTable: Lt(e),
    conditionalStyles: (e.tblStylePr ?? []).flatMap((e) => {
      let t = It(e.type),
        n = Lt(e);
      return t === void 0 || n === void 0 ? [] : [{ condition: t, style: n }];
    }),
  };
}
function Ft(e) {
  return z[e].styleId;
}
function It(e) {
  switch (e) {
    case `wholeTable`:
      return w.CONDITION_WHOLE_TABLE;
    case `firstRow`:
      return w.CONDITION_FIRST_ROW;
    case `lastRow`:
      return w.CONDITION_LAST_ROW;
    case `firstCol`:
      return w.CONDITION_FIRST_COLUMN;
    case `lastCol`:
      return w.CONDITION_LAST_COLUMN;
    case `band1Horz`:
      return w.CONDITION_BANDED_ROW_ODD;
    case `band2Horz`:
      return w.CONDITION_BANDED_ROW_EVEN;
    case `band1Vert`:
      return w.CONDITION_BANDED_COLUMN_ODD;
    case `band2Vert`:
      return w.CONDITION_BANDED_COLUMN_EVEN;
    case `nwCell`:
      return w.CONDITION_TOP_LEFT_CELL;
    case `neCell`:
      return w.CONDITION_TOP_RIGHT_CELL;
    case `swCell`:
      return w.CONDITION_BOTTOM_LEFT_CELL;
    case `seCell`:
      return w.CONDITION_BOTTOM_RIGHT_CELL;
    default:
      return;
  }
}
function Lt(e) {
  let t = Rt(e),
    n = zt(e),
    r = Bt(e),
    i = Qt(e.pPr?.spacing?.after);
  if (t !== void 0 || n !== void 0 || r !== void 0 || i !== void 0)
    return { tableProperties: t, cellStyle: n, textStyle: r, spaceAfter: i };
}
function Rt(e) {
  let t = Ut(e.tblPr?.shading),
    n = Vt(e.tblPr?.alignment),
    r = Kt(e.tblPr?.borders),
    i = Zt(e.tblPr?.cellMargins);
  if (t !== void 0 || n !== void 0 || r !== void 0 || i !== void 0)
    return { fill: t, alignment: n, borders: r, cellMargins: i, effects: [] };
}
function zt(e) {
  let t = Ut(e.tcPr?.shading),
    n = U(e.tcPr?.margins?.left),
    r = U(e.tcPr?.margins?.right),
    i = U(e.tcPr?.margins?.top),
    a = U(e.tcPr?.margins?.bottom),
    o = Gt(e.tcPr?.borders),
    s = qt(e.tcPr?.borders),
    c = e.tcPr?.verticalAlignment,
    l = e.tcPr?.textDirection;
  if (
    t !== void 0 ||
    o !== void 0 ||
    s !== void 0 ||
    n !== void 0 ||
    r !== void 0 ||
    i !== void 0 ||
    a !== void 0 ||
    c !== void 0 ||
    l !== void 0
  )
    return {
      fill: t,
      lines: o,
      borders: s,
      marginLeft: n,
      marginRight: r,
      marginTop: i,
      marginBottom: a,
      anchor: c,
      textDirection: l,
    };
}
function Bt(e) {
  let t = e.rPr,
    n = Wt(t?.color),
    r = Ht(e.pPr?.alignment);
  if (n !== void 0 || r !== void 0 || t?.bold === !0 || t?.italic === !0)
    return { bold: t?.bold, italic: t?.italic, fill: n, alignment: r };
}
function Vt(e) {
  switch (e) {
    case `left`:
      return S.ALIGNMENT_TYPE_LEFT;
    case `center`:
      return S.ALIGNMENT_TYPE_CENTER;
    case `right`:
      return S.ALIGNMENT_TYPE_RIGHT;
    default:
      return;
  }
}
function Ht(e) {
  switch (e) {
    case `left`:
      return S.ALIGNMENT_TYPE_LEFT;
    case `center`:
      return S.ALIGNMENT_TYPE_CENTER;
    case `right`:
      return S.ALIGNMENT_TYPE_RIGHT;
    default:
      return;
  }
}
function Ut(e) {
  let t = $t(e);
  return t ? new g({ type: `solid`, color: t }).toProto() : void 0;
}
function Wt(e) {
  let t = tn(e);
  return t ? new g({ type: `solid`, color: t }).toProto() : void 0;
}
function Gt(e) {
  if (!e) return;
  let t = {
    top: H(e.top),
    right: H(e.right),
    bottom: H(e.bottom),
    left: H(e.left),
    diagonalDown: H(e.tl2br),
    diagonalUp: H(e.tr2bl),
  };
  if (
    t.top !== void 0 ||
    t.right !== void 0 ||
    t.bottom !== void 0 ||
    t.left !== void 0 ||
    t.diagonalDown !== void 0 ||
    t.diagonalUp !== void 0
  )
    return t;
}
function Kt(e) {
  if (!e) return;
  let t = {
    top: V(e.top),
    right: V(e.right),
    bottom: V(e.bottom),
    left: V(e.left),
    insideHorizontal: V(e.insideH),
    insideVertical: V(e.insideV),
  };
  return Jt(t) ? t : void 0;
}
function qt(e) {
  if (!e) return;
  let t = {
    top: V(e.top),
    right: V(e.right),
    bottom: V(e.bottom),
    left: V(e.left),
    diagonalDown: V(e.tl2br),
    diagonalUp: V(e.tr2bl),
  };
  return Yt(t) ? t : void 0;
}
function Jt(e) {
  return (
    e.top !== void 0 ||
    e.right !== void 0 ||
    e.bottom !== void 0 ||
    e.left !== void 0 ||
    e.insideHorizontal !== void 0 ||
    e.insideVertical !== void 0
  );
}
function Yt(e) {
  return (
    e.top !== void 0 ||
    e.right !== void 0 ||
    e.bottom !== void 0 ||
    e.left !== void 0 ||
    e.diagonalDown !== void 0 ||
    e.diagonalUp !== void 0
  );
}
function V(e) {
  if (!e) return;
  if (e.val === `nil`) return { none: !0 };
  let t = H(e);
  return t ? { line: t } : void 0;
}
function H(e) {
  if (!e || e.val === `nil`) return;
  let t = en(e);
  return ce({ color: t, width: Xt(e), style: `solid` })?.toProto();
}
function Xt(e) {
  let t = Number(e.sz);
  return !Number.isFinite(t) || t <= 0 ? 1 : t / 6;
}
function Zt(e) {
  if (!e) return;
  let t = {
    left: U(e.left),
    right: U(e.right),
    top: U(e.top),
    bottom: U(e.bottom),
  };
  if (
    t.left !== void 0 ||
    t.right !== void 0 ||
    t.top !== void 0 ||
    t.bottom !== void 0
  )
    return t;
}
function U(e) {
  if (e && e.type === `dxa`) return Qt(e.w);
}
function Qt(e) {
  if (e === void 0) return;
  let t = Number(e);
  return Number.isFinite(t) ? Math.round(t * 635) : void 0;
}
function $t(e) {
  if (e && e.val !== `nil`)
    return tn({
      val: e.val,
      color: e.fill,
      themeColor: e.themeFill,
      themeTint: e.themeFillTint,
      themeShade: e.themeFillShade,
    });
}
function en(e) {
  if (e.val !== `nil`)
    return tn({
      color: e.color,
      themeColor: e.themeColor,
      themeTint: e.themeTint,
      themeShade: e.themeShade,
    });
}
function tn(e) {
  if (!e || e.val === `nil`) return;
  let t = nn(e.themeColor),
    n = rn(e),
    r = e.color ?? e.val;
  return t
    ? {
        type: `proto`,
        proto: {
          type: y.COLOR_TYPE_SCHEME,
          value: t,
          transform: n,
          lastColor: r,
        },
      }
    : r
      ? `#${r}`
      : void 0;
}
function nn(e) {
  switch (e) {
    case `accent1`:
      return `accent1`;
    case `accent2`:
      return `accent2`;
    case `accent3`:
      return `accent3`;
    case `accent4`:
      return `accent4`;
    case `accent5`:
      return `accent5`;
    case `accent6`:
      return `accent6`;
    case `background1`:
      return `bg1`;
    case `background2`:
      return `bg2`;
    case `text1`:
      return `tx1`;
    case `text2`:
      return `tx2`;
    default:
      return;
  }
}
function rn(e) {
  if (e.themeTint !== void 0) {
    let t = Number.parseInt(e.themeTint, 16) / 255;
    return { lumMod: Math.round(t * 1e5), lumOff: Math.round((1 - t) * 1e5) };
  }
  if (e.themeShade !== void 0) {
    let t = Number.parseInt(e.themeShade, 16) / 255;
    return { lumMod: Math.round(t * 1e5) };
  }
}
function an(e, t) {
  t === `TableStyleLight1` && on(e);
}
function on(e) {
  if (e.rowCount === 0 || e.columnCount === 0) return;
  let t = e.styleOptions,
    n = e.cells.block({
      row: 0,
      column: 0,
      rowCount: e.rowCount,
      columnCount: e.columnCount,
    });
  (n.forEachCell((e) => {
    e.margins = Ot;
  }),
    (n.borders = { top: B, bottom: B, insideHorizontal: B }),
    (n.textStyle.color = `#111111`),
    sn(e, t),
    cn(e, t),
    ln(e, t),
    un(e, t),
    dn(e, t));
}
function sn(e, t) {
  if (!t.headerRow) return;
  let n = e.cells.block({
    row: 0,
    column: 0,
    rowCount: 1,
    columnCount: e.columnCount,
  });
  ((n.textStyle.bold = !0), (n.borders = { bottom: B }));
}
function cn(e, t) {
  if (!t.totalRow) return;
  let n = e.cells.block({
    row: e.rowCount - 1,
    column: 0,
    rowCount: 1,
    columnCount: e.columnCount,
  });
  ((n.textStyle.bold = !0), (n.borders = { top: B }));
}
function ln(e, t) {
  (t.firstColumn &&
    (e.cells.block({
      row: 0,
      column: 0,
      rowCount: e.rowCount,
      columnCount: 1,
    }).textStyle.bold = !0),
    t.lastColumn &&
      (e.cells.block({
        row: 0,
        column: e.columnCount - 1,
        rowCount: e.rowCount,
        columnCount: 1,
      }).textStyle.bold = !0));
}
function un(e, t) {
  if (!t.bandedRows) return;
  let n = +!!t.headerRow,
    r = t.totalRow ? e.rowCount - 2 : e.rowCount - 1;
  for (let t = n; t <= r; t += 1)
    (t - n) % 2 == 0 &&
      (e.cells.block({
        row: t,
        column: 0,
        rowCount: 1,
        columnCount: e.columnCount,
      }).fill = `#D9D9D9`);
}
function dn(e, t) {
  if (!t.bandedColumns) return;
  let n = +!!t.firstColumn,
    r = t.lastColumn ? e.columnCount - 2 : e.columnCount - 1;
  for (let t = n; t <= r; t += 1)
    (t - n) % 2 == 0 &&
      (e.cells.block({
        row: 0,
        column: t,
        rowCount: e.rowCount,
        columnCount: 1,
      }).fill = `#D9D9D9`);
}
function fn(e) {
  if (e !== void 0 && Number.isFinite(e)) return e;
}
function pn(e) {
  if (!(e === void 0 || !Number.isFinite(e) || e <= 0)) return e;
}
function W(e, t = {}) {
  let n = {
    left: fn(e.left),
    top: fn(e.top),
    width: pn(e.width),
    height: pn(e.height),
  };
  return (t.inline && ((n.left = void 0), (n.top = void 0)), n);
}
function mn(e, t, n) {
  let r = hn(t, n);
  if (e || gn(r))
    return {
      type: de.ELEMENT_PLACEMENT_TYPE_INLINE,
      horizontalAlignment: e,
      ...r,
    };
}
function G(e, t, n) {
  if (e?.wrap === `inline`) return mn(e.alignment, e, n);
  let r = t.left !== void 0 || t.top !== void 0,
    i = n?.spaceBefore !== void 0 || n?.spaceAfter !== void 0;
  if (!e?.wrap && !r) return i ? mn(void 0, e, n) : void 0;
  let a = _n(e, n),
    o = vn(e, n);
  return {
    type: de.ELEMENT_PLACEMENT_TYPE_ANCHORED,
    anchorParagraphId: e?.anchorParagraphId,
    horizontalRelativeFrom: e?.horizontalRelativeFrom ?? `page`,
    verticalRelativeFrom: e?.verticalRelativeFrom ?? `page`,
    xOffsetEmu: t.left === void 0 ? void 0 : h(t.left),
    yOffsetEmu: t.top === void 0 ? void 0 : h(t.top),
    horizontalAlignment:
      t.left === void 0
        ? (e?.horizontalAlignment ?? e?.alignment)
        : e?.horizontalAlignment,
    verticalAlignment: e?.verticalAlignment,
    wrap: { type: yn(e?.wrap), side: e?.wrapSide },
    distanceTopEmu: a === void 0 ? void 0 : h(a),
    distanceBottomEmu: o === void 0 ? void 0 : h(o),
    distanceLeftEmu: e?.distanceLeft === void 0 ? void 0 : h(e.distanceLeft),
    distanceRightEmu: e?.distanceRight === void 0 ? void 0 : h(e.distanceRight),
    behindDocument: e?.behindDocument,
    layoutInCell: e?.layoutInCell,
    allowOverlap: e?.allowOverlap,
    relativeHeight: e?.relativeHeight,
    locked: e?.locked,
  };
}
function hn(e, t) {
  let n = _n(e, t),
    r = vn(e, t);
  return {
    distanceTopEmu: n === void 0 ? void 0 : h(n),
    distanceBottomEmu: r === void 0 ? void 0 : h(r),
    distanceLeftEmu: e?.distanceLeft === void 0 ? void 0 : h(e.distanceLeft),
    distanceRightEmu: e?.distanceRight === void 0 ? void 0 : h(e.distanceRight),
  };
}
function gn(e) {
  return (
    e.distanceTopEmu !== void 0 ||
    e.distanceBottomEmu !== void 0 ||
    e.distanceLeftEmu !== void 0 ||
    e.distanceRightEmu !== void 0
  );
}
function _n(e, t) {
  return e?.distanceTop ?? t?.spaceBefore;
}
function vn(e, t) {
  return e?.distanceBottom ?? t?.spaceAfter;
}
function yn(e) {
  return e === `none`
    ? C.ELEMENT_WRAP_TYPE_NONE
    : e === `tight`
      ? C.ELEMENT_WRAP_TYPE_TIGHT
      : e === `through`
        ? C.ELEMENT_WRAP_TYPE_THROUGH
        : e === `topAndBottom`
          ? C.ELEMENT_WRAP_TYPE_TOP_AND_BOTTOM
          : C.ELEMENT_WRAP_TYPE_SQUARE;
}
const bn = {
    headerRow: !1,
    totalRow: !1,
    firstColumn: !1,
    lastColumn: !1,
    bandedRows: !1,
    bandedColumns: !1,
  },
  K = 7.68,
  xn = { left: K, right: K, top: K, bottom: K };
function Sn(e) {
  return Object.fromEntries(Object.entries(e).filter(([, e]) => e !== void 0));
}
function Cn(e) {
  return e
    ? e
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ``) === `tablegrid`
    : !1;
}
var wn = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    add(e) {
      if (Array.isArray(e)) {
        let t = this.#e.add(e);
        return ((t.cellMargins = xn), t);
      }
      let {
          position: t,
          style: n,
          columnWidths: r,
          cellMargins: i,
          keepTogether: a,
          ...o
        } = e,
        s = W({
          left: t?.left,
          top: t?.top,
          width: t?.width,
          height: t?.height,
        }),
        c =
          s.left !== void 0 ||
          s.top !== void 0 ||
          s.width !== void 0 ||
          s.height !== void 0,
        l = {
          ...o,
          left: c ? s.left : void 0,
          top: c ? s.top : void 0,
          width: c ? s.width : void 0,
          height: c ? s.height : void 0,
        },
        u = this.#e.add(l);
      ((u.cellMargins = i ?? xn),
        (u.keepTogether = a),
        (u.placement = G(void 0, s)));
      let d = typeof n == `string` ? { preset: n } : n,
        f = d?.preset;
      if (d) {
        let { preset: e, ...t } = d,
          n = kt(e),
          r = At(e);
        (n ? (u.styleId = n) : r ? (u.styleId = Ft(r)) : e && (u.styleId = e),
          (u.styleOptions = { ...bn, ...Sn(u.styleOptions), ...Sn(t) }));
      }
      Cn(f) &&
        u.rowCount > 0 &&
        u.columnCount > 0 &&
        u.cells
          .block({
            row: 0,
            column: 0,
            rowCount: u.rowCount,
            columnCount: u.columnCount,
          })
          .applyBorders({
            outside: { color: `#000000`, width: 1, style: `solid` },
            inside: { color: `#000000`, width: 1, style: `solid` },
          });
      let p = kt(f);
      return (p && an(u, p), r !== void 0 && (u.columnWidths = r), u);
    }
  },
  Tn = class {
    #e;
    constructor(e) {
      this.#e = e;
    }
    get items() {
      return this.#e.items;
    }
    add(e) {
      let t = En(e),
        n = Dn(e, t),
        r = this.#e.add(n);
      return (
        (r.placement = G(e.style, t, {
          spaceBefore: e.spaceBefore,
          spaceAfter: e.spaceAfter,
        })),
        r
      );
    }
  };
function En(e) {
  let t = e.size,
    n = e.position ?? {};
  return W(
    {
      left: n.left,
      top: n.top,
      width: n.width ?? t?.width,
      height: n.height ?? t?.height,
    },
    { inline: e.style?.wrap === `inline` },
  );
}
function Dn(e, t) {
  let n = {
    alt: e.alt,
    fit: e.fit,
    position: t,
    contentType: e.contentType,
    prompt: e.prompt,
  };
  return `blob` in e
    ? { ...n, blob: On(e.blob), contentType: e.contentType }
    : `path` in e
      ? { ...n, path: e.path }
      : `dataUrl` in e
        ? { ...n, dataUrl: e.dataUrl }
        : { ...n, prompt: e.prompt };
}
function On(e) {
  if (e instanceof ArrayBuffer) return e;
  let t = e.buffer;
  if (
    t instanceof ArrayBuffer &&
    e.byteOffset === 0 &&
    e.byteLength === t.byteLength
  )
    return t;
  let n = new Uint8Array(e.byteLength);
  return (n.set(e), n.buffer);
}
var kn = class {
  #e;
  constructor(e) {
    this.#e = e;
  }
  add(e) {
    let t = An(e),
      n = this.#e.add({
        geometry: e.geometry,
        position: t,
        adjustmentList: e.adjustmentList,
        fill: e.fill,
        line: e.line,
      });
    return (
      e.text !== void 0 && (n.text = e.text),
      (n.placement = G(e.style, t, {
        spaceBefore: e.spaceBefore,
        spaceAfter: e.spaceAfter,
      })),
      n
    );
  }
};
function An(e) {
  let t = e.size,
    n = e.position ?? {},
    r = {
      left: n.left,
      top: n.top,
      width: n.width ?? t?.width,
      height: n.height ?? t?.height,
    };
  return (
    e.style?.wrap === `inline` && ((r.left = void 0), (r.top = void 0)),
    r
  );
}
var jn = class {
  #e;
  constructor(e) {
    this.#e = e;
  }
  add(e) {
    let t = Mn(e),
      n = this.#e.add(e.chartType, {
        ...e.config,
        series: Fn(e.config?.series),
        position: t,
      });
    e.config?.chartLine === void 0 && (n.chartLine.visible = !1);
    let r = n.chart;
    return (
      r && !r.chartSpaceLine.isSet && (r.chartSpaceLine.visible = !1),
      (n.placement = G(e.style, t, {
        spaceBefore: e.spaceBefore,
        spaceAfter: e.spaceAfter,
      })),
      n
    );
  }
};
function Mn(e) {
  let t = e.size,
    n = e.position ?? {};
  return W(
    {
      left: n.left,
      top: n.top,
      width: n.width ?? t?.width,
      height: n.height ?? t?.height,
    },
    { inline: e.style?.wrap === `inline` },
  );
}
const Nn = [
    {
      type: `solid`,
      color: { type: `theme`, value: `accent1`, transform: { lighten: 0.8 } },
    },
    {
      type: `solid`,
      color: { type: `theme`, value: `accent1`, transform: { lighten: 0.6 } },
    },
    {
      type: `solid`,
      color: { type: `theme`, value: `accent1`, transform: { lighten: 0.4 } },
    },
    {
      type: `solid`,
      color: { type: `theme`, value: `accent1`, transform: { darken: 0.1 } },
    },
    {
      type: `solid`,
      color: { type: `theme`, value: `accent1`, transform: { darken: 0.25 } },
    },
    {
      type: `solid`,
      color: { type: `theme`, value: `accent1`, transform: { darken: 0.5 } },
    },
  ],
  Pn = [
    {
      style: `solid`,
      width: 1,
      fill: { type: `solid`, color: { type: `theme`, value: `accent1` } },
    },
    {
      style: `solid`,
      width: 1,
      fill: {
        type: `solid`,
        color: { type: `theme`, value: `accent1`, transform: { darken: 0.1 } },
      },
    },
    {
      style: `solid`,
      width: 1,
      fill: {
        type: `solid`,
        color: { type: `theme`, value: `accent1`, transform: { darken: 0.2 } },
      },
    },
    {
      style: `solid`,
      width: 1,
      fill: {
        type: `solid`,
        color: { type: `theme`, value: `accent1`, transform: { darken: 0.3 } },
      },
    },
    {
      style: `solid`,
      width: 1,
      fill: {
        type: `solid`,
        color: { type: `theme`, value: `accent1`, transform: { darken: 0.4 } },
      },
    },
    {
      style: `solid`,
      width: 1,
      fill: {
        type: `solid`,
        color: { type: `theme`, value: `accent1`, transform: { darken: 0.5 } },
      },
    },
  ];
function Fn(e) {
  if (e)
    return e.map((e, t) =>
      e.fill || e.line || e.stroke
        ? { ...e }
        : { ...e, fill: Nn[t % Nn.length], line: Pn[t % Pn.length] },
    );
}
var In = class extends i {
  constructor(e, t) {
    super(e, t);
  }
  get id() {
    return this.data.id;
  }
  toProto() {
    return super.toProto();
  }
};
function Ln(e, t) {
  let n = e?.alignment ?? t?.alignment;
  return n === void 0 ? t : _({ alignment: n }, t);
}
var Rn = class {
    #e;
    constructor(e = []) {
      this.#e = new oe(e);
    }
    resolveTextStyleByName(e) {
      return this.#e.resolveByName(e)?.textStyle;
    }
    resolveParagraphTextStyle(e, t) {
      let n = this.resolveParagraphStyleDefinition(e.styleId)?.textStyle,
        r = _(e.textStyle, n);
      return _(r, t);
    }
    resolveParagraphStyle(e) {
      let t = this.resolveParagraphStyleDefinition(e.styleId)?.paragraphStyle;
      return se(e.paragraphStyle, t);
    }
    resolveRunTextStyle(e, t, n) {
      let r = this.resolveParagraphStyleDefinition(e.styleId)?.textStyle,
        i = Ln(e.textStyle, r),
        a = _(i, n);
      return _(t.textStyle, a);
    }
    resolveParagraphStyleDefinition(e) {
      return this.#e.resolve(e);
    }
  },
  q = class e {
    #e;
    #t;
    #n = [];
    #r = new Map();
    #i;
    #a;
    #o;
    #s;
    #c;
    #l;
    #u;
    constructor(e) {
      ((this.#u = e.context), (this.#e = this.#d()));
      let { bodyElement: n, remainingElements: r } = this.#v(e.elements ?? []);
      ((this.#i = new R(this.#e, n)), this.#h(this.#i));
      let i = new le(this.#e, []),
        o = new t(this.#e, []),
        s = new a(this.#e, []),
        c = new l(this.#e, []);
      ((this.#c = new kn(i)),
        (this.#s = new Tn(o)),
        (this.#o = new wn(s)),
        (this.#l = new jn(c)),
        (this.#a = new vt(this.#i.paragraphs)));
      for (let e of r) this.#y(e, i, o, s, c);
    }
    get text() {
      return this.#i.text;
    }
    get textElements() {
      return this.#n.map((e) => this.#r.get(e)).filter((e) => e instanceof R);
    }
    getElementById(e) {
      if (e) return this.#r.get(e);
    }
    removeElementById(e) {
      return !e || e === this.#i.id || !this.#r.get(e) ? !1 : (this.#_(e), !0);
    }
    resolveTextBlock(e) {
      let t = te(e);
      if (t) {
        let e = this.getElementById(t.tableId);
        return e instanceof o ? (e.getCellById(t.cellId)?.text ?? null) : null;
      }
      let n = this.getElementById(e);
      return n && (n instanceof R || `text` in n) ? n.text : null;
    }
    set text(e) {
      this.#i.text.set(e);
    }
    get paragraphs() {
      return this.#a;
    }
    startParagraphBlock(e = !1) {
      if (!e && this.#n.length === 1 && this.#n[0] === this.#i.id)
        return this.#a;
      let t = new R(this.#e);
      return (this.#g(t), new vt(t.paragraphs));
    }
    get tables() {
      return this.#o;
    }
    get images() {
      return this.#s;
    }
    get shapes() {
      return this.#c;
    }
    get charts() {
      return this.#l;
    }
    createChildBody(t = []) {
      return new e({ elements: t, context: this.#u });
    }
    addGroup(e) {
      let t = W(
          {
            left: e.position?.left,
            top: e.position?.top,
            width: e.position?.width ?? e.size?.width,
            height: e.position?.height ?? e.size?.height,
          },
          { inline: e.style?.wrap === `inline` },
        ),
        n = new In(this.#e, {
          id: e.id,
          name: e.name ?? ``,
          type: b.ELEMENT_TYPE_GROUP,
          children: e.children,
          bbox: {
            xEmu: t.left === void 0 ? void 0 : h(t.left),
            yEmu: t.top === void 0 ? void 0 : h(t.top),
            widthEmu: t.width === void 0 ? void 0 : h(t.width),
            heightEmu: t.height === void 0 ? void 0 : h(t.height),
          },
        });
      return (
        (n.placement = G(e.style, t, {
          spaceBefore: e.spaceBefore,
          spaceAfter: e.spaceAfter,
        })),
        this.#g(n),
        n
      );
    }
    get textElementId() {
      return this.#i.id;
    }
    toProto() {
      return this.#n
        .map((e) => this.#r.get(e))
        .filter((e) => !!e)
        .map((e) => (e instanceof R, e.toProto()));
    }
    #d() {
      return {
        fontFamilyCache: this.#u.fontFamilyCache,
        stub: () => {},
        getTextStyleByName: (e) => this.#p(e),
        getListPresetProfile: () => `document`,
        onElementMutated: () => this.#u.invalidateLayout(),
        getExistingElementIds: () => this.#u.getExistingElementIds(),
        getResolvedParagraphTextStyle: (e, t) => {
          let n = this.#m().resolveParagraphTextStyle(
            e.toProto(),
            t?.toProto(),
          );
          return n ? new m(n) : void 0;
        },
        getResolvedParagraphStyle: (e) =>
          this.#m().resolveParagraphStyle(e.toProto()),
        getResolvedRunTextStyle: (e, t, n) => {
          let r = this.#m().resolveRunTextStyle(
            e.toProto(),
            t.toProto(),
            n?.toProto(),
          );
          return r ? new m(r) : void 0;
        },
        getSlide: () => this.#f(),
        getImageById: (e) => this.#u.images.getById(e),
        createImageAsset: (e) => this.#u.images.add(e),
        getChartById: (e) => this.#u.charts.getById(e),
        createChartAsset: (e) => this.#u.charts.add(e),
        attachChartAsset: (e) => this.#u.charts.attach(e),
        _register: (e, t) => this.#g(e, t),
        _unregister: (e) => this.#_(e),
      };
    }
    #f() {
      if (this.#t) return this.#t;
      let e = () => [...this.#r.values()],
        t = {
          id: void 0,
          elements: {
            get items() {
              return e();
            },
          },
        };
      return ((this.#t = t), t);
    }
    #p(e) {
      let t = this.#m().resolveTextStyleByName(e);
      if (t) return new m(t);
    }
    #m() {
      return new Rn(this.#u.readTextStyleDefinitions());
    }
    #h(e) {
      (this.#u.registerElementId(e.id),
        this.#r.set(e.id, e),
        (this.#n = [e.id]));
    }
    #g(e, t) {
      let n = e.id;
      if (!n) return;
      (this.#u.registerElementId(n), this.#r.set(n, e));
      let r = this.#n.indexOf(n);
      r >= 0 && this.#n.splice(r, 1);
      let i = this.#n.indexOf(this.#i.id),
        a = i >= 0 ? i + 1 : 0,
        o = t?.index ?? this.#n.length,
        s = Math.max(a, o);
      (this.#n.splice(s, 0, n), this.#u.invalidateLayout());
    }
    #_(e) {
      this.#r.delete(e);
      let t = this.#n.indexOf(e);
      (t >= 0 && this.#n.splice(t, 1), this.#u.invalidateLayout());
    }
    #v(e) {
      let t = e.findIndex(
        (e) =>
          e.type === b.ELEMENT_TYPE_TEXT ||
          e.type === b.ELEMENT_TYPE_TEXT_GROUP,
      );
      return t >= 0
        ? { bodyElement: e[t], remainingElements: e.filter((e, n) => n !== t) }
        : { bodyElement: void 0, remainingElements: e };
    }
    #y(e, t, n, r, i) {
      if (
        e.type === b.ELEMENT_TYPE_TEXT ||
        e.type === b.ELEMENT_TYPE_TEXT_GROUP
      ) {
        let t = new R(this.#e, e);
        this.#g(t);
        return;
      }
      if (e.type === b.ELEMENT_TYPE_TABLE || e.table) {
        r.add({ proto: e });
        return;
      }
      if (
        e.type === b.ELEMENT_TYPE_CHART ||
        e.type === b.ELEMENT_TYPE_CHART_REFERENCE ||
        e.chartReference
      ) {
        i.add({ proto: e });
        return;
      }
      if (
        e.type === b.ELEMENT_TYPE_IMAGE ||
        e.type === b.ELEMENT_TYPE_IMAGE_REFERENCE ||
        e.imageReference
      ) {
        n.add({ proto: e });
        return;
      }
      if (e.type === b.ELEMENT_TYPE_SHAPE || e.shape !== void 0) {
        t.add({ proto: e });
        return;
      }
      (e.type === b.ELEMENT_TYPE_GROUP || (e.children?.length ?? 0) > 0) &&
        this.#g(new In(this.#e, e));
    }
  };
function J(e) {
  if (!e) return;
  let t = e.pageNumbers ? { ...e.pageNumbers } : void 0;
  return {
    ...e,
    pageMargin: e.pageMargin ? { ...e.pageMargin } : void 0,
    pageNumbers: t,
  };
}
function Y(e) {
  if (e) return { ...e, widths: [...(e.widths ?? [])] };
}
function X(e) {
  if (e) return { ...e };
}
function zn(e) {
  let t = e.paragraphs ?? [];
  for (let e of t) {
    let t = e.runs ?? [];
    for (let e of t) if ((e.text ?? ``).length > 0) return !0;
  }
  return !1;
}
function Z(e) {
  for (let t of e)
    if (
      t &&
      ((t.type !== b.ELEMENT_TYPE_TEXT &&
        t.type !== b.ELEMENT_TYPE_TEXT_GROUP) ||
        zn(t))
    )
      return !0;
  return !1;
}
var Bn = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    #a;
    #o;
    #s;
    #c;
    #l;
    #u;
    #d;
    #f;
    #p;
    #m;
    #h;
    #g;
    #_;
    #v;
    constructor(e) {
      let t = e.section;
      ((this.#m = e.context),
        (this.#e = t?.id || e.defaultId),
        (this.#t = t?.breakType ?? E.SECTION_BREAK_TYPE_UNSPECIFIED),
        (this.#n = J(t?.pageSetup)),
        (this.#r = Y(t?.columns)),
        (this.#h = t?.startsWithPageBreak ?? !1),
        (this.#g = t?.pageNumberStart),
        (this.#_ = t?.pageNumberFormat),
        (this.#v = X(t?.documentGrid)),
        (this.#p = t?.differentFirstPage ?? !1),
        (this.#i = new q({
          elements: t?.elements ?? e.fallbackElements ?? [],
          context: e.context,
        })),
        (this.#a = new q({
          elements: t?.header?.elements ?? [],
          context: e.context,
        })),
        (this.#o = new q({
          elements: t?.footer?.elements ?? [],
          context: e.context,
        })),
        (this.#s = new q({
          elements: t?.firstHeader?.elements ?? [],
          context: e.context,
        })),
        (this.#c = new q({
          elements: t?.firstFooter?.elements ?? [],
          context: e.context,
        })),
        (this.#l = !!t?.header),
        (this.#u = !!t?.footer),
        (this.#d = !!t?.firstHeader),
        (this.#f = !!t?.firstFooter));
    }
    get id() {
      return this.#e;
    }
    get breakType() {
      return this.#t;
    }
    set breakType(e) {
      ((this.#t = e), this.#m.invalidateLayout());
    }
    get body() {
      return this.#i;
    }
    get pageSetup() {
      return this.#n ? J(this.#n) : void 0;
    }
    set pageSetup(e) {
      ((this.#n = J(e)), this.#m.invalidateLayout());
    }
    get columns() {
      return this.#r ? Y(this.#r) : void 0;
    }
    set columns(e) {
      ((this.#r = Y(e)), this.#m.invalidateLayout());
    }
    get header() {
      return ((this.#l = !0), this.#a);
    }
    get footer() {
      return ((this.#u = !0), this.#o);
    }
    get firstHeader() {
      return ((this.#d = !0), this.#s);
    }
    get firstFooter() {
      return ((this.#f = !0), this.#c);
    }
    get differentFirstPage() {
      return this.#p;
    }
    set differentFirstPage(e) {
      ((this.#p = e), this.#m.invalidateLayout());
    }
    get startsWithPageBreak() {
      return this.#h;
    }
    set startsWithPageBreak(e) {
      ((this.#h = e), this.#m.invalidateLayout());
    }
    get pageNumberStart() {
      return this.#g;
    }
    set pageNumberStart(e) {
      ((this.#g = e), this.#m.invalidateLayout());
    }
    get pageNumberFormat() {
      return this.#_;
    }
    set pageNumberFormat(e) {
      ((this.#_ = e), this.#m.invalidateLayout());
    }
    get documentGrid() {
      return X(this.#v);
    }
    set documentGrid(e) {
      ((this.#v = X(e)), this.#m.invalidateLayout());
    }
    clearHeader() {
      ((this.#l = !1), this.#m.invalidateLayout());
    }
    clearFooter() {
      ((this.#u = !1), this.#m.invalidateLayout());
    }
    toProto() {
      let e = {
          id: this.#e,
          breakType: this.#t,
          pageSetup: J(this.#n),
          columns: Y(this.#r),
          elements: this.#i.toProto(),
          header: void 0,
          footer: void 0,
          startsWithPageBreak: this.#h,
          pageNumberStart: this.#g,
          pageNumberFormat: this.#_,
          differentFirstPage: this.#p || void 0,
          firstHeader: void 0,
          firstFooter: void 0,
          documentGrid: X(this.#v),
        },
        t = this.#a.toProto();
      this.#l && Z(t) && (e.header = this.#y(t));
      let n = this.#o.toProto();
      this.#u && Z(n) && (e.footer = this.#y(n));
      let r = this.#s.toProto();
      this.#d && Z(r) && (e.firstHeader = this.#y(r));
      let i = this.#c.toProto();
      return (this.#f && Z(i) && (e.firstFooter = this.#y(i)), e);
    }
    #y(e) {
      return { elements: e };
    }
  },
  Vn = class {
    #e = [];
    #t;
    #n;
    constructor(e) {
      this.#n = e.context;
      let t = e.sections ?? [];
      ((this.#e =
        t.length > 0
          ? t.map(
              (e, t) =>
                new Bn({
                  section: e,
                  context: this.#n,
                  defaultId: `doc-section-${t + 1}`,
                }),
            )
          : [
              new Bn({
                fallbackElements: e.fallbackElements ?? [],
                context: this.#n,
                defaultId: `doc-section-1`,
              }),
            ]),
        (this.#t = this.#e.length + 1));
    }
    get items() {
      return [...this.#e];
    }
    get first() {
      return this.#e[0];
    }
    add(e = {}) {
      let t = {
          id: e.id || this.#r(),
          breakType: e.breakType ?? E.SECTION_BREAK_TYPE_UNSPECIFIED,
          pageSetup: e.pageSetup,
          columns: e.columns,
          elements: e.elements ?? [],
          header: e.header,
          footer: e.footer,
          differentFirstPage: e.differentFirstPage,
          firstHeader: e.firstHeader,
          firstFooter: e.firstFooter,
          startsWithPageBreak: e.startsWithPageBreak ?? !1,
          pageNumberStart: e.pageNumberStart,
          pageNumberFormat: e.pageNumberFormat,
        },
        n = new Bn({ section: t, context: this.#n, defaultId: t.id });
      return (this.#e.push(n), this.#n.invalidateLayout(), n);
    }
    toProto() {
      return this.#e.map((e) => e.toProto());
    }
    #r() {
      let e = `doc-section-${this.#t}`;
      return ((this.#t += 1), e);
    }
  };
function Hn(e) {
  return (
    e.numberingFormat === void 0 &&
    e.defaultNoteIds.length === 0 &&
    e.numberingStart === void 0 &&
    e.numberingRestart === void 0 &&
    e.position === void 0
  );
}
var Un = class {
    #e;
    #t;
    constructor(e, t) {
      ((this.#e = O(e ?? { defaultNoteIds: [] })), (this.#t = t));
    }
    get numberingFormat() {
      return this.#e.numberingFormat;
    }
    set numberingFormat(e) {
      ((this.#e.numberingFormat = e), this.#t?.());
    }
    get defaultNoteIds() {
      return [...(this.#e.defaultNoteIds ?? [])];
    }
    set defaultNoteIds(e) {
      ((this.#e.defaultNoteIds = [...e]), this.#t?.());
    }
    get numberingStart() {
      return this.#e.numberingStart;
    }
    set numberingStart(e) {
      ((this.#e.numberingStart = e), this.#t?.());
    }
    get numberingRestart() {
      return this.#e.numberingRestart;
    }
    set numberingRestart(e) {
      ((this.#e.numberingRestart = e), this.#t?.());
    }
    get position() {
      return this.#e.position;
    }
    set position(e) {
      ((this.#e.position = e), this.#t?.());
    }
    replace(e) {
      ((this.#e = O(e ?? { defaultNoteIds: [] })), this.#t?.());
    }
    toProto() {
      return Hn(this.#e) ? void 0 : O(this.#e);
    }
  },
  Wn = class {
    #e;
    #t;
    #n;
    #r;
    #i;
    constructor(e, t = {}) {
      ((this.#e = O(e ?? {})), (this.#i = t.onMutated));
    }
    get defaultTabStop() {
      return this.#e.defaultTabStop;
    }
    set defaultTabStop(e) {
      ((this.#e.defaultTabStop = e), this.#i?.());
    }
    get autoHyphenation() {
      return this.#e.autoHyphenation;
    }
    set autoHyphenation(e) {
      ((this.#e.autoHyphenation = e), this.#i?.());
    }
    get mirrorMargins() {
      return this.#e.mirrorMargins;
    }
    set mirrorMargins(e) {
      ((this.#e.mirrorMargins = e), this.#i?.());
    }
    get displayBackgroundShape() {
      return this.#e.displayBackgroundShape;
    }
    set displayBackgroundShape(e) {
      ((this.#e.displayBackgroundShape = e), this.#i?.());
    }
    get backgroundFill() {
      return (
        (this.#r ||= new g({ type: `proto`, proto: this.#e.backgroundFill })),
        this.#r
      );
    }
    set backgroundFill(e) {
      ((this.#r = e === void 0 ? void 0 : new g(e)),
        (this.#e.backgroundFill = void 0),
        this.#i?.());
    }
    clearBackgroundFill() {
      ((this.#r = void 0), (this.#e.backgroundFill = void 0), this.#i?.());
    }
    resolveRenderBackgroundFill() {
      return this.#r ? this.#r.toProto() : this.#e.backgroundFill;
    }
    get footnoteProperties() {
      return (
        (this.#t ||= new Un(this.#e.footnoteProperties, this.#i)),
        this.#t
      );
    }
    get endnoteProperties() {
      return (
        (this.#n ||= new Un(this.#e.endnoteProperties, this.#i)),
        this.#n
      );
    }
    clearFootnoteProperties() {
      ((this.#t = void 0), (this.#e.footnoteProperties = void 0), this.#i?.());
    }
    clearEndnoteProperties() {
      ((this.#n = void 0), (this.#e.endnoteProperties = void 0), this.#i?.());
    }
    replace(e) {
      ((this.#e = O(e ?? {})),
        (this.#t = void 0),
        (this.#n = void 0),
        (this.#r = void 0),
        this.#i?.());
    }
    toProto() {
      let e = this.#t?.toProto(),
        t = this.#n?.toProto(),
        n = this.#r?.toProto(),
        r = {
          ...O(this.#e),
          footnoteProperties: this.#t ? e : this.#e.footnoteProperties,
          endnoteProperties: this.#n ? t : this.#e.endnoteProperties,
          backgroundFill: this.#r ? n : this.#e.backgroundFill,
        };
      if (
        r.defaultTabStop !== void 0 ||
        r.autoHyphenation !== void 0 ||
        r.mirrorMargins !== void 0 ||
        r.displayBackgroundShape !== void 0 ||
        r.footnoteProperties !== void 0 ||
        r.endnoteProperties !== void 0 ||
        r.backgroundFill !== void 0
      )
        return r;
    }
  };
function Gn(e) {
  if (!e) return;
  let t = O(e);
  return ((t.tabStops = t.tabStops ?? []), t);
}
function Q(e) {
  return {
    ...e,
    wholeTable: e.wholeTable
      ? { ...e.wholeTable, paragraphStyle: Gn(e.wholeTable.paragraphStyle) }
      : void 0,
    conditionalStyles: (e.conditionalStyles ?? []).map((e) => ({
      ...e,
      style: e.style
        ? { ...e.style, paragraphStyle: Gn(e.style.paragraphStyle) }
        : void 0,
    })),
  };
}
var Kn = class {
  #e;
  #t;
  #n;
  constructor(e = [], t = {}) {
    ((this.#n = t.fontFamilyCache), (this.#e = O(e).map(Q)));
    for (let e of this.#e) this.#r(e);
    this.#t = t.onMutated;
  }
  get items() {
    return O(this.#e).map(Q);
  }
  getById(e) {
    if (!e) return;
    let t = this.#e.find((t) => t.id === e);
    return t ? Q(O(t)) : void 0;
  }
  getByName(e) {
    if (!e) return;
    let t = this.#e.find((t) => t.name === e);
    return t ? Q(O(t)) : void 0;
  }
  set(e) {
    let t = Q(O(e));
    this.#r(t);
    let n = this.#e.findIndex((e) => e.id === t.id || e.name === t.name);
    return (n >= 0 ? (this.#e[n] = t) : this.#e.push(t), this.#t?.(), Q(O(t)));
  }
  addOfficeWordDefaults() {
    let e = jt(),
      t = O(this.#e);
    for (let n of e) {
      let e = Q(O(n));
      this.#r(e);
      let r = t.findIndex((t) => t.id === e.id || t.name === e.name);
      r >= 0 ? (t[r] = e) : t.push(e);
    }
    return ((this.#e = t), this.#t?.(), O(e).map(Q));
  }
  delete(e) {
    let t = this.#e.findIndex((t) => t.id === e || t.name === e);
    return t < 0 ? !1 : (this.#e.splice(t, 1), this.#t?.(), !0);
  }
  replace(e) {
    this.#e = O(e).map(Q);
    for (let e of this.#e) this.#r(e);
    this.#t?.();
  }
  toProto() {
    return O(this.#e).map(Q);
  }
  #r(e) {
    this.#n?.addTextStyle(e.wholeTable?.textStyle);
    for (let t of e.conditionalStyles ?? [])
      this.#n?.addTextStyle(t.style?.textStyle);
  }
};
function qn(e) {
  if (!e) return;
  let t = O(e);
  return ((t.tabStops = t.tabStops ?? []), t);
}
function $(e) {
  return { ...e, paragraphStyle: qn(e.paragraphStyle) };
}
var Jn = class {
    #e;
    #t;
    #n;
    constructor(e = [], t = {}) {
      ((this.#n = t.fontFamilyCache), (this.#e = O(e).map($)));
      for (let e of this.#e) this.#n?.addTextStyle(e.textStyle);
      this.#t = t.onMutated;
    }
    get items() {
      return O(this.#e).map($);
    }
    getById(e) {
      if (!e) return;
      let t = this.#e.find((t) => t.id === e);
      return t ? $(O(t)) : void 0;
    }
    getByName(e) {
      if (!e) return;
      let t = this.#e.find((t) => t.name === e);
      return t ? $(O(t)) : void 0;
    }
    set(e) {
      let t = $(O(e));
      this.#n?.addTextStyle(t.textStyle);
      let n = this.#e.findIndex((e) => e.id === t.id || e.name === t.name);
      return (
        n >= 0 ? (this.#e[n] = t) : this.#e.push(t),
        this.#t?.(),
        $(O(t))
      );
    }
    delete(e) {
      let t = this.#e.findIndex((t) => t.id === e || t.name === e);
      return t < 0 ? !1 : (this.#e.splice(t, 1), this.#t?.(), !0);
    }
    replace(e) {
      this.#e = O(e).map($);
      for (let e of this.#e) this.#n?.addTextStyle(e.textStyle);
      this.#t?.();
    }
    toProto() {
      return O(this.#e).map($);
    }
  },
  Yn = class {
    #e;
    #t;
    #n;
    constructor(t, n = {}) {
      ((this.#t = t !== void 0),
        (this.#n = n.onMutated),
        (this.#e = new e(
          {
            stub: () => {},
            queueCollaborativePublish: () => {
              ((this.#t = !0), this.#n?.());
            },
          },
          t,
        )));
    }
    get colorScheme() {
      let e = this.#e.colorScheme;
      return {
        name: e.name,
        themeColors: {
          accent1: e.themeColors.accent1.hex,
          accent2: e.themeColors.accent2.hex,
          accent3: e.themeColors.accent3.hex,
          accent4: e.themeColors.accent4.hex,
          accent5: e.themeColors.accent5.hex,
          accent6: e.themeColors.accent6.hex,
          bg1: e.themeColors.bg1.hex,
          bg2: e.themeColors.bg2.hex,
          tx1: e.themeColors.tx1.hex,
          tx2: e.themeColors.tx2.hex,
          dk1: e.themeColors.dk1.hex,
          lt1: e.themeColors.lt1.hex,
          dk2: e.themeColors.dk2.hex,
          lt2: e.themeColors.lt2.hex,
          hlink: e.themeColors.hlink.hex,
          folHlink: e.themeColors.folHlink.hex,
        },
      };
    }
    set colorScheme(e) {
      ((this.#t = !0), (this.#e.colorScheme = e));
    }
    get hexColorMap() {
      return this.#e.hexColorMap;
    }
    resolveThemeColorHex(e) {
      return this.#e.resolveThemeColorHex(e);
    }
    resolveRenderThemeMap() {
      return ve(this.#e);
    }
    replace(e) {
      ((this.#t = e !== void 0), this.#e.replaceFromProto(e), this.#n?.());
    }
    clear() {
      ((this.#t = !1), this.#e.replaceFromProto(void 0), this.#n?.());
    }
    toProto() {
      return this.#t ? this.#e.toProto() : void 0;
    }
  };
function Xn(e) {
  let t = e.buffer;
  if (
    t instanceof ArrayBuffer &&
    e.byteOffset === 0 &&
    e.byteLength === t.byteLength
  )
    return new Uint8Array(t);
  let n = new Uint8Array(e.byteLength);
  return (n.set(e), n);
}
function Zn(e, t) {
  if (Array.isArray(e)) {
    for (let n of e) Zn(n, t);
    return;
  }
  if (typeof e != `object` || !e) return;
  let n = e;
  if (
    n.type === y.COLOR_TYPE_SCHEME &&
    typeof n.value == `string` &&
    n.lastColor === void 0
  ) {
    let e = t[n.value] ?? Ce[n.value];
    e !== void 0 && (n.lastColor = e.replace(/^#/, ``));
  }
  for (let e of Object.values(n)) Zn(e, t);
}
var Qn = class e {
  #e;
  #t;
  #n;
  #r = new ie();
  #i = new Set();
  #a;
  charts;
  textStyles;
  tableStyleDefinitions;
  fonts;
  settings;
  theme;
  commentContents;
  commentReferences;
  sections;
  numbering;
  comments;
  citations;
  footnotes;
  endnotes;
  revisions;
  constructor(e) {
    let t = e;
    ((this.#e = {
      id: e.id ?? ``,
      name: e.name ?? `Untitled document`,
      widthEmu: e.widthEmu ?? 0,
      heightEmu: e.heightEmu ?? 0,
    }),
      (this.#t = new Le()),
      (this.charts = new c(
        { fontFamilyCache: this.#r, stub: () => {} },
        e.charts ?? [],
      )),
      (this.#n = new r({ stub: () => {} }, e.images ?? [])),
      (this.textStyles = new Jn(e.textStyles ?? [], {
        fontFamilyCache: this.#r,
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.tableStyleDefinitions = new Kn(e.tableStyleDefinitions ?? [], {
        fontFamilyCache: this.#r,
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.fonts = new Be(e.fonts ?? [], {
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.settings = new Wn(e.settings, {
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.theme = new Yn(e.theme, {
        onMutated: () => this.invalidateLayoutCache(),
      })),
      this.#r.addThemeFontScheme(e.theme?.fontScheme),
      (this.commentContents = new Me(e.comments ?? [], {
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.commentReferences = new Ne(e.commentReferences ?? [], {
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.#a = {
        fontFamilyCache: this.#r,
        charts: this.charts,
        images: this.#n,
        getExistingElementIds: () => [...this.#i],
        registerElementId: (e) => {
          e.length > 0 && this.#i.add(e);
        },
        readTextStyleDefinitions: () => this.textStyles.toProto(),
        invalidateLayout: () => this.invalidateLayoutCache(),
      }),
      (this.sections = new Vn({
        sections: e.sections ?? [],
        fallbackElements: e.elements ?? [],
        context: this.#a,
      })),
      (this.numbering = new mt(
        e.numberingDefinitions ?? [],
        e.paragraphNumberings ?? [],
      )));
    let n = this.sections.first.body,
      i = this.sections.first.pageSetup;
    (i?.widthEmu && (this.#e.widthEmu = i.widthEmu),
      i?.heightEmu && (this.#e.heightEmu = i.heightEmu),
      (this.comments = new Pe({
        people: [],
        threads: [],
        documentId: this.#e.id,
        textElementId: n.textElementId,
        resolveTextRange: (e) => e.getTextRange(),
      })),
      (this.citations = new xe(t.contentReferences ?? [])),
      (this.footnotes = new He({
        footnotes: e.footnotes ?? [],
        fontFamilyCache: this.#r,
        documentId: this.#e.id,
        textElementId: n.textElementId,
        resolveTextRange: (e) => e.getTextRange(),
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.endnotes = new ze({
        endnotes: e.endnotes ?? [],
        fontFamilyCache: this.#r,
        documentId: this.#e.id,
        textElementId: n.textElementId,
        resolveTextRange: (e) => e.getTextRange(),
        onMutated: () => this.invalidateLayoutCache(),
      })),
      (this.revisions = new _t(e.reviewMarks ?? [])));
  }
  static create() {
    return new e(je());
  }
  static load(t) {
    return new e(t);
  }
  static fromDocumentBytes(t) {
    return e.load(be.decode(t));
  }
  get id() {
    return this.#e.id;
  }
  get images() {
    return this.#n;
  }
  get fontFamilies() {
    return this.#r.fontFamilies;
  }
  get name() {
    return this.#e.name;
  }
  set name(e) {
    this.#e.name = e ?? ``;
  }
  get body() {
    return this.sections.first.body;
  }
  invalidateLayoutCache() {
    this.#t.reset();
  }
  resolveLayoutPages(e, t) {
    return this.#t.getPages(this.toProto(), e, t);
  }
  get pagePaintContext() {
    return {
      chartsById: new Map(
        this.charts
          .toProto()
          .filter((e) => !!e.id)
          .map((e) => [e.id, e]),
      ),
      pageBackgroundFill:
        this.settings.displayBackgroundShape === !1
          ? void 0
          : this.settings.resolveRenderBackgroundFill(),
      themeMap: this.theme.resolveRenderThemeMap(),
    };
  }
  toProto() {
    let e = this.comments.toProto(),
      t = this.sections.toProto(),
      n = t.flatMap((e) => e.elements ?? []),
      r = this.numbering.toProto(),
      i = t[0]?.pageSetup,
      a = {
        id: this.#e.id,
        name: this.#e.name,
        widthEmu: i?.widthEmu ?? this.#e.widthEmu,
        heightEmu: i?.heightEmu ?? this.#e.heightEmu,
        charts: this.charts.toProto(),
        elements: n,
        images: this.#n.toProto(),
        footnotes: this.footnotes.toProto(),
        comments: this.commentContents.toProto(),
        commentReferences: this.commentReferences.toProto(),
        textStyles: this.textStyles.toProto(),
        reviewMarks: this.revisions.toProto(),
        sections: t,
        numberingDefinitions: r.numberingDefinitions,
        paragraphNumberings: r.paragraphNumberings,
        tableStyleDefinitions: this.tableStyleDefinitions.toProto(),
        endnotes: this.endnotes.toProto(),
        settings: this.settings.toProto(),
        theme: this.theme.toProto(),
        fonts: this.fonts.toProto(),
      };
    return (
      (a.people = e.people),
      (a.threads = e.threads),
      (a.contentReferences = this.citations.toProto()),
      Zn(a, this.theme.hexColorMap),
      a
    );
  }
  toDocumentBytes() {
    return Xn(be.encode(this.toProto()).finish());
  }
  save() {}
  export(e = { format: `layout` }) {
    let t = e.format ?? `layout`;
    if (t === `layout`) return Promise.resolve(ft(this));
    if (t === `pdf`) return pt(this);
    throw Error(`Unsupported document export format: ${t}`);
  }
};
export { Qn as DocumentModel };
//# sourceMappingURL=document-model-5c69a6a854ee.js.map
