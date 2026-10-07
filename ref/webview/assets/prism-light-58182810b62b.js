import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Acn as r,
  Gcn as i,
  Lcn as a,
  Ncn as o,
  Pcn as s,
  Rcn as c,
  Wcn as l,
  bcn as u,
  cfn as d,
  eln as f,
  fcn as p,
  kcn as m,
  pcn as h,
  vcn as g,
  xcn as _,
  ycn as v,
} from "./app-shared-122c56612a72.js";
import {
  BJn as y,
  FJn as b,
  IJn as x,
  LJn as S,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as C,
  i as w,
  n as T,
  o as E,
  s as D,
  t as O,
} from "./lib-cf912d5fcfda.js";
import { t as k } from "./extends-df342f7c2e8b.js";
function A(e, t) {
  return ((t || M).jsx ? ee : j).test(e);
}
var j, ee, M;
function N() {
  return (N = e(() => {
    ((j = /^[$_\p{ID_Start}][$_\u{200C}\u{200D}\p{ID_Continue}]*$/u),
      (ee = /^[$_\p{ID_Start}][-$_\u{200C}\u{200D}\p{ID_Continue}]*$/u),
      (M = {}));
  }))();
}
var P;
function te() {
  return (te = e(() => {
    P = {
      classId: `classID`,
      dataType: `datatype`,
      itemId: `itemID`,
      strokeDashArray: `strokeDasharray`,
      strokeDashOffset: `strokeDashoffset`,
      strokeLineCap: `strokeLinecap`,
      strokeLineJoin: `strokeLinejoin`,
      strokeMiterLimit: `strokeMiterlimit`,
      typeOf: `typeof`,
      xLinkActuate: `xlinkActuate`,
      xLinkArcRole: `xlinkArcrole`,
      xLinkHref: `xlinkHref`,
      xLinkRole: `xlinkRole`,
      xLinkShow: `xlinkShow`,
      xLinkTitle: `xlinkTitle`,
      xLinkType: `xlinkType`,
      xmlnsXLink: `xmlnsXlink`,
    };
  }))();
}
var ne = n((e, t) => {
    var n = /\/\*[^*]*\*+([^/*][^*]*\*+)*\//g,
      r = /\n/g,
      i = /^\s*/,
      a = /^(\*?[-#/*\\\w]+(\[[0-9a-z_-]+\])?)\s*/,
      o = /^:\s*/,
      s = /^((?:'(?:\\'|.)*?'|"(?:\\"|.)*?"|\([^)]*?\)|[^};])+)/,
      c = /^[;\s]*/,
      l = /^\s+|\s+$/g;
    function u(e, t) {
      if (typeof e != `string`)
        throw TypeError(`First argument must be a string`);
      if (!e) return [];
      t ||= {};
      var l = 1,
        u = 1;
      function f(e) {
        var t = e.match(r);
        t && (l += t.length);
        var n = e.lastIndexOf(`
`);
        u = ~n ? e.length - n : u + e.length;
      }
      function p() {
        var e = { line: l, column: u };
        return function (t) {
          return ((t.position = new m(e)), _(), t);
        };
      }
      function m(e) {
        ((this.start = e),
          (this.end = { line: l, column: u }),
          (this.source = t.source));
      }
      m.prototype.content = e;
      function h(n) {
        var r = Error(t.source + `:` + l + `:` + u + `: ` + n);
        if (
          ((r.reason = n),
          (r.filename = t.source),
          (r.line = l),
          (r.column = u),
          (r.source = e),
          !t.silent)
        )
          throw r;
      }
      function g(t) {
        var n = t.exec(e);
        if (n) {
          var r = n[0];
          return (f(r), (e = e.slice(r.length)), n);
        }
      }
      function _() {
        g(i);
      }
      function v(e) {
        var t;
        for (e ||= []; (t = y()); ) t !== !1 && e.push(t);
        return e;
      }
      function y() {
        var t = p();
        if (e.charAt(0) == `/` && e.charAt(1) == `*`) {
          for (
            var n = 2;
            e.charAt(n) != `` && (e.charAt(n) != `*` || e.charAt(n + 1) != `/`);

          )
            ++n;
          if (((n += 2), e.charAt(n - 1) === ``))
            return h(`End of comment missing`);
          var r = e.slice(2, n - 2);
          return (
            (u += 2),
            f(r),
            (e = e.slice(n)),
            (u += 2),
            t({ type: `comment`, comment: r })
          );
        }
      }
      function b() {
        var e = p(),
          t = g(a);
        if (t) {
          if ((y(), !g(o))) return h(`property missing ':'`);
          var r = g(s),
            i = e({
              type: `declaration`,
              property: d(t[0].replace(n, ``)),
              value: r ? d(r[0].replace(n, ``)) : ``,
            });
          return (g(c), i);
        }
      }
      function x() {
        var e = [];
        v(e);
        for (var t; (t = b()); ) t !== !1 && (e.push(t), v(e));
        return e;
      }
      return (_(), x());
    }
    function d(e) {
      return e ? e.replace(l, ``) : ``;
    }
    t.exports = u;
  }),
  re = n((e) => {
    var t =
      (e && e.__importDefault) ||
      function (e) {
        return e && e.__esModule ? e : { default: e };
      };
    (Object.defineProperty(e, "__esModule", { value: !0 }), (e.default = r));
    var n = t(ne());
    function r(e, t) {
      let r = null;
      if (!e || typeof e != `string`) return r;
      let i = (0, n.default)(e),
        a = typeof t == `function`;
      return (
        i.forEach((e) => {
          if (e.type !== `declaration`) return;
          let { property: n, value: i } = e;
          a ? t(n, i, e) : i && ((r ||= {}), (r[n] = i));
        }),
        r
      );
    }
  }),
  ie = n((e) => {
    (Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.camelCase = void 0));
    var t = /^--[a-zA-Z0-9_-]+$/,
      n = /-([a-z])/g,
      r = /^[^-]+$/,
      i = /^-(webkit|moz|ms|o|khtml)-/,
      a = /^-(ms)-/,
      o = function (e) {
        return !e || r.test(e) || t.test(e);
      },
      s = function (e, t) {
        return t.toUpperCase();
      },
      c = function (e, t) {
        return `${t}-`;
      };
    e.camelCase = function (e, t) {
      return (
        t === void 0 && (t = {}),
        o(e)
          ? e
          : ((e = e.toLowerCase()),
            (e = t.reactCompat ? e.replace(a, c) : e.replace(i, c)),
            e.replace(n, s))
      );
    };
  }),
  ae = n((e, t) => {
    var n = (
        (e && e.__importDefault) ||
        function (e) {
          return e && e.__esModule ? e : { default: e };
        }
      )(re()),
      r = ie();
    function i(e, t) {
      var i = {};
      return (
        !e ||
          typeof e != `string` ||
          (0, n.default)(e, function (e, n) {
            e && n && (i[(0, r.camelCase)(e, t)] = n);
          }),
        i
      );
    }
    ((i.default = i), (t.exports = i));
  });
function F(e) {
  return t;
  function t(t) {
    let n = (t && t.position && t.position[e]) || {};
    if (
      typeof n.line == `number` &&
      n.line > 0 &&
      typeof n.column == `number` &&
      n.column > 0
    )
      return {
        line: n.line,
        column: n.column,
        offset:
          typeof n.offset == `number` && n.offset > -1 ? n.offset : void 0,
      };
  }
}
function oe(e) {
  let t = ce(e),
    n = se(e);
  if (t && n) return { start: t, end: n };
}
var se, ce;
function le() {
  return (le = e(() => {
    ((se = F(`end`)), (ce = F(`start`)));
  }))();
}
function ue(e, t) {
  if (!t || t.Fragment === void 0)
    throw TypeError("Expected `Fragment` in options");
  let n = t.filePath || void 0,
    r;
  if (t.development) {
    if (typeof t.jsxDEV != `function`)
      throw TypeError("Expected `jsxDEV` in options when `development: true`");
    r = xe(n, t.jsxDEV);
  } else {
    if (typeof t.jsx != `function`)
      throw TypeError("Expected `jsx` in production options");
    if (typeof t.jsxs != `function`)
      throw TypeError("Expected `jsxs` in production options");
    r = be(n, t.jsx, t.jsxs);
  }
  let i = {
      Fragment: t.Fragment,
      ancestors: [],
      components: t.components || {},
      create: r,
      elementAttributeNameCase: t.elementAttributeNameCase || `react`,
      evaluater: t.createEvaluater ? t.createEvaluater() : void 0,
      filePath: n,
      ignoreInvalidStyle: t.ignoreInvalidStyle || !1,
      passKeys: t.passKeys !== !1,
      passNode: t.passNode || !1,
      schema: t.space === `svg` ? E : w,
      stylePropertyNameCase: t.stylePropertyNameCase || `dom`,
      tableCellAlignToStyle: t.tableCellAlignToStyle !== !1,
    },
    a = de(i, e, void 0);
  return a && typeof a != `string`
    ? a
    : i.create(e, i.Fragment, { children: a || void 0 }, void 0);
}
function de(e, t, n) {
  if (t.type === `element`) return fe(e, t, n);
  if (t.type === `mdxFlowExpression` || t.type === `mdxTextExpression`)
    return pe(e, t);
  if (t.type === `mdxJsxFlowElement` || t.type === `mdxJsxTextElement`)
    return he(e, t, n);
  if (t.type === `mdxjsEsm`) return me(e, t);
  if (t.type === `root`) return ge(e, t, n);
  if (t.type === `text`) return _e(e, t);
}
function fe(e, t, n) {
  let r = e.schema,
    i = r;
  (t.tagName.toLowerCase() === `svg` &&
    r.space === `html` &&
    ((i = E), (e.schema = i)),
    e.ancestors.push(t));
  let a = De(e, t.tagName, !1),
    o = Se(e, t),
    s = we(e, t);
  return (
    Fe.has(t.tagName) &&
      (s = s.filter(function (e) {
        return typeof e != `string` || !S(e);
      })),
    ve(e, o, a, t),
    ye(o, s),
    e.ancestors.pop(),
    (e.schema = r),
    e.create(t, a, o, n)
  );
}
function pe(e, t) {
  if (t.data && t.data.estree && e.evaluater) {
    let n = t.data.estree.body[0];
    return (n.type, e.evaluater.evaluateExpression(n.expression));
  }
  I(e, t.position);
}
function me(e, t) {
  if (t.data && t.data.estree && e.evaluater)
    return e.evaluater.evaluateProgram(t.data.estree);
  I(e, t.position);
}
function he(e, t, n) {
  let r = e.schema,
    i = r;
  (t.name === `svg` && r.space === `html` && ((i = E), (e.schema = i)),
    e.ancestors.push(t));
  let a = t.name === null ? e.Fragment : De(e, t.name, !0),
    o = Ce(e, t),
    s = we(e, t);
  return (
    ve(e, o, a, t),
    ye(o, s),
    e.ancestors.pop(),
    (e.schema = r),
    e.create(t, a, o, n)
  );
}
function ge(e, t, n) {
  let r = {};
  return (ye(r, we(e, t)), e.create(t, e.Fragment, r, n));
}
function _e(e, t) {
  return t.value;
}
function ve(e, t, n, r) {
  typeof n != `string` && n !== e.Fragment && e.passNode && (t.node = r);
}
function ye(e, t) {
  if (t.length > 0) {
    let n = t.length > 1 ? t : t[0];
    n && (e.children = n);
  }
}
function be(e, t, n) {
  return r;
  function r(e, r, i, a) {
    let o = Array.isArray(i.children) ? n : t;
    return a ? o(r, i, a) : o(r, i);
  }
}
function xe(e, t) {
  return n;
  function n(n, r, i, a) {
    let o = Array.isArray(i.children),
      s = ce(n);
    return t(
      r,
      i,
      a,
      o,
      {
        columnNumber: s ? s.column - 1 : void 0,
        fileName: e,
        lineNumber: s ? s.line : void 0,
      },
      void 0,
    );
  }
}
function Se(e, t) {
  let n = {},
    r,
    i;
  for (i in t.properties)
    if (i !== `children` && Me.call(t.properties, i)) {
      let a = Te(e, i, t.properties[i]);
      if (a) {
        let [i, o] = a;
        e.tableCellAlignToStyle &&
        i === `align` &&
        typeof o == `string` &&
        Ie.has(t.tagName)
          ? (r = o)
          : (n[i] = o);
      }
    }
  if (r) {
    let t = (n.style ||= {});
    t[e.stylePropertyNameCase === `css` ? `text-align` : `textAlign`] = r;
  }
  return n;
}
function Ce(e, t) {
  let n = {};
  for (let r of t.attributes)
    if (r.type === `mdxJsxExpressionAttribute`) {
      if (r.data && r.data.estree && e.evaluater) {
        let t = r.data.estree.body[0];
        t.type;
        let i = t.expression;
        i.type;
        let a = i.properties[0];
        (a.type, Object.assign(n, e.evaluater.evaluateExpression(a.argument)));
      } else I(e, t.position);
    } else {
      let i = r.name,
        a;
      if (r.value && typeof r.value == `object`) {
        if (r.value.data && r.value.data.estree && e.evaluater) {
          let t = r.value.data.estree.body[0];
          (t.type, (a = e.evaluater.evaluateExpression(t.expression)));
        } else I(e, t.position);
      } else a = r.value === null || r.value;
      n[i] = a;
    }
  return n;
}
function we(e, t) {
  let n = [],
    r = -1,
    i = e.passKeys ? new Map() : Ne;
  for (; ++r < t.children.length; ) {
    let a = t.children[r],
      o;
    if (e.passKeys) {
      let e =
        a.type === `element`
          ? a.tagName
          : a.type === `mdxJsxFlowElement` || a.type === `mdxJsxTextElement`
            ? a.name
            : void 0;
      if (e) {
        let t = i.get(e) || 0;
        ((o = e + `-` + t), i.set(e, t + 1));
      }
    }
    let s = de(e, a, o);
    s !== void 0 && n.push(s);
  }
  return n;
}
function Te(e, t, n) {
  let r = D(e.schema, t);
  if (!(n == null || (typeof n == `number` && Number.isNaN(n)))) {
    if (
      (Array.isArray(n) && (n = r.commaSeparated ? y(n) : b(n)),
      r.property === `style`)
    ) {
      let t = typeof n == `object` ? n : Ee(e, String(n));
      return (e.stylePropertyNameCase === `css` && (t = Oe(t)), [`style`, t]);
    }
    return [
      e.elementAttributeNameCase === `react` && r.space
        ? P[r.property] || r.property
        : r.attribute,
      n,
    ];
  }
}
function Ee(e, t) {
  try {
    return (0, je.default)(t, { reactCompat: !0 });
  } catch (t) {
    if (e.ignoreInvalidStyle) return {};
    let n = t,
      r = new a("Cannot parse `style` attribute", {
        ancestors: e.ancestors,
        cause: n,
        ruleId: `style`,
        source: `hast-util-to-jsx-runtime`,
      });
    throw (
      (r.file = e.filePath || void 0),
      (r.url = Le + `#cannot-parse-style-attribute`),
      r
    );
  }
}
function De(e, t, n) {
  let r;
  if (!n) r = { type: `Literal`, value: t };
  else if (t.includes(`.`)) {
    let e = t.split(`.`),
      n = -1,
      i;
    for (; ++n < e.length; ) {
      let t = A(e[n])
        ? { type: `Identifier`, name: e[n] }
        : { type: `Literal`, value: e[n] };
      i = i
        ? {
            type: `MemberExpression`,
            object: i,
            property: t,
            computed: !!(n && t.type === `Literal`),
            optional: !1,
          }
        : t;
    }
    r = i;
  } else
    r =
      A(t) && !/^[a-z]/.test(t)
        ? { type: `Identifier`, name: t }
        : { type: `Literal`, value: t };
  if (r.type === `Literal`) {
    let t = r.value;
    return Me.call(e.components, t) ? e.components[t] : t;
  }
  if (e.evaluater) return e.evaluater.evaluateExpression(r);
  I(e);
}
function I(e, t) {
  let n = new a("Cannot handle MDX estrees without `createEvaluater`", {
    ancestors: e.ancestors,
    place: t,
    ruleId: `mdx-estree`,
    source: `hast-util-to-jsx-runtime`,
  });
  throw (
    (n.file = e.filePath || void 0),
    (n.url = Le + `#cannot-handle-mdx-estrees-without-createevaluater`),
    n
  );
}
function Oe(e) {
  let t = {},
    n;
  for (n in e) Me.call(e, n) && (t[ke(n)] = e[n]);
  return t;
}
function ke(e) {
  let t = e.replace(Pe, Ae);
  return (t.slice(0, 3) === `ms-` && (t = `-` + t), t);
}
function Ae(e) {
  return `-` + e.toLowerCase();
}
var je, Me, Ne, Pe, Fe, Ie, Le;
function Re() {
  return (Re = e(() => {
    (N(),
      x(),
      C(),
      (je = t(ae(), 1)),
      le(),
      c(),
      (Me = {}.hasOwnProperty),
      (Ne = new Map()),
      (Pe = /[A-Z]/g),
      (Fe = new Set([`table`, `tbody`, `thead`, `tfoot`, `tr`])),
      (Ie = new Set([`td`, `th`])),
      (Le = `https://github.com/syntax-tree/hast-util-to-jsx-runtime`));
  }))();
}
var ze;
function Be() {
  return (Be = e(() => {
    ze = {
      action: [`form`],
      cite: [`blockquote`, `del`, `ins`, `q`],
      data: [`object`],
      formAction: [`button`, `input`],
      href: [`a`, `area`, `base`, `link`],
      icon: [`menuitem`],
      itemId: null,
      manifest: [`html`],
      ping: [`a`, `area`],
      poster: [`video`],
      src: [
        `audio`,
        `embed`,
        `iframe`,
        `img`,
        `input`,
        `script`,
        `source`,
        `track`,
        `video`,
      ],
    };
  }))();
}
function Ve(e, t) {
  let n = {
    type: `element`,
    tagName: `blockquote`,
    properties: {},
    children: e.wrap(e.all(t), !0),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function He(e, t) {
  let n = { type: `element`, tagName: `br`, properties: {}, children: [] };
  return (
    e.patch(t, n),
    [
      e.applyData(t, n),
      {
        type: `text`,
        value: `
`,
      },
    ]
  );
}
function Ue(e, t) {
  let n = t.value
      ? t.value +
        `
`
      : ``,
    r = {},
    i = t.lang ? t.lang.split(/\s+/) : [];
  i.length > 0 && (r.className = [`language-` + i[0]]);
  let a = {
    type: `element`,
    tagName: `code`,
    properties: r,
    children: [{ type: `text`, value: n }],
  };
  return (
    t.meta && (a.data = { meta: t.meta }),
    e.patch(t, a),
    (a = e.applyData(t, a)),
    (a = { type: `element`, tagName: `pre`, properties: {}, children: [a] }),
    e.patch(t, a),
    a
  );
}
function We(e, t) {
  let n = {
    type: `element`,
    tagName: `del`,
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Ge(e, t) {
  let n = {
    type: `element`,
    tagName: `em`,
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Ke(e, t) {
  let n =
      typeof e.options.clobberPrefix == `string`
        ? e.options.clobberPrefix
        : `user-content-`,
    r = String(t.identifier).toUpperCase(),
    i = s(r.toLowerCase()),
    a = e.footnoteOrder.indexOf(r),
    o,
    c = e.footnoteCounts.get(r);
  (c === void 0
    ? ((c = 0), e.footnoteOrder.push(r), (o = e.footnoteOrder.length))
    : (o = a + 1),
    (c += 1),
    e.footnoteCounts.set(r, c));
  let l = {
    type: `element`,
    tagName: `a`,
    properties: {
      href: `#` + n + `fn-` + i,
      id: n + `fnref-` + i + (c > 1 ? `-` + c : ``),
      dataFootnoteRef: !0,
      ariaDescribedBy: [`footnote-label`],
    },
    children: [{ type: `text`, value: String(o) }],
  };
  e.patch(t, l);
  let u = { type: `element`, tagName: `sup`, properties: {}, children: [l] };
  return (e.patch(t, u), e.applyData(t, u));
}
function qe() {
  return (qe = e(() => {
    o();
  }))();
}
function Je(e, t) {
  let n = {
    type: `element`,
    tagName: `h` + t.depth,
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function Ye(e, t) {
  if (e.options.allowDangerousHtml) {
    let n = { type: `raw`, value: t.value };
    return (e.patch(t, n), e.applyData(t, n));
  }
}
function Xe(e, t) {
  let n = t.referenceType,
    r = `]`;
  if (
    (n === `collapsed`
      ? (r += `[]`)
      : n === `full` && (r += `[` + (t.label || t.identifier) + `]`),
    t.type === `imageReference`)
  )
    return [{ type: `text`, value: `![` + t.alt + r }];
  let i = e.all(t),
    a = i[0];
  a && a.type === `text`
    ? (a.value = `[` + a.value)
    : i.unshift({ type: `text`, value: `[` });
  let o = i[i.length - 1];
  return (
    o && o.type === `text`
      ? (o.value += r)
      : i.push({ type: `text`, value: r }),
    i
  );
}
function Ze(e, t) {
  let n = String(t.identifier).toUpperCase(),
    r = e.definitionById.get(n);
  if (!r) return Xe(e, t);
  let i = { src: s(r.url || ``), alt: t.alt };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  let a = { type: `element`, tagName: `img`, properties: i, children: [] };
  return (e.patch(t, a), e.applyData(t, a));
}
function Qe() {
  return (Qe = e(() => {
    o();
  }))();
}
function $e(e, t) {
  let n = { src: s(t.url) };
  (t.alt !== null && t.alt !== void 0 && (n.alt = t.alt),
    t.title !== null && t.title !== void 0 && (n.title = t.title));
  let r = { type: `element`, tagName: `img`, properties: n, children: [] };
  return (e.patch(t, r), e.applyData(t, r));
}
function et() {
  return (et = e(() => {
    o();
  }))();
}
function tt(e, t) {
  let n = { type: `text`, value: t.value.replace(/\r?\n|\r/g, ` `) };
  e.patch(t, n);
  let r = { type: `element`, tagName: `code`, properties: {}, children: [n] };
  return (e.patch(t, r), e.applyData(t, r));
}
function nt(e, t) {
  let n = String(t.identifier).toUpperCase(),
    r = e.definitionById.get(n);
  if (!r) return Xe(e, t);
  let i = { href: s(r.url || ``) };
  r.title !== null && r.title !== void 0 && (i.title = r.title);
  let a = { type: `element`, tagName: `a`, properties: i, children: e.all(t) };
  return (e.patch(t, a), e.applyData(t, a));
}
function rt() {
  return (rt = e(() => {
    o();
  }))();
}
function it(e, t) {
  let n = { href: s(t.url) };
  t.title !== null && t.title !== void 0 && (n.title = t.title);
  let r = { type: `element`, tagName: `a`, properties: n, children: e.all(t) };
  return (e.patch(t, r), e.applyData(t, r));
}
function at() {
  return (at = e(() => {
    o();
  }))();
}
function ot(e, t, n) {
  let r = e.all(t),
    i = n ? st(n) : ct(t),
    a = {},
    o = [];
  if (typeof t.checked == `boolean`) {
    let e = r[0],
      n;
    (e && e.type === `element` && e.tagName === `p`
      ? (n = e)
      : ((n = { type: `element`, tagName: `p`, properties: {}, children: [] }),
        r.unshift(n)),
      n.children.length > 0 && n.children.unshift({ type: `text`, value: ` ` }),
      n.children.unshift({
        type: `element`,
        tagName: `input`,
        properties: { type: `checkbox`, checked: t.checked, disabled: !0 },
        children: [],
      }),
      (a.className = [`task-list-item`]));
  }
  let s = -1;
  for (; ++s < r.length; ) {
    let e = r[s];
    ((i || s !== 0 || e.type !== `element` || e.tagName !== `p`) &&
      o.push({
        type: `text`,
        value: `
`,
      }),
      e.type === `element` && e.tagName === `p` && !i
        ? o.push(...e.children)
        : o.push(e));
  }
  let c = r[r.length - 1];
  c &&
    (i || c.type !== `element` || c.tagName !== `p`) &&
    o.push({
      type: `text`,
      value: `
`,
    });
  let l = { type: `element`, tagName: `li`, properties: a, children: o };
  return (e.patch(t, l), e.applyData(t, l));
}
function st(e) {
  let t = !1;
  if (e.type === `list`) {
    t = e.spread || !1;
    let n = e.children,
      r = -1;
    for (; !t && ++r < n.length; ) t = ct(n[r]);
  }
  return t;
}
function ct(e) {
  return e.spread ?? e.children.length > 1;
}
function lt(e, t) {
  let n = {},
    r = e.all(t),
    i = -1;
  for (
    typeof t.start == `number` && t.start !== 1 && (n.start = t.start);
    ++i < r.length;

  ) {
    let e = r[i];
    if (
      e.type === `element` &&
      e.tagName === `li` &&
      e.properties &&
      Array.isArray(e.properties.className) &&
      e.properties.className.includes(`task-list-item`)
    ) {
      n.className = [`contains-task-list`];
      break;
    }
  }
  let a = {
    type: `element`,
    tagName: t.ordered ? `ol` : `ul`,
    properties: n,
    children: e.wrap(r, !0),
  };
  return (e.patch(t, a), e.applyData(t, a));
}
function ut(e, t) {
  let n = { type: `element`, tagName: `p`, properties: {}, children: e.all(t) };
  return (e.patch(t, n), e.applyData(t, n));
}
function dt(e, t) {
  let n = { type: `root`, children: e.wrap(e.all(t)) };
  return (e.patch(t, n), e.applyData(t, n));
}
function ft(e, t) {
  let n = {
    type: `element`,
    tagName: `strong`,
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function pt(e, t) {
  let n = e.all(t),
    r = n.shift(),
    i = [];
  if (r) {
    let n = {
      type: `element`,
      tagName: `thead`,
      properties: {},
      children: e.wrap([r], !0),
    };
    (e.patch(t.children[0], n), i.push(n));
  }
  if (n.length > 0) {
    let r = {
        type: `element`,
        tagName: `tbody`,
        properties: {},
        children: e.wrap(n, !0),
      },
      a = ce(t.children[1]),
      o = se(t.children[t.children.length - 1]);
    (a && o && (r.position = { start: a, end: o }), i.push(r));
  }
  let a = {
    type: `element`,
    tagName: `table`,
    properties: {},
    children: e.wrap(i, !0),
  };
  return (e.patch(t, a), e.applyData(t, a));
}
function mt() {
  return (mt = e(() => {
    le();
  }))();
}
function ht(e, t, n) {
  let r = n ? n.children : void 0,
    i = (r ? r.indexOf(t) : 1) === 0 ? `th` : `td`,
    a = n && n.type === `table` ? n.align : void 0,
    o = a ? a.length : t.children.length,
    s = -1,
    c = [];
  for (; ++s < o; ) {
    let n = t.children[s],
      r = {},
      o = a ? a[s] : void 0;
    o && (r.align = o);
    let l = { type: `element`, tagName: i, properties: r, children: [] };
    (n && ((l.children = e.all(n)), e.patch(n, l), (l = e.applyData(n, l))),
      c.push(l));
  }
  let l = {
    type: `element`,
    tagName: `tr`,
    properties: {},
    children: e.wrap(c, !0),
  };
  return (e.patch(t, l), e.applyData(t, l));
}
function gt(e, t) {
  let n = {
    type: `element`,
    tagName: `td`,
    properties: {},
    children: e.all(t),
  };
  return (e.patch(t, n), e.applyData(t, n));
}
function _t(e) {
  let t = String(e),
    n = /\r?\n|\r/g,
    r = n.exec(t),
    i = 0,
    a = [];
  for (; r; )
    (a.push(vt(t.slice(i, r.index), i > 0, !0), r[0]),
      (i = r.index + r[0].length),
      (r = n.exec(t)));
  return (a.push(vt(t.slice(i), i > 0, !1)), a.join(``));
}
function vt(e, t, n) {
  let r = 0,
    i = e.length;
  if (t) {
    let t = e.codePointAt(r);
    for (; t === yt || t === bt; ) (r++, (t = e.codePointAt(r)));
  }
  if (n) {
    let t = e.codePointAt(i - 1);
    for (; t === yt || t === bt; ) (i--, (t = e.codePointAt(i - 1)));
  }
  return i > r ? e.slice(r, i) : ``;
}
var yt, bt;
function xt() {
  return (xt = e(() => {
    ((yt = 9), (bt = 32));
  }))();
}
function St(e, t) {
  let n = { type: `text`, value: _t(String(t.value)) };
  return (e.patch(t, n), e.applyData(t, n));
}
function Ct() {
  return (Ct = e(() => {
    xt();
  }))();
}
function wt(e, t) {
  let n = { type: `element`, tagName: `hr`, properties: {}, children: [] };
  return (e.patch(t, n), e.applyData(t, n));
}
function Tt() {}
var Et;
function Dt() {
  return (Dt = e(() => {
    (qe(),
      Qe(),
      et(),
      rt(),
      at(),
      mt(),
      Ct(),
      (Et = {
        blockquote: Ve,
        break: He,
        code: Ue,
        delete: We,
        emphasis: Ge,
        footnoteReference: Ke,
        heading: Je,
        html: Ye,
        imageReference: Ze,
        image: $e,
        inlineCode: tt,
        linkReference: nt,
        link: it,
        listItem: ot,
        list: lt,
        paragraph: ut,
        root: dt,
        strong: ft,
        table: pt,
        tableCell: gt,
        tableRow: ht,
        text: St,
        thematicBreak: wt,
        toml: Tt,
        yaml: Tt,
        definition: Tt,
        footnoteDefinition: Tt,
      }));
  }))();
}
var Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((Ot = typeof self == `object` ? self : globalThis),
      (kt = (e, t) => {
        let n = (t, n) => (e.set(n, t), t),
          r = (i) => {
            if (e.has(i)) return e.get(i);
            let [a, o] = t[i];
            switch (a) {
              case 0:
              case -1:
                return n(o, i);
              case 1: {
                let e = n([], i);
                for (let t of o) e.push(r(t));
                return e;
              }
              case 2: {
                let e = n({}, i);
                for (let [t, n] of o) e[r(t)] = r(n);
                return e;
              }
              case 3:
                return n(new Date(o), i);
              case 4: {
                let { source: e, flags: t } = o;
                return n(new RegExp(e, t), i);
              }
              case 5: {
                let e = n(new Map(), i);
                for (let [t, n] of o) e.set(r(t), r(n));
                return e;
              }
              case 6: {
                let e = n(new Set(), i);
                for (let t of o) e.add(r(t));
                return e;
              }
              case 7: {
                let { name: e, message: t } = o;
                return n(new Ot[e](t), i);
              }
              case 8:
                return n(BigInt(o), i);
              case `BigInt`:
                return n(Object(BigInt(o)), i);
              case `ArrayBuffer`:
                return n(new Uint8Array(o).buffer, o);
              case `DataView`: {
                let { buffer: e } = new Uint8Array(o);
                return n(new DataView(e), o);
              }
            }
            return n(new Ot[a](o), i);
          };
        return r;
      }),
      (At = (e) => kt(new Map(), e)(0)));
  }))();
}
var L, Mt, Nt, R, z, Pt, Ft;
function It() {
  return (It = e(() => {
    ((L = ``),
      ({ toString: Mt } = {}),
      ({ keys: Nt } = Object),
      (R = (e) => {
        let t = typeof e;
        if (t !== `object` || !e) return [0, t];
        let n = Mt.call(e).slice(8, -1);
        switch (n) {
          case `Array`:
            return [1, L];
          case `Object`:
            return [2, L];
          case `Date`:
            return [3, L];
          case `RegExp`:
            return [4, L];
          case `Map`:
            return [5, L];
          case `Set`:
            return [6, L];
          case `DataView`:
            return [1, n];
        }
        return n.includes(`Array`)
          ? [1, n]
          : n.includes(`Error`)
            ? [7, n]
            : [2, n];
      }),
      (z = ([e, t]) => e === 0 && (t === `function` || t === `symbol`)),
      (Pt = (e, t, n, r) => {
        let i = (e, t) => {
            let i = r.push(e) - 1;
            return (n.set(t, i), i);
          },
          a = (r) => {
            if (n.has(r)) return n.get(r);
            let [o, s] = R(r);
            switch (o) {
              case 0: {
                let t = r;
                switch (s) {
                  case `bigint`:
                    ((o = 8), (t = r.toString()));
                    break;
                  case `function`:
                  case `symbol`:
                    if (e) throw TypeError(`unable to serialize ` + s);
                    t = null;
                    break;
                  case `undefined`:
                    return i([-1], r);
                }
                return i([o, t], r);
              }
              case 1: {
                if (s) {
                  let e = r;
                  return (
                    s === `DataView`
                      ? (e = new Uint8Array(r.buffer))
                      : s === `ArrayBuffer` && (e = new Uint8Array(r)),
                    i([s, [...e]], r)
                  );
                }
                let e = [],
                  t = i([o, e], r);
                for (let t of r) e.push(a(t));
                return t;
              }
              case 2: {
                if (s)
                  switch (s) {
                    case `BigInt`:
                      return i([s, r.toString()], r);
                    case `Boolean`:
                    case `Number`:
                    case `String`:
                      return i([s, r.valueOf()], r);
                  }
                if (t && `toJSON` in r) return a(r.toJSON());
                let n = [],
                  c = i([o, n], r);
                for (let t of Nt(r))
                  (e || !z(R(r[t]))) && n.push([a(t), a(r[t])]);
                return c;
              }
              case 3:
                return i([o, r.toISOString()], r);
              case 4: {
                let { source: e, flags: t } = r;
                return i([o, { source: e, flags: t }], r);
              }
              case 5: {
                let t = [],
                  n = i([o, t], r);
                for (let [n, i] of r)
                  (e || !(z(R(n)) || z(R(i)))) && t.push([a(n), a(i)]);
                return n;
              }
              case 6: {
                let t = [],
                  n = i([o, t], r);
                for (let n of r) (e || !z(R(n))) && t.push(a(n));
                return n;
              }
            }
            let { message: c } = r;
            return i([o, { name: s, message: c }], r);
          };
        return a;
      }),
      (Ft = (e, { json: t, lossy: n } = {}) => {
        let r = [];
        return (Pt(!(t || n), !!t, new Map(), r)(e), r);
      }));
  }))();
}
var B;
function Lt() {
  return (Lt = e(() => {
    (jt(),
      It(),
      (B =
        typeof structuredClone == `function`
          ? (e, t) =>
              t && (`json` in t || `lossy` in t)
                ? At(Ft(e, t))
                : structuredClone(e)
          : (e, t) => At(Ft(e, t))));
  }))();
}
function Rt(e, t) {
  let n = [{ type: `text`, value: `↩` }];
  return (
    t > 1 &&
      n.push({
        type: `element`,
        tagName: `sup`,
        properties: {},
        children: [{ type: `text`, value: String(t) }],
      }),
    n
  );
}
function zt(e, t) {
  return `Back to reference ` + (e + 1) + (t > 1 ? `-` + t : ``);
}
function Bt(e) {
  let t =
      typeof e.options.clobberPrefix == `string`
        ? e.options.clobberPrefix
        : `user-content-`,
    n = e.options.footnoteBackContent || Rt,
    r = e.options.footnoteBackLabel || zt,
    i = e.options.footnoteLabel || `Footnotes`,
    a = e.options.footnoteLabelTagName || `h2`,
    o = e.options.footnoteLabelProperties || { className: [`sr-only`] },
    c = [],
    l = -1;
  for (; ++l < e.footnoteOrder.length; ) {
    let i = e.footnoteById.get(e.footnoteOrder[l]);
    if (!i) continue;
    let a = e.all(i),
      o = String(i.identifier).toUpperCase(),
      u = s(o.toLowerCase()),
      d = 0,
      f = [],
      p = e.footnoteCounts.get(o);
    for (; p !== void 0 && ++d <= p; ) {
      f.length > 0 && f.push({ type: `text`, value: ` ` });
      let e = typeof n == `string` ? n : n(l, d);
      (typeof e == `string` && (e = { type: `text`, value: e }),
        f.push({
          type: `element`,
          tagName: `a`,
          properties: {
            href: `#` + t + `fnref-` + u + (d > 1 ? `-` + d : ``),
            dataFootnoteBackref: ``,
            ariaLabel: typeof r == `string` ? r : r(l, d),
            className: [`data-footnote-backref`],
          },
          children: Array.isArray(e) ? e : [e],
        }));
    }
    let m = a[a.length - 1];
    if (m && m.type === `element` && m.tagName === `p`) {
      let e = m.children[m.children.length - 1];
      (e && e.type === `text`
        ? (e.value += ` `)
        : m.children.push({ type: `text`, value: ` ` }),
        m.children.push(...f));
    } else a.push(...f);
    let h = {
      type: `element`,
      tagName: `li`,
      properties: { id: t + `fn-` + u },
      children: e.wrap(a, !0),
    };
    (e.patch(i, h), c.push(h));
  }
  if (c.length !== 0)
    return {
      type: `element`,
      tagName: `section`,
      properties: { dataFootnotes: !0, className: [`footnotes`] },
      children: [
        {
          type: `element`,
          tagName: a,
          properties: { ...B(o), id: `footnote-label` },
          children: [{ type: `text`, value: i }],
        },
        {
          type: `text`,
          value: `
`,
        },
        {
          type: `element`,
          tagName: `ol`,
          properties: {},
          children: e.wrap(c, !0),
        },
        {
          type: `text`,
          value: `
`,
        },
      ],
    };
}
function Vt() {
  return (Vt = e(() => {
    (Lt(), o());
  }))();
}
function Ht(e, t) {
  let n = t || Yt,
    r = new Map(),
    a = new Map(),
    o = {
      all: c,
      applyData: Wt,
      definitionById: r,
      footnoteById: a,
      footnoteCounts: new Map(),
      footnoteOrder: [],
      handlers: { ...Et, ...n.handlers },
      one: s,
      options: n,
      patch: Ut,
      wrap: Kt,
    };
  return (
    i(e, function (e) {
      if (e.type === `definition` || e.type === `footnoteDefinition`) {
        let t = e.type === `definition` ? r : a,
          n = String(e.identifier).toUpperCase();
        t.has(n) || t.set(n, e);
      }
    }),
    o
  );
  function s(e, t) {
    let n = e.type,
      r = o.handlers[n];
    if (Jt.call(o.handlers, n) && r) return r(o, e, t);
    if (o.options.passThrough && o.options.passThrough.includes(n)) {
      if (`children` in e) {
        let { children: t, ...n } = e,
          r = B(n);
        return ((r.children = o.all(e)), r);
      }
      return B(e);
    }
    return (o.options.unknownHandler || Gt)(o, e, t);
  }
  function c(e) {
    let t = [];
    if (`children` in e) {
      let n = e.children,
        r = -1;
      for (; ++r < n.length; ) {
        let i = o.one(n[r], e);
        if (i) {
          if (
            r &&
            n[r - 1].type === `break` &&
            (!Array.isArray(i) && i.type === `text` && (i.value = qt(i.value)),
            !Array.isArray(i) && i.type === `element`)
          ) {
            let e = i.children[0];
            e && e.type === `text` && (e.value = qt(e.value));
          }
          Array.isArray(i) ? t.push(...i) : t.push(i);
        }
      }
    }
    return t;
  }
}
function Ut(e, t) {
  e.position && (t.position = oe(e));
}
function Wt(e, t) {
  let n = t;
  if (e && e.data) {
    let t = e.data.hName,
      r = e.data.hChildren,
      i = e.data.hProperties;
    (typeof t == `string` &&
      (n.type === `element`
        ? (n.tagName = t)
        : (n = {
            type: `element`,
            tagName: t,
            properties: {},
            children: `children` in n ? n.children : [n],
          })),
      n.type === `element` && i && Object.assign(n.properties, B(i)),
      `children` in n && n.children && r != null && (n.children = r));
  }
  return n;
}
function Gt(e, t) {
  let n = t.data || {},
    r =
      `value` in t && !(Jt.call(n, `hProperties`) || Jt.call(n, `hChildren`))
        ? { type: `text`, value: t.value }
        : {
            type: `element`,
            tagName: `div`,
            properties: {},
            children: e.all(t),
          };
  return (e.patch(t, r), e.applyData(t, r));
}
function Kt(e, t) {
  let n = [],
    r = -1;
  for (
    t &&
    n.push({
      type: `text`,
      value: `
`,
    });
    ++r < e.length;

  )
    (r &&
      n.push({
        type: `text`,
        value: `
`,
      }),
      n.push(e[r]));
  return (
    t &&
      e.length > 0 &&
      n.push({
        type: `text`,
        value: `
`,
      }),
    n
  );
}
function qt(e) {
  let t = 0,
    n = e.charCodeAt(t);
  for (; n === 9 || n === 32; ) (t++, (n = e.charCodeAt(t)));
  return e.slice(t);
}
var Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    (Lt(), l(), le(), Dt(), (Jt = {}.hasOwnProperty), (Yt = {}));
  }))();
}
function Zt(e, t) {
  let n = Ht(e, t),
    r = n.one(e, void 0),
    i = Bt(n),
    a = Array.isArray(r)
      ? { type: `root`, children: r }
      : r || { type: `root`, children: [] };
  return (
    i &&
      (`children` in a,
      a.children.push(
        {
          type: `text`,
          value: `
`,
        },
        i,
      )),
    a
  );
}
function Qt() {
  return (Qt = e(() => {
    (Vt(), Xt());
  }))();
}
function $t(e, t) {
  return e && `run` in e
    ? async function (n, r) {
        let i = Zt(n, { file: r, ...t });
        await e.run(i, r);
      }
    : function (n, r) {
        return Zt(n, { file: r, ...(e || t) });
      };
}
function en() {
  return (en = e(() => {
    Qt();
  }))();
}
function tn(e) {
  let t = nn(e),
    n = rn(e);
  return an(t.runSync(t.parse(n), n), e);
}
function nn(e) {
  let t = e.rehypePlugins || cn,
    n = e.remarkPlugins || cn,
    i = e.remarkRehypeOptions ? { ...e.remarkRehypeOptions, ...ln } : ln;
  return v().use(r).use(n).use($t, i).use(t);
}
function rn(e) {
  let t = e.children || ``,
    n = new u();
  return (typeof t == `string` ? (n.value = t) : `` + t, n);
}
function an(e, t) {
  let n = t.allowedElements,
    r = t.allowElement,
    a = t.components,
    o = t.disallowedElements,
    s = t.skipHtml,
    c = t.unwrapDisallowed,
    l = t.urlTransform || on;
  for (let e of dn)
    Object.hasOwn(t, e.from) &&
      `` + e.from + (e.to ? "use `" + e.to + "` instead" : `remove it`) + e.id;
  return (
    i(e, u),
    ue(e, {
      Fragment: sn.Fragment,
      components: a,
      ignoreInvalidStyle: !0,
      jsx: sn.jsx,
      jsxs: sn.jsxs,
      passKeys: !0,
      passNode: !0,
    })
  );
  function u(e, t, i) {
    if (e.type === `raw` && i && typeof t == `number`)
      return (
        s
          ? i.children.splice(t, 1)
          : (i.children[t] = { type: `text`, value: e.value }),
        t
      );
    if (e.type === `element`) {
      let t;
      for (t in ze)
        if (Object.hasOwn(ze, t) && Object.hasOwn(e.properties, t)) {
          let n = e.properties[t],
            r = ze[t];
          (r === null || r.includes(e.tagName)) &&
            (e.properties[t] = l(String(n || ``), t, e));
        }
    }
    if (e.type === `element`) {
      let a = n ? !n.includes(e.tagName) : o ? o.includes(e.tagName) : !1;
      if (
        (!a && r && typeof t == `number` && (a = !r(e, t, i)),
        a && i && typeof t == `number`)
      )
        return (
          c && e.children
            ? i.children.splice(t, 1, ...e.children)
            : i.children.splice(t, 1),
          t
        );
    }
  }
}
function on(e) {
  let t = e.indexOf(`:`),
    n = e.indexOf(`?`),
    r = e.indexOf(`#`),
    i = e.indexOf(`/`);
  return t === -1 ||
    (i !== -1 && t > i) ||
    (n !== -1 && t > n) ||
    (r !== -1 && t > r) ||
    un.test(e.slice(0, t))
    ? e
    : ``;
}
var sn, cn, ln, un, dn;
function fn() {
  return (fn = e(() => {
    (Re(),
      Be(),
      (sn = f()),
      d(),
      m(),
      en(),
      g(),
      l(),
      _(),
      (cn = []),
      (ln = { allowDangerousHtml: !0 }),
      (un = /^(https?|ircs?|mailto|xmpp)$/i),
      (dn = [
        { from: `astPlugins`, id: `remove-buggy-html-in-markdown-parser` },
        {
          from: `allowDangerousHtml`,
          id: `remove-buggy-html-in-markdown-parser`,
        },
        {
          from: `allowNode`,
          id: `replace-allownode-allowedtypes-and-disallowedtypes`,
          to: `allowElement`,
        },
        {
          from: `allowedTypes`,
          id: `replace-allownode-allowedtypes-and-disallowedtypes`,
          to: `allowedElements`,
        },
        { from: `className`, id: `remove-classname` },
        {
          from: `disallowedTypes`,
          id: `replace-allownode-allowedtypes-and-disallowedtypes`,
          to: `disallowedElements`,
        },
        { from: `escapeHtml`, id: `remove-buggy-html-in-markdown-parser` },
        { from: `includeElementIndex`, id: `#remove-includeelementindex` },
        {
          from: `includeNodeIndex`,
          id: `change-includenodeindex-to-includeelementindex`,
        },
        { from: `linkTarget`, id: `remove-linktarget` },
        {
          from: `plugins`,
          id: `change-plugins-to-remarkplugins`,
          to: `remarkPlugins`,
        },
        { from: `rawSourcePos`, id: `#remove-rawsourcepos` },
        {
          from: `renderers`,
          id: `change-renderers-to-components`,
          to: `components`,
        },
        { from: `source`, id: `change-source-to-children`, to: `children` },
        { from: `sourcePos`, id: `#remove-sourcepos` },
        {
          from: `transformImageUri`,
          id: `#add-urltransform`,
          to: `urlTransform`,
        },
        {
          from: `transformLinkUri`,
          id: `#add-urltransform`,
          to: `urlTransform`,
        },
      ]));
  }))();
}
function V(e) {
  "@babel/helpers - typeof";
  return (
    (V =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    V(e)
  );
}
function pn(e, t) {
  if (V(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (V(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function mn() {
  return (mn = e(() => {}))();
}
function hn(e) {
  var t = pn(e, `string`);
  return V(t) == `symbol` ? t : t + ``;
}
function gn() {
  return (gn = e(() => {
    mn();
  }))();
}
function _n(e, t, n) {
  return (
    (t = hn(t)) in e
      ? Object.defineProperty(e, t, {
          value: n,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = n),
    e
  );
}
function vn() {
  return (vn = e(() => {
    gn();
  }))();
}
function yn(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function H(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? yn(Object(n), !0).forEach(function (t) {
          _n(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : yn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function bn(e) {
  var t = e.length;
  if (t === 0 || t === 1) return e;
  if (t === 2) return [e[0], e[1], `${e[0]}.${e[1]}`, `${e[1]}.${e[0]}`];
  if (t === 3)
    return [
      e[0],
      e[1],
      e[2],
      `${e[0]}.${e[1]}`,
      `${e[0]}.${e[2]}`,
      `${e[1]}.${e[0]}`,
      `${e[1]}.${e[2]}`,
      `${e[2]}.${e[0]}`,
      `${e[2]}.${e[1]}`,
      `${e[0]}.${e[1]}.${e[2]}`,
      `${e[0]}.${e[2]}.${e[1]}`,
      `${e[1]}.${e[0]}.${e[2]}`,
      `${e[1]}.${e[2]}.${e[0]}`,
      `${e[2]}.${e[0]}.${e[1]}`,
      `${e[2]}.${e[1]}.${e[0]}`,
    ];
  if (t >= 4)
    return [
      e[0],
      e[1],
      e[2],
      e[3],
      `${e[0]}.${e[1]}`,
      `${e[0]}.${e[2]}`,
      `${e[0]}.${e[3]}`,
      `${e[1]}.${e[0]}`,
      `${e[1]}.${e[2]}`,
      `${e[1]}.${e[3]}`,
      `${e[2]}.${e[0]}`,
      `${e[2]}.${e[1]}`,
      `${e[2]}.${e[3]}`,
      `${e[3]}.${e[0]}`,
      `${e[3]}.${e[1]}`,
      `${e[3]}.${e[2]}`,
      `${e[0]}.${e[1]}.${e[2]}`,
      `${e[0]}.${e[1]}.${e[3]}`,
      `${e[0]}.${e[2]}.${e[1]}`,
      `${e[0]}.${e[2]}.${e[3]}`,
      `${e[0]}.${e[3]}.${e[1]}`,
      `${e[0]}.${e[3]}.${e[2]}`,
      `${e[1]}.${e[0]}.${e[2]}`,
      `${e[1]}.${e[0]}.${e[3]}`,
      `${e[1]}.${e[2]}.${e[0]}`,
      `${e[1]}.${e[2]}.${e[3]}`,
      `${e[1]}.${e[3]}.${e[0]}`,
      `${e[1]}.${e[3]}.${e[2]}`,
      `${e[2]}.${e[0]}.${e[1]}`,
      `${e[2]}.${e[0]}.${e[3]}`,
      `${e[2]}.${e[1]}.${e[0]}`,
      `${e[2]}.${e[1]}.${e[3]}`,
      `${e[2]}.${e[3]}.${e[0]}`,
      `${e[2]}.${e[3]}.${e[1]}`,
      `${e[3]}.${e[0]}.${e[1]}`,
      `${e[3]}.${e[0]}.${e[2]}`,
      `${e[3]}.${e[1]}.${e[0]}`,
      `${e[3]}.${e[1]}.${e[2]}`,
      `${e[3]}.${e[2]}.${e[0]}`,
      `${e[3]}.${e[2]}.${e[1]}`,
      `${e[0]}.${e[1]}.${e[2]}.${e[3]}`,
      `${e[0]}.${e[1]}.${e[3]}.${e[2]}`,
      `${e[0]}.${e[2]}.${e[1]}.${e[3]}`,
      `${e[0]}.${e[2]}.${e[3]}.${e[1]}`,
      `${e[0]}.${e[3]}.${e[1]}.${e[2]}`,
      `${e[0]}.${e[3]}.${e[2]}.${e[1]}`,
      `${e[1]}.${e[0]}.${e[2]}.${e[3]}`,
      `${e[1]}.${e[0]}.${e[3]}.${e[2]}`,
      `${e[1]}.${e[2]}.${e[0]}.${e[3]}`,
      `${e[1]}.${e[2]}.${e[3]}.${e[0]}`,
      `${e[1]}.${e[3]}.${e[0]}.${e[2]}`,
      `${e[1]}.${e[3]}.${e[2]}.${e[0]}`,
      `${e[2]}.${e[0]}.${e[1]}.${e[3]}`,
      `${e[2]}.${e[0]}.${e[3]}.${e[1]}`,
      `${e[2]}.${e[1]}.${e[0]}.${e[3]}`,
      `${e[2]}.${e[1]}.${e[3]}.${e[0]}`,
      `${e[2]}.${e[3]}.${e[0]}.${e[1]}`,
      `${e[2]}.${e[3]}.${e[1]}.${e[0]}`,
      `${e[3]}.${e[0]}.${e[1]}.${e[2]}`,
      `${e[3]}.${e[0]}.${e[2]}.${e[1]}`,
      `${e[3]}.${e[1]}.${e[0]}.${e[2]}`,
      `${e[3]}.${e[1]}.${e[2]}.${e[0]}`,
      `${e[3]}.${e[2]}.${e[0]}.${e[1]}`,
      `${e[3]}.${e[2]}.${e[1]}.${e[0]}`,
    ];
}
function xn(e) {
  if (e.length === 0 || e.length === 1) return e;
  var t = e.join(`.`);
  return (Dn[t] || (Dn[t] = bn(e)), Dn[t]);
}
function Sn(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    n = arguments.length > 2 ? arguments[2] : void 0;
  return xn(
    e.filter(function (e) {
      return e !== `token`;
    }),
  ).reduce(function (e, t) {
    return H(H({}, e), n[t]);
  }, t);
}
function Cn(e) {
  return e.join(` `);
}
function wn(e, t) {
  var n = 0;
  return function (r) {
    return (
      (n += 1),
      r.map(function (r, i) {
        return Tn({
          node: r,
          stylesheet: e,
          useInlineStyles: t,
          key: `code-segment-${n}-${i}`,
        });
      })
    );
  };
}
function Tn(e) {
  var t = e.node,
    n = e.stylesheet,
    r = e.style,
    i = r === void 0 ? {} : r,
    a = e.useInlineStyles,
    o = e.key,
    s = t.properties,
    c = t.type,
    l = t.tagName,
    u = t.value;
  if (c === `text`) return u;
  if (l) {
    var d = wn(n, a),
      f;
    if (!a) f = H(H({}, s), {}, { className: Cn(s.className) });
    else {
      var p = Object.keys(n).reduce(function (e, t) {
          return (
            t.split(`.`).forEach(function (t) {
              e.includes(t) || e.push(t);
            }),
            e
          );
        }, []),
        m = s.className && s.className.includes(`token`) ? [`token`] : [],
        h =
          s.className &&
          m.concat(
            s.className.filter(function (e) {
              return !p.includes(e);
            }),
          );
      f = H(
        H({}, s),
        {},
        {
          className: Cn(h) || void 0,
          style: Sn(s.className, Object.assign({}, s.style, i), n),
        },
      );
    }
    var g = d(t.children);
    return En.createElement(l, k({ key: o }, f), g);
  }
}
var En, Dn;
function On() {
  return (On = e(() => {
    (vn(), (En = t(d())), (Dn = {}));
  }))();
}
function kn(e) {
  (function (e) {
    var t = `\\b(?:BASH|BASHOPTS|BASH_ALIASES|BASH_ARGC|BASH_ARGV|BASH_CMDS|BASH_COMPLETION_COMPAT_DIR|BASH_LINENO|BASH_REMATCH|BASH_SOURCE|BASH_VERSINFO|BASH_VERSION|COLORTERM|COLUMNS|COMP_WORDBREAKS|DBUS_SESSION_BUS_ADDRESS|DEFAULTS_PATH|DESKTOP_SESSION|DIRSTACK|DISPLAY|EUID|GDMSESSION|GDM_LANG|GNOME_KEYRING_CONTROL|GNOME_KEYRING_PID|GPG_AGENT_INFO|GROUPS|HISTCONTROL|HISTFILE|HISTFILESIZE|HISTSIZE|HOME|HOSTNAME|HOSTTYPE|IFS|INSTANCE|JOB|LANG|LANGUAGE|LC_ADDRESS|LC_ALL|LC_IDENTIFICATION|LC_MEASUREMENT|LC_MONETARY|LC_NAME|LC_NUMERIC|LC_PAPER|LC_TELEPHONE|LC_TIME|LESSCLOSE|LESSOPEN|LINES|LOGNAME|LS_COLORS|MACHTYPE|MAILCHECK|MANDATORY_PATH|NO_AT_BRIDGE|OLDPWD|OPTERR|OPTIND|ORBIT_SOCKETDIR|OSTYPE|PAPERSIZE|PATH|PIPESTATUS|PPID|PS1|PS2|PS3|PS4|PWD|RANDOM|REPLY|SECONDS|SELINUX_INIT|SESSION|SESSIONTYPE|SESSION_MANAGER|SHELL|SHELLOPTS|SHLVL|SSH_AUTH_SOCK|TERM|UID|UPSTART_EVENTS|UPSTART_INSTANCE|UPSTART_JOB|UPSTART_SESSION|USER|WINDOWID|XAUTHORITY|XDG_CONFIG_DIRS|XDG_CURRENT_DESKTOP|XDG_DATA_DIRS|XDG_GREETER_DATA_DIR|XDG_MENU_PREFIX|XDG_RUNTIME_DIR|XDG_SEAT|XDG_SEAT_PATH|XDG_SESSION_DESKTOP|XDG_SESSION_ID|XDG_SESSION_PATH|XDG_SESSION_TYPE|XDG_VTNR|XMODIFIERS)\\b`,
      n = {
        pattern: /(^(["']?)\w+\2)[ \t]+\S.*/,
        lookbehind: !0,
        alias: `punctuation`,
        inside: null,
      },
      r = {
        bash: n,
        environment: { pattern: RegExp(`\\$` + t), alias: `constant` },
        variable: [
          {
            pattern: /\$?\(\([\s\S]+?\)\)/,
            greedy: !0,
            inside: {
              variable: [
                { pattern: /(^\$\(\([\s\S]+)\)\)/, lookbehind: !0 },
                /^\$\(\(/,
              ],
              number:
                /\b0x[\dA-Fa-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:[Ee]-?\d+)?/,
              operator:
                /--|\+\+|\*\*=?|<<=?|>>=?|&&|\|\||[=!+\-*/%<>^&|]=?|[?~:]/,
              punctuation: /\(\(?|\)\)?|,|;/,
            },
          },
          {
            pattern: /\$\((?:\([^)]+\)|[^()])+\)|`[^`]+`/,
            greedy: !0,
            inside: { variable: /^\$\(|^`|\)$|`$/ },
          },
          {
            pattern: /\$\{[^}]+\}/,
            greedy: !0,
            inside: {
              operator: /:[-=?+]?|[!\/]|##?|%%?|\^\^?|,,?/,
              punctuation: /[\[\]]/,
              environment: {
                pattern: RegExp(`(\\{)` + t),
                lookbehind: !0,
                alias: `constant`,
              },
            },
          },
          /\$(?:\w+|[#?*!@$])/,
        ],
        entity:
          /\\(?:[abceEfnrtv\\"]|O?[0-7]{1,3}|U[0-9a-fA-F]{8}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{1,2})/,
      };
    ((e.languages.bash = {
      shebang: { pattern: /^#!\s*\/.*/, alias: `important` },
      comment: { pattern: /(^|[^"{\\$])#.*/, lookbehind: !0 },
      "function-name": [
        {
          pattern: /(\bfunction\s+)[\w-]+(?=(?:\s*\(?:\s*\))?\s*\{)/,
          lookbehind: !0,
          alias: `function`,
        },
        { pattern: /\b[\w-]+(?=\s*\(\s*\)\s*\{)/, alias: `function` },
      ],
      "for-or-select": {
        pattern: /(\b(?:for|select)\s+)\w+(?=\s+in\s)/,
        alias: `variable`,
        lookbehind: !0,
      },
      "assign-left": {
        pattern: /(^|[\s;|&]|[<>]\()\w+(?:\.\w+)*(?=\+?=)/,
        inside: {
          environment: {
            pattern: RegExp(`(^|[\\s;|&]|[<>]\\()` + t),
            lookbehind: !0,
            alias: `constant`,
          },
        },
        alias: `variable`,
        lookbehind: !0,
      },
      parameter: {
        pattern: /(^|\s)-{1,2}(?:\w+:[+-]?)?\w+(?:\.\w+)*(?=[=\s]|$)/,
        alias: `variable`,
        lookbehind: !0,
      },
      string: [
        {
          pattern: /((?:^|[^<])<<-?\s*)(\w+)\s[\s\S]*?(?:\r?\n|\r)\2/,
          lookbehind: !0,
          greedy: !0,
          inside: r,
        },
        {
          pattern: /((?:^|[^<])<<-?\s*)(["'])(\w+)\2\s[\s\S]*?(?:\r?\n|\r)\3/,
          lookbehind: !0,
          greedy: !0,
          inside: { bash: n },
        },
        {
          pattern:
            /(^|[^\\](?:\\\\)*)"(?:\\[\s\S]|\$\([^)]+\)|\$(?!\()|`[^`]+`|[^"\\`$])*"/,
          lookbehind: !0,
          greedy: !0,
          inside: r,
        },
        { pattern: /(^|[^$\\])'[^']*'/, lookbehind: !0, greedy: !0 },
        {
          pattern: /\$'(?:[^'\\]|\\[\s\S])*'/,
          greedy: !0,
          inside: { entity: r.entity },
        },
      ],
      environment: { pattern: RegExp(`\\$?` + t), alias: `constant` },
      variable: r.variable,
      function: {
        pattern:
          /(^|[\s;|&]|[<>]\()(?:add|apropos|apt|apt-cache|apt-get|aptitude|aspell|automysqlbackup|awk|basename|bash|bc|bconsole|bg|bzip2|cal|cargo|cat|cfdisk|chgrp|chkconfig|chmod|chown|chroot|cksum|clear|cmp|column|comm|composer|cp|cron|crontab|csplit|curl|cut|date|dc|dd|ddrescue|debootstrap|df|diff|diff3|dig|dir|dircolors|dirname|dirs|dmesg|docker|docker-compose|du|egrep|eject|env|ethtool|expand|expect|expr|fdformat|fdisk|fg|fgrep|file|find|fmt|fold|format|free|fsck|ftp|fuser|gawk|git|gparted|grep|groupadd|groupdel|groupmod|groups|grub-mkconfig|gzip|halt|head|hg|history|host|hostname|htop|iconv|id|ifconfig|ifdown|ifup|import|install|ip|java|jobs|join|kill|killall|less|link|ln|locate|logname|logrotate|look|lpc|lpr|lprint|lprintd|lprintq|lprm|ls|lsof|lynx|make|man|mc|mdadm|mkconfig|mkdir|mke2fs|mkfifo|mkfs|mkisofs|mknod|mkswap|mmv|more|most|mount|mtools|mtr|mutt|mv|nano|nc|netstat|nice|nl|node|nohup|notify-send|npm|nslookup|op|open|parted|passwd|paste|pathchk|ping|pkill|pnpm|podman|podman-compose|popd|pr|printcap|printenv|ps|pushd|pv|quota|quotacheck|quotactl|ram|rar|rcp|reboot|remsync|rename|renice|rev|rm|rmdir|rpm|rsync|scp|screen|sdiff|sed|sendmail|seq|service|sftp|sh|shellcheck|shuf|shutdown|sleep|slocate|sort|split|ssh|stat|strace|su|sudo|sum|suspend|swapon|sync|sysctl|tac|tail|tar|tee|time|timeout|top|touch|tr|traceroute|tsort|tty|umount|uname|unexpand|uniq|units|unrar|unshar|unzip|update-grub|uptime|useradd|userdel|usermod|users|uudecode|uuencode|v|vcpkg|vdir|vi|vim|virsh|vmstat|wait|watch|wc|wget|whereis|which|who|whoami|write|xargs|xdg-open|yarn|yes|zenity|zip|zsh|zypper)(?=$|[)\s;|&])/,
        lookbehind: !0,
      },
      keyword: {
        pattern:
          /(^|[\s;|&]|[<>]\()(?:case|do|done|elif|else|esac|fi|for|function|if|in|select|then|until|while)(?=$|[)\s;|&])/,
        lookbehind: !0,
      },
      builtin: {
        pattern:
          /(^|[\s;|&]|[<>]\()(?:\.|:|alias|bind|break|builtin|caller|cd|command|continue|declare|echo|enable|eval|exec|exit|export|getopts|hash|help|let|local|logout|mapfile|printf|pwd|read|readarray|readonly|return|set|shift|shopt|source|test|times|trap|type|typeset|ulimit|umask|unalias|unset)(?=$|[)\s;|&])/,
        lookbehind: !0,
        alias: `class-name`,
      },
      boolean: {
        pattern: /(^|[\s;|&]|[<>]\()(?:false|true)(?=$|[)\s;|&])/,
        lookbehind: !0,
      },
      "file-descriptor": { pattern: /\B&\d\b/, alias: `important` },
      operator: {
        pattern:
          /\d?<>|>\||\+=|=[=~]?|!=?|<<[<-]?|[&\d]?>>|\d[<>]&?|[<>][&=]?|&[>&]?|\|[&|]?/,
        inside: { "file-descriptor": { pattern: /^\d/, alias: `important` } },
      },
      punctuation: /\$?\(\(?|\)\)?|\.\.|[{}[\];\\]/,
      number: { pattern: /(^|\s)(?:[1-9]\d*|0)(?:[.,]\d+)?\b/, lookbehind: !0 },
    }),
      (n.inside = e.languages.bash));
    for (
      var i = [
          `comment`,
          `function-name`,
          `for-or-select`,
          `assign-left`,
          `parameter`,
          `string`,
          `environment`,
          `function`,
          `keyword`,
          `builtin`,
          `boolean`,
          `file-descriptor`,
          `operator`,
          `punctuation`,
          `number`,
        ],
        a = r.variable[1].inside,
        o = 0;
      o < i.length;
      o++
    )
      a[i[o]] = e.languages.bash[i[o]];
    ((e.languages.sh = e.languages.bash),
      (e.languages.shell = e.languages.bash));
  })(e);
}
function An() {
  return (An = e(() => {
    ((kn.displayName = `bash`), (kn.aliases = [`sh`, `shell`]));
  }))();
}
var jn;
function Mn() {
  return (Mn = e(() => {
    (An(), (jn = kn));
  }))();
}
function U(e) {
  e.languages.clike = {
    comment: [
      {
        pattern: /(^|[^\\])\/\*[\s\S]*?(?:\*\/|$)/,
        lookbehind: !0,
        greedy: !0,
      },
      { pattern: /(^|[^\\:])\/\/.*/, lookbehind: !0, greedy: !0 },
    ],
    string: {
      pattern: /(["'])(?:\\(?:\r\n|[\s\S])|(?!\1)[^\\\r\n])*\1/,
      greedy: !0,
    },
    "class-name": {
      pattern:
        /(\b(?:class|extends|implements|instanceof|interface|new|trait)\s+|\bcatch\s+\()[\w.\\]+/i,
      lookbehind: !0,
      inside: { punctuation: /[.\\]/ },
    },
    keyword:
      /\b(?:break|catch|continue|do|else|finally|for|function|if|in|instanceof|new|null|return|throw|try|while)\b/,
    boolean: /\b(?:false|true)\b/,
    function: /\b\w+(?=\()/,
    number: /\b0x[\da-f]+\b|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
    operator: /[<>]=?|[!=]=?=?|--?|\+\+?|&&?|\|\|?|[?*/~^%]/,
    punctuation: /[{}[\];(),.:]/,
  };
}
function W() {
  return (W = e(() => {
    ((U.displayName = `clike`), (U.aliases = []));
  }))();
}
function Nn(e) {
  (e.register(U),
    (e.languages.c = e.languages.extend(`clike`, {
      comment: {
        pattern:
          /\/\/(?:[^\r\n\\]|\\(?:\r\n?|\n|(?![\r\n])))*|\/\*[\s\S]*?(?:\*\/|$)/,
        greedy: !0,
      },
      string: { pattern: /"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"/, greedy: !0 },
      "class-name": {
        pattern:
          /(\b(?:enum|struct)\s+(?:__attribute__\s*\(\([\s\S]*?\)\)\s*)?)\w+|\b[a-z]\w*_t\b/,
        lookbehind: !0,
      },
      keyword:
        /\b(?:_Alignas|_Alignof|_Atomic|_Bool|_Complex|_Generic|_Imaginary|_Noreturn|_Static_assert|_Thread_local|__attribute__|asm|auto|break|case|char|const|continue|default|do|double|else|enum|extern|float|for|goto|if|inline|int|long|register|return|short|signed|sizeof|static|struct|switch|typedef|typeof|union|unsigned|void|volatile|while)\b/,
      function: /\b[a-z_]\w*(?=\s*\()/i,
      number:
        /(?:\b0x(?:[\da-f]+(?:\.[\da-f]*)?|\.[\da-f]+)(?:p[+-]?\d+)?|(?:\b\d+(?:\.\d*)?|\B\.\d+)(?:e[+-]?\d+)?)[ful]{0,4}/i,
      operator: />>=?|<<=?|->|([-+&|:])\1|[?:~]|[-+*/%&|^!=<>]=?/,
    })),
    e.languages.insertBefore(`c`, `string`, {
      char: { pattern: /'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n]){0,32}'/, greedy: !0 },
    }),
    e.languages.insertBefore(`c`, `string`, {
      macro: {
        pattern:
          /(^[\t ]*)#\s*[a-z](?:[^\r\n\\/]|\/(?!\*)|\/\*(?:[^*]|\*(?!\/))*\*\/|\\(?:\r\n|[\s\S]))*/im,
        lookbehind: !0,
        greedy: !0,
        alias: `property`,
        inside: {
          string: [
            { pattern: /^(#\s*include\s*)<[^>]+>/, lookbehind: !0 },
            e.languages.c.string,
          ],
          char: e.languages.c.char,
          comment: e.languages.c.comment,
          "macro-name": [
            { pattern: /(^#\s*define\s+)\w+\b(?!\()/i, lookbehind: !0 },
            {
              pattern: /(^#\s*define\s+)\w+\b(?=\()/i,
              lookbehind: !0,
              alias: `function`,
            },
          ],
          directive: {
            pattern: /^(#\s*)[a-z]+/,
            lookbehind: !0,
            alias: `keyword`,
          },
          "directive-hash": /^#/,
          punctuation: /##|\\(?=[\r\n])/,
          expression: { pattern: /\S[\s\S]*/, inside: e.languages.c },
        },
      },
    }),
    e.languages.insertBefore(`c`, `function`, {
      constant:
        /\b(?:EOF|NULL|SEEK_CUR|SEEK_END|SEEK_SET|__DATE__|__FILE__|__LINE__|__TIMESTAMP__|__TIME__|__func__|stderr|stdin|stdout)\b/,
    }),
    delete e.languages.c.boolean);
}
function Pn() {
  return (Pn = e(() => {
    (W(), (Nn.displayName = `c`), (Nn.aliases = []));
  }))();
}
var Fn;
function In() {
  return (In = e(() => {
    (Pn(), (Fn = Nn));
  }))();
}
var Ln;
function Rn() {
  return (Rn = e(() => {
    (W(), (Ln = U));
  }))();
}
function zn(e) {
  (function (e) {
    var t =
      /(?:"(?:\\(?:\r\n|[\s\S])|[^"\\\r\n])*"|'(?:\\(?:\r\n|[\s\S])|[^'\\\r\n])*')/;
    ((e.languages.css = {
      comment: /\/\*[\s\S]*?\*\//,
      atrule: {
        pattern: RegExp(
          `@[\\w-](?:[^;{\\s"']|\\s+(?!\\s)|` +
            t.source +
            `)*?(?:;|(?=\\s*\\{))`,
        ),
        inside: {
          rule: /^@[\w-]+/,
          "selector-function-argument": {
            pattern:
              /(\bselector\s*\(\s*(?![\s)]))(?:[^()\s]|\s+(?![\s)])|\((?:[^()]|\([^()]*\))*\))+(?=\s*\))/,
            lookbehind: !0,
            alias: `selector`,
          },
          keyword: {
            pattern: /(^|[^\w-])(?:and|not|only|or)(?![\w-])/,
            lookbehind: !0,
          },
        },
      },
      url: {
        pattern: RegExp(
          `\\burl\\((?:` +
            t.source +
            `|(?:[^\\\\\\r\\n()"']|\\\\[\\s\\S])*)\\)`,
          `i`,
        ),
        greedy: !0,
        inside: {
          function: /^url/i,
          punctuation: /^\(|\)$/,
          string: { pattern: RegExp(`^` + t.source + `$`), alias: `url` },
        },
      },
      selector: {
        pattern: RegExp(
          `(^|[{}\\s])[^{}\\s](?:[^{};"'\\s]|\\s+(?![\\s{])|` +
            t.source +
            `)*(?=\\s*\\{)`,
        ),
        lookbehind: !0,
      },
      string: { pattern: t, greedy: !0 },
      property: {
        pattern:
          /(^|[^-\w\xA0-\uFFFF])(?!\s)[-_a-z\xA0-\uFFFF](?:(?!\s)[-\w\xA0-\uFFFF])*(?=\s*:)/i,
        lookbehind: !0,
      },
      important: /!important\b/i,
      function: { pattern: /(^|[^-a-z0-9])[-a-z0-9]+(?=\()/i, lookbehind: !0 },
      punctuation: /[(){};:,]/,
    }),
      (e.languages.css.atrule.inside.rest = e.languages.css));
    var n = e.languages.markup;
    n && (n.tag.addInlined(`style`, `css`), n.tag.addAttribute(`style`, `css`));
  })(e);
}
function Bn() {
  return (Bn = e(() => {
    ((zn.displayName = `css`), (zn.aliases = []));
  }))();
}
var Vn;
function Hn() {
  return (Hn = e(() => {
    (Bn(), (Vn = zn));
  }))();
}
function Un(e) {
  (function (e) {
    e.languages.diff = {
      coord: [/^(?:\*{3}|-{3}|\+{3}).*$/m, /^@@.*@@$/m, /^\d.*$/m],
    };
    var t = {
      "deleted-sign": `-`,
      "deleted-arrow": `<`,
      "inserted-sign": `+`,
      "inserted-arrow": `>`,
      unchanged: ` `,
      diff: `!`,
    };
    (Object.keys(t).forEach(function (n) {
      var r = t[n],
        i = [];
      (/^\w+$/.test(n) || i.push(/\w+/.exec(n)[0]),
        n === `diff` && i.push(`bold`),
        (e.languages.diff[n] = {
          pattern: RegExp(
            `^(?:[` +
              r +
              `].*(?:\r
?|
|(?![\\s\\S])))+`,
            `m`,
          ),
          alias: i,
          inside: {
            line: { pattern: /(.)(?=[\s\S]).*(?:\r\n?|\n)?/, lookbehind: !0 },
            prefix: { pattern: /[\s\S]/, alias: /\w+/.exec(n)[0] },
          },
        }));
    }),
      Object.defineProperty(e.languages.diff, "PREFIXES", { value: t }));
  })(e);
}
function Wn() {
  return (Wn = e(() => {
    ((Un.displayName = `diff`), (Un.aliases = []));
  }))();
}
var Gn;
function Kn() {
  return (Kn = e(() => {
    (Wn(), (Gn = Un));
  }))();
}
function qn(e) {
  (function (e) {
    var t = `(?:[ \\t]+(?![ \\t])(?:<SP_BS>)?|<SP_BS>)`.replace(
        /<SP_BS>/g,
        function () {
          return `\\\\[\\r\\n](?:\\s|\\\\[\\r\\n]|#.*(?!.))*(?![\\s#]|\\\\[\\r\\n])`;
        },
      ),
      n = `"(?:[^"\\\\\\r\\n]|\\\\(?:\\r\\n|[\\s\\S]))*"|'(?:[^'\\\\\\r\\n]|\\\\(?:\\r\\n|[\\s\\S]))*'`,
      r = `--[\\w-]+=(?:<STR>|(?!["'])(?:[^\\s\\\\]|\\\\.)+)`.replace(
        /<STR>/g,
        function () {
          return n;
        },
      ),
      i = { pattern: RegExp(n), greedy: !0 },
      a = { pattern: /(^[ \t]*)#.*/m, lookbehind: !0, greedy: !0 };
    function o(e, n) {
      return (
        (e = e
          .replace(/<OPT>/g, function () {
            return r;
          })
          .replace(/<SP>/g, function () {
            return t;
          })),
        RegExp(e, n)
      );
    }
    ((e.languages.docker = {
      instruction: {
        pattern:
          /(^[ \t]*)(?:ADD|ARG|CMD|COPY|ENTRYPOINT|ENV|EXPOSE|FROM|HEALTHCHECK|LABEL|MAINTAINER|ONBUILD|RUN|SHELL|STOPSIGNAL|USER|VOLUME|WORKDIR)(?=\s)(?:\\.|[^\r\n\\])*(?:\\$(?:\s|#.*$)*(?![\s#])(?:\\.|[^\r\n\\])*)*/im,
        lookbehind: !0,
        greedy: !0,
        inside: {
          options: {
            pattern: o(`(^(?:ONBUILD<SP>)?\\w+<SP>)<OPT>(?:<SP><OPT>)*`, `i`),
            lookbehind: !0,
            greedy: !0,
            inside: {
              property: { pattern: /(^|\s)--[\w-]+/, lookbehind: !0 },
              string: [
                i,
                { pattern: /(=)(?!["'])(?:[^\s\\]|\\.)+/, lookbehind: !0 },
              ],
              operator: /\\$/m,
              punctuation: /=/,
            },
          },
          keyword: [
            {
              pattern: o(
                `(^(?:ONBUILD<SP>)?HEALTHCHECK<SP>(?:<OPT><SP>)*)(?:CMD|NONE)\\b`,
                `i`,
              ),
              lookbehind: !0,
              greedy: !0,
            },
            {
              pattern: o(
                `(^(?:ONBUILD<SP>)?FROM<SP>(?:<OPT><SP>)*(?!--)[^ \\t\\\\]+<SP>)AS`,
                `i`,
              ),
              lookbehind: !0,
              greedy: !0,
            },
            {
              pattern: o(`(^ONBUILD<SP>)\\w+`, `i`),
              lookbehind: !0,
              greedy: !0,
            },
            { pattern: /^\w+/, greedy: !0 },
          ],
          comment: a,
          string: i,
          variable: /\$(?:\w+|\{[^{}"'\\]*\})/,
          operator: /\\$/m,
        },
      },
      comment: a,
    }),
      (e.languages.dockerfile = e.languages.docker));
  })(e);
}
function Jn() {
  return (Jn = e(() => {
    ((qn.displayName = `docker`), (qn.aliases = [`dockerfile`]));
  }))();
}
var Yn;
function Xn() {
  return (Xn = e(() => {
    (Jn(), (Yn = qn));
  }))();
}
function Zn(e) {
  (e.register(U),
    (e.languages.go = e.languages.extend(`clike`, {
      string: {
        pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"|`[^`]*`/,
        lookbehind: !0,
        greedy: !0,
      },
      keyword:
        /\b(?:break|case|chan|const|continue|default|defer|else|fallthrough|for|func|go(?:to)?|if|import|interface|map|package|range|return|select|struct|switch|type|var)\b/,
      boolean: /\b(?:_|false|iota|nil|true)\b/,
      number: [
        /\b0(?:b[01_]+|o[0-7_]+)i?\b/i,
        /\b0x(?:[a-f\d_]+(?:\.[a-f\d_]*)?|\.[a-f\d_]+)(?:p[+-]?\d+(?:_\d+)*)?i?(?!\w)/i,
        /(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?[\d_]+)?i?(?!\w)/i,
      ],
      operator:
        /[*\/%^!=]=?|\+[=+]?|-[=-]?|\|[=|]?|&(?:=|&|\^=?)?|>(?:>=?|=)?|<(?:<=?|=|-)?|:=|\.\.\./,
      builtin:
        /\b(?:append|bool|byte|cap|close|complex|complex(?:64|128)|copy|delete|error|float(?:32|64)|u?int(?:8|16|32|64)?|imag|len|make|new|panic|print(?:ln)?|real|recover|rune|string|uintptr)\b/,
    })),
    e.languages.insertBefore(`go`, `string`, {
      char: { pattern: /'(?:\\.|[^'\\\r\n]){0,10}'/, greedy: !0 },
    }),
    delete e.languages.go[`class-name`]);
}
function Qn() {
  return (Qn = e(() => {
    (W(), (Zn.displayName = `go`), (Zn.aliases = []));
  }))();
}
var $n;
function er() {
  return (er = e(() => {
    (Qn(), ($n = Zn));
  }))();
}
function tr(e) {
  (e.register(U),
    (function (e) {
      var t =
          /\b(?:abstract|assert|boolean|break|byte|case|catch|char|class|const|continue|default|do|double|else|enum|exports|extends|final|finally|float|for|goto|if|implements|import|instanceof|int|interface|long|module|native|new|non-sealed|null|open|opens|package|permits|private|protected|provides|public|record(?!\s*[(){}[\]<>=%~.:,;?+\-*/&|^])|requires|return|sealed|short|static|strictfp|super|switch|synchronized|this|throw|throws|to|transient|transitive|try|uses|var|void|volatile|while|with|yield)\b/,
        n = `(?:[a-z]\\w*\\s*\\.\\s*)*(?:[A-Z]\\w*\\s*\\.\\s*)*`,
        r = {
          pattern: RegExp(
            `(^|[^\\w.])` + n + `[A-Z](?:[\\d_A-Z]*[a-z]\\w*)?\\b`,
          ),
          lookbehind: !0,
          inside: {
            namespace: {
              pattern: /^[a-z]\w*(?:\s*\.\s*[a-z]\w*)*(?:\s*\.)?/,
              inside: { punctuation: /\./ },
            },
            punctuation: /\./,
          },
        };
      ((e.languages.java = e.languages.extend(`clike`, {
        string: {
          pattern: /(^|[^\\])"(?:\\.|[^"\\\r\n])*"/,
          lookbehind: !0,
          greedy: !0,
        },
        "class-name": [
          r,
          {
            pattern: RegExp(
              `(^|[^\\w.])` +
                n +
                `[A-Z]\\w*(?=\\s+\\w+\\s*[;,=()]|\\s*(?:\\[[\\s,]*\\]\\s*)?::\\s*new\\b)`,
            ),
            lookbehind: !0,
            inside: r.inside,
          },
          {
            pattern: RegExp(
              `(\\b(?:class|enum|extends|implements|instanceof|interface|new|record|throws)\\s+)` +
                n +
                `[A-Z]\\w*\\b`,
            ),
            lookbehind: !0,
            inside: r.inside,
          },
        ],
        keyword: t,
        function: [
          e.languages.clike.function,
          { pattern: /(::\s*)[a-z_]\w*/, lookbehind: !0 },
        ],
        number:
          /\b0b[01][01_]*L?\b|\b0x(?:\.[\da-f_p+-]+|[\da-f_]+(?:\.[\da-f_p+-]+)?)\b|(?:\b\d[\d_]*(?:\.[\d_]*)?|\B\.\d[\d_]*)(?:e[+-]?\d[\d_]*)?[dfl]?/i,
        operator: {
          pattern:
            /(^|[^.])(?:<<=?|>>>?=?|->|--|\+\+|&&|\|\||::|[?:~]|[-+*/%&|^!=<>]=?)/m,
          lookbehind: !0,
        },
        constant: /\b[A-Z][A-Z_\d]+\b/,
      })),
        e.languages.insertBefore(`java`, `string`, {
          "triple-quoted-string": {
            pattern: /"""[ \t]*[\r\n](?:(?:"|"")?(?:\\.|[^"\\]))*"""/,
            greedy: !0,
            alias: `string`,
          },
          char: { pattern: /'(?:\\.|[^'\\\r\n]){1,6}'/, greedy: !0 },
        }),
        e.languages.insertBefore(`java`, `class-name`, {
          annotation: {
            pattern: /(^|[^.])@\w+(?:\s*\.\s*\w+)*/,
            lookbehind: !0,
            alias: `punctuation`,
          },
          generics: {
            pattern:
              /<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&)|<(?:[\w\s,.?]|&(?!&))*>)*>)*>)*>/,
            inside: {
              "class-name": r,
              keyword: t,
              punctuation: /[<>(),.:]/,
              operator: /[?&|]/,
            },
          },
          import: [
            {
              pattern: RegExp(
                `(\\bimport\\s+)` + n + `(?:[A-Z]\\w*|\\*)(?=\\s*;)`,
              ),
              lookbehind: !0,
              inside: {
                namespace: r.inside.namespace,
                punctuation: /\./,
                operator: /\*/,
                "class-name": /\w+/,
              },
            },
            {
              pattern: RegExp(
                `(\\bimport\\s+static\\s+)` + n + `(?:\\w+|\\*)(?=\\s*;)`,
              ),
              lookbehind: !0,
              alias: `static`,
              inside: {
                namespace: r.inside.namespace,
                static: /\b\w+$/,
                punctuation: /\./,
                operator: /\*/,
                "class-name": /\w+/,
              },
            },
          ],
          namespace: {
            pattern: RegExp(
              `(\\b(?:exports|import(?:\\s+static)?|module|open|opens|package|provides|requires|to|transitive|uses|with)\\s+)(?!<keyword>)[a-z]\\w*(?:\\.[a-z]\\w*)*\\.?`.replace(
                /<keyword>/g,
                function () {
                  return t.source;
                },
              ),
            ),
            lookbehind: !0,
            inside: { punctuation: /\./ },
          },
        }));
    })(e));
}
function nr() {
  return (nr = e(() => {
    (W(), (tr.displayName = `java`), (tr.aliases = []));
  }))();
}
var rr;
function ir() {
  return (ir = e(() => {
    (nr(), (rr = tr));
  }))();
}
function G(e) {
  (e.register(U),
    (e.languages.javascript = e.languages.extend(`clike`, {
      "class-name": [
        e.languages.clike[`class-name`],
        {
          pattern:
            /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$A-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\.(?:constructor|prototype))/,
          lookbehind: !0,
        },
      ],
      keyword: [
        { pattern: /((?:^|\})\s*)catch\b/, lookbehind: !0 },
        {
          pattern:
            /(^|[^.]|\.\.\.\s*)\b(?:as|assert(?=\s*\{)|async(?=\s*(?:function\b|\(|[$\w\xA0-\uFFFF]|$))|await|break|case|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally(?=\s*(?:\{|$))|for|from(?=\s*(?:['"]|$))|function|(?:get|set)(?=\s*(?:[#\[$\w\xA0-\uFFFF]|$))|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)\b/,
          lookbehind: !0,
        },
      ],
      function:
        /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*(?:\.\s*(?:apply|bind|call)\s*)?\()/,
      number: {
        pattern: RegExp(
          `(^|[^\\w$])(?:NaN|Infinity|0[bB][01]+(?:_[01]+)*n?|0[oO][0-7]+(?:_[0-7]+)*n?|0[xX][\\dA-Fa-f]+(?:_[\\dA-Fa-f]+)*n?|\\d+(?:_\\d+)*n|(?:\\d+(?:_\\d+)*(?:\\.(?:\\d+(?:_\\d+)*)?)?|\\.\\d+(?:_\\d+)*)(?:[Ee][+-]?\\d+(?:_\\d+)*)?)(?![\\w$])`,
        ),
        lookbehind: !0,
      },
      operator:
        /--|\+\+|\*\*=?|=>|&&=?|\|\|=?|[!=]==|<<=?|>>>?=?|[-+*/%&|^!=<>]=?|\.{3}|\?\?=?|\?\.?|[~:]/,
    })),
    (e.languages.javascript[`class-name`][0].pattern =
      /(\b(?:class|extends|implements|instanceof|interface|new)\s+)[\w.\\]+/),
    e.languages.insertBefore(`javascript`, `keyword`, {
      regex: {
        pattern: RegExp(
          `((?:^|[^$\\w\\xA0-\\uFFFF."'\\])\\s]|\\b(?:return|yield))\\s*)\\/(?:(?:\\[(?:[^\\]\\\\\\r\\n]|\\\\.)*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}|(?:\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.|\\[(?:[^[\\]\\\\\\r\\n]|\\\\.)*\\])*\\])*\\]|\\\\.|[^/\\\\\\[\\r\\n])+\\/[dgimyus]{0,7}v[dgimyus]{0,7})(?=(?:\\s|\\/\\*(?:[^*]|\\*(?!\\/))*\\*\\/)*(?:$|[\\r\\n,.;:})\\]]|\\/\\/))`,
        ),
        lookbehind: !0,
        greedy: !0,
        inside: {
          "regex-source": {
            pattern: /^(\/)[\s\S]+(?=\/[a-z]*$)/,
            lookbehind: !0,
            alias: `language-regex`,
            inside: e.languages.regex,
          },
          "regex-delimiter": /^\/|\/$/,
          "regex-flags": /^[a-z]+$/,
        },
      },
      "function-variable": {
        pattern:
          /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*[=:]\s*(?:async\s*)?(?:\bfunction\b|(?:\((?:[^()]|\([^()]*\))*\)|(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)\s*=>))/,
        alias: `function`,
      },
      parameter: [
        {
          pattern:
            /(function(?:\s+(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*)?\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\))/,
          lookbehind: !0,
          inside: e.languages.javascript,
        },
        {
          pattern:
            /(^|[^$\w\xA0-\uFFFF])(?!\s)[_$a-z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*=>)/i,
          lookbehind: !0,
          inside: e.languages.javascript,
        },
        {
          pattern:
            /(\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*=>)/,
          lookbehind: !0,
          inside: e.languages.javascript,
        },
        {
          pattern:
            /((?:\b|\s|^)(?!(?:as|async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|enum|export|extends|finally|for|from|function|get|if|implements|import|in|instanceof|interface|let|new|null|of|package|private|protected|public|return|set|static|super|switch|this|throw|try|typeof|undefined|var|void|while|with|yield)(?![$\w\xA0-\uFFFF]))(?:(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*)\(\s*|\]\s*\(\s*)(?!\s)(?:[^()\s]|\s+(?![\s)])|\([^()]*\))+(?=\s*\)\s*\{)/,
          lookbehind: !0,
          inside: e.languages.javascript,
        },
      ],
      constant: /\b[A-Z](?:[A-Z_]|\dx?)*\b/,
    }),
    e.languages.insertBefore(`javascript`, `string`, {
      hashbang: { pattern: /^#!.*/, greedy: !0, alias: `comment` },
      "template-string": {
        pattern:
          /`(?:\\[\s\S]|\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}|(?!\$\{)[^\\`])*`/,
        greedy: !0,
        inside: {
          "template-punctuation": { pattern: /^`|`$/, alias: `string` },
          interpolation: {
            pattern:
              /((?:^|[^\\])(?:\\{2})*)\$\{(?:[^{}]|\{(?:[^{}]|\{[^}]*\})*\})+\}/,
            lookbehind: !0,
            inside: {
              "interpolation-punctuation": {
                pattern: /^\$\{|\}$/,
                alias: `punctuation`,
              },
              rest: e.languages.javascript,
            },
          },
          string: /[\s\S]+/,
        },
      },
      "string-property": {
        pattern:
          /((?:^|[,{])[ \t]*)(["'])(?:\\(?:\r\n|[\s\S])|(?!\2)[^\\\r\n])*\2(?=\s*:)/m,
        lookbehind: !0,
        greedy: !0,
        alias: `property`,
      },
    }),
    e.languages.insertBefore(`javascript`, `operator`, {
      "literal-property": {
        pattern:
          /((?:^|[,{])[ \t]*)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?=\s*:)/m,
        lookbehind: !0,
        alias: `property`,
      },
    }),
    e.languages.markup &&
      (e.languages.markup.tag.addInlined(`script`, `javascript`),
      e.languages.markup.tag.addAttribute(
        `on(?:abort|blur|change|click|composition(?:end|start|update)|dblclick|error|focus(?:in|out)?|key(?:down|up)|load|mouse(?:down|enter|leave|move|out|over|up)|reset|resize|scroll|select|slotchange|submit|unload|wheel)`,
        `javascript`,
      )),
    (e.languages.js = e.languages.javascript));
}
function ar() {
  return (ar = e(() => {
    (W(), (G.displayName = `javascript`), (G.aliases = [`js`]));
  }))();
}
var or;
function sr() {
  return (sr = e(() => {
    (ar(), (or = G));
  }))();
}
function cr(e) {
  ((e.languages.json = {
    property: {
      pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?=\s*:)/,
      lookbehind: !0,
      greedy: !0,
    },
    string: {
      pattern: /(^|[^\\])"(?:\\.|[^\\"\r\n])*"(?!\s*:)/,
      lookbehind: !0,
      greedy: !0,
    },
    comment: { pattern: /\/\/.*|\/\*[\s\S]*?(?:\*\/|$)/, greedy: !0 },
    number: /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i,
    punctuation: /[{}[\],]/,
    operator: /:/,
    boolean: /\b(?:false|true)\b/,
    null: { pattern: /\bnull\b/, alias: `keyword` },
  }),
    (e.languages.webmanifest = e.languages.json));
}
function lr() {
  return (lr = e(() => {
    ((cr.displayName = `json`), (cr.aliases = [`webmanifest`]));
  }))();
}
var ur;
function dr() {
  return (dr = e(() => {
    (lr(), (ur = cr));
  }))();
}
function K(e) {
  ((e.languages.markup = {
    comment: { pattern: /<!--(?:(?!<!--)[\s\S])*?-->/, greedy: !0 },
    prolog: { pattern: /<\?[\s\S]+?\?>/, greedy: !0 },
    doctype: {
      pattern:
        /<!DOCTYPE(?:[^>"'[\]]|"[^"]*"|'[^']*')+(?:\[(?:[^<"'\]]|"[^"]*"|'[^']*'|<(?!!--)|<!--(?:[^-]|-(?!->))*-->)*\]\s*)?>/i,
      greedy: !0,
      inside: {
        "internal-subset": {
          pattern: /(^[^\[]*\[)[\s\S]+(?=\]>$)/,
          lookbehind: !0,
          greedy: !0,
          inside: null,
        },
        string: { pattern: /"[^"]*"|'[^']*'/, greedy: !0 },
        punctuation: /^<!|>$|[[\]]/,
        "doctype-tag": /^DOCTYPE/i,
        name: /[^\s<>'"]+/,
      },
    },
    cdata: { pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i, greedy: !0 },
    tag: {
      pattern:
        /<\/?(?!\d)[^\s>\/=$<%]+(?:\s(?:\s*[^\s>\/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+(?=[\s>]))|(?=[\s/>])))+)?\s*\/?>/,
      greedy: !0,
      inside: {
        tag: {
          pattern: /^<\/?[^\s>\/]+/,
          inside: { punctuation: /^<\/?/, namespace: /^[^\s>\/:]+:/ },
        },
        "special-attr": [],
        "attr-value": {
          pattern: /=\s*(?:"[^"]*"|'[^']*'|[^\s'">=]+)/,
          inside: {
            punctuation: [
              { pattern: /^=/, alias: `attr-equals` },
              { pattern: /^(\s*)["']|["']$/, lookbehind: !0 },
            ],
          },
        },
        punctuation: /\/?>/,
        "attr-name": {
          pattern: /[^\s>\/]+/,
          inside: { namespace: /^[^\s>\/:]+:/ },
        },
      },
    },
    entity: [
      { pattern: /&[\da-z]{1,8};/i, alias: `named-entity` },
      /&#x?[\da-f]{1,8};/i,
    ],
  }),
    (e.languages.markup.tag.inside[`attr-value`].inside.entity =
      e.languages.markup.entity),
    (e.languages.markup.doctype.inside[`internal-subset`].inside =
      e.languages.markup),
    e.hooks.add(`wrap`, function (e) {
      e.type === `entity` &&
        (e.attributes.title = e.content.value.replace(/&amp;/, `&`));
    }),
    Object.defineProperty(e.languages.markup.tag, "addInlined", {
      value: function (t, n) {
        var r = {};
        ((r[`language-` + n] = {
          pattern: /(^<!\[CDATA\[)[\s\S]+?(?=\]\]>$)/i,
          lookbehind: !0,
          inside: e.languages[n],
        }),
          (r.cdata = /^<!\[CDATA\[|\]\]>$/i));
        var i = {
          "included-cdata": { pattern: /<!\[CDATA\[[\s\S]*?\]\]>/i, inside: r },
        };
        i[`language-` + n] = { pattern: /[\s\S]+/, inside: e.languages[n] };
        var a = {};
        ((a[t] = {
          pattern: RegExp(
            `(<__[^>]*>)(?:<!\\[CDATA\\[(?:[^\\]]|\\](?!\\]>))*\\]\\]>|(?!<!\\[CDATA\\[)[\\s\\S])*?(?=<\\/__>)`.replace(
              /__/g,
              function () {
                return t;
              },
            ),
            `i`,
          ),
          lookbehind: !0,
          greedy: !0,
          inside: i,
        }),
          e.languages.insertBefore(`markup`, `cdata`, a));
      },
    }),
    Object.defineProperty(e.languages.markup.tag, "addAttribute", {
      value: function (t, n) {
        e.languages.markup.tag.inside[`special-attr`].push({
          pattern: RegExp(
            `(^|["'\\s])(?:` +
              t +
              `)\\s*=\\s*(?:"[^"]*"|'[^']*'|[^\\s'">=]+(?=[\\s>]))`,
            `i`,
          ),
          lookbehind: !0,
          inside: {
            "attr-name": /^[^\s=]+/,
            "attr-value": {
              pattern: /=[\s\S]+/,
              inside: {
                value: {
                  pattern: /(^=\s*(["']|(?!["'])))\S[\s\S]*(?=\2$)/,
                  lookbehind: !0,
                  alias: [n, `language-` + n],
                  inside: e.languages[n],
                },
                punctuation: [{ pattern: /^=/, alias: `attr-equals` }, /"|'/],
              },
            },
          },
        });
      },
    }),
    (e.languages.html = e.languages.markup),
    (e.languages.mathml = e.languages.markup),
    (e.languages.svg = e.languages.markup),
    (e.languages.xml = e.languages.extend(`markup`, {})),
    (e.languages.ssml = e.languages.xml),
    (e.languages.atom = e.languages.xml),
    (e.languages.rss = e.languages.xml));
}
function q() {
  return (q = e(() => {
    ((K.displayName = `markup`),
      (K.aliases = [`atom`, `html`, `mathml`, `rss`, `ssml`, `svg`, `xml`]));
  }))();
}
function fr(e) {
  (e.register(G),
    e.register(K),
    (function (e) {
      var t = e.util.clone(e.languages.javascript),
        n = `(?:\\s|\\/\\/.*(?!.)|\\/\\*(?:[^*]|\\*(?!\\/))\\*\\/)`,
        r = `(?:\\{(?:\\{(?:\\{[^{}]*\\}|[^{}])*\\}|[^{}])*\\})`,
        i = `(?:\\{<S>*\\.{3}(?:[^{}]|<BRACES>)*\\})`;
      function a(e, t) {
        return (
          (e = e
            .replace(/<S>/g, function () {
              return n;
            })
            .replace(/<BRACES>/g, function () {
              return r;
            })
            .replace(/<SPREAD>/g, function () {
              return i;
            })),
          RegExp(e, t)
        );
      }
      ((i = a(i).source),
        (e.languages.jsx = e.languages.extend(`markup`, t)),
        (e.languages.jsx.tag.pattern = a(
          `<\\/?(?:[\\w.:-]+(?:<S>+(?:[\\w.:$-]+(?:=(?:"(?:\\\\[\\s\\S]|[^\\\\"])*"|'(?:\\\\[\\s\\S]|[^\\\\'])*'|[^\\s{'"/>=]+|<BRACES>))?|<SPREAD>))*<S>*\\/?)?>`,
        )),
        (e.languages.jsx.tag.inside.tag.pattern = /^<\/?[^\s>\/]*/),
        (e.languages.jsx.tag.inside[`attr-value`].pattern =
          /=(?!\{)(?:"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*'|[^\s'">]+)/),
        (e.languages.jsx.tag.inside.tag.inside[`class-name`] =
          /^[A-Z]\w*(?:\.[A-Z]\w*)*$/),
        (e.languages.jsx.tag.inside.comment = t.comment),
        e.languages.insertBefore(
          `inside`,
          `attr-name`,
          { spread: { pattern: a(`<SPREAD>`), inside: e.languages.jsx } },
          e.languages.jsx.tag,
        ),
        e.languages.insertBefore(
          `inside`,
          `special-attr`,
          {
            script: {
              pattern: a(`=<BRACES>`),
              alias: `language-javascript`,
              inside: {
                "script-punctuation": {
                  pattern: /^=(?=\{)/,
                  alias: `punctuation`,
                },
                rest: e.languages.jsx,
              },
            },
          },
          e.languages.jsx.tag,
        ));
      var o = function (e) {
          return e
            ? typeof e == `string`
              ? e
              : typeof e.content == `string`
                ? e.content
                : e.content.map(o).join(``)
            : ``;
        },
        s = function (t) {
          for (var n = [], r = 0; r < t.length; r++) {
            var i = t[r],
              a = !1;
            if (
              (typeof i != `string` &&
                (i.type === `tag` && i.content[0] && i.content[0].type === `tag`
                  ? i.content[0].content[0].content === `</`
                    ? n.length > 0 &&
                      n[n.length - 1].tagName === o(i.content[0].content[1]) &&
                      n.pop()
                    : i.content[i.content.length - 1].content === `/>` ||
                      n.push({
                        tagName: o(i.content[0].content[1]),
                        openedBraces: 0,
                      })
                  : n.length > 0 &&
                      i.type === `punctuation` &&
                      i.content === `{`
                    ? n[n.length - 1].openedBraces++
                    : n.length > 0 &&
                        n[n.length - 1].openedBraces > 0 &&
                        i.type === `punctuation` &&
                        i.content === `}`
                      ? n[n.length - 1].openedBraces--
                      : (a = !0)),
              (a || typeof i == `string`) &&
                n.length > 0 &&
                n[n.length - 1].openedBraces === 0)
            ) {
              var c = o(i);
              (r < t.length - 1 &&
                (typeof t[r + 1] == `string` ||
                  t[r + 1].type === `plain-text`) &&
                ((c += o(t[r + 1])), t.splice(r + 1, 1)),
                r > 0 &&
                  (typeof t[r - 1] == `string` ||
                    t[r - 1].type === `plain-text`) &&
                  ((c = o(t[r - 1]) + c), t.splice(r - 1, 1), r--),
                (t[r] = new e.Token(`plain-text`, c, null, c)));
            }
            i.content && typeof i.content != `string` && s(i.content);
          }
        };
      e.hooks.add(`after-tokenize`, function (e) {
        (e.language === `jsx` || e.language === `tsx`) && s(e.tokens);
      });
    })(e));
}
function pr() {
  return (pr = e(() => {
    (ar(), q(), (fr.displayName = `jsx`), (fr.aliases = []));
  }))();
}
var mr;
function hr() {
  return (hr = e(() => {
    (pr(), (mr = fr));
  }))();
}
function gr(e) {
  (e.register(U),
    (function (e) {
      ((e.languages.kotlin = e.languages.extend(`clike`, {
        keyword: {
          pattern:
            /(^|[^.])\b(?:abstract|actual|annotation|as|break|by|catch|class|companion|const|constructor|continue|crossinline|data|do|dynamic|else|enum|expect|external|final|finally|for|fun|get|if|import|in|infix|init|inline|inner|interface|internal|is|lateinit|noinline|null|object|open|operator|out|override|package|private|protected|public|reified|return|sealed|set|super|suspend|tailrec|this|throw|to|try|typealias|val|var|vararg|when|where|while)\b/,
          lookbehind: !0,
        },
        function: [
          { pattern: /(?:`[^\r\n`]+`|\b\w+)(?=\s*\()/, greedy: !0 },
          {
            pattern: /(\.)(?:`[^\r\n`]+`|\w+)(?=\s*\{)/,
            lookbehind: !0,
            greedy: !0,
          },
        ],
        number:
          /\b(?:0[xX][\da-fA-F]+(?:_[\da-fA-F]+)*|0[bB][01]+(?:_[01]+)*|\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?[fFL]?)\b/,
        operator:
          /\+[+=]?|-[-=>]?|==?=?|!(?:!|==?)?|[\/*%<>]=?|[?:]:?|\.\.|&&|\|\||\b(?:and|inv|or|shl|shr|ushr|xor)\b/,
      })),
        delete e.languages.kotlin[`class-name`]);
      var t = {
        "interpolation-punctuation": {
          pattern: /^\$\{?|\}$/,
          alias: `punctuation`,
        },
        expression: { pattern: /[\s\S]+/, inside: e.languages.kotlin },
      };
      (e.languages.insertBefore(`kotlin`, `string`, {
        "string-literal": [
          {
            pattern: /"""(?:[^$]|\$(?:(?!\{)|\{[^{}]*\}))*?"""/,
            alias: `multiline`,
            inside: {
              interpolation: {
                pattern: /\$(?:[a-z_]\w*|\{[^{}]*\})/i,
                inside: t,
              },
              string: /[\s\S]+/,
            },
          },
          {
            pattern: /"(?:[^"\\\r\n$]|\\.|\$(?:(?!\{)|\{[^{}]*\}))*"/,
            alias: `singleline`,
            inside: {
              interpolation: {
                pattern: /((?:^|[^\\])(?:\\{2})*)\$(?:[a-z_]\w*|\{[^{}]*\})/i,
                lookbehind: !0,
                inside: t,
              },
              string: /[\s\S]+/,
            },
          },
        ],
        char: {
          pattern: /'(?:[^'\\\r\n]|\\(?:.|u[a-fA-F0-9]{0,4}))'/,
          greedy: !0,
        },
      }),
        delete e.languages.kotlin.string,
        e.languages.insertBefore(`kotlin`, `keyword`, {
          annotation: {
            pattern: /\B@(?:\w+:)?(?:[A-Z]\w*|\[[^\]]+\])/,
            alias: `builtin`,
          },
        }),
        e.languages.insertBefore(`kotlin`, `function`, {
          label: { pattern: /\b\w+@|@\w+\b/, alias: `symbol` },
        }),
        (e.languages.kt = e.languages.kotlin),
        (e.languages.kts = e.languages.kotlin));
    })(e));
}
function _r() {
  return (_r = e(() => {
    (W(), (gr.displayName = `kotlin`), (gr.aliases = [`kt`, `kts`]));
  }))();
}
var vr;
function yr() {
  return (yr = e(() => {
    (_r(), (vr = gr));
  }))();
}
function br(e) {
  (e.register(K),
    (function (e) {
      function t(e) {
        return (
          (e = e.replace(/<inner>/g, function () {
            return `(?:\\\\.|[^\\\\\\n\\r]|(?:\\n|\\r\\n?)(?![\\r\\n]))`;
          })),
          RegExp(`((?:^|[^\\\\])(?:\\\\{2})*)(?:` + e + `)`)
        );
      }
      var n =
          "(?:\\\\.|``(?:[^`\\r\\n]|`(?!`))+``|`[^`\\r\\n]+`|[^\\\\|\\r\\n`])+",
        r = `\\|?__(?:\\|__)+\\|?(?:(?:\\n|\\r\\n?)|(?![\\s\\S]))`.replace(
          /__/g,
          function () {
            return n;
          },
        ),
        i = `\\|?[ \\t]*:?-{3,}:?[ \\t]*(?:\\|[ \\t]*:?-{3,}:?[ \\t]*)+\\|?(?:\\n|\\r\\n?)`;
      ((e.languages.markdown = e.languages.extend(`markup`, {})),
        e.languages.insertBefore(`markdown`, `prolog`, {
          "front-matter-block": {
            pattern: /(^(?:\s*[\r\n])?)---(?!.)[\s\S]*?[\r\n]---(?!.)/,
            lookbehind: !0,
            greedy: !0,
            inside: {
              punctuation: /^---|---$/,
              "front-matter": {
                pattern: /\S+(?:\s+\S+)*/,
                alias: [`yaml`, `language-yaml`],
                inside: e.languages.yaml,
              },
            },
          },
          blockquote: { pattern: /^>(?:[\t ]*>)*/m, alias: `punctuation` },
          table: {
            pattern: RegExp(`^` + r + i + `(?:` + r + `)*`, `m`),
            inside: {
              "table-data-rows": {
                pattern: RegExp(`^(` + r + i + `)(?:` + r + `)*$`),
                lookbehind: !0,
                inside: {
                  "table-data": {
                    pattern: RegExp(n),
                    inside: e.languages.markdown,
                  },
                  punctuation: /\|/,
                },
              },
              "table-line": {
                pattern: RegExp(`^(` + r + `)` + i + `$`),
                lookbehind: !0,
                inside: { punctuation: /\||:?-{3,}:?/ },
              },
              "table-header-row": {
                pattern: RegExp(`^` + r + `$`),
                inside: {
                  "table-header": {
                    pattern: RegExp(n),
                    alias: `important`,
                    inside: e.languages.markdown,
                  },
                  punctuation: /\|/,
                },
              },
            },
          },
          code: [
            {
              pattern:
                /((?:^|\n)[ \t]*\n|(?:^|\r\n?)[ \t]*\r\n?)(?: {4}|\t).+(?:(?:\n|\r\n?)(?: {4}|\t).+)*/,
              lookbehind: !0,
              alias: `keyword`,
            },
            {
              pattern: /^```[\s\S]*?^```$/m,
              greedy: !0,
              inside: {
                "code-block": {
                  pattern: /^(```.*(?:\n|\r\n?))[\s\S]+?(?=(?:\n|\r\n?)^```$)/m,
                  lookbehind: !0,
                },
                "code-language": { pattern: /^(```).+/, lookbehind: !0 },
                punctuation: /```/,
              },
            },
          ],
          title: [
            {
              pattern: /\S.*(?:\n|\r\n?)(?:==+|--+)(?=[ \t]*$)/m,
              alias: `important`,
              inside: { punctuation: /==+$|--+$/ },
            },
            {
              pattern: /(^\s*)#.+/m,
              lookbehind: !0,
              alias: `important`,
              inside: { punctuation: /^#+|#+$/ },
            },
          ],
          hr: {
            pattern: /(^\s*)([*-])(?:[\t ]*\2){2,}(?=\s*$)/m,
            lookbehind: !0,
            alias: `punctuation`,
          },
          list: {
            pattern: /(^\s*)(?:[*+-]|\d+\.)(?=[\t ].)/m,
            lookbehind: !0,
            alias: `punctuation`,
          },
          "url-reference": {
            pattern:
              /!?\[[^\]]+\]:[\t ]+(?:\S+|<(?:\\.|[^>\\])+>)(?:[\t ]+(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\)))?/,
            inside: {
              variable: { pattern: /^(!?\[)[^\]]+/, lookbehind: !0 },
              string:
                /(?:"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\((?:\\.|[^)\\])*\))$/,
              punctuation: /^[\[\]!:]|[<>]/,
            },
            alias: `url`,
          },
          bold: {
            pattern: t(
              `\\b__(?:(?!_)<inner>|_(?:(?!_)<inner>)+_)+__\\b|\\*\\*(?:(?!\\*)<inner>|\\*(?:(?!\\*)<inner>)+\\*)+\\*\\*`,
            ),
            lookbehind: !0,
            greedy: !0,
            inside: {
              content: {
                pattern: /(^..)[\s\S]+(?=..$)/,
                lookbehind: !0,
                inside: {},
              },
              punctuation: /\*\*|__/,
            },
          },
          italic: {
            pattern: t(
              `\\b_(?:(?!_)<inner>|__(?:(?!_)<inner>)+__)+_\\b|\\*(?:(?!\\*)<inner>|\\*\\*(?:(?!\\*)<inner>)+\\*\\*)+\\*`,
            ),
            lookbehind: !0,
            greedy: !0,
            inside: {
              content: {
                pattern: /(^.)[\s\S]+(?=.$)/,
                lookbehind: !0,
                inside: {},
              },
              punctuation: /[*_]/,
            },
          },
          strike: {
            pattern: t(`(~~?)(?:(?!~)<inner>)+\\2`),
            lookbehind: !0,
            greedy: !0,
            inside: {
              content: {
                pattern: /(^~~?)[\s\S]+(?=\1$)/,
                lookbehind: !0,
                inside: {},
              },
              punctuation: /~~?/,
            },
          },
          "code-snippet": {
            pattern:
              /(^|[^\\`])(?:``[^`\r\n]+(?:`[^`\r\n]+)*``(?!`)|`[^`\r\n]+`(?!`))/,
            lookbehind: !0,
            greedy: !0,
            alias: [`code`, `keyword`],
          },
          url: {
            pattern: t(
              `!?\\[(?:(?!\\])<inner>)+\\](?:\\([^\\s)]+(?:[\\t ]+"(?:\\\\.|[^"\\\\])*")?\\)|[ \\t]?\\[(?:(?!\\])<inner>)+\\])`,
            ),
            lookbehind: !0,
            greedy: !0,
            inside: {
              operator: /^!/,
              content: {
                pattern: /(^\[)[^\]]+(?=\])/,
                lookbehind: !0,
                inside: {},
              },
              variable: {
                pattern: /(^\][ \t]?\[)[^\]]+(?=\]$)/,
                lookbehind: !0,
              },
              url: { pattern: /(^\]\()[^\s)]+/, lookbehind: !0 },
              string: {
                pattern: /(^[ \t]+)"(?:\\.|[^"\\])*"(?=\)$)/,
                lookbehind: !0,
              },
            },
          },
        }),
        [`url`, `bold`, `italic`, `strike`].forEach(function (t) {
          [`url`, `bold`, `italic`, `strike`, `code-snippet`].forEach(
            function (n) {
              t !== n &&
                (e.languages.markdown[t].inside.content.inside[n] =
                  e.languages.markdown[n]);
            },
          );
        }),
        e.hooks.add(`after-tokenize`, function (e) {
          if (e.language !== `markdown` && e.language !== `md`) return;
          function t(e) {
            if (e && typeof e != `string`)
              for (var n = 0, r = e.length; n < r; n++) {
                var i = e[n];
                if (i.type !== `code`) {
                  t(i.content);
                  continue;
                }
                var a = i.content[1],
                  o = i.content[3];
                if (
                  a &&
                  o &&
                  a.type === `code-language` &&
                  o.type === `code-block` &&
                  typeof a.content == `string`
                ) {
                  var s = a.content
                    .replace(/\b#/g, `sharp`)
                    .replace(/\b\+\+/g, `pp`);
                  s = (/[a-z][\w-]*/i.exec(s) || [``])[0].toLowerCase();
                  var c = `language-` + s;
                  o.alias
                    ? typeof o.alias == `string`
                      ? (o.alias = [o.alias, c])
                      : o.alias.push(c)
                    : (o.alias = [c]);
                }
              }
          }
          t(e.tokens);
        }),
        e.hooks.add(`wrap`, function (t) {
          if (t.type === `code-block`) {
            for (var n = ``, r = 0, i = t.classes.length; r < i; r++) {
              var a = t.classes[r],
                o = /language-(.+)/.exec(a);
              if (o) {
                n = o[1];
                break;
              }
            }
            var s = e.languages[n];
            if (s) t.content = e.highlight(t.content.value, s, n);
            else if (n && n !== `none` && e.plugins.autoloader) {
              var c =
                `md-` +
                new Date().valueOf() +
                `-` +
                Math.floor(Math.random() * 0x2386f26fc10000);
              ((t.attributes.id = c),
                e.plugins.autoloader.loadLanguages(n, function () {
                  var t = document.getElementById(c);
                  t &&
                    (t.innerHTML = e.highlight(
                      t.textContent,
                      e.languages[n],
                      n,
                    ));
                }));
            }
          }
        }),
        RegExp(e.languages.markup.tag.pattern.source, `gi`),
        String.fromCodePoint || String.fromCharCode,
        (e.languages.md = e.languages.markdown));
    })(e));
}
function xr() {
  return (xr = e(() => {
    (q(), (br.displayName = `markdown`), (br.aliases = [`md`]));
  }))();
}
var Sr;
function Cr() {
  return (Cr = e(() => {
    (xr(), (Sr = br));
  }))();
}
var wr;
function Tr() {
  return (Tr = e(() => {
    (q(), (wr = K));
  }))();
}
function Er(e) {
  (e.register(K),
    (function (e) {
      function t(e, t) {
        return `___` + e.toUpperCase() + t + `___`;
      }
      Object.defineProperties((e.languages[`markup-templating`] = {}), {
        buildPlaceholders: {
          value: function (n, r, i, a) {
            if (n.language === r) {
              var o = (n.tokenStack = []);
              ((n.code = n.code.replace(i, function (e) {
                if (typeof a == `function` && !a(e)) return e;
                for (
                  var i = o.length, s;
                  n.code.indexOf((s = t(r, i))) !== -1;

                )
                  ++i;
                return ((o[i] = e), s);
              })),
                (n.grammar = e.languages.markup));
            }
          },
        },
        tokenizePlaceholders: {
          value: function (n, r) {
            if (n.language !== r || !n.tokenStack) return;
            n.grammar = e.languages[r];
            var i = 0,
              a = Object.keys(n.tokenStack);
            function o(s) {
              for (var c = 0; c < s.length && !(i >= a.length); c++) {
                var l = s[c];
                if (
                  typeof l == `string` ||
                  (l.content && typeof l.content == `string`)
                ) {
                  var u = a[i],
                    d = n.tokenStack[u],
                    f = typeof l == `string` ? l : l.content,
                    p = t(r, u),
                    m = f.indexOf(p);
                  if (m > -1) {
                    ++i;
                    var h = f.substring(0, m),
                      g = new e.Token(
                        r,
                        e.tokenize(d, n.grammar),
                        `language-` + r,
                        d,
                      ),
                      _ = f.substring(m + p.length),
                      v = [];
                    (h && v.push.apply(v, o([h])),
                      v.push(g),
                      _ && v.push.apply(v, o([_])),
                      typeof l == `string`
                        ? s.splice.apply(s, [c, 1].concat(v))
                        : (l.content = v));
                  }
                } else l.content && o(l.content);
              }
              return s;
            }
            o(n.tokens);
          },
        },
      });
    })(e));
}
function Dr() {
  return (Dr = e(() => {
    (q(), (Er.displayName = `markup-templating`), (Er.aliases = []));
  }))();
}
function Or(e) {
  (e.register(Er),
    (function (e) {
      var t = /\/\*[\s\S]*?\*\/|\/\/.*|#(?!\[).*/,
        n = [
          { pattern: /\b(?:false|true)\b/i, alias: `boolean` },
          {
            pattern: /(::\s*)\b[a-z_]\w*\b(?!\s*\()/i,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern: /(\b(?:case|const)\s+)\b[a-z_]\w*(?=\s*[;=])/i,
            greedy: !0,
            lookbehind: !0,
          },
          /\b(?:null)\b/i,
          /\b[A-Z_][A-Z0-9_]*\b(?!\s*\()/,
        ],
        r =
          /\b0b[01]+(?:_[01]+)*\b|\b0o[0-7]+(?:_[0-7]+)*\b|\b0x[\da-f]+(?:_[\da-f]+)*\b|(?:\b\d+(?:_\d+)*\.?(?:\d+(?:_\d+)*)?|\B\.\d+)(?:e[+-]?\d+)?/i,
        i =
          /<?=>|\?\?=?|\.{3}|\??->|[!=]=?=?|::|\*\*=?|--|\+\+|&&|\|\||<<|>>|[?~]|[/^|%*&<>.+-]=?/,
        a = /[{}\[\](),:;]/;
      e.languages.php = {
        delimiter: {
          pattern: /\?>$|^<\?(?:php(?=\s)|=)?/i,
          alias: `important`,
        },
        comment: t,
        variable: /\$+(?:\w+\b|(?=\{))/,
        package: {
          pattern:
            /(namespace\s+|use\s+(?:function\s+)?)(?:\\?\b[a-z_]\w*)+\b(?!\\)/i,
          lookbehind: !0,
          inside: { punctuation: /\\/ },
        },
        "class-name-definition": {
          pattern: /(\b(?:class|enum|interface|trait)\s+)\b[a-z_]\w*(?!\\)\b/i,
          lookbehind: !0,
          alias: `class-name`,
        },
        "function-definition": {
          pattern: /(\bfunction\s+)[a-z_]\w*(?=\s*\()/i,
          lookbehind: !0,
          alias: `function`,
        },
        keyword: [
          {
            pattern:
              /(\(\s*)\b(?:array|bool|boolean|float|int|integer|object|string)\b(?=\s*\))/i,
            alias: `type-casting`,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern:
              /([(,?]\s*)\b(?:array(?!\s*\()|bool|callable|(?:false|null)(?=\s*\|)|float|int|iterable|mixed|object|self|static|string)\b(?=\s*\$)/i,
            alias: `type-hint`,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern:
              /(\)\s*:\s*(?:\?\s*)?)\b(?:array(?!\s*\()|bool|callable|(?:false|null)(?=\s*\|)|float|int|iterable|mixed|never|object|self|static|string|void)\b/i,
            alias: `return-type`,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern:
              /\b(?:array(?!\s*\()|bool|float|int|iterable|mixed|object|string|void)\b/i,
            alias: `type-declaration`,
            greedy: !0,
          },
          {
            pattern: /(\|\s*)(?:false|null)\b|\b(?:false|null)(?=\s*\|)/i,
            alias: `type-declaration`,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern: /\b(?:parent|self|static)(?=\s*::)/i,
            alias: `static-context`,
            greedy: !0,
          },
          { pattern: /(\byield\s+)from\b/i, lookbehind: !0 },
          /\bclass\b/i,
          {
            pattern:
              /((?:^|[^\s>:]|(?:^|[^-])>|(?:^|[^:]):)\s*)\b(?:abstract|and|array|as|break|callable|case|catch|clone|const|continue|declare|default|die|do|echo|else|elseif|empty|enddeclare|endfor|endforeach|endif|endswitch|endwhile|enum|eval|exit|extends|final|finally|fn|for|foreach|function|global|goto|if|implements|include|include_once|instanceof|insteadof|interface|isset|list|match|namespace|never|new|or|parent|print|private|protected|public|readonly|require|require_once|return|self|static|switch|throw|trait|try|unset|use|var|while|xor|yield|__halt_compiler)\b/i,
            lookbehind: !0,
          },
        ],
        "argument-name": {
          pattern: /([(,]\s*)\b[a-z_]\w*(?=\s*:(?!:))/i,
          lookbehind: !0,
        },
        "class-name": [
          {
            pattern:
              /(\b(?:extends|implements|instanceof|new(?!\s+self|\s+static))\s+|\bcatch\s*\()\b[a-z_]\w*(?!\\)\b/i,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern: /(\|\s*)\b[a-z_]\w*(?!\\)\b/i,
            greedy: !0,
            lookbehind: !0,
          },
          { pattern: /\b[a-z_]\w*(?!\\)\b(?=\s*\|)/i, greedy: !0 },
          {
            pattern: /(\|\s*)(?:\\?\b[a-z_]\w*)+\b/i,
            alias: `class-name-fully-qualified`,
            greedy: !0,
            lookbehind: !0,
            inside: { punctuation: /\\/ },
          },
          {
            pattern: /(?:\\?\b[a-z_]\w*)+\b(?=\s*\|)/i,
            alias: `class-name-fully-qualified`,
            greedy: !0,
            inside: { punctuation: /\\/ },
          },
          {
            pattern:
              /(\b(?:extends|implements|instanceof|new(?!\s+self\b|\s+static\b))\s+|\bcatch\s*\()(?:\\?\b[a-z_]\w*)+\b(?!\\)/i,
            alias: `class-name-fully-qualified`,
            greedy: !0,
            lookbehind: !0,
            inside: { punctuation: /\\/ },
          },
          {
            pattern: /\b[a-z_]\w*(?=\s*\$)/i,
            alias: `type-declaration`,
            greedy: !0,
          },
          {
            pattern: /(?:\\?\b[a-z_]\w*)+(?=\s*\$)/i,
            alias: [`class-name-fully-qualified`, `type-declaration`],
            greedy: !0,
            inside: { punctuation: /\\/ },
          },
          {
            pattern: /\b[a-z_]\w*(?=\s*::)/i,
            alias: `static-context`,
            greedy: !0,
          },
          {
            pattern: /(?:\\?\b[a-z_]\w*)+(?=\s*::)/i,
            alias: [`class-name-fully-qualified`, `static-context`],
            greedy: !0,
            inside: { punctuation: /\\/ },
          },
          {
            pattern: /([(,?]\s*)[a-z_]\w*(?=\s*\$)/i,
            alias: `type-hint`,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern: /([(,?]\s*)(?:\\?\b[a-z_]\w*)+(?=\s*\$)/i,
            alias: [`class-name-fully-qualified`, `type-hint`],
            greedy: !0,
            lookbehind: !0,
            inside: { punctuation: /\\/ },
          },
          {
            pattern: /(\)\s*:\s*(?:\?\s*)?)\b[a-z_]\w*(?!\\)\b/i,
            alias: `return-type`,
            greedy: !0,
            lookbehind: !0,
          },
          {
            pattern: /(\)\s*:\s*(?:\?\s*)?)(?:\\?\b[a-z_]\w*)+\b(?!\\)/i,
            alias: [`class-name-fully-qualified`, `return-type`],
            greedy: !0,
            lookbehind: !0,
            inside: { punctuation: /\\/ },
          },
        ],
        constant: n,
        function: {
          pattern: /(^|[^\\\w])\\?[a-z_](?:[\w\\]*\w)?(?=\s*\()/i,
          lookbehind: !0,
          inside: { punctuation: /\\/ },
        },
        property: { pattern: /(->\s*)\w+/, lookbehind: !0 },
        number: r,
        operator: i,
        punctuation: a,
      };
      var o = {
          pattern:
            /\{\$(?:\{(?:\{[^{}]+\}|[^{}]+)\}|[^{}])+\}|(^|[^\\{])\$+(?:\w+(?:\[[^\r\n\[\]]+\]|->\w+)?)/,
          lookbehind: !0,
          inside: e.languages.php,
        },
        s = [
          {
            pattern: /<<<'([^']+)'[\r\n](?:.*[\r\n])*?\1;/,
            alias: `nowdoc-string`,
            greedy: !0,
            inside: {
              delimiter: {
                pattern: /^<<<'[^']+'|[a-z_]\w*;$/i,
                alias: `symbol`,
                inside: { punctuation: /^<<<'?|[';]$/ },
              },
            },
          },
          {
            pattern:
              /<<<(?:"([^"]+)"[\r\n](?:.*[\r\n])*?\1;|([a-z_]\w*)[\r\n](?:.*[\r\n])*?\2;)/i,
            alias: `heredoc-string`,
            greedy: !0,
            inside: {
              delimiter: {
                pattern: /^<<<(?:"[^"]+"|[a-z_]\w*)|[a-z_]\w*;$/i,
                alias: `symbol`,
                inside: { punctuation: /^<<<"?|[";]$/ },
              },
              interpolation: o,
            },
          },
          {
            pattern: /`(?:\\[\s\S]|[^\\`])*`/,
            alias: `backtick-quoted-string`,
            greedy: !0,
          },
          {
            pattern: /'(?:\\[\s\S]|[^\\'])*'/,
            alias: `single-quoted-string`,
            greedy: !0,
          },
          {
            pattern: /"(?:\\[\s\S]|[^\\"])*"/,
            alias: `double-quoted-string`,
            greedy: !0,
            inside: { interpolation: o },
          },
        ];
      (e.languages.insertBefore(`php`, `variable`, {
        string: s,
        attribute: {
          pattern:
            /#\[(?:[^"'\/#]|\/(?![*/])|\/\/.*$|#(?!\[).*$|\/\*(?:[^*]|\*(?!\/))*\*\/|"(?:\\[\s\S]|[^\\"])*"|'(?:\\[\s\S]|[^\\'])*')+\](?=\s*[a-z$#])/im,
          greedy: !0,
          inside: {
            "attribute-content": {
              pattern: /^(#\[)[\s\S]+(?=\]$)/,
              lookbehind: !0,
              inside: {
                comment: t,
                string: s,
                "attribute-class-name": [
                  {
                    pattern: /([^:]|^)\b[a-z_]\w*(?!\\)\b/i,
                    alias: `class-name`,
                    greedy: !0,
                    lookbehind: !0,
                  },
                  {
                    pattern: /([^:]|^)(?:\\?\b[a-z_]\w*)+/i,
                    alias: [`class-name`, `class-name-fully-qualified`],
                    greedy: !0,
                    lookbehind: !0,
                    inside: { punctuation: /\\/ },
                  },
                ],
                constant: n,
                number: r,
                operator: i,
                punctuation: a,
              },
            },
            delimiter: { pattern: /^#\[|\]$/, alias: `punctuation` },
          },
        },
      }),
        e.hooks.add(`before-tokenize`, function (t) {
          /<\?/.test(t.code) &&
            e.languages[`markup-templating`].buildPlaceholders(
              t,
              `php`,
              /<\?(?:[^"'/#]|\/(?![*/])|("|')(?:\\[\s\S]|(?!\1)[^\\])*\1|(?:\/\/|#(?!\[))(?:[^?\n\r]|\?(?!>))*(?=$|\?>|[\r\n])|#\[|\/\*(?:[^*]|\*(?!\/))*(?:\*\/|$))*?(?:\?>|$)/g,
            );
        }),
        e.hooks.add(`after-tokenize`, function (t) {
          e.languages[`markup-templating`].tokenizePlaceholders(t, `php`);
        }));
    })(e));
}
function kr() {
  return (kr = e(() => {
    (Dr(), (Or.displayName = `php`), (Or.aliases = []));
  }))();
}
var Ar;
function jr() {
  return (jr = e(() => {
    (kr(), (Ar = Or));
  }))();
}
function Mr(e) {
  ((e.languages.python = {
    comment: { pattern: /(^|[^\\])#.*/, lookbehind: !0, greedy: !0 },
    "string-interpolation": {
      pattern:
        /(?:f|fr|rf)(?:("""|''')[\s\S]*?\1|("|')(?:\\.|(?!\2)[^\\\r\n])*\2)/i,
      greedy: !0,
      inside: {
        interpolation: {
          pattern:
            /((?:^|[^{])(?:\{\{)*)\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}]|\{(?!\{)(?:[^{}])+\})+\})+\}/,
          lookbehind: !0,
          inside: {
            "format-spec": { pattern: /(:)[^:(){}]+(?=\}$)/, lookbehind: !0 },
            "conversion-option": {
              pattern: /![sra](?=[:}]$)/,
              alias: `punctuation`,
            },
            rest: null,
          },
        },
        string: /[\s\S]+/,
      },
    },
    "triple-quoted-string": {
      pattern: /(?:[rub]|br|rb)?("""|''')[\s\S]*?\1/i,
      greedy: !0,
      alias: `string`,
    },
    string: {
      pattern: /(?:[rub]|br|rb)?("|')(?:\\.|(?!\1)[^\\\r\n])*\1/i,
      greedy: !0,
    },
    function: {
      pattern: /((?:^|\s)def[ \t]+)[a-zA-Z_]\w*(?=\s*\()/g,
      lookbehind: !0,
    },
    "class-name": { pattern: /(\bclass\s+)\w+/i, lookbehind: !0 },
    decorator: {
      pattern: /(^[\t ]*)@\w+(?:\.\w+)*/m,
      lookbehind: !0,
      alias: [`annotation`, `punctuation`],
      inside: { punctuation: /\./ },
    },
    keyword:
      /\b(?:_(?=\s*:)|and|as|assert|async|await|break|case|class|continue|def|del|elif|else|except|exec|finally|for|from|global|if|import|in|is|lambda|match|nonlocal|not|or|pass|print|raise|return|try|while|with|yield)\b/,
    builtin:
      /\b(?:__import__|abs|all|any|apply|ascii|basestring|bin|bool|buffer|bytearray|bytes|callable|chr|classmethod|cmp|coerce|compile|complex|delattr|dict|dir|divmod|enumerate|eval|execfile|file|filter|float|format|frozenset|getattr|globals|hasattr|hash|help|hex|id|input|int|intern|isinstance|issubclass|iter|len|list|locals|long|map|max|memoryview|min|next|object|oct|open|ord|pow|property|range|raw_input|reduce|reload|repr|reversed|round|set|setattr|slice|sorted|staticmethod|str|sum|super|tuple|type|unichr|unicode|vars|xrange|zip)\b/,
    boolean: /\b(?:False|None|True)\b/,
    number:
      /\b0(?:b(?:_?[01])+|o(?:_?[0-7])+|x(?:_?[a-f0-9])+)\b|(?:\b\d+(?:_\d+)*(?:\.(?:\d+(?:_\d+)*)?)?|\B\.\d+(?:_\d+)*)(?:e[+-]?\d+(?:_\d+)*)?j?(?!\w)/i,
    operator: /[-+%=]=?|!=|:=|\*\*?=?|\/\/?=?|<[<=>]?|>[=>]?|[&|^~]/,
    punctuation: /[{}[\];(),.:]/,
  }),
    (e.languages.python[
      `string-interpolation`
    ].inside.interpolation.inside.rest = e.languages.python),
    (e.languages.py = e.languages.python));
}
function Nr() {
  return (Nr = e(() => {
    ((Mr.displayName = `python`), (Mr.aliases = [`py`]));
  }))();
}
var Pr;
function Fr() {
  return (Fr = e(() => {
    (Nr(), (Pr = Mr));
  }))();
}
function Ir(e) {
  (e.register(U),
    (function (e) {
      ((e.languages.ruby = e.languages.extend(`clike`, {
        comment: { pattern: /#.*|^=begin\s[\s\S]*?^=end/m, greedy: !0 },
        "class-name": {
          pattern:
            /(\b(?:class|module)\s+|\bcatch\s+\()[\w.\\]+|\b[A-Z_]\w*(?=\s*\.\s*new\b)/,
          lookbehind: !0,
          inside: { punctuation: /[.\\]/ },
        },
        keyword:
          /\b(?:BEGIN|END|alias|and|begin|break|case|class|def|define_method|defined|do|each|else|elsif|end|ensure|extend|for|if|in|include|module|new|next|nil|not|or|prepend|private|protected|public|raise|redo|require|rescue|retry|return|self|super|then|throw|undef|unless|until|when|while|yield)\b/,
        operator:
          /\.{2,3}|&\.|===|<?=>|[!=]?~|(?:&&|\|\||<<|>>|\*\*|[+\-*/%<>!^&|=])=?|[?:]/,
        punctuation: /[(){}[\].,;]/,
      })),
        e.languages.insertBefore(`ruby`, `operator`, {
          "double-colon": { pattern: /::/, alias: `punctuation` },
        }));
      var t = {
        pattern: /((?:^|[^\\])(?:\\{2})*)#\{(?:[^{}]|\{[^{}]*\})*\}/,
        lookbehind: !0,
        inside: {
          content: {
            pattern: /^(#\{)[\s\S]+(?=\}$)/,
            lookbehind: !0,
            inside: e.languages.ruby,
          },
          delimiter: { pattern: /^#\{|\}$/, alias: `punctuation` },
        },
      };
      delete e.languages.ruby.function;
      var n =
          `(?:` +
          [
            `([^a-zA-Z0-9\\s{(\\[<=])(?:(?!\\1)[^\\\\]|\\\\[\\s\\S])*\\1`,
            `\\((?:[^()\\\\]|\\\\[\\s\\S]|\\((?:[^()\\\\]|\\\\[\\s\\S])*\\))*\\)`,
            `\\{(?:[^{}\\\\]|\\\\[\\s\\S]|\\{(?:[^{}\\\\]|\\\\[\\s\\S])*\\})*\\}`,
            `\\[(?:[^\\[\\]\\\\]|\\\\[\\s\\S]|\\[(?:[^\\[\\]\\\\]|\\\\[\\s\\S])*\\])*\\]`,
            `<(?:[^<>\\\\]|\\\\[\\s\\S]|<(?:[^<>\\\\]|\\\\[\\s\\S])*>)*>`,
          ].join(`|`) +
          `)`,
        r = `(?:"(?:\\\\.|[^"\\\\\\r\\n])*"|(?:\\b[a-zA-Z_]\\w*|[^\\s\\0-\\x7F]+)[?!]?|\\$.)`;
      (e.languages.insertBefore(`ruby`, `keyword`, {
        "regex-literal": [
          {
            pattern: RegExp(`%r` + n + `[egimnosux]{0,6}`),
            greedy: !0,
            inside: { interpolation: t, regex: /[\s\S]+/ },
          },
          {
            pattern:
              /(^|[^/])\/(?!\/)(?:\[[^\r\n\]]+\]|\\.|[^[/\\\r\n])+\/[egimnosux]{0,6}(?=\s*(?:$|[\r\n,.;})#]))/,
            lookbehind: !0,
            greedy: !0,
            inside: { interpolation: t, regex: /[\s\S]+/ },
          },
        ],
        variable: /[@$]+[a-zA-Z_]\w*(?:[?!]|\b)/,
        symbol: [
          { pattern: RegExp(`(^|[^:]):` + r), lookbehind: !0, greedy: !0 },
          {
            pattern: RegExp(`([\\r\\n{(,][ \\t]*)` + r + `(?=:(?!:))`),
            lookbehind: !0,
            greedy: !0,
          },
        ],
        "method-definition": {
          pattern: /(\bdef\s+)\w+(?:\s*\.\s*\w+)?/,
          lookbehind: !0,
          inside: {
            function: /\b\w+$/,
            keyword: /^self\b/,
            "class-name": /^\w+/,
            punctuation: /\./,
          },
        },
      }),
        e.languages.insertBefore(`ruby`, `string`, {
          "string-literal": [
            {
              pattern: RegExp(`%[qQiIwWs]?` + n),
              greedy: !0,
              inside: { interpolation: t, string: /[\s\S]+/ },
            },
            {
              pattern:
                /("|')(?:#\{[^}]+\}|#(?!\{)|\\(?:\r\n|[\s\S])|(?!\1)[^\\#\r\n])*\1/,
              greedy: !0,
              inside: { interpolation: t, string: /[\s\S]+/ },
            },
            {
              pattern: /<<[-~]?([a-z_]\w*)[\r\n](?:.*[\r\n])*?[\t ]*\1/i,
              alias: `heredoc-string`,
              greedy: !0,
              inside: {
                delimiter: {
                  pattern: /^<<[-~]?[a-z_]\w*|\b[a-z_]\w*$/i,
                  inside: { symbol: /\b\w+/, punctuation: /^<<[-~]?/ },
                },
                interpolation: t,
                string: /[\s\S]+/,
              },
            },
            {
              pattern: /<<[-~]?'([a-z_]\w*)'[\r\n](?:.*[\r\n])*?[\t ]*\1/i,
              alias: `heredoc-string`,
              greedy: !0,
              inside: {
                delimiter: {
                  pattern: /^<<[-~]?'[a-z_]\w*'|\b[a-z_]\w*$/i,
                  inside: { symbol: /\b\w+/, punctuation: /^<<[-~]?'|'$/ },
                },
                string: /[\s\S]+/,
              },
            },
          ],
          "command-literal": [
            {
              pattern: RegExp(`%x` + n),
              greedy: !0,
              inside: {
                interpolation: t,
                command: { pattern: /[\s\S]+/, alias: `string` },
              },
            },
            {
              pattern:
                /`(?:#\{[^}]+\}|#(?!\{)|\\(?:\r\n|[\s\S])|[^\\`#\r\n])*`/,
              greedy: !0,
              inside: {
                interpolation: t,
                command: { pattern: /[\s\S]+/, alias: `string` },
              },
            },
          ],
        }),
        delete e.languages.ruby.string,
        e.languages.insertBefore(`ruby`, `number`, {
          builtin:
            /\b(?:Array|Bignum|Binding|Class|Continuation|Dir|Exception|FalseClass|File|Fixnum|Float|Hash|IO|Integer|MatchData|Method|Module|NilClass|Numeric|Object|Proc|Range|Regexp|Stat|String|Struct|Symbol|TMS|Thread|ThreadGroup|Time|TrueClass)\b/,
          constant: /\b[A-Z][A-Z0-9_]*(?:[?!]|\b)/,
        }),
        (e.languages.rb = e.languages.ruby));
    })(e));
}
function Lr() {
  return (Lr = e(() => {
    (W(), (Ir.displayName = `ruby`), (Ir.aliases = [`rb`]));
  }))();
}
var Rr;
function zr() {
  return (zr = e(() => {
    (Lr(), (Rr = Ir));
  }))();
}
function Br(e) {
  (e.register(zn),
    (e.languages.scss = e.languages.extend(`css`, {
      comment: {
        pattern: /(^|[^\\])(?:\/\*[\s\S]*?\*\/|\/\/.*)/,
        lookbehind: !0,
      },
      atrule: {
        pattern: /@[\w-](?:\([^()]+\)|[^()\s]|\s+(?!\s))*?(?=\s+[{;])/,
        inside: { rule: /@[\w-]+/ },
      },
      url: /(?:[-a-z]+-)?url(?=\()/i,
      selector: {
        pattern:
          /(?=\S)[^@;{}()]?(?:[^@;{}()\s]|\s+(?!\s)|#\{\$[-\w]+\})+(?=\s*\{(?:\}|\s|[^}][^:{}]*[:{][^}]))/,
        inside: {
          parent: { pattern: /&/, alias: `important` },
          placeholder: /%[-\w]+/,
          variable: /\$[-\w]+|#\{\$[-\w]+\}/,
        },
      },
      property: {
        pattern: /(?:[-\w]|\$[-\w]|#\{\$[-\w]+\})+(?=\s*:)/,
        inside: { variable: /\$[-\w]+|#\{\$[-\w]+\}/ },
      },
    })),
    e.languages.insertBefore(`scss`, `atrule`, {
      keyword: [
        /@(?:content|debug|each|else(?: if)?|extend|for|forward|function|if|import|include|mixin|return|use|warn|while)\b/i,
        { pattern: /( )(?:from|through)(?= )/, lookbehind: !0 },
      ],
    }),
    e.languages.insertBefore(`scss`, `important`, {
      variable: /\$[-\w]+|#\{\$[-\w]+\}/,
    }),
    e.languages.insertBefore(`scss`, `function`, {
      "module-modifier": {
        pattern: /\b(?:as|hide|show|with)\b/i,
        alias: `keyword`,
      },
      placeholder: { pattern: /%[-\w]+/, alias: `selector` },
      statement: { pattern: /\B!(?:default|optional)\b/i, alias: `keyword` },
      boolean: /\b(?:false|true)\b/,
      null: { pattern: /\bnull\b/, alias: `keyword` },
      operator: {
        pattern: /(\s)(?:[-+*\/%]|[=!]=|<=?|>=?|and|not|or)(?=\s)/,
        lookbehind: !0,
      },
    }),
    (e.languages.scss.atrule.inside.rest = e.languages.scss));
}
function Vr() {
  return (Vr = e(() => {
    (Bn(), (Br.displayName = `scss`), (Br.aliases = []));
  }))();
}
var Hr;
function Ur() {
  return (Ur = e(() => {
    (Vr(), (Hr = Br));
  }))();
}
function Wr(e) {
  e.languages.sql = {
    comment: {
      pattern: /(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,
      lookbehind: !0,
    },
    variable: [
      { pattern: /@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/, greedy: !0 },
      /@[\w.$]+/,
    ],
    string: {
      pattern: /(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,
      greedy: !0,
      lookbehind: !0,
    },
    identifier: {
      pattern: /(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,
      greedy: !0,
      lookbehind: !0,
      inside: { punctuation: /^`|`$/ },
    },
    function:
      /\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,
    keyword:
      /\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,
    boolean: /\b(?:FALSE|NULL|TRUE)\b/i,
    number: /\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,
    operator:
      /[-+*\/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,
    punctuation: /[;[\]()`,.]/,
  };
}
function Gr() {
  return (Gr = e(() => {
    ((Wr.displayName = `sql`), (Wr.aliases = []));
  }))();
}
var Kr;
function qr() {
  return (qr = e(() => {
    (Gr(), (Kr = Wr));
  }))();
}
function Jr(e) {
  (function (e) {
    function t(e) {
      return e.replace(/__/g, function () {
        return `(?:[\\w-]+|'[^'\\n\\r]*'|"(?:\\\\.|[^\\\\"\\r\\n])*")`;
      });
    }
    e.languages.toml = {
      comment: { pattern: /#.*/, greedy: !0 },
      table: {
        pattern: RegExp(
          t(`(^[\\t ]*\\[\\s*(?:\\[\\s*)?)__(?:\\s*\\.\\s*__)*(?=\\s*\\])`),
          `m`,
        ),
        lookbehind: !0,
        greedy: !0,
        alias: `class-name`,
      },
      key: {
        pattern: RegExp(
          t(`(^[\\t ]*|[{,]\\s*)__(?:\\s*\\.\\s*__)*(?=\\s*=)`),
          `m`,
        ),
        lookbehind: !0,
        greedy: !0,
        alias: `property`,
      },
      string: {
        pattern:
          /"""(?:\\[\s\S]|[^\\])*?"""|'''[\s\S]*?'''|'[^'\n\r]*'|"(?:\\.|[^\\"\r\n])*"/,
        greedy: !0,
      },
      date: [
        {
          pattern:
            /\b\d{4}-\d{2}-\d{2}(?:[T\s]\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})?)?\b/i,
          alias: `number`,
        },
        { pattern: /\b\d{2}:\d{2}:\d{2}(?:\.\d+)?\b/, alias: `number` },
      ],
      number:
        /(?:\b0(?:x[\da-zA-Z]+(?:_[\da-zA-Z]+)*|o[0-7]+(?:_[0-7]+)*|b[10]+(?:_[10]+)*))\b|[-+]?\b\d+(?:_\d+)*(?:\.\d+(?:_\d+)*)?(?:[eE][+-]?\d+(?:_\d+)*)?\b|[-+]?\b(?:inf|nan)\b/,
      boolean: /\b(?:false|true)\b/,
      punctuation: /[.,=[\]{}]/,
    };
  })(e);
}
function Yr() {
  return (Yr = e(() => {
    ((Jr.displayName = `toml`), (Jr.aliases = []));
  }))();
}
var Xr;
function Zr() {
  return (Zr = e(() => {
    (Yr(), (Xr = Jr));
  }))();
}
function Qr(e) {
  (e.register(G),
    (function (e) {
      ((e.languages.typescript = e.languages.extend(`javascript`, {
        "class-name": {
          pattern:
            /(\b(?:class|extends|implements|instanceof|interface|new|type)\s+)(?!keyof\b)(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*(?:\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>)?/,
          lookbehind: !0,
          greedy: !0,
          inside: null,
        },
        builtin:
          /\b(?:Array|Function|Promise|any|boolean|console|never|number|string|symbol|unknown)\b/,
      })),
        e.languages.typescript.keyword.push(
          /\b(?:abstract|declare|is|keyof|readonly|require)\b/,
          /\b(?:asserts|infer|interface|module|namespace|type)\b(?=\s*(?:[{_$a-zA-Z\xA0-\uFFFF]|$))/,
          /\btype\b(?=\s*(?:[\{*]|$))/,
        ),
        delete e.languages.typescript.parameter,
        delete e.languages.typescript[`literal-property`]);
      var t = e.languages.extend(`typescript`, {});
      (delete t[`class-name`],
        (e.languages.typescript[`class-name`].inside = t),
        e.languages.insertBefore(`typescript`, `function`, {
          decorator: {
            pattern: /@[$\w\xA0-\uFFFF]+/,
            inside: {
              at: { pattern: /^@/, alias: `operator` },
              function: /^[\s\S]+/,
            },
          },
          "generic-function": {
            pattern:
              /#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*\s*<(?:[^<>]|<(?:[^<>]|<[^<>]*>)*>)*>(?=\s*\()/,
            greedy: !0,
            inside: {
              function:
                /^#?(?!\s)[_$a-zA-Z\xA0-\uFFFF](?:(?!\s)[$\w\xA0-\uFFFF])*/,
              generic: { pattern: /<[\s\S]+/, alias: `class-name`, inside: t },
            },
          },
        }),
        (e.languages.ts = e.languages.typescript));
    })(e));
}
function $r() {
  return ($r = e(() => {
    (ar(), (Qr.displayName = `typescript`), (Qr.aliases = [`ts`]));
  }))();
}
function ei(e) {
  (e.register(fr),
    e.register(Qr),
    (function (e) {
      var t = e.util.clone(e.languages.typescript);
      ((e.languages.tsx = e.languages.extend(`jsx`, t)),
        delete e.languages.tsx.parameter,
        delete e.languages.tsx[`literal-property`]);
      var n = e.languages.tsx.tag;
      ((n.pattern = RegExp(
        `(^|[^\\w$]|(?=<\\/))(?:` + n.pattern.source + `)`,
        n.pattern.flags,
      )),
        (n.lookbehind = !0));
    })(e));
}
function ti() {
  return (ti = e(() => {
    (pr(), $r(), (ei.displayName = `tsx`), (ei.aliases = []));
  }))();
}
var ni;
function ri() {
  return (ri = e(() => {
    (ti(), (ni = ei));
  }))();
}
var ii;
function ai() {
  return (ai = e(() => {
    ($r(), (ii = Qr));
  }))();
}
function oi(e) {
  (function (e) {
    var t = /[*&][^\s[\]{},]+/,
      n =
        /!(?:<[\w\-%#;/?:@&=+$,.!~*'()[\]]+>|(?:[a-zA-Z\d-]*!)?[\w\-%#;/?:@&=+$.~*'()]+)?/,
      r =
        `(?:` +
        n.source +
        `(?:[ 	]+` +
        t.source +
        `)?|` +
        t.source +
        `(?:[ 	]+` +
        n.source +
        `)?)`,
      i =
        `(?:[^\\s\\x00-\\x08\\x0e-\\x1f!"#%&'*,\\-:>?@[\\]\`{|}\\x7f-\\x84\\x86-\\x9f\\ud800-\\udfff\\ufffe\\uffff]|[?:-]<PLAIN>)(?:[ \\t]*(?:(?![#:])<PLAIN>|:<PLAIN>))*`.replace(
          /<PLAIN>/g,
          function () {
            return `[^\\s\\x00-\\x08\\x0e-\\x1f,[\\]{}\\x7f-\\x84\\x86-\\x9f\\ud800-\\udfff\\ufffe\\uffff]`;
          },
        ),
      a = `"(?:[^"\\\\\\r\\n]|\\\\.)*"|'(?:[^'\\\\\\r\\n]|\\\\.)*'`;
    function o(e, t) {
      t = (t || ``).replace(/m/g, ``) + `m`;
      var n =
        `([:\\-,[{]\\s*(?:\\s<<prop>>[ \\t]+)?)(?:<<value>>)(?=[ \\t]*(?:$|,|\\]|\\}|(?:[\\r\\n]\\s*)?#))`
          .replace(/<<prop>>/g, function () {
            return r;
          })
          .replace(/<<value>>/g, function () {
            return e;
          });
      return RegExp(n, t);
    }
    ((e.languages.yaml = {
      scalar: {
        pattern: RegExp(
          `([\\-:]\\s*(?:\\s<<prop>>[ \\t]+)?[|>])[ \\t]*(?:((?:\\r?\\n|\\r)[ \\t]+)\\S[^\\r\\n]*(?:\\2[^\\r\\n]+)*)`.replace(
            /<<prop>>/g,
            function () {
              return r;
            },
          ),
        ),
        lookbehind: !0,
        alias: `string`,
      },
      comment: /#.*/,
      key: {
        pattern: RegExp(
          `((?:^|[:\\-,[{\\r\\n?])[ \\t]*(?:<<prop>>[ \\t]+)?)<<key>>(?=\\s*:\\s)`
            .replace(/<<prop>>/g, function () {
              return r;
            })
            .replace(/<<key>>/g, function () {
              return `(?:` + i + `|` + a + `)`;
            }),
        ),
        lookbehind: !0,
        greedy: !0,
        alias: `atrule`,
      },
      directive: {
        pattern: /(^[ \t]*)%.+/m,
        lookbehind: !0,
        alias: `important`,
      },
      datetime: {
        pattern: o(
          `\\d{4}-\\d\\d?-\\d\\d?(?:[tT]|[ \\t]+)\\d\\d?:\\d{2}:\\d{2}(?:\\.\\d*)?(?:[ \\t]*(?:Z|[-+]\\d\\d?(?::\\d{2})?))?|\\d{4}-\\d{2}-\\d{2}|\\d\\d?:\\d{2}(?::\\d{2}(?:\\.\\d*)?)?`,
        ),
        lookbehind: !0,
        alias: `number`,
      },
      boolean: {
        pattern: o(`false|true`, `i`),
        lookbehind: !0,
        alias: `important`,
      },
      null: { pattern: o(`null|~`, `i`), lookbehind: !0, alias: `important` },
      string: { pattern: o(a), lookbehind: !0, greedy: !0 },
      number: {
        pattern: o(
          `[+-]?(?:0x[\\da-f]+|0o[0-7]+|(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:e[+-]?\\d+)?|\\.inf|\\.nan)`,
          `i`,
        ),
        lookbehind: !0,
      },
      tag: n,
      important: t,
      punctuation: /---|[:[\]{}\-,|>?]|\.\.\./,
    }),
      (e.languages.yml = e.languages.yaml));
  })(e);
}
function si() {
  return (si = e(() => {
    ((oi.displayName = `yaml`), (oi.aliases = [`yml`]));
  }))();
}
var ci;
function li() {
  return (li = e(() => {
    (si(), (ci = oi));
  }))();
}
function ui(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function di(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = ui(e, t);
  if (Object.getOwnPropertySymbols) {
    var a = Object.getOwnPropertySymbols(e);
    for (r = 0; r < a.length; r++)
      ((n = a[r]),
        t.indexOf(n) === -1 &&
          {}.propertyIsEnumerable.call(e, n) &&
          (i[n] = e[n]));
  }
  return i;
}
function fi() {
  return (fi = e(() => {}))();
}
function pi(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function mi(e) {
  if (Array.isArray(e)) return pi(e);
}
function hi() {
  return (hi = e(() => {}))();
}
function gi(e) {
  if (
    (typeof Symbol < `u` && e[Symbol.iterator] != null) ||
    e[`@@iterator`] != null
  )
    return Array.from(e);
}
function _i(e, t) {
  if (e) {
    if (typeof e == `string`) return pi(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? pi(e, t)
          : void 0
    );
  }
}
function vi() {
  return (vi = e(() => {}))();
}
function yi() {
  throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function bi(e) {
  return mi(e) || gi(e) || _i(e) || yi();
}
function xi() {
  return (xi = e(() => {
    (hi(), vi());
  }))();
}
var Si;
function Ci() {
  return (Ci = e(() => {
    Si = function (e, t) {
      return e.listLanguages().indexOf(t) !== -1;
    };
  }))();
}
function wi(e, t) {
  var n = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(e);
    (t &&
      (r = r.filter(function (t) {
        return Object.getOwnPropertyDescriptor(e, t).enumerable;
      })),
      n.push.apply(n, r));
  }
  return n;
}
function J(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? wi(Object(n), !0).forEach(function (t) {
          _n(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : wi(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ti(e) {
  return e.match(zi);
}
function Ei(e) {
  var t = e.lines,
    n = e.startingLineNumber,
    r = e.style;
  return t.map(function (e, t) {
    var i = t + n;
    return Y.createElement(
      `span`,
      {
        key: `line-${t}`,
        className: `react-syntax-highlighter-line-number`,
        style: typeof r == `function` ? r(i) : r,
      },
      `${i}
`,
    );
  });
}
function Di(e) {
  var t = e.codeString,
    n = e.codeStyle,
    r = e.containerStyle,
    i = r === void 0 ? { float: `left`, paddingRight: `10px` } : r,
    a = e.numberStyle,
    o = a === void 0 ? {} : a,
    s = e.startingLineNumber;
  return Y.createElement(
    `code`,
    { style: Object.assign({}, n, i) },
    Ei({
      lines: t.replace(/\n$/, ``).split(`
`),
      style: o,
      startingLineNumber: s,
    }),
  );
}
function Oi(e) {
  return `${e.toString().length}.25em`;
}
function ki(e, t) {
  return {
    type: `element`,
    tagName: `span`,
    properties: {
      key: `line-number--${e}`,
      className: [
        `comment`,
        `linenumber`,
        `react-syntax-highlighter-line-number`,
      ],
      style: t,
    },
    children: [{ type: `text`, value: e }],
  };
}
function Ai(e, t, n) {
  var r = {
      display: `inline-block`,
      minWidth: Oi(n),
      paddingRight: `1em`,
      textAlign: `right`,
      userSelect: `none`,
    },
    i = typeof e == `function` ? e(t) : e;
  return J(J({}, r), i);
}
function ji(e) {
  var t = e.children,
    n = e.lineNumber,
    r = e.lineNumberStyle,
    i = e.largestLineNumber,
    a = e.showInlineLineNumbers,
    o = e.lineProps,
    s = o === void 0 ? {} : o,
    c = e.className,
    l = c === void 0 ? [] : c,
    u = e.showLineNumbers,
    d = e.wrapLongLines,
    f = e.wrapLines,
    p = f !== void 0 && f ? J({}, typeof s == `function` ? s(n) : s) : {};
  if (
    ((p.className = p.className
      ? [].concat(bi(p.className.trim().split(/\s+/)), bi(l))
      : l),
    n && a)
  ) {
    var m = Ai(r, n, i);
    t.unshift(ki(n, m));
  }
  return (
    d & u && (p.style = J({ display: `flex` }, p.style)),
    { type: `element`, tagName: `span`, properties: p, children: t }
  );
}
function Mi(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
    n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
  e.length === void 0 && (e = [e]);
  for (var r = 0; r < e.length; r++) {
    var i = e[r];
    if (i.type === `text`)
      n.push(ji({ children: [i], className: bi(new Set(t)) }));
    else if (i.children) {
      var a = t.concat(i.properties?.className || []);
      Mi(i.children, a).forEach(function (e) {
        return n.push(e);
      });
    }
  }
  return n;
}
function Ni(e, t, n, r, i, a, o, s, c) {
  var l,
    u = Mi(e.value),
    d = [],
    f = -1,
    p = 0;
  function m(e, a) {
    return ji({
      children: e,
      lineNumber: a,
      lineNumberStyle: s,
      largestLineNumber: o,
      showInlineLineNumbers: i,
      lineProps: n,
      className:
        arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [],
      showLineNumbers: r,
      wrapLongLines: c,
      wrapLines: t,
    });
  }
  function h(e, t) {
    if (r && t && i) {
      var n = Ai(s, t, o);
      e.unshift(ki(t, n));
    }
    return e;
  }
  function g(e, n) {
    var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
    return t || r.length > 0 ? m(e, n, r) : h(e, n);
  }
  for (
    var _ = function () {
      var e = u[p],
        t = e.children[0].value;
      if (Ti(t)) {
        var n = t.split(`
`);
        (n.forEach(function (t, i) {
          var o = r && d.length + a,
            s = {
              type: `text`,
              value: `${t}
`,
            };
          if (i === 0) {
            var c = g(
              u
                .slice(f + 1, p)
                .concat(
                  ji({ children: [s], className: e.properties.className }),
                ),
              o,
            );
            d.push(c);
          } else if (i === n.length - 1) {
            var l = u[p + 1] && u[p + 1].children && u[p + 1].children[0],
              m = { type: `text`, value: `${t}` };
            if (l) {
              var h = ji({ children: [m], className: e.properties.className });
              u.splice(p + 1, 0, h);
            } else {
              var _ = g([m], o, e.properties.className);
              d.push(_);
            }
          } else {
            var v = g([s], o, e.properties.className);
            d.push(v);
          }
        }),
          (f = p));
      }
      p++;
    };
    p < u.length;

  )
    _();
  if (f !== u.length - 1) {
    var v = u.slice(f + 1, u.length);
    if (v && v.length) {
      var y = g(v, r && d.length + a);
      d.push(y);
    }
  }
  return t ? d : (l = []).concat.apply(l, d);
}
function Pi(e) {
  var t = e.rows,
    n = e.stylesheet,
    r = e.useInlineStyles;
  return t.map(function (e, t) {
    return Tn({
      node: e,
      stylesheet: n,
      useInlineStyles: r,
      key: `code-segment-${t}`,
    });
  });
}
function Fi(e) {
  return e && e.highlightAuto !== void 0;
}
function Ii(e) {
  var t = e.astGenerator,
    n = e.language,
    r = e.code,
    i = e.defaultCodeValue;
  if (Fi(t)) {
    var a = Si(t, n);
    return n === `text`
      ? { value: i, language: `text` }
      : a
        ? t.highlight(n, r)
        : t.highlightAuto(r);
  }
  try {
    return n && n !== `text` ? { value: t.highlight(r, n) } : { value: i };
  } catch {
    return { value: i };
  }
}
function Li(e, t) {
  return function (n) {
    var r = n.language,
      i = n.children,
      a = n.style,
      o = a === void 0 ? t : a,
      s = n.customStyle,
      c = s === void 0 ? {} : s,
      l = n.codeTagProps,
      u =
        l === void 0
          ? {
              className: r ? `language-${r}` : void 0,
              style: J(
                J({}, o[`code[class*="language-"]`]),
                o[`code[class*="language-${r}"]`],
              ),
            }
          : l,
      d = n.useInlineStyles,
      f = d === void 0 || d,
      p = n.showLineNumbers,
      m = p !== void 0 && p,
      h = n.showInlineLineNumbers,
      g = h === void 0 || h,
      _ = n.startingLineNumber,
      v = _ === void 0 ? 1 : _,
      y = n.lineNumberContainerStyle,
      b = n.lineNumberStyle,
      x = b === void 0 ? {} : b,
      S = n.wrapLines,
      C = n.wrapLongLines,
      w = C !== void 0 && C,
      T = n.lineProps,
      E = T === void 0 ? {} : T,
      D = n.renderer,
      O = n.PreTag,
      k = O === void 0 ? `pre` : O,
      A = n.CodeTag,
      j = A === void 0 ? `code` : A,
      ee = n.code,
      M = ee === void 0 ? (Array.isArray(i) ? i[0] : i) || `` : ee,
      N = n.astGenerator,
      P = di(n, Ri);
    N ||= e;
    var te = m
        ? Y.createElement(Di, {
            containerStyle: y,
            codeStyle: u.style || {},
            numberStyle: x,
            startingLineNumber: v,
            codeString: M,
          })
        : null,
      ne = o.hljs ||
        o[`pre[class*="language-"]`] || { backgroundColor: `#fff` },
      re = Fi(N) ? `hljs` : `prismjs`,
      ie = f
        ? Object.assign({}, P, { style: Object.assign({}, ne, c) })
        : Object.assign({}, P, {
            className: P.className ? `${re} ${P.className}` : re,
            style: Object.assign({}, c),
          });
    if (
      ((u.style = J(
        w ? { whiteSpace: `pre-wrap` } : { whiteSpace: `pre` },
        u.style,
      )),
      !N)
    )
      return Y.createElement(k, ie, te, Y.createElement(j, u, M));
    (((S === void 0 && D) || w) && (S = !0), (D ||= Pi));
    var ae = [{ type: `text`, value: M }],
      F = Ii({ astGenerator: N, language: r, code: M, defaultCodeValue: ae });
    F.language === null && (F.value = ae);
    var oe = v + (M.match(/\n/g)?.length ?? 0),
      se = Ni(F, S, E, m, g, v, oe, x, w);
    return Y.createElement(
      k,
      ie,
      Y.createElement(
        j,
        u,
        !g && te,
        D({ rows: se, stylesheet: o, useInlineStyles: f }),
      ),
    );
  };
}
var Y, Ri, zi;
function Bi() {
  return (Bi = e(() => {
    (fi(),
      xi(),
      vn(),
      (Y = t(d())),
      On(),
      Ci(),
      (Ri = [
        `language`,
        `children`,
        `style`,
        `customStyle`,
        `codeTagProps`,
        `useInlineStyles`,
        `showLineNumbers`,
        `showInlineLineNumbers`,
        `startingLineNumber`,
        `lineNumberContainerStyle`,
        `lineNumberStyle`,
        `wrapLines`,
        `wrapLongLines`,
        `lineProps`,
        `renderer`,
        `PreTag`,
        `CodeTag`,
        `code`,
        `astGenerator`,
      ]),
      (zi = /\n/g));
  }))();
}
function X(e, t, n, r) {
  ((this.type = e),
    (this.content = t),
    (this.alias = n),
    (this.length = (r || ``).length | 0));
}
function Vi(e, t, n, r) {
  e.lastIndex = t;
  var i = e.exec(n);
  if (i && r && i[1]) {
    var a = i[1].length;
    ((i.index += a), (i[0] = i[0].slice(a)));
  }
  return i;
}
function Hi(e, t, n, r, i, a) {
  for (var o in n)
    if (n.hasOwnProperty(o) && n[o]) {
      var s = n[o];
      s = Array.isArray(s) ? s : [s];
      for (var c = 0; c < s.length; ++c) {
        if (a && a.cause == o + `,` + c) return;
        var l = s[c],
          u = l.inside,
          d = !!l.lookbehind,
          f = !!l.greedy,
          p = l.alias;
        if (f && !l.pattern.global) {
          var m = l.pattern.toString().match(/[imsuy]*$/)[0];
          l.pattern = RegExp(l.pattern.source, m + `g`);
        }
        for (
          var h = l.pattern || l, g = r.next, _ = i;
          g !== t.tail && !(a && _ >= a.reach);
          _ += g.value.length, g = g.next
        ) {
          var v = g.value;
          if (t.length > e.length) return;
          if (!(v instanceof X)) {
            var y = 1,
              b;
            if (f) {
              if (((b = Vi(h, _, e, d)), !b || b.index >= e.length)) break;
              var x = b.index,
                S = b.index + b[0].length,
                C = _;
              for (C += g.value.length; x >= C; )
                ((g = g.next), (C += g.value.length));
              if (((C -= g.value.length), (_ = C), g.value instanceof X))
                continue;
              for (
                var w = g;
                w !== t.tail && (C < S || typeof w.value == `string`);
                w = w.next
              )
                (y++, (C += w.value.length));
              (y--, (v = e.slice(_, C)), (b.index -= _));
            } else if (((b = Vi(h, 0, v, d)), !b)) continue;
            var x = b.index,
              T = b[0],
              E = v.slice(0, x),
              D = v.slice(x + T.length),
              O = _ + v.length;
            a && O > a.reach && (a.reach = O);
            var k = g.prev;
            (E && ((k = Wi(t, k, E)), (_ += E.length)), Gi(t, k, y));
            var A = new X(o, u ? Q.tokenize(T, u) : T, p, T);
            if (((g = Wi(t, k, A)), D && Wi(t, g, D), y > 1)) {
              var j = { cause: o + `,` + c, reach: O };
              (Hi(e, t, n, g.prev, _, j),
                a && j.reach > a.reach && (a.reach = j.reach));
            }
          }
        }
      }
    }
}
function Ui() {
  var e = { value: null, prev: null, next: null },
    t = { value: null, prev: e, next: null };
  ((e.next = t), (this.head = e), (this.tail = t), (this.length = 0));
}
function Wi(e, t, n) {
  var r = t.next,
    i = { value: n, prev: t, next: r };
  return ((t.next = i), (r.prev = i), e.length++, i);
}
function Gi(e, t, n) {
  for (var r = t.next, i = 0; i < n && r !== e.tail; i++) r = r.next;
  ((t.next = r), (r.prev = t), (e.length -= i));
}
function Ki(e) {
  for (var t = [], n = e.head.next; n !== e.tail; )
    (t.push(n.value), (n = n.next));
  return t;
}
var qi, Z, Q, Ji;
function Yi() {
  return (Yi = e(() => {
    ((qi = 0),
      (Z = {}),
      (Q = {
        util: {
          type: function (e) {
            return Object.prototype.toString.call(e).slice(8, -1);
          },
          objId: function (e) {
            return (
              e.__id || Object.defineProperty(e, "__id", { value: ++qi }),
              e.__id
            );
          },
          clone: function e(t, n) {
            n ||= {};
            var r, i;
            switch (Q.util.type(t)) {
              case `Object`:
                if (((i = Q.util.objId(t)), n[i])) return n[i];
                for (var a in ((r = {}), (n[i] = r), t))
                  t.hasOwnProperty(a) && (r[a] = e(t[a], n));
                return r;
              case `Array`:
                return (
                  (i = Q.util.objId(t)),
                  n[i]
                    ? n[i]
                    : ((r = []),
                      (n[i] = r),
                      t.forEach(function (t, i) {
                        r[i] = e(t, n);
                      }),
                      r)
                );
              default:
                return t;
            }
          },
        },
        languages: {
          plain: Z,
          plaintext: Z,
          text: Z,
          txt: Z,
          extend: function (e, t) {
            var n = Q.util.clone(Q.languages[e]);
            for (var r in t) n[r] = t[r];
            return n;
          },
          insertBefore: function (e, t, n, r) {
            r ||= Q.languages;
            var i = r[e],
              a = {};
            for (var o in i)
              if (i.hasOwnProperty(o)) {
                if (o == t)
                  for (var s in n) n.hasOwnProperty(s) && (a[s] = n[s]);
                n.hasOwnProperty(o) || (a[o] = i[o]);
              }
            var c = r[e];
            return (
              (r[e] = a),
              Q.languages.DFS(Q.languages, function (t, n) {
                n === c && t != e && (this[t] = a);
              }),
              a
            );
          },
          DFS: function e(t, n, r, i) {
            i ||= {};
            var a = Q.util.objId;
            for (var o in t)
              if (t.hasOwnProperty(o)) {
                n.call(t, o, t[o], r || o);
                var s = t[o],
                  c = Q.util.type(s);
                c === `Object` && !i[a(s)]
                  ? ((i[a(s)] = !0), e(s, n, null, i))
                  : c === `Array` &&
                    !i[a(s)] &&
                    ((i[a(s)] = !0), e(s, n, o, i));
              }
          },
        },
        plugins: {},
        highlight: function (e, t, n) {
          var r = { code: e, grammar: t, language: n };
          if ((Q.hooks.run(`before-tokenize`, r), !r.grammar))
            throw Error(`The language "` + r.language + `" has no grammar.`);
          return (
            (r.tokens = Q.tokenize(r.code, r.grammar)),
            Q.hooks.run(`after-tokenize`, r),
            X.stringify(Q.util.encode(r.tokens), r.language)
          );
        },
        tokenize: function (e, t) {
          var n = t.rest;
          if (n) {
            for (var r in n) t[r] = n[r];
            delete t.rest;
          }
          var i = new Ui();
          return (Wi(i, i.head, e), Hi(e, i, t, i.head, 0), Ki(i));
        },
        hooks: {
          all: {},
          add: function (e, t) {
            var n = Q.hooks.all;
            ((n[e] = n[e] || []), n[e].push(t));
          },
          run: function (e, t) {
            var n = Q.hooks.all[e];
            if (n && n.length) for (var r = 0, i; (i = n[r++]); ) i(t);
          },
        },
        Token: X,
      }),
      (Ji = Q));
  }))();
}
function Xi() {}
function Zi(e, t) {
  if (typeof e != `string`)
    throw TypeError("Expected `string` for `value`, got `" + e + "`");
  let n, r;
  if (t && typeof t == `object`) n = t;
  else {
    if (((r = t), typeof r != `string`))
      throw TypeError("Expected `string` for `name`, got `" + r + "`");
    if (Object.hasOwn($.languages, r)) n = $.languages[r];
    else throw Error("Unknown language: `" + r + "` is not registered");
  }
  return { type: `root`, children: Ji.highlight.call($, e, n, r) };
}
function Qi(e) {
  if (typeof e != `function` || !e.displayName)
    throw Error("Expected `function` for `syntax`, got `" + e + "`");
  Object.hasOwn($.languages, e.displayName) || e($);
}
function $i(e, t) {
  let n = $.languages,
    r = {};
  typeof e == `string` ? t && (r[e] = t) : (r = e);
  let i;
  for (i in r)
    if (Object.hasOwn(r, i)) {
      let e = r[i],
        t = typeof e == `string` ? [e] : e,
        a = -1;
      for (; ++a < t.length; ) n[t[a]] = n[i];
    }
}
function ea(e) {
  if (typeof e != `string`)
    throw TypeError("Expected `string` for `aliasOrLanguage`, got `" + e + "`");
  return Object.hasOwn($.languages, e);
}
function ta() {
  let e = $.languages,
    t = [],
    n;
  for (n in e) Object.hasOwn(e, n) && typeof e[n] == `object` && t.push(n);
  return t;
}
function na(e, t) {
  if (typeof e == `string`) return { type: `text`, value: e };
  if (Array.isArray(e)) {
    let n = [],
      r = -1;
    for (; ++r < e.length; )
      e[r] !== null && e[r] !== void 0 && e[r] !== `` && n.push(na(e[r], t));
    return n;
  }
  let n = {
    attributes: {},
    classes: [`token`, e.type],
    content: na(e.content, t),
    language: t,
    tag: `span`,
    type: e.type,
  };
  return (
    e.alias &&
      n.classes.push(...(typeof e.alias == `string` ? [e.alias] : e.alias)),
    $.hooks.run(`wrap`, n),
    O(n.tag + `.` + n.classes.join(`.`), ia(n.attributes), n.content)
  );
}
function ra(e) {
  return e;
}
function ia(e) {
  let t;
  for (t in e) Object.hasOwn(e, t) && (e[t] = h(e[t]));
  return e;
}
var $;
function aa() {
  return (aa = e(() => {
    (T(),
      p(),
      Yi(),
      (Xi.prototype = Ji),
      ($ = new Xi()),
      ($.highlight = Zi),
      ($.register = Qi),
      ($.alias = $i),
      ($.registered = ea),
      ($.listLanguages = ta),
      ($.util.encode = ra),
      ($.Token.stringify = na));
  }))();
}
var oa;
function sa() {
  return (sa = e(() => {
    (Bi(),
      aa(),
      (oa = Li($, {})),
      (oa.registerLanguage = function (e, t) {
        return $.register(t);
      }),
      (oa.alias = function (e, t) {
        return $.alias(e, t);
      }));
  }))();
}
export {
  fn as $,
  ur as A,
  Kn as B,
  Cr as C,
  hr as D,
  vr as E,
  $n as F,
  Fn as G,
  Hn as H,
  er as I,
  Mn as J,
  In as K,
  Yn as L,
  or as M,
  ir as N,
  mr as O,
  rr as P,
  on as Q,
  Xn as R,
  wr as S,
  yr as T,
  Ln as U,
  Vn as V,
  Rn as W,
  On as X,
  Tn as Y,
  tn as Z,
  Fr as _,
  ai as a,
  Ar as b,
  ni as c,
  qr as d,
  te as et,
  Kr as f,
  Rr as g,
  zr as h,
  ci as i,
  sr as j,
  dr as k,
  Zr as l,
  Hr as m,
  sa as n,
  ii as o,
  Ur as p,
  jn as q,
  li as r,
  ri as s,
  oa as t,
  Xr as u,
  Pr as v,
  Sr as w,
  Tr as x,
  jr as y,
  Gn as z,
};
//# sourceMappingURL=prism-light-58182810b62b.js.map
