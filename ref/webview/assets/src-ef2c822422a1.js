import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { ncn as t } from "./app-shared-122c56612a72.js";
function n() {
  return {
    enter: { mathFlow: e, mathFlowFenceMeta: t, mathText: a },
    exit: {
      mathFlow: i,
      mathFlowFence: r,
      mathFlowFenceMeta: n,
      mathFlowValue: s,
      mathText: o,
      mathTextData: s,
    },
  };
  function e(e) {
    this.enter(
      {
        type: `math`,
        meta: null,
        value: ``,
        data: {
          hName: `pre`,
          hChildren: [
            {
              type: `element`,
              tagName: `code`,
              properties: { className: [`language-math`, `math-display`] },
              children: [],
            },
          ],
        },
      },
      e,
    );
  }
  function t() {
    this.buffer();
  }
  function n() {
    let e = this.resume(),
      t = this.stack[this.stack.length - 1];
    (t.type, (t.meta = e));
  }
  function r() {
    this.data.mathFlowInside ||
      (this.buffer(), (this.data.mathFlowInside = !0));
  }
  function i(e) {
    let t = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ``),
      n = this.stack[this.stack.length - 1];
    (n.type, this.exit(e), (n.value = t));
    let r = n.data.hChildren[0];
    (r.type,
      r.tagName,
      r.children.push({ type: `text`, value: t }),
      (this.data.mathFlowInside = void 0));
  }
  function a(e) {
    (this.enter(
      {
        type: `inlineMath`,
        value: ``,
        data: {
          hName: `code`,
          hProperties: { className: [`language-math`, `math-inline`] },
          hChildren: [],
        },
      },
      e,
    ),
      this.buffer());
  }
  function o(e) {
    let t = this.resume(),
      n = this.stack[this.stack.length - 1];
    (n.type,
      this.exit(e),
      (n.value = t),
      n.data.hChildren.push({ type: `text`, value: t }));
  }
  function s(e) {
    (this.config.enter.data.call(this, e), this.config.exit.data.call(this, e));
  }
}
function r(e) {
  let n = (e || {}).singleDollarTextMath;
  return (
    (n ??= !0),
    (i.peek = a),
    {
      unsafe: [
        { character: `\r`, inConstruct: `mathFlowMeta` },
        {
          character: `
`,
          inConstruct: `mathFlowMeta`,
        },
        { character: `$`, after: n ? void 0 : `\\$`, inConstruct: `phrasing` },
        { character: `$`, inConstruct: `mathFlowMeta` },
        { atBreak: !0, character: `$`, after: `\\$` },
      ],
      handlers: { math: r, inlineMath: i },
    }
  );
  function r(e, n, r, i) {
    let a = e.value || ``,
      o = r.createTracker(i),
      s = `$`.repeat(Math.max(t(a, `$`) + 1, 2)),
      c = r.enter(`mathFlow`),
      l = o.move(s);
    if (e.meta) {
      let t = r.enter(`mathFlowMeta`);
      ((l += o.move(
        r.safe(e.meta, {
          after: `
`,
          before: l,
          encode: [`$`],
          ...o.current(),
        }),
      )),
        t());
    }
    return (
      (l += o.move(`
`)),
      a &&
        (l += o.move(
          a +
            `
`,
        )),
      (l += o.move(s)),
      c(),
      l
    );
  }
  function i(e, t, r) {
    let i = e.value || ``,
      a = 1;
    for (n || a++; RegExp(`(^|[^$])` + `\\$`.repeat(a) + `([^$]|$)`).test(i); )
      a++;
    let o = `$`.repeat(a);
    /[^ \r\n]/.test(i) &&
      ((/^[ \r\n]/.test(i) && /[ \r\n]$/.test(i)) || /^\$|\$$/.test(i)) &&
      (i = ` ` + i + ` `);
    let s = -1;
    for (; ++s < r.unsafe.length; ) {
      let e = r.unsafe[s];
      if (!e.atBreak) continue;
      let t = r.compilePattern(e),
        n;
      for (; (n = t.exec(i)); ) {
        let e = n.index;
        (i.codePointAt(e) === 10 && i.codePointAt(e - 1) === 13 && e--,
          (i = i.slice(0, e) + ` ` + i.slice(n.index + 1)));
      }
    }
    return o + i + o;
  }
  function a() {
    return `$`;
  }
}
function i() {
  return (i = e(() => {}))();
}
var a;
function o() {
  return (o = e(() => {
    a = {
      carriageReturn: -5,
      lineFeed: -4,
      carriageReturnLineFeed: -3,
      horizontalTab: -2,
      virtualSpace: -1,
      eof: null,
      nul: 0,
      soh: 1,
      stx: 2,
      etx: 3,
      eot: 4,
      enq: 5,
      ack: 6,
      bel: 7,
      bs: 8,
      ht: 9,
      lf: 10,
      vt: 11,
      ff: 12,
      cr: 13,
      so: 14,
      si: 15,
      dle: 16,
      dc1: 17,
      dc2: 18,
      dc3: 19,
      dc4: 20,
      nak: 21,
      syn: 22,
      etb: 23,
      can: 24,
      em: 25,
      sub: 26,
      esc: 27,
      fs: 28,
      gs: 29,
      rs: 30,
      us: 31,
      space: 32,
      exclamationMark: 33,
      quotationMark: 34,
      numberSign: 35,
      dollarSign: 36,
      percentSign: 37,
      ampersand: 38,
      apostrophe: 39,
      leftParenthesis: 40,
      rightParenthesis: 41,
      asterisk: 42,
      plusSign: 43,
      comma: 44,
      dash: 45,
      dot: 46,
      slash: 47,
      digit0: 48,
      digit1: 49,
      digit2: 50,
      digit3: 51,
      digit4: 52,
      digit5: 53,
      digit6: 54,
      digit7: 55,
      digit8: 56,
      digit9: 57,
      colon: 58,
      semicolon: 59,
      lessThan: 60,
      equalsTo: 61,
      greaterThan: 62,
      questionMark: 63,
      atSign: 64,
      uppercaseA: 65,
      uppercaseB: 66,
      uppercaseC: 67,
      uppercaseD: 68,
      uppercaseE: 69,
      uppercaseF: 70,
      uppercaseG: 71,
      uppercaseH: 72,
      uppercaseI: 73,
      uppercaseJ: 74,
      uppercaseK: 75,
      uppercaseL: 76,
      uppercaseM: 77,
      uppercaseN: 78,
      uppercaseO: 79,
      uppercaseP: 80,
      uppercaseQ: 81,
      uppercaseR: 82,
      uppercaseS: 83,
      uppercaseT: 84,
      uppercaseU: 85,
      uppercaseV: 86,
      uppercaseW: 87,
      uppercaseX: 88,
      uppercaseY: 89,
      uppercaseZ: 90,
      leftSquareBracket: 91,
      backslash: 92,
      rightSquareBracket: 93,
      caret: 94,
      underscore: 95,
      graveAccent: 96,
      lowercaseA: 97,
      lowercaseB: 98,
      lowercaseC: 99,
      lowercaseD: 100,
      lowercaseE: 101,
      lowercaseF: 102,
      lowercaseG: 103,
      lowercaseH: 104,
      lowercaseI: 105,
      lowercaseJ: 106,
      lowercaseK: 107,
      lowercaseL: 108,
      lowercaseM: 109,
      lowercaseN: 110,
      lowercaseO: 111,
      lowercaseP: 112,
      lowercaseQ: 113,
      lowercaseR: 114,
      lowercaseS: 115,
      lowercaseT: 116,
      lowercaseU: 117,
      lowercaseV: 118,
      lowercaseW: 119,
      lowercaseX: 120,
      lowercaseY: 121,
      lowercaseZ: 122,
      leftCurlyBrace: 123,
      verticalBar: 124,
      rightCurlyBrace: 125,
      tilde: 126,
      del: 127,
      byteOrderMarker: 65279,
      replacementCharacter: 65533,
    };
  }))();
}
function s() {
  return (s = e(() => {}))();
}
function c(e) {
  return e !== null && (e < 0 || e === 32);
}
function l(e) {
  return e !== null && e < -2;
}
function u(e) {
  return e === -2 || e === -1 || e === 32;
}
function d(e) {
  return t;
  function t(t) {
    return t !== null && e.test(String.fromCharCode(t));
  }
}
var f;
function p() {
  return (p = e(() => {
    (s(), (f = d(/[\dA-Za-z]/)));
  }))();
}
function m(e, t, n, r) {
  let i = r ? r - 1 : 1 / 0,
    a = 0;
  return o;
  function o(r) {
    return u(r) ? (e.enter(n), s(r)) : t(r);
  }
  function s(r) {
    return u(r) && a++ < i ? (e.consume(r), s) : (e.exit(n), t(r));
  }
}
function h() {
  return (h = e(() => {
    p();
  }))();
}
var g;
function _() {
  return (_ = e(() => {
    g = {
      attentionSideBefore: 1,
      attentionSideAfter: 2,
      atxHeadingOpeningFenceSizeMax: 6,
      autolinkDomainSizeMax: 63,
      autolinkSchemeSizeMax: 32,
      cdataOpeningString: `CDATA[`,
      characterGroupWhitespace: 1,
      characterGroupPunctuation: 2,
      characterReferenceDecimalSizeMax: 7,
      characterReferenceHexadecimalSizeMax: 6,
      characterReferenceNamedSizeMax: 31,
      codeFencedSequenceSizeMin: 3,
      contentTypeDocument: `document`,
      contentTypeFlow: `flow`,
      contentTypeContent: `content`,
      contentTypeString: `string`,
      contentTypeText: `text`,
      hardBreakPrefixSizeMin: 2,
      htmlRaw: 1,
      htmlComment: 2,
      htmlInstruction: 3,
      htmlDeclaration: 4,
      htmlCdata: 5,
      htmlBasic: 6,
      htmlComplete: 7,
      htmlRawSizeMax: 8,
      linkResourceDestinationBalanceMax: 32,
      linkReferenceSizeMax: 999,
      listItemValueSizeMax: 10,
      numericBaseDecimal: 10,
      numericBaseHexadecimal: 16,
      tabSize: 4,
      thematicBreakMarkerCountMin: 3,
      v8MaxSafeChunkSize: 1e4,
    };
  }))();
}
var v;
function y() {
  return (y = e(() => {
    v = {
      data: `data`,
      whitespace: `whitespace`,
      lineEnding: `lineEnding`,
      lineEndingBlank: `lineEndingBlank`,
      linePrefix: `linePrefix`,
      lineSuffix: `lineSuffix`,
      atxHeading: `atxHeading`,
      atxHeadingSequence: `atxHeadingSequence`,
      atxHeadingText: `atxHeadingText`,
      autolink: `autolink`,
      autolinkEmail: `autolinkEmail`,
      autolinkMarker: `autolinkMarker`,
      autolinkProtocol: `autolinkProtocol`,
      characterEscape: `characterEscape`,
      characterEscapeValue: `characterEscapeValue`,
      characterReference: `characterReference`,
      characterReferenceMarker: `characterReferenceMarker`,
      characterReferenceMarkerNumeric: `characterReferenceMarkerNumeric`,
      characterReferenceMarkerHexadecimal: `characterReferenceMarkerHexadecimal`,
      characterReferenceValue: `characterReferenceValue`,
      codeFenced: `codeFenced`,
      codeFencedFence: `codeFencedFence`,
      codeFencedFenceSequence: `codeFencedFenceSequence`,
      codeFencedFenceInfo: `codeFencedFenceInfo`,
      codeFencedFenceMeta: `codeFencedFenceMeta`,
      codeFlowValue: `codeFlowValue`,
      codeIndented: `codeIndented`,
      codeText: `codeText`,
      codeTextData: `codeTextData`,
      codeTextPadding: `codeTextPadding`,
      codeTextSequence: `codeTextSequence`,
      content: `content`,
      definition: `definition`,
      definitionDestination: `definitionDestination`,
      definitionDestinationLiteral: `definitionDestinationLiteral`,
      definitionDestinationLiteralMarker: `definitionDestinationLiteralMarker`,
      definitionDestinationRaw: `definitionDestinationRaw`,
      definitionDestinationString: `definitionDestinationString`,
      definitionLabel: `definitionLabel`,
      definitionLabelMarker: `definitionLabelMarker`,
      definitionLabelString: `definitionLabelString`,
      definitionMarker: `definitionMarker`,
      definitionTitle: `definitionTitle`,
      definitionTitleMarker: `definitionTitleMarker`,
      definitionTitleString: `definitionTitleString`,
      emphasis: `emphasis`,
      emphasisSequence: `emphasisSequence`,
      emphasisText: `emphasisText`,
      escapeMarker: `escapeMarker`,
      hardBreakEscape: `hardBreakEscape`,
      hardBreakTrailing: `hardBreakTrailing`,
      htmlFlow: `htmlFlow`,
      htmlFlowData: `htmlFlowData`,
      htmlText: `htmlText`,
      htmlTextData: `htmlTextData`,
      image: `image`,
      label: `label`,
      labelText: `labelText`,
      labelLink: `labelLink`,
      labelImage: `labelImage`,
      labelMarker: `labelMarker`,
      labelImageMarker: `labelImageMarker`,
      labelEnd: `labelEnd`,
      link: `link`,
      paragraph: `paragraph`,
      reference: `reference`,
      referenceMarker: `referenceMarker`,
      referenceString: `referenceString`,
      resource: `resource`,
      resourceDestination: `resourceDestination`,
      resourceDestinationLiteral: `resourceDestinationLiteral`,
      resourceDestinationLiteralMarker: `resourceDestinationLiteralMarker`,
      resourceDestinationRaw: `resourceDestinationRaw`,
      resourceDestinationString: `resourceDestinationString`,
      resourceMarker: `resourceMarker`,
      resourceTitle: `resourceTitle`,
      resourceTitleMarker: `resourceTitleMarker`,
      resourceTitleString: `resourceTitleString`,
      setextHeading: `setextHeading`,
      setextHeadingText: `setextHeadingText`,
      setextHeadingLine: `setextHeadingLine`,
      setextHeadingLineSequence: `setextHeadingLineSequence`,
      strong: `strong`,
      strongSequence: `strongSequence`,
      strongText: `strongText`,
      thematicBreak: `thematicBreak`,
      thematicBreakSequence: `thematicBreakSequence`,
      blockQuote: `blockQuote`,
      blockQuotePrefix: `blockQuotePrefix`,
      blockQuoteMarker: `blockQuoteMarker`,
      blockQuotePrefixWhitespace: `blockQuotePrefixWhitespace`,
      listOrdered: `listOrdered`,
      listUnordered: `listUnordered`,
      listItemIndent: `listItemIndent`,
      listItemMarker: `listItemMarker`,
      listItemPrefix: `listItemPrefix`,
      listItemPrefixWhitespace: `listItemPrefixWhitespace`,
      listItemValue: `listItemValue`,
      chunkDocument: `chunkDocument`,
      chunkContent: `chunkContent`,
      chunkFlow: `chunkFlow`,
      chunkText: `chunkText`,
      chunkString: `chunkString`,
    };
  }))();
}
function b() {
  return globalThis.process?.env?.NODE_ENV === `development`;
}
function x(e, t, n) {
  b();
}
function S(e, t) {
  b();
}
function C() {
  return (C = e(() => {}))();
}
function w(e, t, n) {
  let r = this,
    i = this.events[this.events.length - 1],
    o =
      i && i[1].type === v.linePrefix
        ? i[2].sliceSerialize(i[1], !0).length
        : 0,
    s = [];
  return c;
  function c(t) {
    return (
      t !== a.backslash && x("expected `\\`", t),
      e.enter(`mathFlow`),
      e.enter(`mathFlowFence`),
      e.enter(`mathFlowFenceSequence`),
      u(t)
    );
  }
  function u(t) {
    return (
      x(`sequenceOpen`, t),
      t === a.backslash || (t === a.leftSquareBracket && s[0] === a.backslash)
        ? (e.consume(t), s.push(t), u)
        : (e.exit(`mathFlowFenceSequence`),
          s.length < 2 ? n(t) : m(e, d, v.whitespace)(t))
    );
  }
  function d(t) {
    return (
      x(`metaOpen`, t),
      t === a.eof || l(t)
        ? p(t)
        : (e.enter(`mathFlowFenceMeta`),
          e.enter(v.chunkString, { contentType: g.contentTypeString }),
          f(t))
    );
  }
  function f(t) {
    return (
      x(`meta`, t),
      t === a.eof || l(t)
        ? (e.exit(v.chunkString), e.exit(`mathFlowFenceMeta`), p(t))
        : t === a.rightSquareBracket
          ? n(t)
          : (e.consume(t), f)
    );
  }
  function p(n) {
    return (
      x(`openAfter`, n),
      e.exit(`mathFlowFence`),
      r.interrupt ? t(n) : h(n)
    );
  }
  function h(t) {
    return (
      x(`contentStart`, t),
      t === a.eof
        ? y(t)
        : l(t)
          ? e.attempt(
              D,
              e.attempt(
                { tokenize: b, partial: !0 },
                y,
                o ? m(e, h, v.linePrefix, o + 1) : h,
              ),
              y,
            )(t)
          : (e.enter(`mathFlowValue`), _(t))
    );
  }
  function _(t) {
    return (
      x(`contentContinue`, t),
      t === a.eof || l(t) ? (e.exit(`mathFlowValue`), h(t)) : (e.consume(t), _)
    );
  }
  function y(n) {
    return (x(`after`, n), e.exit(`mathFlow`), t(n));
  }
  function b(e, t, n) {
    let r = [];
    return m(e, i, v.linePrefix, g.tabSize);
    function i(t) {
      return (
        x(`closingPrefixAfter`, t),
        e.enter(`mathFlowFence`),
        e.enter(`mathFlowFenceSequence`),
        o(t)
      );
    }
    function o(t) {
      return (
        x(`closingSequence`, t),
        (t === a.backslash && r.length === 0) ||
        (t === a.rightSquareBracket && r[0] === a.backslash)
          ? (e.consume(t), r.push(t), o)
          : r < s
            ? n(t)
            : (e.exit(`mathFlowFenceSequence`), m(e, c, v.whitespace)(t))
      );
    }
    function c(r) {
      return (
        x(`closingSequenceEnd`, r),
        r === a.eof || l(r) ? (e.exit(`mathFlowFence`), t(r)) : n(r)
      );
    }
  }
}
function T(e, t, n) {
  let r = this;
  return i;
  function i(t) {
    return (e.enter(v.lineEnding), e.consume(t), e.exit(v.lineEnding), a);
  }
  function a(e) {
    return r.parser.lazy[r.now().line] ? n(e) : t(e);
  }
}
var E, D;
function O() {
  return (O = e(() => {
    (h(),
      p(),
      o(),
      _(),
      y(),
      C(),
      (E = { tokenize: w, concrete: !0 }),
      (D = { tokenize: T, partial: !0 }));
  }))();
}
function k() {
  return { tokenize: e, resolve: A, previous: j };
  function e(e, t, n) {
    let r = [],
      i = [],
      o,
      s = this;
    return c;
    function c(t) {
      return (
        x(`start`, t),
        t !== a.backslash && S("expected `\\`", t),
        j.call(s, s.previous) && S(`expected correct previous`, s.previous),
        e.enter(`mathText`),
        e.enter(`mathTextSequence`),
        u(t)
      );
    }
    function u(t) {
      return (
        x(`openingSequence`, t, r.join(`,`)),
        (t === a.backslash && r.length === 0) ||
        (t === a.leftSquareBracket && r.length === 1)
          ? (e.consume(t), r.push(t), u)
          : r.length < 2
            ? n(t)
            : (e.exit(`mathTextSequence`), d(t))
      );
    }
    function d(t) {
      return (
        x(`gap`, t),
        t === a.eof
          ? n(t)
          : t === a.backslash
            ? ((o = e.enter(`mathTextSequence`)), (i = []), p(t))
            : t === a.space
              ? (e.enter(`space`), e.consume(t), e.exit(`space`), d)
              : l(t)
                ? (e.enter(v.lineEnding), e.consume(t), e.exit(v.lineEnding), d)
                : (e.enter(`mathTextData`), f(t))
      );
    }
    function f(t) {
      return (
        x(`data`, t),
        t === a.eof || t === a.space || t === a.backslash || l(t)
          ? (e.exit(`mathTextData`), d(t))
          : (e.consume(t), f)
      );
    }
    function p(n) {
      return (
        x(`closingSequence`, n, r.join(`,`)),
        (n === a.backslash && i.length === 0) ||
        (n === a.rightSquareBracket && i.length === 1)
          ? (e.consume(n), i.push(n), p)
          : i.length === r.length
            ? (e.exit(`mathTextSequence`), e.exit(`mathText`), t(n))
            : ((o.type = `mathTextData`), f(n))
      );
    }
  }
}
function A(e) {
  let t = e.length - 4,
    n = 3,
    r,
    i;
  if (e.length < 4) return e;
  if (
    (e[n][1].type === v.lineEnding || e[n][1].type === `space`) &&
    (e[t][1].type === v.lineEnding || e[t][1].type === `space`)
  ) {
    for (r = n; ++r < t; )
      if (e[r][1].type === `mathTextData`) {
        ((e[t][1].type = `mathTextPadding`),
          (e[n][1].type = `mathTextPadding`),
          (n += 2),
          (t -= 2));
        break;
      }
  }
  for (r = n - 1, t++; ++r <= t; )
    i === void 0
      ? r !== t && e[r][1].type !== v.lineEnding && (i = r)
      : (r === t || e[r][1].type === v.lineEnding) &&
        ((e[i][1].type = `mathTextData`),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (t -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function j(e) {
  return (
    e !== a.backslash ||
    this.events[this.events.length - 1]?.[1].type === v.characterEscape
  );
}
function M() {
  return (M = e(() => {
    (p(), o(), y(), C());
  }))();
}
function N(e, t, n) {
  let r = this,
    i = r.events[r.events.length - 1],
    o =
      i && i[1].type === v.linePrefix
        ? i[2].sliceSerialize(i[1], !0).length
        : 0,
    s = 0;
  return c;
  function c(t) {
    return (
      t !== a.dollarSign && x("expected `$`", t),
      e.enter(`mathFlow`),
      e.enter(`mathFlowFence`),
      e.enter(`mathFlowFenceSequence`),
      u(t)
    );
  }
  function u(t) {
    return (
      x(`sequenceOpen`, t),
      t === a.dollarSign
        ? (e.consume(t), s++, u)
        : (e.exit(`mathFlowFenceSequence`),
          s < 2 ? n(t) : m(e, d, v.whitespace)(t))
    );
  }
  function d(t) {
    return (
      x(`metaOpen`, t),
      t === a.eof || l(t)
        ? p(t)
        : (e.enter(`mathFlowFenceMeta`),
          e.enter(v.chunkString, { contentType: g.contentTypeString }),
          f(t))
    );
  }
  function f(t) {
    return (
      x(`meta`, t),
      t === a.eof || l(t)
        ? (e.exit(v.chunkString), e.exit(`mathFlowFenceMeta`), p(t))
        : t === a.dollarSign
          ? n(t)
          : (e.consume(t), f)
    );
  }
  function p(n) {
    return (
      x(`openAfter`, n),
      e.exit(`mathFlowFence`),
      r.interrupt ? t(n) : h(n)
    );
  }
  function h(t) {
    return (
      x(`contentStart`, t),
      t === a.eof
        ? y(t)
        : l(t)
          ? e.attempt(
              I,
              e.attempt(
                { tokenize: b, partial: !0 },
                y,
                o ? m(e, h, v.linePrefix, o + 1) : h,
              ),
              y,
            )(t)
          : (e.enter(`mathFlowValue`), _(t))
    );
  }
  function _(t) {
    return (
      x(`contentContinue`, t),
      t === a.eof || l(t) ? (e.exit(`mathFlowValue`), h(t)) : (e.consume(t), _)
    );
  }
  function y(n) {
    return (x(`after`, n), e.exit(`mathFlow`), t(n));
  }
  function b(e, t, n) {
    let r = 0;
    return m(e, i, v.linePrefix, g.tabSize);
    function i(t) {
      return (
        x(`closingPrefixAfter`, t),
        e.enter(`mathFlowFence`),
        e.enter(`mathFlowFenceSequence`),
        o(t)
      );
    }
    function o(t) {
      return (
        x(`closingSequence`, t),
        t === a.dollarSign
          ? (e.consume(t), r++, o)
          : r < s
            ? n(t)
            : (e.exit(`mathFlowFenceSequence`), m(e, c, v.whitespace)(t))
      );
    }
    function c(r) {
      return (
        x(`closingSequenceEnd`, r),
        r === a.eof || l(r) ? (e.exit(`mathFlowFence`), t(r)) : n(r)
      );
    }
  }
}
function P(e, t, n) {
  let r = this;
  return i;
  function i(t) {
    return (
      l(t) && x(`expected eol`, t),
      e.enter(v.lineEnding),
      e.consume(t),
      e.exit(v.lineEnding),
      a
    );
  }
  function a(e) {
    return r.parser.lazy[r.now().line] ? n(e) : t(e);
  }
}
var F, I;
function L() {
  return (L = e(() => {
    (h(),
      p(),
      o(),
      _(),
      y(),
      C(),
      (F = { tokenize: N, concrete: !0 }),
      (I = { tokenize: P, partial: !0 }));
  }))();
}
function R() {
  return { tokenize: e, resolve: z, previous: B };
  function e(e, t, n) {
    let r = [],
      i = [],
      o,
      s = this;
    return c;
    function c(t) {
      return (
        x(`start`, t),
        t !== a.backslash && S("expected `\\`", t),
        B.call(s, s.previous) && S(`expected correct previous`, s.previous),
        e.enter(`mathText`),
        e.enter(`mathTextSequence`),
        u(t)
      );
    }
    function u(t) {
      return (
        x(`openingSequence`, t, r.join(`,`)),
        (t === a.backslash && r.length === 0) ||
        (t === a.leftParenthesis && r.length === 1)
          ? (e.consume(t), r.push(t), u)
          : r.length < 2
            ? n(t)
            : (e.exit(`mathTextSequence`), d(t))
      );
    }
    function d(t) {
      return (
        x(`gap`, t),
        t === a.eof
          ? n(t)
          : t === a.backslash
            ? ((o = e.enter(`mathTextSequence`)), (i = []), p(t))
            : t === a.space
              ? (e.enter(`space`), e.consume(t), e.exit(`space`), d)
              : l(t)
                ? (e.enter(v.lineEnding), e.consume(t), e.exit(v.lineEnding), d)
                : (e.enter(`mathTextData`), f(t))
      );
    }
    function f(t) {
      return (
        x(`data`, t),
        t === a.eof || t === a.space || t === a.backslash || l(t)
          ? (e.exit(`mathTextData`), d(t))
          : (e.consume(t), f)
      );
    }
    function p(n) {
      return (
        x(`closingSequence`, n, r.join(`,`)),
        (n === a.backslash && i.length === 0) ||
        (n === a.rightParenthesis && i.length === 1)
          ? (e.consume(n), i.push(n), p)
          : i.length === r.length
            ? (e.exit(`mathTextSequence`), e.exit(`mathText`), t(n))
            : ((o.type = `mathTextData`), f(n))
      );
    }
  }
}
function z(e) {
  let t = e.length - 4,
    n = 3,
    r,
    i;
  if (e.length < 4) return e;
  if (
    (e[n][1].type === v.lineEnding || e[n][1].type === `space`) &&
    (e[t][1].type === v.lineEnding || e[t][1].type === `space`)
  ) {
    for (r = n; ++r < t; )
      if (e[r][1].type === `mathTextData`) {
        ((e[t][1].type = `mathTextPadding`),
          (e[n][1].type = `mathTextPadding`),
          (n += 2),
          (t -= 2));
        break;
      }
  }
  for (r = n - 1, t++; ++r <= t; )
    i === void 0
      ? r !== t && e[r][1].type !== v.lineEnding && (i = r)
      : (r === t || e[r][1].type === v.lineEnding) &&
        ((e[i][1].type = `mathTextData`),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (t -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function B(e) {
  return (
    e !== a.backslash ||
    this.events[this.events.length - 1]?.[1].type === v.characterEscape
  );
}
function V() {
  return (V = e(() => {
    (p(), o(), y(), C());
  }))();
}
function H(e = !1) {
  return { tokenize: t, resolve: W, previous: G };
  function t(t, n, r) {
    let i = this.previous,
      o = 0,
      s,
      u;
    return d;
    function d(e) {
      return (t.enter(`mathText`), t.enter(`mathTextSequence`), f(e));
    }
    function f(n) {
      return n === a.dollarSign
        ? (t.consume(n), o++, f)
        : (o < 2 && !e) || (o === 1 && (U(i) || c(n)))
          ? r(n)
          : (t.exit(`mathTextSequence`), p(n));
    }
    function p(e) {
      return e === a.eof
        ? r(e)
        : e === a.dollarSign
          ? ((u = t.enter(`mathTextSequence`)), (s = 0), h(e))
          : e === a.space
            ? (t.enter(`space`), t.consume(e), t.exit(`space`), p)
            : l(e)
              ? (t.enter(v.lineEnding), t.consume(e), t.exit(v.lineEnding), p)
              : (t.enter(`mathTextData`), m(e));
    }
    function m(e) {
      return e === a.eof || e === a.space || e === a.dollarSign || l(e)
        ? (t.exit(`mathTextData`), p(e))
        : (t.consume(e), m);
    }
    function h(e) {
      return e === a.dollarSign
        ? (t.consume(e), s++, h)
        : s === o
          ? o === 1 && U(e)
            ? r(e)
            : (t.exit(`mathTextSequence`), t.exit(`mathText`), n(e))
          : ((u.type = `mathTextData`), m(e));
    }
  }
}
function U(e) {
  return f(e) || e === a.underscore;
}
function W(e) {
  let t = e.length - 4,
    n = 3,
    r,
    i;
  if (e.length < 4) return e;
  if (
    (e[n][1].type === v.lineEnding || e[n][1].type === `space`) &&
    (e[t][1].type === v.lineEnding || e[t][1].type === `space`)
  ) {
    for (r = n; ++r < t; )
      if (e[r][1].type === `mathTextData`) {
        ((e[t][1].type = `mathTextPadding`),
          (e[n][1].type = `mathTextPadding`),
          (n += 2),
          (t -= 2));
        break;
      }
  }
  for (r = n - 1, t++; ++r <= t; )
    i === void 0
      ? r !== t && e[r][1].type !== v.lineEnding && (i = r)
      : (r === t || e[r][1].type === v.lineEnding) &&
        ((e[i][1].type = `mathTextData`),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (t -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function G(e) {
  return (
    e !== a.dollarSign ||
    this.events[this.events.length - 1]?.[1].type === v.characterEscape
  );
}
function K() {
  return (K = e(() => {
    (p(), o(), y());
  }))();
}
function q(e = {}) {
  return {
    flow: { [a.dollarSign]: F, [a.backslash]: E },
    text: {
      [a.dollarSign]: H(e.singleDollarTextMath),
      [a.backslash]: [R(), k()],
    },
  };
}
function J() {
  return (J = e(() => {
    (o(), O(), M(), L(), V(), K());
  }))();
}
function Y(e = {}) {
  let t = this.data();
  (i(`micromarkExtensions`, q(e)),
    i(`fromMarkdownExtensions`, n()),
    i(`toMarkdownExtensions`, r()));
  function i(e, n) {
    (t[e] ? t[e] : (t[e] = [])).push(n);
  }
}
function X() {
  return (X = e(() => {
    (i(), J());
  }))();
}
function Z() {
  return (Z = e(() => {
    X();
  }))();
}
Z();
export { Y as remarkMath };
//# sourceMappingURL=src-ef2c822422a1.js.map
