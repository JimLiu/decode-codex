import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t, o as n, u as r } from "./register-fZftuDnC-972173a2025e.js";
function i() {
  return {
    enter: { mathFlow: e, mathFlowFenceMeta: t, mathText: o },
    exit: {
      mathFlow: a,
      mathFlowFence: i,
      mathFlowFenceMeta: n,
      mathFlowValue: c,
      mathText: s,
      mathTextData: c,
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
    (r(t.type === `math`), (t.meta = e));
  }
  function i() {
    this.data.mathFlowInside ||
      (this.buffer(), (this.data.mathFlowInside = !0));
  }
  function a(e) {
    let t = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ``),
      n = this.stack[this.stack.length - 1];
    (r(n.type === `math`), this.exit(e), (n.value = t));
    let i = n.data.hChildren[0];
    (r(i.type === `element`),
      r(i.tagName === `code`),
      i.children.push({ type: `text`, value: t }),
      (this.data.mathFlowInside = void 0));
  }
  function o(e) {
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
  function s(e) {
    let t = this.resume(),
      n = this.stack[this.stack.length - 1];
    (r(n.type === `inlineMath`),
      this.exit(e),
      (n.value = t),
      n.data.hChildren.push({ type: `text`, value: t }));
  }
  function c(e) {
    (this.config.enter.data.call(this, e), this.config.exit.data.call(this, e));
  }
}
function a(e) {
  let t = {}.singleDollarTextMath;
  return (
    (t ??= !0),
    (i.peek = a),
    {
      unsafe: [
        { character: `\r`, inConstruct: `mathFlowMeta` },
        {
          character: `
`,
          inConstruct: `mathFlowMeta`,
        },
        { character: `$`, after: t ? void 0 : `\\$`, inConstruct: `phrasing` },
        { character: `$`, inConstruct: `mathFlowMeta` },
        { atBreak: !0, character: `$`, after: `\\$` },
      ],
      handlers: { math: r, inlineMath: i },
    }
  );
  function r(e, t, r, i) {
    let a = e.value || ``,
      o = r.createTracker(i),
      s = `$`.repeat(Math.max(n(a, `$`) + 1, 2)),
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
  function i(e, n, r) {
    let i = e.value || ``,
      a = 1;
    for (t || a++; RegExp(`(^|[^$])` + `\\$`.repeat(a) + `([^$]|$)`).test(i); )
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
function o(e) {
  return e !== null && (e < 0 || e === 32);
}
function s(e) {
  return e !== null && e < -2;
}
function c(e) {
  return e === -2 || e === -1 || e === 32;
}
function l(e) {
  return t;
  function t(t) {
    return t !== null && e.test(String.fromCharCode(t));
  }
}
function u(e, t, n, r) {
  let i = r ? r - 1 : 1 / 0,
    a = 0;
  return o;
  function o(r) {
    return c(r) ? (e.enter(n), s(r)) : t(r);
  }
  function s(r) {
    return c(r) && a++ < i ? (e.consume(r), s) : (e.exit(n), t(r));
  }
}
function d(e, t, n) {
  let r = this,
    i = this.events[this.events.length - 1],
    a =
      i && i[1].type === A.linePrefix
        ? i[2].sliceSerialize(i[1], !0).length
        : 0,
    o = [];
  return c;
  function c(t) {
    return (
      D.backslash,
      e.enter(`mathFlow`),
      e.enter(`mathFlowFence`),
      e.enter(`mathFlowFenceSequence`),
      l(t)
    );
  }
  function l(t) {
    return t === D.backslash ||
      (t === D.leftSquareBracket && o[0] === D.backslash)
      ? (e.consume(t), o.push(t), l)
      : (e.exit(`mathFlowFenceSequence`),
        o.length < 2 ? n(t) : u(e, d, A.whitespace)(t));
  }
  function d(t) {
    return t === D.eof || s(t)
      ? p(t)
      : (e.enter(`mathFlowFenceMeta`),
        e.enter(A.chunkString, { contentType: k.contentTypeString }),
        f(t));
  }
  function f(t) {
    return t === D.eof || s(t)
      ? (e.exit(A.chunkString), e.exit(`mathFlowFenceMeta`), p(t))
      : t === D.rightSquareBracket
        ? n(t)
        : (e.consume(t), f);
  }
  function p(n) {
    return (e.exit(`mathFlowFence`), r.interrupt ? t(n) : m(n));
  }
  function m(t) {
    return t === D.eof
      ? g(t)
      : s(t)
        ? e.attempt(
            M,
            e.attempt(
              { tokenize: _, partial: !0 },
              g,
              a ? u(e, m, A.linePrefix, a + 1) : m,
            ),
            g,
          )(t)
        : (e.enter(`mathFlowValue`), h(t));
  }
  function h(t) {
    return t === D.eof || s(t)
      ? (e.exit(`mathFlowValue`), m(t))
      : (e.consume(t), h);
  }
  function g(n) {
    return (e.exit(`mathFlow`), t(n));
  }
  function _(e, t, n) {
    let r = [];
    return u(e, i, A.linePrefix, k.tabSize);
    function i(t) {
      return (e.enter(`mathFlowFence`), e.enter(`mathFlowFenceSequence`), a(t));
    }
    function a(t) {
      return (t === D.backslash && r.length === 0) ||
        (t === D.rightSquareBracket && r[0] === D.backslash)
        ? (e.consume(t), r.push(t), a)
        : r < o
          ? n(t)
          : (e.exit(`mathFlowFenceSequence`), u(e, c, A.whitespace)(t));
    }
    function c(r) {
      return r === D.eof || s(r) ? (e.exit(`mathFlowFence`), t(r)) : n(r);
    }
  }
}
function f(e, t, n) {
  let r = this;
  return i;
  function i(t) {
    return (e.enter(A.lineEnding), e.consume(t), e.exit(A.lineEnding), a);
  }
  function a(e) {
    return r.parser.lazy[r.now().line] ? n(e) : t(e);
  }
}
function p() {
  return { tokenize: e, resolve: m, previous: h };
  function e(e, t, n) {
    let r = [],
      i = [],
      a,
      o = this;
    return c;
    function c(t) {
      return (
        D.backslash,
        h.call(o, o.previous) && o.previous,
        e.enter(`mathText`),
        e.enter(`mathTextSequence`),
        l(t)
      );
    }
    function l(t) {
      return (t === D.backslash && r.length === 0) ||
        (t === D.leftSquareBracket && r.length === 1)
        ? (e.consume(t), r.push(t), l)
        : r.length < 2
          ? n(t)
          : (e.exit(`mathTextSequence`), u(t));
    }
    function u(t) {
      return t === D.eof
        ? n(t)
        : t === D.backslash
          ? ((a = e.enter(`mathTextSequence`)), (i = []), f(t))
          : t === D.space
            ? (e.enter(`space`), e.consume(t), e.exit(`space`), u)
            : s(t)
              ? (e.enter(A.lineEnding), e.consume(t), e.exit(A.lineEnding), u)
              : (e.enter(`mathTextData`), d(t));
    }
    function d(t) {
      return t === D.eof || t === D.space || t === D.backslash || s(t)
        ? (e.exit(`mathTextData`), u(t))
        : (e.consume(t), d);
    }
    function f(n) {
      return (n === D.backslash && i.length === 0) ||
        (n === D.rightSquareBracket && i.length === 1)
        ? (e.consume(n), i.push(n), f)
        : i.length === r.length
          ? (e.exit(`mathTextSequence`), e.exit(`mathText`), t(n))
          : ((a.type = `mathTextData`), d(n));
    }
  }
}
function m(e) {
  let t = e.length - 4,
    n = 3,
    r,
    i;
  if (e.length < 4) return e;
  if (
    (e[n][1].type === A.lineEnding || e[n][1].type === `space`) &&
    (e[t][1].type === A.lineEnding || e[t][1].type === `space`)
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
      ? r !== t && e[r][1].type !== A.lineEnding && (i = r)
      : (r === t || e[r][1].type === A.lineEnding) &&
        ((e[i][1].type = `mathTextData`),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (t -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function h(e) {
  return (
    e !== D.backslash ||
    this.events[this.events.length - 1]?.[1].type === A.characterEscape
  );
}
function g(e, t, n) {
  let r = this,
    i = r.events[r.events.length - 1],
    a =
      i && i[1].type === A.linePrefix
        ? i[2].sliceSerialize(i[1], !0).length
        : 0,
    o = 0;
  return c;
  function c(t) {
    return (
      D.dollarSign,
      e.enter(`mathFlow`),
      e.enter(`mathFlowFence`),
      e.enter(`mathFlowFenceSequence`),
      l(t)
    );
  }
  function l(t) {
    return t === D.dollarSign
      ? (e.consume(t), o++, l)
      : (e.exit(`mathFlowFenceSequence`),
        o < 2 ? n(t) : u(e, d, A.whitespace)(t));
  }
  function d(t) {
    return t === D.eof || s(t)
      ? p(t)
      : (e.enter(`mathFlowFenceMeta`),
        e.enter(A.chunkString, { contentType: k.contentTypeString }),
        f(t));
  }
  function f(t) {
    return t === D.eof || s(t)
      ? (e.exit(A.chunkString), e.exit(`mathFlowFenceMeta`), p(t))
      : t === D.dollarSign
        ? n(t)
        : (e.consume(t), f);
  }
  function p(n) {
    return (e.exit(`mathFlowFence`), r.interrupt ? t(n) : m(n));
  }
  function m(t) {
    return t === D.eof
      ? g(t)
      : s(t)
        ? e.attempt(
            P,
            e.attempt(
              { tokenize: _, partial: !0 },
              g,
              a ? u(e, m, A.linePrefix, a + 1) : m,
            ),
            g,
          )(t)
        : (e.enter(`mathFlowValue`), h(t));
  }
  function h(t) {
    return t === D.eof || s(t)
      ? (e.exit(`mathFlowValue`), m(t))
      : (e.consume(t), h);
  }
  function g(n) {
    return (e.exit(`mathFlow`), t(n));
  }
  function _(e, t, n) {
    let r = 0;
    return u(e, i, A.linePrefix, k.tabSize);
    function i(t) {
      return (e.enter(`mathFlowFence`), e.enter(`mathFlowFenceSequence`), a(t));
    }
    function a(t) {
      return t === D.dollarSign
        ? (e.consume(t), r++, a)
        : r < o
          ? n(t)
          : (e.exit(`mathFlowFenceSequence`), u(e, c, A.whitespace)(t));
    }
    function c(r) {
      return r === D.eof || s(r) ? (e.exit(`mathFlowFence`), t(r)) : n(r);
    }
  }
}
function _(e, t, n) {
  let r = this;
  return i;
  function i(t) {
    return (e.enter(A.lineEnding), e.consume(t), e.exit(A.lineEnding), a);
  }
  function a(e) {
    return r.parser.lazy[r.now().line] ? n(e) : t(e);
  }
}
function v() {
  return { tokenize: e, resolve: y, previous: b };
  function e(e, t, n) {
    let r = [],
      i = [],
      a,
      o = this;
    return c;
    function c(t) {
      return (
        D.backslash,
        b.call(o, o.previous) && o.previous,
        e.enter(`mathText`),
        e.enter(`mathTextSequence`),
        l(t)
      );
    }
    function l(t) {
      return (t === D.backslash && r.length === 0) ||
        (t === D.leftParenthesis && r.length === 1)
        ? (e.consume(t), r.push(t), l)
        : r.length < 2
          ? n(t)
          : (e.exit(`mathTextSequence`), u(t));
    }
    function u(t) {
      return t === D.eof
        ? n(t)
        : t === D.backslash
          ? ((a = e.enter(`mathTextSequence`)), (i = []), f(t))
          : t === D.space
            ? (e.enter(`space`), e.consume(t), e.exit(`space`), u)
            : s(t)
              ? (e.enter(A.lineEnding), e.consume(t), e.exit(A.lineEnding), u)
              : (e.enter(`mathTextData`), d(t));
    }
    function d(t) {
      return t === D.eof || t === D.space || t === D.backslash || s(t)
        ? (e.exit(`mathTextData`), u(t))
        : (e.consume(t), d);
    }
    function f(n) {
      return (n === D.backslash && i.length === 0) ||
        (n === D.rightParenthesis && i.length === 1)
        ? (e.consume(n), i.push(n), f)
        : i.length === r.length
          ? (e.exit(`mathTextSequence`), e.exit(`mathText`), t(n))
          : ((a.type = `mathTextData`), d(n));
    }
  }
}
function y(e) {
  let t = e.length - 4,
    n = 3,
    r,
    i;
  if (e.length < 4) return e;
  if (
    (e[n][1].type === A.lineEnding || e[n][1].type === `space`) &&
    (e[t][1].type === A.lineEnding || e[t][1].type === `space`)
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
      ? r !== t && e[r][1].type !== A.lineEnding && (i = r)
      : (r === t || e[r][1].type === A.lineEnding) &&
        ((e[i][1].type = `mathTextData`),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (t -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function b(e) {
  return (
    e !== D.backslash ||
    this.events[this.events.length - 1]?.[1].type === A.characterEscape
  );
}
function x(e = !1) {
  return { tokenize: t, resolve: C, previous: w };
  function t(t, n, r) {
    let i = this.previous,
      a = 0,
      c,
      l;
    return u;
    function u(e) {
      return (t.enter(`mathText`), t.enter(`mathTextSequence`), d(e));
    }
    function d(n) {
      return n === D.dollarSign
        ? (t.consume(n), a++, d)
        : (a < 2 && !e) || (a === 1 && (S(i) || o(n)))
          ? r(n)
          : (t.exit(`mathTextSequence`), f(n));
    }
    function f(e) {
      return e === D.eof
        ? r(e)
        : e === D.dollarSign
          ? ((l = t.enter(`mathTextSequence`)), (c = 0), m(e))
          : e === D.space
            ? (t.enter(`space`), t.consume(e), t.exit(`space`), f)
            : s(e)
              ? (t.enter(A.lineEnding), t.consume(e), t.exit(A.lineEnding), f)
              : (t.enter(`mathTextData`), p(e));
    }
    function p(e) {
      return e === D.eof || e === D.space || e === D.dollarSign || s(e)
        ? (t.exit(`mathTextData`), f(e))
        : (t.consume(e), p);
    }
    function m(e) {
      return e === D.dollarSign
        ? (t.consume(e), c++, m)
        : c === a
          ? a === 1 && S(e)
            ? r(e)
            : (t.exit(`mathTextSequence`), t.exit(`mathText`), n(e))
          : ((l.type = `mathTextData`), p(e));
    }
  }
}
function S(e) {
  return O(e) || e === D.underscore;
}
function C(e) {
  let t = e.length - 4,
    n = 3,
    r,
    i;
  if (e.length < 4) return e;
  if (
    (e[n][1].type === A.lineEnding || e[n][1].type === `space`) &&
    (e[t][1].type === A.lineEnding || e[t][1].type === `space`)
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
      ? r !== t && e[r][1].type !== A.lineEnding && (i = r)
      : (r === t || e[r][1].type === A.lineEnding) &&
        ((e[i][1].type = `mathTextData`),
        r !== i + 2 &&
          ((e[i][1].end = e[r - 1][1].end),
          e.splice(i + 2, r - i - 2),
          (t -= r - i - 2),
          (r = i + 2)),
        (i = void 0));
  return e;
}
function w(e) {
  return (
    e !== D.dollarSign ||
    this.events[this.events.length - 1]?.[1].type === A.characterEscape
  );
}
function T(e = {}) {
  return {
    flow: { [D.dollarSign]: N, [D.backslash]: j },
    text: {
      [D.dollarSign]: x(e.singleDollarTextMath),
      [D.backslash]: [v(), p()],
    },
  };
}
function E(e = {}) {
  let t = this.data();
  (n(`micromarkExtensions`, T(e)),
    n(`fromMarkdownExtensions`, i()),
    n(`toMarkdownExtensions`, a()));
  function n(e, n) {
    (t[e] ? t[e] : (t[e] = [])).push(n);
  }
}
var D, O, k, A, j, M, N, P;
function F() {
  return (F = e(() => {
    (t(),
      (D = {
        eof: null,
        space: 32,
        dollarSign: 36,
        leftParenthesis: 40,
        rightParenthesis: 41,
        leftSquareBracket: 91,
        backslash: 92,
        rightSquareBracket: 93,
        underscore: 95,
      }),
      (O = l(/[\dA-Za-z]/)),
      (k = { contentTypeString: `string`, tabSize: 4 }),
      (A = {
        whitespace: `whitespace`,
        lineEnding: `lineEnding`,
        linePrefix: `linePrefix`,
        characterEscape: `characterEscape`,
        chunkString: `chunkString`,
      }),
      (j = { tokenize: d, concrete: !0 }),
      (M = { tokenize: f, partial: !0 }),
      (N = { tokenize: g, concrete: !0 }),
      (P = { tokenize: _, partial: !0 }));
  }))();
}
F();
export { E as remarkMath };
//# sourceMappingURL=index-Cz2ZaG7D-15e2e7a30a53.js.map
