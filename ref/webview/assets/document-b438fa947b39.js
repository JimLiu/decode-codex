import { r as e } from "./rolldown-runtime-7467d20d835c.js";
import {
  Ht as t,
  Lt as n,
  V as r,
  Xt as i,
  Yt as a,
  b as o,
  bt as s,
  g as c,
  h as l,
  u,
  v as d,
  wt as f,
} from "./presentation-7b702333b306.js";
import { w as p } from "./spreadsheet-df79eb6d3926.js";
var ee = e({
  Artifact: () => oe,
  ArtifactType: () => re,
  ColumnLayout: () => L,
  Comment: () => S,
  CommentReference: () => w,
  Document: () => g,
  DocumentGrid: () => z,
  DocumentSection: () => Y,
  DocumentSettings: () => O,
  EmbeddedFont: () => A,
  EmbeddedFontType: () => ne,
  Endnote: () => b,
  FontDefinition: () => j,
  Footnote: () => v,
  HeaderFooterContent: () => V,
  NoteProperties: () => E,
  NumberingDefinition: () => G,
  NumberingLevel: () => U,
  PageMargin: () => N,
  PageSetup: () => F,
  ParagraphNumbering: () => q,
  Playground: () => Z,
  SectionBreakType: () => m,
  protobufPackage: () => te,
});
const te = `oaiproto.coworker.docx`;
let ne = (function (e) {
    return (
      (e[(e.EMBEDDED_FONT_TYPE_UNSPECIFIED = 0)] =
        `EMBEDDED_FONT_TYPE_UNSPECIFIED`),
      (e[(e.EMBEDDED_FONT_TYPE_REGULAR = 1)] = `EMBEDDED_FONT_TYPE_REGULAR`),
      (e[(e.EMBEDDED_FONT_TYPE_BOLD = 2)] = `EMBEDDED_FONT_TYPE_BOLD`),
      (e[(e.EMBEDDED_FONT_TYPE_ITALIC = 3)] = `EMBEDDED_FONT_TYPE_ITALIC`),
      (e[(e.EMBEDDED_FONT_TYPE_BOLD_ITALIC = 4)] =
        `EMBEDDED_FONT_TYPE_BOLD_ITALIC`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  m = (function (e) {
    return (
      (e[(e.SECTION_BREAK_TYPE_UNSPECIFIED = 0)] =
        `SECTION_BREAK_TYPE_UNSPECIFIED`),
      (e[(e.SECTION_BREAK_TYPE_CONTINUOUS = 1)] =
        `SECTION_BREAK_TYPE_CONTINUOUS`),
      (e[(e.SECTION_BREAK_TYPE_NEXT_PAGE = 2)] =
        `SECTION_BREAK_TYPE_NEXT_PAGE`),
      (e[(e.SECTION_BREAK_TYPE_EVEN_PAGE = 3)] =
        `SECTION_BREAK_TYPE_EVEN_PAGE`),
      (e[(e.SECTION_BREAK_TYPE_ODD_PAGE = 4)] = `SECTION_BREAK_TYPE_ODD_PAGE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  re = (function (e) {
    return (
      (e[(e.ARTIFACT_TYPE_UNSPECIFIED = 0)] = `ARTIFACT_TYPE_UNSPECIFIED`),
      (e[(e.ARTIFACT_TYPE_DOCUMENT = 1)] = `ARTIFACT_TYPE_DOCUMENT`),
      (e[(e.ARTIFACT_TYPE_PRESENTATION = 2)] = `ARTIFACT_TYPE_PRESENTATION`),
      (e[(e.ARTIFACT_TYPE_WORKBOOK = 3)] = `ARTIFACT_TYPE_WORKBOOK`),
      (e[(e.ARTIFACT_TYPE_PLAYGROUND = 4)] = `ARTIFACT_TYPE_PLAYGROUND`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({});
function h() {
  return {
    id: void 0,
    charts: [],
    name: ``,
    widthEmu: 0,
    heightEmu: 0,
    elements: [],
    images: [],
    footnotes: [],
    comments: [],
    commentReferences: [],
    textStyles: [],
    reviewMarks: [],
    sections: [],
    numberingDefinitions: [],
    paragraphNumberings: [],
    tableStyleDefinitions: [],
    endnotes: [],
    settings: void 0,
    theme: void 0,
    fonts: [],
  };
}
const g = {
  encode(e, a = new i()) {
    e.id !== void 0 && a.uint32(50).string(e.id);
    for (let t of e.charts) r.encode(t, a.uint32(10).fork()).join();
    (e.name !== `` && a.uint32(18).string(e.name),
      e.widthEmu !== 0 && a.uint32(24).int64(e.widthEmu),
      e.heightEmu !== 0 && a.uint32(32).int64(e.heightEmu));
    for (let t of e.elements) u.encode(t, a.uint32(42).fork()).join();
    for (let t of e.images) f.encode(t, a.uint32(58).fork()).join();
    for (let t of e.footnotes) v.encode(t, a.uint32(66).fork()).join();
    for (let t of e.comments) S.encode(t, a.uint32(74).fork()).join();
    for (let t of e.commentReferences) w.encode(t, a.uint32(82).fork()).join();
    for (let n of e.textStyles) t.encode(n, a.uint32(90).fork()).join();
    for (let t of e.reviewMarks) n.encode(t, a.uint32(98).fork()).join();
    for (let t of e.sections) Y.encode(t, a.uint32(106).fork()).join();
    for (let t of e.numberingDefinitions)
      G.encode(t, a.uint32(114).fork()).join();
    for (let t of e.paragraphNumberings)
      q.encode(t, a.uint32(122).fork()).join();
    for (let t of e.tableStyleDefinitions)
      d.encode(t, a.uint32(130).fork()).join();
    for (let t of e.endnotes) b.encode(t, a.uint32(138).fork()).join();
    (e.settings !== void 0 && O.encode(e.settings, a.uint32(146).fork()).join(),
      e.theme !== void 0 && o.encode(e.theme, a.uint32(154).fork()).join());
    for (let t of e.fonts) j.encode(t, a.uint32(162).fork()).join();
    return a;
  },
  decode(e, i) {
    let s = e instanceof a ? e : new a(e),
      c = i === void 0 ? s.len : s.pos + i,
      l = h();
    for (; s.pos < c; ) {
      let e = s.uint32();
      switch (e >>> 3) {
        case 6:
          if (e !== 50) break;
          l.id = s.string();
          continue;
        case 1:
          if (e !== 10) break;
          l.charts.push(r.decode(s, s.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          l.name = s.string();
          continue;
        case 3:
          if (e !== 24) break;
          l.widthEmu = $(s.int64());
          continue;
        case 4:
          if (e !== 32) break;
          l.heightEmu = $(s.int64());
          continue;
        case 5:
          if (e !== 42) break;
          l.elements.push(u.decode(s, s.uint32()));
          continue;
        case 7:
          if (e !== 58) break;
          l.images.push(f.decode(s, s.uint32()));
          continue;
        case 8:
          if (e !== 66) break;
          l.footnotes.push(v.decode(s, s.uint32()));
          continue;
        case 9:
          if (e !== 74) break;
          l.comments.push(S.decode(s, s.uint32()));
          continue;
        case 10:
          if (e !== 82) break;
          l.commentReferences.push(w.decode(s, s.uint32()));
          continue;
        case 11:
          if (e !== 90) break;
          l.textStyles.push(t.decode(s, s.uint32()));
          continue;
        case 12:
          if (e !== 98) break;
          l.reviewMarks.push(n.decode(s, s.uint32()));
          continue;
        case 13:
          if (e !== 106) break;
          l.sections.push(Y.decode(s, s.uint32()));
          continue;
        case 14:
          if (e !== 114) break;
          l.numberingDefinitions.push(G.decode(s, s.uint32()));
          continue;
        case 15:
          if (e !== 122) break;
          l.paragraphNumberings.push(q.decode(s, s.uint32()));
          continue;
        case 16:
          if (e !== 130) break;
          l.tableStyleDefinitions.push(d.decode(s, s.uint32()));
          continue;
        case 17:
          if (e !== 138) break;
          l.endnotes.push(b.decode(s, s.uint32()));
          continue;
        case 18:
          if (e !== 146) break;
          l.settings = O.decode(s, s.uint32());
          continue;
        case 19:
          if (e !== 154) break;
          l.theme = o.decode(s, s.uint32());
          continue;
        case 20:
          if (e !== 162) break;
          l.fonts.push(j.decode(s, s.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      s.skip(e & 7);
    }
    return l;
  },
  create(e) {
    return g.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let i = h();
    return (
      (i.id = e.id ?? void 0),
      (i.charts = e.charts?.map((e) => r.fromPartial(e)) || []),
      (i.name = e.name ?? ``),
      (i.widthEmu = e.widthEmu ?? 0),
      (i.heightEmu = e.heightEmu ?? 0),
      (i.elements = e.elements?.map((e) => u.fromPartial(e)) || []),
      (i.images = e.images?.map((e) => f.fromPartial(e)) || []),
      (i.footnotes = e.footnotes?.map((e) => v.fromPartial(e)) || []),
      (i.comments = e.comments?.map((e) => S.fromPartial(e)) || []),
      (i.commentReferences =
        e.commentReferences?.map((e) => w.fromPartial(e)) || []),
      (i.textStyles = e.textStyles?.map((e) => t.fromPartial(e)) || []),
      (i.reviewMarks = e.reviewMarks?.map((e) => n.fromPartial(e)) || []),
      (i.sections = e.sections?.map((e) => Y.fromPartial(e)) || []),
      (i.numberingDefinitions =
        e.numberingDefinitions?.map((e) => G.fromPartial(e)) || []),
      (i.paragraphNumberings =
        e.paragraphNumberings?.map((e) => q.fromPartial(e)) || []),
      (i.tableStyleDefinitions =
        e.tableStyleDefinitions?.map((e) => d.fromPartial(e)) || []),
      (i.endnotes = e.endnotes?.map((e) => b.fromPartial(e)) || []),
      (i.settings =
        e.settings !== void 0 && e.settings !== null
          ? O.fromPartial(e.settings)
          : void 0),
      (i.theme =
        e.theme !== void 0 && e.theme !== null
          ? o.fromPartial(e.theme)
          : void 0),
      (i.fonts = e.fonts?.map((e) => j.fromPartial(e)) || []),
      i
    );
  },
};
function _() {
  return { id: ``, paragraphs: [], referenceRunIds: [] };
}
const v = {
  encode(e, t = new i()) {
    e.id !== `` && t.uint32(10).string(e.id);
    for (let n of e.paragraphs) l.encode(n, t.uint32(18).fork()).join();
    for (let n of e.referenceRunIds) t.uint32(26).string(n);
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = _();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.paragraphs.push(l.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 26) break;
          i.referenceRunIds.push(n.string());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return v.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = _();
    return (
      (t.id = e.id ?? ``),
      (t.paragraphs = e.paragraphs?.map((e) => l.fromPartial(e)) || []),
      (t.referenceRunIds = e.referenceRunIds?.map((e) => e) || []),
      t
    );
  },
};
function y() {
  return { id: ``, paragraphs: [], referenceRunIds: [] };
}
const b = {
  encode(e, t = new i()) {
    e.id !== `` && t.uint32(10).string(e.id);
    for (let n of e.paragraphs) l.encode(n, t.uint32(18).fork()).join();
    for (let n of e.referenceRunIds) t.uint32(26).string(n);
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = y();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.paragraphs.push(l.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 26) break;
          i.referenceRunIds.push(n.string());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return b.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = y();
    return (
      (t.id = e.id ?? ``),
      (t.paragraphs = e.paragraphs?.map((e) => l.fromPartial(e)) || []),
      (t.referenceRunIds = e.referenceRunIds?.map((e) => e) || []),
      t
    );
  },
};
function x() {
  return { id: ``, author: ``, initials: ``, createdAt: ``, paragraphs: [] };
}
const S = {
  encode(e, t = new i()) {
    (e.id !== `` && t.uint32(10).string(e.id),
      e.author !== `` && t.uint32(18).string(e.author),
      e.initials !== `` && t.uint32(26).string(e.initials),
      e.createdAt !== `` && t.uint32(34).string(e.createdAt));
    for (let n of e.paragraphs) l.encode(n, t.uint32(42).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = x();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.author = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.initials = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.createdAt = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.paragraphs.push(l.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return S.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = x();
    return (
      (t.id = e.id ?? ``),
      (t.author = e.author ?? ``),
      (t.initials = e.initials ?? ``),
      (t.createdAt = e.createdAt ?? ``),
      (t.paragraphs = e.paragraphs?.map((e) => l.fromPartial(e)) || []),
      t
    );
  },
};
function C() {
  return { commentId: ``, runIds: [] };
}
const w = {
  encode(e, t = new i()) {
    e.commentId !== `` && t.uint32(10).string(e.commentId);
    for (let n of e.runIds) t.uint32(18).string(n);
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = C();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.commentId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.runIds.push(n.string());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return w.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = C();
    return (
      (t.commentId = e.commentId ?? ``),
      (t.runIds = e.runIds?.map((e) => e) || []),
      t
    );
  },
};
function T() {
  return {
    numberingFormat: void 0,
    defaultNoteIds: [],
    numberingStart: void 0,
    numberingRestart: void 0,
    position: void 0,
  };
}
const E = {
  encode(e, t = new i()) {
    e.numberingFormat !== void 0 && t.uint32(10).string(e.numberingFormat);
    for (let n of e.defaultNoteIds) t.uint32(18).string(n);
    return (
      e.numberingStart !== void 0 && t.uint32(24).int32(e.numberingStart),
      e.numberingRestart !== void 0 && t.uint32(34).string(e.numberingRestart),
      e.position !== void 0 && t.uint32(42).string(e.position),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = T();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.numberingFormat = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.defaultNoteIds.push(n.string());
          continue;
        case 3:
          if (e !== 24) break;
          i.numberingStart = n.int32();
          continue;
        case 4:
          if (e !== 34) break;
          i.numberingRestart = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.position = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return E.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = T();
    return (
      (t.numberingFormat = e.numberingFormat ?? void 0),
      (t.defaultNoteIds = e.defaultNoteIds?.map((e) => e) || []),
      (t.numberingStart = e.numberingStart ?? void 0),
      (t.numberingRestart = e.numberingRestart ?? void 0),
      (t.position = e.position ?? void 0),
      t
    );
  },
};
function D() {
  return {
    defaultTabStop: void 0,
    autoHyphenation: void 0,
    mirrorMargins: void 0,
    footnoteProperties: void 0,
    endnoteProperties: void 0,
    displayBackgroundShape: void 0,
    backgroundFill: void 0,
  };
}
const O = {
  encode(e, t = new i()) {
    return (
      e.defaultTabStop !== void 0 && t.uint32(8).int32(e.defaultTabStop),
      e.autoHyphenation !== void 0 && t.uint32(16).bool(e.autoHyphenation),
      e.mirrorMargins !== void 0 && t.uint32(24).bool(e.mirrorMargins),
      e.footnoteProperties !== void 0 &&
        E.encode(e.footnoteProperties, t.uint32(34).fork()).join(),
      e.endnoteProperties !== void 0 &&
        E.encode(e.endnoteProperties, t.uint32(42).fork()).join(),
      e.displayBackgroundShape !== void 0 &&
        t.uint32(48).bool(e.displayBackgroundShape),
      e.backgroundFill !== void 0 &&
        s.encode(e.backgroundFill, t.uint32(58).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = D();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.defaultTabStop = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.autoHyphenation = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.mirrorMargins = n.bool();
          continue;
        case 4:
          if (e !== 34) break;
          i.footnoteProperties = E.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.endnoteProperties = E.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 48) break;
          i.displayBackgroundShape = n.bool();
          continue;
        case 7:
          if (e !== 58) break;
          i.backgroundFill = s.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return O.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = D();
    return (
      (t.defaultTabStop = e.defaultTabStop ?? void 0),
      (t.autoHyphenation = e.autoHyphenation ?? void 0),
      (t.mirrorMargins = e.mirrorMargins ?? void 0),
      (t.footnoteProperties =
        e.footnoteProperties !== void 0 && e.footnoteProperties !== null
          ? E.fromPartial(e.footnoteProperties)
          : void 0),
      (t.endnoteProperties =
        e.endnoteProperties !== void 0 && e.endnoteProperties !== null
          ? E.fromPartial(e.endnoteProperties)
          : void 0),
      (t.displayBackgroundShape = e.displayBackgroundShape ?? void 0),
      (t.backgroundFill =
        e.backgroundFill !== void 0 && e.backgroundFill !== null
          ? s.fromPartial(e.backgroundFill)
          : void 0),
      t
    );
  },
};
function k() {
  return {
    relationshipId: ``,
    key: void 0,
    type: 0,
    contentType: ``,
    data: new Uint8Array(),
    subsetted: void 0,
  };
}
const A = {
  encode(e, t = new i()) {
    return (
      e.relationshipId !== `` && t.uint32(10).string(e.relationshipId),
      e.key !== void 0 && t.uint32(18).string(e.key),
      e.type !== 0 && t.uint32(24).int32(e.type),
      e.contentType !== `` && t.uint32(34).string(e.contentType),
      e.data.length !== 0 && t.uint32(42).bytes(e.data),
      e.subsetted !== void 0 && t.uint32(48).bool(e.subsetted),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = k();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.relationshipId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.key = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.type = n.int32();
          continue;
        case 4:
          if (e !== 34) break;
          i.contentType = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.data = n.bytes();
          continue;
        case 6:
          if (e !== 48) break;
          i.subsetted = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return A.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = k();
    return (
      (t.relationshipId = e.relationshipId ?? ``),
      (t.key = e.key ?? void 0),
      (t.type = e.type ?? 0),
      (t.contentType = e.contentType ?? ``),
      (t.data = e.data ?? new Uint8Array()),
      (t.subsetted = e.subsetted ?? void 0),
      t
    );
  },
};
function ie() {
  return { name: ``, altName: void 0, family: void 0, embeddedFonts: [] };
}
const j = {
  encode(e, t = new i()) {
    (e.name !== `` && t.uint32(10).string(e.name),
      e.altName !== void 0 && t.uint32(18).string(e.altName),
      e.family !== void 0 && t.uint32(26).string(e.family));
    for (let n of e.embeddedFonts) A.encode(n, t.uint32(34).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ie();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.altName = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.family = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.embeddedFonts.push(A.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return j.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ie();
    return (
      (t.name = e.name ?? ``),
      (t.altName = e.altName ?? void 0),
      (t.family = e.family ?? void 0),
      (t.embeddedFonts = e.embeddedFonts?.map((e) => A.fromPartial(e)) || []),
      t
    );
  },
};
function M() {
  return {
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    header: 0,
    footer: 0,
    gutter: 0,
  };
}
const N = {
  encode(e, t = new i()) {
    return (
      e.top !== 0 && t.uint32(8).int32(e.top),
      e.bottom !== 0 && t.uint32(16).int32(e.bottom),
      e.left !== 0 && t.uint32(24).int32(e.left),
      e.right !== 0 && t.uint32(32).int32(e.right),
      e.header !== 0 && t.uint32(40).int32(e.header),
      e.footer !== 0 && t.uint32(48).int32(e.footer),
      e.gutter !== 0 && t.uint32(56).int32(e.gutter),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = M();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.top = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.bottom = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.left = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.right = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.header = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.footer = n.int32();
          continue;
        case 7:
          if (e !== 56) break;
          i.gutter = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return N.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = M();
    return (
      (t.top = e.top ?? 0),
      (t.bottom = e.bottom ?? 0),
      (t.left = e.left ?? 0),
      (t.right = e.right ?? 0),
      (t.header = e.header ?? 0),
      (t.footer = e.footer ?? 0),
      (t.gutter = e.gutter ?? 0),
      t
    );
  },
};
function P() {
  return { widthEmu: 0, heightEmu: 0, pageMargin: void 0 };
}
const F = {
  encode(e, t = new i()) {
    return (
      e.widthEmu !== 0 && t.uint32(8).int64(e.widthEmu),
      e.heightEmu !== 0 && t.uint32(16).int64(e.heightEmu),
      e.pageMargin !== void 0 &&
        N.encode(e.pageMargin, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = P();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.widthEmu = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.heightEmu = $(n.int64());
          continue;
        case 3:
          if (e !== 26) break;
          i.pageMargin = N.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return F.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = P();
    return (
      (t.widthEmu = e.widthEmu ?? 0),
      (t.heightEmu = e.heightEmu ?? 0),
      (t.pageMargin =
        e.pageMargin !== void 0 && e.pageMargin !== null
          ? N.fromPartial(e.pageMargin)
          : void 0),
      t
    );
  },
};
function I() {
  return { count: 0, space: 0, widths: [], hasSeparatorLine: !1 };
}
const L = {
  encode(e, t = new i()) {
    (e.count !== 0 && t.uint32(8).int32(e.count),
      e.space !== 0 && t.uint32(16).int32(e.space),
      t.uint32(26).fork());
    for (let n of e.widths) t.int32(n);
    return (
      t.join(),
      e.hasSeparatorLine !== !1 && t.uint32(32).bool(e.hasSeparatorLine),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = I();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.count = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.space = n.int32();
          continue;
        case 3:
          if (e === 24) {
            i.widths.push(n.int32());
            continue;
          }
          if (e === 26) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.widths.push(n.int32());
            continue;
          }
          break;
        case 4:
          if (e !== 32) break;
          i.hasSeparatorLine = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return L.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = I();
    return (
      (t.count = e.count ?? 0),
      (t.space = e.space ?? 0),
      (t.widths = e.widths?.map((e) => e) || []),
      (t.hasSeparatorLine = e.hasSeparatorLine ?? !1),
      t
    );
  },
};
function R() {
  return { type: void 0, linePitch: void 0, charSpace: void 0 };
}
const z = {
  encode(e, t = new i()) {
    return (
      e.type !== void 0 && t.uint32(10).string(e.type),
      e.linePitch !== void 0 && t.uint32(16).int32(e.linePitch),
      e.charSpace !== void 0 && t.uint32(24).int32(e.charSpace),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = R();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.linePitch = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.charSpace = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return z.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = R();
    return (
      (t.type = e.type ?? void 0),
      (t.linePitch = e.linePitch ?? void 0),
      (t.charSpace = e.charSpace ?? void 0),
      t
    );
  },
};
function B() {
  return { elements: [] };
}
const V = {
  encode(e, t = new i()) {
    for (let n of e.elements) u.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = B();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.elements.push(u.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return V.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = B();
    return ((t.elements = e.elements?.map((e) => u.fromPartial(e)) || []), t);
  },
};
function H() {
  return {
    level: 0,
    numberFormat: ``,
    levelText: ``,
    startAt: 0,
    paragraphStyleId: ``,
  };
}
const U = {
  encode(e, t = new i()) {
    return (
      e.level !== 0 && t.uint32(8).int32(e.level),
      e.numberFormat !== `` && t.uint32(18).string(e.numberFormat),
      e.levelText !== `` && t.uint32(26).string(e.levelText),
      e.startAt !== 0 && t.uint32(32).int32(e.startAt),
      e.paragraphStyleId !== `` && t.uint32(42).string(e.paragraphStyleId),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = H();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.level = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.numberFormat = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.levelText = n.string();
          continue;
        case 4:
          if (e !== 32) break;
          i.startAt = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.paragraphStyleId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return U.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = H();
    return (
      (t.level = e.level ?? 0),
      (t.numberFormat = e.numberFormat ?? ``),
      (t.levelText = e.levelText ?? ``),
      (t.startAt = e.startAt ?? 0),
      (t.paragraphStyleId = e.paragraphStyleId ?? ``),
      t
    );
  },
};
function W() {
  return { numId: ``, abstractNumId: ``, levels: [] };
}
const G = {
  encode(e, t = new i()) {
    (e.numId !== `` && t.uint32(10).string(e.numId),
      e.abstractNumId !== `` && t.uint32(18).string(e.abstractNumId));
    for (let n of e.levels) U.encode(n, t.uint32(26).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = W();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.numId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.abstractNumId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.levels.push(U.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return G.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = W();
    return (
      (t.numId = e.numId ?? ``),
      (t.abstractNumId = e.abstractNumId ?? ``),
      (t.levels = e.levels?.map((e) => U.fromPartial(e)) || []),
      t
    );
  },
};
function K() {
  return { paragraphId: ``, numId: ``, level: 0 };
}
const q = {
  encode(e, t = new i()) {
    return (
      e.paragraphId !== `` && t.uint32(10).string(e.paragraphId),
      e.numId !== `` && t.uint32(18).string(e.numId),
      e.level !== 0 && t.uint32(24).int32(e.level),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = K();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.paragraphId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.numId = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.level = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return q.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = K();
    return (
      (t.paragraphId = e.paragraphId ?? ``),
      (t.numId = e.numId ?? ``),
      (t.level = e.level ?? 0),
      t
    );
  },
};
function J() {
  return {
    id: ``,
    breakType: 0,
    pageSetup: void 0,
    columns: void 0,
    elements: [],
    header: void 0,
    footer: void 0,
    startsWithPageBreak: !1,
    pageNumberStart: void 0,
    pageNumberFormat: void 0,
    differentFirstPage: void 0,
    firstHeader: void 0,
    firstFooter: void 0,
    documentGrid: void 0,
  };
}
const Y = {
  encode(e, t = new i()) {
    (e.id !== `` && t.uint32(10).string(e.id),
      e.breakType !== 0 && t.uint32(16).int32(e.breakType),
      e.pageSetup !== void 0 &&
        F.encode(e.pageSetup, t.uint32(26).fork()).join(),
      e.columns !== void 0 && L.encode(e.columns, t.uint32(34).fork()).join());
    for (let n of e.elements) u.encode(n, t.uint32(42).fork()).join();
    return (
      e.header !== void 0 && V.encode(e.header, t.uint32(50).fork()).join(),
      e.footer !== void 0 && V.encode(e.footer, t.uint32(58).fork()).join(),
      e.startsWithPageBreak !== !1 && t.uint32(64).bool(e.startsWithPageBreak),
      e.pageNumberStart !== void 0 && t.uint32(72).int32(e.pageNumberStart),
      e.pageNumberFormat !== void 0 && t.uint32(82).string(e.pageNumberFormat),
      e.differentFirstPage !== void 0 &&
        t.uint32(88).bool(e.differentFirstPage),
      e.firstHeader !== void 0 &&
        V.encode(e.firstHeader, t.uint32(98).fork()).join(),
      e.firstFooter !== void 0 &&
        V.encode(e.firstFooter, t.uint32(106).fork()).join(),
      e.documentGrid !== void 0 &&
        z.encode(e.documentGrid, t.uint32(114).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = J();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.breakType = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.pageSetup = F.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.columns = L.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.elements.push(u.decode(n, n.uint32()));
          continue;
        case 6:
          if (e !== 50) break;
          i.header = V.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.footer = V.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 64) break;
          i.startsWithPageBreak = n.bool();
          continue;
        case 9:
          if (e !== 72) break;
          i.pageNumberStart = n.int32();
          continue;
        case 10:
          if (e !== 82) break;
          i.pageNumberFormat = n.string();
          continue;
        case 11:
          if (e !== 88) break;
          i.differentFirstPage = n.bool();
          continue;
        case 12:
          if (e !== 98) break;
          i.firstHeader = V.decode(n, n.uint32());
          continue;
        case 13:
          if (e !== 106) break;
          i.firstFooter = V.decode(n, n.uint32());
          continue;
        case 14:
          if (e !== 114) break;
          i.documentGrid = z.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Y.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = J();
    return (
      (t.id = e.id ?? ``),
      (t.breakType = e.breakType ?? 0),
      (t.pageSetup =
        e.pageSetup !== void 0 && e.pageSetup !== null
          ? F.fromPartial(e.pageSetup)
          : void 0),
      (t.columns =
        e.columns !== void 0 && e.columns !== null
          ? L.fromPartial(e.columns)
          : void 0),
      (t.elements = e.elements?.map((e) => u.fromPartial(e)) || []),
      (t.header =
        e.header !== void 0 && e.header !== null
          ? V.fromPartial(e.header)
          : void 0),
      (t.footer =
        e.footer !== void 0 && e.footer !== null
          ? V.fromPartial(e.footer)
          : void 0),
      (t.startsWithPageBreak = e.startsWithPageBreak ?? !1),
      (t.pageNumberStart = e.pageNumberStart ?? void 0),
      (t.pageNumberFormat = e.pageNumberFormat ?? void 0),
      (t.differentFirstPage = e.differentFirstPage ?? void 0),
      (t.firstHeader =
        e.firstHeader !== void 0 && e.firstHeader !== null
          ? V.fromPartial(e.firstHeader)
          : void 0),
      (t.firstFooter =
        e.firstFooter !== void 0 && e.firstFooter !== null
          ? V.fromPartial(e.firstFooter)
          : void 0),
      (t.documentGrid =
        e.documentGrid !== void 0 && e.documentGrid !== null
          ? z.fromPartial(e.documentGrid)
          : void 0),
      t
    );
  },
};
function X() {
  return { id: void 0, elements: [], charts: [] };
}
const Z = {
  encode(e, t = new i()) {
    e.id !== void 0 && t.uint32(10).string(e.id);
    for (let n of e.elements) u.encode(n, t.uint32(18).fork()).join();
    for (let n of e.charts) r.encode(n, t.uint32(26).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof a ? e : new a(e),
      i = t === void 0 ? n.len : n.pos + t,
      o = X();
    for (; n.pos < i; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          o.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          o.elements.push(u.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 26) break;
          o.charts.push(r.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return o;
  },
  create(e) {
    return Z.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = X();
    return (
      (t.id = e.id ?? void 0),
      (t.elements = e.elements?.map((e) => u.fromPartial(e)) || []),
      (t.charts = e.charts?.map((e) => r.fromPartial(e)) || []),
      t
    );
  },
};
function ae() {
  return {
    id: void 0,
    type: 0,
    version: ``,
    document: void 0,
    presentation: void 0,
    workbook: void 0,
    playground: void 0,
  };
}
const oe = {
    encode(e, t = new i()) {
      return (
        e.id !== void 0 && t.uint32(82).string(e.id),
        e.type !== 0 && t.uint32(8).int32(e.type),
        e.version !== `` && t.uint32(50).string(e.version),
        e.document !== void 0 &&
          g.encode(e.document, t.uint32(18).fork()).join(),
        e.presentation !== void 0 &&
          c.encode(e.presentation, t.uint32(26).fork()).join(),
        e.workbook !== void 0 &&
          p.encode(e.workbook, t.uint32(34).fork()).join(),
        e.playground !== void 0 &&
          Z.encode(e.playground, t.uint32(42).fork()).join(),
        t
      );
    },
    decode(e, t) {
      let n = e instanceof a ? e : new a(e),
        r = t === void 0 ? n.len : n.pos + t,
        i = ae();
      for (; n.pos < r; ) {
        let e = n.uint32();
        switch (e >>> 3) {
          case 10:
            if (e !== 82) break;
            i.id = n.string();
            continue;
          case 1:
            if (e !== 8) break;
            i.type = n.int32();
            continue;
          case 6:
            if (e !== 50) break;
            i.version = n.string();
            continue;
          case 2:
            if (e !== 18) break;
            i.document = g.decode(n, n.uint32());
            continue;
          case 3:
            if (e !== 26) break;
            i.presentation = c.decode(n, n.uint32());
            continue;
          case 4:
            if (e !== 34) break;
            i.workbook = p.decode(n, n.uint32());
            continue;
          case 5:
            if (e !== 42) break;
            i.playground = Z.decode(n, n.uint32());
            continue;
        }
        if ((e & 7) == 4 || e === 0) break;
        n.skip(e & 7);
      }
      return i;
    },
    create(e) {
      return oe.fromPartial(e ?? {});
    },
    fromPartial(e) {
      let t = ae();
      return (
        (t.id = e.id ?? void 0),
        (t.type = e.type ?? 0),
        (t.version = e.version ?? ``),
        (t.document =
          e.document !== void 0 && e.document !== null
            ? g.fromPartial(e.document)
            : void 0),
        (t.presentation =
          e.presentation !== void 0 && e.presentation !== null
            ? c.fromPartial(e.presentation)
            : void 0),
        (t.workbook =
          e.workbook !== void 0 && e.workbook !== null
            ? p.fromPartial(e.workbook)
            : void 0),
        (t.playground =
          e.playground !== void 0 && e.playground !== null
            ? Z.fromPartial(e.playground)
            : void 0),
        t
      );
    },
  },
  Q = (() => {
    if (typeof globalThis < `u`) return globalThis;
    if (typeof self < `u`) return self;
    if (typeof window < `u`) return window;
    if (typeof global < `u`) return global;
    throw `Unable to locate global object`;
  })();
function $(e) {
  let t = Q.Number(e.toString());
  if (t > Q.Number.MAX_SAFE_INTEGER)
    throw new Q.Error(`Value is larger than Number.MAX_SAFE_INTEGER`);
  if (t < Q.Number.MIN_SAFE_INTEGER)
    throw new Q.Error(`Value is smaller than Number.MIN_SAFE_INTEGER`);
  return t;
}
export { m as n, ee as r, g as t };
//# sourceMappingURL=document-b438fa947b39.js.map
