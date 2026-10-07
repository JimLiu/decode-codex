import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Jcn as t,
  Kcn as n,
  Xcn as r,
  Ycn as i,
  qcn as a,
} from "./app-shared-122c56612a72.js";
import { n as o, r as s, t as c } from "./lib-cf912d5fcfda.js";
import { c as l, l as u } from "./katex-b62b0c0d6a07.js";
var d;
function f() {
  return (f = e(() => {
    d = {
      html: `http://www.w3.org/1999/xhtml`,
      mathml: `http://www.w3.org/1998/Math/MathML`,
      svg: `http://www.w3.org/2000/svg`,
      xlink: `http://www.w3.org/1999/xlink`,
      xml: `http://www.w3.org/XML/1998/namespace`,
      xmlns: `http://www.w3.org/2000/xmlns/`,
    };
  }))();
}
function p(e, t) {
  return m(e, t || {}) || { type: `root`, children: [] };
}
function m(e, t) {
  let n = h(e, t);
  return (n && t.afterTransform && t.afterTransform(e, n), n);
}
function h(e, t) {
  switch (e.nodeType) {
    case 1:
      return b(e, t);
    case 3:
      return v(e);
    case 8:
      return y(e);
    case 9:
      return g(e, t);
    case 10:
      return _();
    case 11:
      return g(e, t);
    default:
      return;
  }
}
function g(e, t) {
  return { type: `root`, children: x(e, t) };
}
function _() {
  return { type: `doctype` };
}
function v(e) {
  return { type: `text`, value: e.nodeValue || `` };
}
function y(e) {
  return { type: `comment`, value: e.nodeValue || `` };
}
function b(e, t) {
  let n = e.namespaceURI,
    r = n === d.svg ? s : c,
    i = n === d.html ? e.tagName.toLowerCase() : e.tagName,
    a = n === d.html && i === `template` ? e.content : e,
    o = e.getAttributeNames(),
    l = {},
    u = -1;
  for (; ++u < o.length; ) l[o[u]] = e.getAttribute(o[u]) || ``;
  return r(i, l, x(a, t));
}
function x(e, t) {
  let n = e.childNodes,
    r = [],
    i = -1;
  for (; ++i < n.length; ) {
    let e = m(n[i], t);
    e !== void 0 && r.push(e);
  }
  return r;
}
function S() {
  return (S = e(() => {
    (o(), f());
  }))();
}
function ee(e, t) {
  return p(t?.fragment ? C(e) : w.parseFromString(e, `text/html`));
}
function C(e) {
  let t = document.createElement(`template`);
  return ((t.innerHTML = e), t.content);
}
var w;
function T() {
  return (T = e(() => {
    (S(), (w = new DOMParser()));
  }))();
}
var E;
function D() {
  return (D = e(() => {
    (r(),
      (E = function (e, t, n) {
        let r = i(n);
        if (!e || !e.type || !e.children) throw Error(`Expected parent node`);
        if (typeof t == `number`) {
          if (t < 0 || t === 1 / 0)
            throw Error(`Expected positive finite number as index`);
        } else if (((t = e.children.indexOf(t)), t < 0))
          throw Error(`Expected child node or index`);
        for (; ++t < e.children.length; )
          if (r(e.children[t], t, e)) return e.children[t];
      }));
  }))();
}
function O(e) {
  let t = [],
    n = -1;
  for (; ++n < e.length; ) t[n] = M(e[n]);
  return k(r);
  function r(...e) {
    let n = -1;
    for (; ++n < t.length; ) if (t[n].apply(this, e)) return !0;
    return !1;
  }
}
function te(e) {
  return k(t);
  function t(t) {
    return t.tagName === e;
  }
}
function k(e) {
  return t;
  function t(t, n, r) {
    return !!(
      j(t) && e.call(this, t, typeof n == `number` ? n : void 0, r || void 0)
    );
  }
}
function A(e) {
  return !!(
    e &&
    typeof e == `object` &&
    `type` in e &&
    e.type === `element` &&
    `tagName` in e &&
    typeof e.tagName == `string`
  );
}
function j(e) {
  return typeof e == `object` && !!e && `type` in e && `tagName` in e;
}
var M;
function N() {
  return (N = e(() => {
    M = function (e) {
      if (e == null) return A;
      if (typeof e == `string`) return te(e);
      if (typeof e == `object`) return O(e);
      if (typeof e == `function`) return k(e);
      throw Error("Expected function, string, or array as `test`");
    };
  }))();
}
function P(e, t) {
  let n = t || {},
    r = `children` in e ? e.children : [],
    i = J(e),
    a = R(e, {
      whitespace: n.whitespace || `normal`,
      breakBefore: !1,
      breakAfter: !1,
    }),
    o = [];
  (e.type === `text` || e.type === `comment`) &&
    o.push(...L(e, { whitespace: a, breakBefore: !0, breakAfter: !0 }));
  let s = -1;
  for (; ++s < r.length; )
    o.push(
      ...F(r[s], e, {
        whitespace: a,
        breakBefore: s ? void 0 : i,
        breakAfter: s < r.length - 1 ? U(r[s + 1]) : i,
      }),
    );
  let c = [],
    l;
  for (s = -1; ++s < o.length; ) {
    let e = o[s];
    typeof e == `number`
      ? l !== void 0 && e > l && (l = e)
      : e &&
        (l !== void 0 &&
          l > -1 &&
          c.push(
            `
`.repeat(l) || ` `,
          ),
        (l = -1),
        c.push(e));
  }
  return c.join(``);
}
function F(e, t, n) {
  return e.type === `element`
    ? I(e, t, n)
    : e.type === `text`
      ? n.whitespace === `normal`
        ? L(e, n)
        : ne(e)
      : [];
}
function I(e, t, n) {
  let r = R(e, n),
    i = e.children || [],
    a = -1,
    o = [];
  if (q(e)) return o;
  let s, c;
  for (
    U(e) || (K(e) && E(t, e, K))
      ? (c = `
`)
      : G(e)
        ? ((s = 2), (c = 2))
        : J(e) && ((s = 1), (c = 1));
    ++a < i.length;

  )
    o = o.concat(
      F(i[a], e, {
        whitespace: r,
        breakBefore: a ? void 0 : s,
        breakAfter: a < i.length - 1 ? U(i[a + 1]) : c,
      }),
    );
  return (
    W(e) && E(t, e, W) && o.push(`	`),
    s && o.unshift(s),
    c && o.push(c),
    o
  );
}
function L(e, t) {
  let n = String(e.value),
    r = [],
    i = [],
    a = 0;
  for (; a <= n.length; ) {
    V.lastIndex = a;
    let e = V.exec(n),
      i = e && `index` in e ? e.index : n.length;
    (r.push(
      re(
        n
          .slice(a, i)
          .replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ``),
        a !== 0 || t.breakBefore,
        i !== n.length || t.breakAfter,
      ),
    ),
      (a = i + 1));
  }
  let o = -1,
    s;
  for (; ++o < r.length; )
    r[o].charCodeAt(r[o].length - 1) === 8203 ||
    (o < r.length - 1 && r[o + 1].charCodeAt(0) === 8203)
      ? (i.push(r[o]), (s = void 0))
      : r[o]
        ? (typeof s == `number` && i.push(s), i.push(r[o]), (s = 0))
        : (o === 0 || o === r.length - 1) && i.push(0);
  return i;
}
function ne(e) {
  return [String(e.value)];
}
function re(e, t, n) {
  let r = [],
    i = 0,
    a;
  for (; i < e.length; ) {
    H.lastIndex = i;
    let n = H.exec(e);
    ((a = n ? n.index : e.length),
      !i && !a && n && !t && r.push(``),
      i !== a && r.push(e.slice(i, a)),
      (i = n ? a + n[0].length : a));
  }
  return (i !== a && !n && r.push(``), r.join(` `));
}
function R(e, t) {
  if (e.type === `element`) {
    let n = e.properties || {};
    switch (e.tagName) {
      case `listing`:
      case `plaintext`:
      case `xmp`:
        return `pre`;
      case `nobr`:
        return `nowrap`;
      case `pre`:
        return n.wrap ? `pre-wrap` : `pre`;
      case `td`:
      case `th`:
        return n.noWrap ? `nowrap` : t.whitespace;
      case `textarea`:
        return `pre-wrap`;
    }
  }
  return t.whitespace;
}
function ie(e) {
  return !!(e.properties || {}).hidden;
}
function z(e) {
  return e.tagName === `td` || e.tagName === `th`;
}
function B(e) {
  return e.tagName === `dialog` && !(e.properties || {}).open;
}
var V, H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (D(),
      N(),
      (V = /\n/g),
      (H = /[\t ]+/g),
      (U = M(`br`)),
      (W = M(z)),
      (G = M(`p`)),
      (K = M(`tr`)),
      (q = M([
        `datalist`,
        `head`,
        `noembed`,
        `noframes`,
        `noscript`,
        `rp`,
        `script`,
        `style`,
        `template`,
        `title`,
        ie,
        B,
      ])),
      (J = M(
        `address.article.aside.blockquote.body.caption.center.dd.dialog.dir.dl.dt.div.figure.figcaption.footer.form,.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.legend.li.listing.main.menu.nav.ol.p.plaintext.pre.section.ul.xmp`.split(
          `.`,
        ),
      )));
  }))();
}
function ae(e) {
  let r = e || X;
  return function (e, i) {
    t(e, `element`, function (e, t) {
      let a = Array.isArray(e.properties.className)
          ? e.properties.className
          : Z,
        o = a.includes(`language-math`),
        s = a.includes(`math-display`),
        c = a.includes(`math-inline`),
        l = s;
      if (!o && !s && !c) return;
      let d = t[t.length - 1],
        f = e;
      if (
        (e.tagName === `code` &&
          o &&
          d &&
          d.type === `element` &&
          d.tagName === `pre` &&
          ((f = d), (d = t[t.length - 2]), (l = !0)),
        !d)
      )
        return;
      let p = P(f, { whitespace: `pre` }),
        m;
      try {
        m = u.renderToString(p, { ...r, displayMode: l, throwOnError: !0 });
      } catch (n) {
        let a = n,
          o = a.name.toLowerCase();
        i.message(`Could not render math with KaTeX`, {
          ancestors: [...t, e],
          cause: a,
          place: e.position,
          ruleId: o,
          source: `rehype-katex`,
        });
        try {
          m = u.renderToString(p, {
            ...r,
            displayMode: l,
            strict: `ignore`,
            throwOnError: !1,
          });
        } catch {
          m = [
            {
              type: `element`,
              tagName: `span`,
              properties: {
                className: [`katex-error`],
                style: `color:` + (r.errorColor || `#cc0000`),
                title: String(n),
              },
              children: [{ type: `text`, value: p }],
            },
          ];
        }
      }
      typeof m == `string` && (m = ee(m, { fragment: !0 }).children);
      let h = d.children.indexOf(f);
      return (d.children.splice(h, 1, ...m), n);
    });
  };
}
var X, Z;
function Q() {
  return (Q = e(() => {
    (T(), Y(), l(), a(), (X = {}), (Z = []));
  }))();
}
function $() {
  return ($ = e(() => {
    Q();
  }))();
}
$();
export { ae as default };
//# sourceMappingURL=rehype-katex-1b249e33a23c.js.map
