import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DJn as t,
  EJn as n,
  OJn as r,
  TJn as i,
  Vqn as a,
  Xqn as o,
  eJn as s,
  gqn as c,
  pJn as l,
  yJn as u,
} from "./app-initial-69cd8dbddec5.js";
import {
  $ as d,
  $t as ee,
  G as f,
  O as p,
  Wt as m,
  Yt as h,
} from "./presentation-b15e27d58b86.js";
import { Un as g, Wn as te } from "./spreadsheet-d74081890a07.js";
function _() {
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
function v() {
  return { id: ``, paragraphs: [], referenceRunIds: [] };
}
function y() {
  return { id: ``, paragraphs: [], referenceRunIds: [] };
}
function b() {
  return { id: ``, author: ``, initials: ``, createdAt: ``, paragraphs: [] };
}
function x() {
  return { commentId: ``, runIds: [] };
}
function S() {
  return {
    numberingFormat: void 0,
    defaultNoteIds: [],
    numberingStart: void 0,
    numberingRestart: void 0,
    position: void 0,
  };
}
function ne() {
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
function re() {
  return {
    relationshipId: ``,
    key: void 0,
    type: 0,
    contentType: ``,
    data: new Uint8Array(),
    subsetted: void 0,
  };
}
function C() {
  return { name: ``, altName: void 0, family: void 0, embeddedFonts: [] };
}
function ie() {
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
function ae() {
  return { widthEmu: 0, heightEmu: 0, pageMargin: void 0 };
}
function oe() {
  return { count: 0, space: 0, widths: [], hasSeparatorLine: !1 };
}
function se() {
  return { type: void 0, linePitch: void 0, charSpace: void 0 };
}
function w() {
  return { elements: [] };
}
function ce() {
  return {
    level: 0,
    numberFormat: ``,
    levelText: ``,
    startAt: 0,
    paragraphStyleId: ``,
  };
}
function T() {
  return { numId: ``, abstractNumId: ``, levels: [] };
}
function E() {
  return { paragraphId: ``, numId: ``, level: 0 };
}
function D() {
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
function O() {
  return { id: void 0, elements: [], charts: [] };
}
function le() {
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
function k(e) {
  let t = $.Number(e.toString());
  if (t > $.Number.MAX_SAFE_INTEGER)
    throw new $.Error(`Value is larger than Number.MAX_SAFE_INTEGER`);
  if (t < $.Number.MIN_SAFE_INTEGER)
    throw new $.Error(`Value is smaller than Number.MIN_SAFE_INTEGER`);
  return t;
}
var ue, A, j, M, N, P, F, I, L, R, z, B, V, H, U, W, G, K, q, J, Y, X, Z, Q, $;
function de() {
  return (de = e(() => {
    (r(),
      a(),
      ee(),
      i(),
      te(),
      (ue = `oaiproto.coworker.docx`),
      (A = (function (e) {
        return (
          (e[(e.EMBEDDED_FONT_TYPE_UNSPECIFIED = 0)] =
            `EMBEDDED_FONT_TYPE_UNSPECIFIED`),
          (e[(e.EMBEDDED_FONT_TYPE_REGULAR = 1)] =
            `EMBEDDED_FONT_TYPE_REGULAR`),
          (e[(e.EMBEDDED_FONT_TYPE_BOLD = 2)] = `EMBEDDED_FONT_TYPE_BOLD`),
          (e[(e.EMBEDDED_FONT_TYPE_ITALIC = 3)] = `EMBEDDED_FONT_TYPE_ITALIC`),
          (e[(e.EMBEDDED_FONT_TYPE_BOLD_ITALIC = 4)] =
            `EMBEDDED_FONT_TYPE_BOLD_ITALIC`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (j = (function (e) {
        return (
          (e[(e.SECTION_BREAK_TYPE_UNSPECIFIED = 0)] =
            `SECTION_BREAK_TYPE_UNSPECIFIED`),
          (e[(e.SECTION_BREAK_TYPE_CONTINUOUS = 1)] =
            `SECTION_BREAK_TYPE_CONTINUOUS`),
          (e[(e.SECTION_BREAK_TYPE_NEXT_PAGE = 2)] =
            `SECTION_BREAK_TYPE_NEXT_PAGE`),
          (e[(e.SECTION_BREAK_TYPE_EVEN_PAGE = 3)] =
            `SECTION_BREAK_TYPE_EVEN_PAGE`),
          (e[(e.SECTION_BREAK_TYPE_ODD_PAGE = 4)] =
            `SECTION_BREAK_TYPE_ODD_PAGE`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (M = (function (e) {
        return (
          (e[(e.ARTIFACT_TYPE_UNSPECIFIED = 0)] = `ARTIFACT_TYPE_UNSPECIFIED`),
          (e[(e.ARTIFACT_TYPE_DOCUMENT = 1)] = `ARTIFACT_TYPE_DOCUMENT`),
          (e[(e.ARTIFACT_TYPE_PRESENTATION = 2)] =
            `ARTIFACT_TYPE_PRESENTATION`),
          (e[(e.ARTIFACT_TYPE_WORKBOOK = 3)] = `ARTIFACT_TYPE_WORKBOOK`),
          (e[(e.ARTIFACT_TYPE_PLAYGROUND = 4)] = `ARTIFACT_TYPE_PLAYGROUND`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (N = {
        encode(e, n = new t()) {
          e.id !== void 0 && n.uint32(50).string(e.id);
          for (let t of e.charts) c.encode(t, n.uint32(10).fork()).join();
          (e.name !== `` && n.uint32(18).string(e.name),
            e.widthEmu !== 0 && n.uint32(24).int64(e.widthEmu),
            e.heightEmu !== 0 && n.uint32(32).int64(e.heightEmu));
          for (let t of e.elements) p.encode(t, n.uint32(42).fork()).join();
          for (let t of e.images) s.encode(t, n.uint32(58).fork()).join();
          for (let t of e.footnotes) P.encode(t, n.uint32(66).fork()).join();
          for (let t of e.comments) I.encode(t, n.uint32(74).fork()).join();
          for (let t of e.commentReferences)
            L.encode(t, n.uint32(82).fork()).join();
          for (let t of e.textStyles) u.encode(t, n.uint32(90).fork()).join();
          for (let t of e.reviewMarks) l.encode(t, n.uint32(98).fork()).join();
          for (let t of e.sections) X.encode(t, n.uint32(106).fork()).join();
          for (let t of e.numberingDefinitions)
            J.encode(t, n.uint32(114).fork()).join();
          for (let t of e.paragraphNumberings)
            Y.encode(t, n.uint32(122).fork()).join();
          for (let t of e.tableStyleDefinitions)
            m.encode(t, n.uint32(130).fork()).join();
          for (let t of e.endnotes) F.encode(t, n.uint32(138).fork()).join();
          (e.settings !== void 0 &&
            z.encode(e.settings, n.uint32(146).fork()).join(),
            e.theme !== void 0 &&
              h.encode(e.theme, n.uint32(154).fork()).join());
          for (let t of e.fonts) V.encode(t, n.uint32(162).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = _();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 6:
                if (e !== 50) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 10) break;
                a.charts.push(c.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 18) break;
                a.name = r.string();
                continue;
              case 3:
                if (e !== 24) break;
                a.widthEmu = k(r.int64());
                continue;
              case 4:
                if (e !== 32) break;
                a.heightEmu = k(r.int64());
                continue;
              case 5:
                if (e !== 42) break;
                a.elements.push(p.decode(r, r.uint32()));
                continue;
              case 7:
                if (e !== 58) break;
                a.images.push(s.decode(r, r.uint32()));
                continue;
              case 8:
                if (e !== 66) break;
                a.footnotes.push(P.decode(r, r.uint32()));
                continue;
              case 9:
                if (e !== 74) break;
                a.comments.push(I.decode(r, r.uint32()));
                continue;
              case 10:
                if (e !== 82) break;
                a.commentReferences.push(L.decode(r, r.uint32()));
                continue;
              case 11:
                if (e !== 90) break;
                a.textStyles.push(u.decode(r, r.uint32()));
                continue;
              case 12:
                if (e !== 98) break;
                a.reviewMarks.push(l.decode(r, r.uint32()));
                continue;
              case 13:
                if (e !== 106) break;
                a.sections.push(X.decode(r, r.uint32()));
                continue;
              case 14:
                if (e !== 114) break;
                a.numberingDefinitions.push(J.decode(r, r.uint32()));
                continue;
              case 15:
                if (e !== 122) break;
                a.paragraphNumberings.push(Y.decode(r, r.uint32()));
                continue;
              case 16:
                if (e !== 130) break;
                a.tableStyleDefinitions.push(m.decode(r, r.uint32()));
                continue;
              case 17:
                if (e !== 138) break;
                a.endnotes.push(F.decode(r, r.uint32()));
                continue;
              case 18:
                if (e !== 146) break;
                a.settings = z.decode(r, r.uint32());
                continue;
              case 19:
                if (e !== 154) break;
                a.theme = h.decode(r, r.uint32());
                continue;
              case 20:
                if (e !== 162) break;
                a.fonts.push(V.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return N.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = _();
          return (
            (t.id = e.id ?? void 0),
            (t.charts = e.charts?.map((e) => c.fromPartial(e)) || []),
            (t.name = e.name ?? ``),
            (t.widthEmu = e.widthEmu ?? 0),
            (t.heightEmu = e.heightEmu ?? 0),
            (t.elements = e.elements?.map((e) => p.fromPartial(e)) || []),
            (t.images = e.images?.map((e) => s.fromPartial(e)) || []),
            (t.footnotes = e.footnotes?.map((e) => P.fromPartial(e)) || []),
            (t.comments = e.comments?.map((e) => I.fromPartial(e)) || []),
            (t.commentReferences =
              e.commentReferences?.map((e) => L.fromPartial(e)) || []),
            (t.textStyles = e.textStyles?.map((e) => u.fromPartial(e)) || []),
            (t.reviewMarks = e.reviewMarks?.map((e) => l.fromPartial(e)) || []),
            (t.sections = e.sections?.map((e) => X.fromPartial(e)) || []),
            (t.numberingDefinitions =
              e.numberingDefinitions?.map((e) => J.fromPartial(e)) || []),
            (t.paragraphNumberings =
              e.paragraphNumberings?.map((e) => Y.fromPartial(e)) || []),
            (t.tableStyleDefinitions =
              e.tableStyleDefinitions?.map((e) => m.fromPartial(e)) || []),
            (t.endnotes = e.endnotes?.map((e) => F.fromPartial(e)) || []),
            (t.settings =
              e.settings !== void 0 && e.settings !== null
                ? z.fromPartial(e.settings)
                : void 0),
            (t.theme =
              e.theme !== void 0 && e.theme !== null
                ? h.fromPartial(e.theme)
                : void 0),
            (t.fonts = e.fonts?.map((e) => V.fromPartial(e)) || []),
            t
          );
        },
      }),
      (P = {
        encode(e, n = new t()) {
          e.id !== `` && n.uint32(10).string(e.id);
          for (let t of e.paragraphs) f.encode(t, n.uint32(18).fork()).join();
          for (let t of e.referenceRunIds) n.uint32(26).string(t);
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = v();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.paragraphs.push(f.decode(r, r.uint32()));
                continue;
              case 3:
                if (e !== 26) break;
                a.referenceRunIds.push(r.string());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return P.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = v();
          return (
            (t.id = e.id ?? ``),
            (t.paragraphs = e.paragraphs?.map((e) => f.fromPartial(e)) || []),
            (t.referenceRunIds = e.referenceRunIds?.map((e) => e) || []),
            t
          );
        },
      }),
      (F = {
        encode(e, n = new t()) {
          e.id !== `` && n.uint32(10).string(e.id);
          for (let t of e.paragraphs) f.encode(t, n.uint32(18).fork()).join();
          for (let t of e.referenceRunIds) n.uint32(26).string(t);
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = y();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.paragraphs.push(f.decode(r, r.uint32()));
                continue;
              case 3:
                if (e !== 26) break;
                a.referenceRunIds.push(r.string());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return F.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = y();
          return (
            (t.id = e.id ?? ``),
            (t.paragraphs = e.paragraphs?.map((e) => f.fromPartial(e)) || []),
            (t.referenceRunIds = e.referenceRunIds?.map((e) => e) || []),
            t
          );
        },
      }),
      (I = {
        encode(e, n = new t()) {
          (e.id !== `` && n.uint32(10).string(e.id),
            e.author !== `` && n.uint32(18).string(e.author),
            e.initials !== `` && n.uint32(26).string(e.initials),
            e.createdAt !== `` && n.uint32(34).string(e.createdAt));
          for (let t of e.paragraphs) f.encode(t, n.uint32(42).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = b();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.author = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.initials = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.createdAt = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.paragraphs.push(f.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return I.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = b();
          return (
            (t.id = e.id ?? ``),
            (t.author = e.author ?? ``),
            (t.initials = e.initials ?? ``),
            (t.createdAt = e.createdAt ?? ``),
            (t.paragraphs = e.paragraphs?.map((e) => f.fromPartial(e)) || []),
            t
          );
        },
      }),
      (L = {
        encode(e, n = new t()) {
          e.commentId !== `` && n.uint32(10).string(e.commentId);
          for (let t of e.runIds) n.uint32(18).string(t);
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = x();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.commentId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.runIds.push(r.string());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return L.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = x();
          return (
            (t.commentId = e.commentId ?? ``),
            (t.runIds = e.runIds?.map((e) => e) || []),
            t
          );
        },
      }),
      (R = {
        encode(e, n = new t()) {
          e.numberingFormat !== void 0 &&
            n.uint32(10).string(e.numberingFormat);
          for (let t of e.defaultNoteIds) n.uint32(18).string(t);
          return (
            e.numberingStart !== void 0 && n.uint32(24).int32(e.numberingStart),
            e.numberingRestart !== void 0 &&
              n.uint32(34).string(e.numberingRestart),
            e.position !== void 0 && n.uint32(42).string(e.position),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = S();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.numberingFormat = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.defaultNoteIds.push(r.string());
                continue;
              case 3:
                if (e !== 24) break;
                a.numberingStart = r.int32();
                continue;
              case 4:
                if (e !== 34) break;
                a.numberingRestart = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.position = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return R.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = S();
          return (
            (t.numberingFormat = e.numberingFormat ?? void 0),
            (t.defaultNoteIds = e.defaultNoteIds?.map((e) => e) || []),
            (t.numberingStart = e.numberingStart ?? void 0),
            (t.numberingRestart = e.numberingRestart ?? void 0),
            (t.position = e.position ?? void 0),
            t
          );
        },
      }),
      (z = {
        encode(e, n = new t()) {
          return (
            e.defaultTabStop !== void 0 && n.uint32(8).int32(e.defaultTabStop),
            e.autoHyphenation !== void 0 &&
              n.uint32(16).bool(e.autoHyphenation),
            e.mirrorMargins !== void 0 && n.uint32(24).bool(e.mirrorMargins),
            e.footnoteProperties !== void 0 &&
              R.encode(e.footnoteProperties, n.uint32(34).fork()).join(),
            e.endnoteProperties !== void 0 &&
              R.encode(e.endnoteProperties, n.uint32(42).fork()).join(),
            e.displayBackgroundShape !== void 0 &&
              n.uint32(48).bool(e.displayBackgroundShape),
            e.backgroundFill !== void 0 &&
              o.encode(e.backgroundFill, n.uint32(58).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ne();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.defaultTabStop = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.autoHyphenation = r.bool();
                continue;
              case 3:
                if (e !== 24) break;
                a.mirrorMargins = r.bool();
                continue;
              case 4:
                if (e !== 34) break;
                a.footnoteProperties = R.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.endnoteProperties = R.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 48) break;
                a.displayBackgroundShape = r.bool();
                continue;
              case 7:
                if (e !== 58) break;
                a.backgroundFill = o.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return z.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ne();
          return (
            (t.defaultTabStop = e.defaultTabStop ?? void 0),
            (t.autoHyphenation = e.autoHyphenation ?? void 0),
            (t.mirrorMargins = e.mirrorMargins ?? void 0),
            (t.footnoteProperties =
              e.footnoteProperties !== void 0 && e.footnoteProperties !== null
                ? R.fromPartial(e.footnoteProperties)
                : void 0),
            (t.endnoteProperties =
              e.endnoteProperties !== void 0 && e.endnoteProperties !== null
                ? R.fromPartial(e.endnoteProperties)
                : void 0),
            (t.displayBackgroundShape = e.displayBackgroundShape ?? void 0),
            (t.backgroundFill =
              e.backgroundFill !== void 0 && e.backgroundFill !== null
                ? o.fromPartial(e.backgroundFill)
                : void 0),
            t
          );
        },
      }),
      (B = {
        encode(e, n = new t()) {
          return (
            e.relationshipId !== `` && n.uint32(10).string(e.relationshipId),
            e.key !== void 0 && n.uint32(18).string(e.key),
            e.type !== 0 && n.uint32(24).int32(e.type),
            e.contentType !== `` && n.uint32(34).string(e.contentType),
            e.data.length !== 0 && n.uint32(42).bytes(e.data),
            e.subsetted !== void 0 && n.uint32(48).bool(e.subsetted),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = re();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.relationshipId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.key = r.string();
                continue;
              case 3:
                if (e !== 24) break;
                a.type = r.int32();
                continue;
              case 4:
                if (e !== 34) break;
                a.contentType = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.data = r.bytes();
                continue;
              case 6:
                if (e !== 48) break;
                a.subsetted = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return B.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = re();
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
      }),
      (V = {
        encode(e, n = new t()) {
          (e.name !== `` && n.uint32(10).string(e.name),
            e.altName !== void 0 && n.uint32(18).string(e.altName),
            e.family !== void 0 && n.uint32(26).string(e.family));
          for (let t of e.embeddedFonts)
            B.encode(t, n.uint32(34).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = C();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.name = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.altName = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.family = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.embeddedFonts.push(B.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return V.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = C();
          return (
            (t.name = e.name ?? ``),
            (t.altName = e.altName ?? void 0),
            (t.family = e.family ?? void 0),
            (t.embeddedFonts =
              e.embeddedFonts?.map((e) => B.fromPartial(e)) || []),
            t
          );
        },
      }),
      (H = {
        encode(e, n = new t()) {
          return (
            e.top !== 0 && n.uint32(8).int32(e.top),
            e.bottom !== 0 && n.uint32(16).int32(e.bottom),
            e.left !== 0 && n.uint32(24).int32(e.left),
            e.right !== 0 && n.uint32(32).int32(e.right),
            e.header !== 0 && n.uint32(40).int32(e.header),
            e.footer !== 0 && n.uint32(48).int32(e.footer),
            e.gutter !== 0 && n.uint32(56).int32(e.gutter),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ie();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.top = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.bottom = r.int32();
                continue;
              case 3:
                if (e !== 24) break;
                a.left = r.int32();
                continue;
              case 4:
                if (e !== 32) break;
                a.right = r.int32();
                continue;
              case 5:
                if (e !== 40) break;
                a.header = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.footer = r.int32();
                continue;
              case 7:
                if (e !== 56) break;
                a.gutter = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return H.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ie();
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
      }),
      (U = {
        encode(e, n = new t()) {
          return (
            e.widthEmu !== 0 && n.uint32(8).int64(e.widthEmu),
            e.heightEmu !== 0 && n.uint32(16).int64(e.heightEmu),
            e.pageMargin !== void 0 &&
              H.encode(e.pageMargin, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ae();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.widthEmu = k(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.heightEmu = k(r.int64());
                continue;
              case 3:
                if (e !== 26) break;
                a.pageMargin = H.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return U.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ae();
          return (
            (t.widthEmu = e.widthEmu ?? 0),
            (t.heightEmu = e.heightEmu ?? 0),
            (t.pageMargin =
              e.pageMargin !== void 0 && e.pageMargin !== null
                ? H.fromPartial(e.pageMargin)
                : void 0),
            t
          );
        },
      }),
      (W = {
        encode(e, n = new t()) {
          (e.count !== 0 && n.uint32(8).int32(e.count),
            e.space !== 0 && n.uint32(16).int32(e.space),
            n.uint32(26).fork());
          for (let t of e.widths) n.int32(t);
          return (
            n.join(),
            e.hasSeparatorLine !== !1 && n.uint32(32).bool(e.hasSeparatorLine),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = oe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.count = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.space = r.int32();
                continue;
              case 3:
                if (e === 24) {
                  a.widths.push(r.int32());
                  continue;
                }
                if (e === 26) {
                  let e = r.uint32() + r.pos;
                  for (; r.pos < e; ) a.widths.push(r.int32());
                  continue;
                }
                break;
              case 4:
                if (e !== 32) break;
                a.hasSeparatorLine = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return W.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = oe();
          return (
            (t.count = e.count ?? 0),
            (t.space = e.space ?? 0),
            (t.widths = e.widths?.map((e) => e) || []),
            (t.hasSeparatorLine = e.hasSeparatorLine ?? !1),
            t
          );
        },
      }),
      (G = {
        encode(e, n = new t()) {
          return (
            e.type !== void 0 && n.uint32(10).string(e.type),
            e.linePitch !== void 0 && n.uint32(16).int32(e.linePitch),
            e.charSpace !== void 0 && n.uint32(24).int32(e.charSpace),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = se();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.type = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.linePitch = r.int32();
                continue;
              case 3:
                if (e !== 24) break;
                a.charSpace = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return G.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = se();
          return (
            (t.type = e.type ?? void 0),
            (t.linePitch = e.linePitch ?? void 0),
            (t.charSpace = e.charSpace ?? void 0),
            t
          );
        },
      }),
      (K = {
        encode(e, n = new t()) {
          for (let t of e.elements) p.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = w();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.elements.push(p.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return K.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = w();
          return (
            (t.elements = e.elements?.map((e) => p.fromPartial(e)) || []),
            t
          );
        },
      }),
      (q = {
        encode(e, n = new t()) {
          return (
            e.level !== 0 && n.uint32(8).int32(e.level),
            e.numberFormat !== `` && n.uint32(18).string(e.numberFormat),
            e.levelText !== `` && n.uint32(26).string(e.levelText),
            e.startAt !== 0 && n.uint32(32).int32(e.startAt),
            e.paragraphStyleId !== `` &&
              n.uint32(42).string(e.paragraphStyleId),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ce();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.level = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.numberFormat = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.levelText = r.string();
                continue;
              case 4:
                if (e !== 32) break;
                a.startAt = r.int32();
                continue;
              case 5:
                if (e !== 42) break;
                a.paragraphStyleId = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return q.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ce();
          return (
            (t.level = e.level ?? 0),
            (t.numberFormat = e.numberFormat ?? ``),
            (t.levelText = e.levelText ?? ``),
            (t.startAt = e.startAt ?? 0),
            (t.paragraphStyleId = e.paragraphStyleId ?? ``),
            t
          );
        },
      }),
      (J = {
        encode(e, n = new t()) {
          (e.numId !== `` && n.uint32(10).string(e.numId),
            e.abstractNumId !== `` && n.uint32(18).string(e.abstractNumId));
          for (let t of e.levels) q.encode(t, n.uint32(26).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = T();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.numId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.abstractNumId = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.levels.push(q.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return J.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = T();
          return (
            (t.numId = e.numId ?? ``),
            (t.abstractNumId = e.abstractNumId ?? ``),
            (t.levels = e.levels?.map((e) => q.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Y = {
        encode(e, n = new t()) {
          return (
            e.paragraphId !== `` && n.uint32(10).string(e.paragraphId),
            e.numId !== `` && n.uint32(18).string(e.numId),
            e.level !== 0 && n.uint32(24).int32(e.level),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = E();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.paragraphId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.numId = r.string();
                continue;
              case 3:
                if (e !== 24) break;
                a.level = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Y.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = E();
          return (
            (t.paragraphId = e.paragraphId ?? ``),
            (t.numId = e.numId ?? ``),
            (t.level = e.level ?? 0),
            t
          );
        },
      }),
      (X = {
        encode(e, n = new t()) {
          (e.id !== `` && n.uint32(10).string(e.id),
            e.breakType !== 0 && n.uint32(16).int32(e.breakType),
            e.pageSetup !== void 0 &&
              U.encode(e.pageSetup, n.uint32(26).fork()).join(),
            e.columns !== void 0 &&
              W.encode(e.columns, n.uint32(34).fork()).join());
          for (let t of e.elements) p.encode(t, n.uint32(42).fork()).join();
          return (
            e.header !== void 0 &&
              K.encode(e.header, n.uint32(50).fork()).join(),
            e.footer !== void 0 &&
              K.encode(e.footer, n.uint32(58).fork()).join(),
            e.startsWithPageBreak !== !1 &&
              n.uint32(64).bool(e.startsWithPageBreak),
            e.pageNumberStart !== void 0 &&
              n.uint32(72).int32(e.pageNumberStart),
            e.pageNumberFormat !== void 0 &&
              n.uint32(82).string(e.pageNumberFormat),
            e.differentFirstPage !== void 0 &&
              n.uint32(88).bool(e.differentFirstPage),
            e.firstHeader !== void 0 &&
              K.encode(e.firstHeader, n.uint32(98).fork()).join(),
            e.firstFooter !== void 0 &&
              K.encode(e.firstFooter, n.uint32(106).fork()).join(),
            e.documentGrid !== void 0 &&
              G.encode(e.documentGrid, n.uint32(114).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = D();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.breakType = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.pageSetup = U.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.columns = W.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.elements.push(p.decode(r, r.uint32()));
                continue;
              case 6:
                if (e !== 50) break;
                a.header = K.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                a.footer = K.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 64) break;
                a.startsWithPageBreak = r.bool();
                continue;
              case 9:
                if (e !== 72) break;
                a.pageNumberStart = r.int32();
                continue;
              case 10:
                if (e !== 82) break;
                a.pageNumberFormat = r.string();
                continue;
              case 11:
                if (e !== 88) break;
                a.differentFirstPage = r.bool();
                continue;
              case 12:
                if (e !== 98) break;
                a.firstHeader = K.decode(r, r.uint32());
                continue;
              case 13:
                if (e !== 106) break;
                a.firstFooter = K.decode(r, r.uint32());
                continue;
              case 14:
                if (e !== 114) break;
                a.documentGrid = G.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return X.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = D();
          return (
            (t.id = e.id ?? ``),
            (t.breakType = e.breakType ?? 0),
            (t.pageSetup =
              e.pageSetup !== void 0 && e.pageSetup !== null
                ? U.fromPartial(e.pageSetup)
                : void 0),
            (t.columns =
              e.columns !== void 0 && e.columns !== null
                ? W.fromPartial(e.columns)
                : void 0),
            (t.elements = e.elements?.map((e) => p.fromPartial(e)) || []),
            (t.header =
              e.header !== void 0 && e.header !== null
                ? K.fromPartial(e.header)
                : void 0),
            (t.footer =
              e.footer !== void 0 && e.footer !== null
                ? K.fromPartial(e.footer)
                : void 0),
            (t.startsWithPageBreak = e.startsWithPageBreak ?? !1),
            (t.pageNumberStart = e.pageNumberStart ?? void 0),
            (t.pageNumberFormat = e.pageNumberFormat ?? void 0),
            (t.differentFirstPage = e.differentFirstPage ?? void 0),
            (t.firstHeader =
              e.firstHeader !== void 0 && e.firstHeader !== null
                ? K.fromPartial(e.firstHeader)
                : void 0),
            (t.firstFooter =
              e.firstFooter !== void 0 && e.firstFooter !== null
                ? K.fromPartial(e.firstFooter)
                : void 0),
            (t.documentGrid =
              e.documentGrid !== void 0 && e.documentGrid !== null
                ? G.fromPartial(e.documentGrid)
                : void 0),
            t
          );
        },
      }),
      (Z = {
        encode(e, n = new t()) {
          e.id !== void 0 && n.uint32(10).string(e.id);
          for (let t of e.elements) p.encode(t, n.uint32(18).fork()).join();
          for (let t of e.charts) c.encode(t, n.uint32(26).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = O();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.elements.push(p.decode(r, r.uint32()));
                continue;
              case 3:
                if (e !== 26) break;
                a.charts.push(c.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Z.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = O();
          return (
            (t.id = e.id ?? void 0),
            (t.elements = e.elements?.map((e) => p.fromPartial(e)) || []),
            (t.charts = e.charts?.map((e) => c.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Q = {
        encode(e, n = new t()) {
          return (
            e.id !== void 0 && n.uint32(82).string(e.id),
            e.type !== 0 && n.uint32(8).int32(e.type),
            e.version !== `` && n.uint32(50).string(e.version),
            e.document !== void 0 &&
              N.encode(e.document, n.uint32(18).fork()).join(),
            e.presentation !== void 0 &&
              d.encode(e.presentation, n.uint32(26).fork()).join(),
            e.workbook !== void 0 &&
              g.encode(e.workbook, n.uint32(34).fork()).join(),
            e.playground !== void 0 &&
              Z.encode(e.playground, n.uint32(42).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = le();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 10:
                if (e !== 82) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 8) break;
                a.type = r.int32();
                continue;
              case 6:
                if (e !== 50) break;
                a.version = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.document = N.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.presentation = d.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.workbook = g.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.playground = Z.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Q.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = le();
          return (
            (t.id = e.id ?? void 0),
            (t.type = e.type ?? 0),
            (t.version = e.version ?? ``),
            (t.document =
              e.document !== void 0 && e.document !== null
                ? N.fromPartial(e.document)
                : void 0),
            (t.presentation =
              e.presentation !== void 0 && e.presentation !== null
                ? d.fromPartial(e.presentation)
                : void 0),
            (t.workbook =
              e.workbook !== void 0 && e.workbook !== null
                ? g.fromPartial(e.workbook)
                : void 0),
            (t.playground =
              e.playground !== void 0 && e.playground !== null
                ? Z.fromPartial(e.playground)
                : void 0),
            t
          );
        },
      }),
      ($ = (() => {
        if (typeof globalThis < `u`) return globalThis;
        if (typeof self < `u`) return self;
        if (typeof window < `u`) return window;
        if (typeof global < `u`) return global;
        throw `Unable to locate global object`;
      })()));
  }))();
}
export {
  j as C,
  Z as S,
  ue as T,
  J as _,
  L as a,
  U as b,
  X as c,
  A as d,
  F as f,
  R as g,
  K as h,
  I as i,
  z as l,
  P as m,
  M as n,
  N as o,
  V as p,
  W as r,
  G as s,
  Q as t,
  B as u,
  q as v,
  de as w,
  Y as x,
  H as y,
};
//# sourceMappingURL=document-50c351056424.js.map
