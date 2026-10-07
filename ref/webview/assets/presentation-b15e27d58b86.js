import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DJn as t,
  EJn as n,
  Gqn as r,
  Jqn as i,
  Kqn as a,
  OJn as o,
  SJn as ee,
  TJn as te,
  Vqn as ne,
  Wqn as s,
  Xqn as c,
  cJn as l,
  eJn as re,
  gqn as ie,
  hJn as ae,
  nJn as u,
  rJn as d,
  tJn as f,
  uJn as oe,
  vJn as p,
  xJn as se,
  yJn as ce,
} from "./app-initial-69cd8dbddec5.js";
function le() {
  return { id: ``, kind: 0, title: void 0 };
}
function ue() {
  return {
    assetId: void 0,
    contentType: void 0,
    widthPx: void 0,
    heightPx: void 0,
  };
}
function de() {
  return {
    sheetId: void 0,
    rangeA1: void 0,
    showGridlines: void 0,
    showHeaders: void 0,
    zoom: void 0,
  };
}
function fe() {
  return {
    artifact: void 0,
    workbook: void 0,
    visualization: void 0,
    preview: void 0,
  };
}
function pe() {
  return { stateJson: ``, heightInitialized: !1 };
}
var me, he, ge, _e, ve, ye;
function be() {
  return (be = e(() => {
    (o(),
      (me = (function (e) {
        return (
          (e[(e.ARTIFACT_KIND_UNSPECIFIED = 0)] = `ARTIFACT_KIND_UNSPECIFIED`),
          (e[(e.ARTIFACT_KIND_PRESENTATION = 1)] =
            `ARTIFACT_KIND_PRESENTATION`),
          (e[(e.ARTIFACT_KIND_WORKBOOK = 2)] = `ARTIFACT_KIND_WORKBOOK`),
          (e[(e.ARTIFACT_KIND_DOCUMENT = 3)] = `ARTIFACT_KIND_DOCUMENT`),
          (e[(e.ARTIFACT_KIND_IMAGE = 4)] = `ARTIFACT_KIND_IMAGE`),
          (e[(e.ARTIFACT_KIND_DATA = 5)] = `ARTIFACT_KIND_DATA`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (he = {
        encode(e, n = new t()) {
          return (
            e.id !== `` && n.uint32(10).string(e.id),
            e.kind !== 0 && n.uint32(16).int32(e.kind),
            e.title !== void 0 && n.uint32(26).string(e.title),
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
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.kind = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.title = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return he.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = le();
          return (
            (t.id = e.id ?? ``),
            (t.kind = e.kind ?? 0),
            (t.title = e.title ?? void 0),
            t
          );
        },
      }),
      (ge = {
        encode(e, n = new t()) {
          return (
            e.assetId !== void 0 && n.uint32(10).string(e.assetId),
            e.contentType !== void 0 && n.uint32(18).string(e.contentType),
            e.widthPx !== void 0 && n.uint32(24).int32(e.widthPx),
            e.heightPx !== void 0 && n.uint32(32).int32(e.heightPx),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ue();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.assetId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.contentType = r.string();
                continue;
              case 3:
                if (e !== 24) break;
                a.widthPx = r.int32();
                continue;
              case 4:
                if (e !== 32) break;
                a.heightPx = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ge.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ue();
          return (
            (t.assetId = e.assetId ?? void 0),
            (t.contentType = e.contentType ?? void 0),
            (t.widthPx = e.widthPx ?? void 0),
            (t.heightPx = e.heightPx ?? void 0),
            t
          );
        },
      }),
      (_e = {
        encode(e, n = new t()) {
          return (
            e.sheetId !== void 0 && n.uint32(10).string(e.sheetId),
            e.rangeA1 !== void 0 && n.uint32(18).string(e.rangeA1),
            e.showGridlines !== void 0 && n.uint32(24).bool(e.showGridlines),
            e.showHeaders !== void 0 && n.uint32(32).bool(e.showHeaders),
            e.zoom !== void 0 && n.uint32(41).double(e.zoom),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = de();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.sheetId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.rangeA1 = r.string();
                continue;
              case 3:
                if (e !== 24) break;
                a.showGridlines = r.bool();
                continue;
              case 4:
                if (e !== 32) break;
                a.showHeaders = r.bool();
                continue;
              case 5:
                if (e !== 41) break;
                a.zoom = r.double();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return _e.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = de();
          return (
            (t.sheetId = e.sheetId ?? void 0),
            (t.rangeA1 = e.rangeA1 ?? void 0),
            (t.showGridlines = e.showGridlines ?? void 0),
            (t.showHeaders = e.showHeaders ?? void 0),
            (t.zoom = e.zoom ?? void 0),
            t
          );
        },
      }),
      (ve = {
        encode(e, n = new t()) {
          return (
            e.artifact !== void 0 &&
              he.encode(e.artifact, n.uint32(10).fork()).join(),
            e.workbook !== void 0 &&
              _e.encode(e.workbook, n.uint32(82).fork()).join(),
            e.visualization !== void 0 &&
              ye.encode(e.visualization, n.uint32(90).fork()).join(),
            e.preview !== void 0 &&
              ge.encode(e.preview, n.uint32(162).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = fe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.artifact = he.decode(r, r.uint32());
                continue;
              case 10:
                if (e !== 82) break;
                a.workbook = _e.decode(r, r.uint32());
                continue;
              case 11:
                if (e !== 90) break;
                a.visualization = ye.decode(r, r.uint32());
                continue;
              case 20:
                if (e !== 162) break;
                a.preview = ge.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ve.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = fe();
          return (
            (t.artifact =
              e.artifact !== void 0 && e.artifact !== null
                ? he.fromPartial(e.artifact)
                : void 0),
            (t.workbook =
              e.workbook !== void 0 && e.workbook !== null
                ? _e.fromPartial(e.workbook)
                : void 0),
            (t.visualization =
              e.visualization !== void 0 && e.visualization !== null
                ? ye.fromPartial(e.visualization)
                : void 0),
            (t.preview =
              e.preview !== void 0 && e.preview !== null
                ? ge.fromPartial(e.preview)
                : void 0),
            t
          );
        },
      }),
      (ye = {
        encode(e, n = new t()) {
          return (
            e.stateJson !== `` && n.uint32(10).string(e.stateJson),
            e.heightInitialized !== !1 &&
              n.uint32(16).bool(e.heightInitialized),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = pe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.stateJson = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.heightInitialized = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ye.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = pe();
          return (
            (t.stateJson = e.stateJson ?? ``),
            (t.heightInitialized = e.heightInitialized ?? !1),
            t
          );
        },
      }));
  }))();
}
function xe() {
  return {
    id: void 0,
    displayMode: void 0,
    paragraphProperties: void 0,
    root: void 0,
  };
}
function Se() {
  return { justification: void 0 };
}
function Ce() {
  return {
    id: void 0,
    style: void 0,
    sequence: void 0,
    token: void 0,
    fraction: void 0,
    radical: void 0,
    scripts: void 0,
    nary: void 0,
    delimited: void 0,
    function: void 0,
    matrix: void 0,
    accent: void 0,
    bar: void 0,
    enclosure: void 0,
    limit: void 0,
    phantom: void 0,
    equationArray: void 0,
  };
}
function we() {
  return { children: [] };
}
function Te() {
  return { text: ``, kind: void 0, language: void 0 };
}
function Ee() {
  return {
    bold: void 0,
    italic: void 0,
    fontSize: void 0,
    typeface: void 0,
    language: void 0,
    fill: void 0,
    variant: void 0,
    normalText: void 0,
    literal: void 0,
  };
}
function De() {
  return { kind: void 0, numerator: void 0, denominator: void 0 };
}
function Oe() {
  return { degree: void 0, radicand: void 0, hideDegree: void 0 };
}
function ke() {
  return {
    base: void 0,
    subscript: void 0,
    superscript: void 0,
    presubscript: void 0,
    presuperscript: void 0,
  };
}
function Ae() {
  return {
    operator: ``,
    lowerLimit: void 0,
    upperLimit: void 0,
    body: void 0,
    limitPlacement: void 0,
    hideSubscript: void 0,
    hideSuperscript: void 0,
  };
}
function je() {
  return {
    beginDelimiter: void 0,
    separatorDelimiter: void 0,
    endDelimiter: void 0,
    items: [],
    grow: void 0,
    shape: void 0,
  };
}
function Me() {
  return { name: void 0, argument: void 0 };
}
function Ne() {
  return { justification: void 0 };
}
function Pe() {
  return { cells: [] };
}
function Fe() {
  return { columns: [], rows: [], columnCount: void 0 };
}
function Ie() {
  return { character: ``, base: void 0, position: void 0 };
}
function Le() {
  return { position: void 0, base: void 0 };
}
function Re() {
  return {
    body: void 0,
    hideTop: void 0,
    hideBottom: void 0,
    hideLeft: void 0,
    hideRight: void 0,
    strikeHorizontal: void 0,
    strikeVertical: void 0,
    strikeTopLeftToBottomRight: void 0,
    strikeBottomLeftToTopRight: void 0,
  };
}
function ze() {
  return { kind: void 0, base: void 0, limit: void 0 };
}
function Be() {
  return {
    body: void 0,
    show: void 0,
    zeroWidth: void 0,
    zeroAscent: void 0,
    zeroDescent: void 0,
  };
}
function Ve() {
  return { rows: [], justification: void 0, baseJustification: void 0 };
}
var He,
  Ue,
  We,
  Ge,
  Ke,
  qe,
  Je,
  Ye,
  Xe,
  Ze,
  Qe,
  $e,
  m,
  et,
  tt,
  nt,
  rt,
  it,
  at,
  ot,
  st,
  ct,
  lt,
  ut,
  dt,
  ft,
  pt,
  mt,
  ht,
  gt,
  _t;
function vt() {
  return (vt = e(() => {
    (o(),
      te(),
      (He = (function (e) {
        return (
          (e[(e.MATH_DISPLAY_MODE_UNSPECIFIED = 0)] =
            `MATH_DISPLAY_MODE_UNSPECIFIED`),
          (e[(e.MATH_DISPLAY_MODE_INLINE = 1)] = `MATH_DISPLAY_MODE_INLINE`),
          (e[(e.MATH_DISPLAY_MODE_BLOCK = 2)] = `MATH_DISPLAY_MODE_BLOCK`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Ue = (function (e) {
        return (
          (e[(e.MATH_JUSTIFICATION_UNSPECIFIED = 0)] =
            `MATH_JUSTIFICATION_UNSPECIFIED`),
          (e[(e.MATH_JUSTIFICATION_LEFT = 1)] = `MATH_JUSTIFICATION_LEFT`),
          (e[(e.MATH_JUSTIFICATION_CENTER = 2)] = `MATH_JUSTIFICATION_CENTER`),
          (e[(e.MATH_JUSTIFICATION_RIGHT = 3)] = `MATH_JUSTIFICATION_RIGHT`),
          (e[(e.MATH_JUSTIFICATION_CENTER_GROUP = 4)] =
            `MATH_JUSTIFICATION_CENTER_GROUP`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (We = (function (e) {
        return (
          (e[(e.MATH_TOKEN_KIND_UNSPECIFIED = 0)] =
            `MATH_TOKEN_KIND_UNSPECIFIED`),
          (e[(e.MATH_TOKEN_KIND_IDENTIFIER = 1)] =
            `MATH_TOKEN_KIND_IDENTIFIER`),
          (e[(e.MATH_TOKEN_KIND_NUMBER = 2)] = `MATH_TOKEN_KIND_NUMBER`),
          (e[(e.MATH_TOKEN_KIND_OPERATOR = 3)] = `MATH_TOKEN_KIND_OPERATOR`),
          (e[(e.MATH_TOKEN_KIND_TEXT = 4)] = `MATH_TOKEN_KIND_TEXT`),
          (e[(e.MATH_TOKEN_KIND_SYMBOL = 5)] = `MATH_TOKEN_KIND_SYMBOL`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Ge = (function (e) {
        return (
          (e[(e.MATH_VARIANT_UNSPECIFIED = 0)] = `MATH_VARIANT_UNSPECIFIED`),
          (e[(e.MATH_VARIANT_NORMAL = 1)] = `MATH_VARIANT_NORMAL`),
          (e[(e.MATH_VARIANT_BOLD = 2)] = `MATH_VARIANT_BOLD`),
          (e[(e.MATH_VARIANT_ITALIC = 3)] = `MATH_VARIANT_ITALIC`),
          (e[(e.MATH_VARIANT_BOLD_ITALIC = 4)] = `MATH_VARIANT_BOLD_ITALIC`),
          (e[(e.MATH_VARIANT_SCRIPT = 5)] = `MATH_VARIANT_SCRIPT`),
          (e[(e.MATH_VARIANT_BOLD_SCRIPT = 6)] = `MATH_VARIANT_BOLD_SCRIPT`),
          (e[(e.MATH_VARIANT_FRAKTUR = 7)] = `MATH_VARIANT_FRAKTUR`),
          (e[(e.MATH_VARIANT_DOUBLE_STRUCK = 8)] =
            `MATH_VARIANT_DOUBLE_STRUCK`),
          (e[(e.MATH_VARIANT_SANS_SERIF = 9)] = `MATH_VARIANT_SANS_SERIF`),
          (e[(e.MATH_VARIANT_BOLD_SANS_SERIF = 10)] =
            `MATH_VARIANT_BOLD_SANS_SERIF`),
          (e[(e.MATH_VARIANT_SANS_SERIF_ITALIC = 11)] =
            `MATH_VARIANT_SANS_SERIF_ITALIC`),
          (e[(e.MATH_VARIANT_SANS_SERIF_BOLD_ITALIC = 12)] =
            `MATH_VARIANT_SANS_SERIF_BOLD_ITALIC`),
          (e[(e.MATH_VARIANT_MONOSPACE = 13)] = `MATH_VARIANT_MONOSPACE`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Ke = (function (e) {
        return (
          (e[(e.MATH_FRACTION_KIND_UNSPECIFIED = 0)] =
            `MATH_FRACTION_KIND_UNSPECIFIED`),
          (e[(e.MATH_FRACTION_KIND_BAR = 1)] = `MATH_FRACTION_KIND_BAR`),
          (e[(e.MATH_FRACTION_KIND_SKEWED = 2)] = `MATH_FRACTION_KIND_SKEWED`),
          (e[(e.MATH_FRACTION_KIND_LINEAR = 3)] = `MATH_FRACTION_KIND_LINEAR`),
          (e[(e.MATH_FRACTION_KIND_NO_BAR = 4)] = `MATH_FRACTION_KIND_NO_BAR`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (qe = (function (e) {
        return (
          (e[(e.MATH_LIMIT_PLACEMENT_UNSPECIFIED = 0)] =
            `MATH_LIMIT_PLACEMENT_UNSPECIFIED`),
          (e[(e.MATH_LIMIT_PLACEMENT_SUB_SUP = 1)] =
            `MATH_LIMIT_PLACEMENT_SUB_SUP`),
          (e[(e.MATH_LIMIT_PLACEMENT_UNDER_OVER = 2)] =
            `MATH_LIMIT_PLACEMENT_UNDER_OVER`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Je = (function (e) {
        return (
          (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_UNSPECIFIED = 0)] =
            `MATH_MATRIX_COLUMN_JUSTIFICATION_UNSPECIFIED`),
          (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_LEFT = 1)] =
            `MATH_MATRIX_COLUMN_JUSTIFICATION_LEFT`),
          (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_CENTER = 2)] =
            `MATH_MATRIX_COLUMN_JUSTIFICATION_CENTER`),
          (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_RIGHT = 3)] =
            `MATH_MATRIX_COLUMN_JUSTIFICATION_RIGHT`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Ye = (function (e) {
        return (
          (e[(e.MATH_ACCENT_POSITION_UNSPECIFIED = 0)] =
            `MATH_ACCENT_POSITION_UNSPECIFIED`),
          (e[(e.MATH_ACCENT_POSITION_TOP = 1)] = `MATH_ACCENT_POSITION_TOP`),
          (e[(e.MATH_ACCENT_POSITION_BOTTOM = 2)] =
            `MATH_ACCENT_POSITION_BOTTOM`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Xe = (function (e) {
        return (
          (e[(e.MATH_BAR_POSITION_UNSPECIFIED = 0)] =
            `MATH_BAR_POSITION_UNSPECIFIED`),
          (e[(e.MATH_BAR_POSITION_TOP = 1)] = `MATH_BAR_POSITION_TOP`),
          (e[(e.MATH_BAR_POSITION_BOTTOM = 2)] = `MATH_BAR_POSITION_BOTTOM`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Ze = (function (e) {
        return (
          (e[(e.MATH_LIMIT_KIND_UNSPECIFIED = 0)] =
            `MATH_LIMIT_KIND_UNSPECIFIED`),
          (e[(e.MATH_LIMIT_KIND_LOWER = 1)] = `MATH_LIMIT_KIND_LOWER`),
          (e[(e.MATH_LIMIT_KIND_UPPER = 2)] = `MATH_LIMIT_KIND_UPPER`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (Qe = {
        encode(e, n = new t()) {
          return (
            e.id !== void 0 && n.uint32(10).string(e.id),
            e.displayMode !== void 0 && n.uint32(16).int32(e.displayMode),
            e.paragraphProperties !== void 0 &&
              $e.encode(e.paragraphProperties, n.uint32(26).fork()).join(),
            e.root !== void 0 && m.encode(e.root, n.uint32(34).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = xe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.displayMode = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.paragraphProperties = $e.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.root = m.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Qe.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = xe();
          return (
            (t.id = e.id ?? void 0),
            (t.displayMode = e.displayMode ?? void 0),
            (t.paragraphProperties =
              e.paragraphProperties !== void 0 && e.paragraphProperties !== null
                ? $e.fromPartial(e.paragraphProperties)
                : void 0),
            (t.root =
              e.root !== void 0 && e.root !== null
                ? m.fromPartial(e.root)
                : void 0),
            t
          );
        },
      }),
      ($e = {
        encode(e, n = new t()) {
          return (
            e.justification !== void 0 && n.uint32(8).int32(e.justification),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Se();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.justification = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return $e.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Se();
          return ((t.justification = e.justification ?? void 0), t);
        },
      }),
      (m = {
        encode(e, n = new t()) {
          return (
            e.id !== void 0 && n.uint32(10).string(e.id),
            e.style !== void 0 &&
              nt.encode(e.style, n.uint32(18).fork()).join(),
            e.sequence !== void 0 &&
              et.encode(e.sequence, n.uint32(26).fork()).join(),
            e.token !== void 0 &&
              tt.encode(e.token, n.uint32(34).fork()).join(),
            e.fraction !== void 0 &&
              rt.encode(e.fraction, n.uint32(42).fork()).join(),
            e.radical !== void 0 &&
              it.encode(e.radical, n.uint32(50).fork()).join(),
            e.scripts !== void 0 &&
              at.encode(e.scripts, n.uint32(58).fork()).join(),
            e.nary !== void 0 && ot.encode(e.nary, n.uint32(66).fork()).join(),
            e.delimited !== void 0 &&
              st.encode(e.delimited, n.uint32(74).fork()).join(),
            e.function !== void 0 &&
              ct.encode(e.function, n.uint32(82).fork()).join(),
            e.matrix !== void 0 &&
              dt.encode(e.matrix, n.uint32(90).fork()).join(),
            e.accent !== void 0 &&
              ft.encode(e.accent, n.uint32(98).fork()).join(),
            e.bar !== void 0 && pt.encode(e.bar, n.uint32(106).fork()).join(),
            e.enclosure !== void 0 &&
              mt.encode(e.enclosure, n.uint32(114).fork()).join(),
            e.limit !== void 0 &&
              ht.encode(e.limit, n.uint32(122).fork()).join(),
            e.phantom !== void 0 &&
              gt.encode(e.phantom, n.uint32(130).fork()).join(),
            e.equationArray !== void 0 &&
              _t.encode(e.equationArray, n.uint32(138).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ce();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.style = nt.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.sequence = et.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.token = tt.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.fraction = rt.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.radical = it.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                a.scripts = at.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 66) break;
                a.nary = ot.decode(r, r.uint32());
                continue;
              case 9:
                if (e !== 74) break;
                a.delimited = st.decode(r, r.uint32());
                continue;
              case 10:
                if (e !== 82) break;
                a.function = ct.decode(r, r.uint32());
                continue;
              case 11:
                if (e !== 90) break;
                a.matrix = dt.decode(r, r.uint32());
                continue;
              case 12:
                if (e !== 98) break;
                a.accent = ft.decode(r, r.uint32());
                continue;
              case 13:
                if (e !== 106) break;
                a.bar = pt.decode(r, r.uint32());
                continue;
              case 14:
                if (e !== 114) break;
                a.enclosure = mt.decode(r, r.uint32());
                continue;
              case 15:
                if (e !== 122) break;
                a.limit = ht.decode(r, r.uint32());
                continue;
              case 16:
                if (e !== 130) break;
                a.phantom = gt.decode(r, r.uint32());
                continue;
              case 17:
                if (e !== 138) break;
                a.equationArray = _t.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return m.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ce();
          return (
            (t.id = e.id ?? void 0),
            (t.style =
              e.style !== void 0 && e.style !== null
                ? nt.fromPartial(e.style)
                : void 0),
            (t.sequence =
              e.sequence !== void 0 && e.sequence !== null
                ? et.fromPartial(e.sequence)
                : void 0),
            (t.token =
              e.token !== void 0 && e.token !== null
                ? tt.fromPartial(e.token)
                : void 0),
            (t.fraction =
              e.fraction !== void 0 && e.fraction !== null
                ? rt.fromPartial(e.fraction)
                : void 0),
            (t.radical =
              e.radical !== void 0 && e.radical !== null
                ? it.fromPartial(e.radical)
                : void 0),
            (t.scripts =
              e.scripts !== void 0 && e.scripts !== null
                ? at.fromPartial(e.scripts)
                : void 0),
            (t.nary =
              e.nary !== void 0 && e.nary !== null
                ? ot.fromPartial(e.nary)
                : void 0),
            (t.delimited =
              e.delimited !== void 0 && e.delimited !== null
                ? st.fromPartial(e.delimited)
                : void 0),
            (t.function =
              e.function !== void 0 && e.function !== null
                ? ct.fromPartial(e.function)
                : void 0),
            (t.matrix =
              e.matrix !== void 0 && e.matrix !== null
                ? dt.fromPartial(e.matrix)
                : void 0),
            (t.accent =
              e.accent !== void 0 && e.accent !== null
                ? ft.fromPartial(e.accent)
                : void 0),
            (t.bar =
              e.bar !== void 0 && e.bar !== null
                ? pt.fromPartial(e.bar)
                : void 0),
            (t.enclosure =
              e.enclosure !== void 0 && e.enclosure !== null
                ? mt.fromPartial(e.enclosure)
                : void 0),
            (t.limit =
              e.limit !== void 0 && e.limit !== null
                ? ht.fromPartial(e.limit)
                : void 0),
            (t.phantom =
              e.phantom !== void 0 && e.phantom !== null
                ? gt.fromPartial(e.phantom)
                : void 0),
            (t.equationArray =
              e.equationArray !== void 0 && e.equationArray !== null
                ? _t.fromPartial(e.equationArray)
                : void 0),
            t
          );
        },
      }),
      (et = {
        encode(e, n = new t()) {
          for (let t of e.children) m.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = we();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.children.push(m.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return et.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = we();
          return (
            (t.children = e.children?.map((e) => m.fromPartial(e)) || []),
            t
          );
        },
      }),
      (tt = {
        encode(e, n = new t()) {
          return (
            e.text !== `` && n.uint32(10).string(e.text),
            e.kind !== void 0 && n.uint32(16).int32(e.kind),
            e.language !== void 0 && n.uint32(26).string(e.language),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Te();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.text = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.kind = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.language = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return tt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Te();
          return (
            (t.text = e.text ?? ``),
            (t.kind = e.kind ?? void 0),
            (t.language = e.language ?? void 0),
            t
          );
        },
      }),
      (nt = {
        encode(e, n = new t()) {
          return (
            e.bold !== void 0 && n.uint32(8).bool(e.bold),
            e.italic !== void 0 && n.uint32(16).bool(e.italic),
            e.fontSize !== void 0 && n.uint32(24).int32(e.fontSize),
            e.typeface !== void 0 && n.uint32(34).string(e.typeface),
            e.language !== void 0 && n.uint32(42).string(e.language),
            e.fill !== void 0 && c.encode(e.fill, n.uint32(50).fork()).join(),
            e.variant !== void 0 && n.uint32(56).int32(e.variant),
            e.normalText !== void 0 && n.uint32(64).bool(e.normalText),
            e.literal !== void 0 && n.uint32(72).bool(e.literal),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ee();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.bold = r.bool();
                continue;
              case 2:
                if (e !== 16) break;
                a.italic = r.bool();
                continue;
              case 3:
                if (e !== 24) break;
                a.fontSize = r.int32();
                continue;
              case 4:
                if (e !== 34) break;
                a.typeface = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.language = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.fill = c.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 56) break;
                a.variant = r.int32();
                continue;
              case 8:
                if (e !== 64) break;
                a.normalText = r.bool();
                continue;
              case 9:
                if (e !== 72) break;
                a.literal = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return nt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ee();
          return (
            (t.bold = e.bold ?? void 0),
            (t.italic = e.italic ?? void 0),
            (t.fontSize = e.fontSize ?? void 0),
            (t.typeface = e.typeface ?? void 0),
            (t.language = e.language ?? void 0),
            (t.fill =
              e.fill !== void 0 && e.fill !== null
                ? c.fromPartial(e.fill)
                : void 0),
            (t.variant = e.variant ?? void 0),
            (t.normalText = e.normalText ?? void 0),
            (t.literal = e.literal ?? void 0),
            t
          );
        },
      }),
      (rt = {
        encode(e, n = new t()) {
          return (
            e.kind !== void 0 && n.uint32(8).int32(e.kind),
            e.numerator !== void 0 &&
              m.encode(e.numerator, n.uint32(18).fork()).join(),
            e.denominator !== void 0 &&
              m.encode(e.denominator, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = De();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.kind = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.numerator = m.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.denominator = m.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return rt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = De();
          return (
            (t.kind = e.kind ?? void 0),
            (t.numerator =
              e.numerator !== void 0 && e.numerator !== null
                ? m.fromPartial(e.numerator)
                : void 0),
            (t.denominator =
              e.denominator !== void 0 && e.denominator !== null
                ? m.fromPartial(e.denominator)
                : void 0),
            t
          );
        },
      }),
      (it = {
        encode(e, n = new t()) {
          return (
            e.degree !== void 0 &&
              m.encode(e.degree, n.uint32(10).fork()).join(),
            e.radicand !== void 0 &&
              m.encode(e.radicand, n.uint32(18).fork()).join(),
            e.hideDegree !== void 0 && n.uint32(24).bool(e.hideDegree),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Oe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.degree = m.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.radicand = m.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 24) break;
                a.hideDegree = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return it.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Oe();
          return (
            (t.degree =
              e.degree !== void 0 && e.degree !== null
                ? m.fromPartial(e.degree)
                : void 0),
            (t.radicand =
              e.radicand !== void 0 && e.radicand !== null
                ? m.fromPartial(e.radicand)
                : void 0),
            (t.hideDegree = e.hideDegree ?? void 0),
            t
          );
        },
      }),
      (at = {
        encode(e, n = new t()) {
          return (
            e.base !== void 0 && m.encode(e.base, n.uint32(10).fork()).join(),
            e.subscript !== void 0 &&
              m.encode(e.subscript, n.uint32(18).fork()).join(),
            e.superscript !== void 0 &&
              m.encode(e.superscript, n.uint32(26).fork()).join(),
            e.presubscript !== void 0 &&
              m.encode(e.presubscript, n.uint32(34).fork()).join(),
            e.presuperscript !== void 0 &&
              m.encode(e.presuperscript, n.uint32(42).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ke();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.base = m.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.subscript = m.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.superscript = m.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.presubscript = m.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.presuperscript = m.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return at.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ke();
          return (
            (t.base =
              e.base !== void 0 && e.base !== null
                ? m.fromPartial(e.base)
                : void 0),
            (t.subscript =
              e.subscript !== void 0 && e.subscript !== null
                ? m.fromPartial(e.subscript)
                : void 0),
            (t.superscript =
              e.superscript !== void 0 && e.superscript !== null
                ? m.fromPartial(e.superscript)
                : void 0),
            (t.presubscript =
              e.presubscript !== void 0 && e.presubscript !== null
                ? m.fromPartial(e.presubscript)
                : void 0),
            (t.presuperscript =
              e.presuperscript !== void 0 && e.presuperscript !== null
                ? m.fromPartial(e.presuperscript)
                : void 0),
            t
          );
        },
      }),
      (ot = {
        encode(e, n = new t()) {
          return (
            e.operator !== `` && n.uint32(10).string(e.operator),
            e.lowerLimit !== void 0 &&
              m.encode(e.lowerLimit, n.uint32(18).fork()).join(),
            e.upperLimit !== void 0 &&
              m.encode(e.upperLimit, n.uint32(26).fork()).join(),
            e.body !== void 0 && m.encode(e.body, n.uint32(34).fork()).join(),
            e.limitPlacement !== void 0 && n.uint32(40).int32(e.limitPlacement),
            e.hideSubscript !== void 0 && n.uint32(48).bool(e.hideSubscript),
            e.hideSuperscript !== void 0 &&
              n.uint32(56).bool(e.hideSuperscript),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ae();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.operator = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.lowerLimit = m.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.upperLimit = m.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.body = m.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 40) break;
                a.limitPlacement = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.hideSubscript = r.bool();
                continue;
              case 7:
                if (e !== 56) break;
                a.hideSuperscript = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ot.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ae();
          return (
            (t.operator = e.operator ?? ``),
            (t.lowerLimit =
              e.lowerLimit !== void 0 && e.lowerLimit !== null
                ? m.fromPartial(e.lowerLimit)
                : void 0),
            (t.upperLimit =
              e.upperLimit !== void 0 && e.upperLimit !== null
                ? m.fromPartial(e.upperLimit)
                : void 0),
            (t.body =
              e.body !== void 0 && e.body !== null
                ? m.fromPartial(e.body)
                : void 0),
            (t.limitPlacement = e.limitPlacement ?? void 0),
            (t.hideSubscript = e.hideSubscript ?? void 0),
            (t.hideSuperscript = e.hideSuperscript ?? void 0),
            t
          );
        },
      }),
      (st = {
        encode(e, n = new t()) {
          (e.beginDelimiter !== void 0 && n.uint32(10).string(e.beginDelimiter),
            e.separatorDelimiter !== void 0 &&
              n.uint32(18).string(e.separatorDelimiter),
            e.endDelimiter !== void 0 && n.uint32(26).string(e.endDelimiter));
          for (let t of e.items) m.encode(t, n.uint32(34).fork()).join();
          return (
            e.grow !== void 0 && n.uint32(40).bool(e.grow),
            e.shape !== void 0 && n.uint32(50).string(e.shape),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = je();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.beginDelimiter = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.separatorDelimiter = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.endDelimiter = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.items.push(m.decode(r, r.uint32()));
                continue;
              case 5:
                if (e !== 40) break;
                a.grow = r.bool();
                continue;
              case 6:
                if (e !== 50) break;
                a.shape = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return st.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = je();
          return (
            (t.beginDelimiter = e.beginDelimiter ?? void 0),
            (t.separatorDelimiter = e.separatorDelimiter ?? void 0),
            (t.endDelimiter = e.endDelimiter ?? void 0),
            (t.items = e.items?.map((e) => m.fromPartial(e)) || []),
            (t.grow = e.grow ?? void 0),
            (t.shape = e.shape ?? void 0),
            t
          );
        },
      }),
      (ct = {
        encode(e, n = new t()) {
          return (
            e.name !== void 0 && m.encode(e.name, n.uint32(10).fork()).join(),
            e.argument !== void 0 &&
              m.encode(e.argument, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Me();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.name = m.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.argument = m.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ct.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Me();
          return (
            (t.name =
              e.name !== void 0 && e.name !== null
                ? m.fromPartial(e.name)
                : void 0),
            (t.argument =
              e.argument !== void 0 && e.argument !== null
                ? m.fromPartial(e.argument)
                : void 0),
            t
          );
        },
      }),
      (lt = {
        encode(e, n = new t()) {
          return (
            e.justification !== void 0 && n.uint32(8).int32(e.justification),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ne();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.justification = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return lt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ne();
          return ((t.justification = e.justification ?? void 0), t);
        },
      }),
      (ut = {
        encode(e, n = new t()) {
          for (let t of e.cells) m.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Pe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.cells.push(m.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ut.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Pe();
          return ((t.cells = e.cells?.map((e) => m.fromPartial(e)) || []), t);
        },
      }),
      (dt = {
        encode(e, n = new t()) {
          for (let t of e.columns) lt.encode(t, n.uint32(10).fork()).join();
          for (let t of e.rows) ut.encode(t, n.uint32(18).fork()).join();
          return (
            e.columnCount !== void 0 && n.uint32(24).int32(e.columnCount),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Fe();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.columns.push(lt.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 18) break;
                a.rows.push(ut.decode(r, r.uint32()));
                continue;
              case 3:
                if (e !== 24) break;
                a.columnCount = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return dt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Fe();
          return (
            (t.columns = e.columns?.map((e) => lt.fromPartial(e)) || []),
            (t.rows = e.rows?.map((e) => ut.fromPartial(e)) || []),
            (t.columnCount = e.columnCount ?? void 0),
            t
          );
        },
      }),
      (ft = {
        encode(e, n = new t()) {
          return (
            e.character !== `` && n.uint32(10).string(e.character),
            e.base !== void 0 && m.encode(e.base, n.uint32(18).fork()).join(),
            e.position !== void 0 && n.uint32(24).int32(e.position),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ie();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.character = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.base = m.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 24) break;
                a.position = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ft.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ie();
          return (
            (t.character = e.character ?? ``),
            (t.base =
              e.base !== void 0 && e.base !== null
                ? m.fromPartial(e.base)
                : void 0),
            (t.position = e.position ?? void 0),
            t
          );
        },
      }),
      (pt = {
        encode(e, n = new t()) {
          return (
            e.position !== void 0 && n.uint32(8).int32(e.position),
            e.base !== void 0 && m.encode(e.base, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Le();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.position = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.base = m.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return pt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Le();
          return (
            (t.position = e.position ?? void 0),
            (t.base =
              e.base !== void 0 && e.base !== null
                ? m.fromPartial(e.base)
                : void 0),
            t
          );
        },
      }),
      (mt = {
        encode(e, n = new t()) {
          return (
            e.body !== void 0 && m.encode(e.body, n.uint32(10).fork()).join(),
            e.hideTop !== void 0 && n.uint32(16).bool(e.hideTop),
            e.hideBottom !== void 0 && n.uint32(24).bool(e.hideBottom),
            e.hideLeft !== void 0 && n.uint32(32).bool(e.hideLeft),
            e.hideRight !== void 0 && n.uint32(40).bool(e.hideRight),
            e.strikeHorizontal !== void 0 &&
              n.uint32(48).bool(e.strikeHorizontal),
            e.strikeVertical !== void 0 && n.uint32(56).bool(e.strikeVertical),
            e.strikeTopLeftToBottomRight !== void 0 &&
              n.uint32(64).bool(e.strikeTopLeftToBottomRight),
            e.strikeBottomLeftToTopRight !== void 0 &&
              n.uint32(72).bool(e.strikeBottomLeftToTopRight),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Re();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.body = m.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 16) break;
                a.hideTop = r.bool();
                continue;
              case 3:
                if (e !== 24) break;
                a.hideBottom = r.bool();
                continue;
              case 4:
                if (e !== 32) break;
                a.hideLeft = r.bool();
                continue;
              case 5:
                if (e !== 40) break;
                a.hideRight = r.bool();
                continue;
              case 6:
                if (e !== 48) break;
                a.strikeHorizontal = r.bool();
                continue;
              case 7:
                if (e !== 56) break;
                a.strikeVertical = r.bool();
                continue;
              case 8:
                if (e !== 64) break;
                a.strikeTopLeftToBottomRight = r.bool();
                continue;
              case 9:
                if (e !== 72) break;
                a.strikeBottomLeftToTopRight = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return mt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Re();
          return (
            (t.body =
              e.body !== void 0 && e.body !== null
                ? m.fromPartial(e.body)
                : void 0),
            (t.hideTop = e.hideTop ?? void 0),
            (t.hideBottom = e.hideBottom ?? void 0),
            (t.hideLeft = e.hideLeft ?? void 0),
            (t.hideRight = e.hideRight ?? void 0),
            (t.strikeHorizontal = e.strikeHorizontal ?? void 0),
            (t.strikeVertical = e.strikeVertical ?? void 0),
            (t.strikeTopLeftToBottomRight =
              e.strikeTopLeftToBottomRight ?? void 0),
            (t.strikeBottomLeftToTopRight =
              e.strikeBottomLeftToTopRight ?? void 0),
            t
          );
        },
      }),
      (ht = {
        encode(e, n = new t()) {
          return (
            e.kind !== void 0 && n.uint32(8).int32(e.kind),
            e.base !== void 0 && m.encode(e.base, n.uint32(18).fork()).join(),
            e.limit !== void 0 && m.encode(e.limit, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ze();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.kind = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.base = m.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.limit = m.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ht.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ze();
          return (
            (t.kind = e.kind ?? void 0),
            (t.base =
              e.base !== void 0 && e.base !== null
                ? m.fromPartial(e.base)
                : void 0),
            (t.limit =
              e.limit !== void 0 && e.limit !== null
                ? m.fromPartial(e.limit)
                : void 0),
            t
          );
        },
      }),
      (gt = {
        encode(e, n = new t()) {
          return (
            e.body !== void 0 && m.encode(e.body, n.uint32(10).fork()).join(),
            e.show !== void 0 && n.uint32(16).bool(e.show),
            e.zeroWidth !== void 0 && n.uint32(24).bool(e.zeroWidth),
            e.zeroAscent !== void 0 && n.uint32(32).bool(e.zeroAscent),
            e.zeroDescent !== void 0 && n.uint32(40).bool(e.zeroDescent),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Be();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.body = m.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 16) break;
                a.show = r.bool();
                continue;
              case 3:
                if (e !== 24) break;
                a.zeroWidth = r.bool();
                continue;
              case 4:
                if (e !== 32) break;
                a.zeroAscent = r.bool();
                continue;
              case 5:
                if (e !== 40) break;
                a.zeroDescent = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return gt.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Be();
          return (
            (t.body =
              e.body !== void 0 && e.body !== null
                ? m.fromPartial(e.body)
                : void 0),
            (t.show = e.show ?? void 0),
            (t.zeroWidth = e.zeroWidth ?? void 0),
            (t.zeroAscent = e.zeroAscent ?? void 0),
            (t.zeroDescent = e.zeroDescent ?? void 0),
            t
          );
        },
      }),
      (_t = {
        encode(e, n = new t()) {
          for (let t of e.rows) m.encode(t, n.uint32(10).fork()).join();
          return (
            e.justification !== void 0 && n.uint32(16).int32(e.justification),
            e.baseJustification !== void 0 &&
              n.uint32(26).string(e.baseJustification),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ve();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.rows.push(m.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 16) break;
                a.justification = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.baseJustification = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return _t.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ve();
          return (
            (t.rows = e.rows?.map((e) => m.fromPartial(e)) || []),
            (t.justification = e.justification ?? void 0),
            (t.baseJustification = e.baseJustification ?? void 0),
            t
          );
        },
      }));
  }))();
}
function yt() {
  return {
    id: void 0,
    slides: [],
    theme: void 0,
    layouts: [],
    charts: [],
    images: [],
    contentReferences: [],
    people: [],
    threads: [],
    fonts: [],
    defaultTextStyle: void 0,
    textStyles: [],
    tableStyles: void 0,
    viewProperties: void 0,
    firstSlideNumber: void 0,
  };
}
function bt() {
  return { levels: [] };
}
function xt() {
  return {
    type: 0,
    contentType: ``,
    data: new Uint8Array(),
    subsetted: void 0,
  };
}
function St() {
  return { name: void 0, altName: void 0, family: void 0, embeddedFonts: [] };
}
function Ct() {
  return {
    colorScheme: void 0,
    backgroundFillStyleList: [],
    fillStyleList: [],
    lineStyleList: [],
    effectStyleList: [],
    fontScheme: void 0,
    name: void 0,
    objectDefaults: void 0,
  };
}
function wt() {
  return { shape: void 0, line: void 0, text: void 0 };
}
function Tt() {
  return { name: ``, colors: [] };
}
function Et() {
  return { name: ``, color: void 0 };
}
function Dt() {
  return { defaultStyleId: void 0, outerXml: void 0, definitions: [] };
}
function Ot() {
  return {
    gridSpacingCxEmu: void 0,
    gridSpacingCyEmu: void 0,
    slideViewSnapToGrid: void 0,
    slideViewSnapToObjects: void 0,
    slideViewShowGuides: void 0,
  };
}
function kt() {
  return {
    id: void 0,
    name: void 0,
    orientation: 0,
    position: void 0,
    userDrawn: void 0,
    color: void 0,
  };
}
function At() {
  return {
    slideNumber: void 0,
    header: void 0,
    footer: void 0,
    dateTime: void 0,
  };
}
function jt() {
  return {
    id: ``,
    innerXml: void 0,
    outerXml: void 0,
    name: ``,
    type: ``,
    background: void 0,
    elements: [],
    bodyLevelStyles: [],
    titleLevelStyles: [],
    otherLevelStyles: [],
    parentLayoutId: ``,
    colorMap: void 0,
    theme: void 0,
    showMasterShapes: void 0,
    showMasterPlaceholderAnimations: void 0,
    matchingName: void 0,
    preserve: void 0,
    userDrawn: void 0,
    furnitureVisibility: void 0,
    slideGuides: [],
  };
}
function Mt() {
  return {
    index: 0,
    useLayoutId: ``,
    elements: [],
    widthEmu: 0,
    heightEmu: 0,
    innerXml: void 0,
    outerXml: void 0,
    background: void 0,
    id: ``,
    notesSlide: void 0,
    creationId: void 0,
    showMasterShapes: void 0,
    colorMap: void 0,
    show: void 0,
  };
}
function Nt() {
  return {
    bbox: void 0,
    zIndex: void 0,
    innerXml: void 0,
    outerXml: void 0,
    shape: void 0,
    image: void 0,
    chartReference: void 0,
    video: void 0,
    table: void 0,
    imageReference: void 0,
    codeBlock: void 0,
    embeddedArtifact: void 0,
    smartArt: void 0,
    paragraphs: [],
    name: void 0,
    type: 0,
    placeholderIndex: void 0,
    placeholderType: void 0,
    textStyle: void 0,
    effects: [],
    children: [],
    groupChildBbox: void 0,
    levelsStyles: [],
    fill: void 0,
    line: void 0,
    scene3d: void 0,
    shape3d: void 0,
    imageMask: void 0,
    lineReference: void 0,
    fillReference: void 0,
    effectReference: void 0,
    fontReference: void 0,
    hyperlink: void 0,
    id: ``,
    creationId: void 0,
    placement: void 0,
    connector: void 0,
    citations: [],
    hidden: void 0,
    placeholderHasCustomPrompt: void 0,
    pictureHasPresetGeometry: void 0,
    useBackgroundFill: void 0,
  };
}
function Pt() {
  return { index: ``, color: void 0 };
}
function Ft() {
  return { camera: void 0, lightRig: void 0 };
}
function It() {
  return {
    zEmu: void 0,
    extrusionHeightEmu: void 0,
    contourWidthEmu: void 0,
    presetMaterial: void 0,
    bevelTop: void 0,
    bevelBottom: void 0,
    extrusionColor: void 0,
    contourColor: void 0,
  };
}
function Lt() {
  return { widthEmu: void 0, heightEmu: void 0, preset: void 0 };
}
function Rt() {
  return { preset: ``, rotation: void 0 };
}
function zt() {
  return { rig: ``, direction: ``, rotation: void 0 };
}
function Bt() {
  return { latitude: void 0, longitude: void 0, revolution: void 0 };
}
function Vt() {
  return { id: `` };
}
function Ht() {
  return { embeddedView: void 0, previewImageReference: void 0 };
}
function Ut() {
  return { dataModel: void 0, layoutNode: void 0 };
}
function Wt() {
  return { name: void 0, styleLabel: void 0, children: [] };
}
function Gt() {
  return {
    layoutNode: void 0,
    algorithm: void 0,
    shape: void 0,
    presentationOf: void 0,
    forEach: void 0,
    choose: void 0,
    constraints: void 0,
    rules: void 0,
  };
}
function Kt() {
  return { type: ``, parameters: [] };
}
function qt() {
  return { type: ``, value: void 0 };
}
function Jt() {
  return { type: void 0 };
}
function Yt() {
  return { axes: [], pointTypes: [], starts: [], counts: [], steps: [] };
}
function Xt() {
  return { iterator: void 0 };
}
function Zt() {
  return { reference: void 0, iterator: void 0, children: [] };
}
function Qt() {
  return { branches: [] };
}
function $t() {
  return {
    isElse: !1,
    iterator: void 0,
    function: void 0,
    argument: void 0,
    operator: void 0,
    value: void 0,
    children: [],
  };
}
function en() {
  return { constraints: [] };
}
function tn() {
  return {
    type: ``,
    forTarget: void 0,
    forName: void 0,
    pointType: void 0,
    referenceType: void 0,
    referenceFor: void 0,
    referenceForName: void 0,
    referencePointType: void 0,
    operator: void 0,
    value: void 0,
    factor: void 0,
  };
}
function nn() {
  return { rules: [] };
}
function rn() {
  return {
    type: ``,
    forTarget: void 0,
    forName: void 0,
    value: void 0,
    factor: void 0,
    max: void 0,
  };
}
function an() {
  return { points: [], connections: [] };
}
function on() {
  return { modelId: ``, type: void 0, connectionId: void 0, paragraphs: [] };
}
function sn() {
  return {
    modelId: ``,
    type: void 0,
    sourceId: ``,
    destinationId: ``,
    sourcePosition: 0,
    destinationPosition: 0,
    parentTransitionId: void 0,
    siblingTransitionId: void 0,
    presentationId: void 0,
  };
}
function cn() {
  return { type: 0, side: void 0 };
}
function ln() {
  return {
    type: 0,
    anchorParagraphId: void 0,
    horizontalRelativeFrom: void 0,
    verticalRelativeFrom: void 0,
    xOffsetEmu: void 0,
    yOffsetEmu: void 0,
    horizontalAlignment: void 0,
    verticalAlignment: void 0,
    wrap: void 0,
    distanceTopEmu: void 0,
    distanceBottomEmu: void 0,
    distanceLeftEmu: void 0,
    distanceRightEmu: void 0,
    behindDocument: void 0,
    layoutInCell: void 0,
    allowOverlap: void 0,
    relativeHeight: void 0,
    locked: void 0,
  };
}
function un() {
  return {
    fromElementId: ``,
    fromIdx: 0,
    toElementId: ``,
    toIdx: 0,
    lineStyle: void 0,
  };
}
function dn() {
  return { rows: [], columnWidths: [], properties: void 0 };
}
function fn() {
  return {
    fill: void 0,
    rightToLeft: void 0,
    firstRow: void 0,
    firstColumn: void 0,
    lastRow: void 0,
    lastColumn: void 0,
    bandedRows: void 0,
    bandedColumns: void 0,
    styleId: void 0,
    effects: [],
    styleXml: void 0,
    alignment: void 0,
    borders: void 0,
    cellMargins: void 0,
    keepTogether: void 0,
    fillReference: void 0,
    effectReference: void 0,
  };
}
function pn() {
  return { line: void 0, none: void 0, lineReference: void 0 };
}
function mn() {
  return {
    top: void 0,
    right: void 0,
    bottom: void 0,
    left: void 0,
    insideHorizontal: void 0,
    insideVertical: void 0,
  };
}
function hn() {
  return {
    top: void 0,
    right: void 0,
    bottom: void 0,
    left: void 0,
    diagonalDown: void 0,
    diagonalUp: void 0,
  };
}
function gn() {
  return { left: void 0, right: void 0, top: void 0, bottom: void 0 };
}
function _n() {
  return {
    id: void 0,
    text: ``,
    textStyle: void 0,
    paragraphs: [],
    levelsStyles: [],
    fill: void 0,
    lines: void 0,
    gridSpan: void 0,
    rowSpan: void 0,
    horizontalMerge: void 0,
    verticalMerge: void 0,
    textDirection: void 0,
    marginLeft: void 0,
    marginRight: void 0,
    marginTop: void 0,
    marginBottom: void 0,
    anchor: void 0,
    anchorCenter: void 0,
    horizontalOverflow: void 0,
    elements: [],
  };
}
function vn() {
  return {
    top: void 0,
    right: void 0,
    bottom: void 0,
    left: void 0,
    diagonalDown: void 0,
    diagonalUp: void 0,
  };
}
function yn() {
  return { id: void 0, cells: [], heightEmu: void 0 };
}
function bn() {
  return {
    textStyle: void 0,
    paragraphStyle: void 0,
    fill: void 0,
    lines: void 0,
    marginLeft: void 0,
    marginRight: void 0,
    marginTop: void 0,
    marginBottom: void 0,
    anchor: void 0,
    textDirection: void 0,
    borders: void 0,
    fillReference: void 0,
  };
}
function xn() {
  return {
    tableProperties: void 0,
    cellStyle: void 0,
    textStyle: void 0,
    paragraphStyle: void 0,
    spaceBefore: void 0,
    spaceAfter: void 0,
  };
}
function Sn() {
  return { condition: 0, style: void 0 };
}
function Cn() {
  return {
    id: ``,
    name: ``,
    basedOn: void 0,
    wholeTable: void 0,
    conditionalStyles: [],
  };
}
function wn() {
  return {
    id: void 0,
    runs: [],
    textStyle: void 0,
    bulletCharacter: void 0,
    marginLeft: void 0,
    indent: void 0,
    spaceAfter: void 0,
    spaceBefore: void 0,
    styleId: void 0,
    paragraphStyle: void 0,
    docxSectionBreakCarrier: void 0,
    inlineNodes: [],
    level: void 0,
    endParagraphTextStyle: void 0,
  };
}
function Tn() {
  return { textRun: void 0, math: void 0 };
}
function En() {
  return {
    id: void 0,
    text: ``,
    textStyle: void 0,
    hyperlink: void 0,
    citations: [],
    reviewMarkIds: [],
    styleId: void 0,
    fieldType: void 0,
  };
}
function Dn() {
  return { uri: ``, isExternal: !1, action: `` };
}
function On() {
  return { effects: [] };
}
function kn() {
  return {
    type: 0,
    shadow: void 0,
    glow: void 0,
    reflection: void 0,
    softEdges: void 0,
  };
}
function An() {
  return { color: void 0, radiusEmu: void 0 };
}
function jn() {
  return { radiusEmu: void 0 };
}
function Mn() {
  return {
    blurRadiusEmu: void 0,
    startAlpha: void 0,
    startPosition: void 0,
    endAlpha: void 0,
    endPosition: void 0,
    distanceEmu: void 0,
    direction: void 0,
    fadeDirection: void 0,
    horizontalScale: void 0,
    verticalScale: void 0,
    horizontalSkew: void 0,
    verticalSkew: void 0,
    alignment: void 0,
    rotateWithShape: void 0,
    alignmentType: void 0,
  };
}
function Nn() {
  return { anchor: `` };
}
function Pn() {
  return {
    geometry: 0,
    fill: void 0,
    line: void 0,
    adjustmentList: [],
    rectFormula: void 0,
    customPaths: [],
    customGeometryGuides: [],
  };
}
function Fn() {
  return { name: ``, formula: `` };
}
function In() {
  return {
    geometry: ``,
    cropLeft: 0,
    cropTop: 0,
    cropRight: 0,
    cropBottom: 0,
    adjustmentList: [],
  };
}
function Ln() {
  return { contentType: ``, data: new Uint8Array(), mask: void 0, alt: `` };
}
function Rn() {
  return { contentType: ``, data: new Uint8Array(), mask: void 0, alt: `` };
}
function zn() {
  return {
    accent1: ``,
    accent2: ``,
    accent3: ``,
    accent4: ``,
    accent5: ``,
    accent6: ``,
    bg1: ``,
    bg2: ``,
    tx1: ``,
    tx2: ``,
    hlink: ``,
    folHlink: ``,
  };
}
function Bn() {
  return { t: ``, l: ``, r: ``, b: `` };
}
function Vn() {
  return { x: 0, y: 0 };
}
function Hn() {
  return { x: 0, y: 0 };
}
function Un() {
  return {};
}
function Wn() {
  return { x1: 0, y1: 0, x: 0, y: 0 };
}
function Gn() {
  return { x1: 0, y1: 0, x2: 0, y2: 0, x: 0, y: 0 };
}
function Kn() {
  return { widthRadius: 0, heightRadius: 0, startAngle: 0, swingAngle: 0 };
}
function qn() {
  return {
    moveTo: void 0,
    lineTo: void 0,
    close: void 0,
    quadBezTo: void 0,
    cubicBezTo: void 0,
    arcTo: void 0,
  };
}
function Jn() {
  return { id: void 0, widthEmu: 0, heightEmu: 0, commands: [] };
}
function Yn() {
  return { themeId: `` };
}
function Xn() {
  return { start: 0, end: 0 };
}
function Zn() {
  return { runtime: ``, exitCode: 0, durationMs: 0, timestampIso8601: `` };
}
function Qn() {
  return { id: ``, kind: 0, theme: void 0, script: void 0 };
}
function $n() {
  return { id: ``, language: ``, initSource: `` };
}
function er() {
  return {
    language: ``,
    source: ``,
    returnMode: 0,
    environmentId: ``,
    result: void 0,
    execution: void 0,
  };
}
function tr() {
  return { json: void 0, stdout: void 0, refs: [], error: void 0 };
}
function nr() {
  return { cap: void 0, join: void 0, head: void 0, tail: void 0 };
}
function rr() {
  return { type: 0, width: 0, length: 0 };
}
function h(e) {
  let t = yi.Number(e.toString());
  if (t > yi.Number.MAX_SAFE_INTEGER)
    throw new yi.Error(`Value is larger than Number.MAX_SAFE_INTEGER`);
  if (t < yi.Number.MIN_SAFE_INTEGER)
    throw new yi.Error(`Value is smaller than Number.MIN_SAFE_INTEGER`);
  return t;
}
var ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  _r,
  vr,
  yr,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I,
  br,
  xr,
  Sr,
  L,
  R,
  Cr,
  wr,
  Tr,
  z,
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  Nr,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr,
  Br,
  B,
  V,
  Vr,
  Hr,
  Ur,
  Wr,
  H,
  Gr,
  Kr,
  U,
  W,
  qr,
  G,
  Jr,
  K,
  q,
  Yr,
  J,
  Xr,
  Zr,
  Qr,
  $r,
  ei,
  Y,
  X,
  ti,
  ni,
  Z,
  ri,
  ii,
  ai,
  oi,
  si,
  ci,
  li,
  ui,
  di,
  fi,
  pi,
  mi,
  hi,
  gi,
  _i,
  vi,
  Q,
  $,
  yi;
function bi() {
  return (bi = e(() => {
    (o(),
      be(),
      ne(),
      vt(),
      te(),
      (ir = `oaiproto.coworker.pptx`),
      (ar = (function (e) {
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
      (or = (function (e) {
        return (
          (e[(e.ELEMENT_PLACEMENT_TYPE_UNSPECIFIED = 0)] =
            `ELEMENT_PLACEMENT_TYPE_UNSPECIFIED`),
          (e[(e.ELEMENT_PLACEMENT_TYPE_INLINE = 1)] =
            `ELEMENT_PLACEMENT_TYPE_INLINE`),
          (e[(e.ELEMENT_PLACEMENT_TYPE_ANCHORED = 2)] =
            `ELEMENT_PLACEMENT_TYPE_ANCHORED`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (sr = (function (e) {
        return (
          (e[(e.ELEMENT_WRAP_TYPE_UNSPECIFIED = 0)] =
            `ELEMENT_WRAP_TYPE_UNSPECIFIED`),
          (e[(e.ELEMENT_WRAP_TYPE_NONE = 1)] = `ELEMENT_WRAP_TYPE_NONE`),
          (e[(e.ELEMENT_WRAP_TYPE_SQUARE = 2)] = `ELEMENT_WRAP_TYPE_SQUARE`),
          (e[(e.ELEMENT_WRAP_TYPE_TIGHT = 3)] = `ELEMENT_WRAP_TYPE_TIGHT`),
          (e[(e.ELEMENT_WRAP_TYPE_THROUGH = 4)] = `ELEMENT_WRAP_TYPE_THROUGH`),
          (e[(e.ELEMENT_WRAP_TYPE_TOP_AND_BOTTOM = 5)] =
            `ELEMENT_WRAP_TYPE_TOP_AND_BOTTOM`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (cr = (function (e) {
        return (
          (e[(e.ELEMENT_TYPE_UNSPECIFIED = 0)] = `ELEMENT_TYPE_UNSPECIFIED`),
          (e[(e.ELEMENT_TYPE_TEXT = 1)] = `ELEMENT_TYPE_TEXT`),
          (e[(e.ELEMENT_TYPE_TEXT_GROUP = 2)] = `ELEMENT_TYPE_TEXT_GROUP`),
          (e[(e.ELEMENT_TYPE_IMAGE = 3)] = `ELEMENT_TYPE_IMAGE`),
          (e[(e.ELEMENT_TYPE_CHART = 4)] = `ELEMENT_TYPE_CHART`),
          (e[(e.ELEMENT_TYPE_SHAPE = 5)] = `ELEMENT_TYPE_SHAPE`),
          (e[(e.ELEMENT_TYPE_CHART_REFERENCE = 6)] =
            `ELEMENT_TYPE_CHART_REFERENCE`),
          (e[(e.ELEMENT_TYPE_IMAGE_REFERENCE = 7)] =
            `ELEMENT_TYPE_IMAGE_REFERENCE`),
          (e[(e.ELEMENT_TYPE_VIDEO_REFERENCE = 8)] =
            `ELEMENT_TYPE_VIDEO_REFERENCE`),
          (e[(e.ELEMENT_TYPE_TABLE = 9)] = `ELEMENT_TYPE_TABLE`),
          (e[(e.ELEMENT_TYPE_GROUP = 10)] = `ELEMENT_TYPE_GROUP`),
          (e[(e.ELEMENT_TYPE_EMBEDDED_ARTIFACT = 11)] =
            `ELEMENT_TYPE_EMBEDDED_ARTIFACT`),
          (e[(e.ELEMENT_TYPE_SMART_ART = 12)] = `ELEMENT_TYPE_SMART_ART`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (lr = (function (e) {
        return (
          (e[(e.EFFECT_TYPE_UNSPECIFIED = 0)] = `EFFECT_TYPE_UNSPECIFIED`),
          (e[(e.EFFECT_TYPE_OUTER_SHADOW = 1)] = `EFFECT_TYPE_OUTER_SHADOW`),
          (e[(e.EFFECT_TYPE_INNER_SHADOW = 2)] = `EFFECT_TYPE_INNER_SHADOW`),
          (e[(e.EFFECT_TYPE_GLOW = 3)] = `EFFECT_TYPE_GLOW`),
          (e[(e.EFFECT_TYPE_REFLECTION = 4)] = `EFFECT_TYPE_REFLECTION`),
          (e[(e.EFFECT_TYPE_SOFT_EDGES = 5)] = `EFFECT_TYPE_SOFT_EDGES`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (ur = (function (e) {
        return (
          (e[(e.CODE_BLOCK_KIND_UNSPECIFIED = 0)] =
            `CODE_BLOCK_KIND_UNSPECIFIED`),
          (e[(e.CODE_BLOCK_KIND_SOURCE_ONLY = 1)] =
            `CODE_BLOCK_KIND_SOURCE_ONLY`),
          (e[(e.CODE_BLOCK_KIND_OUTPUT_ONLY = 2)] =
            `CODE_BLOCK_KIND_OUTPUT_ONLY`),
          (e[(e.CODE_BLOCK_KIND_SOURCE_THEN_OUTPUT = 3)] =
            `CODE_BLOCK_KIND_SOURCE_THEN_OUTPUT`),
          (e[(e.CODE_BLOCK_KIND_SOURCE_OUTPUT_SPLIT = 4)] =
            `CODE_BLOCK_KIND_SOURCE_OUTPUT_SPLIT`),
          (e[(e.CODE_BLOCK_KIND_PREVIEW_ONLY = 5)] =
            `CODE_BLOCK_KIND_PREVIEW_ONLY`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (dr = (function (e) {
        return (
          (e[(e.GUIDE_ORIENTATION_UNSPECIFIED = 0)] =
            `GUIDE_ORIENTATION_UNSPECIFIED`),
          (e[(e.GUIDE_ORIENTATION_HORIZONTAL = 1)] =
            `GUIDE_ORIENTATION_HORIZONTAL`),
          (e[(e.GUIDE_ORIENTATION_VERTICAL = 2)] =
            `GUIDE_ORIENTATION_VERTICAL`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (fr = (function (e) {
        return (
          (e[(e.CONDITION_UNSPECIFIED = 0)] = `CONDITION_UNSPECIFIED`),
          (e[(e.CONDITION_WHOLE_TABLE = 1)] = `CONDITION_WHOLE_TABLE`),
          (e[(e.CONDITION_FIRST_ROW = 2)] = `CONDITION_FIRST_ROW`),
          (e[(e.CONDITION_LAST_ROW = 3)] = `CONDITION_LAST_ROW`),
          (e[(e.CONDITION_FIRST_COLUMN = 4)] = `CONDITION_FIRST_COLUMN`),
          (e[(e.CONDITION_LAST_COLUMN = 5)] = `CONDITION_LAST_COLUMN`),
          (e[(e.CONDITION_BANDED_ROW_ODD = 6)] = `CONDITION_BANDED_ROW_ODD`),
          (e[(e.CONDITION_BANDED_ROW_EVEN = 7)] = `CONDITION_BANDED_ROW_EVEN`),
          (e[(e.CONDITION_BANDED_COLUMN_ODD = 8)] =
            `CONDITION_BANDED_COLUMN_ODD`),
          (e[(e.CONDITION_BANDED_COLUMN_EVEN = 9)] =
            `CONDITION_BANDED_COLUMN_EVEN`),
          (e[(e.CONDITION_TOP_LEFT_CELL = 10)] = `CONDITION_TOP_LEFT_CELL`),
          (e[(e.CONDITION_TOP_RIGHT_CELL = 11)] = `CONDITION_TOP_RIGHT_CELL`),
          (e[(e.CONDITION_BOTTOM_LEFT_CELL = 12)] =
            `CONDITION_BOTTOM_LEFT_CELL`),
          (e[(e.CONDITION_BOTTOM_RIGHT_CELL = 13)] =
            `CONDITION_BOTTOM_RIGHT_CELL`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (pr = (function (e) {
        return (
          (e[(e.RETURN_MODE_UNSPECIFIED = 0)] = `RETURN_MODE_UNSPECIFIED`),
          (e[(e.RETURN_MODE_VALUE = 1)] = `RETURN_MODE_VALUE`),
          (e[(e.RETURN_MODE_OBJECT = 2)] = `RETURN_MODE_OBJECT`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (mr = (function (e) {
        return (
          (e[(e.LINE_CAP_UNSPECIFIED = 0)] = `LINE_CAP_UNSPECIFIED`),
          (e[(e.LINE_CAP_FLAT = 1)] = `LINE_CAP_FLAT`),
          (e[(e.LINE_CAP_ROUND = 2)] = `LINE_CAP_ROUND`),
          (e[(e.LINE_CAP_SQUARE = 3)] = `LINE_CAP_SQUARE`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (hr = (function (e) {
        return (
          (e[(e.LINE_JOIN_UNSPECIFIED = 0)] = `LINE_JOIN_UNSPECIFIED`),
          (e[(e.LINE_JOIN_ROUND = 1)] = `LINE_JOIN_ROUND`),
          (e[(e.LINE_JOIN_BEVEL = 2)] = `LINE_JOIN_BEVEL`),
          (e[(e.LINE_JOIN_MITER = 3)] = `LINE_JOIN_MITER`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (gr = (function (e) {
        return (
          (e[(e.LINE_END_TYPE_UNSPECIFIED = 0)] = `LINE_END_TYPE_UNSPECIFIED`),
          (e[(e.LINE_END_TYPE_NONE = 1)] = `LINE_END_TYPE_NONE`),
          (e[(e.LINE_END_TYPE_TRIANGLE = 2)] = `LINE_END_TYPE_TRIANGLE`),
          (e[(e.LINE_END_TYPE_STEALTH = 3)] = `LINE_END_TYPE_STEALTH`),
          (e[(e.LINE_END_TYPE_DIAMOND = 4)] = `LINE_END_TYPE_DIAMOND`),
          (e[(e.LINE_END_TYPE_OVAL = 5)] = `LINE_END_TYPE_OVAL`),
          (e[(e.LINE_END_TYPE_ARROW = 6)] = `LINE_END_TYPE_ARROW`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (_r = (function (e) {
        return (
          (e[(e.LINE_END_WIDTH_UNSPECIFIED = 0)] =
            `LINE_END_WIDTH_UNSPECIFIED`),
          (e[(e.LINE_END_WIDTH_SMALL = 1)] = `LINE_END_WIDTH_SMALL`),
          (e[(e.LINE_END_WIDTH_MEDIUM = 2)] = `LINE_END_WIDTH_MEDIUM`),
          (e[(e.LINE_END_WIDTH_LARGE = 3)] = `LINE_END_WIDTH_LARGE`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (vr = (function (e) {
        return (
          (e[(e.LINE_END_LENGTH_UNSPECIFIED = 0)] =
            `LINE_END_LENGTH_UNSPECIFIED`),
          (e[(e.LINE_END_LENGTH_SMALL = 1)] = `LINE_END_LENGTH_SMALL`),
          (e[(e.LINE_END_LENGTH_MEDIUM = 2)] = `LINE_END_LENGTH_MEDIUM`),
          (e[(e.LINE_END_LENGTH_LARGE = 3)] = `LINE_END_LENGTH_LARGE`),
          (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
          e
        );
      })({})),
      (yr = {
        encode(e, n = new t()) {
          e.id !== void 0 && n.uint32(82).string(e.id);
          for (let t of e.slides) O.encode(t, n.uint32(10).fork()).join();
          e.theme !== void 0 && y.encode(e.theme, n.uint32(18).fork()).join();
          for (let t of e.layouts) D.encode(t, n.uint32(26).fork()).join();
          for (let t of e.charts) ie.encode(t, n.uint32(74).fork()).join();
          for (let t of e.images) re.encode(t, n.uint32(34).fork()).join();
          for (let t of e.contentReferences)
            i.encode(t, n.uint32(42).fork()).join();
          for (let t of e.people) oe.encode(t, n.uint32(90).fork()).join();
          for (let t of e.threads) ee.encode(t, n.uint32(98).fork()).join();
          for (let t of e.fonts) v.encode(t, n.uint32(106).fork()).join();
          e.defaultTextStyle !== void 0 &&
            g.encode(e.defaultTextStyle, n.uint32(122).fork()).join();
          for (let t of e.textStyles) ce.encode(t, n.uint32(50).fork()).join();
          return (
            e.tableStyles !== void 0 &&
              C.encode(e.tableStyles, n.uint32(58).fork()).join(),
            e.viewProperties !== void 0 &&
              w.encode(e.viewProperties, n.uint32(66).fork()).join(),
            e.firstSlideNumber !== void 0 &&
              n.uint32(112).int32(e.firstSlideNumber),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            a = t === void 0 ? r.len : r.pos + t,
            o = yt();
          for (; r.pos < a; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 10:
                if (e !== 82) break;
                o.id = r.string();
                continue;
              case 1:
                if (e !== 10) break;
                o.slides.push(O.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 18) break;
                o.theme = y.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                o.layouts.push(D.decode(r, r.uint32()));
                continue;
              case 9:
                if (e !== 74) break;
                o.charts.push(ie.decode(r, r.uint32()));
                continue;
              case 4:
                if (e !== 34) break;
                o.images.push(re.decode(r, r.uint32()));
                continue;
              case 5:
                if (e !== 42) break;
                o.contentReferences.push(i.decode(r, r.uint32()));
                continue;
              case 11:
                if (e !== 90) break;
                o.people.push(oe.decode(r, r.uint32()));
                continue;
              case 12:
                if (e !== 98) break;
                o.threads.push(ee.decode(r, r.uint32()));
                continue;
              case 13:
                if (e !== 106) break;
                o.fonts.push(v.decode(r, r.uint32()));
                continue;
              case 15:
                if (e !== 122) break;
                o.defaultTextStyle = g.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                o.textStyles.push(ce.decode(r, r.uint32()));
                continue;
              case 7:
                if (e !== 58) break;
                o.tableStyles = C.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 66) break;
                o.viewProperties = w.decode(r, r.uint32());
                continue;
              case 14:
                if (e !== 112) break;
                o.firstSlideNumber = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return yr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = yt();
          return (
            (t.id = e.id ?? void 0),
            (t.slides = e.slides?.map((e) => O.fromPartial(e)) || []),
            (t.theme =
              e.theme !== void 0 && e.theme !== null
                ? y.fromPartial(e.theme)
                : void 0),
            (t.layouts = e.layouts?.map((e) => D.fromPartial(e)) || []),
            (t.charts = e.charts?.map((e) => ie.fromPartial(e)) || []),
            (t.images = e.images?.map((e) => re.fromPartial(e)) || []),
            (t.contentReferences =
              e.contentReferences?.map((e) => i.fromPartial(e)) || []),
            (t.people = e.people?.map((e) => oe.fromPartial(e)) || []),
            (t.threads = e.threads?.map((e) => ee.fromPartial(e)) || []),
            (t.fonts = e.fonts?.map((e) => v.fromPartial(e)) || []),
            (t.defaultTextStyle =
              e.defaultTextStyle !== void 0 && e.defaultTextStyle !== null
                ? g.fromPartial(e.defaultTextStyle)
                : void 0),
            (t.textStyles = e.textStyles?.map((e) => ce.fromPartial(e)) || []),
            (t.tableStyles =
              e.tableStyles !== void 0 && e.tableStyles !== null
                ? C.fromPartial(e.tableStyles)
                : void 0),
            (t.viewProperties =
              e.viewProperties !== void 0 && e.viewProperties !== null
                ? w.fromPartial(e.viewProperties)
                : void 0),
            (t.firstSlideNumber = e.firstSlideNumber ?? void 0),
            t
          );
        },
      }),
      (g = {
        encode(e, n = new t()) {
          for (let t of e.levels) u.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = bt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.levels.push(u.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return g.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = bt();
          return ((t.levels = e.levels?.map((e) => u.fromPartial(e)) || []), t);
        },
      }),
      (_ = {
        encode(e, n = new t()) {
          return (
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
            a = xt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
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
          return _.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = xt();
          return (
            (t.type = e.type ?? 0),
            (t.contentType = e.contentType ?? ``),
            (t.data = e.data ?? new Uint8Array()),
            (t.subsetted = e.subsetted ?? void 0),
            t
          );
        },
      }),
      (v = {
        encode(e, n = new t()) {
          (e.name !== void 0 && n.uint32(10).string(e.name),
            e.altName !== void 0 && n.uint32(18).string(e.altName),
            e.family !== void 0 && n.uint32(26).string(e.family));
          for (let t of e.embeddedFonts)
            _.encode(t, n.uint32(34).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = St();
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
                a.embeddedFonts.push(_.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return v.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = St();
          return (
            (t.name = e.name ?? void 0),
            (t.altName = e.altName ?? void 0),
            (t.family = e.family ?? void 0),
            (t.embeddedFonts =
              e.embeddedFonts?.map((e) => _.fromPartial(e)) || []),
            t
          );
        },
      }),
      (y = {
        encode(e, n = new t()) {
          e.colorScheme !== void 0 &&
            x.encode(e.colorScheme, n.uint32(10).fork()).join();
          for (let t of e.backgroundFillStyleList)
            c.encode(t, n.uint32(18).fork()).join();
          for (let t of e.fillStyleList)
            c.encode(t, n.uint32(58).fork()).join();
          for (let t of e.lineStyleList)
            d.encode(t, n.uint32(26).fork()).join();
          for (let t of e.effectStyleList)
            Yr.encode(t, n.uint32(34).fork()).join();
          return (
            e.fontScheme !== void 0 &&
              se.encode(e.fontScheme, n.uint32(42).fork()).join(),
            e.name !== void 0 && n.uint32(50).string(e.name),
            e.objectDefaults !== void 0 &&
              b.encode(e.objectDefaults, n.uint32(66).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ct();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.colorScheme = x.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.backgroundFillStyleList.push(c.decode(r, r.uint32()));
                continue;
              case 7:
                if (e !== 58) break;
                a.fillStyleList.push(c.decode(r, r.uint32()));
                continue;
              case 3:
                if (e !== 26) break;
                a.lineStyleList.push(d.decode(r, r.uint32()));
                continue;
              case 4:
                if (e !== 34) break;
                a.effectStyleList.push(Yr.decode(r, r.uint32()));
                continue;
              case 5:
                if (e !== 42) break;
                a.fontScheme = se.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.name = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.objectDefaults = b.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return y.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ct();
          return (
            (t.colorScheme =
              e.colorScheme !== void 0 && e.colorScheme !== null
                ? x.fromPartial(e.colorScheme)
                : void 0),
            (t.backgroundFillStyleList =
              e.backgroundFillStyleList?.map((e) => c.fromPartial(e)) || []),
            (t.fillStyleList =
              e.fillStyleList?.map((e) => c.fromPartial(e)) || []),
            (t.lineStyleList =
              e.lineStyleList?.map((e) => d.fromPartial(e)) || []),
            (t.effectStyleList =
              e.effectStyleList?.map((e) => Yr.fromPartial(e)) || []),
            (t.fontScheme =
              e.fontScheme !== void 0 && e.fontScheme !== null
                ? se.fromPartial(e.fontScheme)
                : void 0),
            (t.name = e.name ?? void 0),
            (t.objectDefaults =
              e.objectDefaults !== void 0 && e.objectDefaults !== null
                ? b.fromPartial(e.objectDefaults)
                : void 0),
            t
          );
        },
      }),
      (b = {
        encode(e, n = new t()) {
          return (
            e.shape !== void 0 && k.encode(e.shape, n.uint32(10).fork()).join(),
            e.line !== void 0 && k.encode(e.line, n.uint32(18).fork()).join(),
            e.text !== void 0 && k.encode(e.text, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = wt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.shape = k.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.line = k.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.text = k.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return b.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = wt();
          return (
            (t.shape =
              e.shape !== void 0 && e.shape !== null
                ? k.fromPartial(e.shape)
                : void 0),
            (t.line =
              e.line !== void 0 && e.line !== null
                ? k.fromPartial(e.line)
                : void 0),
            (t.text =
              e.text !== void 0 && e.text !== null
                ? k.fromPartial(e.text)
                : void 0),
            t
          );
        },
      }),
      (x = {
        encode(e, n = new t()) {
          e.name !== `` && n.uint32(10).string(e.name);
          for (let t of e.colors) S.encode(t, n.uint32(18).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Tt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.name = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.colors.push(S.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return x.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Tt();
          return (
            (t.name = e.name ?? ``),
            (t.colors = e.colors?.map((e) => S.fromPartial(e)) || []),
            t
          );
        },
      }),
      (S = {
        encode(e, n = new t()) {
          return (
            e.name !== `` && n.uint32(10).string(e.name),
            e.color !== void 0 && a.encode(e.color, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            o = Et();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                o.name = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                o.color = a.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return S.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Et();
          return (
            (t.name = e.name ?? ``),
            (t.color =
              e.color !== void 0 && e.color !== null
                ? a.fromPartial(e.color)
                : void 0),
            t
          );
        },
      }),
      (C = {
        encode(e, n = new t()) {
          (e.defaultStyleId !== void 0 && n.uint32(10).string(e.defaultStyleId),
            e.outerXml !== void 0 && n.uint32(18).string(e.outerXml));
          for (let t of e.definitions) qr.encode(t, n.uint32(26).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Dt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.defaultStyleId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.outerXml = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.definitions.push(qr.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return C.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Dt();
          return (
            (t.defaultStyleId = e.defaultStyleId ?? void 0),
            (t.outerXml = e.outerXml ?? void 0),
            (t.definitions =
              e.definitions?.map((e) => qr.fromPartial(e)) || []),
            t
          );
        },
      }),
      (w = {
        encode(e, n = new t()) {
          return (
            e.gridSpacingCxEmu !== void 0 &&
              n.uint32(8).int64(e.gridSpacingCxEmu),
            e.gridSpacingCyEmu !== void 0 &&
              n.uint32(16).int64(e.gridSpacingCyEmu),
            e.slideViewSnapToGrid !== void 0 &&
              n.uint32(24).bool(e.slideViewSnapToGrid),
            e.slideViewSnapToObjects !== void 0 &&
              n.uint32(32).bool(e.slideViewSnapToObjects),
            e.slideViewShowGuides !== void 0 &&
              n.uint32(40).bool(e.slideViewShowGuides),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ot();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.gridSpacingCxEmu = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.gridSpacingCyEmu = h(r.int64());
                continue;
              case 3:
                if (e !== 24) break;
                a.slideViewSnapToGrid = r.bool();
                continue;
              case 4:
                if (e !== 32) break;
                a.slideViewSnapToObjects = r.bool();
                continue;
              case 5:
                if (e !== 40) break;
                a.slideViewShowGuides = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return w.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ot();
          return (
            (t.gridSpacingCxEmu = e.gridSpacingCxEmu ?? void 0),
            (t.gridSpacingCyEmu = e.gridSpacingCyEmu ?? void 0),
            (t.slideViewSnapToGrid = e.slideViewSnapToGrid ?? void 0),
            (t.slideViewSnapToObjects = e.slideViewSnapToObjects ?? void 0),
            (t.slideViewShowGuides = e.slideViewShowGuides ?? void 0),
            t
          );
        },
      }),
      (T = {
        encode(e, n = new t()) {
          return (
            e.id !== void 0 && n.uint32(8).uint32(e.id),
            e.name !== void 0 && n.uint32(18).string(e.name),
            e.orientation !== 0 && n.uint32(24).int32(e.orientation),
            e.position !== void 0 && n.uint32(32).int32(e.position),
            e.userDrawn !== void 0 && n.uint32(40).bool(e.userDrawn),
            e.color !== void 0 && a.encode(e.color, n.uint32(50).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            o = kt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                o.id = r.uint32();
                continue;
              case 2:
                if (e !== 18) break;
                o.name = r.string();
                continue;
              case 3:
                if (e !== 24) break;
                o.orientation = r.int32();
                continue;
              case 4:
                if (e !== 32) break;
                o.position = r.int32();
                continue;
              case 5:
                if (e !== 40) break;
                o.userDrawn = r.bool();
                continue;
              case 6:
                if (e !== 50) break;
                o.color = a.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return T.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = kt();
          return (
            (t.id = e.id ?? void 0),
            (t.name = e.name ?? void 0),
            (t.orientation = e.orientation ?? 0),
            (t.position = e.position ?? void 0),
            (t.userDrawn = e.userDrawn ?? void 0),
            (t.color =
              e.color !== void 0 && e.color !== null
                ? a.fromPartial(e.color)
                : void 0),
            t
          );
        },
      }),
      (E = {
        encode(e, n = new t()) {
          return (
            e.slideNumber !== void 0 && n.uint32(8).bool(e.slideNumber),
            e.header !== void 0 && n.uint32(16).bool(e.header),
            e.footer !== void 0 && n.uint32(24).bool(e.footer),
            e.dateTime !== void 0 && n.uint32(32).bool(e.dateTime),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = At();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.slideNumber = r.bool();
                continue;
              case 2:
                if (e !== 16) break;
                a.header = r.bool();
                continue;
              case 3:
                if (e !== 24) break;
                a.footer = r.bool();
                continue;
              case 4:
                if (e !== 32) break;
                a.dateTime = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return E.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = At();
          return (
            (t.slideNumber = e.slideNumber ?? void 0),
            (t.header = e.header ?? void 0),
            (t.footer = e.footer ?? void 0),
            (t.dateTime = e.dateTime ?? void 0),
            t
          );
        },
      }),
      (D = {
        encode(e, n = new t()) {
          (e.id !== `` && n.uint32(10).string(e.id),
            e.innerXml !== void 0 && n.uint32(50).string(e.innerXml),
            e.outerXml !== void 0 && n.uint32(58).string(e.outerXml),
            e.name !== `` && n.uint32(66).string(e.name),
            e.type !== `` && n.uint32(74).string(e.type),
            e.background !== void 0 &&
              s.encode(e.background, n.uint32(82).fork()).join());
          for (let t of e.elements) k.encode(t, n.uint32(90).fork()).join();
          for (let t of e.bodyLevelStyles)
            u.encode(t, n.uint32(98).fork()).join();
          for (let t of e.titleLevelStyles)
            u.encode(t, n.uint32(106).fork()).join();
          for (let t of e.otherLevelStyles)
            u.encode(t, n.uint32(114).fork()).join();
          (e.parentLayoutId !== `` && n.uint32(122).string(e.parentLayoutId),
            e.colorMap !== void 0 &&
              Z.encode(e.colorMap, n.uint32(130).fork()).join(),
            e.theme !== void 0 &&
              y.encode(e.theme, n.uint32(138).fork()).join(),
            e.showMasterShapes !== void 0 &&
              n.uint32(144).bool(e.showMasterShapes),
            e.showMasterPlaceholderAnimations !== void 0 &&
              n.uint32(152).bool(e.showMasterPlaceholderAnimations),
            e.matchingName !== void 0 && n.uint32(162).string(e.matchingName),
            e.preserve !== void 0 && n.uint32(168).bool(e.preserve),
            e.userDrawn !== void 0 && n.uint32(176).bool(e.userDrawn),
            e.furnitureVisibility !== void 0 &&
              E.encode(e.furnitureVisibility, n.uint32(186).fork()).join());
          for (let t of e.slideGuides) T.encode(t, n.uint32(194).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = jt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.innerXml = r.string();
                continue;
              case 7:
                if (e !== 58) break;
                a.outerXml = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.name = r.string();
                continue;
              case 9:
                if (e !== 74) break;
                a.type = r.string();
                continue;
              case 10:
                if (e !== 82) break;
                a.background = s.decode(r, r.uint32());
                continue;
              case 11:
                if (e !== 90) break;
                a.elements.push(k.decode(r, r.uint32()));
                continue;
              case 12:
                if (e !== 98) break;
                a.bodyLevelStyles.push(u.decode(r, r.uint32()));
                continue;
              case 13:
                if (e !== 106) break;
                a.titleLevelStyles.push(u.decode(r, r.uint32()));
                continue;
              case 14:
                if (e !== 114) break;
                a.otherLevelStyles.push(u.decode(r, r.uint32()));
                continue;
              case 15:
                if (e !== 122) break;
                a.parentLayoutId = r.string();
                continue;
              case 16:
                if (e !== 130) break;
                a.colorMap = Z.decode(r, r.uint32());
                continue;
              case 17:
                if (e !== 138) break;
                a.theme = y.decode(r, r.uint32());
                continue;
              case 18:
                if (e !== 144) break;
                a.showMasterShapes = r.bool();
                continue;
              case 19:
                if (e !== 152) break;
                a.showMasterPlaceholderAnimations = r.bool();
                continue;
              case 20:
                if (e !== 162) break;
                a.matchingName = r.string();
                continue;
              case 21:
                if (e !== 168) break;
                a.preserve = r.bool();
                continue;
              case 22:
                if (e !== 176) break;
                a.userDrawn = r.bool();
                continue;
              case 23:
                if (e !== 186) break;
                a.furnitureVisibility = E.decode(r, r.uint32());
                continue;
              case 24:
                if (e !== 194) break;
                a.slideGuides.push(T.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return D.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = jt();
          return (
            (t.id = e.id ?? ``),
            (t.innerXml = e.innerXml ?? void 0),
            (t.outerXml = e.outerXml ?? void 0),
            (t.name = e.name ?? ``),
            (t.type = e.type ?? ``),
            (t.background =
              e.background !== void 0 && e.background !== null
                ? s.fromPartial(e.background)
                : void 0),
            (t.elements = e.elements?.map((e) => k.fromPartial(e)) || []),
            (t.bodyLevelStyles =
              e.bodyLevelStyles?.map((e) => u.fromPartial(e)) || []),
            (t.titleLevelStyles =
              e.titleLevelStyles?.map((e) => u.fromPartial(e)) || []),
            (t.otherLevelStyles =
              e.otherLevelStyles?.map((e) => u.fromPartial(e)) || []),
            (t.parentLayoutId = e.parentLayoutId ?? ``),
            (t.colorMap =
              e.colorMap !== void 0 && e.colorMap !== null
                ? Z.fromPartial(e.colorMap)
                : void 0),
            (t.theme =
              e.theme !== void 0 && e.theme !== null
                ? y.fromPartial(e.theme)
                : void 0),
            (t.showMasterShapes = e.showMasterShapes ?? void 0),
            (t.showMasterPlaceholderAnimations =
              e.showMasterPlaceholderAnimations ?? void 0),
            (t.matchingName = e.matchingName ?? void 0),
            (t.preserve = e.preserve ?? void 0),
            (t.userDrawn = e.userDrawn ?? void 0),
            (t.furnitureVisibility =
              e.furnitureVisibility !== void 0 && e.furnitureVisibility !== null
                ? E.fromPartial(e.furnitureVisibility)
                : void 0),
            (t.slideGuides = e.slideGuides?.map((e) => T.fromPartial(e)) || []),
            t
          );
        },
      }),
      (O = {
        encode(e, n = new t()) {
          (e.index !== 0 && n.uint32(8).int32(e.index),
            e.useLayoutId !== `` && n.uint32(18).string(e.useLayoutId));
          for (let t of e.elements) k.encode(t, n.uint32(26).fork()).join();
          return (
            e.widthEmu !== 0 && n.uint32(40).int64(e.widthEmu),
            e.heightEmu !== 0 && n.uint32(48).int64(e.heightEmu),
            e.innerXml !== void 0 && n.uint32(58).string(e.innerXml),
            e.outerXml !== void 0 && n.uint32(66).string(e.outerXml),
            e.background !== void 0 &&
              s.encode(e.background, n.uint32(82).fork()).join(),
            e.id !== `` && n.uint32(90).string(e.id),
            e.notesSlide !== void 0 &&
              O.encode(e.notesSlide, n.uint32(98).fork()).join(),
            e.creationId !== void 0 && n.uint32(106).string(e.creationId),
            e.showMasterShapes !== void 0 &&
              n.uint32(112).bool(e.showMasterShapes),
            e.colorMap !== void 0 &&
              Z.encode(e.colorMap, n.uint32(122).fork()).join(),
            e.show !== void 0 && n.uint32(128).bool(e.show),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Mt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.index = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.useLayoutId = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.elements.push(k.decode(r, r.uint32()));
                continue;
              case 5:
                if (e !== 40) break;
                a.widthEmu = h(r.int64());
                continue;
              case 6:
                if (e !== 48) break;
                a.heightEmu = h(r.int64());
                continue;
              case 7:
                if (e !== 58) break;
                a.innerXml = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.outerXml = r.string();
                continue;
              case 10:
                if (e !== 82) break;
                a.background = s.decode(r, r.uint32());
                continue;
              case 11:
                if (e !== 90) break;
                a.id = r.string();
                continue;
              case 12:
                if (e !== 98) break;
                a.notesSlide = O.decode(r, r.uint32());
                continue;
              case 13:
                if (e !== 106) break;
                a.creationId = r.string();
                continue;
              case 14:
                if (e !== 112) break;
                a.showMasterShapes = r.bool();
                continue;
              case 15:
                if (e !== 122) break;
                a.colorMap = Z.decode(r, r.uint32());
                continue;
              case 16:
                if (e !== 128) break;
                a.show = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return O.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Mt();
          return (
            (t.index = e.index ?? 0),
            (t.useLayoutId = e.useLayoutId ?? ``),
            (t.elements = e.elements?.map((e) => k.fromPartial(e)) || []),
            (t.widthEmu = e.widthEmu ?? 0),
            (t.heightEmu = e.heightEmu ?? 0),
            (t.innerXml = e.innerXml ?? void 0),
            (t.outerXml = e.outerXml ?? void 0),
            (t.background =
              e.background !== void 0 && e.background !== null
                ? s.fromPartial(e.background)
                : void 0),
            (t.id = e.id ?? ``),
            (t.notesSlide =
              e.notesSlide !== void 0 && e.notesSlide !== null
                ? O.fromPartial(e.notesSlide)
                : void 0),
            (t.creationId = e.creationId ?? void 0),
            (t.showMasterShapes = e.showMasterShapes ?? void 0),
            (t.colorMap =
              e.colorMap !== void 0 && e.colorMap !== null
                ? Z.fromPartial(e.colorMap)
                : void 0),
            (t.show = e.show ?? void 0),
            t
          );
        },
      }),
      (k = {
        encode(e, n = new t()) {
          (e.bbox !== void 0 && r.encode(e.bbox, n.uint32(10).fork()).join(),
            e.zIndex !== void 0 && n.uint32(16).int32(e.zIndex),
            e.innerXml !== void 0 && n.uint32(58).string(e.innerXml),
            e.outerXml !== void 0 && n.uint32(66).string(e.outerXml),
            e.shape !== void 0 &&
              ei.encode(e.shape, n.uint32(34).fork()).join(),
            e.image !== void 0 &&
              ti.encode(e.image, n.uint32(42).fork()).join(),
            e.chartReference !== void 0 &&
              br.encode(e.chartReference, n.uint32(146).fork()).join(),
            e.video !== void 0 &&
              ni.encode(e.video, n.uint32(162).fork()).join(),
            e.table !== void 0 &&
              Br.encode(e.table, n.uint32(170).fork()).join(),
            e.imageReference !== void 0 &&
              f.encode(e.imageReference, n.uint32(26).fork()).join(),
            e.codeBlock !== void 0 &&
              hi.encode(e.codeBlock, n.uint32(74).fork()).join(),
            e.embeddedArtifact !== void 0 &&
              xr.encode(e.embeddedArtifact, n.uint32(290).fork()).join(),
            e.smartArt !== void 0 &&
              Sr.encode(e.smartArt, n.uint32(306).fork()).join());
          for (let t of e.paragraphs) G.encode(t, n.uint32(50).fork()).join();
          (e.name !== void 0 && n.uint32(82).string(e.name),
            e.type !== 0 && n.uint32(88).int32(e.type),
            e.placeholderIndex !== void 0 &&
              n.uint32(96).int32(e.placeholderIndex),
            e.placeholderType !== void 0 &&
              n.uint32(106).string(e.placeholderType),
            e.textStyle !== void 0 &&
              p.encode(e.textStyle, n.uint32(114).fork()).join());
          for (let t of e.effects) J.encode(t, n.uint32(122).fork()).join();
          for (let t of e.children) k.encode(t, n.uint32(138).fork()).join();
          e.groupChildBbox !== void 0 &&
            r.encode(e.groupChildBbox, n.uint32(330).fork()).join();
          for (let t of e.levelsStyles)
            u.encode(t, n.uint32(130).fork()).join();
          (e.fill !== void 0 && c.encode(e.fill, n.uint32(154).fork()).join(),
            e.line !== void 0 && d.encode(e.line, n.uint32(242).fork()).join(),
            e.scene3d !== void 0 &&
              j.encode(e.scene3d, n.uint32(250).fork()).join(),
            e.shape3d !== void 0 &&
              M.encode(e.shape3d, n.uint32(258).fork()).join(),
            e.imageMask !== void 0 &&
              X.encode(e.imageMask, n.uint32(266).fork()).join(),
            e.lineReference !== void 0 &&
              A.encode(e.lineReference, n.uint32(178).fork()).join(),
            e.fillReference !== void 0 &&
              A.encode(e.fillReference, n.uint32(186).fork()).join(),
            e.effectReference !== void 0 &&
              A.encode(e.effectReference, n.uint32(194).fork()).join(),
            e.fontReference !== void 0 &&
              A.encode(e.fontReference, n.uint32(202).fork()).join(),
            e.hyperlink !== void 0 &&
              q.encode(e.hyperlink, n.uint32(210).fork()).join(),
            e.id !== `` && n.uint32(218).string(e.id),
            e.creationId !== void 0 && n.uint32(274).string(e.creationId),
            e.placement !== void 0 &&
              Rr.encode(e.placement, n.uint32(282).fork()).join(),
            e.connector !== void 0 &&
              zr.encode(e.connector, n.uint32(226).fork()).join());
          for (let t of e.citations) n.uint32(234).string(t);
          return (
            e.hidden !== void 0 && n.uint32(296).bool(e.hidden),
            e.placeholderHasCustomPrompt !== void 0 &&
              n.uint32(312).bool(e.placeholderHasCustomPrompt),
            e.pictureHasPresetGeometry !== void 0 &&
              n.uint32(320).bool(e.pictureHasPresetGeometry),
            e.useBackgroundFill !== void 0 &&
              n.uint32(336).bool(e.useBackgroundFill),
            n
          );
        },
        decode(e, t) {
          let i = e instanceof n ? e : new n(e),
            a = t === void 0 ? i.len : i.pos + t,
            o = Nt();
          for (; i.pos < a; ) {
            let e = i.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                o.bbox = r.decode(i, i.uint32());
                continue;
              case 2:
                if (e !== 16) break;
                o.zIndex = i.int32();
                continue;
              case 7:
                if (e !== 58) break;
                o.innerXml = i.string();
                continue;
              case 8:
                if (e !== 66) break;
                o.outerXml = i.string();
                continue;
              case 4:
                if (e !== 34) break;
                o.shape = ei.decode(i, i.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                o.image = ti.decode(i, i.uint32());
                continue;
              case 18:
                if (e !== 146) break;
                o.chartReference = br.decode(i, i.uint32());
                continue;
              case 20:
                if (e !== 162) break;
                o.video = ni.decode(i, i.uint32());
                continue;
              case 21:
                if (e !== 170) break;
                o.table = Br.decode(i, i.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                o.imageReference = f.decode(i, i.uint32());
                continue;
              case 9:
                if (e !== 74) break;
                o.codeBlock = hi.decode(i, i.uint32());
                continue;
              case 36:
                if (e !== 290) break;
                o.embeddedArtifact = xr.decode(i, i.uint32());
                continue;
              case 38:
                if (e !== 306) break;
                o.smartArt = Sr.decode(i, i.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                o.paragraphs.push(G.decode(i, i.uint32()));
                continue;
              case 10:
                if (e !== 82) break;
                o.name = i.string();
                continue;
              case 11:
                if (e !== 88) break;
                o.type = i.int32();
                continue;
              case 12:
                if (e !== 96) break;
                o.placeholderIndex = i.int32();
                continue;
              case 13:
                if (e !== 106) break;
                o.placeholderType = i.string();
                continue;
              case 14:
                if (e !== 114) break;
                o.textStyle = p.decode(i, i.uint32());
                continue;
              case 15:
                if (e !== 122) break;
                o.effects.push(J.decode(i, i.uint32()));
                continue;
              case 17:
                if (e !== 138) break;
                o.children.push(k.decode(i, i.uint32()));
                continue;
              case 41:
                if (e !== 330) break;
                o.groupChildBbox = r.decode(i, i.uint32());
                continue;
              case 16:
                if (e !== 130) break;
                o.levelsStyles.push(u.decode(i, i.uint32()));
                continue;
              case 19:
                if (e !== 154) break;
                o.fill = c.decode(i, i.uint32());
                continue;
              case 30:
                if (e !== 242) break;
                o.line = d.decode(i, i.uint32());
                continue;
              case 31:
                if (e !== 250) break;
                o.scene3d = j.decode(i, i.uint32());
                continue;
              case 32:
                if (e !== 258) break;
                o.shape3d = M.decode(i, i.uint32());
                continue;
              case 33:
                if (e !== 266) break;
                o.imageMask = X.decode(i, i.uint32());
                continue;
              case 22:
                if (e !== 178) break;
                o.lineReference = A.decode(i, i.uint32());
                continue;
              case 23:
                if (e !== 186) break;
                o.fillReference = A.decode(i, i.uint32());
                continue;
              case 24:
                if (e !== 194) break;
                o.effectReference = A.decode(i, i.uint32());
                continue;
              case 25:
                if (e !== 202) break;
                o.fontReference = A.decode(i, i.uint32());
                continue;
              case 26:
                if (e !== 210) break;
                o.hyperlink = q.decode(i, i.uint32());
                continue;
              case 27:
                if (e !== 218) break;
                o.id = i.string();
                continue;
              case 34:
                if (e !== 274) break;
                o.creationId = i.string();
                continue;
              case 35:
                if (e !== 282) break;
                o.placement = Rr.decode(i, i.uint32());
                continue;
              case 28:
                if (e !== 226) break;
                o.connector = zr.decode(i, i.uint32());
                continue;
              case 29:
                if (e !== 234) break;
                o.citations.push(i.string());
                continue;
              case 37:
                if (e !== 296) break;
                o.hidden = i.bool();
                continue;
              case 39:
                if (e !== 312) break;
                o.placeholderHasCustomPrompt = i.bool();
                continue;
              case 40:
                if (e !== 320) break;
                o.pictureHasPresetGeometry = i.bool();
                continue;
              case 42:
                if (e !== 336) break;
                o.useBackgroundFill = i.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            i.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return k.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Nt();
          return (
            (t.bbox =
              e.bbox !== void 0 && e.bbox !== null
                ? r.fromPartial(e.bbox)
                : void 0),
            (t.zIndex = e.zIndex ?? void 0),
            (t.innerXml = e.innerXml ?? void 0),
            (t.outerXml = e.outerXml ?? void 0),
            (t.shape =
              e.shape !== void 0 && e.shape !== null
                ? ei.fromPartial(e.shape)
                : void 0),
            (t.image =
              e.image !== void 0 && e.image !== null
                ? ti.fromPartial(e.image)
                : void 0),
            (t.chartReference =
              e.chartReference !== void 0 && e.chartReference !== null
                ? br.fromPartial(e.chartReference)
                : void 0),
            (t.video =
              e.video !== void 0 && e.video !== null
                ? ni.fromPartial(e.video)
                : void 0),
            (t.table =
              e.table !== void 0 && e.table !== null
                ? Br.fromPartial(e.table)
                : void 0),
            (t.imageReference =
              e.imageReference !== void 0 && e.imageReference !== null
                ? f.fromPartial(e.imageReference)
                : void 0),
            (t.codeBlock =
              e.codeBlock !== void 0 && e.codeBlock !== null
                ? hi.fromPartial(e.codeBlock)
                : void 0),
            (t.embeddedArtifact =
              e.embeddedArtifact !== void 0 && e.embeddedArtifact !== null
                ? xr.fromPartial(e.embeddedArtifact)
                : void 0),
            (t.smartArt =
              e.smartArt !== void 0 && e.smartArt !== null
                ? Sr.fromPartial(e.smartArt)
                : void 0),
            (t.paragraphs = e.paragraphs?.map((e) => G.fromPartial(e)) || []),
            (t.name = e.name ?? void 0),
            (t.type = e.type ?? 0),
            (t.placeholderIndex = e.placeholderIndex ?? void 0),
            (t.placeholderType = e.placeholderType ?? void 0),
            (t.textStyle =
              e.textStyle !== void 0 && e.textStyle !== null
                ? p.fromPartial(e.textStyle)
                : void 0),
            (t.effects = e.effects?.map((e) => J.fromPartial(e)) || []),
            (t.children = e.children?.map((e) => k.fromPartial(e)) || []),
            (t.groupChildBbox =
              e.groupChildBbox !== void 0 && e.groupChildBbox !== null
                ? r.fromPartial(e.groupChildBbox)
                : void 0),
            (t.levelsStyles =
              e.levelsStyles?.map((e) => u.fromPartial(e)) || []),
            (t.fill =
              e.fill !== void 0 && e.fill !== null
                ? c.fromPartial(e.fill)
                : void 0),
            (t.line =
              e.line !== void 0 && e.line !== null
                ? d.fromPartial(e.line)
                : void 0),
            (t.scene3d =
              e.scene3d !== void 0 && e.scene3d !== null
                ? j.fromPartial(e.scene3d)
                : void 0),
            (t.shape3d =
              e.shape3d !== void 0 && e.shape3d !== null
                ? M.fromPartial(e.shape3d)
                : void 0),
            (t.imageMask =
              e.imageMask !== void 0 && e.imageMask !== null
                ? X.fromPartial(e.imageMask)
                : void 0),
            (t.lineReference =
              e.lineReference !== void 0 && e.lineReference !== null
                ? A.fromPartial(e.lineReference)
                : void 0),
            (t.fillReference =
              e.fillReference !== void 0 && e.fillReference !== null
                ? A.fromPartial(e.fillReference)
                : void 0),
            (t.effectReference =
              e.effectReference !== void 0 && e.effectReference !== null
                ? A.fromPartial(e.effectReference)
                : void 0),
            (t.fontReference =
              e.fontReference !== void 0 && e.fontReference !== null
                ? A.fromPartial(e.fontReference)
                : void 0),
            (t.hyperlink =
              e.hyperlink !== void 0 && e.hyperlink !== null
                ? q.fromPartial(e.hyperlink)
                : void 0),
            (t.id = e.id ?? ``),
            (t.creationId = e.creationId ?? void 0),
            (t.placement =
              e.placement !== void 0 && e.placement !== null
                ? Rr.fromPartial(e.placement)
                : void 0),
            (t.connector =
              e.connector !== void 0 && e.connector !== null
                ? zr.fromPartial(e.connector)
                : void 0),
            (t.citations = e.citations?.map((e) => e) || []),
            (t.hidden = e.hidden ?? void 0),
            (t.placeholderHasCustomPrompt =
              e.placeholderHasCustomPrompt ?? void 0),
            (t.pictureHasPresetGeometry = e.pictureHasPresetGeometry ?? void 0),
            (t.useBackgroundFill = e.useBackgroundFill ?? void 0),
            t
          );
        },
      }),
      (A = {
        encode(e, n = new t()) {
          return (
            e.index !== `` && n.uint32(10).string(e.index),
            e.color !== void 0 && a.encode(e.color, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            o = Pt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                o.index = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                o.color = a.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return A.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Pt();
          return (
            (t.index = e.index ?? ``),
            (t.color =
              e.color !== void 0 && e.color !== null
                ? a.fromPartial(e.color)
                : void 0),
            t
          );
        },
      }),
      (j = {
        encode(e, n = new t()) {
          return (
            e.camera !== void 0 &&
              P.encode(e.camera, n.uint32(10).fork()).join(),
            e.lightRig !== void 0 &&
              F.encode(e.lightRig, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ft();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.camera = P.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.lightRig = F.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return j.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ft();
          return (
            (t.camera =
              e.camera !== void 0 && e.camera !== null
                ? P.fromPartial(e.camera)
                : void 0),
            (t.lightRig =
              e.lightRig !== void 0 && e.lightRig !== null
                ? F.fromPartial(e.lightRig)
                : void 0),
            t
          );
        },
      }),
      (M = {
        encode(e, n = new t()) {
          return (
            e.zEmu !== void 0 && n.uint32(8).int64(e.zEmu),
            e.extrusionHeightEmu !== void 0 &&
              n.uint32(16).int64(e.extrusionHeightEmu),
            e.contourWidthEmu !== void 0 &&
              n.uint32(24).int64(e.contourWidthEmu),
            e.presetMaterial !== void 0 &&
              n.uint32(34).string(e.presetMaterial),
            e.bevelTop !== void 0 &&
              N.encode(e.bevelTop, n.uint32(42).fork()).join(),
            e.bevelBottom !== void 0 &&
              N.encode(e.bevelBottom, n.uint32(50).fork()).join(),
            e.extrusionColor !== void 0 &&
              a.encode(e.extrusionColor, n.uint32(58).fork()).join(),
            e.contourColor !== void 0 &&
              a.encode(e.contourColor, n.uint32(66).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            o = It();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                o.zEmu = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                o.extrusionHeightEmu = h(r.int64());
                continue;
              case 3:
                if (e !== 24) break;
                o.contourWidthEmu = h(r.int64());
                continue;
              case 4:
                if (e !== 34) break;
                o.presetMaterial = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                o.bevelTop = N.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                o.bevelBottom = N.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                o.extrusionColor = a.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 66) break;
                o.contourColor = a.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return M.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = It();
          return (
            (t.zEmu = e.zEmu ?? void 0),
            (t.extrusionHeightEmu = e.extrusionHeightEmu ?? void 0),
            (t.contourWidthEmu = e.contourWidthEmu ?? void 0),
            (t.presetMaterial = e.presetMaterial ?? void 0),
            (t.bevelTop =
              e.bevelTop !== void 0 && e.bevelTop !== null
                ? N.fromPartial(e.bevelTop)
                : void 0),
            (t.bevelBottom =
              e.bevelBottom !== void 0 && e.bevelBottom !== null
                ? N.fromPartial(e.bevelBottom)
                : void 0),
            (t.extrusionColor =
              e.extrusionColor !== void 0 && e.extrusionColor !== null
                ? a.fromPartial(e.extrusionColor)
                : void 0),
            (t.contourColor =
              e.contourColor !== void 0 && e.contourColor !== null
                ? a.fromPartial(e.contourColor)
                : void 0),
            t
          );
        },
      }),
      (N = {
        encode(e, n = new t()) {
          return (
            e.widthEmu !== void 0 && n.uint32(8).int64(e.widthEmu),
            e.heightEmu !== void 0 && n.uint32(16).int64(e.heightEmu),
            e.preset !== void 0 && n.uint32(26).string(e.preset),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Lt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.widthEmu = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.heightEmu = h(r.int64());
                continue;
              case 3:
                if (e !== 26) break;
                a.preset = r.string();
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
          let t = Lt();
          return (
            (t.widthEmu = e.widthEmu ?? void 0),
            (t.heightEmu = e.heightEmu ?? void 0),
            (t.preset = e.preset ?? void 0),
            t
          );
        },
      }),
      (P = {
        encode(e, n = new t()) {
          return (
            e.preset !== `` && n.uint32(10).string(e.preset),
            e.rotation !== void 0 &&
              I.encode(e.rotation, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Rt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.preset = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.rotation = I.decode(r, r.uint32());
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
          let t = Rt();
          return (
            (t.preset = e.preset ?? ``),
            (t.rotation =
              e.rotation !== void 0 && e.rotation !== null
                ? I.fromPartial(e.rotation)
                : void 0),
            t
          );
        },
      }),
      (F = {
        encode(e, n = new t()) {
          return (
            e.rig !== `` && n.uint32(10).string(e.rig),
            e.direction !== `` && n.uint32(18).string(e.direction),
            e.rotation !== void 0 &&
              I.encode(e.rotation, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = zt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.rig = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.direction = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.rotation = I.decode(r, r.uint32());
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
          let t = zt();
          return (
            (t.rig = e.rig ?? ``),
            (t.direction = e.direction ?? ``),
            (t.rotation =
              e.rotation !== void 0 && e.rotation !== null
                ? I.fromPartial(e.rotation)
                : void 0),
            t
          );
        },
      }),
      (I = {
        encode(e, n = new t()) {
          return (
            e.latitude !== void 0 && n.uint32(8).int32(e.latitude),
            e.longitude !== void 0 && n.uint32(16).int32(e.longitude),
            e.revolution !== void 0 && n.uint32(24).int32(e.revolution),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Bt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.latitude = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.longitude = r.int32();
                continue;
              case 3:
                if (e !== 24) break;
                a.revolution = r.int32();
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
          let t = Bt();
          return (
            (t.latitude = e.latitude ?? void 0),
            (t.longitude = e.longitude ?? void 0),
            (t.revolution = e.revolution ?? void 0),
            t
          );
        },
      }),
      (br = {
        encode(e, n = new t()) {
          return (e.id !== `` && n.uint32(10).string(e.id), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Vt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return br.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Vt();
          return ((t.id = e.id ?? ``), t);
        },
      }),
      (xr = {
        encode(e, n = new t()) {
          return (
            e.embeddedView !== void 0 &&
              ve.encode(e.embeddedView, n.uint32(10).fork()).join(),
            e.previewImageReference !== void 0 &&
              f.encode(e.previewImageReference, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ht();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.embeddedView = ve.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.previewImageReference = f.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return xr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ht();
          return (
            (t.embeddedView =
              e.embeddedView !== void 0 && e.embeddedView !== null
                ? ve.fromPartial(e.embeddedView)
                : void 0),
            (t.previewImageReference =
              e.previewImageReference !== void 0 &&
              e.previewImageReference !== null
                ? f.fromPartial(e.previewImageReference)
                : void 0),
            t
          );
        },
      }),
      (Sr = {
        encode(e, n = new t()) {
          return (
            e.dataModel !== void 0 &&
              Pr.encode(e.dataModel, n.uint32(50).fork()).join(),
            e.layoutNode !== void 0 &&
              L.encode(e.layoutNode, n.uint32(90).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ut();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 6:
                if (e !== 50) break;
                a.dataModel = Pr.decode(r, r.uint32());
                continue;
              case 11:
                if (e !== 90) break;
                a.layoutNode = L.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Sr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ut();
          return (
            (t.dataModel =
              e.dataModel !== void 0 && e.dataModel !== null
                ? Pr.fromPartial(e.dataModel)
                : void 0),
            (t.layoutNode =
              e.layoutNode !== void 0 && e.layoutNode !== null
                ? L.fromPartial(e.layoutNode)
                : void 0),
            t
          );
        },
      }),
      (L = {
        encode(e, n = new t()) {
          (e.name !== void 0 && n.uint32(10).string(e.name),
            e.styleLabel !== void 0 && n.uint32(18).string(e.styleLabel));
          for (let t of e.children) R.encode(t, n.uint32(50).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Wt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.name = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.styleLabel = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.children.push(R.decode(r, r.uint32()));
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
          let t = Wt();
          return (
            (t.name = e.name ?? void 0),
            (t.styleLabel = e.styleLabel ?? void 0),
            (t.children = e.children?.map((e) => R.fromPartial(e)) || []),
            t
          );
        },
      }),
      (R = {
        encode(e, n = new t()) {
          return (
            e.layoutNode !== void 0 &&
              L.encode(e.layoutNode, n.uint32(10).fork()).join(),
            e.algorithm !== void 0 &&
              Cr.encode(e.algorithm, n.uint32(18).fork()).join(),
            e.shape !== void 0 &&
              Tr.encode(e.shape, n.uint32(26).fork()).join(),
            e.presentationOf !== void 0 &&
              Er.encode(e.presentationOf, n.uint32(34).fork()).join(),
            e.forEach !== void 0 &&
              Dr.encode(e.forEach, n.uint32(42).fork()).join(),
            e.choose !== void 0 &&
              Or.encode(e.choose, n.uint32(50).fork()).join(),
            e.constraints !== void 0 &&
              Ar.encode(e.constraints, n.uint32(58).fork()).join(),
            e.rules !== void 0 &&
              Mr.encode(e.rules, n.uint32(66).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Gt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.layoutNode = L.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.algorithm = Cr.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.shape = Tr.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.presentationOf = Er.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.forEach = Dr.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.choose = Or.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                a.constraints = Ar.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 66) break;
                a.rules = Mr.decode(r, r.uint32());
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
          let t = Gt();
          return (
            (t.layoutNode =
              e.layoutNode !== void 0 && e.layoutNode !== null
                ? L.fromPartial(e.layoutNode)
                : void 0),
            (t.algorithm =
              e.algorithm !== void 0 && e.algorithm !== null
                ? Cr.fromPartial(e.algorithm)
                : void 0),
            (t.shape =
              e.shape !== void 0 && e.shape !== null
                ? Tr.fromPartial(e.shape)
                : void 0),
            (t.presentationOf =
              e.presentationOf !== void 0 && e.presentationOf !== null
                ? Er.fromPartial(e.presentationOf)
                : void 0),
            (t.forEach =
              e.forEach !== void 0 && e.forEach !== null
                ? Dr.fromPartial(e.forEach)
                : void 0),
            (t.choose =
              e.choose !== void 0 && e.choose !== null
                ? Or.fromPartial(e.choose)
                : void 0),
            (t.constraints =
              e.constraints !== void 0 && e.constraints !== null
                ? Ar.fromPartial(e.constraints)
                : void 0),
            (t.rules =
              e.rules !== void 0 && e.rules !== null
                ? Mr.fromPartial(e.rules)
                : void 0),
            t
          );
        },
      }),
      (Cr = {
        encode(e, n = new t()) {
          e.type !== `` && n.uint32(10).string(e.type);
          for (let t of e.parameters) wr.encode(t, n.uint32(26).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Kt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.type = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.parameters.push(wr.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Cr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Kt();
          return (
            (t.type = e.type ?? ``),
            (t.parameters = e.parameters?.map((e) => wr.fromPartial(e)) || []),
            t
          );
        },
      }),
      (wr = {
        encode(e, n = new t()) {
          return (
            e.type !== `` && n.uint32(10).string(e.type),
            e.value !== void 0 && n.uint32(18).string(e.value),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = qt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.type = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.value = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return wr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = qt();
          return ((t.type = e.type ?? ``), (t.value = e.value ?? void 0), t);
        },
      }),
      (Tr = {
        encode(e, n = new t()) {
          return (e.type !== void 0 && n.uint32(10).string(e.type), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Jt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.type = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Tr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Jt();
          return ((t.type = e.type ?? void 0), t);
        },
      }),
      (z = {
        encode(e, n = new t()) {
          for (let t of e.axes) n.uint32(10).string(t);
          for (let t of e.pointTypes) n.uint32(18).string(t);
          n.uint32(34).fork();
          for (let t of e.starts) n.int32(t);
          (n.join(), n.uint32(42).fork());
          for (let t of e.counts) n.uint32(t);
          (n.join(), n.uint32(50).fork());
          for (let t of e.steps) n.int32(t);
          return (n.join(), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Yt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.axes.push(r.string());
                continue;
              case 2:
                if (e !== 18) break;
                a.pointTypes.push(r.string());
                continue;
              case 4:
                if (e === 32) {
                  a.starts.push(r.int32());
                  continue;
                }
                if (e === 34) {
                  let e = r.uint32() + r.pos;
                  for (; r.pos < e; ) a.starts.push(r.int32());
                  continue;
                }
                break;
              case 5:
                if (e === 40) {
                  a.counts.push(r.uint32());
                  continue;
                }
                if (e === 42) {
                  let e = r.uint32() + r.pos;
                  for (; r.pos < e; ) a.counts.push(r.uint32());
                  continue;
                }
                break;
              case 6:
                if (e === 48) {
                  a.steps.push(r.int32());
                  continue;
                }
                if (e === 50) {
                  let e = r.uint32() + r.pos;
                  for (; r.pos < e; ) a.steps.push(r.int32());
                  continue;
                }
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
          let t = Yt();
          return (
            (t.axes = e.axes?.map((e) => e) || []),
            (t.pointTypes = e.pointTypes?.map((e) => e) || []),
            (t.starts = e.starts?.map((e) => e) || []),
            (t.counts = e.counts?.map((e) => e) || []),
            (t.steps = e.steps?.map((e) => e) || []),
            t
          );
        },
      }),
      (Er = {
        encode(e, n = new t()) {
          return (
            e.iterator !== void 0 &&
              z.encode(e.iterator, n.uint32(10).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Xt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.iterator = z.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Er.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Xt();
          return (
            (t.iterator =
              e.iterator !== void 0 && e.iterator !== null
                ? z.fromPartial(e.iterator)
                : void 0),
            t
          );
        },
      }),
      (Dr = {
        encode(e, n = new t()) {
          (e.reference !== void 0 && n.uint32(18).string(e.reference),
            e.iterator !== void 0 &&
              z.encode(e.iterator, n.uint32(26).fork()).join());
          for (let t of e.children) R.encode(t, n.uint32(34).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Zt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 2:
                if (e !== 18) break;
                a.reference = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.iterator = z.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.children.push(R.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Dr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Zt();
          return (
            (t.reference = e.reference ?? void 0),
            (t.iterator =
              e.iterator !== void 0 && e.iterator !== null
                ? z.fromPartial(e.iterator)
                : void 0),
            (t.children = e.children?.map((e) => R.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Or = {
        encode(e, n = new t()) {
          for (let t of e.branches) kr.encode(t, n.uint32(18).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Qt();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 2:
                if (e !== 18) break;
                a.branches.push(kr.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Or.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Qt();
          return (
            (t.branches = e.branches?.map((e) => kr.fromPartial(e)) || []),
            t
          );
        },
      }),
      (kr = {
        encode(e, n = new t()) {
          (e.isElse !== !1 && n.uint32(8).bool(e.isElse),
            e.iterator !== void 0 &&
              z.encode(e.iterator, n.uint32(26).fork()).join(),
            e.function !== void 0 && n.uint32(34).string(e.function),
            e.argument !== void 0 && n.uint32(42).string(e.argument),
            e.operator !== void 0 && n.uint32(50).string(e.operator),
            e.value !== void 0 && n.uint32(58).string(e.value));
          for (let t of e.children) R.encode(t, n.uint32(66).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = $t();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.isElse = r.bool();
                continue;
              case 3:
                if (e !== 26) break;
                a.iterator = z.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.function = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.argument = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.operator = r.string();
                continue;
              case 7:
                if (e !== 58) break;
                a.value = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.children.push(R.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return kr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = $t();
          return (
            (t.isElse = e.isElse ?? !1),
            (t.iterator =
              e.iterator !== void 0 && e.iterator !== null
                ? z.fromPartial(e.iterator)
                : void 0),
            (t.function = e.function ?? void 0),
            (t.argument = e.argument ?? void 0),
            (t.operator = e.operator ?? void 0),
            (t.value = e.value ?? void 0),
            (t.children = e.children?.map((e) => R.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Ar = {
        encode(e, n = new t()) {
          for (let t of e.constraints) jr.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = en();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.constraints.push(jr.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Ar.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = en();
          return (
            (t.constraints =
              e.constraints?.map((e) => jr.fromPartial(e)) || []),
            t
          );
        },
      }),
      (jr = {
        encode(e, n = new t()) {
          return (
            e.type !== `` && n.uint32(10).string(e.type),
            e.forTarget !== void 0 && n.uint32(18).string(e.forTarget),
            e.forName !== void 0 && n.uint32(26).string(e.forName),
            e.pointType !== void 0 && n.uint32(34).string(e.pointType),
            e.referenceType !== void 0 && n.uint32(42).string(e.referenceType),
            e.referenceFor !== void 0 && n.uint32(50).string(e.referenceFor),
            e.referenceForName !== void 0 &&
              n.uint32(58).string(e.referenceForName),
            e.referencePointType !== void 0 &&
              n.uint32(66).string(e.referencePointType),
            e.operator !== void 0 && n.uint32(74).string(e.operator),
            e.value !== void 0 && n.uint32(81).double(e.value),
            e.factor !== void 0 && n.uint32(89).double(e.factor),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = tn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.type = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.forTarget = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.forName = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.pointType = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.referenceType = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.referenceFor = r.string();
                continue;
              case 7:
                if (e !== 58) break;
                a.referenceForName = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.referencePointType = r.string();
                continue;
              case 9:
                if (e !== 74) break;
                a.operator = r.string();
                continue;
              case 10:
                if (e !== 81) break;
                a.value = r.double();
                continue;
              case 11:
                if (e !== 89) break;
                a.factor = r.double();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return jr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = tn();
          return (
            (t.type = e.type ?? ``),
            (t.forTarget = e.forTarget ?? void 0),
            (t.forName = e.forName ?? void 0),
            (t.pointType = e.pointType ?? void 0),
            (t.referenceType = e.referenceType ?? void 0),
            (t.referenceFor = e.referenceFor ?? void 0),
            (t.referenceForName = e.referenceForName ?? void 0),
            (t.referencePointType = e.referencePointType ?? void 0),
            (t.operator = e.operator ?? void 0),
            (t.value = e.value ?? void 0),
            (t.factor = e.factor ?? void 0),
            t
          );
        },
      }),
      (Mr = {
        encode(e, n = new t()) {
          for (let t of e.rules) Nr.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = nn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.rules.push(Nr.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Mr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = nn();
          return ((t.rules = e.rules?.map((e) => Nr.fromPartial(e)) || []), t);
        },
      }),
      (Nr = {
        encode(e, n = new t()) {
          return (
            e.type !== `` && n.uint32(10).string(e.type),
            e.forTarget !== void 0 && n.uint32(18).string(e.forTarget),
            e.forName !== void 0 && n.uint32(26).string(e.forName),
            e.value !== void 0 && n.uint32(41).double(e.value),
            e.factor !== void 0 && n.uint32(49).double(e.factor),
            e.max !== void 0 && n.uint32(57).double(e.max),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = rn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.type = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.forTarget = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.forName = r.string();
                continue;
              case 5:
                if (e !== 41) break;
                a.value = r.double();
                continue;
              case 6:
                if (e !== 49) break;
                a.factor = r.double();
                continue;
              case 7:
                if (e !== 57) break;
                a.max = r.double();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Nr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = rn();
          return (
            (t.type = e.type ?? ``),
            (t.forTarget = e.forTarget ?? void 0),
            (t.forName = e.forName ?? void 0),
            (t.value = e.value ?? void 0),
            (t.factor = e.factor ?? void 0),
            (t.max = e.max ?? void 0),
            t
          );
        },
      }),
      (Pr = {
        encode(e, n = new t()) {
          for (let t of e.points) Fr.encode(t, n.uint32(10).fork()).join();
          for (let t of e.connections) Ir.encode(t, n.uint32(18).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = an();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.points.push(Fr.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 18) break;
                a.connections.push(Ir.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Pr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = an();
          return (
            (t.points = e.points?.map((e) => Fr.fromPartial(e)) || []),
            (t.connections =
              e.connections?.map((e) => Ir.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Fr = {
        encode(e, n = new t()) {
          (e.modelId !== `` && n.uint32(10).string(e.modelId),
            e.type !== void 0 && n.uint32(18).string(e.type),
            e.connectionId !== void 0 && n.uint32(26).string(e.connectionId));
          for (let t of e.paragraphs) G.encode(t, n.uint32(42).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = on();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.modelId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.type = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.connectionId = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.paragraphs.push(G.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Fr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = on();
          return (
            (t.modelId = e.modelId ?? ``),
            (t.type = e.type ?? void 0),
            (t.connectionId = e.connectionId ?? void 0),
            (t.paragraphs = e.paragraphs?.map((e) => G.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Ir = {
        encode(e, n = new t()) {
          return (
            e.modelId !== `` && n.uint32(10).string(e.modelId),
            e.type !== void 0 && n.uint32(18).string(e.type),
            e.sourceId !== `` && n.uint32(26).string(e.sourceId),
            e.destinationId !== `` && n.uint32(34).string(e.destinationId),
            e.sourcePosition !== 0 && n.uint32(40).uint32(e.sourcePosition),
            e.destinationPosition !== 0 &&
              n.uint32(48).uint32(e.destinationPosition),
            e.parentTransitionId !== void 0 &&
              n.uint32(58).string(e.parentTransitionId),
            e.siblingTransitionId !== void 0 &&
              n.uint32(66).string(e.siblingTransitionId),
            e.presentationId !== void 0 &&
              n.uint32(74).string(e.presentationId),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = sn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.modelId = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.type = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.sourceId = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.destinationId = r.string();
                continue;
              case 5:
                if (e !== 40) break;
                a.sourcePosition = r.uint32();
                continue;
              case 6:
                if (e !== 48) break;
                a.destinationPosition = r.uint32();
                continue;
              case 7:
                if (e !== 58) break;
                a.parentTransitionId = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.siblingTransitionId = r.string();
                continue;
              case 9:
                if (e !== 74) break;
                a.presentationId = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Ir.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = sn();
          return (
            (t.modelId = e.modelId ?? ``),
            (t.type = e.type ?? void 0),
            (t.sourceId = e.sourceId ?? ``),
            (t.destinationId = e.destinationId ?? ``),
            (t.sourcePosition = e.sourcePosition ?? 0),
            (t.destinationPosition = e.destinationPosition ?? 0),
            (t.parentTransitionId = e.parentTransitionId ?? void 0),
            (t.siblingTransitionId = e.siblingTransitionId ?? void 0),
            (t.presentationId = e.presentationId ?? void 0),
            t
          );
        },
      }),
      (Lr = {
        encode(e, n = new t()) {
          return (
            e.type !== 0 && n.uint32(8).int32(e.type),
            e.side !== void 0 && n.uint32(18).string(e.side),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = cn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.type = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.side = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Lr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = cn();
          return ((t.type = e.type ?? 0), (t.side = e.side ?? void 0), t);
        },
      }),
      (Rr = {
        encode(e, n = new t()) {
          return (
            e.type !== 0 && n.uint32(8).int32(e.type),
            e.anchorParagraphId !== void 0 &&
              n.uint32(18).string(e.anchorParagraphId),
            e.horizontalRelativeFrom !== void 0 &&
              n.uint32(26).string(e.horizontalRelativeFrom),
            e.verticalRelativeFrom !== void 0 &&
              n.uint32(34).string(e.verticalRelativeFrom),
            e.xOffsetEmu !== void 0 && n.uint32(40).int64(e.xOffsetEmu),
            e.yOffsetEmu !== void 0 && n.uint32(48).int64(e.yOffsetEmu),
            e.horizontalAlignment !== void 0 &&
              n.uint32(58).string(e.horizontalAlignment),
            e.verticalAlignment !== void 0 &&
              n.uint32(66).string(e.verticalAlignment),
            e.wrap !== void 0 && Lr.encode(e.wrap, n.uint32(74).fork()).join(),
            e.distanceTopEmu !== void 0 && n.uint32(80).int64(e.distanceTopEmu),
            e.distanceBottomEmu !== void 0 &&
              n.uint32(88).int64(e.distanceBottomEmu),
            e.distanceLeftEmu !== void 0 &&
              n.uint32(96).int64(e.distanceLeftEmu),
            e.distanceRightEmu !== void 0 &&
              n.uint32(104).int64(e.distanceRightEmu),
            e.behindDocument !== void 0 && n.uint32(112).bool(e.behindDocument),
            e.layoutInCell !== void 0 && n.uint32(120).bool(e.layoutInCell),
            e.allowOverlap !== void 0 && n.uint32(128).bool(e.allowOverlap),
            e.relativeHeight !== void 0 &&
              n.uint32(136).uint32(e.relativeHeight),
            e.locked !== void 0 && n.uint32(144).bool(e.locked),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = ln();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.type = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.anchorParagraphId = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.horizontalRelativeFrom = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.verticalRelativeFrom = r.string();
                continue;
              case 5:
                if (e !== 40) break;
                a.xOffsetEmu = h(r.int64());
                continue;
              case 6:
                if (e !== 48) break;
                a.yOffsetEmu = h(r.int64());
                continue;
              case 7:
                if (e !== 58) break;
                a.horizontalAlignment = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.verticalAlignment = r.string();
                continue;
              case 9:
                if (e !== 74) break;
                a.wrap = Lr.decode(r, r.uint32());
                continue;
              case 10:
                if (e !== 80) break;
                a.distanceTopEmu = h(r.int64());
                continue;
              case 11:
                if (e !== 88) break;
                a.distanceBottomEmu = h(r.int64());
                continue;
              case 12:
                if (e !== 96) break;
                a.distanceLeftEmu = h(r.int64());
                continue;
              case 13:
                if (e !== 104) break;
                a.distanceRightEmu = h(r.int64());
                continue;
              case 14:
                if (e !== 112) break;
                a.behindDocument = r.bool();
                continue;
              case 15:
                if (e !== 120) break;
                a.layoutInCell = r.bool();
                continue;
              case 16:
                if (e !== 128) break;
                a.allowOverlap = r.bool();
                continue;
              case 17:
                if (e !== 136) break;
                a.relativeHeight = r.uint32();
                continue;
              case 18:
                if (e !== 144) break;
                a.locked = r.bool();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Rr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = ln();
          return (
            (t.type = e.type ?? 0),
            (t.anchorParagraphId = e.anchorParagraphId ?? void 0),
            (t.horizontalRelativeFrom = e.horizontalRelativeFrom ?? void 0),
            (t.verticalRelativeFrom = e.verticalRelativeFrom ?? void 0),
            (t.xOffsetEmu = e.xOffsetEmu ?? void 0),
            (t.yOffsetEmu = e.yOffsetEmu ?? void 0),
            (t.horizontalAlignment = e.horizontalAlignment ?? void 0),
            (t.verticalAlignment = e.verticalAlignment ?? void 0),
            (t.wrap =
              e.wrap !== void 0 && e.wrap !== null
                ? Lr.fromPartial(e.wrap)
                : void 0),
            (t.distanceTopEmu = e.distanceTopEmu ?? void 0),
            (t.distanceBottomEmu = e.distanceBottomEmu ?? void 0),
            (t.distanceLeftEmu = e.distanceLeftEmu ?? void 0),
            (t.distanceRightEmu = e.distanceRightEmu ?? void 0),
            (t.behindDocument = e.behindDocument ?? void 0),
            (t.layoutInCell = e.layoutInCell ?? void 0),
            (t.allowOverlap = e.allowOverlap ?? void 0),
            (t.relativeHeight = e.relativeHeight ?? void 0),
            (t.locked = e.locked ?? void 0),
            t
          );
        },
      }),
      (zr = {
        encode(e, n = new t()) {
          return (
            e.fromElementId !== `` && n.uint32(10).string(e.fromElementId),
            e.fromIdx !== 0 && n.uint32(16).int32(e.fromIdx),
            e.toElementId !== `` && n.uint32(26).string(e.toElementId),
            e.toIdx !== 0 && n.uint32(32).int32(e.toIdx),
            e.lineStyle !== void 0 &&
              Q.encode(e.lineStyle, n.uint32(42).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = un();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.fromElementId = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.fromIdx = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.toElementId = r.string();
                continue;
              case 4:
                if (e !== 32) break;
                a.toIdx = r.int32();
                continue;
              case 5:
                if (e !== 42) break;
                a.lineStyle = Q.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return zr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = un();
          return (
            (t.fromElementId = e.fromElementId ?? ``),
            (t.fromIdx = e.fromIdx ?? 0),
            (t.toElementId = e.toElementId ?? ``),
            (t.toIdx = e.toIdx ?? 0),
            (t.lineStyle =
              e.lineStyle !== void 0 && e.lineStyle !== null
                ? Q.fromPartial(e.lineStyle)
                : void 0),
            t
          );
        },
      }),
      (Br = {
        encode(e, n = new t()) {
          for (let t of e.rows) Gr.encode(t, n.uint32(10).fork()).join();
          n.uint32(18).fork();
          for (let t of e.columnWidths) n.int32(t);
          return (
            n.join(),
            e.properties !== void 0 &&
              B.encode(e.properties, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = dn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.rows.push(Gr.decode(r, r.uint32()));
                continue;
              case 2:
                if (e === 16) {
                  a.columnWidths.push(r.int32());
                  continue;
                }
                if (e === 18) {
                  let e = r.uint32() + r.pos;
                  for (; r.pos < e; ) a.columnWidths.push(r.int32());
                  continue;
                }
                break;
              case 3:
                if (e !== 26) break;
                a.properties = B.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Br.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = dn();
          return (
            (t.rows = e.rows?.map((e) => Gr.fromPartial(e)) || []),
            (t.columnWidths = e.columnWidths?.map((e) => e) || []),
            (t.properties =
              e.properties !== void 0 && e.properties !== null
                ? B.fromPartial(e.properties)
                : void 0),
            t
          );
        },
      }),
      (B = {
        encode(e, n = new t()) {
          (e.fill !== void 0 && c.encode(e.fill, n.uint32(10).fork()).join(),
            e.rightToLeft !== void 0 && n.uint32(16).bool(e.rightToLeft),
            e.firstRow !== void 0 && n.uint32(24).bool(e.firstRow),
            e.firstColumn !== void 0 && n.uint32(32).bool(e.firstColumn),
            e.lastRow !== void 0 && n.uint32(40).bool(e.lastRow),
            e.lastColumn !== void 0 && n.uint32(48).bool(e.lastColumn),
            e.bandedRows !== void 0 && n.uint32(56).bool(e.bandedRows),
            e.bandedColumns !== void 0 && n.uint32(64).bool(e.bandedColumns),
            e.styleId !== void 0 && n.uint32(74).string(e.styleId));
          for (let t of e.effects) J.encode(t, n.uint32(82).fork()).join();
          return (
            e.styleXml !== void 0 && n.uint32(90).string(e.styleXml),
            e.alignment !== void 0 && n.uint32(96).int32(e.alignment),
            e.borders !== void 0 &&
              Vr.encode(e.borders, n.uint32(106).fork()).join(),
            e.cellMargins !== void 0 &&
              Ur.encode(e.cellMargins, n.uint32(114).fork()).join(),
            e.keepTogether !== void 0 && n.uint32(120).bool(e.keepTogether),
            e.fillReference !== void 0 &&
              A.encode(e.fillReference, n.uint32(130).fork()).join(),
            e.effectReference !== void 0 &&
              A.encode(e.effectReference, n.uint32(138).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = fn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.fill = c.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 16) break;
                a.rightToLeft = r.bool();
                continue;
              case 3:
                if (e !== 24) break;
                a.firstRow = r.bool();
                continue;
              case 4:
                if (e !== 32) break;
                a.firstColumn = r.bool();
                continue;
              case 5:
                if (e !== 40) break;
                a.lastRow = r.bool();
                continue;
              case 6:
                if (e !== 48) break;
                a.lastColumn = r.bool();
                continue;
              case 7:
                if (e !== 56) break;
                a.bandedRows = r.bool();
                continue;
              case 8:
                if (e !== 64) break;
                a.bandedColumns = r.bool();
                continue;
              case 9:
                if (e !== 74) break;
                a.styleId = r.string();
                continue;
              case 10:
                if (e !== 82) break;
                a.effects.push(J.decode(r, r.uint32()));
                continue;
              case 11:
                if (e !== 90) break;
                a.styleXml = r.string();
                continue;
              case 12:
                if (e !== 96) break;
                a.alignment = r.int32();
                continue;
              case 13:
                if (e !== 106) break;
                a.borders = Vr.decode(r, r.uint32());
                continue;
              case 14:
                if (e !== 114) break;
                a.cellMargins = Ur.decode(r, r.uint32());
                continue;
              case 15:
                if (e !== 120) break;
                a.keepTogether = r.bool();
                continue;
              case 16:
                if (e !== 130) break;
                a.fillReference = A.decode(r, r.uint32());
                continue;
              case 17:
                if (e !== 138) break;
                a.effectReference = A.decode(r, r.uint32());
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
          let t = fn();
          return (
            (t.fill =
              e.fill !== void 0 && e.fill !== null
                ? c.fromPartial(e.fill)
                : void 0),
            (t.rightToLeft = e.rightToLeft ?? void 0),
            (t.firstRow = e.firstRow ?? void 0),
            (t.firstColumn = e.firstColumn ?? void 0),
            (t.lastRow = e.lastRow ?? void 0),
            (t.lastColumn = e.lastColumn ?? void 0),
            (t.bandedRows = e.bandedRows ?? void 0),
            (t.bandedColumns = e.bandedColumns ?? void 0),
            (t.styleId = e.styleId ?? void 0),
            (t.effects = e.effects?.map((e) => J.fromPartial(e)) || []),
            (t.styleXml = e.styleXml ?? void 0),
            (t.alignment = e.alignment ?? void 0),
            (t.borders =
              e.borders !== void 0 && e.borders !== null
                ? Vr.fromPartial(e.borders)
                : void 0),
            (t.cellMargins =
              e.cellMargins !== void 0 && e.cellMargins !== null
                ? Ur.fromPartial(e.cellMargins)
                : void 0),
            (t.keepTogether = e.keepTogether ?? void 0),
            (t.fillReference =
              e.fillReference !== void 0 && e.fillReference !== null
                ? A.fromPartial(e.fillReference)
                : void 0),
            (t.effectReference =
              e.effectReference !== void 0 && e.effectReference !== null
                ? A.fromPartial(e.effectReference)
                : void 0),
            t
          );
        },
      }),
      (V = {
        encode(e, n = new t()) {
          return (
            e.line !== void 0 && d.encode(e.line, n.uint32(10).fork()).join(),
            e.none !== void 0 && n.uint32(16).bool(e.none),
            e.lineReference !== void 0 &&
              A.encode(e.lineReference, n.uint32(26).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = pn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.line = d.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 16) break;
                a.none = r.bool();
                continue;
              case 3:
                if (e !== 26) break;
                a.lineReference = A.decode(r, r.uint32());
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
          let t = pn();
          return (
            (t.line =
              e.line !== void 0 && e.line !== null
                ? d.fromPartial(e.line)
                : void 0),
            (t.none = e.none ?? void 0),
            (t.lineReference =
              e.lineReference !== void 0 && e.lineReference !== null
                ? A.fromPartial(e.lineReference)
                : void 0),
            t
          );
        },
      }),
      (Vr = {
        encode(e, n = new t()) {
          return (
            e.top !== void 0 && V.encode(e.top, n.uint32(10).fork()).join(),
            e.right !== void 0 && V.encode(e.right, n.uint32(18).fork()).join(),
            e.bottom !== void 0 &&
              V.encode(e.bottom, n.uint32(26).fork()).join(),
            e.left !== void 0 && V.encode(e.left, n.uint32(34).fork()).join(),
            e.insideHorizontal !== void 0 &&
              V.encode(e.insideHorizontal, n.uint32(42).fork()).join(),
            e.insideVertical !== void 0 &&
              V.encode(e.insideVertical, n.uint32(50).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = mn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.top = V.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.right = V.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.bottom = V.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.left = V.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.insideHorizontal = V.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.insideVertical = V.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Vr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = mn();
          return (
            (t.top =
              e.top !== void 0 && e.top !== null
                ? V.fromPartial(e.top)
                : void 0),
            (t.right =
              e.right !== void 0 && e.right !== null
                ? V.fromPartial(e.right)
                : void 0),
            (t.bottom =
              e.bottom !== void 0 && e.bottom !== null
                ? V.fromPartial(e.bottom)
                : void 0),
            (t.left =
              e.left !== void 0 && e.left !== null
                ? V.fromPartial(e.left)
                : void 0),
            (t.insideHorizontal =
              e.insideHorizontal !== void 0 && e.insideHorizontal !== null
                ? V.fromPartial(e.insideHorizontal)
                : void 0),
            (t.insideVertical =
              e.insideVertical !== void 0 && e.insideVertical !== null
                ? V.fromPartial(e.insideVertical)
                : void 0),
            t
          );
        },
      }),
      (Hr = {
        encode(e, n = new t()) {
          return (
            e.top !== void 0 && V.encode(e.top, n.uint32(10).fork()).join(),
            e.right !== void 0 && V.encode(e.right, n.uint32(18).fork()).join(),
            e.bottom !== void 0 &&
              V.encode(e.bottom, n.uint32(26).fork()).join(),
            e.left !== void 0 && V.encode(e.left, n.uint32(34).fork()).join(),
            e.diagonalDown !== void 0 &&
              V.encode(e.diagonalDown, n.uint32(42).fork()).join(),
            e.diagonalUp !== void 0 &&
              V.encode(e.diagonalUp, n.uint32(50).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = hn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.top = V.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.right = V.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.bottom = V.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.left = V.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.diagonalDown = V.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.diagonalUp = V.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Hr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = hn();
          return (
            (t.top =
              e.top !== void 0 && e.top !== null
                ? V.fromPartial(e.top)
                : void 0),
            (t.right =
              e.right !== void 0 && e.right !== null
                ? V.fromPartial(e.right)
                : void 0),
            (t.bottom =
              e.bottom !== void 0 && e.bottom !== null
                ? V.fromPartial(e.bottom)
                : void 0),
            (t.left =
              e.left !== void 0 && e.left !== null
                ? V.fromPartial(e.left)
                : void 0),
            (t.diagonalDown =
              e.diagonalDown !== void 0 && e.diagonalDown !== null
                ? V.fromPartial(e.diagonalDown)
                : void 0),
            (t.diagonalUp =
              e.diagonalUp !== void 0 && e.diagonalUp !== null
                ? V.fromPartial(e.diagonalUp)
                : void 0),
            t
          );
        },
      }),
      (Ur = {
        encode(e, n = new t()) {
          return (
            e.left !== void 0 && n.uint32(8).int32(e.left),
            e.right !== void 0 && n.uint32(16).int32(e.right),
            e.top !== void 0 && n.uint32(24).int32(e.top),
            e.bottom !== void 0 && n.uint32(32).int32(e.bottom),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = gn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.left = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.right = r.int32();
                continue;
              case 3:
                if (e !== 24) break;
                a.top = r.int32();
                continue;
              case 4:
                if (e !== 32) break;
                a.bottom = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Ur.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = gn();
          return (
            (t.left = e.left ?? void 0),
            (t.right = e.right ?? void 0),
            (t.top = e.top ?? void 0),
            (t.bottom = e.bottom ?? void 0),
            t
          );
        },
      }),
      (Wr = {
        encode(e, n = new t()) {
          (e.id !== void 0 && n.uint32(58).string(e.id),
            e.text !== `` && n.uint32(10).string(e.text),
            e.textStyle !== void 0 &&
              p.encode(e.textStyle, n.uint32(18).fork()).join());
          for (let t of e.paragraphs) G.encode(t, n.uint32(26).fork()).join();
          for (let t of e.levelsStyles) u.encode(t, n.uint32(34).fork()).join();
          (e.fill !== void 0 && c.encode(e.fill, n.uint32(42).fork()).join(),
            e.lines !== void 0 && H.encode(e.lines, n.uint32(50).fork()).join(),
            e.gridSpan !== void 0 && n.uint32(64).int32(e.gridSpan),
            e.rowSpan !== void 0 && n.uint32(72).int32(e.rowSpan),
            e.horizontalMerge !== void 0 &&
              n.uint32(80).bool(e.horizontalMerge),
            e.verticalMerge !== void 0 && n.uint32(88).bool(e.verticalMerge),
            e.textDirection !== void 0 && n.uint32(98).string(e.textDirection),
            e.marginLeft !== void 0 && n.uint32(104).int32(e.marginLeft),
            e.marginRight !== void 0 && n.uint32(112).int32(e.marginRight),
            e.marginTop !== void 0 && n.uint32(120).int32(e.marginTop),
            e.marginBottom !== void 0 && n.uint32(128).int32(e.marginBottom),
            e.anchor !== void 0 && n.uint32(138).string(e.anchor),
            e.anchorCenter !== void 0 && n.uint32(144).bool(e.anchorCenter),
            e.horizontalOverflow !== void 0 &&
              n.uint32(154).string(e.horizontalOverflow));
          for (let t of e.elements) k.encode(t, n.uint32(162).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = _n();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 7:
                if (e !== 58) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 10) break;
                a.text = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.textStyle = p.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.paragraphs.push(G.decode(r, r.uint32()));
                continue;
              case 4:
                if (e !== 34) break;
                a.levelsStyles.push(u.decode(r, r.uint32()));
                continue;
              case 5:
                if (e !== 42) break;
                a.fill = c.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.lines = H.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 64) break;
                a.gridSpan = r.int32();
                continue;
              case 9:
                if (e !== 72) break;
                a.rowSpan = r.int32();
                continue;
              case 10:
                if (e !== 80) break;
                a.horizontalMerge = r.bool();
                continue;
              case 11:
                if (e !== 88) break;
                a.verticalMerge = r.bool();
                continue;
              case 12:
                if (e !== 98) break;
                a.textDirection = r.string();
                continue;
              case 13:
                if (e !== 104) break;
                a.marginLeft = r.int32();
                continue;
              case 14:
                if (e !== 112) break;
                a.marginRight = r.int32();
                continue;
              case 15:
                if (e !== 120) break;
                a.marginTop = r.int32();
                continue;
              case 16:
                if (e !== 128) break;
                a.marginBottom = r.int32();
                continue;
              case 17:
                if (e !== 138) break;
                a.anchor = r.string();
                continue;
              case 18:
                if (e !== 144) break;
                a.anchorCenter = r.bool();
                continue;
              case 19:
                if (e !== 154) break;
                a.horizontalOverflow = r.string();
                continue;
              case 20:
                if (e !== 162) break;
                a.elements.push(k.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Wr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = _n();
          return (
            (t.id = e.id ?? void 0),
            (t.text = e.text ?? ``),
            (t.textStyle =
              e.textStyle !== void 0 && e.textStyle !== null
                ? p.fromPartial(e.textStyle)
                : void 0),
            (t.paragraphs = e.paragraphs?.map((e) => G.fromPartial(e)) || []),
            (t.levelsStyles =
              e.levelsStyles?.map((e) => u.fromPartial(e)) || []),
            (t.fill =
              e.fill !== void 0 && e.fill !== null
                ? c.fromPartial(e.fill)
                : void 0),
            (t.lines =
              e.lines !== void 0 && e.lines !== null
                ? H.fromPartial(e.lines)
                : void 0),
            (t.gridSpan = e.gridSpan ?? void 0),
            (t.rowSpan = e.rowSpan ?? void 0),
            (t.horizontalMerge = e.horizontalMerge ?? void 0),
            (t.verticalMerge = e.verticalMerge ?? void 0),
            (t.textDirection = e.textDirection ?? void 0),
            (t.marginLeft = e.marginLeft ?? void 0),
            (t.marginRight = e.marginRight ?? void 0),
            (t.marginTop = e.marginTop ?? void 0),
            (t.marginBottom = e.marginBottom ?? void 0),
            (t.anchor = e.anchor ?? void 0),
            (t.anchorCenter = e.anchorCenter ?? void 0),
            (t.horizontalOverflow = e.horizontalOverflow ?? void 0),
            (t.elements = e.elements?.map((e) => k.fromPartial(e)) || []),
            t
          );
        },
      }),
      (H = {
        encode(e, n = new t()) {
          return (
            e.top !== void 0 && d.encode(e.top, n.uint32(10).fork()).join(),
            e.right !== void 0 && d.encode(e.right, n.uint32(18).fork()).join(),
            e.bottom !== void 0 &&
              d.encode(e.bottom, n.uint32(26).fork()).join(),
            e.left !== void 0 && d.encode(e.left, n.uint32(34).fork()).join(),
            e.diagonalDown !== void 0 &&
              d.encode(e.diagonalDown, n.uint32(42).fork()).join(),
            e.diagonalUp !== void 0 &&
              d.encode(e.diagonalUp, n.uint32(50).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = vn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.top = d.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.right = d.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.bottom = d.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.left = d.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.diagonalDown = d.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.diagonalUp = d.decode(r, r.uint32());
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
          let t = vn();
          return (
            (t.top =
              e.top !== void 0 && e.top !== null
                ? d.fromPartial(e.top)
                : void 0),
            (t.right =
              e.right !== void 0 && e.right !== null
                ? d.fromPartial(e.right)
                : void 0),
            (t.bottom =
              e.bottom !== void 0 && e.bottom !== null
                ? d.fromPartial(e.bottom)
                : void 0),
            (t.left =
              e.left !== void 0 && e.left !== null
                ? d.fromPartial(e.left)
                : void 0),
            (t.diagonalDown =
              e.diagonalDown !== void 0 && e.diagonalDown !== null
                ? d.fromPartial(e.diagonalDown)
                : void 0),
            (t.diagonalUp =
              e.diagonalUp !== void 0 && e.diagonalUp !== null
                ? d.fromPartial(e.diagonalUp)
                : void 0),
            t
          );
        },
      }),
      (Gr = {
        encode(e, n = new t()) {
          e.id !== void 0 && n.uint32(26).string(e.id);
          for (let t of e.cells) Wr.encode(t, n.uint32(10).fork()).join();
          return (e.heightEmu !== void 0 && n.uint32(16).int32(e.heightEmu), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = yn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 3:
                if (e !== 26) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 10) break;
                a.cells.push(Wr.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 16) break;
                a.heightEmu = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Gr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = yn();
          return (
            (t.id = e.id ?? void 0),
            (t.cells = e.cells?.map((e) => Wr.fromPartial(e)) || []),
            (t.heightEmu = e.heightEmu ?? void 0),
            t
          );
        },
      }),
      (Kr = {
        encode(e, n = new t()) {
          return (
            e.textStyle !== void 0 &&
              p.encode(e.textStyle, n.uint32(10).fork()).join(),
            e.paragraphStyle !== void 0 &&
              l.encode(e.paragraphStyle, n.uint32(18).fork()).join(),
            e.fill !== void 0 && c.encode(e.fill, n.uint32(26).fork()).join(),
            e.lines !== void 0 && H.encode(e.lines, n.uint32(34).fork()).join(),
            e.marginLeft !== void 0 && n.uint32(40).int32(e.marginLeft),
            e.marginRight !== void 0 && n.uint32(48).int32(e.marginRight),
            e.marginTop !== void 0 && n.uint32(56).int32(e.marginTop),
            e.marginBottom !== void 0 && n.uint32(64).int32(e.marginBottom),
            e.anchor !== void 0 && n.uint32(74).string(e.anchor),
            e.textDirection !== void 0 && n.uint32(82).string(e.textDirection),
            e.borders !== void 0 &&
              Hr.encode(e.borders, n.uint32(90).fork()).join(),
            e.fillReference !== void 0 &&
              A.encode(e.fillReference, n.uint32(98).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = bn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.textStyle = p.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.paragraphStyle = l.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.fill = c.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.lines = H.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 40) break;
                a.marginLeft = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.marginRight = r.int32();
                continue;
              case 7:
                if (e !== 56) break;
                a.marginTop = r.int32();
                continue;
              case 8:
                if (e !== 64) break;
                a.marginBottom = r.int32();
                continue;
              case 9:
                if (e !== 74) break;
                a.anchor = r.string();
                continue;
              case 10:
                if (e !== 82) break;
                a.textDirection = r.string();
                continue;
              case 11:
                if (e !== 90) break;
                a.borders = Hr.decode(r, r.uint32());
                continue;
              case 12:
                if (e !== 98) break;
                a.fillReference = A.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Kr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = bn();
          return (
            (t.textStyle =
              e.textStyle !== void 0 && e.textStyle !== null
                ? p.fromPartial(e.textStyle)
                : void 0),
            (t.paragraphStyle =
              e.paragraphStyle !== void 0 && e.paragraphStyle !== null
                ? l.fromPartial(e.paragraphStyle)
                : void 0),
            (t.fill =
              e.fill !== void 0 && e.fill !== null
                ? c.fromPartial(e.fill)
                : void 0),
            (t.lines =
              e.lines !== void 0 && e.lines !== null
                ? H.fromPartial(e.lines)
                : void 0),
            (t.marginLeft = e.marginLeft ?? void 0),
            (t.marginRight = e.marginRight ?? void 0),
            (t.marginTop = e.marginTop ?? void 0),
            (t.marginBottom = e.marginBottom ?? void 0),
            (t.anchor = e.anchor ?? void 0),
            (t.textDirection = e.textDirection ?? void 0),
            (t.borders =
              e.borders !== void 0 && e.borders !== null
                ? Hr.fromPartial(e.borders)
                : void 0),
            (t.fillReference =
              e.fillReference !== void 0 && e.fillReference !== null
                ? A.fromPartial(e.fillReference)
                : void 0),
            t
          );
        },
      }),
      (U = {
        encode(e, n = new t()) {
          return (
            e.tableProperties !== void 0 &&
              B.encode(e.tableProperties, n.uint32(10).fork()).join(),
            e.cellStyle !== void 0 &&
              Kr.encode(e.cellStyle, n.uint32(18).fork()).join(),
            e.textStyle !== void 0 &&
              p.encode(e.textStyle, n.uint32(26).fork()).join(),
            e.paragraphStyle !== void 0 &&
              l.encode(e.paragraphStyle, n.uint32(34).fork()).join(),
            e.spaceBefore !== void 0 && n.uint32(40).int32(e.spaceBefore),
            e.spaceAfter !== void 0 && n.uint32(48).int32(e.spaceAfter),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = xn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.tableProperties = B.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.cellStyle = Kr.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.textStyle = p.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.paragraphStyle = l.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 40) break;
                a.spaceBefore = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.spaceAfter = r.int32();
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
          let t = xn();
          return (
            (t.tableProperties =
              e.tableProperties !== void 0 && e.tableProperties !== null
                ? B.fromPartial(e.tableProperties)
                : void 0),
            (t.cellStyle =
              e.cellStyle !== void 0 && e.cellStyle !== null
                ? Kr.fromPartial(e.cellStyle)
                : void 0),
            (t.textStyle =
              e.textStyle !== void 0 && e.textStyle !== null
                ? p.fromPartial(e.textStyle)
                : void 0),
            (t.paragraphStyle =
              e.paragraphStyle !== void 0 && e.paragraphStyle !== null
                ? l.fromPartial(e.paragraphStyle)
                : void 0),
            (t.spaceBefore = e.spaceBefore ?? void 0),
            (t.spaceAfter = e.spaceAfter ?? void 0),
            t
          );
        },
      }),
      (W = {
        encode(e, n = new t()) {
          return (
            e.condition !== 0 && n.uint32(8).int32(e.condition),
            e.style !== void 0 && U.encode(e.style, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Sn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.condition = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.style = U.decode(r, r.uint32());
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
          let t = Sn();
          return (
            (t.condition = e.condition ?? 0),
            (t.style =
              e.style !== void 0 && e.style !== null
                ? U.fromPartial(e.style)
                : void 0),
            t
          );
        },
      }),
      (qr = {
        encode(e, n = new t()) {
          (e.id !== `` && n.uint32(10).string(e.id),
            e.name !== `` && n.uint32(18).string(e.name),
            e.basedOn !== void 0 && n.uint32(26).string(e.basedOn),
            e.wholeTable !== void 0 &&
              U.encode(e.wholeTable, n.uint32(34).fork()).join());
          for (let t of e.conditionalStyles)
            W.encode(t, n.uint32(42).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Cn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.name = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.basedOn = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.wholeTable = U.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.conditionalStyles.push(W.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return qr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Cn();
          return (
            (t.id = e.id ?? ``),
            (t.name = e.name ?? ``),
            (t.basedOn = e.basedOn ?? void 0),
            (t.wholeTable =
              e.wholeTable !== void 0 && e.wholeTable !== null
                ? U.fromPartial(e.wholeTable)
                : void 0),
            (t.conditionalStyles =
              e.conditionalStyles?.map((e) => W.fromPartial(e)) || []),
            t
          );
        },
      }),
      (G = {
        encode(e, n = new t()) {
          e.id !== void 0 && n.uint32(74).string(e.id);
          for (let t of e.runs) K.encode(t, n.uint32(10).fork()).join();
          (e.textStyle !== void 0 &&
            p.encode(e.textStyle, n.uint32(18).fork()).join(),
            e.bulletCharacter !== void 0 &&
              n.uint32(26).string(e.bulletCharacter),
            e.marginLeft !== void 0 && n.uint32(32).int32(e.marginLeft),
            e.indent !== void 0 && n.uint32(40).int32(e.indent),
            e.spaceAfter !== void 0 && n.uint32(48).int32(e.spaceAfter),
            e.spaceBefore !== void 0 && n.uint32(56).int32(e.spaceBefore),
            e.styleId !== void 0 && n.uint32(66).string(e.styleId),
            e.paragraphStyle !== void 0 &&
              l.encode(e.paragraphStyle, n.uint32(82).fork()).join(),
            e.docxSectionBreakCarrier !== void 0 &&
              n.uint32(88).bool(e.docxSectionBreakCarrier));
          for (let t of e.inlineNodes) Jr.encode(t, n.uint32(98).fork()).join();
          return (
            e.level !== void 0 && n.uint32(104).int32(e.level),
            e.endParagraphTextStyle !== void 0 &&
              p.encode(e.endParagraphTextStyle, n.uint32(114).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = wn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 9:
                if (e !== 74) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 10) break;
                a.runs.push(K.decode(r, r.uint32()));
                continue;
              case 2:
                if (e !== 18) break;
                a.textStyle = p.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.bulletCharacter = r.string();
                continue;
              case 4:
                if (e !== 32) break;
                a.marginLeft = r.int32();
                continue;
              case 5:
                if (e !== 40) break;
                a.indent = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.spaceAfter = r.int32();
                continue;
              case 7:
                if (e !== 56) break;
                a.spaceBefore = r.int32();
                continue;
              case 8:
                if (e !== 66) break;
                a.styleId = r.string();
                continue;
              case 10:
                if (e !== 82) break;
                a.paragraphStyle = l.decode(r, r.uint32());
                continue;
              case 11:
                if (e !== 88) break;
                a.docxSectionBreakCarrier = r.bool();
                continue;
              case 12:
                if (e !== 98) break;
                a.inlineNodes.push(Jr.decode(r, r.uint32()));
                continue;
              case 13:
                if (e !== 104) break;
                a.level = r.int32();
                continue;
              case 14:
                if (e !== 114) break;
                a.endParagraphTextStyle = p.decode(r, r.uint32());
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
          let t = wn();
          return (
            (t.id = e.id ?? void 0),
            (t.runs = e.runs?.map((e) => K.fromPartial(e)) || []),
            (t.textStyle =
              e.textStyle !== void 0 && e.textStyle !== null
                ? p.fromPartial(e.textStyle)
                : void 0),
            (t.bulletCharacter = e.bulletCharacter ?? void 0),
            (t.marginLeft = e.marginLeft ?? void 0),
            (t.indent = e.indent ?? void 0),
            (t.spaceAfter = e.spaceAfter ?? void 0),
            (t.spaceBefore = e.spaceBefore ?? void 0),
            (t.styleId = e.styleId ?? void 0),
            (t.paragraphStyle =
              e.paragraphStyle !== void 0 && e.paragraphStyle !== null
                ? l.fromPartial(e.paragraphStyle)
                : void 0),
            (t.docxSectionBreakCarrier = e.docxSectionBreakCarrier ?? void 0),
            (t.inlineNodes =
              e.inlineNodes?.map((e) => Jr.fromPartial(e)) || []),
            (t.level = e.level ?? void 0),
            (t.endParagraphTextStyle =
              e.endParagraphTextStyle !== void 0 &&
              e.endParagraphTextStyle !== null
                ? p.fromPartial(e.endParagraphTextStyle)
                : void 0),
            t
          );
        },
      }),
      (Jr = {
        encode(e, n = new t()) {
          return (
            e.textRun !== void 0 &&
              K.encode(e.textRun, n.uint32(10).fork()).join(),
            e.math !== void 0 && Qe.encode(e.math, n.uint32(18).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Tn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.textRun = K.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.math = Qe.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Jr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Tn();
          return (
            (t.textRun =
              e.textRun !== void 0 && e.textRun !== null
                ? K.fromPartial(e.textRun)
                : void 0),
            (t.math =
              e.math !== void 0 && e.math !== null
                ? Qe.fromPartial(e.math)
                : void 0),
            t
          );
        },
      }),
      (K = {
        encode(e, n = new t()) {
          (e.id !== void 0 && n.uint32(34).string(e.id),
            e.text !== `` && n.uint32(10).string(e.text),
            e.textStyle !== void 0 &&
              p.encode(e.textStyle, n.uint32(18).fork()).join(),
            e.hyperlink !== void 0 &&
              q.encode(e.hyperlink, n.uint32(26).fork()).join());
          for (let t of e.citations) n.uint32(42).string(t);
          for (let t of e.reviewMarkIds) n.uint32(50).string(t);
          return (
            e.styleId !== void 0 && n.uint32(58).string(e.styleId),
            e.fieldType !== void 0 && n.uint32(66).string(e.fieldType),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = En();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 4:
                if (e !== 34) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 10) break;
                a.text = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.textStyle = p.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.hyperlink = q.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.citations.push(r.string());
                continue;
              case 6:
                if (e !== 50) break;
                a.reviewMarkIds.push(r.string());
                continue;
              case 7:
                if (e !== 58) break;
                a.styleId = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.fieldType = r.string();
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
          let t = En();
          return (
            (t.id = e.id ?? void 0),
            (t.text = e.text ?? ``),
            (t.textStyle =
              e.textStyle !== void 0 && e.textStyle !== null
                ? p.fromPartial(e.textStyle)
                : void 0),
            (t.hyperlink =
              e.hyperlink !== void 0 && e.hyperlink !== null
                ? q.fromPartial(e.hyperlink)
                : void 0),
            (t.citations = e.citations?.map((e) => e) || []),
            (t.reviewMarkIds = e.reviewMarkIds?.map((e) => e) || []),
            (t.styleId = e.styleId ?? void 0),
            (t.fieldType = e.fieldType ?? void 0),
            t
          );
        },
      }),
      (q = {
        encode(e, n = new t()) {
          return (
            e.uri !== `` && n.uint32(10).string(e.uri),
            e.isExternal !== !1 && n.uint32(16).bool(e.isExternal),
            e.action !== `` && n.uint32(26).string(e.action),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Dn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.uri = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.isExternal = r.bool();
                continue;
              case 3:
                if (e !== 26) break;
                a.action = r.string();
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
          let t = Dn();
          return (
            (t.uri = e.uri ?? ``),
            (t.isExternal = e.isExternal ?? !1),
            (t.action = e.action ?? ``),
            t
          );
        },
      }),
      (Yr = {
        encode(e, n = new t()) {
          for (let t of e.effects) J.encode(t, n.uint32(10).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = On();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.effects.push(J.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Yr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = On();
          return (
            (t.effects = e.effects?.map((e) => J.fromPartial(e)) || []),
            t
          );
        },
      }),
      (J = {
        encode(e, n = new t()) {
          return (
            e.type !== 0 && n.uint32(8).int32(e.type),
            e.shadow !== void 0 &&
              ae.encode(e.shadow, n.uint32(18).fork()).join(),
            e.glow !== void 0 && Xr.encode(e.glow, n.uint32(26).fork()).join(),
            e.reflection !== void 0 &&
              Qr.encode(e.reflection, n.uint32(34).fork()).join(),
            e.softEdges !== void 0 &&
              Zr.encode(e.softEdges, n.uint32(42).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = kn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.type = r.int32();
                continue;
              case 2:
                if (e !== 18) break;
                a.shadow = ae.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.glow = Xr.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.reflection = Qr.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.softEdges = Zr.decode(r, r.uint32());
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
          let t = kn();
          return (
            (t.type = e.type ?? 0),
            (t.shadow =
              e.shadow !== void 0 && e.shadow !== null
                ? ae.fromPartial(e.shadow)
                : void 0),
            (t.glow =
              e.glow !== void 0 && e.glow !== null
                ? Xr.fromPartial(e.glow)
                : void 0),
            (t.reflection =
              e.reflection !== void 0 && e.reflection !== null
                ? Qr.fromPartial(e.reflection)
                : void 0),
            (t.softEdges =
              e.softEdges !== void 0 && e.softEdges !== null
                ? Zr.fromPartial(e.softEdges)
                : void 0),
            t
          );
        },
      }),
      (Xr = {
        encode(e, n = new t()) {
          return (
            e.color !== void 0 && a.encode(e.color, n.uint32(10).fork()).join(),
            e.radiusEmu !== void 0 && n.uint32(16).int64(e.radiusEmu),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            o = An();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                o.color = a.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 16) break;
                o.radiusEmu = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return o;
        },
        create(e) {
          return Xr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = An();
          return (
            (t.color =
              e.color !== void 0 && e.color !== null
                ? a.fromPartial(e.color)
                : void 0),
            (t.radiusEmu = e.radiusEmu ?? void 0),
            t
          );
        },
      }),
      (Zr = {
        encode(e, n = new t()) {
          return (e.radiusEmu !== void 0 && n.uint32(8).int64(e.radiusEmu), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = jn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.radiusEmu = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Zr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = jn();
          return ((t.radiusEmu = e.radiusEmu ?? void 0), t);
        },
      }),
      (Qr = {
        encode(e, n = new t()) {
          return (
            e.blurRadiusEmu !== void 0 && n.uint32(8).int64(e.blurRadiusEmu),
            e.startAlpha !== void 0 && n.uint32(16).int32(e.startAlpha),
            e.startPosition !== void 0 && n.uint32(24).int32(e.startPosition),
            e.endAlpha !== void 0 && n.uint32(32).int32(e.endAlpha),
            e.endPosition !== void 0 && n.uint32(40).int32(e.endPosition),
            e.distanceEmu !== void 0 && n.uint32(48).int64(e.distanceEmu),
            e.direction !== void 0 && n.uint32(56).int32(e.direction),
            e.fadeDirection !== void 0 && n.uint32(64).int32(e.fadeDirection),
            e.horizontalScale !== void 0 &&
              n.uint32(72).int32(e.horizontalScale),
            e.verticalScale !== void 0 && n.uint32(80).int32(e.verticalScale),
            e.horizontalSkew !== void 0 && n.uint32(88).int32(e.horizontalSkew),
            e.verticalSkew !== void 0 && n.uint32(96).int32(e.verticalSkew),
            e.alignment !== void 0 && n.uint32(106).string(e.alignment),
            e.rotateWithShape !== void 0 &&
              n.uint32(112).bool(e.rotateWithShape),
            e.alignmentType !== void 0 && n.uint32(120).int32(e.alignmentType),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Mn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.blurRadiusEmu = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.startAlpha = r.int32();
                continue;
              case 3:
                if (e !== 24) break;
                a.startPosition = r.int32();
                continue;
              case 4:
                if (e !== 32) break;
                a.endAlpha = r.int32();
                continue;
              case 5:
                if (e !== 40) break;
                a.endPosition = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.distanceEmu = h(r.int64());
                continue;
              case 7:
                if (e !== 56) break;
                a.direction = r.int32();
                continue;
              case 8:
                if (e !== 64) break;
                a.fadeDirection = r.int32();
                continue;
              case 9:
                if (e !== 72) break;
                a.horizontalScale = r.int32();
                continue;
              case 10:
                if (e !== 80) break;
                a.verticalScale = r.int32();
                continue;
              case 11:
                if (e !== 88) break;
                a.horizontalSkew = r.int32();
                continue;
              case 12:
                if (e !== 96) break;
                a.verticalSkew = r.int32();
                continue;
              case 13:
                if (e !== 106) break;
                a.alignment = r.string();
                continue;
              case 14:
                if (e !== 112) break;
                a.rotateWithShape = r.bool();
                continue;
              case 15:
                if (e !== 120) break;
                a.alignmentType = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return Qr.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Mn();
          return (
            (t.blurRadiusEmu = e.blurRadiusEmu ?? void 0),
            (t.startAlpha = e.startAlpha ?? void 0),
            (t.startPosition = e.startPosition ?? void 0),
            (t.endAlpha = e.endAlpha ?? void 0),
            (t.endPosition = e.endPosition ?? void 0),
            (t.distanceEmu = e.distanceEmu ?? void 0),
            (t.direction = e.direction ?? void 0),
            (t.fadeDirection = e.fadeDirection ?? void 0),
            (t.horizontalScale = e.horizontalScale ?? void 0),
            (t.verticalScale = e.verticalScale ?? void 0),
            (t.horizontalSkew = e.horizontalSkew ?? void 0),
            (t.verticalSkew = e.verticalSkew ?? void 0),
            (t.alignment = e.alignment ?? void 0),
            (t.rotateWithShape = e.rotateWithShape ?? void 0),
            (t.alignmentType = e.alignmentType ?? void 0),
            t
          );
        },
      }),
      ($r = {
        encode(e, n = new t()) {
          return (e.anchor !== `` && n.uint32(10).string(e.anchor), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Nn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.anchor = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return $r.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Nn();
          return ((t.anchor = e.anchor ?? ``), t);
        },
      }),
      (ei = {
        encode(e, n = new t()) {
          (e.geometry !== 0 && n.uint32(8).int32(e.geometry),
            e.fill !== void 0 && c.encode(e.fill, n.uint32(42).fork()).join(),
            e.line !== void 0 && d.encode(e.line, n.uint32(50).fork()).join());
          for (let t of e.adjustmentList)
            Y.encode(t, n.uint32(58).fork()).join();
          e.rectFormula !== void 0 &&
            ri.encode(e.rectFormula, n.uint32(66).fork()).join();
          for (let t of e.customPaths) di.encode(t, n.uint32(74).fork()).join();
          for (let t of e.customGeometryGuides)
            Y.encode(t, n.uint32(82).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Pn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.geometry = r.int32();
                continue;
              case 5:
                if (e !== 42) break;
                a.fill = c.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.line = d.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                a.adjustmentList.push(Y.decode(r, r.uint32()));
                continue;
              case 8:
                if (e !== 66) break;
                a.rectFormula = ri.decode(r, r.uint32());
                continue;
              case 9:
                if (e !== 74) break;
                a.customPaths.push(di.decode(r, r.uint32()));
                continue;
              case 10:
                if (e !== 82) break;
                a.customGeometryGuides.push(Y.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ei.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Pn();
          return (
            (t.geometry = e.geometry ?? 0),
            (t.fill =
              e.fill !== void 0 && e.fill !== null
                ? c.fromPartial(e.fill)
                : void 0),
            (t.line =
              e.line !== void 0 && e.line !== null
                ? d.fromPartial(e.line)
                : void 0),
            (t.adjustmentList =
              e.adjustmentList?.map((e) => Y.fromPartial(e)) || []),
            (t.rectFormula =
              e.rectFormula !== void 0 && e.rectFormula !== null
                ? ri.fromPartial(e.rectFormula)
                : void 0),
            (t.customPaths =
              e.customPaths?.map((e) => di.fromPartial(e)) || []),
            (t.customGeometryGuides =
              e.customGeometryGuides?.map((e) => Y.fromPartial(e)) || []),
            t
          );
        },
      }),
      (Y = {
        encode(e, n = new t()) {
          return (
            e.name !== `` && n.uint32(10).string(e.name),
            e.formula !== `` && n.uint32(18).string(e.formula),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Fn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.name = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.formula = r.string();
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
          let t = Fn();
          return ((t.name = e.name ?? ``), (t.formula = e.formula ?? ``), t);
        },
      }),
      (X = {
        encode(e, n = new t()) {
          (e.geometry !== `` && n.uint32(10).string(e.geometry),
            e.cropLeft !== 0 && n.uint32(16).uint32(e.cropLeft),
            e.cropTop !== 0 && n.uint32(24).uint32(e.cropTop),
            e.cropRight !== 0 && n.uint32(32).uint32(e.cropRight),
            e.cropBottom !== 0 && n.uint32(40).uint32(e.cropBottom));
          for (let t of e.adjustmentList)
            Y.encode(t, n.uint32(50).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = In();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.geometry = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.cropLeft = r.uint32();
                continue;
              case 3:
                if (e !== 24) break;
                a.cropTop = r.uint32();
                continue;
              case 4:
                if (e !== 32) break;
                a.cropRight = r.uint32();
                continue;
              case 5:
                if (e !== 40) break;
                a.cropBottom = r.uint32();
                continue;
              case 6:
                if (e !== 50) break;
                a.adjustmentList.push(Y.decode(r, r.uint32()));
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
          let t = In();
          return (
            (t.geometry = e.geometry ?? ``),
            (t.cropLeft = e.cropLeft ?? 0),
            (t.cropTop = e.cropTop ?? 0),
            (t.cropRight = e.cropRight ?? 0),
            (t.cropBottom = e.cropBottom ?? 0),
            (t.adjustmentList =
              e.adjustmentList?.map((e) => Y.fromPartial(e)) || []),
            t
          );
        },
      }),
      (ti = {
        encode(e, n = new t()) {
          return (
            e.contentType !== `` && n.uint32(10).string(e.contentType),
            e.data.length !== 0 && n.uint32(18).bytes(e.data),
            e.mask !== void 0 && X.encode(e.mask, n.uint32(26).fork()).join(),
            e.alt !== `` && n.uint32(34).string(e.alt),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Ln();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.contentType = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.data = r.bytes();
                continue;
              case 3:
                if (e !== 26) break;
                a.mask = X.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.alt = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ti.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Ln();
          return (
            (t.contentType = e.contentType ?? ``),
            (t.data = e.data ?? new Uint8Array()),
            (t.mask =
              e.mask !== void 0 && e.mask !== null
                ? X.fromPartial(e.mask)
                : void 0),
            (t.alt = e.alt ?? ``),
            t
          );
        },
      }),
      (ni = {
        encode(e, n = new t()) {
          return (
            e.contentType !== `` && n.uint32(10).string(e.contentType),
            e.data.length !== 0 && n.uint32(18).bytes(e.data),
            e.mask !== void 0 && X.encode(e.mask, n.uint32(26).fork()).join(),
            e.alt !== `` && n.uint32(34).string(e.alt),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Rn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.contentType = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.data = r.bytes();
                continue;
              case 3:
                if (e !== 26) break;
                a.mask = X.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.alt = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ni.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Rn();
          return (
            (t.contentType = e.contentType ?? ``),
            (t.data = e.data ?? new Uint8Array()),
            (t.mask =
              e.mask !== void 0 && e.mask !== null
                ? X.fromPartial(e.mask)
                : void 0),
            (t.alt = e.alt ?? ``),
            t
          );
        },
      }),
      (Z = {
        encode(e, n = new t()) {
          return (
            e.accent1 !== `` && n.uint32(10).string(e.accent1),
            e.accent2 !== `` && n.uint32(18).string(e.accent2),
            e.accent3 !== `` && n.uint32(26).string(e.accent3),
            e.accent4 !== `` && n.uint32(34).string(e.accent4),
            e.accent5 !== `` && n.uint32(42).string(e.accent5),
            e.accent6 !== `` && n.uint32(50).string(e.accent6),
            e.bg1 !== `` && n.uint32(58).string(e.bg1),
            e.bg2 !== `` && n.uint32(66).string(e.bg2),
            e.tx1 !== `` && n.uint32(74).string(e.tx1),
            e.tx2 !== `` && n.uint32(82).string(e.tx2),
            e.hlink !== `` && n.uint32(90).string(e.hlink),
            e.folHlink !== `` && n.uint32(98).string(e.folHlink),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = zn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.accent1 = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.accent2 = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.accent3 = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.accent4 = r.string();
                continue;
              case 5:
                if (e !== 42) break;
                a.accent5 = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.accent6 = r.string();
                continue;
              case 7:
                if (e !== 58) break;
                a.bg1 = r.string();
                continue;
              case 8:
                if (e !== 66) break;
                a.bg2 = r.string();
                continue;
              case 9:
                if (e !== 74) break;
                a.tx1 = r.string();
                continue;
              case 10:
                if (e !== 82) break;
                a.tx2 = r.string();
                continue;
              case 11:
                if (e !== 90) break;
                a.hlink = r.string();
                continue;
              case 12:
                if (e !== 98) break;
                a.folHlink = r.string();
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
          let t = zn();
          return (
            (t.accent1 = e.accent1 ?? ``),
            (t.accent2 = e.accent2 ?? ``),
            (t.accent3 = e.accent3 ?? ``),
            (t.accent4 = e.accent4 ?? ``),
            (t.accent5 = e.accent5 ?? ``),
            (t.accent6 = e.accent6 ?? ``),
            (t.bg1 = e.bg1 ?? ``),
            (t.bg2 = e.bg2 ?? ``),
            (t.tx1 = e.tx1 ?? ``),
            (t.tx2 = e.tx2 ?? ``),
            (t.hlink = e.hlink ?? ``),
            (t.folHlink = e.folHlink ?? ``),
            t
          );
        },
      }),
      (ri = {
        encode(e, n = new t()) {
          return (
            e.t !== `` && n.uint32(10).string(e.t),
            e.l !== `` && n.uint32(18).string(e.l),
            e.r !== `` && n.uint32(26).string(e.r),
            e.b !== `` && n.uint32(34).string(e.b),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Bn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.t = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.l = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.r = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.b = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ri.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Bn();
          return (
            (t.t = e.t ?? ``),
            (t.l = e.l ?? ``),
            (t.r = e.r ?? ``),
            (t.b = e.b ?? ``),
            t
          );
        },
      }),
      (ii = {
        encode(e, n = new t()) {
          return (
            e.x !== 0 && n.uint32(8).int64(e.x),
            e.y !== 0 && n.uint32(16).int64(e.y),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Vn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.x = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.y = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ii.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Vn();
          return ((t.x = e.x ?? 0), (t.y = e.y ?? 0), t);
        },
      }),
      (ai = {
        encode(e, n = new t()) {
          return (
            e.x !== 0 && n.uint32(8).int64(e.x),
            e.y !== 0 && n.uint32(16).int64(e.y),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Hn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.x = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.y = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ai.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Hn();
          return ((t.x = e.x ?? 0), (t.y = e.y ?? 0), t);
        },
      }),
      (oi = {
        encode(e, n = new t()) {
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Un();
          for (; r.pos < i; ) {
            let e = r.uint32();
            if ((e >>> 3, (e & 7) == 4 || e === 0)) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return oi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          return Un();
        },
      }),
      (si = {
        encode(e, n = new t()) {
          return (
            e.x1 !== 0 && n.uint32(8).int64(e.x1),
            e.y1 !== 0 && n.uint32(16).int64(e.y1),
            e.x !== 0 && n.uint32(24).int64(e.x),
            e.y !== 0 && n.uint32(32).int64(e.y),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Wn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.x1 = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.y1 = h(r.int64());
                continue;
              case 3:
                if (e !== 24) break;
                a.x = h(r.int64());
                continue;
              case 4:
                if (e !== 32) break;
                a.y = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return si.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Wn();
          return (
            (t.x1 = e.x1 ?? 0),
            (t.y1 = e.y1 ?? 0),
            (t.x = e.x ?? 0),
            (t.y = e.y ?? 0),
            t
          );
        },
      }),
      (ci = {
        encode(e, n = new t()) {
          return (
            e.x1 !== 0 && n.uint32(8).int64(e.x1),
            e.y1 !== 0 && n.uint32(16).int64(e.y1),
            e.x2 !== 0 && n.uint32(24).int64(e.x2),
            e.y2 !== 0 && n.uint32(32).int64(e.y2),
            e.x !== 0 && n.uint32(40).int64(e.x),
            e.y !== 0 && n.uint32(48).int64(e.y),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Gn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.x1 = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.y1 = h(r.int64());
                continue;
              case 3:
                if (e !== 24) break;
                a.x2 = h(r.int64());
                continue;
              case 4:
                if (e !== 32) break;
                a.y2 = h(r.int64());
                continue;
              case 5:
                if (e !== 40) break;
                a.x = h(r.int64());
                continue;
              case 6:
                if (e !== 48) break;
                a.y = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ci.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Gn();
          return (
            (t.x1 = e.x1 ?? 0),
            (t.y1 = e.y1 ?? 0),
            (t.x2 = e.x2 ?? 0),
            (t.y2 = e.y2 ?? 0),
            (t.x = e.x ?? 0),
            (t.y = e.y ?? 0),
            t
          );
        },
      }),
      (li = {
        encode(e, n = new t()) {
          return (
            e.widthRadius !== 0 && n.uint32(8).int64(e.widthRadius),
            e.heightRadius !== 0 && n.uint32(16).int64(e.heightRadius),
            e.startAngle !== 0 && n.uint32(24).int64(e.startAngle),
            e.swingAngle !== 0 && n.uint32(32).int64(e.swingAngle),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Kn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.widthRadius = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.heightRadius = h(r.int64());
                continue;
              case 3:
                if (e !== 24) break;
                a.startAngle = h(r.int64());
                continue;
              case 4:
                if (e !== 32) break;
                a.swingAngle = h(r.int64());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return li.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Kn();
          return (
            (t.widthRadius = e.widthRadius ?? 0),
            (t.heightRadius = e.heightRadius ?? 0),
            (t.startAngle = e.startAngle ?? 0),
            (t.swingAngle = e.swingAngle ?? 0),
            t
          );
        },
      }),
      (ui = {
        encode(e, n = new t()) {
          return (
            e.moveTo !== void 0 &&
              ii.encode(e.moveTo, n.uint32(10).fork()).join(),
            e.lineTo !== void 0 &&
              ai.encode(e.lineTo, n.uint32(18).fork()).join(),
            e.close !== void 0 &&
              oi.encode(e.close, n.uint32(26).fork()).join(),
            e.quadBezTo !== void 0 &&
              si.encode(e.quadBezTo, n.uint32(34).fork()).join(),
            e.cubicBezTo !== void 0 &&
              ci.encode(e.cubicBezTo, n.uint32(42).fork()).join(),
            e.arcTo !== void 0 &&
              li.encode(e.arcTo, n.uint32(50).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = qn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.moveTo = ii.decode(r, r.uint32());
                continue;
              case 2:
                if (e !== 18) break;
                a.lineTo = ai.decode(r, r.uint32());
                continue;
              case 3:
                if (e !== 26) break;
                a.close = oi.decode(r, r.uint32());
                continue;
              case 4:
                if (e !== 34) break;
                a.quadBezTo = si.decode(r, r.uint32());
                continue;
              case 5:
                if (e !== 42) break;
                a.cubicBezTo = ci.decode(r, r.uint32());
                continue;
              case 6:
                if (e !== 50) break;
                a.arcTo = li.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return ui.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = qn();
          return (
            (t.moveTo =
              e.moveTo !== void 0 && e.moveTo !== null
                ? ii.fromPartial(e.moveTo)
                : void 0),
            (t.lineTo =
              e.lineTo !== void 0 && e.lineTo !== null
                ? ai.fromPartial(e.lineTo)
                : void 0),
            (t.close =
              e.close !== void 0 && e.close !== null
                ? oi.fromPartial(e.close)
                : void 0),
            (t.quadBezTo =
              e.quadBezTo !== void 0 && e.quadBezTo !== null
                ? si.fromPartial(e.quadBezTo)
                : void 0),
            (t.cubicBezTo =
              e.cubicBezTo !== void 0 && e.cubicBezTo !== null
                ? ci.fromPartial(e.cubicBezTo)
                : void 0),
            (t.arcTo =
              e.arcTo !== void 0 && e.arcTo !== null
                ? li.fromPartial(e.arcTo)
                : void 0),
            t
          );
        },
      }),
      (di = {
        encode(e, n = new t()) {
          (e.id !== void 0 && n.uint32(34).string(e.id),
            e.widthEmu !== 0 && n.uint32(8).int64(e.widthEmu),
            e.heightEmu !== 0 && n.uint32(16).int64(e.heightEmu));
          for (let t of e.commands) ui.encode(t, n.uint32(26).fork()).join();
          return n;
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Jn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 4:
                if (e !== 34) break;
                a.id = r.string();
                continue;
              case 1:
                if (e !== 8) break;
                a.widthEmu = h(r.int64());
                continue;
              case 2:
                if (e !== 16) break;
                a.heightEmu = h(r.int64());
                continue;
              case 3:
                if (e !== 26) break;
                a.commands.push(ui.decode(r, r.uint32()));
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return di.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Jn();
          return (
            (t.id = e.id ?? void 0),
            (t.widthEmu = e.widthEmu ?? 0),
            (t.heightEmu = e.heightEmu ?? 0),
            (t.commands = e.commands?.map((e) => ui.fromPartial(e)) || []),
            t
          );
        },
      }),
      (fi = {
        encode(e, n = new t()) {
          return (e.themeId !== `` && n.uint32(10).string(e.themeId), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Yn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.themeId = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return fi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Yn();
          return ((t.themeId = e.themeId ?? ``), t);
        },
      }),
      (pi = {
        encode(e, n = new t()) {
          return (
            e.start !== 0 && n.uint32(8).int32(e.start),
            e.end !== 0 && n.uint32(16).int32(e.end),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Xn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.start = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.end = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return pi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Xn();
          return ((t.start = e.start ?? 0), (t.end = e.end ?? 0), t);
        },
      }),
      (mi = {
        encode(e, n = new t()) {
          return (
            e.runtime !== `` && n.uint32(10).string(e.runtime),
            e.exitCode !== 0 && n.uint32(16).int32(e.exitCode),
            e.durationMs !== 0 && n.uint32(25).double(e.durationMs),
            e.timestampIso8601 !== `` &&
              n.uint32(34).string(e.timestampIso8601),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Zn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.runtime = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.exitCode = r.int32();
                continue;
              case 3:
                if (e !== 25) break;
                a.durationMs = r.double();
                continue;
              case 4:
                if (e !== 34) break;
                a.timestampIso8601 = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return mi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Zn();
          return (
            (t.runtime = e.runtime ?? ``),
            (t.exitCode = e.exitCode ?? 0),
            (t.durationMs = e.durationMs ?? 0),
            (t.timestampIso8601 = e.timestampIso8601 ?? ``),
            t
          );
        },
      }),
      (hi = {
        encode(e, n = new t()) {
          return (
            e.id !== `` && n.uint32(10).string(e.id),
            e.kind !== 0 && n.uint32(16).int32(e.kind),
            e.theme !== void 0 &&
              fi.encode(e.theme, n.uint32(26).fork()).join(),
            e.script !== void 0 &&
              _i.encode(e.script, n.uint32(58).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = Qn();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 16) break;
                a.kind = r.int32();
                continue;
              case 3:
                if (e !== 26) break;
                a.theme = fi.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                a.script = _i.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return hi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = Qn();
          return (
            (t.id = e.id ?? ``),
            (t.kind = e.kind ?? 0),
            (t.theme =
              e.theme !== void 0 && e.theme !== null
                ? fi.fromPartial(e.theme)
                : void 0),
            (t.script =
              e.script !== void 0 && e.script !== null
                ? _i.fromPartial(e.script)
                : void 0),
            t
          );
        },
      }),
      (gi = {
        encode(e, n = new t()) {
          return (
            e.id !== `` && n.uint32(10).string(e.id),
            e.language !== `` && n.uint32(18).string(e.language),
            e.initSource !== `` && n.uint32(26).string(e.initSource),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = $n();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.id = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.language = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.initSource = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return gi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = $n();
          return (
            (t.id = e.id ?? ``),
            (t.language = e.language ?? ``),
            (t.initSource = e.initSource ?? ``),
            t
          );
        },
      }),
      (_i = {
        encode(e, n = new t()) {
          return (
            e.language !== `` && n.uint32(10).string(e.language),
            e.source !== `` && n.uint32(18).string(e.source),
            e.returnMode !== 0 && n.uint32(32).int32(e.returnMode),
            e.environmentId !== `` && n.uint32(42).string(e.environmentId),
            e.result !== void 0 &&
              vi.encode(e.result, n.uint32(50).fork()).join(),
            e.execution !== void 0 &&
              mi.encode(e.execution, n.uint32(58).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = er();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 10) break;
                a.language = r.string();
                continue;
              case 2:
                if (e !== 18) break;
                a.source = r.string();
                continue;
              case 4:
                if (e !== 32) break;
                a.returnMode = r.int32();
                continue;
              case 5:
                if (e !== 42) break;
                a.environmentId = r.string();
                continue;
              case 6:
                if (e !== 50) break;
                a.result = vi.decode(r, r.uint32());
                continue;
              case 7:
                if (e !== 58) break;
                a.execution = mi.decode(r, r.uint32());
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return _i.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = er();
          return (
            (t.language = e.language ?? ``),
            (t.source = e.source ?? ``),
            (t.returnMode = e.returnMode ?? 0),
            (t.environmentId = e.environmentId ?? ``),
            (t.result =
              e.result !== void 0 && e.result !== null
                ? vi.fromPartial(e.result)
                : void 0),
            (t.execution =
              e.execution !== void 0 && e.execution !== null
                ? mi.fromPartial(e.execution)
                : void 0),
            t
          );
        },
      }),
      (vi = {
        encode(e, n = new t()) {
          (e.json !== void 0 && n.uint32(18).string(e.json),
            e.stdout !== void 0 && n.uint32(26).string(e.stdout));
          for (let t of e.refs) n.uint32(34).string(t);
          return (e.error !== void 0 && n.uint32(42).string(e.error), n);
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = tr();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 2:
                if (e !== 18) break;
                a.json = r.string();
                continue;
              case 3:
                if (e !== 26) break;
                a.stdout = r.string();
                continue;
              case 4:
                if (e !== 34) break;
                a.refs.push(r.string());
                continue;
              case 5:
                if (e !== 42) break;
                a.error = r.string();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return vi.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = tr();
          return (
            (t.json = e.json ?? void 0),
            (t.stdout = e.stdout ?? void 0),
            (t.refs = e.refs?.map((e) => e) || []),
            (t.error = e.error ?? void 0),
            t
          );
        },
      }),
      (Q = {
        encode(e, n = new t()) {
          return (
            e.cap !== void 0 && n.uint32(40).int32(e.cap),
            e.join !== void 0 && n.uint32(48).int32(e.join),
            e.head !== void 0 && $.encode(e.head, n.uint32(58).fork()).join(),
            e.tail !== void 0 && $.encode(e.tail, n.uint32(66).fork()).join(),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = nr();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 5:
                if (e !== 40) break;
                a.cap = r.int32();
                continue;
              case 6:
                if (e !== 48) break;
                a.join = r.int32();
                continue;
              case 7:
                if (e !== 58) break;
                a.head = $.decode(r, r.uint32());
                continue;
              case 8:
                if (e !== 66) break;
                a.tail = $.decode(r, r.uint32());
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
          let t = nr();
          return (
            (t.cap = e.cap ?? void 0),
            (t.join = e.join ?? void 0),
            (t.head =
              e.head !== void 0 && e.head !== null
                ? $.fromPartial(e.head)
                : void 0),
            (t.tail =
              e.tail !== void 0 && e.tail !== null
                ? $.fromPartial(e.tail)
                : void 0),
            t
          );
        },
      }),
      ($ = {
        encode(e, n = new t()) {
          return (
            e.type !== 0 && n.uint32(8).int32(e.type),
            e.width !== 0 && n.uint32(16).int32(e.width),
            e.length !== 0 && n.uint32(24).int32(e.length),
            n
          );
        },
        decode(e, t) {
          let r = e instanceof n ? e : new n(e),
            i = t === void 0 ? r.len : r.pos + t,
            a = rr();
          for (; r.pos < i; ) {
            let e = r.uint32();
            switch (e >>> 3) {
              case 1:
                if (e !== 8) break;
                a.type = r.int32();
                continue;
              case 2:
                if (e !== 16) break;
                a.width = r.int32();
                continue;
              case 3:
                if (e !== 24) break;
                a.length = r.int32();
                continue;
            }
            if ((e & 7) == 4 || e === 0) break;
            r.skip(e & 7);
          }
          return a;
        },
        create(e) {
          return $.fromPartial(e ?? {});
        },
        fromPartial(e) {
          let t = rr();
          return (
            (t.type = e.type ?? 0),
            (t.width = e.width ?? 0),
            (t.length = e.length ?? 0),
            t
          );
        },
      }),
      (yi = (() => {
        if (typeof globalThis < `u`) return globalThis;
        if (typeof self < `u`) return self;
        if (typeof window < `u`) return window;
        if (typeof global < `u`) return global;
        throw `Unable to locate global object`;
      })()));
  }))();
}
export {
  yr as $,
  bi as $t,
  or as A,
  Tr as At,
  ti as B,
  H as Bt,
  hr as C,
  Dr as Ct,
  lr as D,
  Er as Dt,
  Yr as E,
  wr as Et,
  _ as F,
  Vr as Ft,
  G,
  U as Gt,
  Jr as H,
  B as Ht,
  ar as I,
  Wr as It,
  ui as J,
  K as Jt,
  li as K,
  C as Kt,
  v as L,
  Hr as Lt,
  Lr as M,
  Zr as Mt,
  sr as N,
  A as Nt,
  k as O,
  Nr as Ot,
  xr as P,
  V as Pt,
  si as Q,
  ni as Qt,
  Xr as R,
  Ur as Rt,
  _r as S,
  Ar as St,
  J as T,
  L as Tt,
  D as U,
  Gr as Ut,
  X as V,
  Br as Vt,
  F as W,
  qr as Wt,
  ai as X,
  S as Xt,
  ci as Y,
  y as Yt,
  ii as Z,
  b as Zt,
  Q as _,
  Cr as _t,
  hi as a,
  Ue as an,
  I as at,
  vr as b,
  kr as bt,
  mi as c,
  Je as cn,
  pr as ct,
  fi as d,
  vt as dn,
  ei as dt,
  ir as en,
  T as et,
  Z as f,
  me as fn,
  O as ft,
  zr as g,
  Sr as gt,
  fr as h,
  Pr as ht,
  br as i,
  Ke as in,
  Qr as it,
  cr as j,
  Fr as jt,
  Rr as k,
  Mr as kt,
  pi as l,
  We as ln,
  M as lt,
  W as m,
  Ir as mt,
  $r as n,
  Xe as nn,
  w as nt,
  ur as o,
  Ze as on,
  j as ot,
  x as p,
  be as pn,
  E as pt,
  oi as q,
  g as qt,
  P as r,
  He as rn,
  ri as rt,
  gi as s,
  qe as sn,
  _i as st,
  Y as t,
  Ye as tn,
  dr as tt,
  vi as u,
  Ge as un,
  N as ut,
  mr as v,
  R as vt,
  di as w,
  z as wt,
  gr as x,
  jr as xt,
  $ as y,
  Or as yt,
  q as z,
  Kr as zt,
};
//# sourceMappingURL=presentation-b15e27d58b86.js.map
