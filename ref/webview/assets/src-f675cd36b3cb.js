import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./linear-679e303fb101.js";
import { n } from "./ordinal-654830f58ee1.js";
import { n as r } from "./band-7f9eb19564f9.js";
import { a as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import {
  a,
  h as o,
  i as s,
  m as c,
  n as l,
  o as u,
  t as d,
} from "./string-963febbec52f.js";
import { r as f } from "./defaultLocale-1a6eeada7f42.js";
import { t as p, u as m } from "./treemap-4d58692b5de2.js";
import {
  A as h,
  D as g,
  F as _,
  N as v,
  f as y,
  h as ee,
  i as te,
  n as ne,
  w as re,
} from "./time-547e86fe1bbc.js";
import { n as ie } from "./Tableau10-232fa539940a.js";
import { n as ae } from "./arc-a62fdff23ebe.js";
import { t as oe } from "./linear-51abf1a86c3b.js";
import { t as se } from "./line-5171f1d885cc.js";
import { t as ce } from "./pie-f34043ff89c8.js";
import {
  a as le,
  b as ue,
  f as de,
  h as fe,
  s as pe,
  t as me,
  u as he,
} from "./step-cc59eba019a7.js";
import {
  et as ge,
  it as _e,
  nt as ve,
  rt as ye,
  tt as be,
} from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { a as xe, n as Se } from "./catmullRom-b244076d0269.js";
import { t as Ce } from "./monotone-68fb4f84bd88.js";
import { i as we, r as Te } from "./ganttDiagram-NO4QXBWP-2de73b15f61b.js";
function Ee() {
  for (var e = 0, t = arguments.length, n = {}, r; e < t; ++e) {
    if (!(r = arguments[e] + ``) || r in n || /[\s.]/.test(r))
      throw Error(`illegal type: ` + r);
    n[r] = [];
  }
  return new b(n);
}
function b(e) {
  this._ = e;
}
function De(e, t) {
  return e
    .trim()
    .split(/^|\s+/)
    .map(function (e) {
      var n = ``,
        r = e.indexOf(`.`);
      if (
        (r >= 0 && ((n = e.slice(r + 1)), (e = e.slice(0, r))),
        e && !t.hasOwnProperty(e))
      )
        throw Error(`unknown type: ` + e);
      return { type: e, name: n };
    });
}
function Oe(e, t) {
  for (var n = 0, r = e.length, i; n < r; ++n)
    if ((i = e[n]).name === t) return i.value;
}
function ke(e, t, n) {
  for (var r = 0, i = e.length; r < i; ++r)
    if (e[r].name === t) {
      ((e[r] = Ae), (e = e.slice(0, r).concat(e.slice(r + 1))));
      break;
    }
  return (n != null && e.push({ name: t, value: n }), e);
}
var Ae;
function je() {
  return (je = e(() => {
    ((Ae = { value: () => {} }),
      (b.prototype = Ee.prototype =
        {
          constructor: b,
          on: function (e, t) {
            var n = this._,
              r = De(e + ``, n),
              i,
              a = -1,
              o = r.length;
            if (arguments.length < 2) {
              for (; ++a < o; )
                if ((i = (e = r[a]).type) && (i = Oe(n[i], e.name))) return i;
              return;
            }
            if (t != null && typeof t != `function`)
              throw Error(`invalid callback: ` + t);
            for (; ++a < o; )
              if ((i = (e = r[a]).type)) n[i] = ke(n[i], e.name, t);
              else if (t == null) for (i in n) n[i] = ke(n[i], e.name, null);
            return this;
          },
          copy: function () {
            var e = {},
              t = this._;
            for (var n in t) e[n] = t[n].slice();
            return new b(e);
          },
          call: function (e, t) {
            if ((i = arguments.length - 2) > 0)
              for (var n = Array(i), r = 0, i, a; r < i; ++r)
                n[r] = arguments[r + 2];
            if (!this._.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
            for (a = this._[e], r = 0, i = a.length; r < i; ++r)
              a[r].value.apply(t, n);
          },
          apply: function (e, t, n) {
            if (!this._.hasOwnProperty(e)) throw Error(`unknown type: ` + e);
            for (var r = this._[e], i = 0, a = r.length; i < a; ++i)
              r[i].value.apply(t, n);
          },
        }));
  }))();
}
var Me, Ne;
function Pe() {
  return (Pe = e(() => {
    ((Me = `http://www.w3.org/1999/xhtml`),
      (Ne = {
        svg: `http://www.w3.org/2000/svg`,
        xhtml: Me,
        xlink: `http://www.w3.org/1999/xlink`,
        xml: `http://www.w3.org/XML/1998/namespace`,
        xmlns: `http://www.w3.org/2000/xmlns/`,
      }));
  }))();
}
function x(e) {
  var t = (e += ``),
    n = t.indexOf(`:`);
  return (
    n >= 0 && (t = e.slice(0, n)) !== `xmlns` && (e = e.slice(n + 1)),
    Ne.hasOwnProperty(t) ? { space: Ne[t], local: e } : e
  );
}
function S() {
  return (S = e(() => {
    Pe();
  }))();
}
function Fe(e) {
  return function () {
    var t = this.ownerDocument,
      n = this.namespaceURI;
    return n === `http://www.w3.org/1999/xhtml` &&
      t.documentElement.namespaceURI === `http://www.w3.org/1999/xhtml`
      ? t.createElement(e)
      : t.createElementNS(n, e);
  };
}
function Ie(e) {
  return function () {
    return this.ownerDocument.createElementNS(e.space, e.local);
  };
}
function Le(e) {
  var t = x(e);
  return (t.local ? Ie : Fe)(t);
}
function Re() {
  return (Re = e(() => {
    (S(), Pe());
  }))();
}
function ze() {}
function Be(e) {
  return e == null
    ? ze
    : function () {
        return this.querySelector(e);
      };
}
function C() {
  return (C = e(() => {}))();
}
function Ve(e) {
  typeof e != `function` && (e = Be(e));
  for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
    for (
      var a = t[i], o = a.length, s = (r[i] = Array(o)), c, l, u = 0;
      u < o;
      ++u
    )
      (c = a[u]) &&
        (l = e.call(c, c.__data__, u, a)) &&
        (`__data__` in c && (l.__data__ = c.__data__), (s[u] = l));
  return new E(r, this._parents);
}
function He() {
  return (He = e(() => {
    (O(), C());
  }))();
}
function Ue(e) {
  return e == null ? [] : Array.isArray(e) ? e : Array.from(e);
}
function We() {
  return [];
}
function Ge(e) {
  return e == null
    ? We
    : function () {
        return this.querySelectorAll(e);
      };
}
function Ke() {
  return (Ke = e(() => {}))();
}
function qe(e) {
  return function () {
    return Ue(e.apply(this, arguments));
  };
}
function Je(e) {
  e = typeof e == `function` ? qe(e) : Ge(e);
  for (var t = this._groups, n = t.length, r = [], i = [], a = 0; a < n; ++a)
    for (var o = t[a], s = o.length, c, l = 0; l < s; ++l)
      (c = o[l]) && (r.push(e.call(c, c.__data__, l, o)), i.push(c));
  return new E(r, i);
}
function Ye() {
  return (Ye = e(() => {
    (O(), Ke());
  }))();
}
function Xe(e) {
  return function () {
    return this.matches(e);
  };
}
function Ze(e) {
  return function (t) {
    return t.matches(e);
  };
}
function Qe(e) {
  return function () {
    return tt.call(this.children, e);
  };
}
function $e() {
  return this.firstElementChild;
}
function et(e) {
  return this.select(e == null ? $e : Qe(typeof e == `function` ? e : Ze(e)));
}
var tt;
function nt() {
  return (nt = e(() => {
    tt = Array.prototype.find;
  }))();
}
function rt() {
  return Array.from(this.children);
}
function it(e) {
  return function () {
    return ot.call(this.children, e);
  };
}
function at(e) {
  return this.selectAll(
    e == null ? rt : it(typeof e == `function` ? e : Ze(e)),
  );
}
var ot;
function st() {
  return (st = e(() => {
    ot = Array.prototype.filter;
  }))();
}
function ct(e) {
  typeof e != `function` && (e = Xe(e));
  for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
    for (var a = t[i], o = a.length, s = (r[i] = []), c, l = 0; l < o; ++l)
      (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
  return new E(r, this._parents);
}
function lt() {
  return (lt = e(() => {
    O();
  }))();
}
function ut(e) {
  return Array(e.length);
}
function dt() {
  return new E(this._enter || this._groups.map(ut), this._parents);
}
function w(e, t) {
  ((this.ownerDocument = e.ownerDocument),
    (this.namespaceURI = e.namespaceURI),
    (this._next = null),
    (this._parent = e),
    (this.__data__ = t));
}
function ft() {
  return (ft = e(() => {
    (O(),
      (w.prototype = {
        constructor: w,
        appendChild: function (e) {
          return this._parent.insertBefore(e, this._next);
        },
        insertBefore: function (e, t) {
          return this._parent.insertBefore(e, t);
        },
        querySelector: function (e) {
          return this._parent.querySelector(e);
        },
        querySelectorAll: function (e) {
          return this._parent.querySelectorAll(e);
        },
      }));
  }))();
}
function pt(e) {
  return function () {
    return e;
  };
}
function mt(e, t, n, r, i, a) {
  for (var o = 0, s, c = t.length, l = a.length; o < l; ++o)
    (s = t[o]) ? ((s.__data__ = a[o]), (r[o] = s)) : (n[o] = new w(e, a[o]));
  for (; o < c; ++o) (s = t[o]) && (i[o] = s);
}
function ht(e, t, n, r, i, a, o) {
  var s,
    c,
    l = new Map(),
    u = t.length,
    d = a.length,
    f = Array(u),
    p;
  for (s = 0; s < u; ++s)
    (c = t[s]) &&
      ((f[s] = p = o.call(c, c.__data__, s, t) + ``),
      l.has(p) ? (i[s] = c) : l.set(p, c));
  for (s = 0; s < d; ++s)
    ((p = o.call(e, a[s], s, a) + ``),
      (c = l.get(p))
        ? ((r[s] = c), (c.__data__ = a[s]), l.delete(p))
        : (n[s] = new w(e, a[s])));
  for (s = 0; s < u; ++s) (c = t[s]) && l.get(f[s]) === c && (i[s] = c);
}
function gt(e) {
  return e.__data__;
}
function _t(e, t) {
  if (!arguments.length) return Array.from(this, gt);
  var n = t ? ht : mt,
    r = this._parents,
    i = this._groups;
  typeof e != `function` && (e = pt(e));
  for (
    var a = i.length, o = Array(a), s = Array(a), c = Array(a), l = 0;
    l < a;
    ++l
  ) {
    var u = r[l],
      d = i[l],
      f = d.length,
      p = vt(e.call(u, u && u.__data__, l, r)),
      m = p.length,
      h = (s[l] = Array(m)),
      g = (o[l] = Array(m));
    n(u, d, h, g, (c[l] = Array(f)), p, t);
    for (var _ = 0, v = 0, y, ee; _ < m; ++_)
      if ((y = h[_])) {
        for (_ >= v && (v = _ + 1); !(ee = g[v]) && ++v < m; );
        y._next = ee || null;
      }
  }
  return ((o = new E(o, r)), (o._enter = s), (o._exit = c), o);
}
function vt(e) {
  return typeof e == `object` && `length` in e ? e : Array.from(e);
}
function yt() {
  return (yt = e(() => {
    (O(), ft());
  }))();
}
function bt() {
  return new E(this._exit || this._groups.map(ut), this._parents);
}
function xt() {
  return (xt = e(() => {
    O();
  }))();
}
function St(e, t, n) {
  var r = this.enter(),
    i = this,
    a = this.exit();
  return (
    typeof e == `function`
      ? ((r = e(r)), (r &&= r.selection()))
      : (r = r.append(e + ``)),
    t != null && ((i = t(i)), (i &&= i.selection())),
    n == null ? a.remove() : n(a),
    r && i ? r.merge(i).order() : i
  );
}
function Ct(e) {
  for (
    var t = e.selection ? e.selection() : e,
      n = this._groups,
      r = t._groups,
      i = n.length,
      a = r.length,
      o = Math.min(i, a),
      s = Array(i),
      c = 0;
    c < o;
    ++c
  )
    for (
      var l = n[c], u = r[c], d = l.length, f = (s[c] = Array(d)), p, m = 0;
      m < d;
      ++m
    )
      (p = l[m] || u[m]) && (f[m] = p);
  for (; c < i; ++c) s[c] = n[c];
  return new E(s, this._parents);
}
function wt() {
  return (wt = e(() => {
    O();
  }))();
}
function Tt() {
  for (var e = this._groups, t = -1, n = e.length; ++t < n; )
    for (var r = e[t], i = r.length - 1, a = r[i], o; --i >= 0; )
      (o = r[i]) &&
        (a &&
          o.compareDocumentPosition(a) ^ 4 &&
          a.parentNode.insertBefore(o, a),
        (a = o));
  return this;
}
function Et(e) {
  e ||= Dt;
  function t(t, n) {
    return t && n ? e(t.__data__, n.__data__) : !t - !n;
  }
  for (var n = this._groups, r = n.length, i = Array(r), a = 0; a < r; ++a) {
    for (
      var o = n[a], s = o.length, c = (i[a] = Array(s)), l, u = 0;
      u < s;
      ++u
    )
      (l = o[u]) && (c[u] = l);
    c.sort(t);
  }
  return new E(i, this._parents).order();
}
function Dt(e, t) {
  return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
function Ot() {
  return (Ot = e(() => {
    O();
  }))();
}
function kt() {
  var e = arguments[0];
  return ((arguments[0] = this), e.apply(null, arguments), this);
}
function At() {
  return Array.from(this);
}
function jt() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], i = 0, a = r.length; i < a; ++i) {
      var o = r[i];
      if (o) return o;
    }
  return null;
}
function Mt() {
  let e = 0;
  for (let t of this) ++e;
  return e;
}
function Nt() {
  return !this.node();
}
function Pt(e) {
  for (var t = this._groups, n = 0, r = t.length; n < r; ++n)
    for (var i = t[n], a = 0, o = i.length, s; a < o; ++a)
      (s = i[a]) && e.call(s, s.__data__, a, i);
  return this;
}
function Ft(e) {
  return function () {
    this.removeAttribute(e);
  };
}
function It(e) {
  return function () {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Lt(e, t) {
  return function () {
    this.setAttribute(e, t);
  };
}
function Rt(e, t) {
  return function () {
    this.setAttributeNS(e.space, e.local, t);
  };
}
function zt(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    n == null ? this.removeAttribute(e) : this.setAttribute(e, n);
  };
}
function Bt(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    n == null
      ? this.removeAttributeNS(e.space, e.local)
      : this.setAttributeNS(e.space, e.local, n);
  };
}
function Vt(e, t) {
  var n = x(e);
  if (arguments.length < 2) {
    var r = this.node();
    return n.local ? r.getAttributeNS(n.space, n.local) : r.getAttribute(n);
  }
  return this.each(
    (t == null
      ? n.local
        ? It
        : Ft
      : typeof t == `function`
        ? n.local
          ? Bt
          : zt
        : n.local
          ? Rt
          : Lt)(n, t),
  );
}
function Ht() {
  return (Ht = e(() => {
    S();
  }))();
}
function Ut(e) {
  return (
    (e.ownerDocument && e.ownerDocument.defaultView) ||
    (e.document && e) ||
    e.defaultView
  );
}
function Wt(e) {
  return function () {
    this.style.removeProperty(e);
  };
}
function Gt(e, t, n) {
  return function () {
    this.style.setProperty(e, t, n);
  };
}
function Kt(e, t, n) {
  return function () {
    var r = t.apply(this, arguments);
    r == null ? this.style.removeProperty(e) : this.style.setProperty(e, r, n);
  };
}
function qt(e, t, n) {
  return arguments.length > 1
    ? this.each(
        (t == null ? Wt : typeof t == `function` ? Kt : Gt)(e, t, n ?? ``),
      )
    : T(this.node(), e);
}
function T(e, t) {
  return (
    e.style.getPropertyValue(t) ||
    Ut(e).getComputedStyle(e, null).getPropertyValue(t)
  );
}
function Jt() {
  return (Jt = e(() => {}))();
}
function Yt(e) {
  return function () {
    delete this[e];
  };
}
function Xt(e, t) {
  return function () {
    this[e] = t;
  };
}
function Zt(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    n == null ? delete this[e] : (this[e] = n);
  };
}
function Qt(e, t) {
  return arguments.length > 1
    ? this.each((t == null ? Yt : typeof t == `function` ? Zt : Xt)(e, t))
    : this.node()[e];
}
function $t() {
  return ($t = e(() => {}))();
}
function en(e) {
  return e.trim().split(/^|\s+/);
}
function tn(e) {
  return e.classList || new nn(e);
}
function nn(e) {
  ((this._node = e), (this._names = en(e.getAttribute(`class`) || ``)));
}
function rn(e, t) {
  for (var n = tn(e), r = -1, i = t.length; ++r < i; ) n.add(t[r]);
}
function an(e, t) {
  for (var n = tn(e), r = -1, i = t.length; ++r < i; ) n.remove(t[r]);
}
function on(e) {
  return function () {
    rn(this, e);
  };
}
function sn(e) {
  return function () {
    an(this, e);
  };
}
function cn(e, t) {
  return function () {
    (t.apply(this, arguments) ? rn : an)(this, e);
  };
}
function ln(e, t) {
  var n = en(e + ``);
  if (arguments.length < 2) {
    for (var r = tn(this.node()), i = -1, a = n.length; ++i < a; )
      if (!r.contains(n[i])) return !1;
    return !0;
  }
  return this.each((typeof t == `function` ? cn : t ? on : sn)(n, t));
}
function un() {
  return (un = e(() => {
    nn.prototype = {
      add: function (e) {
        this._names.indexOf(e) < 0 &&
          (this._names.push(e),
          this._node.setAttribute(`class`, this._names.join(` `)));
      },
      remove: function (e) {
        var t = this._names.indexOf(e);
        t >= 0 &&
          (this._names.splice(t, 1),
          this._node.setAttribute(`class`, this._names.join(` `)));
      },
      contains: function (e) {
        return this._names.indexOf(e) >= 0;
      },
    };
  }))();
}
function dn() {
  this.textContent = ``;
}
function fn(e) {
  return function () {
    this.textContent = e;
  };
}
function pn(e) {
  return function () {
    var t = e.apply(this, arguments);
    this.textContent = t ?? ``;
  };
}
function mn(e) {
  return arguments.length
    ? this.each(e == null ? dn : (typeof e == `function` ? pn : fn)(e))
    : this.node().textContent;
}
function hn() {
  return (hn = e(() => {}))();
}
function gn() {
  this.innerHTML = ``;
}
function _n(e) {
  return function () {
    this.innerHTML = e;
  };
}
function vn(e) {
  return function () {
    var t = e.apply(this, arguments);
    this.innerHTML = t ?? ``;
  };
}
function yn(e) {
  return arguments.length
    ? this.each(e == null ? gn : (typeof e == `function` ? vn : _n)(e))
    : this.node().innerHTML;
}
function bn() {
  return (bn = e(() => {}))();
}
function xn() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Sn() {
  return this.each(xn);
}
function Cn() {
  return (Cn = e(() => {}))();
}
function wn() {
  this.previousSibling &&
    this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function Tn() {
  return this.each(wn);
}
function En() {
  return (En = e(() => {}))();
}
function Dn(e) {
  var t = typeof e == `function` ? e : Le(e);
  return this.select(function () {
    return this.appendChild(t.apply(this, arguments));
  });
}
function On() {
  return (On = e(() => {
    Re();
  }))();
}
function kn() {
  return null;
}
function An(e, t) {
  var n = typeof e == `function` ? e : Le(e),
    r = t == null ? kn : typeof t == `function` ? t : Be(t);
  return this.select(function () {
    return this.insertBefore(
      n.apply(this, arguments),
      r.apply(this, arguments) || null,
    );
  });
}
function jn() {
  return (jn = e(() => {
    (Re(), C());
  }))();
}
function Mn() {
  var e = this.parentNode;
  e && e.removeChild(this);
}
function Nn() {
  return this.each(Mn);
}
function Pn() {
  return (Pn = e(() => {}))();
}
function Fn() {
  var e = this.cloneNode(!1),
    t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function In() {
  var e = this.cloneNode(!0),
    t = this.parentNode;
  return t ? t.insertBefore(e, this.nextSibling) : e;
}
function Ln(e) {
  return this.select(e ? In : Fn);
}
function Rn() {
  return (Rn = e(() => {}))();
}
function zn(e) {
  return arguments.length ? this.property(`__data__`, e) : this.node().__data__;
}
function Bn(e) {
  return function (t) {
    e.call(this, t, this.__data__);
  };
}
function Vn(e) {
  return e
    .trim()
    .split(/^|\s+/)
    .map(function (e) {
      var t = ``,
        n = e.indexOf(`.`);
      return (
        n >= 0 && ((t = e.slice(n + 1)), (e = e.slice(0, n))),
        { type: e, name: t }
      );
    });
}
function Hn(e) {
  return function () {
    var t = this.__on;
    if (t) {
      for (var n = 0, r = -1, i = t.length, a; n < i; ++n)
        ((a = t[n]),
          (!e.type || a.type === e.type) && a.name === e.name
            ? this.removeEventListener(a.type, a.listener, a.options)
            : (t[++r] = a));
      ++r ? (t.length = r) : delete this.__on;
    }
  };
}
function Un(e, t, n) {
  return function () {
    var r = this.__on,
      i,
      a = Bn(t);
    if (r) {
      for (var o = 0, s = r.length; o < s; ++o)
        if ((i = r[o]).type === e.type && i.name === e.name) {
          (this.removeEventListener(i.type, i.listener, i.options),
            this.addEventListener(i.type, (i.listener = a), (i.options = n)),
            (i.value = t));
          return;
        }
    }
    (this.addEventListener(e.type, a, n),
      (i = { type: e.type, name: e.name, value: t, listener: a, options: n }),
      r ? r.push(i) : (this.__on = [i]));
  };
}
function Wn(e, t, n) {
  var r = Vn(e + ``),
    i,
    a = r.length,
    o;
  if (arguments.length < 2) {
    var s = this.node().__on;
    if (s) {
      for (var c = 0, l = s.length, u; c < l; ++c)
        for (i = 0, u = s[c]; i < a; ++i)
          if ((o = r[i]).type === u.type && o.name === u.name) return u.value;
    }
    return;
  }
  for (s = t ? Un : Hn, i = 0; i < a; ++i) this.each(s(r[i], t, n));
  return this;
}
function Gn() {
  return (Gn = e(() => {}))();
}
function Kn(e, t, n) {
  var r = Ut(e),
    i = r.CustomEvent;
  (typeof i == `function`
    ? (i = new i(t, n))
    : ((i = r.document.createEvent(`Event`)),
      n
        ? (i.initEvent(t, n.bubbles, n.cancelable), (i.detail = n.detail))
        : i.initEvent(t, !1, !1)),
    e.dispatchEvent(i));
}
function qn(e, t) {
  return function () {
    return Kn(this, e, t);
  };
}
function Jn(e, t) {
  return function () {
    return Kn(this, e, t.apply(this, arguments));
  };
}
function Yn(e, t) {
  return this.each((typeof t == `function` ? Jn : qn)(e, t));
}
function Xn() {
  return (Xn = e(() => {}))();
}
function* Zn() {
  for (var e = this._groups, t = 0, n = e.length; t < n; ++t)
    for (var r = e[t], i = 0, a = r.length, o; i < a; ++i)
      (o = r[i]) && (yield o);
}
function E(e, t) {
  ((this._groups = e), (this._parents = t));
}
function D() {
  return new E([[document.documentElement]], $n);
}
function Qn() {
  return this;
}
var $n;
function O() {
  return (O = e(() => {
    (He(),
      Ye(),
      nt(),
      st(),
      lt(),
      yt(),
      ft(),
      xt(),
      wt(),
      Ot(),
      Ht(),
      Jt(),
      $t(),
      un(),
      hn(),
      bn(),
      Cn(),
      En(),
      On(),
      jn(),
      Pn(),
      Rn(),
      Gn(),
      Xn(),
      ($n = [null]),
      (E.prototype = D.prototype =
        {
          constructor: E,
          select: Ve,
          selectAll: Je,
          selectChild: et,
          selectChildren: at,
          filter: ct,
          data: _t,
          enter: dt,
          exit: bt,
          join: St,
          merge: Ct,
          selection: Qn,
          order: Tt,
          sort: Et,
          call: kt,
          nodes: At,
          node: jt,
          size: Mt,
          empty: Nt,
          each: Pt,
          attr: Vt,
          style: qt,
          property: Qt,
          classed: ln,
          text: mn,
          html: yn,
          raise: Sn,
          lower: Tn,
          append: Dn,
          insert: An,
          remove: Nn,
          clone: Ln,
          datum: zn,
          on: Wn,
          dispatch: Yn,
          [Symbol.iterator]: Zn,
        }));
  }))();
}
function er(e, t, n, r, i, a) {
  var o, s, c;
  return (
    (o = Math.sqrt(e * e + t * t)) && ((e /= o), (t /= o)),
    (c = e * n + t * r) && ((n -= e * c), (r -= t * c)),
    (s = Math.sqrt(n * n + r * r)) && ((n /= s), (r /= s), (c /= s)),
    e * r < t * n && ((e = -e), (t = -t), (c = -c), (o = -o)),
    {
      translateX: i,
      translateY: a,
      rotate: Math.atan2(t, e) * k,
      skewX: Math.atan(c) * k,
      scaleX: o,
      scaleY: s,
    }
  );
}
var k, tr;
function nr() {
  return (nr = e(() => {
    ((k = 180 / Math.PI),
      (tr = {
        translateX: 0,
        translateY: 0,
        rotate: 0,
        skewX: 0,
        scaleX: 1,
        scaleY: 1,
      }));
  }))();
}
function rr(e) {
  let t = new (typeof DOMMatrix == `function` ? DOMMatrix : WebKitCSSMatrix)(
    e + ``,
  );
  return t.isIdentity ? tr : er(t.a, t.b, t.c, t.d, t.e, t.f);
}
function ir(e) {
  return e == null ||
    ((A ||= document.createElementNS(`http://www.w3.org/2000/svg`, `g`)),
    A.setAttribute(`transform`, e),
    !(e = A.transform.baseVal.consolidate()))
    ? tr
    : ((e = e.matrix), er(e.a, e.b, e.c, e.d, e.e, e.f));
}
var A;
function ar() {
  return (ar = e(() => {
    nr();
  }))();
}
function or(e, t, n, r) {
  function i(e) {
    return e.length ? e.pop() + ` ` : ``;
  }
  function a(e, r, i, a, o, c) {
    if (e !== i || r !== a) {
      var l = o.push(`translate(`, null, t, null, n);
      c.push({ i: l - 4, x: s(e, i) }, { i: l - 2, x: s(r, a) });
    } else (i || a) && o.push(`translate(` + i + t + a + n);
  }
  function o(e, t, n, a) {
    e === t
      ? t && n.push(i(n) + `rotate(` + t + r)
      : (e - t > 180 ? (t += 360) : t - e > 180 && (e += 360),
        a.push({ i: n.push(i(n) + `rotate(`, null, r) - 2, x: s(e, t) }));
  }
  function c(e, t, n, a) {
    e === t
      ? t && n.push(i(n) + `skewX(` + t + r)
      : a.push({ i: n.push(i(n) + `skewX(`, null, r) - 2, x: s(e, t) });
  }
  function l(e, t, n, r, a, o) {
    if (e !== n || t !== r) {
      var c = a.push(i(a) + `scale(`, null, `,`, null, `)`);
      o.push({ i: c - 4, x: s(e, n) }, { i: c - 2, x: s(t, r) });
    } else (n !== 1 || r !== 1) && a.push(i(a) + `scale(` + n + `,` + r + `)`);
  }
  return function (t, n) {
    var r = [],
      i = [];
    return (
      (t = e(t)),
      (n = e(n)),
      a(t.translateX, t.translateY, n.translateX, n.translateY, r, i),
      o(t.rotate, n.rotate, r, i),
      c(t.skewX, n.skewX, r, i),
      l(t.scaleX, t.scaleY, n.scaleX, n.scaleY, r, i),
      (t = n = null),
      function (e) {
        for (var t = -1, n = i.length, a; ++t < n; ) r[(a = i[t]).i] = a.x(e);
        return r.join(``);
      }
    );
  };
}
var sr, cr;
function lr() {
  return (lr = e(() => {
    (ar(), (sr = or(rr, `px, `, `px)`, `deg)`)), (cr = or(ir, `, `, `)`, `)`)));
  }))();
}
function ur() {
  return (z ||= (H(dr), V.now() + B));
}
function dr() {
  z = 0;
}
function j() {
  this._call = this._time = this._next = null;
}
function fr(e, t, n) {
  var r = new j();
  return (r.restart(e, t, n), r);
}
function pr() {
  (ur(), ++N);
  for (var e = I, t; e; )
    ((t = z - e._time) >= 0 && e._call.call(void 0, t), (e = e._next));
  --N;
}
function mr() {
  ((z = (R = V.now()) + B), (N = P = 0));
  try {
    pr();
  } finally {
    ((N = 0), gr(), (z = 0));
  }
}
function hr() {
  var e = V.now(),
    t = e - R;
  t > _r && ((B -= t), (R = e));
}
function gr() {
  for (var e, t = I, n, r = 1 / 0; t; )
    t._call
      ? (r > t._time && (r = t._time), (e = t), (t = t._next))
      : ((n = t._next), (t._next = null), (t = e ? (e._next = n) : (I = n)));
  ((L = e), M(r));
}
function M(e) {
  N ||
    ((P &&= clearTimeout(P)),
    e - z > 24
      ? (e < 1 / 0 && (P = setTimeout(mr, e - V.now() - B)),
        (F &&= clearInterval(F)))
      : ((F ||= ((R = V.now()), setInterval(hr, _r))), (N = 1), H(mr)));
}
var N, P, F, _r, I, L, R, z, B, V, H;
function U() {
  return (U = e(() => {
    ((N = 0),
      (P = 0),
      (F = 0),
      (_r = 1e3),
      (R = 0),
      (z = 0),
      (B = 0),
      (V =
        typeof performance == `object` && performance.now ? performance : Date),
      (H =
        typeof window == `object` && window.requestAnimationFrame
          ? window.requestAnimationFrame.bind(window)
          : function (e) {
              setTimeout(e, 17);
            }),
      (j.prototype = fr.prototype =
        {
          constructor: j,
          restart: function (e, t, n) {
            if (typeof e != `function`)
              throw TypeError(`callback is not a function`);
            ((n = (n == null ? ur() : +n) + (t == null ? 0 : +t)),
              !this._next &&
                L !== this &&
                (L ? (L._next = this) : (I = this), (L = this)),
              (this._call = e),
              (this._time = n),
              M());
          },
          stop: function () {
            this._call && ((this._call = null), (this._time = 1 / 0), M());
          },
        }));
  }))();
}
function vr(e, t, n) {
  var r = new j();
  return (
    (t = t == null ? 0 : +t),
    r.restart(
      (n) => {
        (r.stop(), e(n + t));
      },
      t,
      n,
    ),
    r
  );
}
function yr() {
  return (yr = e(() => {
    U();
  }))();
}
function W(e, t, n, r, i, a) {
  var o = e.__transition;
  if (!o) e.__transition = {};
  else if (n in o) return;
  xr(e, n, {
    name: t,
    index: r,
    group: i,
    on: Sr,
    tween: Cr,
    time: a.time,
    delay: a.delay,
    duration: a.duration,
    ease: a.ease,
    timer: null,
    state: 0,
  });
}
function br(e, t) {
  var n = K(e, t);
  if (n.state > 0) throw Error(`too late; already scheduled`);
  return n;
}
function G(e, t) {
  var n = K(e, t);
  if (n.state > 3) throw Error(`too late; already running`);
  return n;
}
function K(e, t) {
  var n = e.__transition;
  if (!n || !(n = n[t])) throw Error(`transition not found`);
  return n;
}
function xr(e, t, n) {
  var r = e.__transition,
    i;
  ((r[t] = n), (n.timer = fr(a, 0, n.time)));
  function a(e) {
    ((n.state = 1),
      n.timer.restart(o, n.delay, n.time),
      n.delay <= e && o(e - n.delay));
  }
  function o(a) {
    var l, u, d, f;
    if (n.state !== 1) return c();
    for (l in r)
      if (((f = r[l]), f.name === n.name)) {
        if (f.state === 3) return vr(o);
        f.state === 4
          ? ((f.state = 6),
            f.timer.stop(),
            f.on.call(`interrupt`, e, e.__data__, f.index, f.group),
            delete r[l])
          : +l < t &&
            ((f.state = 6),
            f.timer.stop(),
            f.on.call(`cancel`, e, e.__data__, f.index, f.group),
            delete r[l]);
      }
    if (
      (vr(function () {
        n.state === 3 &&
          ((n.state = 4), n.timer.restart(s, n.delay, n.time), s(a));
      }),
      (n.state = 2),
      n.on.call(`start`, e, e.__data__, n.index, n.group),
      n.state === 2)
    ) {
      for (
        n.state = 3, i = Array((d = n.tween.length)), l = 0, u = -1;
        l < d;
        ++l
      )
        (f = n.tween[l].value.call(e, e.__data__, n.index, n.group)) &&
          (i[++u] = f);
      i.length = u + 1;
    }
  }
  function s(t) {
    for (
      var r =
          t < n.duration
            ? n.ease.call(null, t / n.duration)
            : (n.timer.restart(c), (n.state = 5), 1),
        a = -1,
        o = i.length;
      ++a < o;

    )
      i[a].call(e, r);
    n.state === 5 && (n.on.call(`end`, e, e.__data__, n.index, n.group), c());
  }
  function c() {
    for (var i in ((n.state = 6), n.timer.stop(), delete r[t], r)) return;
    delete e.__transition;
  }
}
var Sr, Cr;
function q() {
  return (q = e(() => {
    (je(),
      U(),
      yr(),
      (Sr = Ee(`start`, `end`, `cancel`, `interrupt`)),
      (Cr = []));
  }))();
}
function wr(e, t) {
  var n = e.__transition,
    r,
    i,
    a = !0,
    o;
  if (n) {
    for (o in ((t = t == null ? null : t + ``), n)) {
      if ((r = n[o]).name !== t) {
        a = !1;
        continue;
      }
      ((i = r.state > 2 && r.state < 5),
        (r.state = 6),
        r.timer.stop(),
        r.on.call(i ? `interrupt` : `cancel`, e, e.__data__, r.index, r.group),
        delete n[o]);
    }
    a && delete e.__transition;
  }
}
function Tr() {
  return (Tr = e(() => {
    q();
  }))();
}
function Er(e) {
  return this.each(function () {
    wr(this, e);
  });
}
function Dr() {
  return (Dr = e(() => {
    Tr();
  }))();
}
function Or(e, t) {
  var n, r;
  return function () {
    var i = G(this, e),
      a = i.tween;
    if (a !== n) {
      r = n = a;
      for (var o = 0, s = r.length; o < s; ++o)
        if (r[o].name === t) {
          ((r = r.slice()), r.splice(o, 1));
          break;
        }
    }
    i.tween = r;
  };
}
function kr(e, t, n) {
  var r, i;
  if (typeof n != `function`) throw Error();
  return function () {
    var a = G(this, e),
      o = a.tween;
    if (o !== r) {
      i = (r = o).slice();
      for (var s = { name: t, value: n }, c = 0, l = i.length; c < l; ++c)
        if (i[c].name === t) {
          i[c] = s;
          break;
        }
      c === l && i.push(s);
    }
    a.tween = i;
  };
}
function Ar(e, t) {
  var n = this._id;
  if (((e += ``), arguments.length < 2)) {
    for (var r = K(this.node(), n).tween, i = 0, a = r.length, o; i < a; ++i)
      if ((o = r[i]).name === e) return o.value;
    return null;
  }
  return this.each((t == null ? Or : kr)(n, e, t));
}
function jr(e, t, n) {
  var r = e._id;
  return (
    e.each(function () {
      var e = G(this, r);
      (e.value ||= {})[t] = n.apply(this, arguments);
    }),
    function (e) {
      return K(e, r).value[t];
    }
  );
}
function J() {
  return (J = e(() => {
    q();
  }))();
}
function Mr(e, t) {
  var n;
  return (
    typeof t == `number`
      ? s
      : t instanceof c
        ? u
        : (n = c(t))
          ? ((t = n), u)
          : l
  )(e, t);
}
function Nr() {
  return (Nr = e(() => {
    (o(), a(), d());
  }))();
}
function Pr(e) {
  return function () {
    this.removeAttribute(e);
  };
}
function Fr(e) {
  return function () {
    this.removeAttributeNS(e.space, e.local);
  };
}
function Ir(e, t, n) {
  var r,
    i = n + ``,
    a;
  return function () {
    var o = this.getAttribute(e);
    return o === i ? null : o === r ? a : (a = t((r = o), n));
  };
}
function Lr(e, t, n) {
  var r,
    i = n + ``,
    a;
  return function () {
    var o = this.getAttributeNS(e.space, e.local);
    return o === i ? null : o === r ? a : (a = t((r = o), n));
  };
}
function Rr(e, t, n) {
  var r, i, a;
  return function () {
    var o,
      s = n(this),
      c;
    return s == null
      ? void this.removeAttribute(e)
      : ((o = this.getAttribute(e)),
        (c = s + ``),
        o === c
          ? null
          : o === r && c === i
            ? a
            : ((i = c), (a = t((r = o), s))));
  };
}
function zr(e, t, n) {
  var r, i, a;
  return function () {
    var o,
      s = n(this),
      c;
    return s == null
      ? void this.removeAttributeNS(e.space, e.local)
      : ((o = this.getAttributeNS(e.space, e.local)),
        (c = s + ``),
        o === c
          ? null
          : o === r && c === i
            ? a
            : ((i = c), (a = t((r = o), s))));
  };
}
function Br(e, t) {
  var n = x(e),
    r = n === `transform` ? cr : Mr;
  return this.attrTween(
    e,
    typeof t == `function`
      ? (n.local ? zr : Rr)(n, r, jr(this, `attr.` + e, t))
      : t == null
        ? (n.local ? Fr : Pr)(n)
        : (n.local ? Lr : Ir)(n, r, t),
  );
}
function Vr() {
  return (Vr = e(() => {
    (lr(), S(), J(), Nr());
  }))();
}
function Hr(e, t) {
  return function (n) {
    this.setAttribute(e, t.call(this, n));
  };
}
function Ur(e, t) {
  return function (n) {
    this.setAttributeNS(e.space, e.local, t.call(this, n));
  };
}
function Wr(e, t) {
  var n, r;
  function i() {
    var i = t.apply(this, arguments);
    return (i !== r && (n = (r = i) && Ur(e, i)), n);
  }
  return ((i._value = t), i);
}
function Gr(e, t) {
  var n, r;
  function i() {
    var i = t.apply(this, arguments);
    return (i !== r && (n = (r = i) && Hr(e, i)), n);
  }
  return ((i._value = t), i);
}
function Kr(e, t) {
  var n = `attr.` + e;
  if (arguments.length < 2) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != `function`) throw Error();
  var r = x(e);
  return this.tween(n, (r.local ? Wr : Gr)(r, t));
}
function qr() {
  return (qr = e(() => {
    S();
  }))();
}
function Jr(e, t) {
  return function () {
    br(this, e).delay = +t.apply(this, arguments);
  };
}
function Yr(e, t) {
  return (
    (t = +t),
    function () {
      br(this, e).delay = t;
    }
  );
}
function Xr(e) {
  var t = this._id;
  return arguments.length
    ? this.each((typeof e == `function` ? Jr : Yr)(t, e))
    : K(this.node(), t).delay;
}
function Zr() {
  return (Zr = e(() => {
    q();
  }))();
}
function Qr(e, t) {
  return function () {
    G(this, e).duration = +t.apply(this, arguments);
  };
}
function $r(e, t) {
  return (
    (t = +t),
    function () {
      G(this, e).duration = t;
    }
  );
}
function ei(e) {
  var t = this._id;
  return arguments.length
    ? this.each((typeof e == `function` ? Qr : $r)(t, e))
    : K(this.node(), t).duration;
}
function ti() {
  return (ti = e(() => {
    q();
  }))();
}
function ni(e, t) {
  if (typeof t != `function`) throw Error();
  return function () {
    G(this, e).ease = t;
  };
}
function ri(e) {
  var t = this._id;
  return arguments.length ? this.each(ni(t, e)) : K(this.node(), t).ease;
}
function ii() {
  return (ii = e(() => {
    q();
  }))();
}
function ai(e, t) {
  return function () {
    var n = t.apply(this, arguments);
    if (typeof n != `function`) throw Error();
    G(this, e).ease = n;
  };
}
function oi(e) {
  if (typeof e != `function`) throw Error();
  return this.each(ai(this._id, e));
}
function si() {
  return (si = e(() => {
    q();
  }))();
}
function ci(e) {
  typeof e != `function` && (e = Xe(e));
  for (var t = this._groups, n = t.length, r = Array(n), i = 0; i < n; ++i)
    for (var a = t[i], o = a.length, s = (r[i] = []), c, l = 0; l < o; ++l)
      (c = a[l]) && e.call(c, c.__data__, l, a) && s.push(c);
  return new Y(r, this._parents, this._name, this._id);
}
function li() {
  return (li = e(() => {
    Z();
  }))();
}
function ui(e) {
  if (e._id !== this._id) throw Error();
  for (
    var t = this._groups,
      n = e._groups,
      r = t.length,
      i = n.length,
      a = Math.min(r, i),
      o = Array(r),
      s = 0;
    s < a;
    ++s
  )
    for (
      var c = t[s], l = n[s], u = c.length, d = (o[s] = Array(u)), f, p = 0;
      p < u;
      ++p
    )
      (f = c[p] || l[p]) && (d[p] = f);
  for (; s < r; ++s) o[s] = t[s];
  return new Y(o, this._parents, this._name, this._id);
}
function di() {
  return (di = e(() => {
    Z();
  }))();
}
function fi(e) {
  return (e + ``)
    .trim()
    .split(/^|\s+/)
    .every(function (e) {
      var t = e.indexOf(`.`);
      return (t >= 0 && (e = e.slice(0, t)), !e || e === `start`);
    });
}
function pi(e, t, n) {
  var r,
    i,
    a = fi(t) ? br : G;
  return function () {
    var o = a(this, e),
      s = o.on;
    (s !== r && (i = (r = s).copy()).on(t, n), (o.on = i));
  };
}
function mi(e, t) {
  var n = this._id;
  return arguments.length < 2
    ? K(this.node(), n).on.on(e)
    : this.each(pi(n, e, t));
}
function hi() {
  return (hi = e(() => {
    q();
  }))();
}
function gi(e) {
  return function () {
    var t = this.parentNode;
    for (var n in this.__transition) if (+n !== e) return;
    t && t.removeChild(this);
  };
}
function _i() {
  return this.on(`end.remove`, gi(this._id));
}
function vi() {
  return (vi = e(() => {}))();
}
function yi(e) {
  var t = this._name,
    n = this._id;
  typeof e != `function` && (e = Be(e));
  for (var r = this._groups, i = r.length, a = Array(i), o = 0; o < i; ++o)
    for (
      var s = r[o], c = s.length, l = (a[o] = Array(c)), u, d, f = 0;
      f < c;
      ++f
    )
      (u = s[f]) &&
        (d = e.call(u, u.__data__, f, s)) &&
        (`__data__` in u && (d.__data__ = u.__data__),
        (l[f] = d),
        W(l[f], t, n, f, l, K(u, n)));
  return new Y(a, this._parents, t, n);
}
function bi() {
  return (bi = e(() => {
    (C(), Z(), q());
  }))();
}
function xi(e) {
  var t = this._name,
    n = this._id;
  typeof e != `function` && (e = Ge(e));
  for (var r = this._groups, i = r.length, a = [], o = [], s = 0; s < i; ++s)
    for (var c = r[s], l = c.length, u, d = 0; d < l; ++d)
      if ((u = c[d])) {
        for (
          var f = e.call(u, u.__data__, d, c),
            p,
            m = K(u, n),
            h = 0,
            g = f.length;
          h < g;
          ++h
        )
          (p = f[h]) && W(p, t, n, h, f, m);
        (a.push(f), o.push(u));
      }
  return new Y(a, o, t, n);
}
function Si() {
  return (Si = e(() => {
    (Ke(), Z(), q());
  }))();
}
function Ci() {
  return new wi(this._groups, this._parents);
}
var wi;
function Ti() {
  return (Ti = e(() => {
    (O(), (wi = D.prototype.constructor));
  }))();
}
function Ei(e, t) {
  var n, r, i;
  return function () {
    var a = T(this, e),
      o = (this.style.removeProperty(e), T(this, e));
    return a === o ? null : a === n && o === r ? i : (i = t((n = a), (r = o)));
  };
}
function Di(e) {
  return function () {
    this.style.removeProperty(e);
  };
}
function Oi(e, t, n) {
  var r,
    i = n + ``,
    a;
  return function () {
    var o = T(this, e);
    return o === i ? null : o === r ? a : (a = t((r = o), n));
  };
}
function ki(e, t, n) {
  var r, i, a;
  return function () {
    var o = T(this, e),
      s = n(this),
      c = s + ``;
    return (
      s ?? (c = s = (this.style.removeProperty(e), T(this, e))),
      o === c ? null : o === r && c === i ? a : ((i = c), (a = t((r = o), s)))
    );
  };
}
function Ai(e, t) {
  var n,
    r,
    i,
    a = `style.` + t,
    o = `end.` + a,
    s;
  return function () {
    var c = G(this, e),
      l = c.on,
      u = c.value[a] == null ? (s ||= Di(t)) : void 0;
    ((l !== n || i !== u) && (r = (n = l).copy()).on(o, (i = u)), (c.on = r));
  };
}
function ji(e, t, n) {
  var r = (e += ``) == `transform` ? sr : Mr;
  return t == null
    ? this.styleTween(e, Ei(e, r)).on(`end.style.` + e, Di(e))
    : typeof t == `function`
      ? this.styleTween(e, ki(e, r, jr(this, `style.` + e, t))).each(
          Ai(this._id, e),
        )
      : this.styleTween(e, Oi(e, r, t), n).on(`end.style.` + e, null);
}
function Mi() {
  return (Mi = e(() => {
    (lr(), Jt(), q(), J(), Nr());
  }))();
}
function Ni(e, t, n) {
  return function (r) {
    this.style.setProperty(e, t.call(this, r), n);
  };
}
function Pi(e, t, n) {
  var r, i;
  function a() {
    var a = t.apply(this, arguments);
    return (a !== i && (r = (i = a) && Ni(e, a, n)), r);
  }
  return ((a._value = t), a);
}
function Fi(e, t, n) {
  var r = `style.` + (e += ``);
  if (arguments.length < 2) return (r = this.tween(r)) && r._value;
  if (t == null) return this.tween(r, null);
  if (typeof t != `function`) throw Error();
  return this.tween(r, Pi(e, t, n ?? ``));
}
function Ii() {
  return (Ii = e(() => {}))();
}
function Li(e) {
  return function () {
    this.textContent = e;
  };
}
function Ri(e) {
  return function () {
    var t = e(this);
    this.textContent = t ?? ``;
  };
}
function zi(e) {
  return this.tween(
    `text`,
    typeof e == `function`
      ? Ri(jr(this, `text`, e))
      : Li(e == null ? `` : e + ``),
  );
}
function Bi() {
  return (Bi = e(() => {
    J();
  }))();
}
function Vi(e) {
  return function (t) {
    this.textContent = e.call(this, t);
  };
}
function Hi(e) {
  var t, n;
  function r() {
    var r = e.apply(this, arguments);
    return (r !== n && (t = (n = r) && Vi(r)), t);
  }
  return ((r._value = e), r);
}
function Ui(e) {
  var t = `text`;
  if (arguments.length < 1) return (t = this.tween(t)) && t._value;
  if (e == null) return this.tween(t, null);
  if (typeof e != `function`) throw Error();
  return this.tween(t, Hi(e));
}
function Wi() {
  return (Wi = e(() => {}))();
}
function Gi() {
  for (
    var e = this._name,
      t = this._id,
      n = Yi(),
      r = this._groups,
      i = r.length,
      a = 0;
    a < i;
    ++a
  )
    for (var o = r[a], s = o.length, c, l = 0; l < s; ++l)
      if ((c = o[l])) {
        var u = K(c, t);
        W(c, e, n, l, o, {
          time: u.time + u.delay + u.duration,
          delay: 0,
          duration: u.duration,
          ease: u.ease,
        });
      }
  return new Y(r, this._parents, e, n);
}
function Ki() {
  return (Ki = e(() => {
    (Z(), q());
  }))();
}
function qi() {
  var e,
    t,
    n = this,
    r = n._id,
    i = n.size();
  return new Promise(function (a, o) {
    var s = { value: o },
      c = {
        value: function () {
          --i === 0 && a();
        },
      };
    (n.each(function () {
      var n = G(this, r),
        i = n.on;
      (i !== e &&
        ((t = (e = i).copy()),
        t._.cancel.push(s),
        t._.interrupt.push(s),
        t._.end.push(c)),
        (n.on = t));
    }),
      i === 0 && a());
  });
}
function Ji() {
  return (Ji = e(() => {
    q();
  }))();
}
function Y(e, t, n, r) {
  ((this._groups = e), (this._parents = t), (this._name = n), (this._id = r));
}
function Yi() {
  return ++Xi;
}
var Xi, X;
function Z() {
  return (Z = e(() => {
    (O(),
      Vr(),
      qr(),
      Zr(),
      ti(),
      ii(),
      si(),
      li(),
      di(),
      hi(),
      vi(),
      bi(),
      Si(),
      Ti(),
      Mi(),
      Ii(),
      Bi(),
      Wi(),
      Ki(),
      J(),
      Ji(),
      (Xi = 0),
      (X = D.prototype),
      (Y.prototype = {
        constructor: Y,
        select: yi,
        selectAll: xi,
        selectChild: X.selectChild,
        selectChildren: X.selectChildren,
        filter: ci,
        merge: ui,
        selection: Ci,
        transition: Gi,
        call: X.call,
        nodes: X.nodes,
        node: X.node,
        size: X.size,
        empty: X.empty,
        each: X.each,
        on: mi,
        attr: Br,
        attrTween: Kr,
        style: ji,
        styleTween: Fi,
        text: zi,
        textTween: Ui,
        remove: _i,
        tween: Ar,
        delay: Xr,
        duration: ei,
        ease: ri,
        easeVarying: oi,
        end: qi,
        [Symbol.iterator]: X[Symbol.iterator],
      }));
  }))();
}
function Zi(e) {
  return ((e *= 2) <= 1 ? e * e * e : (e -= 2) * e * e + 2) / 2;
}
function Qi(e, t) {
  for (var n; !(n = e.__transition) || !(n = n[t]); )
    if (!(e = e.parentNode)) throw Error(`transition ${t} not found`);
  return n;
}
function $i(e) {
  var t, n;
  e instanceof Y
    ? ((t = e._id), (e = e._name))
    : ((t = Yi()), ((n = ea).time = ur()), (e = e == null ? null : e + ``));
  for (var r = this._groups, i = r.length, a = 0; a < i; ++a)
    for (var o = r[a], s = o.length, c, l = 0; l < s; ++l)
      (c = o[l]) && W(c, e, t, l, o, n || Qi(c, t));
  return new Y(r, this._parents, e, t);
}
var ea;
function ta() {
  return (ta = e(() => {
    (Z(), q(), U(), (ea = { time: null, delay: 0, duration: 250, ease: Zi }));
  }))();
}
function na() {
  return (na = e(() => {
    (O(),
      Dr(),
      ta(),
      (D.prototype.interrupt = Er),
      (D.prototype.transition = $i));
  }))();
}
function Q() {
  return (Q = e(() => {
    na();
  }))();
}
function ra(e) {
  return { type: e };
}
var ia, aa, oa;
function sa() {
  return (sa = e(() => {
    (Q(),
      ({ abs: ia, max: aa, min: oa } = Math),
      [`w`, `e`].map(ra),
      [`n`, `s`].map(ra),
      [`n`, `w`, `e`, `s`, `nw`, `ne`, `sw`, `se`].map(ra));
  }))();
}
function ca() {
  return (ca = e(() => {
    sa();
  }))();
}
function $(e, t, n) {
  ((this.k = e), (this.x = t), (this.y = n));
}
function la() {
  return (la = e(() => {
    (($.prototype = {
      constructor: $,
      scale: function (e) {
        return e === 1 ? this : new $(this.k * e, this.x, this.y);
      },
      translate: function (e, t) {
        return (e === 0) & (t === 0)
          ? this
          : new $(this.k, this.x + this.k * e, this.y + this.k * t);
      },
      apply: function (e) {
        return [e[0] * this.k + this.x, e[1] * this.k + this.y];
      },
      applyX: function (e) {
        return e * this.k + this.x;
      },
      applyY: function (e) {
        return e * this.k + this.y;
      },
      invert: function (e) {
        return [(e[0] - this.x) / this.k, (e[1] - this.y) / this.k];
      },
      invertX: function (e) {
        return (e - this.x) / this.k;
      },
      invertY: function (e) {
        return (e - this.y) / this.k;
      },
      rescaleX: function (e) {
        return e
          .copy()
          .domain(e.range().map(this.invertX, this).map(e.invert, e));
      },
      rescaleY: function (e) {
        return e
          .copy()
          .domain(e.range().map(this.invertY, this).map(e.invert, e));
      },
      toString: function () {
        return `translate(` + this.x + `,` + this.y + `) scale(` + this.k + `)`;
      },
    }),
      new $(1, 0, 0),
      $.prototype);
  }))();
}
function ua() {
  return (ua = e(() => {
    (Q(), la());
  }))();
}
function da() {
  return (da = e(() => {
    (ua(), la());
  }))();
}
function fa() {
  return (fa = e(() => {
    (we(),
      ca(),
      f(),
      m(),
      p(),
      Te(),
      r(),
      t(),
      n(),
      ne(),
      ie(),
      i(),
      ae(),
      se(),
      ce(),
      de(),
      he(),
      fe(),
      ue(),
      _e(),
      ye(),
      ve(),
      xe(),
      be(),
      ge(),
      Se(),
      pe(),
      oe(),
      Ce(),
      le(),
      me(),
      _(),
      v(),
      h(),
      g(),
      re(),
      ee(),
      y(),
      te(),
      Q(),
      da());
  }))();
}
export { $n as i, E as n, O as r, fa as t };
//# sourceMappingURL=src-f675cd36b3cb.js.map
