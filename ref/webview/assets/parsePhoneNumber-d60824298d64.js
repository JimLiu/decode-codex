import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  ((e = e.split(`-`)), (t = t.split(`-`)));
  for (var n = e[0].split(`.`), r = t[0].split(`.`), i = 0; i < 3; i++) {
    var a = Number(n[i]),
      o = Number(r[i]);
    if (a > o) return 1;
    if (o > a) return -1;
    if (!isNaN(a) && isNaN(o)) return 1;
    if (isNaN(a) && !isNaN(o)) return -1;
  }
  return e[1] && t[1]
    ? e[1] > t[1]
      ? 1
      : e[1] < t[1]
        ? -1
        : 0
    : !e[1] && t[1]
      ? 1
      : e[1] && !t[1]
        ? -1
        : 0;
}
function n(e) {
  return e != null && e.constructor === r;
}
var r;
function i() {
  return (i = e(() => {
    r = {}.constructor;
  }))();
}
function a(e) {
  return o.test(e);
}
var o;
function s() {
  return (s = e(() => {
    o = /^\d+$/;
  }))();
}
function c(e) {
  "@babel/helpers - typeof";
  return (
    (c =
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
    c(e)
  );
}
function l(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function u(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, f(r.key), r));
  }
}
function d(e, t, n) {
  return (
    t && u(e.prototype, t),
    n && u(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function f(e) {
  var t = p(e, `string`);
  return c(t) == `symbol` ? t : t + ``;
}
function p(e, t) {
  if (c(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (c(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function m(e, t) {
  switch (t) {
    case `FIXED_LINE`:
      return e[0];
    case `MOBILE`:
      return e[1];
    case `TOLL_FREE`:
      return e[2];
    case `PREMIUM_RATE`:
      return e[3];
    case `PERSONAL_NUMBER`:
      return e[4];
    case `VOICEMAIL`:
      return e[5];
    case `UAN`:
      return e[6];
    case `PAGER`:
      return e[7];
    case `VOIP`:
      return e[8];
    case `SHARED_COST`:
      return e[9];
  }
}
function h(e) {
  if (!e)
    throw Error(
      "[libphonenumber-js] `metadata` argument not passed. Check your arguments.",
    );
  if (!n(e) || !n(e.countries))
    throw Error(
      `[libphonenumber-js] \`metadata\` argument was passed but it's not a valid metadata. Must be an object having \`.countries\` child object property. Got ${n(e) ? `an object of shape: { ` + Object.keys(e).join(`, `) + ` }` : `a ` + oe(e) + `: ` + e}.`,
    );
}
function g(e, t) {
  var n = new b(t);
  if (n.hasCountry(e)) return n.selectNumberingPlan(e).countryCallingCode();
  throw Error(`Unknown country: ${e}`);
}
function _(e, t) {
  return t.countries.hasOwnProperty(e);
}
function v(e) {
  var n = e.version;
  typeof n == `number`
    ? ((this.v1 = n === 1),
      (this.v2 = n === 2),
      (this.v3 = n === 3),
      (this.v4 = n === 4))
    : n
      ? t(n, ee) === -1
        ? (this.v2 = !0)
        : t(n, te) === -1
          ? (this.v3 = !0)
          : (this.v4 = !0)
      : (this.v1 = !0);
}
var ee, te, y, b, ne, re, ie, ae, oe;
function x() {
  return (x = e(() => {
    (i(),
      s(),
      (ee = `1.2.0`),
      (te = `1.7.35`),
      (y = ` ext. `),
      (b = (function () {
        function e(t) {
          (l(this, e), h(t), (this.metadata = t), v.call(this, t));
        }
        return d(e, [
          {
            key: `getCountries`,
            value: function () {
              return Object.keys(this.metadata.countries).filter(function (e) {
                return e !== `001`;
              });
            },
          },
          {
            key: `getCountryMetadata`,
            value: function (e) {
              return this.metadata.countries[e];
            },
          },
          {
            key: `nonGeographic`,
            value: function () {
              if (!(this.v1 || this.v2 || this.v3))
                return (
                  this.metadata.nonGeographic || this.metadata.nonGeographical
                );
            },
          },
          {
            key: `hasCountry`,
            value: function (e) {
              return this.getCountryMetadata(e) !== void 0;
            },
          },
          {
            key: `hasCallingCode`,
            value: function (e) {
              if (this.getCountryCodesForCallingCode(e)) return !0;
              if (this.nonGeographic()) {
                if (this.nonGeographic()[e]) return !0;
              } else {
                var t = this.countryCallingCodes()[e];
                if (t && t.length === 1 && t[0] === `001`) return !0;
              }
            },
          },
          {
            key: `isNonGeographicCallingCode`,
            value: function (e) {
              return this.nonGeographic()
                ? !!this.nonGeographic()[e]
                : !this.getCountryCodesForCallingCode(e);
            },
          },
          {
            key: `country`,
            value: function (e) {
              return this.selectNumberingPlan(e);
            },
          },
          {
            key: `selectNumberingPlan`,
            value: function (e, t) {
              var n, r;
              if (
                (e && (a(e) ? (r = e) : (n = e)),
                t && (r = t),
                n && n !== `001`)
              ) {
                var i = this.getCountryMetadata(n);
                if (!i) throw Error(`Unknown country: ${n}`);
                this.numberingPlan = new ne(i, this);
              } else if (r) {
                if (!this.hasCallingCode(r))
                  throw Error(`Unknown calling code: ${r}`);
                this.numberingPlan = new ne(
                  this.getNumberingPlanMetadata(r),
                  this,
                );
              } else this.numberingPlan = void 0;
              return this;
            },
          },
          {
            key: `getCountryCodesForCallingCode`,
            value: function (e) {
              var t = this.countryCallingCodes()[e];
              if (t) return t.length === 1 && t[0].length === 3 ? void 0 : t;
            },
          },
          {
            key: `getCountryCodeForCallingCode`,
            value: function (e) {
              var t = this.getCountryCodesForCallingCode(e);
              if (t) return t[0];
            },
          },
          {
            key: `getNumberingPlanMetadata`,
            value: function (e) {
              var t = this.getCountryCodeForCallingCode(e);
              if (t) return this.getCountryMetadata(t);
              if (this.nonGeographic()) {
                var n = this.nonGeographic()[e];
                if (n) return n;
              } else {
                var r = this.countryCallingCodes()[e];
                if (r && r.length === 1 && r[0] === `001`)
                  return this.metadata.countries[`001`];
              }
            },
          },
          {
            key: `countryCallingCode`,
            value: function () {
              return this.numberingPlan.callingCode();
            },
          },
          {
            key: `IDDPrefix`,
            value: function () {
              return this.numberingPlan.IDDPrefix();
            },
          },
          {
            key: `defaultIDDPrefix`,
            value: function () {
              return this.numberingPlan.defaultIDDPrefix();
            },
          },
          {
            key: `nationalNumberPattern`,
            value: function () {
              return this.numberingPlan.nationalNumberPattern();
            },
          },
          {
            key: `possibleLengths`,
            value: function () {
              return this.numberingPlan.possibleLengths();
            },
          },
          {
            key: `formats`,
            value: function () {
              return this.numberingPlan.formats();
            },
          },
          {
            key: `nationalPrefixForParsing`,
            value: function () {
              return this.numberingPlan.nationalPrefixForParsing();
            },
          },
          {
            key: `nationalPrefixTransformRule`,
            value: function () {
              return this.numberingPlan.nationalPrefixTransformRule();
            },
          },
          {
            key: `leadingDigits`,
            value: function () {
              return this.numberingPlan.leadingDigits();
            },
          },
          {
            key: `hasTypes`,
            value: function () {
              return this.numberingPlan.hasTypes();
            },
          },
          {
            key: `type`,
            value: function (e) {
              return this.numberingPlan.type(e);
            },
          },
          {
            key: `ext`,
            value: function () {
              return this.numberingPlan.ext();
            },
          },
          {
            key: `countryCallingCodes`,
            value: function () {
              return this.v1
                ? this.metadata.country_phone_code_to_countries
                : this.metadata.country_calling_codes;
            },
          },
          {
            key: `chooseCountryByCountryCallingCode`,
            value: function (e) {
              return this.selectNumberingPlan(e);
            },
          },
          {
            key: `hasSelectedNumberingPlan`,
            value: function () {
              return this.numberingPlan !== void 0;
            },
          },
        ]);
      })()),
      (ne = (function () {
        function e(t, n) {
          (l(this, e),
            (this.globalMetadataObject = n),
            (this.metadata = t),
            v.call(this, n.metadata));
        }
        return d(e, [
          {
            key: `callingCode`,
            value: function () {
              return this.metadata[0];
            },
          },
          {
            key: `_getDefaultCountryMetadataForThisCallingCode`,
            value: function () {
              return this.globalMetadataObject.getNumberingPlanMetadata(
                this.callingCode(),
              );
            },
          },
          {
            key: `getDefaultCountryMetadataForRegion`,
            value: function () {
              return this._getDefaultCountryMetadataForThisCallingCode();
            },
          },
          {
            key: `IDDPrefix`,
            value: function () {
              if (!(this.v1 || this.v2)) return this.metadata[1];
            },
          },
          {
            key: `defaultIDDPrefix`,
            value: function () {
              if (!(this.v1 || this.v2)) return this.metadata[12];
            },
          },
          {
            key: `nationalNumberPattern`,
            value: function () {
              return this.v1 || this.v2 ? this.metadata[1] : this.metadata[2];
            },
          },
          {
            key: `possibleLengths`,
            value: function () {
              if (!this.v1) return this.metadata[this.v2 ? 2 : 3];
            },
          },
          {
            key: `_getFormats`,
            value: function (e) {
              return e[this.v1 ? 2 : this.v2 ? 3 : 4];
            },
          },
          {
            key: `formats`,
            value: function () {
              var e = this;
              return (
                this._getFormats(this.metadata) ||
                this._getFormats(
                  this._getDefaultCountryMetadataForThisCallingCode(),
                ) ||
                []
              ).map(function (t) {
                return new re(t, e);
              });
            },
          },
          {
            key: `nationalPrefix`,
            value: function () {
              return this.metadata[this.v1 ? 3 : this.v2 ? 4 : 5];
            },
          },
          {
            key: `_getNationalPrefixFormattingRule`,
            value: function (e) {
              return e[this.v1 ? 4 : this.v2 ? 5 : 6];
            },
          },
          {
            key: `nationalPrefixFormattingRule`,
            value: function () {
              return (
                this._getNationalPrefixFormattingRule(this.metadata) ||
                this._getNationalPrefixFormattingRule(
                  this._getDefaultCountryMetadataForThisCallingCode(),
                )
              );
            },
          },
          {
            key: `_nationalPrefixForParsing`,
            value: function () {
              return this.metadata[this.v1 ? 5 : this.v2 ? 6 : 7];
            },
          },
          {
            key: `nationalPrefixForParsing`,
            value: function () {
              return this._nationalPrefixForParsing() || this.nationalPrefix();
            },
          },
          {
            key: `nationalPrefixTransformRule`,
            value: function () {
              return this.metadata[this.v1 ? 6 : this.v2 ? 7 : 8];
            },
          },
          {
            key: `_getNationalPrefixIsOptionalWhenFormatting`,
            value: function () {
              return !!this.metadata[this.v1 ? 7 : this.v2 ? 8 : 9];
            },
          },
          {
            key: `nationalPrefixIsOptionalWhenFormattingInNationalFormat`,
            value: function () {
              return (
                this._getNationalPrefixIsOptionalWhenFormatting(
                  this.metadata,
                ) ||
                this._getNationalPrefixIsOptionalWhenFormatting(
                  this._getDefaultCountryMetadataForThisCallingCode(),
                )
              );
            },
          },
          {
            key: `leadingDigits`,
            value: function () {
              return this.metadata[this.v1 ? 8 : this.v2 ? 9 : 10];
            },
          },
          {
            key: `types`,
            value: function () {
              return this.metadata[this.v1 ? 9 : this.v2 ? 10 : 11];
            },
          },
          {
            key: `hasTypes`,
            value: function () {
              return this.types() && this.types().length === 0
                ? !1
                : !!this.types();
            },
          },
          {
            key: `type`,
            value: function (e) {
              if (this.hasTypes() && m(this.types(), e))
                return new ae(m(this.types(), e), this);
            },
          },
          {
            key: `ext`,
            value: function () {
              return this.v1 || this.v2 ? y : this.metadata[13] || y;
            },
          },
        ]);
      })()),
      (re = (function () {
        function e(t, n) {
          (l(this, e), (this._format = t), (this.metadata = n));
        }
        return d(e, [
          {
            key: `pattern`,
            value: function () {
              return this._format[0];
            },
          },
          {
            key: `format`,
            value: function () {
              return this._format[1];
            },
          },
          {
            key: `leadingDigitsPatterns`,
            value: function () {
              return this._format[2] || [];
            },
          },
          {
            key: `nationalPrefixFormattingRule`,
            value: function () {
              return (
                this._format[3] || this.metadata.nationalPrefixFormattingRule()
              );
            },
          },
          {
            key: `nationalPrefixIsOptionalWhenFormattingInNationalFormat`,
            value: function () {
              return (
                !!this._format[4] ||
                this.metadata.nationalPrefixIsOptionalWhenFormattingInNationalFormat()
              );
            },
          },
          {
            key: `nationalPrefixIsMandatoryWhenFormattingInNationalFormat`,
            value: function () {
              return (
                this.usesNationalPrefix() &&
                !this.nationalPrefixIsOptionalWhenFormattingInNationalFormat()
              );
            },
          },
          {
            key: `usesNationalPrefix`,
            value: function () {
              return !(
                !this.nationalPrefixFormattingRule() ||
                ie.test(this.nationalPrefixFormattingRule())
              );
            },
          },
          {
            key: `internationalFormat`,
            value: function () {
              return this._format[5] || this.format();
            },
          },
        ]);
      })()),
      (ie = /^\(?\$1\)?$/),
      (ae = (function () {
        function e(t, n) {
          (l(this, e), (this.type = t), (this.metadata = n));
        }
        return d(e, [
          {
            key: `pattern`,
            value: function () {
              return this.metadata.v1 ? this.type : this.type[0];
            },
          },
          {
            key: `possibleLengths`,
            value: function () {
              if (!this.metadata.v1)
                return this.type[1] || this.metadata.possibleLengths();
            },
          },
        ]);
      })()),
      (oe = function (e) {
        return c(e);
      }));
  }))();
}
function se(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ce(e)) ||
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
function ce(e, t) {
  if (e) {
    if (typeof e == `string`) return le(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? le(e, t)
          : void 0
    );
  }
}
function le(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ue(e, t) {
  for (var n = e.slice(), r = se(t), i; !(i = r()).done; ) {
    var a = i.value;
    e.indexOf(a) < 0 && n.push(a);
  }
  return n.sort(function (e, t) {
    return e - t;
  });
}
function de() {
  return (de = e(() => {}))();
}
function S(e, t, n) {
  return fe(e, void 0, t, n);
}
function fe(e, t, n, r) {
  n && ((r = new b(r.metadata)), r.selectNumberingPlan(n));
  var i = r.type(t),
    a = (i && i.possibleLengths()) || r.possibleLengths();
  if (!a) return `IS_POSSIBLE`;
  if (t === `FIXED_LINE_OR_MOBILE`) {
    if (!r.type(`FIXED_LINE`)) return fe(e, `MOBILE`, n, r);
    var o = r.type(`MOBILE`);
    o && (a = ue(a, o.possibleLengths()));
  } else if (t && !i) return `INVALID_LENGTH`;
  var s = e.length,
    c = a[0];
  return c === s
    ? `IS_POSSIBLE`
    : c > s
      ? `TOO_SHORT`
      : a[a.length - 1] < s
        ? `TOO_LONG`
        : a.indexOf(s, 1) >= 0
          ? `IS_POSSIBLE`
          : `INVALID_LENGTH`;
}
function C() {
  return (C = e(() => {
    (x(), de());
  }))();
}
function pe(e, t, n) {
  t === void 0 && (t = {});
  var r = new b(n);
  if (t.v2) {
    if (!e.countryCallingCode)
      throw Error(`Invalid phone number object passed`);
    r.selectNumberingPlan(e.country || e.countryCallingCode);
  } else {
    if (!e.phone) return !1;
    if (e.country) {
      if (!r.hasCountry(e.country))
        throw Error(`Unknown country: ${e.country}`);
      r.selectNumberingPlan(e.country);
    } else {
      if (!e.countryCallingCode)
        throw Error(`Invalid phone number object passed`);
      r.selectNumberingPlan(e.countryCallingCode);
    }
  }
  if (r.possibleLengths()) return me(e.phone || e.nationalNumber, r);
  if (
    e.countryCallingCode &&
    r.isNonGeographicCallingCode(e.countryCallingCode)
  )
    return !0;
  throw Error(
    `Missing "possibleLengths" in metadata. Perhaps the metadata has been generated before v1.0.18.`,
  );
}
function me(e, t) {
  switch (S(e, void 0, t)) {
    case `IS_POSSIBLE`:
      return !0;
    default:
      return !1;
  }
}
function w() {
  return (w = e(() => {
    (x(), C());
  }))();
}
function T(e, t) {
  return ((e ||= ``), RegExp(`^(?:` + t + `)$`).test(e));
}
function he(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = ge(e)) ||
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
function ge(e, t) {
  if (e) {
    if (typeof e == `string`) return _e(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? _e(e, t)
          : void 0
    );
  }
}
function _e(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function ve(e, t, n) {
  if (((t ||= {}), e.country || e.countryCallingCode)) {
    var r = new b(n);
    r.selectNumberingPlan(e.country || e.countryCallingCode);
    var i = t.v2 ? e.nationalNumber : e.phone;
    if (T(i, r.nationalNumberPattern())) {
      if (ye(i, `FIXED_LINE`, r))
        return (r.type(`MOBILE`) && r.type(`MOBILE`).pattern() === ``) ||
          !r.type(`MOBILE`) ||
          ye(i, `MOBILE`, r)
          ? `FIXED_LINE_OR_MOBILE`
          : `FIXED_LINE`;
      for (var a = he(be), o; !(o = a()).done; ) {
        var s = o.value;
        if (ye(i, s, r)) return s;
      }
    }
  }
}
function ye(e, t, n) {
  var r = n.type(t);
  return !r ||
    !r.pattern() ||
    (r.possibleLengths() && r.possibleLengths().indexOf(e.length) < 0)
    ? !1
    : T(e, r.pattern());
}
var be;
function E() {
  return (E = e(() => {
    (x(),
      (be = [
        `MOBILE`,
        `PREMIUM_RATE`,
        `TOLL_FREE`,
        `SHARED_COST`,
        `VOIP`,
        `PERSONAL_NUMBER`,
        `PAGER`,
        `UAN`,
        `VOICEMAIL`,
      ]));
  }))();
}
function xe(e, t, n) {
  t ||= {};
  var r = new b(n);
  return (
    r.selectNumberingPlan(e.country || e.countryCallingCode),
    r.hasTypes()
      ? ve(e, t, r.metadata) !== void 0
      : T(t.v2 ? e.nationalNumber : e.phone, r.nationalNumberPattern())
  );
}
function Se() {
  return (Se = e(() => {
    (x(), E());
  }))();
}
function Ce(e) {
  return we.test(e);
}
var we;
function Te() {
  return (Te = e(() => {
    we = /^[A-Z]{2}$/;
  }))();
}
function Ee(e, t) {
  var n,
    r,
    i = new b(t);
  return (
    Ce(e)
      ? ((n = e), i.selectNumberingPlan(n), (r = i.countryCallingCode()))
      : ((r = e), De && i.isNonGeographicCallingCode(r) && (n = `001`)),
    { country: n, callingCode: r }
  );
}
var De;
function Oe() {
  return (Oe = e(() => {
    (x(), Te(), (De = !1));
  }))();
}
function ke(e, t, n) {
  var r = new b(n).getCountryCodesForCallingCode(e);
  return r
    ? r.filter(function (e) {
        return Ae(t, e, n);
      })
    : [];
}
function Ae(e, t, n) {
  var r = new b(n);
  return (
    r.selectNumberingPlan(t),
    r.numberingPlan.possibleLengths().indexOf(e.length) >= 0
  );
}
function je() {
  return (je = e(() => {
    x();
  }))();
}
var D, Me, Ne, Pe, Fe, Ie, Le, O, k;
function A() {
  return (A = e(() => {
    ((D = `0-9０-９٠-٩۰-۹`),
      (Me = `-‐-―−ー－`),
      (Ne = `／/`),
      (Pe = `．.`),
      (Fe = ` \xA0­​⁠　`),
      (Ie = `()（）［］\\[\\]`),
      (Le = `~⁓∼～`),
      (O = ``.concat(Me, Ne, Pe, Fe, Ie, Le)),
      (k = `+＋`));
  }))();
}
function Re(e, t, n, r) {
  if (t) {
    var i = new b(r);
    i.selectNumberingPlan(t || n);
    var a = new RegExp(i.IDDPrefix());
    if (e.search(a) === 0) {
      e = e.slice(e.match(a)[0].length);
      var o = e.match(ze);
      if (!(o && o[1] != null && o[1].length > 0 && o[1] === `0`)) return e;
    }
  }
}
var ze;
function Be() {
  return (Be = e(() => {
    (x(), A(), (ze = RegExp(`([` + D + `])`)));
  }))();
}
function Ve(e, t) {
  if (e && t.numberingPlan.nationalPrefixForParsing()) {
    var n = RegExp(`^(?:` + t.numberingPlan.nationalPrefixForParsing() + `)`),
      r = n.exec(e);
    if (r) {
      var i,
        a,
        o = r.length - 1,
        s = o > 0 && r[o];
      if (t.nationalPrefixTransformRule() && s)
        ((i = e.replace(n, t.nationalPrefixTransformRule())),
          o > 1 && (a = r[1]));
      else {
        var c = r[0];
        ((i = e.slice(c.length)), s && (a = r[1]));
      }
      var l;
      if (s) {
        var u = e.indexOf(r[1]);
        e.slice(0, u) === t.numberingPlan.nationalPrefix() &&
          (l = t.numberingPlan.nationalPrefix());
      } else l = r[0];
      return { nationalNumber: i, nationalPrefix: l, carrierCode: a };
    }
  }
  return { nationalNumber: e };
}
function He() {
  return (He = e(() => {}))();
}
function Ue(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = We(e)) ||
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
function We(e, t) {
  if (e) {
    if (typeof e == `string`) return Ge(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Ge(e, t)
          : void 0
    );
  }
}
function Ge(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Ke(e, t, n) {
  for (var r = new b(n), i = Ue(t), a; !(a = i()).done; ) {
    var o = a.value;
    if ((r.selectNumberingPlan(o), r.leadingDigits())) {
      if (e && e.search(r.leadingDigits()) === 0) return o;
    } else if (ve({ phone: e, country: o }, void 0, r.metadata)) return o;
  }
}
function qe() {
  return (qe = e(() => {
    (x(), E());
  }))();
}
function Je(e, t) {
  var n = t.nationalNumber,
    r = t.metadata;
  if (Ye && r.isNonGeographicCallingCode(e)) return `001`;
  var i = r.getCountryCodesForCallingCode(e);
  if (i) return i.length === 1 ? i[0] : Ke(n, i, r.metadata);
}
var Ye;
function j() {
  return (j = e(() => {
    (qe(), (Ye = !1));
  }))();
}
function Xe(e, t, n) {
  var r = Ve(e, n),
    i = r.carrierCode,
    a = r.nationalNumber;
  return a !== e &&
    (!Ze(e, a, n) ||
      (n.numberingPlan.possibleLengths() &&
        ((t ||= Je(n.numberingPlan.callingCode(), {
          nationalNumber: a,
          metadata: n,
        })),
        !Qe(a, t, n))))
    ? { nationalNumber: e }
    : { nationalNumber: a, carrierCode: i };
}
function Ze(e, t, n) {
  return !(T(e, n.nationalNumberPattern()) && !T(t, n.nationalNumberPattern()));
}
function Qe(e, t, n) {
  switch (S(e, t, n)) {
    case `TOO_SHORT`:
    case `INVALID_LENGTH`:
      return !1;
    default:
      return !0;
  }
}
function $e() {
  return ($e = e(() => {
    (C(), j());
  }))();
}
function et(e, t, n, r, i) {
  if (!(t || n || r)) return { number: e };
  var a = t || n ? g(t || n, i) : r;
  if (e.indexOf(a) === 0) {
    var o = new b(i);
    o.selectNumberingPlan(t || n || r);
    var s = e.slice(a.length),
      c = Xe(s, void 0, o).nationalNumber,
      l = Xe(e, void 0, o).nationalNumber;
    if (
      (!T(l, o.nationalNumberPattern()) && T(c, o.nationalNumberPattern())) ||
      S(l, void 0, o) === `TOO_LONG`
    )
      return { countryCallingCode: a, number: s };
  }
  return { number: e };
}
function tt() {
  return (tt = e(() => {
    (x(), $e(), C());
  }))();
}
function nt(e, t, n, r, i) {
  if (!e) return {};
  var a;
  if (e[0] !== `+`) {
    var o = Re(e, t || n, r, i);
    if (o && o !== e) ((a = !0), (e = `+` + o));
    else {
      if (t || n || r) {
        var s = et(e, t, n, r, i),
          c = s.countryCallingCode,
          l = s.number;
        if (c)
          return {
            countryCallingCodeSource: `FROM_NUMBER_WITHOUT_PLUS_SIGN`,
            countryCallingCode: c,
            number: l,
          };
      }
      return { number: e };
    }
  }
  if (e[1] === `0`) return {};
  for (var u = new b(i), d = 2; d - 1 <= 3 && d <= e.length; ) {
    var f = e.slice(1, d);
    if (u.hasCallingCode(f))
      return (
        u.selectNumberingPlan(f),
        {
          countryCallingCodeSource: a
            ? `FROM_NUMBER_WITH_IDD`
            : `FROM_NUMBER_WITH_PLUS_SIGN`,
          countryCallingCode: f,
          number: e.slice(d),
        }
      );
    d++;
  }
  return {};
}
function M() {
  return (M = e(() => {
    (Be(), tt(), x(), A());
  }))();
}
function rt(e) {
  return e.replace(RegExp(`[${O}]+`, `g`), ` `).trim();
}
function it() {
  return (it = e(() => {
    A();
  }))();
}
function at(e, t, n) {
  var r = n.useInternationalFormat,
    i = n.withNationalPrefix;
  (n.carrierCode, n.metadata);
  var a = e.replace(
    new RegExp(t.pattern()),
    r
      ? t.internationalFormat()
      : i && t.nationalPrefixFormattingRule()
        ? t.format().replace(N, t.nationalPrefixFormattingRule())
        : t.format(),
  );
  return r ? rt(a) : a;
}
var N;
function P() {
  return (P = e(() => {
    (it(), (N = /(\$\d)/));
  }))();
}
function ot(e, t, n) {
  var r = new b(n);
  if ((r.selectNumberingPlan(e || t), r.defaultIDDPrefix()))
    return r.defaultIDDPrefix();
  if (st.test(r.IDDPrefix())) return r.IDDPrefix();
}
var st;
function ct() {
  return (ct = e(() => {
    (x(), (st = /^[\d]+(?:[~\u2053\u223C\uFF5E][\d]+)?$/));
  }))();
}
function lt(e) {
  var t = `20`,
    n = `15`,
    r = `9`,
    i = `6`,
    a = `[ \xA0\\t,]*`,
    o = `[:\\.．]?[ \xA0\\t,-]*`,
    s = `#?`,
    c = `(?:e?xt(?:ensi(?:ó?|ó))?n?|ｅ?ｘｔｎ?|доб|anexo)`,
    l = `(?:[xｘ#＃~～]|int|ｉｎｔ)`,
    u = `[- ]+`,
    d = `[ \xA0\\t]*`,
    f = `(?:,{2}|;)`,
    p = ut + F(t),
    m = a + c + o + F(t) + s,
    h = a + l + o + F(r) + s,
    g = u + F(i) + `#`,
    _ = d + f + o + F(n) + s,
    v = d + `(?:,)+` + o + F(r) + s;
  return p + `|` + m + `|` + h + `|` + g + `|` + _ + `|` + v;
}
var ut, F;
function I() {
  return (I = e(() => {
    (A(),
      (ut = `;ext=`),
      (F = function (e) {
        return `([${D}]{1,${e}})`;
      }));
  }))();
}
function dt(e) {
  return e.length >= 2 && _t.test(e);
}
function ft(e) {
  return ht.test(e);
}
var pt, mt, ht, gt, _t;
function vt() {
  return (vt = e(() => {
    (A(),
      I(),
      (pt = `[` + D + `]{2}`),
      (mt = `[` + k + `]{0,1}(?:[` + O + `]*[` + D + `]){3,}[` + O + D + `]*`),
      (ht = RegExp(`^[` + k + `]{0,1}(?:[` + O + `]*[` + D + `]){1,2}$`, `i`)),
      (gt = mt + `(?:` + lt() + `)?`),
      (_t = RegExp(`^` + pt + `$|^` + gt + `$`, `i`)));
  }))();
}
function yt(e) {
  var t = e.number,
    n = e.ext;
  if (!t) return ``;
  if (t[0] !== `+`)
    throw Error(`"formatRFC3966()" expects "number" to be in E.164 format.`);
  return `tel:${t}${n ? `;ext=` + n : ``}`;
}
function bt(e, t, n, r) {
  n = n ? Ct({}, z, n) : z;
  var i = new b(r);
  if (e.country && e.country !== `001`) {
    if (!i.hasCountry(e.country)) throw Error(`Unknown country: ${e.country}`);
    i.selectNumberingPlan(e.country);
  } else if (e.countryCallingCode) i.selectNumberingPlan(e.countryCallingCode);
  else return e.phone || ``;
  var a = i.countryCallingCode(),
    o = n.v2 ? e.nationalNumber : e.phone,
    s;
  switch (t) {
    case `NATIONAL`:
      return o
        ? ((s = L(o, e.carrierCode, `NATIONAL`, i, n)),
          R(s, e.ext, i, n.formatExtension))
        : ``;
    case `INTERNATIONAL`:
      return o
        ? ((s = L(o, null, `INTERNATIONAL`, i, n)),
          (s = `+${a} ${s}`),
          R(s, e.ext, i, n.formatExtension))
        : `+${a}`;
    case `E.164`:
      return `+${a}${o}`;
    case `RFC3966`:
      return yt({ number: `+${a}${o}`, ext: e.ext });
    case `IDD`:
      if (!n.fromCountry) return;
      var c = St(o, e.carrierCode, a, n.fromCountry, i);
      return c ? R(c, e.ext, i, n.formatExtension) : void 0;
    default:
      throw Error(
        `Unknown "format" argument passed to "formatNumber()": "${t}"`,
      );
  }
}
function L(e, t, n, r, i) {
  var a = xt(r.formats(), e);
  return a
    ? at(e, a, {
        useInternationalFormat: n === `INTERNATIONAL`,
        withNationalPrefix: !(
          a.nationalPrefixIsOptionalWhenFormattingInNationalFormat() &&
          i &&
          i.nationalPrefix === !1
        ),
        carrierCode: t,
        metadata: r,
      })
    : e;
}
function xt(e, t) {
  return wt(e, function (e) {
    if (e.leadingDigitsPatterns().length > 0) {
      var n = e.leadingDigitsPatterns()[e.leadingDigitsPatterns().length - 1];
      if (t.search(n) !== 0) return !1;
    }
    return T(t, e.pattern());
  });
}
function R(e, t, n, r) {
  return t ? r(e, t, n) : e;
}
function St(e, t, n, r, i) {
  if (g(r, i.metadata) === n) {
    var a = L(e, t, `NATIONAL`, i);
    return n === `1` ? n + ` ` + a : a;
  }
  var o = ot(r, void 0, i.metadata);
  if (o) return `${o} ${n} ${L(e, null, `INTERNATIONAL`, i)}`;
}
function Ct() {
  for (var e = 1, t = [...arguments]; e < t.length; ) {
    if (t[e]) for (var n in t[e]) t[0][n] = t[e][n];
    e++;
  }
  return t[0];
}
function wt(e, t) {
  for (var n = 0; n < e.length; ) {
    if (t(e[n])) return e[n];
    n++;
  }
}
var z;
function Tt() {
  return (Tt = e(() => {
    (P(),
      x(),
      ct(),
      (z = {
        formatExtension: function (e, t, n) {
          return `${e}${n.ext()}${t}`;
        },
      }));
  }))();
}
function B(e) {
  "@babel/helpers - typeof";
  return (
    (B =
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
    B(e)
  );
}
function Et(e, t) {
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
function Dt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Et(Object(n), !0).forEach(function (t) {
          Ot(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Et(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Ot(e, t, n) {
  return (
    (t = Mt(t)) in e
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
function kt(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function At(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, Mt(r.key), r));
  }
}
function jt(e, t, n) {
  return (
    t && At(e.prototype, t),
    n && At(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Mt(e) {
  var t = Nt(e, `string`);
  return B(t) == `symbol` ? t : t + ``;
}
function Nt(e, t) {
  if (B(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (B(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
var V, Pt;
function H() {
  return (H = e(() => {
    (x(),
      w(),
      Se(),
      E(),
      Oe(),
      je(),
      M(),
      i(),
      Tt(),
      (V = (function () {
        function e(t, r, i) {
          if ((kt(this, e), !t)) throw TypeError(`First argument is required`);
          if (typeof t != `string`)
            throw TypeError(`First argument must be a string`);
          if (t[0] === `+` && !r)
            throw TypeError("`metadata` argument not passed");
          if (n(r) && n(r.countries)) {
            i = r;
            var a = t;
            if (!Pt.test(a))
              throw Error(
                'Invalid `number` argument passed: must consist of a "+" followed by digits',
              );
            var o = nt(a, void 0, void 0, void 0, i),
              s = o.countryCallingCode;
            if (((r = o.number), (t = s), !r))
              throw Error("Invalid `number` argument passed: too short");
          }
          if (!r) throw TypeError("`nationalNumber` argument is required");
          if (typeof r != `string`)
            throw TypeError("`nationalNumber` argument must be a string");
          h(i);
          var c = Ee(t, i),
            l = c.country,
            u = c.callingCode;
          ((this.country = l),
            (this.countryCallingCode = u),
            (this.nationalNumber = r),
            (this.number = `+` + this.countryCallingCode + this.nationalNumber),
            (this.getMetadata = function () {
              return i;
            }));
        }
        return jt(e, [
          {
            key: `setExt`,
            value: function (e) {
              this.ext = e;
            },
          },
          {
            key: `getPossibleCountries`,
            value: function () {
              return this.country
                ? [this.country]
                : ke(
                    this.countryCallingCode,
                    this.nationalNumber,
                    this.getMetadata(),
                  );
            },
          },
          {
            key: `isPossible`,
            value: function () {
              return pe(this, { v2: !0 }, this.getMetadata());
            },
          },
          {
            key: `isValid`,
            value: function () {
              return xe(this, { v2: !0 }, this.getMetadata());
            },
          },
          {
            key: `isNonGeographic`,
            value: function () {
              return new b(this.getMetadata()).isNonGeographicCallingCode(
                this.countryCallingCode,
              );
            },
          },
          {
            key: `isEqual`,
            value: function (e) {
              return this.number === e.number && this.ext === e.ext;
            },
          },
          {
            key: `getType`,
            value: function () {
              return ve(this, { v2: !0 }, this.getMetadata());
            },
          },
          {
            key: `format`,
            value: function (e, t) {
              return bt(
                this,
                e,
                t ? Dt(Dt({}, t), {}, { v2: !0 }) : { v2: !0 },
                this.getMetadata(),
              );
            },
          },
          {
            key: `formatNational`,
            value: function (e) {
              return this.format(`NATIONAL`, e);
            },
          },
          {
            key: `formatInternational`,
            value: function (e) {
              return this.format(`INTERNATIONAL`, e);
            },
          },
          {
            key: `getURI`,
            value: function (e) {
              return this.format(`RFC3966`, e);
            },
          },
        ]);
      })()),
      (Pt = /^\+\d+$/));
  }))();
}
function U(e) {
  "@babel/helpers - typeof";
  return (
    (U =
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
    U(e)
  );
}
function Ft(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, Lt(r.key), r));
  }
}
function It(e, t, n) {
  return (
    t && Ft(e.prototype, t),
    n && Ft(e, n),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Lt(e) {
  var t = Rt(e, `string`);
  return U(t) == `symbol` ? t : t + ``;
}
function Rt(e, t) {
  if (U(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (U(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function zt(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function Bt(e, t, n) {
  return (
    (t = G(t)),
    Vt(
      e,
      Kt() ? Reflect.construct(t, n || [], G(e).constructor) : t.apply(e, n),
    )
  );
}
function Vt(e, t) {
  if (t && (U(t) == `object` || typeof t == `function`)) return t;
  if (t !== void 0)
    throw TypeError(`Derived constructors may only return object or undefined`);
  return Ht(e);
}
function Ht(e) {
  if (e === void 0)
    throw ReferenceError(
      `this hasn't been initialised - super() hasn't been called`,
    );
  return e;
}
function Ut(e, t) {
  if (typeof t != `function` && t !== null)
    throw TypeError(`Super expression must either be null or a function`);
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && W(e, t));
}
function Wt(e) {
  var t = typeof Map == `function` ? new Map() : void 0;
  return (
    (Wt = function (e) {
      if (e === null || !qt(e)) return e;
      if (typeof e != `function`)
        throw TypeError(`Super expression must either be null or a function`);
      if (t !== void 0) {
        if (t.has(e)) return t.get(e);
        t.set(e, n);
      }
      function n() {
        return Gt(e, arguments, G(this).constructor);
      }
      return (
        (n.prototype = Object.create(e.prototype, {
          constructor: {
            value: n,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        W(n, e)
      );
    }),
    Wt(e)
  );
}
function Gt(e, t, n) {
  if (Kt()) return Reflect.construct.apply(null, arguments);
  var r = [null];
  r.push.apply(r, t);
  var i = new (e.bind.apply(e, r))();
  return (n && W(i, n.prototype), i);
}
function Kt() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Kt = function () {
    return !!e;
  })();
}
function qt(e) {
  try {
    return Function.toString.call(e).indexOf(`[native code]`) !== -1;
  } catch {
    return typeof e == `function`;
  }
}
function W(e, t) {
  return (
    (W = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (e, t) {
          return ((e.__proto__ = t), e);
        }),
    W(e, t)
  );
}
function G(e) {
  return (
    (G = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (e) {
          return e.__proto__ || Object.getPrototypeOf(e);
        }),
    G(e)
  );
}
var K;
function q() {
  return (q = e(() => {
    K = (function (e) {
      function t(e) {
        var n;
        return (
          zt(this, t),
          (n = Bt(this, t, [e])),
          Object.setPrototypeOf(n, t.prototype),
          (n.name = n.constructor.name),
          n
        );
      }
      return (Ut(t, e), It(t));
    })(Wt(Error));
  }))();
}
function Jt(e) {
  var t = e.search(Yt);
  if (t < 0) return {};
  for (var n = e.slice(0, t), r = e.match(Yt), i = 1; i < r.length; ) {
    if (r[i]) return { number: n, ext: r[i] };
    i++;
  }
}
var Yt;
function Xt() {
  return (Xt = e(() => {
    (I(), (Yt = RegExp(`(?:` + lt() + `)$`, `i`)));
  }))();
}
function Zt(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = Qt(e)) ||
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
function Qt(e, t) {
  if (e) {
    if (typeof e == `string`) return $t(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? $t(e, t)
          : void 0
    );
  }
}
function $t(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function en(e) {
  return nn[e];
}
function tn(e) {
  for (var t = ``, n = Zt(e.split(``)), r; !(r = n()).done; ) {
    var i = r.value,
      a = en(i);
    a && (t += a);
  }
  return t;
}
var nn;
function rn() {
  return (rn = e(() => {
    nn = {
      0: `0`,
      1: `1`,
      2: `2`,
      3: `3`,
      4: `4`,
      5: `5`,
      6: `6`,
      7: `7`,
      8: `8`,
      9: `9`,
      "０": `0`,
      "１": `1`,
      "２": `2`,
      "３": `3`,
      "４": `4`,
      "５": `5`,
      "６": `6`,
      "７": `7`,
      "８": `8`,
      "９": `9`,
      "٠": `0`,
      "١": `1`,
      "٢": `2`,
      "٣": `3`,
      "٤": `4`,
      "٥": `5`,
      "٦": `6`,
      "٧": `7`,
      "٨": `8`,
      "٩": `9`,
      "۰": `0`,
      "۱": `1`,
      "۲": `2`,
      "۳": `3`,
      "۴": `4`,
      "۵": `5`,
      "۶": `6`,
      "۷": `7`,
      "۸": `8`,
      "۹": `9`,
    };
  }))();
}
function an(e, t) {
  var n = (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
  if (n) return (n = n.call(e)).next.bind(n);
  if (
    Array.isArray(e) ||
    (n = on(e)) ||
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
function on(e, t) {
  if (e) {
    if (typeof e == `string`) return sn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? sn(e, t)
          : void 0
    );
  }
}
function sn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function cn(e) {
  for (var t = ``, n = an(e.split(``)), r; !(r = n()).done; ) {
    var i = r.value;
    t += ln(i, t) || ``;
  }
  return t;
}
function ln(e, t, n) {
  if (e === `+`) {
    if (t) {
      typeof n == `function` && n(`end`);
      return;
    }
    return `+`;
  }
  return en(e);
}
function un() {
  return (un = e(() => {
    rn();
  }))();
}
function dn(e) {
  var t = e.indexOf(X);
  if (t < 0) return null;
  var n = t + X.length;
  if (n >= e.length) return ``;
  var r = e.indexOf(`;`, n);
  return r >= 0 ? e.substring(n, r) : e.substring(n);
}
function fn(e) {
  return e === null ? !0 : e.length === 0 ? !1 : hn.test(e) || yn.test(e);
}
var pn, mn, hn, J, gn, _n, vn, yn, Y, X, bn;
function xn() {
  return (xn = e(() => {
    (A(),
      (pn = `([` + D + `]|[\\-\\.\\(\\)]?)`),
      (mn = `^\\+` + pn + `*[` + D + `]` + pn + `*$`),
      (hn = new RegExp(mn, `g`)),
      (J = D),
      (gn = `[` + J + `]+((\\-)*[` + J + `])*`),
      (_n = `[a-zA-Z]+((\\-)*[` + J + `])*`),
      (vn = `^(` + gn + `\\.)*` + _n + `\\.?$`),
      (yn = new RegExp(vn, `g`)),
      (Y = `tel:`),
      (X = `;phone-context=`),
      (bn = `;isub=`));
  }))();
}
function Sn(e, t) {
  var n = t.extractFormattedPhoneNumber,
    r = dn(e);
  if (!fn(r)) throw new K(`NOT_A_NUMBER`);
  var i;
  if (r === null) i = n(e) || ``;
  else {
    ((i = ``), r.charAt(0) === `+` && (i += r));
    var a = e.indexOf(Y),
      o = a >= 0 ? a + Y.length : 0,
      s = e.indexOf(X);
    i += e.substring(o, s);
  }
  var c = i.indexOf(bn);
  if ((c > 0 && (i = i.substring(0, c)), i !== ``)) return i;
}
function Cn() {
  return (Cn = e(() => {
    (xn(), q());
  }))();
}
function wn(e, t, n) {
  t ||= {};
  var r = new b(n);
  if (t.defaultCountry && !r.hasCountry(t.defaultCountry))
    throw t.v2
      ? new K(`INVALID_COUNTRY`)
      : Error(`Unknown country: ${t.defaultCountry}`);
  var i = En(e, t.v2, t.extract),
    a = i.number,
    o = i.ext,
    s = i.error;
  if (!a) {
    if (t.v2)
      throw s === `TOO_SHORT` ? new K(`TOO_SHORT`) : new K(`NOT_A_NUMBER`);
    return {};
  }
  var c = On(a, t.defaultCountry, t.defaultCallingCode, r),
    l = c.country,
    u = c.nationalNumber,
    d = c.countryCallingCode,
    f = c.countryCallingCodeSource,
    p = c.carrierCode;
  if (!r.hasSelectedNumberingPlan()) {
    if (t.v2) throw new K(`INVALID_COUNTRY`);
    return {};
  }
  if (!u || u.length < 2) {
    if (t.v2) throw new K(`TOO_SHORT`);
    return {};
  }
  if (u.length > 17) {
    if (t.v2) throw new K(`TOO_LONG`);
    return {};
  }
  if (t.v2) {
    var m = new V(d, u, r.metadata);
    return (
      l && (m.country = l),
      p && (m.carrierCode = p),
      o && (m.ext = o),
      (m.__countryCallingCodeSource = f),
      m
    );
  }
  var h = (t.extended ? r.hasSelectedNumberingPlan() : l)
    ? T(u, r.nationalNumberPattern())
    : !1;
  return t.extended
    ? {
        country: l,
        countryCallingCode: d,
        carrierCode: p,
        valid: h,
        possible: h
          ? !0
          : !!(t.extended === !0 && r.possibleLengths() && me(u, r)),
        phone: u,
        ext: o,
      }
    : h
      ? Dn(l, u, o)
      : {};
}
function Tn(e, t, n) {
  if (e) {
    if (e.length > kn) {
      if (n) throw new K(`TOO_LONG`);
      return;
    }
    if (t === !1) return e;
    var r = e.search(An);
    if (!(r < 0)) return e.slice(r).replace(jn, ``);
  }
}
function En(e, t, n) {
  var r = Sn(e, {
    extractFormattedPhoneNumber: function (e) {
      return Tn(e, n, t);
    },
  });
  if (!r) return {};
  if (!dt(r)) return ft(r) ? { error: `TOO_SHORT` } : {};
  var i = Jt(r);
  return i.ext ? i : { number: r };
}
function Dn(e, t, n) {
  var r = { country: e, phone: t };
  return (n && (r.ext = n), r);
}
function On(e, t, n, r) {
  var i = nt(cn(e), void 0, t, n, r.metadata),
    a = i.countryCallingCodeSource,
    o = i.countryCallingCode,
    s = i.number,
    c;
  if (o) r.selectNumberingPlan(o);
  else if (s && (t || n))
    t
      ? ((c = t), r.selectNumberingPlan(t), (o = r.numberingPlan.callingCode()))
      : (r.selectNumberingPlan(n),
        (o = n),
        Mn && r.isNonGeographicCallingCode(o) && (c = `001`));
  else return {};
  if (!s) return { countryCallingCodeSource: a, countryCallingCode: o };
  var l = Xe(cn(s), void 0, r),
    u = l.nationalNumber,
    d = l.carrierCode,
    f = Je(o, { nationalNumber: u, metadata: r });
  return (
    f && ((c = f), f === `001` || r.selectNumberingPlan(c)),
    {
      country: c,
      countryCallingCode: o,
      countryCallingCodeSource: a,
      nationalNumber: u,
      carrierCode: d,
    }
  );
}
var kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    (A(),
      q(),
      x(),
      vt(),
      Xt(),
      un(),
      w(),
      H(),
      M(),
      $e(),
      j(),
      Cn(),
      (kn = 250),
      (An = RegExp(`[` + k + D + `]`)),
      (jn = RegExp(`[^` + D + `#]+$`)),
      (Mn = !1));
  }))();
}
function Z(e) {
  "@babel/helpers - typeof";
  return (
    (Z =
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
    Z(e)
  );
}
function Pn(e, t) {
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
function Fn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Pn(Object(n), !0).forEach(function (t) {
          In(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Pn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function In(e, t, n) {
  return (
    (t = Ln(t)) in e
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
function Ln(e) {
  var t = Rn(e, `string`);
  return Z(t) == `symbol` ? t : t + ``;
}
function Rn(e, t) {
  if (Z(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (Z(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function zn(e, t, n) {
  return wn(e, Fn(Fn({}, t), {}, { v2: !0 }), n);
}
function Bn() {
  return (Bn = e(() => {
    Nn();
  }))();
}
function Q(e) {
  "@babel/helpers - typeof";
  return (
    (Q =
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
    Q(e)
  );
}
function Vn(e, t) {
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
function Hn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? Vn(Object(n), !0).forEach(function (t) {
          Un(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : Vn(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function Un(e, t, n) {
  return (
    (t = Wn(t)) in e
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
function Wn(e) {
  var t = Gn(e, `string`);
  return Q(t) == `symbol` ? t : t + ``;
}
function Gn(e, t) {
  if (Q(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if (Q(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function Kn(e, t) {
  return Zn(e) || Xn(e, t) || Jn(e, t) || qn();
}
function qn() {
  throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Jn(e, t) {
  if (e) {
    if (typeof e == `string`) return Yn(e, t);
    var n = {}.toString.call(e).slice(8, -1);
    return (
      n === `Object` && e.constructor && (n = e.constructor.name),
      n === `Map` || n === `Set`
        ? Array.from(e)
        : n === `Arguments` ||
            /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
          ? Yn(e, t)
          : void 0
    );
  }
}
function Yn(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
  return r;
}
function Xn(e, t) {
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
function Zn(e) {
  if (Array.isArray(e)) return e;
}
function Qn(e) {
  var t = Kn(Array.prototype.slice.call(e), 4),
    r = t[0],
    i = t[1],
    a = t[2],
    o = t[3],
    s,
    c,
    l;
  if (typeof r == `string`) s = r;
  else throw TypeError(`A text for parsing must be a string.`);
  if (!i || typeof i == `string`)
    (o ? ((c = a), (l = o)) : ((c = void 0), (l = a)),
      i && (c = Hn({ defaultCountry: i }, c)));
  else if (n(i)) a ? ((c = i), (l = a)) : (l = i);
  else throw Error(`Invalid second argument: ${i}`);
  return { text: s, options: c, metadata: l };
}
function $n() {
  return ($n = e(() => {
    i();
  }))();
}
function $(e) {
  "@babel/helpers - typeof";
  return (
    ($ =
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
    $(e)
  );
}
function er(e, t) {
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
function tr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var n = arguments[t] == null ? {} : arguments[t];
    t % 2
      ? er(Object(n), !0).forEach(function (t) {
          nr(e, t, n[t]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
        : er(Object(n)).forEach(function (t) {
            Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
          });
  }
  return e;
}
function nr(e, t, n) {
  return (
    (t = rr(t)) in e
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
function rr(e) {
  var t = ir(e, `string`);
  return $(t) == `symbol` ? t : t + ``;
}
function ir(e, t) {
  if ($(e) != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t || `default`);
    if ($(r) != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (t === `string` ? String : Number)(e);
}
function ar(e, t, n) {
  t &&
    t.defaultCountry &&
    !_(t.defaultCountry, n) &&
    (t = tr(tr({}, t), {}, { defaultCountry: void 0 }));
  try {
    return zn(e, t, n);
  } catch (e) {
    if (!(e instanceof K)) throw e;
  }
}
function or() {
  return (or = e(() => {
    (Bn(), q(), x());
  }))();
}
function sr() {
  var e = Qn(arguments),
    t = e.text,
    n = e.options,
    r = e.metadata;
  return ar(t, n, r);
}
function cr() {
  return (cr = e(() => {
    ($n(), or());
  }))();
}
export {
  Re as A,
  _ as B,
  Je as C,
  Ve as D,
  qe as E,
  S as F,
  n as H,
  C as I,
  b as L,
  D as M,
  O as N,
  He as O,
  A as P,
  g as R,
  tt as S,
  Ke as T,
  i as V,
  rt as _,
  $n as a,
  M as b,
  cn as c,
  tn as d,
  V as f,
  P as g,
  at as h,
  ar as i,
  k as j,
  Be as k,
  ln as l,
  N as m,
  sr as n,
  Qn as o,
  H as p,
  or as r,
  un as s,
  cr as t,
  rn as u,
  it as v,
  j as w,
  et as x,
  nt as y,
  x as z,
};
//# sourceMappingURL=parsePhoneNumber-d60824298d64.js.map
