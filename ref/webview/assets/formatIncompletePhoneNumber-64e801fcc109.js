import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A as t,
  C as n,
  D as r,
  E as i,
  F as a,
  H as o,
  I as s,
  L as c,
  M as l,
  N as u,
  P as d,
  S as f,
  T as p,
  V as m,
  _ as h,
  b as ee,
  d as g,
  f as te,
  g as _,
  h as ne,
  j as re,
  k as ie,
  m as ae,
  p as oe,
  u as v,
  v as se,
  w as ce,
  x as le,
  y as ue,
  z as de,
} from "./parsePhoneNumber-d60824298d64.js";
function y(e) {
  "@babel/helpers - typeof";
  return (
    (y =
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
    y(e)
  );
}
function fe(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function pe(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, he(r.key), r));
  }
}
function me(e, t, n) {
  return (
    t && pe(e.prototype, t),
    n && pe(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function he(e) {
  var t = ge(e, `string`);
  return y(t) == `symbol` ? t : t + ``;
}
function ge(e, t) {
  if (y(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (y(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var _e;
function b() {
  return (b = e(() => {
    _e = (function () {
      function e(t) {
        var n = t.onCountryChange,
          r = t.onCallingCodeChange;
        (fe(this, e),
          (this.onCountryChange = n),
          (this.onCallingCodeChange = r));
      }
      return me(e, [
        {
          key: `reset`,
          value: function (e) {
            var t = e.country,
              n = e.callingCode;
            ((this.international = !1),
              (this.missingPlus = !1),
              (this.IDDPrefix = void 0),
              (this.callingCode = void 0),
              (this.digits = ``),
              this.resetNationalSignificantNumber(),
              this.initCountryAndCallingCode(t, n));
          },
        },
        {
          key: `resetNationalSignificantNumber`,
          value: function () {
            ((this.nationalSignificantNumber = this.getNationalDigits()),
              (this.nationalSignificantNumberIsModified = !1),
              (this.nationalPrefix = void 0),
              (this.carrierCode = void 0),
              (this.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix =
                void 0));
          },
        },
        {
          key: `update`,
          value: function (e) {
            for (var t = 0, n = Object.keys(e); t < n.length; t++) {
              var r = n[t];
              this[r] = e[r];
            }
          },
        },
        {
          key: `initCountryAndCallingCode`,
          value: function (e, t) {
            (this.setCountry(e), this.setCallingCode(t));
          },
        },
        {
          key: `setCountry`,
          value: function (e) {
            ((this.country = e), this.onCountryChange(e));
          },
        },
        {
          key: `setCallingCode`,
          value: function (e) {
            ((this.callingCode = e), this.onCallingCodeChange(e, this.country));
          },
        },
        {
          key: `startInternationalNumber`,
          value: function (e, t) {
            ((this.international = !0), this.initCountryAndCallingCode(e, t));
          },
        },
        {
          key: `appendDigits`,
          value: function (e) {
            this.digits += e;
          },
        },
        {
          key: `appendNationalSignificantNumberDigits`,
          value: function (e) {
            this.nationalSignificantNumber += e;
          },
        },
        {
          key: `getNationalDigits`,
          value: function () {
            return this.international
              ? this.digits.slice(
                  (this.IDDPrefix ? this.IDDPrefix.length : 0) +
                    (this.callingCode ? this.callingCode.length : 0),
                )
              : this.digits;
          },
        },
        {
          key: `getDigitsWithoutInternationalPrefix`,
          value: function () {
            return this.international && this.IDDPrefix
              ? this.digits.slice(this.IDDPrefix.length)
              : this.digits;
          },
        },
      ]);
    })();
  }))();
}
function ve(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ye(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ye(e, t) {
  if (e) {
    if (typeof e == `string`) return x(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? x(e, t)
          : void 0
    );
  }
}
function x(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function S(e, t) {
  if (t < 1) return ``;
  for (var n = ``; t > 1; ) (t & 1 && (n += e), (t >>= 1), (e += e));
  return n + e;
}
function be(e, t) {
  return (e[t] === `)` && t++, xe(e.slice(0, t)));
}
function xe(e) {
  for (var t = [], n = 0; n < e.length; )
    (e[n] === `(` ? t.push(n) : e[n] === `)` && t.pop(), n++);
  var r = 0,
    i = ``;
  t.push(e.length);
  for (var a = 0, o = t; a < o.length; a++) {
    var s = o[a];
    ((i += e.slice(r, s)), (r = s + 1));
  }
  return i;
}
function Se(e, t, n) {
  for (var r = ve(n.split(``)), i; !(i = r()).done; ) {
    var a = i.value;
    if (e.slice(t + 1).search(C) < 0) return;
    ((t = e.search(C)), (e = e.replace(C, a)));
  }
  return [e, t];
}
var C;
function Ce() {
  return (Ce = e(() => {
    C = RegExp(`x`);
  }))();
}
function we(e, t, n) {
  var r = n.metadata,
    i = n.shouldTryNationalPrefixFormattingRule,
    a = n.getSeparatorAfterNationalPrefix;
  if (RegExp(`^(?:${t.pattern()})\$`).test(e.nationalSignificantNumber))
    return Ee(e, t, {
      metadata: r,
      shouldTryNationalPrefixFormattingRule: i,
      getSeparatorAfterNationalPrefix: a,
    });
}
function Te(e, t) {
  return a(e, void 0, t) === `IS_POSSIBLE`;
}
function Ee(e, t, n) {
  var r = n.metadata,
    i = n.shouldTryNationalPrefixFormattingRule,
    a = n.getSeparatorAfterNationalPrefix;
  if (
    (e.nationalSignificantNumber,
    e.international,
    e.nationalPrefix,
    e.carrierCode,
    i(t))
  ) {
    var o = De(e, t, {
      useNationalPrefixFormattingRule: !0,
      getSeparatorAfterNationalPrefix: a,
      metadata: r,
    });
    if (o) return o;
  }
  return De(e, t, {
    useNationalPrefixFormattingRule: !1,
    getSeparatorAfterNationalPrefix: a,
    metadata: r,
  });
}
function De(e, t, n) {
  var r = n.metadata,
    i = n.useNationalPrefixFormattingRule,
    a = n.getSeparatorAfterNationalPrefix,
    o = ne(e.nationalSignificantNumber, t, {
      carrierCode: e.carrierCode,
      useInternationalFormat: e.international,
      withNationalPrefix: i,
      metadata: r,
    });
  if (
    (i ||
      (e.nationalPrefix
        ? (o = e.nationalPrefix + a(t) + o)
        : e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix &&
          (o =
            e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix +
            ` ` +
            o)),
    Oe(o, e))
  )
    return o;
}
function Oe(e, t) {
  return g(e) === t.getNationalDigits();
}
function w() {
  return (w = e(() => {
    (s(), v(), _());
  }))();
}
function T(e) {
  "@babel/helpers - typeof";
  return (
    (T =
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
    T(e)
  );
}
function ke(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function E(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, je(r.key), r));
  }
}
function Ae(e, t, n) {
  return (
    t && E(e.prototype, t),
    n && E(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function je(e) {
  var t = Me(e, `string`);
  return T(t) == `symbol` ? t : t + ``;
}
function Me(e, t) {
  if (T(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (T(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Ne(e) {
  for (var t = [], n = 0; n < e.length; ) {
    if (e[n] === `-`) {
      if (n === 0 || n === e.length - 1)
        throw Error(`Couldn't parse a one-of set pattern: ${e}`);
      for (
        var r = e[n - 1].charCodeAt(0) + 1,
          i = e[n + 1].charCodeAt(0) - 1,
          a = r;
        a <= i;

      )
        (t.push(String.fromCharCode(a)), a++);
    } else t.push(e[n]);
    n++;
  }
  return t;
}
function D(e) {
  return e.length === 1 ? e[0] : e;
}
var O, k, A;
function j() {
  return (j = e(() => {
    ((O = (function () {
      function e() {
        ke(this, e);
      }
      return Ae(e, [
        {
          key: `parse`,
          value: function (e) {
            if (
              ((this.context = [{ or: !0, instructions: [] }]),
              this.parsePattern(e),
              this.context.length !== 1)
            )
              throw Error(
                `Non-finalized contexts left when pattern parse ended`,
              );
            var t = this.context[0],
              n = t.branches,
              r = t.instructions;
            if (n) return { op: `|`, args: n.concat([D(r)]) };
            if (r.length === 0) throw Error(`Pattern is required`);
            return r.length === 1 ? r[0] : r;
          },
        },
        {
          key: `startContext`,
          value: function (e) {
            this.context.push(e);
          },
        },
        {
          key: `endContext`,
          value: function () {
            this.context.pop();
          },
        },
        {
          key: `getContext`,
          value: function () {
            return this.context[this.context.length - 1];
          },
        },
        {
          key: `parsePattern`,
          value: function (e) {
            if (!e) throw Error(`Pattern is required`);
            var t = e.match(A);
            if (!t) {
              if (k.test(e))
                throw Error(`Illegal characters found in a pattern: ${e}`);
              this.getContext().instructions =
                this.getContext().instructions.concat(e.split(``));
              return;
            }
            var n = t[1],
              r = e.slice(0, t.index),
              i = e.slice(t.index + n.length);
            switch (n) {
              case `(?:`:
                (r && this.parsePattern(r),
                  this.startContext({
                    or: !0,
                    instructions: [],
                    branches: [],
                  }));
                break;
              case `)`:
                if (!this.getContext().or)
                  throw Error(
                    `")" operator must be preceded by "(?:" operator`,
                  );
                if (
                  (r && this.parsePattern(r),
                  this.getContext().instructions.length === 0)
                )
                  throw Error(
                    `No instructions found after "|" operator in an "or" group`,
                  );
                var a = this.getContext().branches;
                (a.push(D(this.getContext().instructions)),
                  this.endContext(),
                  this.getContext().instructions.push({ op: `|`, args: a }));
                break;
              case `|`:
                if (!this.getContext().or)
                  throw Error(
                    `"|" operator can only be used inside "or" groups`,
                  );
                if ((r && this.parsePattern(r), !this.getContext().branches)) {
                  if (this.context.length === 1)
                    this.getContext().branches = [];
                  else
                    throw Error(
                      `"branches" not found in an "or" group context`,
                    );
                }
                (this.getContext().branches.push(
                  D(this.getContext().instructions),
                ),
                  (this.getContext().instructions = []));
                break;
              case `[`:
                (r && this.parsePattern(r),
                  this.startContext({ oneOfSet: !0 }));
                break;
              case `]`:
                if (!this.getContext().oneOfSet)
                  throw Error(`"]" operator must be preceded by "[" operator`);
                (this.endContext(),
                  this.getContext().instructions.push({
                    op: `[]`,
                    args: Ne(r),
                  }));
                break;
              default:
                throw Error(`Unknown operator: ${n}`);
            }
            i && this.parsePattern(i);
          },
        },
      ]);
    })()),
      (k = /[\(\)\[\]\?\:\|]/),
      (A = RegExp(`(\\||\\(\\?\\:|\\)|\\[|\\])`)));
  }))();
}
function M(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = Pe(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Pe(e, t) {
  if (e) {
    if (typeof e == `string`) return N(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? N(e, t)
          : void 0
    );
  }
}
function N(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function P(e) {
  "@babel/helpers - typeof";
  return (
    (P =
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
    P(e)
  );
}
function Fe(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function F(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, Le(r.key), r));
  }
}
function Ie(e, t, n) {
  return (
    t && F(e.prototype, t),
    n && F(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Le(e) {
  var t = Re(e, `string`);
  return P(t) == `symbol` ? t : t + ``;
}
function Re(e, t) {
  if (P(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (P(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function I(e, t, n) {
  if (typeof t == `string`) {
    var r = e.join(``);
    return t.indexOf(r) === 0
      ? e.length === t.length
        ? { match: !0, matchedChars: e }
        : { partialMatch: !0 }
      : r.indexOf(t) === 0
        ? n && e.length > t.length
          ? { overflow: !0 }
          : { match: !0, matchedChars: e.slice(0, t.length) }
        : void 0;
  }
  if (Array.isArray(t)) {
    for (var i = e.slice(), a = 0; a < t.length; ) {
      var o = t[a],
        s = I(i, o, n && a === t.length - 1);
      if (!s) return;
      if (s.overflow) return s;
      if (s.match) {
        if (((i = i.slice(s.matchedChars.length)), i.length === 0))
          return a === t.length - 1
            ? { match: !0, matchedChars: e }
            : { partialMatch: !0 };
      } else if (s.partialMatch) return { partialMatch: !0 };
      else
        throw Error(`Unsupported match result:
${JSON.stringify(s, null, 2)}`);
      a++;
    }
    return n
      ? { overflow: !0 }
      : { match: !0, matchedChars: e.slice(0, e.length - i.length) };
  }
  switch (t.op) {
    case `|`:
      for (var c, l = M(t.args), u; !(u = l()).done; ) {
        var d = u.value,
          f = I(e, d, n);
        if (f) {
          if (f.overflow) return f;
          if (f.match) return { match: !0, matchedChars: f.matchedChars };
          if (f.partialMatch) c = !0;
          else
            throw Error(`Unsupported match result:
${JSON.stringify(f, null, 2)}`);
        }
      }
      return c ? { partialMatch: !0 } : void 0;
    case `[]`:
      for (var p = M(t.args), m; !(m = p()).done; ) {
        var h = m.value;
        if (e[0] === h)
          return e.length === 1
            ? { match: !0, matchedChars: e }
            : n
              ? { overflow: !0 }
              : { match: !0, matchedChars: [h] };
      }
      return;
    default:
      throw Error(`Unsupported instruction tree: ${t}`);
  }
}
var L;
function R() {
  return (R = e(() => {
    (j(),
      (L = (function () {
        function e(t) {
          (Fe(this, e), (this.matchTree = new O().parse(t)));
        }
        return Ie(e, [
          {
            key: `match`,
            value: function (e) {
              var t = (
                arguments.length > 1 && arguments[1] !== void 0
                  ? arguments[1]
                  : {}
              ).allowOverflow;
              if (!e) throw Error(`String is required`);
              var n = I(e.split(``), this.matchTree, !0);
              if (
                (n && n.match && delete n.matchedChars,
                !(n && n.overflow && !t))
              )
                return n;
            },
          },
        ]);
      })()));
  }))();
}
function z(e) {
  "@babel/helpers - typeof";
  return (
    (z =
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
    z(e)
  );
}
function B(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ze(e)) ||
    (t && e && typeof e.length == `number`)
  ) {
    n && (e = n);
    var r = 0;
    return function () {
      return r >= e.length ? { done: !0 } : { done: !1, value: e[r++] };
    };
  }
  throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ze(e, t) {
  if (e) {
    if (typeof e == `string`) return V(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? V(e, t)
          : void 0
    );
  }
}
function V(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Be(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function H(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, He(r.key), r));
  }
}
function Ve(e, t, n) {
  return (
    t && H(e.prototype, t),
    n && H(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function He(e) {
  var t = Ue(e, `string`);
  return z(t) == `symbol` ? t : t + ``;
}
function Ue(e, t) {
  if (z(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (z(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var U, W, G, K, We, Ge, Ke, q, qe;
function Je() {
  return (Je = e(() => {
    (Ce(),
      w(),
      R(),
      v(),
      _(),
      d(),
      se(),
      (U = `9`),
      (W = S(U, 15)),
      (G = /[- ]/),
      (K = !0),
      (We =
        K &&
        function () {
          return /\[([^\[\]])*\]/g;
        }),
      (Ge =
        K &&
        function () {
          return /\d(?=[^,}][^,}])/g;
        }),
      (Ke = RegExp(`[` + u + `]*\\$1[` + u + `]*(\\$\\d[` + u + `]*)*$`)),
      (q = 3),
      (qe = (function () {
        function e(t) {
          t.state;
          var n = t.metadata;
          (Be(this, e), (this.metadata = n), this.resetFormat());
        }
        return Ve(e, [
          {
            key: `resetFormat`,
            value: function () {
              ((this.chosenFormat = void 0),
                (this.template = void 0),
                (this.nationalNumberTemplate = void 0),
                (this.populatedNationalNumberTemplate = void 0),
                (this.populatedNationalNumberTemplatePosition = -1));
            },
          },
          {
            key: `reset`,
            value: function (e, t) {
              (this.resetFormat(),
                e
                  ? ((this.isNANP = e.callingCode() === `1`),
                    (this.matchingFormats = e.formats()),
                    t.nationalSignificantNumber &&
                      this.narrowDownMatchingFormats(t))
                  : ((this.isNANP = void 0), (this.matchingFormats = [])));
            },
          },
          {
            key: `format`,
            value: function (e, t) {
              var n = this;
              if (Te(t.nationalSignificantNumber, this.metadata))
                for (var r = B(this.matchingFormats), i; !(i = r()).done; ) {
                  var a = i.value,
                    o = we(t, a, {
                      metadata: this.metadata,
                      shouldTryNationalPrefixFormattingRule: function (e) {
                        return n.shouldTryNationalPrefixFormattingRule(e, {
                          international: t.international,
                          nationalPrefix: t.nationalPrefix,
                        });
                      },
                      getSeparatorAfterNationalPrefix: function (e) {
                        return n.getSeparatorAfterNationalPrefix(e);
                      },
                    });
                  if (o)
                    return (
                      this.resetFormat(),
                      (this.chosenFormat = a),
                      this.setNationalNumberTemplate(o.replace(/\d/g, `x`), t),
                      (this.populatedNationalNumberTemplate = o),
                      (this.populatedNationalNumberTemplatePosition =
                        this.template.lastIndexOf(`x`)),
                      o
                    );
                }
              return this.formatNationalNumberWithNextDigits(e, t);
            },
          },
          {
            key: `formatNationalNumberWithNextDigits`,
            value: function (e, t) {
              var n = this.chosenFormat,
                r = this.chooseFormat(t);
              if (r)
                return r === n
                  ? this.formatNextNationalNumberDigits(e)
                  : this.formatNextNationalNumberDigits(t.getNationalDigits());
            },
          },
          {
            key: `narrowDownMatchingFormats`,
            value: function (e) {
              var t = this,
                n = e.nationalSignificantNumber,
                r = e.nationalPrefix,
                i = e.international,
                a = n,
                o = a.length - q;
              (o < 0 && (o = 0),
                (this.matchingFormats = this.matchingFormats.filter(
                  function (e) {
                    return t.formatSuits(e, i, r) && t.formatMatches(e, a, o);
                  },
                )),
                this.chosenFormat &&
                  this.matchingFormats.indexOf(this.chosenFormat) === -1 &&
                  this.resetFormat());
            },
          },
          {
            key: `formatSuits`,
            value: function (e, t, n) {
              return !(
                (n &&
                  !e.usesNationalPrefix() &&
                  !e.nationalPrefixIsOptionalWhenFormattingInNationalFormat()) ||
                (!t &&
                  !n &&
                  e.nationalPrefixIsMandatoryWhenFormattingInNationalFormat())
              );
            },
          },
          {
            key: `formatMatches`,
            value: function (e, t, n) {
              var r = e.leadingDigitsPatterns().length;
              if (r === 0) return !0;
              n = Math.min(n, r - 1);
              var i = e.leadingDigitsPatterns()[n];
              if (t.length < q)
                try {
                  return new L(i).match(t, { allowOverflow: !0 }) !== void 0;
                } catch (e) {
                  return (console.error(e), !0);
                }
              return RegExp(`^(${i})`).test(t);
            },
          },
          {
            key: `getFormatFormat`,
            value: function (e, t) {
              return t ? e.internationalFormat() : e.format();
            },
          },
          {
            key: `chooseFormat`,
            value: function (e) {
              for (
                var t = this,
                  n = function () {
                    var n = a.value;
                    return t.chosenFormat === n
                      ? 0
                      : Ke.test(t.getFormatFormat(n, e.international))
                        ? t.createTemplateForFormat(n, e)
                          ? ((t.chosenFormat = n), 0)
                          : ((t.matchingFormats = t.matchingFormats.filter(
                              function (e) {
                                return e !== n;
                              },
                            )),
                            1)
                        : 1;
                  },
                  r,
                  i = B(this.matchingFormats.slice()),
                  a;
                !(a = i()).done && ((r = n()), r !== 0);

              );
              return (
                this.chosenFormat || this.resetFormat(),
                this.chosenFormat
              );
            },
          },
          {
            key: `createTemplateForFormat`,
            value: function (e, t) {
              if (!(K && e.pattern().indexOf(`|`) >= 0)) {
                var n = this.getTemplateForFormat(e, t);
                if (n) return (this.setNationalNumberTemplate(n, t), !0);
              }
            },
          },
          {
            key: `getSeparatorAfterNationalPrefix`,
            value: function (e) {
              return this.isNANP ||
                (e &&
                  e.nationalPrefixFormattingRule() &&
                  G.test(e.nationalPrefixFormattingRule()))
                ? ` `
                : ``;
            },
          },
          {
            key: `getInternationalPrefixBeforeCountryCallingCode`,
            value: function (e, t) {
              var n = e.IDDPrefix,
                r = e.missingPlus;
              return n ? (t && t.spacing === !1 ? n : n + ` `) : r ? `` : `+`;
            },
          },
          {
            key: `getTemplate`,
            value: function (e) {
              if (this.template) {
                for (
                  var t = -1,
                    n = 0,
                    r = e.international
                      ? this.getInternationalPrefixBeforeCountryCallingCode(e, {
                          spacing: !1,
                        })
                      : ``;
                  n < r.length + e.getDigitsWithoutInternationalPrefix().length;

                )
                  ((t = this.template.indexOf(`x`, t + 1)), n++);
                return be(this.template, t + 1);
              }
            },
          },
          {
            key: `setNationalNumberTemplate`,
            value: function (e, t) {
              ((this.nationalNumberTemplate = e),
                (this.populatedNationalNumberTemplate = e),
                (this.populatedNationalNumberTemplatePosition = -1),
                (this.template = t.international
                  ? this.getInternationalPrefixBeforeCountryCallingCode(
                      t,
                    ).replace(/[\d\+]/g, `x`) +
                    S(`x`, t.callingCode.length) +
                    ` ` +
                    e
                  : e));
            },
          },
          {
            key: `getTemplateForFormat`,
            value: function (e, t) {
              var n = t.nationalSignificantNumber,
                r = t.international,
                i = t.nationalPrefix,
                a =
                  t.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix,
                o = e.pattern();
              K && (o = o.replace(We(), `\\d`).replace(Ge(), `\\d`));
              var s = W.match(o)[0];
              if (!(n.length > s.length)) {
                var c = RegExp(`^` + o + `$`),
                  l = n.replace(/\d/g, U);
                c.test(l) && (s = l);
                var u = this.getFormatFormat(e, r),
                  d;
                if (
                  this.shouldTryNationalPrefixFormattingRule(e, {
                    international: r,
                    nationalPrefix: i,
                  })
                ) {
                  var f = u.replace(ae, e.nationalPrefixFormattingRule());
                  if (
                    g(e.nationalPrefixFormattingRule()) ===
                      (i || ``) + g(`$1`) &&
                    ((u = f), (d = !0), i)
                  )
                    for (var p = i.length; p > 0; )
                      ((u = u.replace(/\d/, `x`)), p--);
                }
                var m = s
                  .replace(new RegExp(o), u)
                  .replace(new RegExp(U, `g`), `x`);
                return (
                  d ||
                    (a
                      ? (m = S(`x`, a.length) + ` ` + m)
                      : i &&
                        (m =
                          S(`x`, i.length) +
                          this.getSeparatorAfterNationalPrefix(e) +
                          m)),
                  r && (m = h(m)),
                  m
                );
              }
            },
          },
          {
            key: `formatNextNationalNumberDigits`,
            value: function (e) {
              var t = Se(
                this.populatedNationalNumberTemplate,
                this.populatedNationalNumberTemplatePosition,
                e,
              );
              if (!t) {
                this.resetFormat();
                return;
              }
              return (
                (this.populatedNationalNumberTemplate = t[0]),
                (this.populatedNationalNumberTemplatePosition = t[1]),
                be(
                  this.populatedNationalNumberTemplate,
                  this.populatedNationalNumberTemplatePosition + 1,
                )
              );
            },
          },
          {
            key: `shouldTryNationalPrefixFormattingRule`,
            value: function (e, t) {
              var n = t.international,
                r = t.nationalPrefix;
              if (e.nationalPrefixFormattingRule()) {
                var i = e.usesNationalPrefix();
                if ((i && r) || (!i && !n)) return !0;
              }
            },
          },
        ]);
      })()));
  }))();
}
function J(e) {
  "@babel/helpers - typeof";
  return (
    (J =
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
    J(e)
  );
}
function Ye(e, t) {
  return et(e) || $e(e, t) || Ze(e, t) || Xe();
}
function Xe() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Ze(e, t) {
  if (e) {
    if (typeof e == `string`) return Qe(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Qe(e, t)
          : void 0
    );
  }
}
function Qe(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function $e(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function et(e) {
  if (Array.isArray(e)) return e;
}
function tt(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function nt(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, it(r.key), r));
  }
}
function rt(e, t, n) {
  return (
    t && nt(e.prototype, t),
    n && nt(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function it(e) {
  var t = at(e, `string`);
  return J(t) == `symbol` ? t : t + ``;
}
function at(e, t) {
  if (J(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (J(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ot(e) {
  var t = e.search(dt);
  if (!(t < 0)) {
    e = e.slice(t);
    var n;
    return (
      e[0] === `+` && ((n = !0), (e = e.slice(1))),
      (e = e.replace(ft, ``)),
      n && (e = `+` + e),
      e
    );
  }
}
function st(e) {
  var t = ot(e) || ``;
  return t[0] === `+` ? [t.slice(1), !0] : [t];
}
function ct(e) {
  var t = Ye(st(e), 2),
    n = t[0],
    r = t[1];
  return (ut.test(n) || (n = ``), [n, r]);
}
var lt, ut, dt, ft, pt, mt;
function ht() {
  return (ht = e(() => {
    (ee(),
      f(),
      ie(),
      v(),
      d(),
      (lt = `[` + u + l + `]+`),
      (ut = RegExp(`^` + lt + `$`, `i`)),
      (dt = `(?:[` + re + `][` + u + l + `]*|[` + u + l + `]+)`),
      (ft = RegExp(`[^` + u + l + `]+.*$`)),
      (pt = /[^\d\[\]]/),
      (mt = (function () {
        function e(t) {
          var n = t.defaultCountry,
            r = t.defaultCallingCode,
            i = t.metadata,
            a = t.onNationalSignificantNumberChange;
          (tt(this, e),
            (this.defaultCountry = n),
            (this.defaultCallingCode = r),
            (this.metadata = i),
            (this.onNationalSignificantNumberChange = a));
        }
        return rt(e, [
          {
            key: `input`,
            value: function (e, t) {
              var n = Ye(ct(e), 2),
                r = n[0],
                i = n[1],
                a = g(r),
                o;
              return (
                i &&
                  (t.digits ||
                    (t.startInternationalNumber(void 0, void 0),
                    a || (o = !0))),
                a && this.inputDigits(a, t),
                { digits: a, justLeadingPlus: o }
              );
            },
          },
          {
            key: `inputDigits`,
            value: function (e, t) {
              var n = t.digits,
                r = n.length < 3 && n.length + e.length >= 3;
              if (
                (t.appendDigits(e),
                r && this.extractIddPrefix(t),
                this.isWaitingForCountryCallingCode(t))
              ) {
                if (!this.extractCountryCallingCode(t)) return;
              } else t.appendNationalSignificantNumberDigits(e);
              t.international ||
                this.hasExtractedNationalSignificantNumber ||
                this.extractNationalSignificantNumber(
                  t.getNationalDigits(),
                  function (e) {
                    return t.update(e);
                  },
                );
            },
          },
          {
            key: `isWaitingForCountryCallingCode`,
            value: function (e) {
              var t = e.international,
                n = e.callingCode;
              return t && !n;
            },
          },
          {
            key: `extractCountryCallingCode`,
            value: function (e) {
              var t = ue(
                  `+` + e.getDigitsWithoutInternationalPrefix(),
                  e.country,
                  this.defaultCountry,
                  this.defaultCallingCode,
                  this.metadata.metadata,
                ),
                n = t.countryCallingCode,
                r = t.number;
              if (n)
                return (
                  e.setCallingCode(n),
                  e.update({ nationalSignificantNumber: r }),
                  !0
                );
            },
          },
          {
            key: `reset`,
            value: function (e) {
              if (e) {
                this.hasSelectedNumberingPlan = !0;
                var t = e._nationalPrefixForParsing();
                this.couldPossiblyExtractAnotherNationalSignificantNumber =
                  t && pt.test(t);
              } else
                ((this.hasSelectedNumberingPlan = void 0),
                  (this.couldPossiblyExtractAnotherNationalSignificantNumber =
                    void 0));
            },
          },
          {
            key: `extractNationalSignificantNumber`,
            value: function (e, t) {
              if (this.hasSelectedNumberingPlan) {
                var n = r(e, this.metadata),
                  i = n.nationalPrefix,
                  a = n.nationalNumber,
                  o = n.carrierCode;
                if (a !== e)
                  return (this.onExtractedNationalNumber(i, o, a, e, t), !0);
              }
            },
          },
          {
            key: `extractAnotherNationalSignificantNumber`,
            value: function (e, t, n) {
              if (!this.hasExtractedNationalSignificantNumber)
                return this.extractNationalSignificantNumber(e, n);
              if (this.couldPossiblyExtractAnotherNationalSignificantNumber) {
                var i = r(e, this.metadata),
                  a = i.nationalPrefix,
                  o = i.nationalNumber,
                  s = i.carrierCode;
                if (o !== t)
                  return (this.onExtractedNationalNumber(a, s, o, e, n), !0);
              }
            },
          },
          {
            key: `onExtractedNationalNumber`,
            value: function (e, t, n, r, i) {
              var a = !1,
                o,
                s = r.lastIndexOf(n);
              if (s < 0 || s !== r.length - n.length) a = !0;
              else {
                var c = r.slice(0, s);
                c && c !== e && (o = c);
              }
              (i({
                nationalPrefix: e,
                carrierCode: t,
                nationalSignificantNumber: n,
                nationalSignificantNumberIsModified: a,
                prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix: o,
              }),
                (this.hasExtractedNationalSignificantNumber = !0),
                this.onNationalSignificantNumberChange());
            },
          },
          {
            key: `reExtractNationalSignificantNumber`,
            value: function (e) {
              if (
                this.extractAnotherNationalSignificantNumber(
                  e.getNationalDigits(),
                  e.nationalSignificantNumber,
                  function (t) {
                    return e.update(t);
                  },
                )
              )
                return !0;
              if (this.extractIddPrefix(e) || this.fixMissingPlus(e))
                return (
                  this.extractCallingCodeAndNationalSignificantNumber(e),
                  !0
                );
            },
          },
          {
            key: `extractIddPrefix`,
            value: function (e) {
              var n = e.international,
                r = e.IDDPrefix,
                i = e.digits;
              if ((e.nationalSignificantNumber, !(n || r))) {
                var a = t(
                  i,
                  this.defaultCountry,
                  this.defaultCallingCode,
                  this.metadata.metadata,
                );
                if (a !== void 0 && a !== i)
                  return (
                    e.update({ IDDPrefix: i.slice(0, i.length - a.length) }),
                    this.startInternationalNumber(e, {
                      country: void 0,
                      callingCode: void 0,
                    }),
                    !0
                  );
              }
            },
          },
          {
            key: `fixMissingPlus`,
            value: function (e) {
              if (!e.international) {
                var t = le(
                  e.digits,
                  e.country,
                  this.defaultCountry,
                  this.defaultCallingCode,
                  this.metadata.metadata,
                ).countryCallingCode;
                if (t)
                  return (
                    e.update({ missingPlus: !0 }),
                    this.startInternationalNumber(e, {
                      country: e.country,
                      callingCode: t,
                    }),
                    !0
                  );
              }
            },
          },
          {
            key: `startInternationalNumber`,
            value: function (e, t) {
              var n = t.country,
                r = t.callingCode;
              (e.startInternationalNumber(n, r),
                e.nationalSignificantNumber &&
                  (e.resetNationalSignificantNumber(),
                  this.onNationalSignificantNumberChange(),
                  (this.hasExtractedNationalSignificantNumber = void 0)));
            },
          },
          {
            key: `extractCallingCodeAndNationalSignificantNumber`,
            value: function (e) {
              this.extractCountryCallingCode(e) &&
                this.extractNationalSignificantNumber(
                  e.getNationalDigits(),
                  function (t) {
                    return e.update(t);
                  },
                );
            },
          },
        ]);
      })()));
  }))();
}
function Y(e) {
  "@babel/helpers - typeof";
  return (
    (Y =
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
    Y(e)
  );
}
function gt(e, t) {
  return xt(e) || bt(e, t) || vt(e, t) || _t();
}
function _t() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function vt(e, t) {
  if (e) {
    if (typeof e == `string`) return yt(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? yt(e, t)
          : void 0
    );
  }
}
function yt(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function bt(e, t) {
  var n =
    e == null
      ? null
      : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n != null) {
    var r,
      i,
      a,
      o,
      s = [],
      c = !0,
      l = !1;
    try {
      if (((a = (n = n.call(e)).next), t === 0)) {
        if (Object(n) !== n) return;
        c = !1;
      } else
        for (
          ;
          !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t);
          c = !0
        );
    } catch (e) {
      ((l = !0), (i = e));
    } finally {
      try {
        if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
          return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function xt(e) {
  if (Array.isArray(e)) return e;
}
function St(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function Ct(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, Tt(r.key), r));
  }
}
function wt(e, t, n) {
  return (
    t && Ct(e.prototype, t),
    n && Ct(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Tt(e) {
  var t = Et(e, `string`);
  return Y(t) == `symbol` ? t : t + ``;
}
function Et(e, t) {
  if (Y(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (Y(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Dt(e, t, n) {
  var r = n.getCountryCodesForCallingCode(e);
  if (r.length > 1) return p(t, r, n.metadata);
}
var X, Z;
function Q() {
  return (Q = e(() => {
    (de(),
      oe(),
      s(),
      b(),
      Je(),
      ht(),
      ce(),
      i(),
      m(),
      (X = !1),
      (Z = (function () {
        function e(t, n) {
          (St(this, e), (this.metadata = new c(n)));
          var r = gt(this.getCountryAndCallingCode(t), 2),
            i = r[0],
            a = r[1];
          ((this.defaultCountry = i),
            (this.defaultCallingCode = a),
            this.reset());
        }
        return wt(e, [
          {
            key: `getCountryAndCallingCode`,
            value: function (e) {
              var t, n;
              return (
                e &&
                  (o(e)
                    ? ((t = e.defaultCountry), (n = e.defaultCallingCode))
                    : (t = e)),
                t && !this.metadata.hasCountry(t) && (t = void 0),
                n &&
                  X &&
                  this.metadata.isNonGeographicCallingCode(n) &&
                  (t = `001`),
                [t, n]
              );
            },
          },
          {
            key: `input`,
            value: function (e) {
              var t = this.parser.input(e, this.state),
                n = t.digits;
              if (t.justLeadingPlus) this.formattedOutput = `+`;
              else if (n) {
                (this.determineTheCountryIfNeeded(),
                  this.state.nationalSignificantNumber &&
                    this.formatter.narrowDownMatchingFormats(this.state));
                var r;
                if (
                  (this.metadata.hasSelectedNumberingPlan() &&
                    (r = this.formatter.format(n, this.state)),
                  r === void 0 &&
                    this.parser.reExtractNationalSignificantNumber(this.state))
                ) {
                  this.determineTheCountryIfNeeded();
                  var i = this.state.getNationalDigits();
                  i && (r = this.formatter.format(i, this.state));
                }
                this.formattedOutput = r
                  ? this.getFullNumber(r)
                  : this.getNonFormattedNumber();
              }
              return this.formattedOutput;
            },
          },
          {
            key: `reset`,
            value: function () {
              var e = this;
              return (
                (this.state = new _e({
                  onCountryChange: function (t) {
                    e.country = t;
                  },
                  onCallingCodeChange: function (t, n) {
                    (e.metadata.selectNumberingPlan(n || t),
                      e.formatter.reset(e.metadata.numberingPlan, e.state),
                      e.parser.reset(e.metadata.numberingPlan));
                  },
                })),
                (this.formatter = new qe({
                  state: this.state,
                  metadata: this.metadata,
                })),
                (this.parser = new mt({
                  defaultCountry: this.defaultCountry,
                  defaultCallingCode: this.defaultCallingCode,
                  metadata: this.metadata,
                  state: this.state,
                  onNationalSignificantNumberChange: function () {
                    (e.determineTheCountryIfNeeded(),
                      e.formatter.reset(e.metadata.numberingPlan, e.state));
                  },
                })),
                this.state.reset({
                  country: this.defaultCountry,
                  callingCode: this.defaultCallingCode,
                }),
                (this.formattedOutput = ``),
                this
              );
            },
          },
          {
            key: `isInternational`,
            value: function () {
              return this.state.international;
            },
          },
          {
            key: `getCallingCode`,
            value: function () {
              if (this.isInternational()) return this.state.callingCode;
            },
          },
          {
            key: `getCountryCallingCode`,
            value: function () {
              return this.getCallingCode();
            },
          },
          {
            key: `getCountry`,
            value: function () {
              if (this.state.digits) return this._getCountry();
            },
          },
          {
            key: `_getCountry`,
            value: function () {
              var e = this.state.country;
              if (!(X && e === `001`)) return e;
            },
          },
          {
            key: `determineTheCountryIfNeeded`,
            value: function () {
              (!this.state.country || this.isCountryCallingCodeAmbiguous()) &&
                this.determineTheCountry();
            },
          },
          {
            key: `getFullNumber`,
            value: function (e) {
              var t = this;
              if (this.isInternational()) {
                var n = function (e) {
                    return (
                      t.formatter.getInternationalPrefixBeforeCountryCallingCode(
                        t.state,
                        { spacing: !!e },
                      ) + e
                    );
                  },
                  r = this.state.callingCode;
                return n(
                  r
                    ? e
                      ? `${r} ${e}`
                      : r
                    : `${this.state.getDigitsWithoutInternationalPrefix()}`,
                );
              }
              return e;
            },
          },
          {
            key: `getNonFormattedNationalNumberWithPrefix`,
            value: function () {
              var e = this.state,
                t = e.nationalSignificantNumber,
                n =
                  e.prefixBeforeNationalSignificantNumberThatIsNotNationalPrefix,
                r = e.nationalPrefix,
                i = t,
                a = n || r;
              return (a && (i = a + i), i);
            },
          },
          {
            key: `getNonFormattedNumber`,
            value: function () {
              var e = this.state.nationalSignificantNumberIsModified;
              return this.getFullNumber(
                e
                  ? this.state.getNationalDigits()
                  : this.getNonFormattedNationalNumberWithPrefix(),
              );
            },
          },
          {
            key: `getNonFormattedTemplate`,
            value: function () {
              var e = this.getNonFormattedNumber();
              if (e) return e.replace(/[\+\d]/g, `x`);
            },
          },
          {
            key: `isCountryCallingCodeAmbiguous`,
            value: function () {
              var e = this.state.callingCode,
                t = this.metadata.getCountryCodesForCallingCode(e);
              return t && t.length > 1;
            },
          },
          {
            key: `determineTheCountry`,
            value: function () {
              var e = n(
                this.isInternational()
                  ? this.state.callingCode
                  : this.defaultCallingCode,
                {
                  nationalNumber: this.state.nationalSignificantNumber,
                  metadata: this.metadata,
                },
              );
              e !== this.state.country &&
                (this.state.setCountry(e),
                e && this.metadata.selectNumberingPlan(e));
            },
          },
          {
            key: `getNumberValue`,
            value: function () {
              var e = this.state,
                t = e.digits,
                n = e.callingCode,
                r = e.country,
                i = e.nationalSignificantNumber;
              if (t) {
                if (this.isInternational()) return n ? `+` + n + i : `+` + t;
                if (r || n)
                  return `+` + (r ? this.metadata.countryCallingCode() : n) + i;
              }
            },
          },
          {
            key: `getNumber`,
            value: function () {
              var e = this.state,
                t = e.nationalSignificantNumber,
                n = e.carrierCode,
                r = e.callingCode;
              if (t) {
                var i = this._getCountry();
                if (i || r) {
                  if (i && i === this.defaultCountry) {
                    var a = Dt(
                      this.metadata.numberingPlan.callingCode(),
                      t,
                      this.metadata,
                    );
                    a && (i = a);
                  }
                  var o = new te(i || r, t, this.metadata.metadata);
                  return (n && (o.carrierCode = n), o);
                }
              }
            },
          },
          {
            key: `isPossible`,
            value: function () {
              var e = this.getNumber();
              return e ? e.isPossible() : !1;
            },
          },
          {
            key: `isValid`,
            value: function () {
              var e = this.getNumber();
              return e ? e.isValid() : !1;
            },
          },
          {
            key: `validateLength`,
            value: function () {
              var e = this.state,
                t = e.digits,
                n = e.nationalSignificantNumber;
              if (!t) return `NOT_A_NUMBER`;
              if (!this.metadata.numberingPlan) return `INVALID_COUNTRY`;
              if (!n) return `TOO_SHORT`;
              var r = a(n, void 0, this.metadata);
              if (r !== `IS_POSSIBLE`) return r;
            },
          },
          {
            key: `getNationalNumber`,
            value: function () {
              return this.state.nationalSignificantNumber;
            },
          },
          {
            key: `getChars`,
            value: function () {
              return (this.state.international ? `+` : ``) + this.state.digits;
            },
          },
          {
            key: `getTemplate`,
            value: function () {
              return (
                this.formatter.getTemplate(this.state) ||
                this.getNonFormattedTemplate() ||
                ``
              );
            },
          },
        ]);
      })()));
  }))();
}
function Ot(e, t, n) {
  return (n || ((n = t), (t = void 0)), new Z(t, n).input(e));
}
function $() {
  return ($ = e(() => {
    Q();
  }))();
}
export { Q as i, $ as n, Z as r, Ot as t };
//# sourceMappingURL=formatIncompletePhoneNumber-64e801fcc109.js.map
